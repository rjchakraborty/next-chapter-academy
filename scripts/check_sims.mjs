// Headless gate for every simulator: node scripts/check_sims.mjs [keyPrefix]
// Proves that each sim renders cleanly at its control extremes, that every control and fault
// changes something visible, that no mission is pre-solved, and that every mission is winnable.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const win = {};
const ctx = vm.createContext({ window: win, console, performance });
const dir = path.join(ROOT, "public/assets/sims");
for (const f of ["engine.js", ...fs.readdirSync(dir).filter((x) => x.endsWith(".js") && x !== "engine.js").sort()]) {
  vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
}
const E = win.NcaSimEngine;
const SIMS = win.NCA_SIMS;
const only = process.argv[2] || "";
const errors = [];
const fail = (key, msg) => errors.push(`${key}: ${msg}`);

// Which sims the content refers to.
const used = new Map();
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(path.join(ROOT, "content"))) {
  const j = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const c of j.chapters || []) {
    if (!c.sims || !c.sims.length) fail(c.chapter_slug, "lesson has no simulator");
    for (const k of c.sims || []) {
      if (used.has(k)) fail(k, `duplicate: used by ${used.get(k)} and ${c.chapter_slug}`);
      used.set(k, c.chapter_slug);
    }
  }
}
for (const f of walk(path.join(ROOT, "content"))) {
  for (const d of JSON.parse(fs.readFileSync(f, "utf8")).deep_dives || []) {
    if (d.sim && !used.has(d.sim)) fail(d.slug, `deep dive points at unknown sim ${d.sim}`);
  }
}
for (const k of used.keys()) if (!SIMS[k] && k.startsWith(only)) fail(k, "referenced by content but not implemented");
for (const k of Object.keys(SIMS)) if (!used.has(k)) fail(k, "implemented but not referenced by any lesson");

