/* Next Chapter Academy - Static Browser Runtime & Hybrid Lab Runner
 * Stores all learner progress locally in localStorage ("nca_state_v1").
 * Executes Python labs in-browser via on-demand Pyodide WASM + pytest shim,
 * JavaScript labs natively via ES Module Blob URLs, and provides local clang
 * guides + test inspection + local-verify for C/C++ labs.
 */
(function () {
  "use strict";

  var STORE_KEY = "nca_state_v1";
  var PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
  var PYODIDE_INDEX = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

  var DATA_CACHE = { courses: null, "ai-engineer": null, robotics: null, labs: null };
  var pyodideInstance = null;
  var pyodidePromise = null;

  var PYTEST_SHIM = [
    "import math, re, sys, types",
    "class _ExcInfo:",
    "    def __init__(self): self.value = None",
    "class _RaisesCtx:",
    "    def __init__(self, expected, match=None):",
    "        self.expected = expected",
    "        self.match = match",
    "        self.excinfo = _ExcInfo()",
    "    def __enter__(self): return self.excinfo",
    "    def __exit__(self, exc_type, exc_val, tb):",
    "        if exc_type is None:",
    "            raise AssertionError(f'DID NOT RAISE {self.expected}')",
    "        if not issubclass(exc_type, self.expected):",
    "            return False",
    "        self.excinfo.value = exc_val",
    "        if self.match is not None and not re.search(self.match, str(exc_val)):",
    "            raise AssertionError(f'Regex {self.match!r} did not match {str(exc_val)!r}')",
    "        return True",
    "class _Approx:",
    "    def __init__(self, expected, rel=1e-6, abs=1e-12):",
    "        self.expected = expected; self.rel = rel; self.abs = abs",
    "    def _tol(self, v): return max(self.abs, self.rel * builtins_abs(v))",
    "    def __eq__(self, other):",
    "        try:",
    "            if isinstance(self.expected, (list, tuple)) and isinstance(other, (list, tuple)):",
    "                return len(self.expected) == len(other) and all(_Approx(a, self.rel, self.abs) == b for a, b in zip(self.expected, other))",
    "            return builtins_abs(float(other) - float(self.expected)) <= max(self.abs, self.rel * builtins_abs(float(self.expected)))",
    "        except Exception: return False",
    "    def __repr__(self): return f'approx({self.expected})'",
    "builtins_abs = abs",
    "class _SkipExc(Exception): pass",
    "class _Mark:",
    "    def __getattr__(self, _name):",
    "        def _dec(*a, **kw):",
    "            if len(a) == 1 and callable(a[0]) and not kw: return a[0]",
    "            return lambda fn: fn",
    "        return _dec",
    "mod = types.ModuleType('pytest')",
    "mod.raises = lambda expected, match=None: _RaisesCtx(expected, match=match)",
    "mod.approx = lambda expected, rel=1e-6, abs=1e-12: _Approx(expected, rel=rel, abs=abs)",
    "mod.fail = lambda msg='': (_ for _ in ()).throw(AssertionError(msg))",
    "mod.skip = lambda msg='': (_ for _ in ()).throw(_SkipExc(msg))",
    "mod.mark = _Mark()",
    "sys.modules['pytest'] = mod",
  ].join("\n");

  function emptyCourseState() {
    return { progress: {}, checks: {}, quizAnswers: {}, ddStudied: {}, flashcards: {}, labCode: {}, labBest: {}, skillScores: {}, simWins: {} };
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          parsed["ai-engineer"] = Object.assign(emptyCourseState(), parsed["ai-engineer"] || {});
          parsed.robotics = Object.assign(emptyCourseState(), parsed.robotics || {});
          return parsed;
        }
      }
    } catch (_) {}
    return { version: 1, "ai-engineer": emptyCourseState(), robotics: emptyCourseState() };
  }

  function saveStore(store) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (_) {}
  }

  function getCS(courseId) {
    var st = loadStore();
    return { store: st, cs: st[courseId] || (st[courseId] = emptyCourseState()) };
  }

  async function fetchJsonCached(key, url) {
    if (DATA_CACHE[key]) return DATA_CACHE[key];
    var r = await fetch(url, { cache: "no-cache" });
    if (!r.ok) throw new Error("Failed to load " + url + " (" + r.status + ")");
    var d = await r.json();
    DATA_CACHE[key] = d;
    return d;
  }

  async function getCourseData(courseId) {
    return fetchJsonCached(courseId, "/data/" + encodeURIComponent(courseId) + ".json?v=2");
  }

  async function getLabsData() {
    return fetchJsonCached("labs", "/data/labs.json?v=2");
  }

  function courseStats(bundle, labsMap, cs) {
    var chapters = bundle.chapters || [];
    var totalCh = chapters.length;
    var completed = 0;
    var reading = 0;
    var totalQ = 0;
    var answeredQ = 0;
    var correctQ = 0;
    var accPassed = 0;
    var accItemsDone = 0;
    var accItemsTotal = 0;
    chapters.forEach(function (ch) {
      var p = cs.progress[ch.chapter_slug] || {};
      if (p.status === "completed") completed += 1;
      else if (p.status === "in_progress") reading += 1;
      (ch.inline_quizzes || []).forEach(function (q) {
        totalQ += 1;
        var a = cs.quizAnswers[q.quiz_id];
        if (a) {
          answeredQ += 1;
          if (a.is_correct) correctQ += 1;
        }
      });
      var acc = ch.acceptance_tests || [];
      if (acc.length) {
        accItemsTotal += acc.length;
        var ck = cs.checks[ch.chapter_slug] || {};
        var done = (ck.acceptance_done || []).length;
        accItemsDone += Math.min(done, acc.length);
        if (done >= acc.length) accPassed += 1;
      }
    });
    var labIds = Object.keys(labsMap || {});
    var passedLabs = 0;
    var labPctSum = 0;
    labIds.forEach(function (id) {
      var b = (cs.labBest[id] && Number(cs.labBest[id].best_pass_rate)) || 0;
      labPctSum += b;
      if (b >= 100) passedLabs += 1;
    });
    var dds = bundle.deep_dives || [];
    var ddStudied = 0;
    var ddFlagship = 0;
    dds.forEach(function (d) {
      if (d.tier === "flagship") ddFlagship += 1;
      if (cs.ddStudied[d.slug]) ddStudied += 1;
    });
    var pct = totalCh ? Math.round((completed / totalCh) * 1000) / 10 : 0;
    var qAcc = answeredQ ? (correctQ / answeredQ) * 100 : 0;
    var labAvg = labIds.length ? labPctSum / labIds.length : 0;
    var ddPct = dds.length ? (ddStudied / dds.length) * 100 : 0;
    var readiness = Math.round((pct * 0.35 + labAvg * 0.35 + qAcc * 0.2 + ddPct * 0.1) * 10) / 10;
    return {
      chapters_completed: completed,
      chapters_reading: reading,
      total_chapters: totalCh,
      completion_pct: pct,
      total_quizzes: totalQ,
      quiz_attempts: answeredQ,
      quiz_correct: correctQ,
      labs_passed: passedLabs,
      total_labs: labIds.length,
      deep_dives_total: dds.length,
      deep_dives_flagship: ddFlagship,
      deep_dives_studied: ddStudied,
      office_safe_count: bundle.office_safe_count || 0,
      home_bench_count: bundle.home_bench_count || 0,
      acceptance_passed: accPassed,
      acceptance_done_items: accItemsDone,
      acceptance_total_items: accItemsTotal,
      overall_readiness: Math.min(100, readiness),
    };
  }

  function nextRecommendedSlug(bundle, cs) {
    var chs = bundle.chapters || [];
    for (var i = 0; i < chs.length; i++) {
      var st = (cs.progress[chs[i].chapter_slug] || {}).status;
      if (st !== "completed") return chs[i].chapter_slug;
    }
    return chs.length ? chs[0].chapter_slug : null;
  }

  function skillScoreFor(cs, skillId) {
    return Number(cs.skillScores[skillId] || 0);
  }

  function bumpSkill(cs, skillId, delta) {
    var prev = skillScoreFor(cs, skillId);
    var next = Math.max(0, Math.min(100, Math.round(prev + delta)));
    cs.skillScores[skillId] = next;
    return { prev_score: prev, new_score: next, delta: next - prev };
  }

  function resolveDeepDive(bundle, slugOrTerm) {
    var raw = String(slugOrTerm || "").trim();
    var low = raw.toLowerCase();
    var norm = low.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    var dds = bundle.deep_dives || [];
    for (var i = 0; i < dds.length; i++) {
      if (dds[i].slug === raw || dds[i].slug.toLowerCase() === low || dds[i].slug.toLowerCase() === norm) return dds[i];
    }
    for (var j = 0; j < dds.length; j++) {
      if (String(dds[j].term || "").toLowerCase() === low) return dds[j];
    }
    var gloss = bundle.glossary || [];
    for (var k = 0; k < gloss.length; k++) {
      var g = gloss[k];
      var aliases = (g.aliases || []).map(function (a) { return String(a).toLowerCase(); });
      if (String(g.term || "").toLowerCase() === low || aliases.indexOf(low) >= 0) {
        var target = String(g.term || "").toLowerCase();
        var hit = dds.find(function (d) { return String(d.term || "").toLowerCase() === target; });
        if (hit) return hit;
      }
    }
    return null;
  }

  function ensurePyodide(onStatus) {
    if (pyodideInstance) return Promise.resolve(pyodideInstance);
    if (pyodidePromise) return pyodidePromise;
    pyodidePromise = new Promise(function (resolve, reject) {
      if (onStatus) onStatus("Loading Python WASM runtime (~8 MB, cached by browser)...");
      var boot = function () {
        if (!window.loadPyodide) { reject(new Error("Pyodide loader missing")); return; }
        window.loadPyodide({ indexURL: PYODIDE_INDEX }).then(function (py) {
          pyodideInstance = py;
          resolve(py);
        }).catch(function (err) {
          pyodidePromise = null;
          reject(err);
        });
      };
      if (window.loadPyodide) { boot(); return; }
      var s = document.createElement("script");
      s.src = PYODIDE_CDN;
      s.async = true;
      s.onload = boot;
      s.onerror = function () { pyodidePromise = null; reject(new Error("Failed to load Pyodide from jsDelivr CDN. Check network or run locally via pytest.")); };
      document.head.appendChild(s);
    });
    return pyodidePromise;
  }

  async function runPython(code, scratchpad) {
    var t0 = performance.now();
    try {
      var py = await ensurePyodide();
      py.globals.set("__nca_code__", String(code || "") + (scratchpad ? "\n\n" + String(scratchpad) : ""));
      var resJson = await py.runPythonAsync([
        "import io, json, traceback, contextlib",
        "_out, _err = io.StringIO(), io.StringIO()",
        "_ok = True",
        "_ns = {'__name__': '__main__'}",
        "try:",
        "    with contextlib.redirect_stdout(_out), contextlib.redirect_stderr(_err):",
        "        exec(compile(__nca_code__, 'starter.py', 'exec'), _ns)",
        "except Exception:",
        "    _ok = False",
        "    _err.write(traceback.format_exc())",
        "json.dumps({'ok': _ok, 'stdout': _out.getvalue(), 'stderr': _err.getvalue()})",
      ].join("\n"));
      var parsed = JSON.parse(resJson);
      return { ok: parsed.ok, stage: parsed.ok ? "ok" : "runtime", stdout: parsed.stdout, stderr: parsed.stderr, duration_ms: Math.round(performance.now() - t0) };
    } catch (err) {
      return { ok: false, stage: "load", stdout: "", stderr: String(err && err.message ? err.message : err), duration_ms: Math.round(performance.now() - t0) };
    }
  }

  async function gradePython(lab, code) {
    var t0 = performance.now();
    try {
      var py = await ensurePyodide();
      py.globals.set("__nca_shim__", PYTEST_SHIM);
      py.globals.set("__nca_starter__", String(code || ""));
      py.globals.set("__nca_test__", String(lab.test_code || ""));
      var resJson = await py.runPythonAsync([
        "import io, json, os, sys, shutil, tempfile, traceback, importlib.util, contextlib",
        "exec(__nca_shim__, {})",
        "_tmp = tempfile.mkdtemp(prefix='nca_lab_')",
        "with open(os.path.join(_tmp, 'starter.py'), 'w', encoding='utf-8') as f: f.write(__nca_starter__)",
        "with open(os.path.join(_tmp, 'test_lab.py'), 'w', encoding='utf-8') as f: f.write(__nca_test__)",
        "for _k in list(sys.modules.keys()):",
        "    if _k in ('starter', 'test_lab'): del sys.modules[_k]",
        "sys.path.insert(0, _tmp)",
        "_passed = 0; _failed = 0; _logs = []",
        "try:",
        "    _spec = importlib.util.spec_from_file_location('test_lab', os.path.join(_tmp, 'test_lab.py'))",
        "    _mod = importlib.util.module_from_spec(_spec)",
        "    _spec.loader.exec_module(_mod)",
        "    _tests = [(n, fn) for n, fn in sorted(vars(_mod).items()) if n.startswith('test_') and callable(fn)]",
        "    for _name, _fn in _tests:",
        "        _buf = io.StringIO()",
        "        try:",
        "            with contextlib.redirect_stdout(_buf):",
        "                _fn()",
        "            _passed += 1",
        "            _logs.append(f'PASS  {_name}')",
        "        except Exception:",
        "            _failed += 1",
        "            _logs.append(f'FAIL  {_name}\\n' + traceback.format_exc().strip())",
        "except Exception:",
        "    _failed = 1",
        "    _logs.append('IMPORT ERROR\\n' + traceback.format_exc().strip())",
        "finally:",
        "    if _tmp in sys.path: sys.path.remove(_tmp)",
        "    shutil.rmtree(_tmp, ignore_errors=True)",
        "_total = max(1, _passed + _failed)",
        "json.dumps({'passed': _passed, 'failed': _failed, 'pass_rate': round(100.0 * _passed / _total, 1), 'output': '\\n'.join(_logs)})",
      ].join("\n"));
      var d = JSON.parse(resJson);
      return { ok: d.pass_rate >= 100, passed_tests: d.passed, failed_tests: d.failed, pass_rate: d.pass_rate, output_excerpt: d.output, duration_ms: Math.round(performance.now() - t0) };
    } catch (err) {
      return { ok: false, passed_tests: 0, failed_tests: 1, pass_rate: 0, output_excerpt: String(err && err.message ? err.message : err), duration_ms: Math.round(performance.now() - t0) };
    }
  }

  async function importJsBlob(code) {
    var blob = new Blob([String(code || "")], { type: "text/javascript" });
    var url = URL.createObjectURL(blob);
    try { return await import(url); }
    finally { URL.revokeObjectURL(url); }
  }

  async function runJsLab(code, scratchpad) {
    var t0 = performance.now();
    try {
      var mod = await importJsBlob(code);
      var out = "Loaded ES module exports: " + (Object.keys(mod).join(", ") || "(none)");
      if (scratchpad && scratchpad.trim()) {
        var logs = [];
        var origLog = console.log;
        console.log = function () { logs.push(Array.prototype.slice.call(arguments).map(String).join(" ")); };
        try {
          var sMod = await importJsBlob("export async function __run(mod){\n" + scratchpad + "\n}");
          await sMod.__run(mod);
        } finally { console.log = origLog; }
        if (logs.length) out += "\n" + logs.join("\n");
      }
      return { ok: true, stage: "ok", stdout: out, stderr: "", duration_ms: Math.round(performance.now() - t0) };
    } catch (err) {
      return { ok: false, stage: "runtime", stdout: "", stderr: String(err && err.stack ? err.stack : err), duration_ms: Math.round(performance.now() - t0) };
    }
  }

  async function gradeJsLab(code) {
    var t0 = performance.now();
    var passed = 0, failed = 0, logs = [];
    var mod;
    try { mod = await importJsBlob(code); }
    catch (err) {
      return { ok: false, passed_tests: 0, failed_tests: 3, pass_rate: 0, output_excerpt: "Syntax/import error:\n" + String(err), duration_ms: Math.round(performance.now() - t0) };
    }
    var runT = async function (name, fn) {
      try { await fn(); passed += 1; logs.push("PASS  " + name); }
      catch (err) { failed += 1; logs.push("FAIL  " + name + "\n  " + String(err && err.message ? err.message : err)); }
    };
    await runT("concurrent duplicate webhooks write to DB exactly once", async function () {
      var dbWrites = 0;
      var proc = new mod.WebhookProcessor({ maxCacheSize: 50, saveToDb: async function (evt) { await new Promise(function (r) { setTimeout(r, 20); }); dbWrites += 1; return { stored: evt.eventId }; } });
      var evt = { eventId: "evt_123", payload: { amount: 99 } };
      var results = await Promise.all([proc.handle(evt), proc.handle(evt), proc.handle(evt)]);
      if (dbWrites !== 1) throw new Error("Expected 1 DB write, got " + dbWrites);
      if (results.filter(function (r) { return r && r.duplicate; }).length !== 2) throw new Error("Expected 2 duplicate responses");
      var again = await proc.handle(evt);
      if (!again || !again.duplicate || dbWrites !== 1) throw new Error("Retry after completion must be deduped");
    });
    await runT("LRU cache stays bounded at maxCacheSize", async function () {
      var proc = new mod.WebhookProcessor({ maxCacheSize: 3, saveToDb: async function (evt) { return { stored: evt.eventId }; } });
      await proc.handle({ eventId: "e1" });
      await proc.handle({ eventId: "e2" });
      await proc.handle({ eventId: "e3" });
      var hit = await proc.handle({ eventId: "e1" });
      if (!hit || !hit.duplicate) throw new Error("e1 should be cached");
      await proc.handle({ eventId: "e4" });
      if (proc.seen.size > 3) throw new Error("Cache grew beyond maxCacheSize: " + proc.seen.size);
      var e2Again = await proc.handle({ eventId: "e2" });
      if (e2Again && e2Again.duplicate) throw new Error("Expected LRU entry e2 to be evicted");
    });
    await runT("callWithRetry applies exponential backoff and respects maxRetries", async function () {
      var delays = [], tries = 0;
      var val = await mod.callWithRetry(async function () { tries += 1; if (tries < 3) throw new Error("503"); return "ok"; }, { maxRetries: 3, baseDelayMs: 10, sleepFn: async function (ms) { delays.push(ms); } });
      if (val !== "ok" || delays.join(",") !== "10,20") throw new Error("Got val=" + val + " delays=" + JSON.stringify(delays));
      var threw = false;
      try { await mod.callWithRetry(async function () { throw new Error("always fail"); }, { maxRetries: 2, baseDelayMs: 5, sleepFn: async function () {} }); }
      catch (_) { threw = true; }
      if (!threw) throw new Error("Expected final error to be re-thrown");
    });
    var rate = Math.round((passed / Math.max(1, passed + failed)) * 1000) / 10;
    return { ok: rate >= 100, passed_tests: passed, failed_tests: failed, pass_rate: rate, output_excerpt: logs.join("\n"), duration_ms: Math.round(performance.now() - t0) };
  }

  function ok(data) { return { ok: true, status: 200, data: data }; }
  function fail(status, msg) { return { ok: false, status: status, data: { error: msg } }; }

  async function handleApi(rawUrl, opts) {
    opts = opts || {};
    var method = String(opts.method || "GET").toUpperCase();
    var body = {};
    if (typeof opts.body === "string" && opts.body.trim()) {
      try { body = JSON.parse(opts.body); } catch (_) {}
    } else if (opts.body && typeof opts.body === "object") {
      body = opts.body;
    }

    var path = String(rawUrl || "").split("?")[0];
    if (path === "/api/me") return ok({ authenticated: true, public: true });

    if (path === "/api/courses") {
      var manifest = await fetchJsonCached("courses", "/data/courses.json?v=2");
      var allLabs = await getLabsData();
      var aiB = await getCourseData("ai-engineer");
      var robB = await getCourseData("robotics");
      var st = loadStore();
      var out = manifest.courses.map(function (c) {
        var b = c.id === "robotics" ? robB : aiB;
        var s = courseStats(b, allLabs[c.id] || {}, st[c.id]);
        return Object.assign({}, c, {
          completed_chapters: s.chapters_completed,
          completion_pct: s.completion_pct,
          passed_labs: s.labs_passed,
          deep_dives_studied: s.deep_dives_studied,
          next_chapter_slug: nextRecommendedSlug(b, st[c.id]),
        });
      });
      return ok({ courses: out });
    }

    var mCourse = path.match(/^\/api\/c\/([^/]+)(\/.*)$/);
    var courseId = mCourse ? decodeURIComponent(mCourse[1]) : "ai-engineer";
    var sub = mCourse ? mCourse[2] : path.replace(/^\/api/, "");
    if (courseId !== "ai-engineer" && courseId !== "robotics") return fail(404, "Unknown course");

    var bundle = await getCourseData(courseId);
    var allLabsMap = await getLabsData();
    var labsMap = allLabsMap[courseId] || {};
    var ctx = getCS(courseId);
    var cs = ctx.cs;

    if (sub === "/book/toc") {
      var stats = courseStats(bundle, labsMap, cs);
      var partOrder = [];
      var partMap = {};
      (bundle.chapters || []).forEach(function (ch) {
        var pnum = Number(ch.part_num || 1);
        if (!partMap[pnum]) { partMap[pnum] = { part_num: pnum, part_title: ch.part_title, chapters: [] }; partOrder.push(pnum); }
        var p = cs.progress[ch.chapter_slug] || {};
        var ck = cs.checks[ch.chapter_slug] || {};
        var qList = ch.inline_quizzes || [];
        var qDone = qList.filter(function (q) { return Boolean(cs.quizAnswers[q.quiz_id]); }).length;
        var lb = ch.lab_id && labsMap[ch.lab_id] ? labsMap[ch.lab_id] : null;
        var lbBest = lb ? Number((cs.labBest[ch.lab_id] && cs.labBest[ch.lab_id].best_pass_rate) || 0) : 0;
        partMap[pnum].chapters.push({
          chapter_slug: ch.chapter_slug, chapter_num: ch.chapter_num, part_num: pnum, part_title: ch.part_title,
          lesson_code: ch.lesson_code || "", study_mode: ch.study_mode || "", week_range: ch.week_range || "",
          title: ch.title, subtitle: ch.subtitle, estimated_min: ch.estimated_min || 10, difficulty: ch.difficulty || 2,
          status: p.status || "not_started", lab_id: ch.lab_id || null, lab_best_pass_rate: lbBest,
          sims: ch.sims, sim_wins: cs.simWins,
          quiz_done: qDone, quiz_total: qList.length,
          acceptance_done: (ck.acceptance_done || []).length, acceptance_total: (ch.acceptance_tests || []).length,
        });
      });
      return ok({
        course_id: courseId,
        stats: stats,
        parts: partOrder.map(function (n) { return partMap[n]; }),
        office_safe_count: bundle.office_safe_count || 0,
        home_bench_count: bundle.home_bench_count || 0,
        role_gates: bundle.role_gates || [],
        safety_rules: bundle.safety_rules || [],
        official_refs: bundle.official_refs || [],
      });
    }

    var mChProg = sub.match(/^\/book\/chapters\/([^/]+)\/progress$/);
    if (mChProg && method === "POST") {
      var pSlug = decodeURIComponent(mChProg[1]);
      var pCh = (bundle.chapters || []).find(function (c) { return c.chapter_slug === pSlug; });
      if (!pCh) return fail(404, "Chapter not found");
      var reqStatus = String(body.status || "in_progress");
      if (courseId === "robotics" && reqStatus === "completed") {
        var errs = [];
        var accTotal = (pCh.acceptance_tests || []).length;
        var ckDone = ((cs.checks[pSlug] || {}).acceptance_done || []).length;
        if (accTotal > 0 && ckDone < accTotal) errs.push("Check off all " + accTotal + " acceptance tests (" + ckDone + "/" + accTotal + " done)");
        if (pCh.lab_id && labsMap[pCh.lab_id]) {
          var best = Number((cs.labBest[pCh.lab_id] && cs.labBest[pCh.lab_id].best_pass_rate) || 0);
          if (best < 100) errs.push("Pass coding lab " + pCh.lab_id + " at 100% (currently " + best + "%)");
        }
        if (errs.length) return fail(400, "Complete before marking lesson done: " + errs.join("; "));
      }
      var curP = cs.progress[pSlug] || { status: "not_started", notes: "" };
      if (body.status !== undefined) curP.status = reqStatus;
      if (body.notes !== undefined) curP.notes = String(body.notes);
      curP.updated_at = new Date().toISOString();
      cs.progress[pSlug] = curP;
      saveStore(ctx.store);
      return ok({ ok: true, progress: curP });
    }

    var mChChk = sub.match(/^\/book\/chapters\/([^/]+)\/checks$/);
    if (mChChk && method === "POST") {
      var cSlug = decodeURIComponent(mChChk[1]);
      var nextChk = {
        acceptance_done: Array.isArray(body.acceptance_done) ? body.acceptance_done : [],
        portfolio_done: Array.isArray(body.portfolio_done) ? body.portfolio_done : [],
        repo_folder: String(body.repo_folder || ""),
        measurements_log: String(body.measurements_log || ""),
      };
      cs.checks[cSlug] = nextChk;
      saveStore(ctx.store);
      return ok({ ok: true, checks: nextChk });
    }

    var mCh = sub.match(/^\/book\/chapters\/([^/]+)$/);
    if (mCh) {
      var slug = decodeURIComponent(mCh[1]);
      var chs = bundle.chapters || [];
      var idx = chs.findIndex(function (c) { return c.chapter_slug === slug; });
      if (idx < 0) return fail(404, "Chapter not found");
      var ch = chs[idx];
      var prog = cs.progress[slug] || { status: "not_started", notes: "" };
      var checks = cs.checks[slug] || { acceptance_done: [], portfolio_done: [], repo_folder: "", measurements_log: "" };
      var labObj = null;
      if (ch.lab_id && labsMap[ch.lab_id]) {
        var lm = labsMap[ch.lab_id];
        labObj = { lab_id: lm.lab_id, title: lm.title, language: lm.language, hand_code_focus: lm.hand_code_focus, best_pass_rate: Number((cs.labBest[lm.lab_id] && cs.labBest[lm.lab_id].best_pass_rate) || 0) };
      }
      var iqs = (bundle.questions || []).filter(function (q) { return q.skill_id === ch.skill_id; });
      var quizzesOut = (ch.inline_quizzes || []).map(function (q) {
        var qa = cs.quizAnswers[q.quiz_id];
        return Object.assign({}, q, qa ? { last_selected: qa.selected_idx, last_correct: qa.is_correct } : {});
      });
      return ok({
        course_id: courseId,
        chapter: ch,
        progress: prog,
        checks: checks,
        skill: { skill_id: ch.skill_id, current_score: skillScoreFor(cs, ch.skill_id) },
        quizzes: quizzesOut,
        glossary: bundle.glossary || [],
        interview_questions: iqs,
        lab: labObj,
        sim_wins: cs.simWins,
        prev: idx > 0 ? { chapter_slug: chs[idx - 1].chapter_slug, chapter_num: chs[idx - 1].chapter_num, lesson_code: chs[idx - 1].lesson_code || "", title: chs[idx - 1].title } : null,
        next: idx < chs.length - 1 ? { chapter_slug: chs[idx + 1].chapter_slug, chapter_num: chs[idx + 1].chapter_num, lesson_code: chs[idx + 1].lesson_code || "", title: chs[idx + 1].title } : null,
      });
    }

    var mSim = sub.match(/^\/book\/sims\/([^/]+)\/wins$/);
    if (mSim && method === "POST") {
      cs.simWins[decodeURIComponent(mSim[1])] = body.wins;
      saveStore(ctx.store);
      return ok({ ok: true });
    }

    var mQuiz = sub.match(/^\/book\/quizzes\/([^/]+)\/answer$/);
    if (mQuiz && method === "POST") {
      var qid = decodeURIComponent(mQuiz[1]);
      var foundQ = null, foundCh = null;
      (bundle.chapters || []).some(function (c) {
        return (c.inline_quizzes || []).some(function (q) {
          if (q.quiz_id === qid) { foundQ = q; foundCh = c; return true; }
          return false;
        });
      });
      if (!foundQ) return fail(404, "Quiz not found");
      var selIdx = Number(body.selected_index);
      var correct = selIdx === Number(foundQ.correct_index);
      cs.quizAnswers[qid] = { selected_idx: selIdx, is_correct: correct, answered_at: new Date().toISOString() };
      var att = bumpSkill(cs, foundCh.skill_id, correct ? 8 : -2);
      saveStore(ctx.store);
      return ok({ correct: correct, correct_index: Number(foundQ.correct_index), explanation: foundQ.explanation, reteach_analogy: foundQ.reteach_analogy || "", trap_note: foundQ.trap_note || "", attempt: att });
    }

    if (sub === "/book/glossary") {
      var terms = (bundle.glossary || []).map(function (g) {
        var dd = resolveDeepDive(bundle, g.term);
        return Object.assign({}, g, { deep_dive_slug: dd ? dd.slug : null, deep_dive_tier: dd ? dd.tier : null });
      });
      return ok({ terms: terms });
    }

    if (sub === "/book/flashcards") {
      var cards = (bundle.glossary || []).map(function (g) {
        var key = g.related_skill_id || g.term;
        var st = cs.flashcards[key] || { interval_days: 1, ease: 2.5, reps: 0 };
        return { skill_id: key, term: g.term, title: g.term, front: g.plain_definition, back: g.everyday_analogy, why: g.why_interviewers_ask, interval_days: st.interval_days, reps: st.reps };
      });
      return ok({ cards: cards });
    }

    if (sub === "/book/flashcards/review" && method === "POST") {
      var sk = String(body.skill_id || "");
      var rating = String(body.rating || "good");
      var fc = cs.flashcards[sk] || { interval_days: 1, ease: 2.5, reps: 0 };
      if (rating === "again") { fc.reps = 0; fc.interval_days = 1; fc.ease = Math.max(1.3, fc.ease - 0.2); }
      else if (rating === "hard") { fc.reps += 1; fc.interval_days = Math.max(1, Math.round(fc.interval_days * 1.2)); }
      else if (rating === "easy") { fc.reps += 1; fc.interval_days = Math.max(3, Math.round(fc.interval_days * fc.ease * 1.3)); fc.ease += 0.15; }
      else { fc.reps += 1; fc.interval_days = Math.max(2, Math.round(fc.interval_days * fc.ease)); }
      fc.due_at = new Date(Date.now() + fc.interval_days * 86400000).toISOString();
      cs.flashcards[sk] = fc;
      saveStore(ctx.store);
      return ok({ ok: true, card: fc });
    }

    if (sub === "/book/updates") return ok({ updates: bundle.updates || [] });

    if (sub === "/book/deep-dives") {
      var dds = (bundle.deep_dives || []).map(function (d) {
        return Object.assign({}, d, { studied: Boolean(cs.ddStudied[d.slug]) });
      });
      var flagship = dds.filter(function (d) { return d.tier === "flagship"; }).length;
      var studied = dds.filter(function (d) { return d.studied; }).length;
      return ok({ items: dds, stats: { total: dds.length, flagship: flagship, studied: studied } });
    }

    var mDdS = sub.match(/^\/book\/deep-dives\/([^/]+)\/studied$/);
    if (mDdS && method === "POST") {
      var ds = decodeURIComponent(mDdS[1]);
      var targetDd = resolveDeepDive(bundle, ds);
      var keyDd = targetDd ? targetDd.slug : ds;
      cs.ddStudied[keyDd] = Boolean(body.studied !== false);
      saveStore(ctx.store);
      var totalS = (bundle.deep_dives || []).filter(function (d) { return cs.ddStudied[d.slug]; }).length;
      return ok({ ok: true, slug: keyDd, studied: cs.ddStudied[keyDd], stats: { total: (bundle.deep_dives || []).length, studied: totalS } });
    }

    var mDd = sub.match(/^\/book\/deep-dives\/([^/]+)$/);
    if (mDd) {
      var ddObj = resolveDeepDive(bundle, decodeURIComponent(mDd[1]));
      if (!ddObj) return fail(404, "Deep dive not found");
      var gHit = (bundle.glossary || []).find(function (g) { return String(g.term || "").toLowerCase() === String(ddObj.term || "").toLowerCase(); }) || {};
      var ddCh = bundle.chapters.find(function (c) { return c.chapter_slug === ddObj.chapter_slug; });
      return ok(Object.assign({}, gHit, ddObj, { sim: ddObj.sim || ddCh.sims[0], sim_wins: cs.simWins[ddObj.sim || ddCh.sims[0]], studied: Boolean(cs.ddStudied[ddObj.slug]) }));
    }

    if (sub === "/progress") {
      var prStats = courseStats(bundle, labsMap, cs);
      return ok({
        metrics: {
          overall_readiness: prStats.overall_readiness,
          chapters_completed: prStats.chapters_completed,
          total_chapters: prStats.total_chapters,
          labs_passed: prStats.labs_passed,
          total_labs: prStats.total_labs,
          quiz_attempts: prStats.quiz_attempts,
        },
        skills: (bundle.skills || []).map(function (s) { return Object.assign({}, s, { current_score: skillScoreFor(cs, s.skill_id) }); }),
        study_targets: [],
      });
    }

    if (sub === "/labs") {
      var list = Object.keys(labsMap).sort().map(function (id) {
        var l = labsMap[id];
        var b = cs.labBest[id] || {};
        return { lab_id: id, title: l.title, language: l.language, skill_id: l.skill_id, estimated_min: l.estimated_min, best_pass_rate: Number(b.best_pass_rate || 0), attempts: Number(b.attempts || 0), local_cmd: l.local_cmd };
      });
      return ok({ labs: list });
    }

    var mLabAct = sub.match(/^\/labs\/([^/]+)\/(save|reset|run|grade|mark-local-pass)$/);
    if (mLabAct && method === "POST") {
      var lid = decodeURIComponent(mLabAct[1]);
      var act = mLabAct[2];
      var lab = labsMap[lid];
      if (!lab) return fail(404, "Lab not found");
      if (act === "save") {
        cs.labCode[lid] = String(body.code || "");
        saveStore(ctx.store);
        return ok({ ok: true });
      }
      if (act === "reset") {
        delete cs.labCode[lid];
        saveStore(ctx.store);
        return ok({ ok: true, code: lab.starter_code });
      }
      if (act === "mark-local-pass") {
        var prevB = cs.labBest[lid] || { best_pass_rate: 0, attempts: 0 };
        prevB.best_pass_rate = 100;
        prevB.attempts += 1;
        prevB.last_passed_at = new Date().toISOString();
        cs.labBest[lid] = prevB;
        var attL = bumpSkill(cs, lab.skill_id, 20);
        saveStore(ctx.store);
        return ok({ ok: true, pass_rate: 100, passed_tests: 1, failed_tests: 0, output_excerpt: "Marked verified locally (100%).", recorded_attempt: attL });
      }
      var curCode = body.code !== undefined ? String(body.code) : (cs.labCode[lid] || lab.starter_code);
      cs.labCode[lid] = curCode;
      saveStore(ctx.store);

      if (lab.language === "c" || lab.language === "cpp") {
        var guide = "C/C++ labs compile locally for accurate hardware/compiler warnings.\n\nRun in your cloned repo:\n  " + lab.local_cmd + "\n\nClick 'View Tests' to inspect " + lab.test_filename + ", or click 'Mark Verified Locally (100%)' once your tests pass.";
        if (act === "run") return ok({ ok: true, stage: "local", stdout: guide, stderr: "", duration_ms: 0 });
        return ok({ ok: false, pass_rate: Number((cs.labBest[lid] && cs.labBest[lid].best_pass_rate) || 0), passed_tests: 0, failed_tests: 0, output_excerpt: guide });
      }

      if (act === "run") {
        var runRes = lab.language === "javascript" ? await runJsLab(curCode, body.scratchpad || "") : await runPython(curCode, body.scratchpad || "");
        return ok(runRes);
      }

      var grRes = lab.language === "javascript" ? await gradeJsLab(curCode) : await gradePython(lab, curCode);
      var lbRec = cs.labBest[lid] || { best_pass_rate: 0, attempts: 0 };
      lbRec.attempts += 1;
      if (grRes.pass_rate > lbRec.best_pass_rate) lbRec.best_pass_rate = grRes.pass_rate;
      if (grRes.pass_rate >= 100) lbRec.last_passed_at = new Date().toISOString();
      cs.labBest[lid] = lbRec;
      var recAtt = bumpSkill(cs, lab.skill_id, grRes.pass_rate >= 100 ? 15 : 2);
      saveStore(ctx.store);
      return ok(Object.assign({}, grRes, { recorded_attempt: recAtt }));
    }

    var mLab = sub.match(/^\/labs\/([^/]+)$/);
    if (mLab) {
      var id2 = decodeURIComponent(mLab[1]);
      var l2 = labsMap[id2];
      if (!l2) return fail(404, "Lab not found");
      var b2 = cs.labBest[id2] || {};
      return ok({
        lab: { lab_id: id2, title: l2.title, language: l2.language, filename: l2.starter_filename, test_filename: l2.test_filename, test_code: l2.test_code, local_cmd: l2.local_cmd, best_pass_rate: Number(b2.best_pass_rate || 0), attempts: Number(b2.attempts || 0) },
        code: cs.labCode[id2] !== undefined ? cs.labCode[id2] : l2.starter_code,
      });
    }

    return fail(404, "Not found: " + path);
  }

  window.NextChapterRuntime = {
    handleApi: handleApi,
    exportProgressJson: function () { return JSON.stringify(loadStore(), null, 2); },
    importProgressJson: function (text) {
      var parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object") throw new Error("Invalid backup JSON");
      var clean = { version: 1, "ai-engineer": Object.assign(emptyCourseState(), parsed["ai-engineer"] || {}), robotics: Object.assign(emptyCourseState(), parsed.robotics || {}) };
      saveStore(clean);
      return true;
    },
    resetAllProgress: function () {
      try { localStorage.removeItem(STORE_KEY); } catch (_) {}
      return true;
    },
    getStorageKey: function () { return STORE_KEY; },
  };
})();