const clone = (o) => JSON.parse(JSON.stringify(o));
const bad = /\bNaN\b|\bundefined\b|\bInfinity\b|\[object /;

function run(key, p, state, where) {
  let out;
  try { out = E.evaluate(p, state, 0.5); } catch (e) { fail(key, `${where}: threw ${e.message}`); return ""; }
  if (!out) return "";
  const text = JSON.stringify([out.meters, out.summary, out.svg]);
  const hit = text.match(bad);
  if (hit) fail(key, `${where}: "${hit[0]}" in output near ...${text.slice(Math.max(0, hit.index - 50), hit.index + 20)}`);
  E.missionsOf(p).forEach((m, i) => {
    try {
      const r = E.checkMission(p, i, state, out);
      if (bad.test(r.hint)) fail(key, `${where}: mission ${i + 1} hint contains ${r.hint.match(bad)[0]}`);
    } catch (e) { fail(key, `${where}: mission ${i + 1} check threw ${e.message}`); }
  });
  return JSON.stringify([out, E.missionsOf(p).map((_, i) => E.checkMission(p, i, state, out))]);
}

const values = (c, cur) => {
  if (c.kind === "slider") return [c.min, c.max, c.min + Math.round((c.max - c.min) / 2 / c.step) * c.step];
  if (c.kind === "toggle") return [!cur];
  if (c.kind === "select") return c.options.map((o) => String(typeof o === "object" ? o.value : o));
  if (c.kind === "text") return ["", "x", "a much longer line, with \"quotes\" & <tags>"];
  return [];
};

const scenes = new Map();
let n = 0;
for (const [key, p] of Object.entries(SIMS)) {
  if (!key.startsWith(only)) continue;
  n += 1;
  const missions = E.missionsOf(p);
  if (missions.length < 2) fail(key, "expected at least two missions");
  const sols = p.solutions || [];
  const bases = [E.freshState(p), ...sols.map((s) => Object.assign(E.freshState(p), clone(s)))];
  bases.forEach((b, i) => run(key, p, b, i ? `solution ${i}` : "initial"));
  const scene = E.evaluate(p, clone(bases[0]), 0)?.svg;
  if (!scene) fail(key, "no opening diagram");
  else if (scenes.has(scene)) fail(key, `identical opening diagram to ${scenes.get(scene)}`);
  else scenes.set(scene, key);
  for (const c of p.controls || []) {
    if (c.kind === "button") {
      if (p.mode === "lab" && !p.onAction) fail(key, `button ${c.id} has no onAction`);
      if (p.mode !== "lab") {
        const pressed = clone(bases[0]);
        pressed[c.id] = (pressed[c.id] || 0) + 1;
        if (run(key, p, pressed, c.id) === run(key, p, clone(bases[0]), "base"))
          fail(key, `button ${c.id} has no effect`);
      }
      continue;
    }
    if (bases[0][c.id] === undefined) fail(key, `control ${c.id} has no initialState value`);
    let live = false;
    for (const b of bases) {
      const value = b[c.id];
      if (c.kind === "slider") {
        const steps = (value - c.min) / c.step;
        if (!Number.isFinite(steps) || value < c.min || value > c.max || Math.abs(steps - Math.round(steps)) > 1e-6)
          fail(key, `${c.id}=${value} is unreachable on the slider`);
      }
      if (c.kind === "select" && !values(c, value).includes(String(value)))
        fail(key, `${c.id}=${value} is absent from the options`);
      const seen = new Set([run(key, p, clone(b), "base")]);
      for (const v of values(c, b[c.id])) seen.add(run(key, p, Object.assign(clone(b), { [c.id]: v }), `${c.id}=${v}`));
      if (seen.size > 1) live = true;
    }
    if (!live) fail(key, `control ${c.id} never changes the output (dead control)`);
  }
  for (const f of p.faults || []) {
    let live = false;
    for (const b of bases) {
      const s = clone(b);
      s.faults[f.id] = !s.faults[f.id];
      if (run(key, p, clone(b), "base") !== run(key, p, s, `fault ${f.id}`)) live = true;
    }
    if (!live) fail(key, `fault ${f.id} never changes the output`);
  }
  if (p.step) {
    const s = clone(bases[0]);
    try { for (let i = 0; i < 300; i++) p.step(s, 0.05); } catch (e) { fail(key, `step threw ${e.message}`); }
    run(key, p, s, "after 15 s of stepping");
  }
  // solutions[i] is the state patch that wins mission i.
  missions.forEach((_, i) => {
    const init = E.freshState(p);
    if (E.checkMission(p, i, init, E.evaluate(p, init, 0)).passed) fail(key, `mission ${i + 1} is already solved at start`);
    if (!sols[i]) return fail(key, `no solutions[${i}] proving mission ${i + 1} is winnable`);
    const st = bases[i + 1];
    const r = E.checkMission(p, i, st, E.evaluate(p, st, 0));
    if (!r.passed) fail(key, `solutions[${i}] does not win: ${r.hint}`);
  });
}

// Known results independent of mission predicates. Check boundary cases and units.
const covered = new Set();
function expectReading(key, patch, meter, expected) {
  if (!key.startsWith(only)) return;
  covered.add(key);
  const p = SIMS[key];
  if (!p) return fail(key, "missing reference case");
  const state = Object.assign(E.freshState(p), patch);
  const actual = E.evaluate(p, state, 0).meters.find(m => m.k === meter)?.v;
  if (String(actual) !== String(expected)) fail(key, `${meter}: expected ${expected}, saw ${actual}`);
}

expectReading("chunking", { size: 30, overlap: 10 }, "Indexed", 140);
expectReading("parent_child_chunking", { size: 20, radius: 40 }, "Sent", 100);
expectReading("embedding", { angle: 60, length: 2 }, "Dot", "1.000");
expectReading("hnsw", { beam: 2 }, "Distance", 25);
expectReading("bm25", { tf: 1, length: 100 }, "Score", "1.0000");
expectReading("rrf", { offset: 60, rank: 2 }, "Shared", (2 / 62).toFixed(4));
expectReading("cross_encoder_reranker", { n: 7, batch: 3 }, "Latency", "24 ms");
expectReading("pre_filtering", { limit: 5, pre: false }, "Delivered", 2);
expectReading("query_rewriting", { terms: 2, noise: true }, "Coverage", "60%");
expectReading("ttft", { tokens: 500, queue: 50, more: 30 }, "Completion", "770 ms");
expectReading("cost_router", { cut: 80, retry: true }, "Credits", 230);
expectReading("prompt_caching", { offset: 850, block: 128 }, "Reused", 768);
expectReading("token_bucket", { cap: 6, rate: 2 }, "Rejected", 10);
expectReading("asyncio_timeline", { cpu: 5, cooperative: true }, "Elapsed", "120 ms");
expectReading("sse", { batch: 5, proxy: false }, "Headers", "180 B");
expectReading("dag_scheduler", { search: 60, parallel: true }, "Makespan", "150 ms");
expectReading("rob_ch03_l04", { flip: false }, "Computed CRC", "cdc5");
expectReading("rob_ch03_l05", { baud: 9600, byte: 170 }, "Decoded", "0xaa");
expectReading("rob_ch04_l04", { width: 1, thick: false }, "Drop", "98.3 mV");
expectReading("rob_ch05_l04", { kp: 0, ki: 0, kd: 0 }, "Final error", "119.99 rpm");
expectReading("rob_ch05_l05", { left: 30, right: 30 }, "Travel", "60 cm");
expectReading("rob_ch05_l06", { speed: 2, brake: 4 }, "Stop", "0.900 m");
expectReading("rob_ch06_l04", { yaw: 90, mount: 90 }, "X", "-2.00");
expectReading("rob_ch07_l01", { step: 20, sub: false }, "Step multiplier", "-1.0000");
expectReading("rob_ch08_l02", { p: 4, r: 1 }, "Estimate", "3.600 m");
expectReading("rob_ch08_l03", { hits: 0, misses: 0 }, "Occupied", "50.00%");
expectReading("rob_ch08_l04", { penalty: 4, block: true }, "Cost", 10);
expectReading("rob_ch11_l02", { power: 15, reserve: 20 }, "Runtime", "2.88 h");
expectReading("rob_ch12_l01", { cap: 200, load: 400 }, "Minimum", "3.080 V");

// Reference examples independent of mission predicates. Empty patches use the lesson fixture.

expectReading("softmax", { logits: [0,0,0,0,0,0] }, "Top token", "16.7%");
expectReading("self_attention", { text: "the bank closed", sel: 1, causal: true }, "Pairs allowed", 6);
expectReading("context_cost", { K: 5, size: 500 }, "Bill at $3 per 1M", "$0.0075");
expectReading("tokenizer", { text: "x" }, "Tokens", 1);
expectReading("bpe", { corpus: "abc:2", done: [] }, "Symbols in corpus", "6 of 6");
expectReading("flashattention", { logn: 14, flash: false }, "Extra HBM memory", "16.0 GiB");
expectReading("kv_cache", { layers: 32, kvh: "8", dt: "2" }, "KV per token", "128 KiB");
expectReading("quantization", { params: 10, bits: 8 }, "Weights at INT8", "10.0 GB");
expectReading("pagedattention", { mode: "contig" }, "Average running", "2.0");
expectReading("fine_tuning_vs_rag", { plan: "ft", strict: 0, change: 0, vol: 200 }, "Total per month", "$445");
expectReading("constrained_decoding", { mask: true, tape: [] }, "Chance the next token is illegal", "0.0%");
expectReading("tool_calling", {}, "Correct refunds", "$0");
expectReading("react_loop", { n: 1 }, "Cost at $3 per 1M", "$0.005");
expectReading("mcp", {}, "Rows destroyed", 120);
expectReading("idempotency", { key: "stable", write: "before" }, "Money lost at $500 each", "$0");
expectReading("recall_at_k", { k: 9 }, "Recall@9", "1.00");
expectReading("groundedness", { got: [true,true,true] }, "Needed facts retrieved", "1.00");
expectReading("llm_as_a_judge", { prev: .5, tpr: 1, tnr: 1 }, "Cohen's kappa", "1.00");
expectReading("prompt_injection", {}, "Success per attack", "0.00%");
expectReading("fde_triage", {}, "Loads saved a month", Math.round(.08 * 480));
expectReading("webhook_race", { at: [0,30,60] }, "Invoices written", 1);
expectReading("exponential_backoff_jitter", { clients: 500, capacity: 50 }, "Peak load", "10.0x capacity");
expectReading("canary_rollout", { manual: 10, err: 10, rps: 50 }, "Failed requests", "3,000");
expectReading("gil", { tasks: 4, cpu: 99, io: 0 }, "Finished after", "396 ms");
expectReading("event_loop", { block: 100 }, "Max logins per second", 10);
expectReading("pagination", { seen: [] }, "Seen twice", 0);
expectReading("b_tree_index", { rows: 6, sel: -3 }, "Rows matched", "1,000");
expectReading("acid_transaction", { how: "naive", order: "ABABABABB" }, "Cash paid out", 160);
expectReading("cache_stampede", { guard: "lock" }, "Rebuild queries", 1);
expectReading("frame_budget", { scope: "list", isolate: true }, "Dropped", 0);
expectReading("k8s_probes", { startup: true }, "Rollout", "done at 100 s");
expectReading("star_story", { ends: [15,25,85,120], pick: ["crop"] }, "Time on what you did", "100%");
expectReading("rob_ch01_l01", { r_series: 300 }, "LED Current", "10.0 mA");
expectReading("rob_ch01_l02", {}, "Loaded Vout", "2.00 V");
expectReading("rob_ch01_l03", { c_uf: 50 }, "Time Const tau", "500 ms");
expectReading("rob_ch01_l04", { v_gate: 0, faults: {} }, "FET State", "OFF");
expectReading("rob_ch01_l05", { power_on: false, current_limit_ma: 200, faults: {} }, "DMM Readout", "330 ohm");
expectReading("rob_ch01_l06", { pullup: true, use_isr: true, debounce_ms: 40, faults: {} }, "Clean count", 1);
expectReading("rob_ch02_l01", { bit: 3, reload: true }, "Register", "00000101");
expectReading("rob_ch02_l02", { busy: 15 }, "Worst delay", "10 ms");
expectReading("rob_ch02_l03", { adc_bits: 8, v_in: 1.65, v_ref: 3.3, faults: {} }, "ADC Code", "128 / 255");
expectReading("rob_ch02_l03", { adc_bits: 8, v_ref: 3.3, faults: {} }, "Step Size", "12.89 mV");
expectReading("rob_ch02_l03", { v_ref: 2.2, duty_pct: 50, faults: {} }, "PWM Avg V", "1.65 V");
expectReading("rob_ch02_l04", { period: 5, service: 5 }, "Lost", 0);
expectReading("rob_ch02_l05", { pullup_kohm: 2.5, bus_cap_pf: 80, faults: {} }, "Rise / limit", "227 / 300 ns");
expectReading("rob_ch02_l06", { timeout: 110 }, "First stop", "350 ms");
expectReading("rob_ch03_l01", { priority: true }, "Finish", "8 ms");
expectReading("rob_ch03_l02", { slots: 3, inherit: false }, "Dropped", 5);
expectReading("rob_ch03_l03", { all: true, timeout: 80 }, "Expiry", "200 ms");
expectReading("rob_ch03_l04", { id: 256 }, "Winner", "ID tie");
expectReading("rob_ch03_l05", { baud: 9600, byte: 255 }, "Decoded", "0xff");
expectReading("rob_ch03_l06", { action_btn: 4, signed_fw: true, self_test_pass: true, timeout_ms: 1000, faults: {} }, "FSM State", "ROLLBACK");
expectReading("rob_ch04_l01", { reg_type: "buck", faults: {} }, "Regulator Heat", "0.18 W");
expectReading("rob_ch04_l02", { drivers: 2 }, "Level", "Conflict");
expectReading("rob_ch04_l03", { trace_w_mm: 1, faults: {} }, "Trace I Cap", "2.39 A");
expectReading("rob_ch04_l04", { width: 2, thick: true }, "Drop", "24.6 mV");
expectReading("rob_ch04_l05", { limit: 50, short: false }, "Rail", "1.650 V");
expectReading("rob_ch04_l06", { length: 25 }, "Loss", "25 mW");
expectReading("rob_ch05_l01", { ratio: 30, slope: 10 }, "Margin", (.016 * 30 / (.981 * Math.sin(Math.PI / 18))).toFixed(2));
expectReading("rob_ch05_l02", { dir: "fwd", duty_pct: 60, faults: {} }, "Motor Current", "0.90 A");
expectReading("rob_ch05_l03", { cycles: 12, reverse: true, full: true }, "Counts", -48);
expectReading("rob_ch05_l04", { kp: 0, ki: 0, kd: 0 }, "Overshoot", "0.00%");
expectReading("rob_ch05_l05", { left: -10, right: 10 }, "Heading", "1.00 rad");
expectReading("rob_ch05_l06", { speed: 1, brake: 2 }, "Stop", "0.450 m");
expectReading("rob_ch06_l01", { interval: 4, retry: true }, "Recovery", "8 s");
expectReading("rob_ch06_l02", { domain: 7, type: true, remap: false }, "Connected", false);
expectReading("rob_ch06_l03", { reliable: true }, "QoS match", true);
expectReading("rob_ch06_l04", { yaw: 0, mount: 180 }, "X", "-1.00");
expectReading("rob_ch06_l05", { baud: 115.2, hz: 100 }, "Slack", "3.444 ms");
expectReading("rob_ch06_l06", { rate: 2, fast: false }, "Last wait", "95.00 ms");
expectReading("rob_ch07_l01", { step: 10, sub: false }, "Step multiplier", "0.0000");
// First 80 Park–Miller samples from seed 103, scaled to ±12 cm, RMS 6.965748.
expectReading("rob_ch07_l02", { noise: 12, window: 1 }, "RMS", "6.97 cm");
expectReading("rob_ch07_l03", { timeout: 100, latency: 20 }, "Failed", 0);
expectReading("rob_ch07_l04", { gain: 1, lag: 120 }, "MAE", "0.00 cm");
expectReading("rob_ch07_l05", { slow: 2, tail: 200 }, "p95", "200 ms");
expectReading("rob_ch08_l01", { speed: 1.5, duration: 100 }, "Skew", "15.00 cm");
expectReading("rob_ch08_l02", { p: 1, r: 1 }, "Estimate", "3.000 m");
expectReading("rob_ch08_l03", { hits: 1, misses: 0 }, "Occupied", "75.00%");
expectReading("rob_slam_loop_closure", { weight: 75, bias: 10 }, "Residual", "10.0 cm");
expectReading("rob_ch08_l04", { block: false, penalty: 3 }, "Moves", 8);
expectReading("rob_ch08_l05", { gain: 1 }, "Error", "0.00 cm");
expectReading("rob_ch09_l01", { hfov: 90 }, "True fx for this image", "320.0 px");
expectReading("rob_lens_distortion", { k1: 0, k2: 0, noise: 0, m1: 0, m2: 0 }, "Worst error in full frame", "0.0 px");
expectReading("rob_ch09_l02", {}, "Precision TP/(TP+FP)", "0.80");
expectReading("rob_ch09_l03", { b: 12 }, "Disparity d", "36.0 px");
expectReading("rob_ch09_l04", {}, "Frame rate", (1000 / 343).toFixed(1) + " fps");
expectReading("rob_ch09_l05", {}, "Obstacle misplaced by", (.515 * 80).toFixed(1) + " cm");
expectReading("rob_ch09_l06", {}, "Route", "28.2 m");
expectReading("rob_ch10_l01", {}, "q1 / q2", "-11.5 / 80.4 deg");
expectReading("rob_ch10_l02", { load: .1 }, "Gravity torque", "0.584 N m");
expectReading("rob_ch10_l03", {}, "Real box clearance", "COLLISION");
expectReading("rob_ch10_l04", { yaw: 0, x: 20, y: 25 }, "Pick error", "5.00 mm");
expectReading("rob_ch10_l05", { scale: 100, limit: false }, "Absolute peak", "60 cm/s");
expectReading("rob_ch10_l06", { speed: 31, known: true, confirm: true }, "Verdict", "Deny");
expectReading("rob_ch11_l01", { gap: .8, tol: .2 }, "Worst clearance", "0.40 mm");
expectReading("rob_ch11_l02", { reserve: 20, power: 20 }, "Runtime", "2.16 h");
expectReading("rob_ch11_l03", { offset: -5 }, "Overlap", "7 mm");
expectReading("rob_ch11_l04", { occ: 5, detect: 2 }, "Drive RPN", 90);
expectReading("rob_ch11_l05", { version: 4, valid: true, healthy: true }, "Decision", "Reject");
expectReading("rob_ch11_l06", { reject: 0, setup: 200 }, "Per good board", "$20.00");
expectReading("rob_ch12_l01", { cap: 100, load: 200 }, "Minimum", "3.090 V");
expectReading("rob_ch12_l02", { direct: true, energy: 15 }, "Energy margin", "1 Wh");
expectReading("rob_ch12_l03", { width: 60, error: -5 }, "Minimum gap", "5 mm");
expectReading("rob_ch12_l04", { interval: 20 }, "Bad samples", 3);
for (const key of used.keys()) if (key.startsWith(only) && !covered.has(key)) fail(key, "no reference check");

console.log(`${n} simulators checked, ${used.size} referenced by lessons, ${errors.length} problem(s)`);
errors.slice(0, 200).forEach((e) => console.log("  " + e));
process.exit(errors.length ? 1 : 0);
