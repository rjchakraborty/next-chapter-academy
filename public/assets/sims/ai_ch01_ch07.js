/* AI Engineer simulators, chapters 1-7. */
(function () {
  "use strict";
  var S = (window.NCA_SIMS = window.NCA_SIMS || {});

  /* ---------------- Chapter 2: decoding ---------------- */
  var WORDS = ["Paris", "Lyon", "London", "a", "the", "banana"];

  function decode(s) {
    var T = s.temp;
    var top = Math.max.apply(null, s.logits);
    var argmax = s.logits.indexOf(top);
    var p = s.logits.map(function (l, i) { return T === 0 ? (i === argmax ? 1 : 0) : Math.exp((l - top) / T); });
    var z = p.reduce(function (a, b) { return a + b; }, 0);
    p = p.map(function (v) { return v / z; });
    var order = p.map(function (_, i) { return i; }).sort(function (a, b) { return p[b] - p[a]; });
    var keep = {}, cum = 0, n = 0;
    order.forEach(function (i) {
      if (n >= s.top_k || (n > 0 && cum >= s.top_p - 1e-12)) return;
      keep[i] = true; cum += p[i]; n += 1;
    });
    var q = p.map(function (v, i) { return keep[i] ? v / cum : 0; });
    var H = q.reduce(function (a, v) { return v > 0 ? a - v * Math.log2(v) : a; }, 0);
    return { p: p, q: q, kept: n, entropy: H };
  }

  S.softmax = {
    slug: "softmax", mode: "lab", badge: "Decoder",
    title: "Next-Token Sampler",
    subtitle: "Drag the logits, then shape them with temperature, top-k and top-p. Sample to see what the model would really say.",
    controls: [
      { id: "temp", kind: "slider", label: "Temperature", min: 0, max: 2, step: 0.05 },
      { id: "top_k", kind: "slider", label: "Top-k", min: 1, max: 6, step: 1 },
      { id: "top_p", kind: "slider", label: "Top-p", min: 0.05, max: 1, step: 0.05 },
      { id: "sample", kind: "button", label: "Sample 100 tokens" }
    ],
    initialState: { temp: 1, top_k: 6, top_p: 1, logits: [4.2, 3.1, 2.4, 1.6, 1.2, -1], counts: [0, 0, 0, 0, 0, 0], seed: 1 },
    onDrag: function (s, id, x, y) { s.logits[Number(id.slice(1))] = Math.round((6 - (y - 60) / 20) * 10) / 10; s.logits = s.logits.map(function (v) { return Math.max(-2, Math.min(6, v)); }); s.counts = [0, 0, 0, 0, 0, 0]; },
    onAction: function (s, id) {
      if (id !== "sample") return;
      var q = decode(s).q, c = [0, 0, 0, 0, 0, 0], r = s.seed;
      for (var n = 0; n < 100; n++) {
        r = (r * 16807) % 2147483647;
        var u = r / 2147483647, cum = 0, pick = 5;
        for (var i = 0; i < 6; i++) { cum += q[i]; if (u < cum) { pick = i; break; } }
        c[pick] += 1;
      }
      s.seed = r; s.counts = c;
    },
    view: function (s, k) {
      var d = decode(s), out = "", drawn = s.counts.some(Boolean);
      out += k.txt(20, 28, "LOGITS (drag)", { size: 12, fill: k.pal.muted, mono: true }) + k.txt(330, 28, "PROBABILITY AFTER T, TOP-K, TOP-P", { size: 12, fill: k.pal.muted, mono: true });
      out += k.line(20, 180, 290, 180, k.pal.border, 1.5) + k.txt(292, 184, "0", { size: 12, fill: k.pal.muted });
      WORDS.forEach(function (w, i) {
        var x = 42 + i * 45, y = 60 + (6 - s.logits[i]) * 20;
        out += k.line(x, 180, x, y, k.pal.sig, 5) + k.handle("l" + i, x, y, "Logit for " + w);
        out += k.txt(x, s.logits[i] < 0 ? y + 28 : y - 16, s.logits[i].toFixed(1), { size: 12, anchor: "middle", mono: true }) + k.txt(x, 262, w, { size: 12, anchor: "middle" });
        var by = 46 + i * 37, cut = d.q[i] === 0;
        out += k.txt(390, by + 17, w, { anchor: "end", fill: cut ? k.pal.muted : k.pal.text });
        out += k.rect(400, by, 230, 24, { fill: k.pal.scopeBg }) + k.rect(400, by, 230 * d.p[i], 24, { fill: "#1f2a3b", stroke: "none" });
        out += k.rect(400, by, 230 * d.q[i], 24, { fill: k.pal.ok, "fill-opacity": 0.55, stroke: "none" });
        out += k.txt(640, by + 17, cut ? "cut" : (d.q[i] * 100).toFixed(1) + "%", { mono: true, fill: cut ? k.pal.err : k.pal.ok });
        if (drawn) out += k.txt(408, by + 17, "sampled " + s.counts[i], { size: 12, mono: true });
      });
      return {
        svg: k.svg(280, "Logits on the left become next-token probabilities on the right", out),
        summary: "T=" + s.temp + " top_k=" + s.top_k + " top_p=" + s.top_p + " kept=" + d.kept,
        d: d,
        meters: [
          { k: "Top token", v: (Math.max.apply(null, d.q) * 100).toFixed(1) + "%", tone: "sig" },
          { k: "Tokens still possible", v: String(d.kept), tone: d.kept === 1 ? "warn" : "ok" },
          { k: "Entropy", v: d.entropy.toFixed(2) + " bits" },
          { k: "P(banana)", v: (d.q[5] * 100).toFixed(2) + "%", tone: d.q[5] > 0 ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "Make decoding deterministic: only one token may remain possible.", check: function (s, o) { return { passed: o.d.kept === 1 || s.temp === 0, hint: o.d.kept + " tokens can still be drawn." }; } },
      { label: "Creative but safe: temperature at least 1.2, three or more tokens possible, and banana impossible.", check: function (s, o) {
        if (s.temp < 1.2) return { passed: false, hint: "Raise temperature to 1.2 or more to flatten the distribution." };
        if (o.d.q[5] > 0) return { passed: false, hint: "Banana still has a " + (o.d.q[5] * 100).toFixed(2) + "% chance. Cut the tail." };
        return { passed: o.d.kept >= 3, hint: o.d.kept >= 3 ? "Diverse head, no tail." : "Too strict: only " + o.d.kept + " token(s) survive." };
      } }
    ],
    solutions: [{ temp: 0 }, { temp: 1.3, top_p: 0.9 }]
  };

  /* ---------------- Shared helpers for the sims below ---------------- */
  var OLD_KEYS = Object.keys(S).filter(function (k) { return k !== "softmax"; }); /* packs loaded earlier */
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function clampN(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function cut(s, n) { var a = Array.from(s); return a.length > n ? a.slice(0, n - 2).join("") + ".." : s; }
  function head(k, x, y, t) { return k.txt(x, y, t, { size: 12, fill: k.pal.muted, mono: true }); }
  function has(o, p) { return Object.prototype.hasOwnProperty.call(o, p); }
  function commas(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function rng(seed) { var r = seed; return function () { r = (r * 16807) % 2147483647; return r / 2147483647; }; }
  function gauss(r) { return Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r()); }
  /* Rank positions (1 = highest score); ties keep list order. */
  function order(scores) { return scores.map(function (_, i) { return i; }).sort(function (a, b) { return scores[b] - scores[a] || a - b; }); }
  /* One-slot-per-key memo so animated or heavy sims do not recompute every frame. */
  function memo(fn) { var key = null, val; return function (k) { if (k !== key) { val = fn.apply(null, JSON.parse(k)); key = k; } return val; }; }

  /* ---------------- Chapter 1: self-attention ---------------- */
  /* Toy vectors, set by hand. Dimensions: water, money, thing, action. */
  var VEC = {
    bank: { q: [2.2, 2.2, 0, 0], k: [0.4, 0.4, 1, 0] }, river: { q: [1, 0, 0.6, 1], k: [2.4, 0, 1, 0] },
    money: { q: [0, 1.2, 0.6, 0.6], k: [0, 2.4, 1, 0] }, loan: { q: [0, 1.5, 0.5, 0.5], k: [0, 2, 1, 0] },
    flooded: { q: [1.5, 0, 1.6, 0], k: [1.4, 0, 0, 1.6] }, closed: { q: [0.2, 0.4, 2, 0], k: [0, 0.2, 0, 1.6] },
    water: { q: [1.4, 0, 0.6, 0.6], k: [2.2, 0, 1, 0] }, cash: { q: [0, 1.4, 0.6, 0.6], k: [0, 2.2, 1, 0] }
  };
  var SMALL = { the: 1, a: 1, an: 1, of: 1, to: 1, and: 1, after: 1, near: 1, by: 1, in: 1, on: 1, is: 1, was: 1, my: 1, with: 1, at: 1, from: 1, "for": 1 };
  function vecOf(w) {
    if (has(VEC, w)) return VEC[w];
    if (has(SMALL, w)) return { q: [0.1, 0.1, 1, 0.4], k: [0.1, 0.1, 0, 0.1] };
    var h = 7; for (var i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) % 9973;
    var r = rng(h + 1), v = function () { return Math.round(r() * 14) / 10; };
    return { q: [v() * 0.4, v() * 0.4, v(), v()], k: [v() * 0.4, v() * 0.4, v(), v()] };
  }
  function attention(s) {
    var toks = (s.text.toLowerCase().match(/[^\s.,!?;:]+/g) || ["(empty)"]).slice(0, 8);
    var ed = s.edits || {};
    var Q = toks.map(function (w) { return has(ed, w) ? ed[w] : vecOf(w).q; });
    var K = toks.map(function (w) { return vecOf(w).k; });
    var div = s.scale ? 2 : 1; /* sqrt(d) with d = 4 */
    var S = Q.map(function (q) { return K.map(function (kv) { return sum(q.map(function (v, i) { return v * kv[i]; })) / div; }); });
    var W = S.map(function (row, i) {
      var e = row.map(function (v, j) { return s.causal && j > i ? 0 : Math.exp(v); }), z = sum(e);
      return e.map(function (v) { return v / z; });
    });
    return { toks: toks, Q: Q, K: K, S: S, W: W, sel: Math.min(s.sel, toks.length - 1) };
  }
  S.self_attention = {
    slug: "self_attention", mode: "lab", badge: "Attention",
    title: "Attention Heatmap Workbench",
    subtitle: "Type a sentence, click a row to pick the token that is looking, and drag its Query vector to change what it looks for.",
    controls: [
      { id: "text", kind: "text", label: "Sentence (first 8 words)", maxLength: 70 },
      { id: "causal", kind: "toggle", label: "Causal mask (no peeking ahead)" },
      { id: "scale", kind: "toggle", label: "Divide by sqrt(d)" }
    ],
    initialState: { text: "the bank closed after the river flooded", causal: true, scale: true, sel: 1, edits: {} },
    onAction: function (s, id, arg) { if (id === "row") s.sel = Number(arg); },
    onDrag: function (s, id, x) {
      var a = attention(s), w = a.toks[a.sel], q = a.Q[a.sel].slice();
      q[Number(id.slice(1))] = Math.round(clampN((x - 560) / 40, -3, 3) * 10) / 10;
      s.edits[w] = q;
    },
    view: function (s, k) {
      var a = attention(s), n = a.toks.length, c = 34, X = 92, Y = 62, out = "", i, j;
      out += head(k, 20, 24, "softmax(QK^T" + (s.scale ? " / sqrt(4)" : "") + "), % per row");
      for (j = 0; j < n; j++) out += k.txt(X + j * c + c / 2, 42 + (j % 2) * 13, cut(a.toks[j], 8), { size: 12, anchor: "middle", fill: k.pal.muted });
      for (i = 0; i < n; i++) {
        var row = k.txt(X - 6, Y + i * c + 22, cut(a.toks[i], 10), { size: 12, anchor: "end", fill: i === a.sel ? k.pal.sig : k.pal.text, weight: i === a.sel ? "700" : undefined });
        for (j = 0; j < n; j++) {
          var m = s.causal && j > i, w = a.W[i][j];
          row += k.rect(X + j * c, Y + i * c, c - 2, c - 2, { rx: 3, fill: m ? k.pal.scopeBg : k.pal.sig, "fill-opacity": m ? 1 : 0.08 + 0.85 * w });
          row += k.txt(X + j * c + 16, Y + i * c + 21, m ? "-" : String(Math.round(w * 100)), { size: 12, anchor: "middle", mono: true, fill: m ? k.pal.muted : k.pal.text });
        }
        if (i === a.sel) row += k.rect(X - 2, Y + i * c - 2, n * c + 2, c + 2, { fill: "none", stroke: k.pal.sig, "stroke-width": 2 });
        out += k.act("row:" + i, "Select query token " + a.toks[i], row);
      }
      out += head(k, 400, 24, "Query of '" + cut(a.toks[a.sel], 12) + "' (drag)");
      ["water", "money", "thing", "action"].forEach(function (d, q) {
        var y = 52 + q * 30, v = a.Q[a.sel][q];
        out += k.txt(400, y + 4, d, { size: 12, fill: k.pal.muted }) + k.line(440, y, 680, y, k.pal.border, 3) + k.line(560, y - 6, 560, y + 6, k.pal.muted, 1);
        out += k.line(560, y, 560 + v * 40, y, k.pal.sig, 4) + k.handle("q" + q, 560 + v * 40, y, "Query " + d, undefined, 7) + k.txt(715, y + 4, v.toFixed(1), { size: 12, anchor: "end", mono: true });
      });
      out += head(k, 400, 182, "token") + head(k, 456, 182, "key vector") + head(k, 578, 182, "score") + head(k, 664, 182, "weight");
      for (j = 0; j < n; j++) {
        var yy = 202 + j * 19, mm = s.causal && j > a.sel, ww = a.W[a.sel][j];
        out += k.txt(400, yy, cut(a.toks[j], 7), { size: 12, fill: mm ? k.pal.muted : k.pal.text });
        out += k.txt(456, yy, a.K[j].map(function (v) { return v.toFixed(1); }).join(" "), { size: 12, mono: true, fill: k.pal.muted });
        out += k.txt(616, yy, mm ? "-inf" : a.S[a.sel][j].toFixed(2), { size: 12, anchor: "end", mono: true });
        out += k.rect(626, yy - 11, 44 * ww, 13, { rx: 2, fill: k.pal.ok, stroke: "none" }) + k.txt(715, yy, (ww * 100).toFixed(1) + "%", { size: 12, anchor: "end", mono: true });
      }
      var best = a.W[a.sel].indexOf(Math.max.apply(null, a.W[a.sel]));
      var on = function (t) { var x = 0; a.toks.forEach(function (w, q) { if (w === t) x += a.W[a.sel][q]; }); return x; };
      return {
        svg: k.svg(360, "Attention weight heatmap for " + n + " tokens", out),
        summary: "'" + a.toks[a.sel] + "' looks most at '" + a.toks[best] + "'",
        a: a, river: on("river"), money: on("money"), word: a.toks[a.sel],
        meters: [
          { k: "'" + cut(a.toks[a.sel], 10) + "' looks most at", v: cut(a.toks[best], 10) + " " + (a.W[a.sel][best] * 100).toFixed(0) + "%", tone: "sig" },
          { k: "Score grid", v: n + " x " + n + " = " + n * n },
          { k: "Pairs allowed", v: String(s.causal ? n * (n + 1) / 2 : n * n), tone: s.causal ? "ok" : "warn" },
          { k: "Row total", v: sum(a.W[a.sel]).toFixed(2) }
        ]
      };
    },
    missions: [
      { label: "Keep the causal mask on and make bank put at least 50% of its attention on river.", check: function (s, o) {
        if (o.word !== "bank") return { passed: false, hint: "Click the bank row first. You are looking from '" + o.word + "'." };
        if (!s.causal) return { passed: false, hint: "Mask is off, so bank is cheating by reading later words. Turn it back on." };
        return { passed: o.river >= 0.5, hint: "bank gives river " + (o.river * 100).toFixed(0) + "%. " + (o.river === 0 ? "River comes later (or is missing), so it is masked. Retype the sentence with river before bank." : "Drag bank's water query up.") };
      } },
      { label: "Use a sentence with both river and money, and make bank give money at least 70%.", check: function (s, o) {
        if (o.word !== "bank") return { passed: false, hint: "Select the bank row." };
        if (o.a.toks.indexOf("river") < 0 || o.a.toks.indexOf("money") < 0) return { passed: false, hint: "The sentence needs the words river, money and bank." };
        return { passed: o.money >= 0.7, hint: "money gets " + (o.money * 100).toFixed(0) + "%, river " + (o.river * 100).toFixed(0) + "%. Drag bank's money query right and its water query left." };
      } }
    ],
    solutions: [{ text: "after the river flooded the bank closed", sel: 5 }, { text: "river money bank", sel: 2, edits: { bank: [0, 3, 0, 0] } }]
  };

  /* ---------------- Chapter 1: context length ---------------- */
  /* Llama-3-8B shape: 8e9 weights, 32 layers, width 4096. Assumes 400 TFLOP/s sustained and $3 per 1M input tokens. */
  function prefill(n) { return { lin: 2 * 8e9 * n, quad: 2 * 32 * 4096 * n * n }; }
  function seatOf(rank, K, reorder) { /* seat in the prompt, 1..K; edges first when reordering */
    if (!reorder) return rank;
    return rank % 2 ? (rank + 1) / 2 : K - rank / 2 + 1;
  }
  function recallAt(p, K) { return 0.97 - Math.min(0.42, 0.02 * (K - 1)) * 4 * p * (1 - p); }
  S.context_cost = {
    slug: "context_cost", mode: "lab", badge: "Context",
    title: "Prompt Stuffing vs Top-K",
    subtitle: "Slide how many ranked chunks go in the prompt and drag the key chunk to the rank your retriever gives it.",
    controls: [
      { id: "K", kind: "slider", label: "Chunks in the prompt", min: 1, max: 40, step: 1 },
      { id: "size", kind: "slider", label: "Tokens per chunk", min: 250, max: 2500, step: 250 },
      { id: "reorder", kind: "toggle", label: "Best chunks at both edges" }
    ],
    initialState: { K: 40, size: 2250, reorder: false, rank: 21 },
    onDrag: function (s, id, x) { s.rank = clampN(Math.round((x - 28) / 17) + 1, 1, 40); },
    view: function (s, k) {
      var n = s.K * s.size, w = prefill(n), sec = (w.lin + w.quad) / 4e14, cost = n * 3 / 1e6, inn = s.rank <= s.K;
      var seat = inn ? seatOf(s.rank, s.K, s.reorder) : 0, p = s.K === 1 ? 0 : (seat - 1) / (s.K - 1), rec = inn ? recallAt(p, s.K) : 0;
      var out = head(k, 20, 22, "40 CHUNKS IN RANK ORDER. BLUE = SENT TO THE MODEL. DRAG THE KEY CHUNK."), i;
      for (i = 1; i <= 40; i++) out += k.rect(20 + (i - 1) * 17, 34, 15, 30, { rx: 2, fill: i <= s.K ? "#1c3350" : k.pal.scopeBg, stroke: i <= s.K ? k.pal.sig : k.pal.border });
      out += k.handle("key", 28 + (s.rank - 1) * 17, 49, "Rank of the key chunk", inn ? k.pal.ok : k.pal.err, 7);
      out += k.txt(20, 84, inn ? "Key chunk: rank " + s.rank + ", seat " + seat + " of " + s.K + " in the prompt" : "Key chunk at rank " + s.rank + " never reaches the model", { size: 13, fill: inn ? k.pal.ok : k.pal.err });
      var L = [], T = [], j;
      for (j = 0; j <= 40; j++) { var m = j * 2500, f = prefill(m); L.push([m, f.lin / 1e12]); T.push([m, (f.lin + f.quad) / 1e12]); }
      var c = k.chart({ x: 8, y: 98, w: 350, h: 222, xmin: 0, xmax: 1e5, ymin: 0, ymax: 4500, title: "Prefill TFLOPs", xlabel: "prompt tokens", series: [{ pts: L, color: k.pal.muted, dash: "4 4", label: "linear part" }, { pts: T, color: k.pal.warn, label: "+ n x n" }] });
      out += c.svg + k.circle(c.px(n), c.py((w.lin + w.quad) / 1e12), 6, { fill: k.pal.err });
      var R = []; for (j = 0; j <= 40; j++) R.push([j / 40 * 100, recallAt(j / 40, s.K) * 100]);
      var r = k.chart({ x: 362, y: 98, w: 350, h: 222, xmin: 0, xmax: 100, ymin: 40, ymax: 100, title: "Recall %, ILLUSTRATIVE curve", xlabel: "depth in prompt, %", series: [{ pts: R, color: k.pal.sig }] });
      out += r.svg + (inn ? k.circle(r.px(p * 100), r.py(rec * 100), 6, { fill: k.pal.ok }) : "");
      return {
        svg: k.svg(326, "Chunks sent, prefill work and illustrative recall", out),
        summary: commas(n) + " tokens, prefill " + sec.toFixed(2) + " s", n: n, sec: sec, cost: cost, rec: rec, inn: inn,
        meters: [
          { k: "Prompt", v: commas(n) + " tok" }, { k: "Attention pairs n x n", v: n * n >= 1e9 ? (n * n / 1e9).toFixed(2) + " B" : (n * n / 1e6).toFixed(2) + " M", tone: "warn" },
          { k: "Prefill (8B, 400 TFLOP/s)", v: sec.toFixed(2) + " s", tone: sec > 1 ? "err" : "ok" }, { k: "Bill at $3 per 1M", v: "$" + cost.toFixed(4) },
          { k: "Recall (illustrative)", v: (rec * 100).toFixed(0) + "%", tone: rec >= 0.9 ? "ok" : rec > 0.7 ? "warn" : "err" }
        ]
      };
    },
    missions: [
      { label: "Bring prefill under 0.2 seconds with the key chunk still in the prompt and recall at 90% or more.", check: function (s, o) {
        if (!o.inn) return { passed: false, hint: "The key chunk sits at rank " + s.rank + " but only " + s.K + " are sent. A better retriever ranks it earlier: drag it left." };
        if (o.sec >= 0.2) return { passed: false, hint: "Prefill is " + o.sec.toFixed(2) + " s for " + commas(o.n) + " tokens. Send fewer or smaller chunks." };
        return { passed: o.rec >= 0.9, hint: "Recall is " + (o.rec * 100).toFixed(0) + "%. Move the key chunk away from the middle." };
      } },
      { label: "A comparison question needs 20 or more chunks: keep them all, with the key chunk at rank 2 or lower and recall at 90% or more.", check: function (s, o) {
        if (s.K < 20) return { passed: false, hint: "Only " + s.K + " chunks are in the prompt. This question needs 20." };
        if (s.rank < 2) return { passed: false, hint: "Rank 1 is too easy. Put the key chunk at rank 2 or lower." };
        return { passed: o.rec >= 0.9, hint: "Recall is " + (o.rec * 100).toFixed(0) + "%. Get the key chunk near an edge of the prompt, not its middle." };
      } }
    ],
    solutions: [{ K: 5, size: 500, rank: 1 }, { K: 20, size: 500, rank: 2, reorder: true }]
  };

  /* ---------------- Chapter 1: byte-level BPE, shared by tokenizer and bpe ---------------- */
  function utf8(str) {
    return unescape(encodeURIComponent(str.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "?"))).split("");
  }
  function pairCounts(words) {
    var m = {}, list = [];
    words.forEach(function (w) {
      for (var i = 0; i + 1 < w.t.length; i++) {
        var key = w.t[i] + "\u0000" + w.t[i + 1];
        if (!has(m, key)) { m[key] = { a: w.t[i], b: w.t[i + 1], n: 0, at: list.length }; list.push(m[key]); }
        m[key].n += w.n;
      }
    });
    return list.sort(function (x, y) { return y.n - x.n || x.at - y.at; });
  }
  function fuse(t, a, b) {
    var o = [];
    for (var i = 0; i < t.length; i++) {
      if (i + 1 < t.length && t[i] === a && t[i + 1] === b) { o.push(a + b); i++; } else o.push(t[i]);
    }
    return o;
  }
  /* Same shape as the GPT split rule: optional leading space, letters, or up to three digits, or punctuation. */
  function pretok(str) { return str.match(/ ?[\p{L}\p{M}]+|\p{N}{1,3}| ?[^\s\p{L}\p{M}\p{N}]+|\s/gu) || []; }
  function train(corpus, n) {
    var by = {}, words = [];
    pretok(corpus).forEach(function (w) { if (has(by, w)) by[w].n++; else { by[w] = { t: utf8(w), n: 1 }; words.push(by[w]); } });
    var merges = [];
    while (merges.length < n) {
      var top = pairCounts(words)[0];
      if (!top || top.n < 2) break;
      merges.push([top.a, top.b]);
      words.forEach(function (w) { w.t = fuse(w.t, top.a, top.b); });
    }
    return merges;
  }
  var EN = "the straw and the berry and the strawberry were on the raw straw in the barn. the token and the tokens of the tokenizer cost money and tokens cost time. " +
    "hello world, hello there, hello again. the error is in the login and the error is in the payment. the policy says the refund is for the customer and the customer pays for the order. " +
    "reset the password and login again. what is the refund policy for the order. the model reads the prompt and the model writes the answer. raw berry straw hello world money order error login. ";
  var HI = "नमस्ते दुनिया नमस्ते भारत नमस्ते दोस्त आप कैसे हैं आप कहाँ हैं दुनिया में भारत दुनिया में आप मेरा पैसा वापस करो मेरा पैसा कहाँ है पैसा वापस नमस्ते दुनिया आप कैसे हैं ";
  var TABLES = {};
  function table(hindi) { var id = hindi ? "h" : "e"; if (!TABLES[id]) TABLES[id] = train(hindi ? EN + HI + HI : EN, 320); return TABLES[id]; }
  function encode(str, merges) {
    var ids = {}; merges.forEach(function (m, i) { ids[m[0] + m[1]] = 256 + i; });
    var out = [];
    pretok(str).forEach(function (w) {
      var t = utf8(w), i, best;
      for (;;) {
        best = -1;
        for (i = 0; i + 1 < t.length; i++) { var f = t[i] + t[i + 1]; if (has(ids, f) && (best < 0 || ids[f] < ids[t[best] + t[best + 1]])) best = i; }
        if (best < 0) break;
        t = fuse(t, t[best], t[best + 1]);
      }
      t.forEach(function (x) { out.push({ b: x, id: x.length === 1 ? x.charCodeAt(0) : ids[x] }); });
    });
    return out;
  }
  function showBytes(b) {
    try { return decodeURIComponent(escape(b)).replace(/ /g, "\u2423"); }
    catch (_e) { return b.split("").map(function (c) { return c.charCodeAt(0).toString(16).toUpperCase(); }).join(" "); }
  }
  S.tokenizer = {
    slug: "tokenizer", mode: "lab", badge: "Tokenizer",
    title: "Live Byte-Level Tokenizer",
    subtitle: "Type anything. A real BPE encoder with a tiny teaching vocabulary splits it live, so counts differ from GPT or Claude.",
    controls: [
      { id: "text", kind: "text", label: "Your text (try नमस्ते or an emoji)", maxLength: 60 },
      { id: "merges", kind: "slider", label: "Learned merges", min: 0, max: 140, step: 5 },
      { id: "hindi", kind: "toggle", label: "Hindi in the training text" }
    ],
    initialState: { text: "strawberry AUTH-1003 error", merges: 80, hindi: false },
    view: function (s, k) {
      var m = table(s.hindi).slice(0, s.merges), t = encode(s.text, m), chars = Array.from(s.text).length, bytes = utf8(s.text).length;
      var col = [k.pal.sig, k.pal.ok, k.pal.warn, k.pal.logic, k.pal.err], out = head(k, 20, 22, "TOKENS (piece above, id below; hex = part of a character)");
      var x = 20, y = 34, shown = 0;
      t.forEach(function (q, i) {
        var lab = cut(showBytes(q.b), 14), w = Math.max(38, Array.from(lab).length * 8.5 + 14);
        if (x + w > 704) { x = 20; y += 46; }
        if (y > 220) return;
        shown++;
        out += k.rect(x, y, w, 40, { fill: col[i % 5], "fill-opacity": 0.16, stroke: col[i % 5] }) + k.txt(x + w / 2, y + 17, lab, { anchor: "middle", mono: true }) + k.txt(x + w / 2, y + 34, q.id, { size: 12, anchor: "middle", fill: k.pal.muted, mono: true });
        x += w + 4;
      });
      if (shown < t.length) out += k.txt(700, 22, "+" + (t.length - shown) + " more", { anchor: "end", fill: k.pal.warn });
      var base = Math.max(140, y + 62), mx = Math.max(1, chars, bytes, t.length);
      [["characters", chars, k.pal.muted], ["UTF-8 bytes", bytes, k.pal.logic], ["tokens", t.length, k.pal.sig]].forEach(function (r, i) {
        var yy = base + i * 24;
        out += k.txt(110, yy + 13, r[0], { size: 12, anchor: "end", fill: k.pal.muted }) + k.rect(120, yy, 520 * r[1] / mx, 17, { rx: 3, fill: r[2], "fill-opacity": 0.6, stroke: "none" }) + k.txt(128 + 520 * r[1] / mx, yy + 13, r[1], { mono: true });
      });
      var ratio = chars ? t.length / chars : 0;
      return {
        svg: k.svg(base + 80, "Text split into " + t.length + " tokens", out),
        summary: t.length + " tokens for " + chars + " characters", t: t, chars: chars, ratio: ratio, hi: (s.text.match(/[\u0900-\u097F]/g) || []).length,
        meters: [
          { k: "Tokens", v: String(t.length), tone: "sig" }, { k: "Tokens per character", v: ratio.toFixed(2), tone: ratio > 1 ? "err" : ratio > 0.6 ? "warn" : "ok" },
          { k: "Vocabulary", v: (256 + m.length) + " ids" }, { k: "1M calls at $3 per 1M", v: "$" + (t.length * 3).toFixed(0) }
        ]
      };
    },
    missions: [
      { label: "Find a text of 5 or more characters that costs more tokens than it has characters.", check: function (s, o) {
        return { passed: o.chars >= 5 && o.ratio > 1, hint: o.t.length + " tokens for " + o.chars + " characters. Merges learned from English do not help other scripts: try नमस्ते or emoji." };
      } },
      { label: "Bring a text with 10 or more Hindi characters down to 0.5 tokens per character or less.", check: function (s, o) {
        if (o.hi < 10) return { passed: false, hint: "It has " + o.hi + " Hindi characters. Try: नमस्ते दुनिया" };
        return { passed: o.ratio <= 0.5, hint: o.ratio.toFixed(2) + " tokens per character. The vocabulary must learn Hindi pairs: train on Hindi and allow more merges." };
      } }
    ],
    solutions: [{ text: "नमस्ते दुनिया" }, { text: "नमस्ते दुनिया", hindi: true, merges: 140 }]
  };

  function corpusOf(str) {
    var by = {}, w = [];
    (str.match(/\S+/g) || []).slice(0, 7).forEach(function (p) {
      var m = p.match(/^(.*?)(?::(\d{1,3}))?$/), name = Array.from(m[1]).slice(0, 10), n = m[2] === undefined ? 1 : Number(m[2]);
      if (name.length && n && !has(by, m[1])) { by[m[1]] = 1; w.push({ t: name, n: n, w: name.join("") }); }
    });
    return w;
  }
  function replay(s) {
    var words = corpusOf(s.corpus), start = sum(words.map(function (w) { return w.t.length * w.n; })), greedy = 0, log = [];
    s.done.forEach(function (m, i) {
      var p = pairCounts(words), hit = p.filter(function (q) { return q.a === m[0] && q.b === m[1]; })[0];
      if (hit && greedy === i && hit.n === p[0].n) greedy++;
      log.push({ m: m, n: hit ? hit.n : 0 });
      words.forEach(function (w) { w.t = fuse(w.t, m[0], m[1]); });
    });
    return { words: words, start: start, now: sum(words.map(function (w) { return w.t.length * w.n; })), pairs: pairCounts(words), greedy: greedy, log: log, first: pairCounts(corpusOf(s.corpus))[0] };
  }
  S.bpe = {
    slug: "bpe", mode: "lab", badge: "BPE trainer",
    title: "Train BPE Merge by Merge",
    subtitle: "Click any pair to merge it. BPE always takes the most frequent one. Edit the corpus as word:count.",
    controls: [
      { id: "corpus", kind: "text", label: "Corpus (word:count)", maxLength: 70 },
      { id: "auto", kind: "button", label: "Merge the top pair" }, { id: "undo", kind: "button", label: "Undo last merge" }
    ],
    initialState: { corpus: "low:5 lowest:2 newer:6", done: [], auto: 0, undo: 0 },
    onAction: function (s, id, arg) {
      if (id === "undo") { s.done.pop(); return; }
      var p = replay(s).pairs[id === "auto" ? 0 : Number(arg)];
      if (p && s.done.length < 30) s.done.push([p.a, p.b]);
    },
    view: function (s, k) {
      var r = replay(s), out = head(k, 20, 24, "CORPUS AS TOKENS") + head(k, 392, 24, "PAIRS (click to merge)") + head(k, 590, 24, "MERGE TABLE"), top = r.pairs[0];
      r.words.forEach(function (w, i) {
        var x = 20, y = 38 + i * 36;
        w.t.forEach(function (t) {
          var wd = Array.from(t).length * 8.5 + 12;
          out += k.rect(x, y, wd, 26, { fill: Array.from(t).length > 1 ? "#1c3350" : k.pal.card, stroke: Array.from(t).length > 1 ? k.pal.sig : k.pal.borderStrong }) + k.txt(x + wd / 2, y + 18, t, { anchor: "middle", mono: true });
          x += wd + 3;
        });
        out += k.txt(x + 8, y + 18, "x" + w.n, { fill: k.pal.muted, mono: true });
      });
      r.pairs.slice(0, 8).forEach(function (p, i) {
        var y = 38 + i * 32, best = p.n === top.n;
        out += k.act("pair:" + i, "Merge " + p.a + " and " + p.b, k.rect(392, y, 176, 26, { stroke: best ? k.pal.ok : k.pal.borderStrong }) + k.rect(392, y, 176 * p.n / top.n, 26, { fill: best ? k.pal.ok : k.pal.sig, "fill-opacity": 0.2, stroke: "none" }) +
          k.txt(400, y + 18, cut(p.a, 7) + " + " + cut(p.b, 7), { mono: true, size: 12 }) + k.txt(560, y + 18, p.n, { anchor: "end", mono: true }));
      });
      if (!top) out += k.txt(392, 58, "No pairs left to merge", { fill: k.pal.muted });
      r.log.slice(-11).forEach(function (m, i) {
        var no = Math.max(0, r.log.length - 11) + i;
        out += k.txt(590, 54 + i * 22, no + ": " + cut(m.m[0] + m.m[1], 9) + " (" + m.n + ")", { size: 12, mono: true, fill: no < r.greedy ? k.pal.ok : k.pal.warn });
      });
      var ratio = r.start ? r.now / r.start : 1;
      return {
        svg: k.svg(306, "BPE training state after " + s.done.length + " merges", out), r: r, ratio: ratio,
        summary: s.done.length + " merges, " + r.now + " symbols",
        meters: [
          { k: "Symbols in corpus", v: r.now + " of " + r.start, tone: "sig" }, { k: "Compression", v: (ratio * 100).toFixed(0) + "%" },
          { k: "Merges learned", v: String(s.done.length) }, { k: "Followed BPE's rule", v: r.greedy + " of " + s.done.length, tone: r.greedy === s.done.length ? "ok" : "warn" }
        ]
      };
    },
    missions: [
      { label: "Do the first three merges exactly as BPE training would.", check: function (s, o) {
        if (o.r.greedy < s.done.length) return { passed: false, hint: "Merge " + o.r.greedy + " was not the most frequent pair. Undo and pick the highest count." };
        return { passed: s.done.length >= 3, hint: s.done.length + " of 3 done." + (o.r.pairs[0] ? " Highest count now is " + o.r.pairs[0].n + "." : "") };
      } },
      { label: "Squeeze the corpus to 45% of its starting symbols or less using at most 5 merges.", check: function (s, o) {
        if (s.done.length > 5) return { passed: false, hint: "You used " + s.done.length + " merges. Undo back to 5." };
        return { passed: o.ratio <= 0.45, hint: "At " + (o.ratio * 100).toFixed(0) + "% after " + s.done.length + " merges. Each merge saves exactly its pair count, so frequent pairs win." };
      } },
      { label: "Write a corpus whose first merge would be t + h, counted at least 5 times.", check: function (s, o) {
        var f = o.r.first;
        return { passed: Boolean(f && f.a === "t" && f.b === "h" && f.n >= 5), hint: f ? "First merge would be " + f.a + " + " + f.b + " with count " + f.n + "." : "Type words such as the:4 then:3." };
      } }
    ],
    solutions: [
      { done: [["w", "e"], ["l", "o"], ["n", "e"]] },
      { done: [["w", "e"], ["l", "o"], ["n", "e"], ["ne", "we"], ["newe", "r"]] },
      { corpus: "the:4 this:3 math:2" }
    ]
  };

  /* ---------------- Chapter 1: FlashAttention ---------------- */
  var FH = 32, FD = 64, FW = 2; /* heads, head dim, FP16 bytes */
  function flash(s) {
    var n = Math.pow(2, s.logn), B = s.tile, need = FW * (4 * B * FD + B * B + 2 * B), fits = need <= s.sram * 1024;
    var std = FH * FW * (4 * n * n + 4 * n * FD);                       /* write S, read S, write P, read P, plus Q K V O */
    var fl = FH * FW * (2 * n * FD + Math.ceil(n / B) * (3 * n * FD + 4 * n)); /* K,V once; Q,O,l,m per column block */
    var useful = s.flash && fits, traffic = useful ? fl : s.flash ? fl + FH * FW * 4 * n * n : std;
    var mem = useful ? FH * n * 4 : FH * n * n * FW, comp = FH * 4 * n * n * FD / 150e12;
    return { n: n, need: need, fits: fits, traffic: traffic, std: std, mem: mem, useful: useful, speed: (std / 2e12 + comp) / (traffic / 2e12 + comp) };
  }
  function bytes(v) { var u = ["B", "KiB", "MiB", "GiB", "TiB"], i = 0; while (v >= 1024 && i < 4) { v /= 1024; i++; } return v.toFixed(v < 10 ? 2 : v < 100 ? 1 : 0) + " " + u[i]; }
  S.flashattention = {
    slug: "flashattention", mode: "lab", badge: "GPU memory", animate: true,
    title: "Tile the Attention Matrix",
    subtitle: "Drag the tile corner. A tile that fits in on-chip SRAM never spills its scores to slow HBM.",
    controls: [
      { id: "flash", kind: "toggle", label: "FlashAttention kernel" },
      { id: "tile", kind: "slider", label: "Tile size B (tokens)", min: 16, max: 512, step: 8 },
      { id: "logn", kind: "slider", label: "Sequence length", min: 10, max: 17, step: 1, format: function (v) { return commas(Math.pow(2, v)); } },
      { id: "sram", kind: "slider", label: "SRAM per core group", min: 64, max: 512, step: 64, unit: "KiB" }
    ],
    initialState: { flash: false, tile: 512, logn: 15, sram: 192 },
    onDrag: function (s, id, x) { s.tile = clampN(Math.round((x - 40) / 200 * 512 / 8) * 8, 16, 512); },
    view: function (s, k, t) {
      var f = flash(s), out = head(k, 40, 24, "SCORE MATRIX, 512 x 512 CORNER"), w = 200 * s.tile / 512, cols = Math.ceil(512 / s.tile), tot = cols * cols;
      out += k.rect(40, 40, 200, 200, { rx: 0, fill: k.pal.scopeBg });
      if (s.flash) {
        var cur = Math.floor(t * Math.min(12, tot / 3 + 1)) % tot, i, tc = f.fits ? k.pal.ok : k.pal.err;
        for (i = 1; i < cols; i++) out += k.line(40 + i * w, 40, 40 + i * w, 240, k.pal.border, 1) + k.line(40, 40 + i * w, 240, 40 + i * w, k.pal.border, 1);
        var cx = 40 + Math.floor(cur / cols) * w, cy = 40 + (cur % cols) * w;
        out += k.rect(cx, cy, Math.min(w, 240 - cx), Math.min(w, 240 - cy), { rx: 0, fill: tc, "fill-opacity": 0.5, stroke: tc });
        out += k.handle("tile", 40 + w, 40 + w, "Tile size", tc, 8);
      } else {
        out += k.rect(40, 40, 200, 200, { rx: 0, fill: k.pal.err, "fill-opacity": 0.35, stroke: k.pal.err }) + k.txt(140, 136, "whole matrix goes to HBM", { size: 13, anchor: "middle" }) + k.handle("tile", 40 + w, 40 + w, "Tile size", k.pal.muted, 8);
      }
      out += k.txt(40, 264, s.flash ? "tile " + s.tile + " x " + s.tile + ", " + commas(Math.pow(Math.ceil(f.n / s.tile), 2)) + " tiles in all" : "one block of " + commas(f.n) + " x " + commas(f.n), { size: 12, fill: k.pal.muted });
      out += head(k, 290, 24, "SRAM NEEDED BY ONE TILE (one head)");
      var parts = [["Q", s.tile * FD * FW, k.pal.sig], ["K", s.tile * FD * FW, k.pal.logic], ["V", s.tile * FD * FW, k.pal.warn], ["O", s.tile * FD * FW, k.pal.ok], ["S", s.tile * s.tile * FW, k.pal.err]], x = 290, sc = 400 / Math.max(f.need, s.sram * 1024) * 0.96;
      parts.forEach(function (p) { var pw = p[1] * sc; out += k.rect(x, 40, pw, 30, { rx: 0, fill: p[2], "fill-opacity": 0.45 }) + (pw > 14 ? k.txt(x + pw / 2, 60, p[0], { anchor: "middle" }) : ""); x += pw; });
      var lim = 290 + s.sram * 1024 * sc;
      out += k.line(lim, 34, lim, 78, k.pal.text, 2) + k.txt(290, 92, bytes(f.need) + " needed, " + s.sram + " KiB available" + (f.fits ? "" : ": SPILLS"), { fill: f.fits ? k.pal.ok : k.pal.err });
      out += head(k, 290, 128, "HBM TRAFFIC PER LAYER");
      [["standard", f.std, k.pal.muted], ["this setup", f.traffic, f.traffic < f.std * 0.5 ? k.pal.ok : k.pal.err]].forEach(function (r, i) {
        var y = 138 + i * 28; out += k.txt(362, y + 15, r[0], { size: 12, anchor: "end" }) + k.rect(370, y, 230 * r[1] / Math.max(f.std, f.traffic), 20, { fill: r[2], "fill-opacity": 0.6 }) + k.txt(700, y + 15, bytes(r[1]), { anchor: "end", mono: true });
      });
      out += head(k, 290, 222, "EXTRA HBM MEMORY, LOG SCALE");
      var lg = function (v) { return 310 * Math.log2(v / 65536) / 22; };
      out += k.rect(290, 232, lg(f.mem), 20, { fill: f.useful ? k.pal.ok : k.pal.err, "fill-opacity": 0.6 }) + k.txt(700, 247, bytes(f.mem), { anchor: "end", mono: true });
      out += k.txt(290, 272, f.useful ? "O(n): only a running max and sum per row" : "O(n x n): full score matrix for " + FH + " heads", { size: 12, fill: k.pal.muted });
      return {
        svg: k.svg(286, "Attention matrix tiles and memory traffic", out), f: f,
        summary: "traffic " + (f.traffic / f.std * 100).toFixed(0) + "% of standard",
        meters: [
          { k: "Extra HBM memory", v: bytes(f.mem), tone: f.useful ? "ok" : "err" }, { k: "Traffic vs standard", v: (f.traffic / f.std * 100).toFixed(0) + "%", tone: f.traffic < f.std / 2 ? "ok" : "warn" },
          { k: "Tile fits SRAM", v: f.fits ? "yes" : "no", tone: f.fits ? "ok" : "err" }, { k: "Modelled speedup", v: f.speed.toFixed(2) + "x", tone: "sig" }, { k: "Output error", v: "none, exact" }
        ]
      };
    },
    missions: [
      { label: "At 32,768 tokens or more, cut the extra HBM memory below 100 MiB.", check: function (s, o) {
        if (o.f.n < 32768) return { passed: false, hint: "Keep the sequence at 32,768 tokens or more." };
        return { passed: o.f.mem < 100 * 1048576, hint: "Extra memory is " + bytes(o.f.mem) + ". " + (!s.flash ? "Switch the kernel on." : "The tile spills. Shrink it until it fits in SRAM.") };
      } },
      { label: "With 192 KiB of SRAM or less, get HBM traffic to 28% of standard or lower.", check: function (s, o) {
        var r = o.f.traffic / o.f.std;
        if (s.sram > 192) return { passed: false, hint: "SRAM is " + s.sram + " KiB. Set it back to 192 or less." };
        return { passed: r <= 0.28, hint: "Traffic is " + (r * 100).toFixed(0) + "%. " + (o.f.useful ? "Bigger tiles mean fewer reloads of Q and O, as long as they still fit." : "The tile must fit in SRAM first.") };
      } }
    ],
    solutions: [{ flash: true, tile: 128 }, { flash: true, tile: 200 }]
  };

  /* ---------------- Chapter 3: KV cache planner ---------------- */
  var GIB = 1073741824;
  function kvPlan(s) {
    var tokB = 2 * s.layers * Number(s.kvh) * 128 * Number(s.dt), per = s.cache ? tokB * s.ctx / GIB : 0, w = s.wt * 1e9 / GIB, cap = Number(s.gpu), tot = w + per * s.batch;
    return { tokB: tokB, per: per, w: w, kv: per * s.batch, cap: cap, tot: tot, full: Math.max(cap, tot) * 1.02 };
  }
  S.kv_cache = {
    slug: "kv_cache", mode: "lab", badge: "VRAM planner",
    title: "KV Cache VRAM Planner",
    subtitle: "Drag the green edge to add or remove users, then change the model shape until weights plus KV cache fit on the card.",
    controls: [
      { id: "cache", kind: "toggle", label: "KV cache" },
      { id: "ctx", kind: "slider", label: "Context per user", min: 2048, max: 65536, step: 2048, unit: "tok", format: commas },
      { id: "batch", kind: "slider", label: "Users at once", min: 1, max: 64, step: 1 },
      { id: "layers", kind: "slider", label: "Layers", min: 16, max: 96, step: 8 },
      { id: "kvh", kind: "select", label: "KV heads (head dim 128)", options: [{ value: "64", label: "64, no sharing" }, { value: "32", label: "32" }, { value: "8", label: "8, grouped (GQA)" }, { value: "1", label: "1, shared (MQA)" }] },
      { id: "dt", kind: "select", label: "KV number format", options: [{ value: "2", label: "FP16, 2 bytes" }, { value: "1", label: "FP8, 1 byte" }] },
      { id: "wt", kind: "slider", label: "Model weights", min: 4, max: 140, step: 1, unit: "GB" },
      { id: "gpu", kind: "select", label: "GPU memory", options: [{ value: "24", label: "24 GiB" }, { value: "48", label: "48 GiB" }, { value: "80", label: "80 GiB" }, { value: "160", label: "2 x 80 GiB" }] }
    ],
    initialState: { cache: true, ctx: 32768, batch: 20, layers: 80, kvh: "8", dt: "2", wt: 140, gpu: "160" },
    onDrag: function (s, id, x) {
      var m = kvPlan(s);
      s.batch = clampN(Math.round(((x - 20) / 680 * m.full - m.w) / Math.max(m.per, 0.02)), 1, 64);
    },
    view: function (s, k) {
      var m = kvPlan(s), tokB = m.tokB, per = m.per, w = m.w, kv = m.kv, cap = m.cap, tot = m.tot, full = m.full;
      var X = function (g) { return 20 + 680 * g / full; }, ok = tot <= cap, i;
      var out = head(k, 20, 24, "GPU MEMORY MAP") + k.rect(20, 36, X(cap) - 20, 62, { rx: 3, fill: k.pal.scopeBg, stroke: k.pal.text });
      out += k.rect(20, 36, X(w) - 20, 62, { rx: 3, fill: k.pal.logic, "fill-opacity": 0.45 }) + (X(w) > 90 ? k.txt((20 + X(w)) / 2, 72, "weights", { anchor: "middle" }) : "");
      for (i = 0; i < s.batch && per > 0; i++) out += k.rect(X(w + i * per), 36, X(per) - 20, 62, { rx: 0, fill: w + (i + 1) * per <= cap ? k.pal.ok : k.pal.err, "fill-opacity": 0.4, stroke: k.pal.bg });
      out += k.line(X(cap), 28, X(cap), 106, k.pal.text, 2) + k.txt(Math.max(165, X(cap) - 4), 120, "card ends at " + cap + " GiB", { size: 12, anchor: "end" });
      if (s.cache) out += k.handle("batch", X(tot), 67, "Users at once", ok ? k.pal.ok : k.pal.err, 8);
      out += k.txt(20, 146, "2 (K and V) x " + s.layers + " layers x " + s.kvh + " heads x 128 dims x " + s.dt + " bytes = " + commas(tokB) + " bytes per token", { mono: true, size: 12, fill: k.pal.sig });
      out += k.txt(20, 164, "x " + commas(s.ctx) + " tokens x " + s.batch + " users = " + (tokB * s.ctx * s.batch / GIB).toFixed(1) + " GiB" + (s.cache ? "" : " saved by turning the cache off"), { mono: true, size: 12, fill: k.pal.sig });
      var P = 1024, off = [[P, P], [P + 1024, P + 1024]], on = [[P, P], [P + 1, 1], [P + 1024, 1]];
      var c = k.chart({ x: 8, y: 178, w: 700, h: 170, xmin: P, xmax: P + 1024, ymin: 0, ymax: 2100, title: "Tokens pushed through the model at each step (1,024-token prompt)", xlabel: "sequence length while generating", series: [{ pts: off, color: s.cache ? k.pal.border : k.pal.err, label: "no cache" }, { pts: on, color: s.cache ? k.pal.ok : k.pal.border, label: "with cache" }] });
      out += c.svg;
      var redo = s.cache ? 1 : s.ctx;
      return {
        svg: k.svg(352, "GPU memory split between weights and KV cache", out), m: m, ok: ok, redo: redo,
        summary: tot.toFixed(1) + " of " + cap + " GiB",
        meters: [
          { k: "KV per token", v: (tokB / 1024).toFixed(0) + " KiB" }, { k: "KV per user", v: per.toFixed(2) + " GiB", tone: "sig" }, { k: "KV total", v: kv.toFixed(1) + " GiB", tone: ok ? "ok" : "err" },
          { k: ok ? "Free" : "Over budget", v: Math.abs(cap - tot).toFixed(1) + " GiB", tone: ok ? "ok" : "err" }, { k: "Work for the next token", v: commas(redo) + " tok", tone: redo > 1 ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "Stop the out-of-memory crash: serve 20 users at 32,768 tokens on 160 GiB with the cache still on.", check: function (s, o) {
        if (!s.cache) return { passed: false, hint: "Without the cache every new token reprocesses " + commas(s.ctx) + " tokens. Turn it on." };
        if (s.batch < 20 || s.ctx < 32768) return { passed: false, hint: "Serve at least 20 users at 32,768 tokens. Now " + s.batch + " at " + commas(s.ctx) + "." };
        if (s.layers < 80) return { passed: false, hint: "Keep the 80-layer model. Now " + s.layers + " layers." };
        return { passed: o.ok, hint: "Needs " + o.m.tot.toFixed(0) + " GiB, card has " + o.m.cap + ". Shrink the weights with quantization (70B in INT4 is 35 GB) and use smaller KV numbers." };
      } },
      { label: "Put 32 users at 16,384 tokens on a single 80 GiB card with a 32-layer, 16 GB model.", check: function (s, o) {
        if (s.layers < 32 || s.wt < 16) return { passed: false, hint: "The model needs 32 layers and 16 GB of weights. Now " + s.layers + " layers, " + s.wt + " GB." };
        if (s.gpu !== "80" || !s.cache || s.batch < 32 || s.ctx < 16384) return { passed: false, hint: "Set one 80 GiB card, cache on, 32 users, 16,384 tokens. KV is now " + o.m.kv.toFixed(1) + " GiB." };
        return { passed: o.ok, hint: "Total is " + o.m.tot.toFixed(1) + " GiB on 80. KV alone is " + o.m.kv.toFixed(1) + " GiB. Fewer KV heads or FP8 halves it." };
      } }
    ],
    solutions: [{ wt: 35, dt: "1" }, { layers: 32, wt: 16, gpu: "80", batch: 32, ctx: 16384, dt: "1" }]
  };

  /* ---------------- Chapter 3: quantization ---------------- */
  var W32 = (function () { var r = rng(77), a = []; for (var i = 0; i < 32; i++) a.push(Math.round(clampN(gauss(r) * 0.22, -0.6, 0.6) * 1000) / 1000); return a; })();
  function quant(s) {
    var w = W32.slice(), g = Number(s.group), top = Math.pow(2, s.bits - 1) - 1, q = [], v = [], sc = [];
    w[13] = s.outlier;
    for (var i = 0; i < 32; i += g) {
      var mx = Math.max.apply(null, w.slice(i, i + g).map(Math.abs)), scale = Math.max(1e-6, mx * s.clip / top);
      for (var j = i; j < i + g; j++) { q[j] = clampN(Math.round(w[j] / scale), -top, top); v[j] = q[j] * scale; sc[j] = scale; }
    }
    var e = w.map(function (x, n) { return x - v[n]; }), se = sum(e.map(function (x) { return x * x; })), sig = sum(w.map(function (x) { return x * x; }));
    var norm = Math.sqrt((se - e[13] * e[13]) / 31);
    return { w: w, q: q, v: v, sc: sc, rmse: norm, snr: 10 * Math.log10(sig / Math.max(se, 1e-9)), top: top, used: Object.keys(q.reduce(function (m, x) { m[x] = 1; return m; }, {})).length, gb: s.params * (s.bits + 16 / Math.max(g, 1)) / 8, raw: s.params * s.bits / 8 };
  }
  S.quantization = {
    slug: "quantization", mode: "lab", badge: "Quantizer",
    title: "Round Real Weights to INT8 or INT4",
    subtitle: "Drag the red outlier weight and watch the rounding grid stretch. Blue is the original weight, yellow is what the GPU keeps.",
    controls: [
      { id: "bits", kind: "slider", label: "Bits per weight", min: 2, max: 8, step: 1 },
      { id: "group", kind: "select", label: "Weights sharing one scale", options: [{ value: "32", label: "32 (one scale)" }, { value: "16", label: "16" }, { value: "8", label: "8" }, { value: "4", label: "4" }] },
      { id: "clip", kind: "slider", label: "Range kept before clipping", min: 0.1, max: 1, step: 0.05, format: function (v) { return Math.round(v * 100) + "%"; } },
      { id: "params", kind: "slider", label: "Model size", min: 7, max: 70, step: 1, unit: "B params" }
    ],
    initialState: { bits: 4, group: "32", clip: 1, params: 70, outlier: 1.8, pick: 5 },
    onDrag: function (s, id, x, y) { s.outlier = Math.round(clampN((150 - y) / 58, -2, 2) * 100) / 100; },
    onAction: function (s, id, arg) { if (id === "w") s.pick = Number(arg); },
    view: function (s, k) {
      var d = quant(s), g = Number(s.group), out = head(k, 20, 20, "32 WEIGHTS (click one)  LINES = VALUES THE FORMAT CAN STORE"), i, n;
      for (i = 0; i < 32; i += g) {
        var x0 = 38 + i * 21, wd = g * 21;
        out += k.rect(x0, 34, wd - 2, 232, { rx: 0, fill: k.pal.scopeBg });
        var gap = d.sc[i] * 58, every = Math.max(1, Math.ceil(5 / gap));
        for (n = -d.top; n <= d.top; n += every) { var yy = 150 - n * gap; if (yy >= 34 && yy <= 266) out += k.line(x0 + 1, yy, x0 + wd - 3, yy, "#2f3b52", 1); }
      }
      [-2, -1, 0, 1, 2].forEach(function (v) { out += k.txt(32, 154 - v * 58, v, { size: 12, anchor: "end", fill: k.pal.muted }); });
      for (i = 0; i < 32; i++) {
        var x = 38 + i * 21 + 10, a = 150 - d.w[i] * 58, b = 150 - d.v[i] * 58;
        out += k.act("w:" + i, "Weight " + i, k.rect(x - 10, 34, 20, 232, { fill: "transparent", stroke: i === s.pick ? k.pal.sig : "none" }) + k.line(x, a, x, b, k.pal.err, 2) + k.rect(x - 6, b - 3, 12, 6, { rx: 1, fill: k.pal.warn, stroke: "none" }) + (i === 13 ? "" : k.circle(x, a, 4)));
      }
      out += k.handle("out", 38 + 13 * 21 + 10, 150 - s.outlier * 58, "Outlier weight", k.pal.err, 7);
      var p = s.pick;
      out += k.txt(20, 290, "weight " + p + ": " + d.w[p].toFixed(3) + " / scale " + d.sc[p].toFixed(4) + " = " + (d.w[p] / d.sc[p]).toFixed(2) + ", stored as " + d.q[p] + ", read back as " + d.v[p].toFixed(3), { mono: true, fill: k.pal.sig });
      out += k.txt(20, 312, "error " + (d.w[p] - d.v[p]).toFixed(3) + (Math.abs(d.w[p] / d.sc[p]) > d.top + 0.5 ? " (clipped)" : ""), { mono: true, fill: k.pal.err }) + k.txt(700, 312, "Real formats share a scale across about 32 to 128 weights.", { size: 12, anchor: "end", fill: k.pal.muted });
      return {
        svg: k.svg(326, "Weights and their quantized values", out), d: d, summary: "INT" + s.bits + ", " + d.gb.toFixed(0) + " GB, RMSE " + d.rmse.toFixed(3),
        meters: [
          { k: "Weights at INT" + s.bits, v: d.raw.toFixed(1) + " GB", tone: "sig" }, { k: "Plus FP16 scales", v: d.gb.toFixed(1) + " GB" },
          { k: "Error on normal weights", v: d.rmse.toFixed(4) + " rms", tone: d.rmse < 0.03 ? "ok" : d.rmse < 0.06 ? "warn" : "err" },
          { k: "Signal to noise", v: d.snr.toFixed(1) + " dB" }, { k: "FP16 size", v: (s.params * 2).toFixed(0) + " GB" }
        ]
      };
    },
    missions: [
      { label: "Keep the outlier at 1.5 or more and stay at 4 bits, but cut the error on normal weights below 0.045 with 19 dB or better.", check: function (s, o) {
        if (s.outlier < 1.5) return { passed: false, hint: "Outlier is " + s.outlier + ". Real models have them, so drag it back to 1.5 or more." };
        if (s.bits > 4) return { passed: false, hint: "That is " + s.bits + " bits. Stay at 4." };
        if (o.d.rmse < 0.045 && o.d.snr < 19) return { passed: false, hint: "Normal weights are fine, but clipping crushed the outlier: only " + o.d.snr.toFixed(1) + " dB. Keep the full range." };
        return { passed: o.d.rmse < 0.045, hint: "Error is " + o.d.rmse.toFixed(4) + ". One outlier stretches the scale for every weight that shares it. Use smaller groups." };
      } },
      { label: "Fit a 70B model with scales under 65 GB at 27 dB or better, outlier still 1.5 or more.", check: function (s, o) {
        if (s.outlier < 1.5 || s.params < 70) return { passed: false, hint: "Use 70B parameters and an outlier of 1.5 or more. Now " + s.params + "B and " + s.outlier + "." };
        if (o.d.gb >= 65) return { passed: false, hint: "Size is " + o.d.gb.toFixed(1) + " GB. Fewer bits, or larger groups so there are fewer scales." };
        return { passed: o.d.snr >= 27, hint: "Signal to noise is " + o.d.snr.toFixed(1) + " dB at " + o.d.gb.toFixed(1) + " GB. Each extra bit buys about 6 dB. Check clipping too." };
      } }
    ],
    solutions: [{ group: "8" }, { bits: 6, group: "16" }]
  };

  /* ---------------- Chapter 3: PagedAttention ---------------- */
  var CELLS = 128, TICKS = 120; /* one cell = 16 token slots */
  var runPool = memo(function (mode, page, rate, reserve) {
    var r = rng(4242), own = [], queue = [], run = [], hist = [], id = 0, acc = 0, done = 0, pre = 0, wasteS = 0, runS = 0, i, blocked = 0;
    for (i = 0; i < CELLS; i++) own.push(0);
    var pc = page / 16, free = function () { return own.filter(function (o) { return !o; }).length; };
    var drop = function (q) { own = own.map(function (o) { return o === q.id ? 0 : o; }); q.cells = []; };
    var grab = function (q, nCells) { /* paged: any free block; pool is cut into page-sized blocks */
      for (var b = 0; b + pc <= CELLS && nCells > 0; b += pc) if (!own[b]) { for (var j = 0; j < pc; j++) { own[b + j] = q.id; q.cells.push(b + j); } nCells -= pc; }
    };
    for (var t = 0; t <= TICKS; t++) {
      acc += rate / 10;
      while (acc >= 1) { acc -= 1; id++; var p = 32 + Math.floor(r() * 96), o = 16 + Math.floor(Math.pow(r(), 2) * 260), cap = r() < 0.5 ? reserve / 2 : reserve; queue.push({ id: id, tok: Math.min(p, cap), end: Math.min(p + o, cap), cap: cap, cells: [] }); }
      run = run.filter(function (q) { if (q.tok < q.end) return true; drop(q); done++; return false; });
      run.slice().forEach(function (q) {
        if (run.indexOf(q) < 0) return;
        q.tok = Math.min(q.end, q.tok + 8);
        if (mode !== "paged") return;
        while (q.cells.length * 16 < q.tok) {
          if (free() < pc) { var v = run.pop(); drop(v); queue.unshift(v); pre++; if (v === q) return; } else grab(q, pc);
        }
      });
      while (queue.length) {
        var q = queue[0], need, ok = false;
        if (mode === "paged") { need = Math.ceil(q.tok / page) * pc; if (free() >= need + pc) { grab(q, need); ok = true; } }
        else {
          need = Math.ceil(q.cap / 16);
          for (var b = 0, len = 0; b < CELLS && !ok; b++) { len = own[b] ? 0 : len + 1; if (len === need) { for (var j = b - need + 1; j <= b; j++) { own[j] = q.id; q.cells.push(j); } ok = true; } }
          if (!ok && free() >= need) blocked++;
        }
        if (!ok) break;
        run.push(queue.shift());
      }
      var held = CELLS - free(), used = sum(run.map(function (q) { return q.tok; })) / 16;
      wasteS += held ? 1 - used / held : 0; runS += run.length;
      hist.push({ own: own.slice(), run: run.map(function (q) { return { id: q.id, tok: q.tok, cells: q.cells.slice() }; }), queue: queue.length, done: done, pre: pre, waste: held ? 1 - used / held : 0 });
    }
    return { hist: hist, done: done, pre: pre, waste: wasteS / (TICKS + 1), avg: runS / (TICKS + 1), blocked: blocked };
  });
  S.pagedattention = {
    slug: "pagedattention", mode: "lab", badge: "Allocator",
    title: "KV Memory Allocator Race",
    subtitle: "Watch requests arrive, grow and leave. Click a cell to follow one request. Scrub time after pressing Pause.",
    controls: [
      { id: "mode", kind: "select", label: "Allocator", options: [{ value: "contig", label: "Contiguous, reserve max length" }, { value: "paged", label: "Paged, allocate as it grows" }] },
      { id: "page", kind: "select", label: "Page size (paged only)", options: [{ value: "16", label: "16 tokens" }, { value: "32", label: "32 tokens" }, { value: "64", label: "64 tokens" }, { value: "128", label: "128 tokens" }] },
      { id: "reserve", kind: "slider", label: "Largest max_tokens", min: 256, max: 1024, step: 128 },
      { id: "rate", kind: "slider", label: "Requests per 10 steps", min: 1, max: 12, step: 1 },
      { id: "time", kind: "slider", label: "Time step", min: 0, max: 120, step: 1, format: function (v) { return Math.floor(v); } }
    ],
    initialState: { mode: "contig", page: "16", reserve: 1024, rate: 5, time: 40, pick: 0 },
    step: function (s, dt) { s.time = s.time + dt * 5; if (s.time > TICKS) s.time = 0; },
    onAction: function (s, id, arg) { if (id === "cell") s.pick = Number(arg); },
    view: function (s, k) {
      var R = runPool(JSON.stringify([s.mode, Number(s.page), s.rate, s.reserve])), h = R.hist[Math.floor(s.time)], col = [k.pal.sig, k.pal.ok, k.pal.warn, k.pal.logic, k.pal.pcbGold, "#22d3ee", "#f472b6"];
      var out = head(k, 20, 22, "GPU KV POOL: 128 CELLS OF 16 TOKENS. SOLID = USED, OUTLINE = RESERVED BUT EMPTY"), i, by = {};
      h.run.forEach(function (q) { by[q.id] = q; });
      var pick = by[s.pick] || h.run[0];
      for (i = 0; i < CELLS; i++) {
        var x = 20 + (i % 16) * 27, y = 34 + Math.floor(i / 16) * 27, o = h.own[i], q = by[o];
        if (!q) { out += k.rect(x, y, 24, 24, { rx: 3, fill: k.pal.scopeBg }); continue; }
        var c = col[o % 7], fillN = clampN(q.tok / 16 - q.cells.indexOf(i), 0, 1);
        out += k.act("cell:" + o, "Request " + o, k.rect(x, y, 24, 24, { rx: 3, fill: k.pal.scopeBg, stroke: c, "stroke-width": pick && pick.id === o ? 3 : 1 }) + k.rect(x, y, 24 * fillN, 24, { rx: 3, fill: c, "fill-opacity": 0.55, stroke: "none" }) + k.txt(x + 12, y + 17, o, { size: 12, anchor: "middle" }));
      }
      out += head(k, 470, 48, "REQUEST " + (pick ? pick.id : "-"));
      if (pick) {
        out += k.txt(470, 70, pick.tok + " tokens in " + pick.cells.length + " cells", { size: 13 });
        var pc = s.mode === "paged" ? Number(s.page) / 16 : pick.cells.length, blocks = [];
        for (i = 0; i < pick.cells.length; i += pc) blocks.push(pick.cells[i] / pc);
        if (s.mode === "paged") { out += head(k, 470, 94, "BLOCK TABLE logical > physical"); blocks.slice(0, 14).forEach(function (b, n) { out += k.txt(470 + (n % 2) * 110, 114 + Math.floor(n / 2) * 18, n + " > #" + b, { size: 12, mono: true, fill: k.pal.sig }); }); if (blocks.length > 14) out += k.txt(470, 242, "+" + (blocks.length - 14) + " more", { size: 12, fill: k.pal.muted }); }
        else out += k.txt(470, 94, "one solid run, cells " + pick.cells[0] + " to " + pick.cells[pick.cells.length - 1], { size: 12, fill: k.pal.sig });
      }
      var P = R.hist.map(function (z, n) { return [n, z.run.length]; }), Q = R.hist.map(function (z, n) { return [n, z.queue]; });
      var ch = k.chart({ x: 8, y: 256, w: 700, h: 136, xmin: 0, xmax: TICKS, ymin: 0, ymax: Math.max(20, Math.max.apply(null, P.concat(Q).map(function (v) { return v[1]; }))), title: "Requests", xlabel: "time step", series: [{ pts: P, color: k.pal.ok, label: "running" }, { pts: Q, color: k.pal.err, label: "waiting" }], marks: [{ x: Math.floor(s.time), color: k.pal.text }] });
      return {
        svg: k.svg(396, "KV memory pool cells owned by each request", out + ch.svg), R: R, summary: R.done + " finished, waste " + (R.waste * 100).toFixed(0) + "%",
        meters: [
          { k: "Finished in 120 steps", v: String(R.done), tone: "sig" }, { k: "Average running", v: R.avg.toFixed(1) }, { k: "Reserved but empty", v: (R.waste * 100).toFixed(1) + "%", tone: R.waste > 0.3 ? "err" : R.waste > 0.08 ? "warn" : "ok" },
          { k: "Blocked by gaps", v: R.blocked + " steps", tone: R.blocked ? "warn" : "ok" }, { k: "Preempted", v: String(R.pre), tone: R.pre ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "At 5 requests per 10 steps, keep reserved-but-empty memory under 10% and finish at least 45 requests.", check: function (s, o) {
        if (s.rate !== 5) return { passed: false, hint: "Traffic is " + s.rate + ". Set it to 5." };
        return { passed: o.R.waste < 0.1 && o.R.done >= 45, hint: "Waste is " + (o.R.waste * 100).toFixed(1) + "% and " + o.R.done + " finished. Reserving the maximum length locks memory nobody uses, so allocate small pages." };
      } },
      { label: "Find the busiest traffic the paged pool survives with zero preemptions: 8 or more per 10 steps.", check: function (s, o) {
        if (s.mode !== "paged") return { passed: false, hint: "Use the paged allocator. " + o.R.done + " requests finished so far." };
        if (s.rate < 8) return { passed: false, hint: "Traffic is " + s.rate + ". Raise it to 8 or more." };
        return { passed: o.R.pre === 0, hint: o.R.pre + " requests were preempted and must be recomputed. Paging removes waste, it does not add memory: lower the traffic or cap max_tokens." };
      } }
    ],
    solutions: [{ mode: "paged" }, { mode: "paged", rate: 8, reserve: 256 }]
  };

  /* ---------------- Chapter 4: fine-tuning vs RAG ---------------- */
  /* Monthly model. Input price $0.50 per 1M tokens on both paths, tuned serving costs 1.5x, one tuning run $400. */
  function plans(s, change) {
    var P = 0.5 / 1e6, V = s.vol * 1000, few = s.few, fmtErr = 0.3 * s.strict / 100;
    var bad = function (stale, form) { return 1 - (1 - stale) * (1 - form); };
    var fs = fmtErr * Math.exp(-few / 800), ft = fmtErr * 0.05;
    var staleFT = Math.min(1, change / 100 / (2 * s.runs)), staleRag = change / 100 / 60; /* average age: half a retrain cycle; half a day for the index */
    var mk = function (n, tok, bill, train, b) { return { name: n, tok: tok, bill: bill, train: train, bad: b, fix: V * b * s.fix / 100, total: bill + train + V * b * s.fix / 100 }; };
    return {
      rag: mk("RAG", 2300 + few, V * (2300 + few) * P + 60, 0, bad(staleRag, fs)),
      ft: mk("Fine-tune", 300, V * 300 * P * 1.5, s.runs * 400, bad(staleFT, ft)),
      both: mk("Both", 2300, V * 2300 * P * 1.5 + 60, 100, bad(staleRag, ft))
    };
  }
  S.fine_tuning_vs_rag = {
    slug: "fine_tuning_vs_rag", mode: "lab", badge: "Trade-off",
    title: "Fine-Tune, RAG, or Both?",
    subtitle: "Drag the marker to set how fast facts change. The curves show total monthly cost, including the cost of wrong answers.",
    controls: [
      { id: "plan", kind: "select", label: "Your plan", options: [{ value: "ft", label: "Fine-tune only" }, { value: "rag", label: "RAG only" }, { value: "both", label: "Fine-tune for format + RAG" }] },
      { id: "change", kind: "slider", label: "Facts that change per month", min: 0, max: 50, step: 1, unit: "%" },
      { id: "vol", kind: "slider", label: "Questions per month", min: 10, max: 1000, step: 10, unit: "k" },
      { id: "strict", kind: "slider", label: "How strict the output format is", min: 0, max: 100, step: 5, unit: "%" },
      { id: "few", kind: "slider", label: "Example tokens in the RAG prompt", min: 0, max: 3000, step: 100 },
      { id: "runs", kind: "slider", label: "Retraining runs per month", min: 1, max: 8, step: 1 },
      { id: "fix", kind: "slider", label: "Cost of one wrong answer", min: 1, max: 20, step: 1, unit: "cents" }
    ],
    initialState: { plan: "ft", change: 30, vol: 100, strict: 60, few: 0, runs: 1, fix: 5 },
    onDrag: function (s, id, x) { s.change = clampN(Math.round((x - 52) / 384 * 50), 0, 50); },
    view: function (s, k) {
      var p = plans(s, s.change), col = { rag: k.pal.sig, ft: k.pal.warn, both: k.pal.ok }, ids = ["ft", "rag", "both"], pts = { rag: [], ft: [], both: [] }, i, mx = 0;
      for (i = 0; i <= 50; i++) { var q = plans(s, i); ids.forEach(function (n) { pts[n].push([i, q[n].total]); mx = Math.max(mx, q[n].total); }); }
      var c = k.chart({ x: 8, y: 6, w: 440, h: 250, xmin: 0, xmax: 50, ymin: 0, ymax: mx * 1.08, title: "Total $ per month", xlabel: "facts changing per month, %", series: ids.map(function (n) { return { pts: pts[n], color: col[n], label: p[n].name }; }), marks: [{ x: s.change, color: k.pal.text }] });
      var out = c.svg + k.handle("m", c.px(s.change), c.py(p[s.plan].total), "Facts changing per month", col[s.plan], 8);
      var best = ids.slice().sort(function (a, b) { return p[a].total - p[b].total; })[0];
      out += head(k, 462, 20, "MONTHLY BILL AT THE MARKER");
      ids.forEach(function (n, r) {
        var y = 32 + r * 74, z = p[n], sc = 226 / Math.max(p.ft.total, p.rag.total, p.both.total, 1), x = 462;
        out += k.act("plan:" + n, "Pick " + z.name, k.rect(456, y, 248, 68, { stroke: s.plan === n ? k.pal.sig : k.pal.border, "stroke-width": s.plan === n ? 2 : 1 }) + k.txt(466, y + 18, z.name + (n === best ? " (cheapest)" : ""), { weight: "700", fill: col[n] }) + k.txt(696, y + 18, "$" + commas(z.total), { anchor: "end", mono: true }));
        [[z.bill, k.pal.logic], [z.train, k.pal.warn], [z.fix, k.pal.err]].forEach(function (b) { out += k.rect(x, y + 26, b[0] * sc, 12, { rx: 0, fill: b[1], "fill-opacity": 0.8, stroke: "none" }); x += b[0] * sc; });
        out += k.txt(466, y + 57, (z.bad * 100).toFixed(1) + "% wrong, " + commas(z.tok) + " tokens per question", { size: 12, fill: k.pal.muted });
      });
      out += k.txt(20, 278, "Bars: tokens (purple), training (yellow), wrong answers (red).", { size: 12, fill: k.pal.muted }) + k.txt(20, 296, "Assumes $0.50 per 1M input tokens, 1.5x for tuned serving, $400 per tuning run. Swap in your own numbers.", { size: 12, fill: k.pal.muted });
      var me = p[s.plan];
      return {
        svg: k.svg(306, "Cost curves for three plans", out), p: p, me: me, best: best, summary: me.name + " $" + commas(me.total) + ", " + (me.bad * 100).toFixed(1) + "% wrong",
        meters: [
          { k: "Your plan", v: me.name, tone: "sig" }, { k: "Total per month", v: "$" + commas(me.total), tone: s.plan === best ? "ok" : "warn" }, { k: "Wrong answers", v: (me.bad * 100).toFixed(1) + "%", tone: me.bad < 0.02 ? "ok" : "err" },
          { k: "Cheapest here", v: p[best].name }, { k: "Per-user permissions", v: s.plan === "ft" ? "cannot enforce" : "filter at search", tone: s.plan === "ft" ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "With 20% or more of facts changing each month and a format strictness of 50% or more, get wrong answers to 2% or less.", check: function (s, o) {
        if (s.change < 20 || s.strict < 50) return { passed: false, hint: "Keep change at 20% or more and strictness at 50% or more. Now " + s.change + "% and " + s.strict + "%." };
        return { passed: o.me.bad <= 0.02, hint: o.me.name + " gives " + (o.me.bad * 100).toFixed(1) + "% wrong. " + (s.plan === "ft" ? "Its facts are frozen between training runs." : "Facts are fresh, so the rest is format errors: add examples or tune for format.") };
      } },
      { label: "Find a workload where fine-tuning alone is the cheapest plan with 2% wrong answers or less.", check: function (s, o) {
        if (o.p.ft.bad > 0.02) return { passed: false, hint: "Fine-tune only is " + (o.p.ft.bad * 100).toFixed(1) + "% wrong. It only suits facts that barely change." };
        return { passed: o.best === "ft", hint: "Cheapest is " + o.p[o.best].name + " at $" + commas(o.p[o.best].total) + ". Fine-tuning costs $" + commas(o.p.ft.total) + ". Skipping retrieved tokens pays off only at high volume." };
      } }
    ],
    solutions: [{ plan: "both" }, { change: 1, vol: 800 }]
  };
  S.fine_tuning_vs_rag.onAction = function (s, id, arg) { if (id === "plan") s.plan = arg; };

  /* After a win, show only the live-number sentence of the hint, not the advice. */
  Object.keys(S).filter(function (key) { return key !== "softmax" && OLD_KEYS.indexOf(key) < 0; }).forEach(function (key) {
    S[key].missions.forEach(function (m) {
      var check = m.check;
      m.check = function (s, o) {
        var r = check(s, o);
        if (r.passed) r.hint = r.hint.match(/^.*?[.](?=\s|$)|^.*$/)[0];
        return r;
      };
    });
  });
})();

(function () {
  "use strict";
  const { experiment, series, lanes, chain, plot } = window.NcaSimEngine;

  experiment("chunking", "Keep the answer intact", "Cover the highlighted evidence without paying for unnecessary overlap.",
    [["size", "Tokens per chunk", 20, 20, 60, 5], ["overlap", "Repeated tokens", 0, 0, 10]],
    [["Cover tokens 36 through 57 together.", { size: 60 }, "Try wider windows."],
     ["Keep the evidence together in three chunks of 45 tokens or less.", { size: 45, overlap: 10 }, "Shift the second window left with overlap."]],
    s => {
      const chunks = [];
      for (let a = 0; a < 100; a += s.size - s.overlap) {
        const b = Math.min(100, a + s.size);
        chunks.push([a, b, a <= 35 && b >= 57 ? "ok" : "sig"]);
        if (b === 100) break;
      }
      const found = chunks.some(c => c[2] === "ok");
      return { drawing: lanes("Token boundaries · green contains all evidence", 100,
        [["Evidence", [[35, 57, "warn"]]], ...series(3, i => ["Window " + (i+1) + ", +3…", chunks.filter((_, j) => j % 3 === i)])]),
        readings: { Chunks: chunks.length, Indexed: 100 + (chunks.length - 1) * s.overlap, Intact: found },
        pass: [found, found && chunks.length === 3 && s.size <= 45] };
    });

  experiment("parent_child_chunking", "Expand a child hit", "Retrieve the child at offset 40 and expand around it to recover the surrounding context.",
    [["radius", "Context on each side", 0, 0, 40], ["size", "Child tokens", 8, 4, 20]],
    [["Recover the full evidence span.", { radius: 24 }, "Expand both sides of the child."],
     ["Recover it in at most 36 tokens.", { radius: 12, size: 12 }, "Balance child size against context."]],
    s => {
      const a = 40 - s.radius, b = 40 + s.size + s.radius, hit = a <= 28 && b >= 64;
      return { drawing: lanes("Parent document · token offsets", 100, [["Evidence", [[28,64,"warn"]]],
        ["Child hit", [[40,40+s.size]]], ["Sent to model", [[a,b,hit?"ok":"err"]]]]),
        readings: { Sent: b-a, Missing: Math.max(0,a-28)+Math.max(0,64-b) }, pass: [hit, hit && b-a <= 36] };
    });

  experiment("embedding", "Vector direction and length", "Compare a movable document with the unit query along the positive horizontal axis.",
    [["angle", "Angle in degrees", 110, 0, 180], ["length", "Vector length", 1, 1, 3, 0.1]],
    [["Reach cosine similarity of at least 0.9.", { angle: 20 }, "Align the directions."],
     ["Get a dot product over 1.5 with cosine below 0.75.", { angle: 50, length: 3 }, "Length affects only the dot product here."]],
    (s,k) => {
      const a = s.angle*Math.PI/180, cos = Math.cos(a), dot = cos*s.length;
      return { drawing: k.txt(25,30,"Green = query (1, 0) · blue = document · dashed projection shows dot product")
        + k.line(110,222,610,222) + k.line(360,42,360,238)
        + k.line(360+60*dot,222,360+60*dot,222-60*s.length*Math.sin(a),k.pal.warn,2,"4 4")
        + k.arrow(360,222,420,222,k.pal.ok,6) + k.arrow(360,222,360+60*dot,222-60*s.length*Math.sin(a),k.pal.sig,3),
        readings: { Cosine: cos.toFixed(3), Dot: dot.toFixed(3) }, pass: [cos >= .9, dot > 1.5 && cos < .75] };
    });

  experiment("hnsw", "Escape a greedy dead end", "Search a small bottom layer with a bounded candidate list and an optional upper-layer shortcut.",
    [["beam", "Search width", 1, 1, 4], ["upper", "Use upper link", false]],
    [["Find the nearest point without a shortcut.", { beam: 2 }, "Keep the second candidate alive."],
     ["Find it in at most three distance checks.", { upper: true }, "Start closer using the upper link."]],
    (s,k) => {
      const pts = [[60,130],[370,130],[190,235],[520,215],[625,130]], adj = [[1,2],[0],[0,3],[2,4],[3]];
      const dist = i => Math.hypot(650-pts[i][0],130-pts[i][1]);
      const seen = new Set([0]), expanded = new Set();
      if (s.upper) seen.add(4);
      let best;
      while (true) {
        const top = [...seen].sort((a,b)=>dist(a)-dist(b)).slice(0,s.beam);
        best = top[0];
        const next = top.find(i=>!expanded.has(i));
        if (next == null) break;
        expanded.add(next);
        adj[next].forEach(i=>seen.add(i));
      }
      let drawing = k.txt(25,25,"Orange target · green result · blue visited");
      if (s.upper) drawing += k.path("M60 130 Q340 -30 625 130",{stroke:k.pal.ok});
      pts.forEach((p,i)=>adj[i].forEach(j=>{if(i<j)drawing+=k.line(...p,...pts[j]);}));
      pts.forEach((p,i)=>{drawing+=k.circle(...p,11,{fill:k.pal[i===best?"ok":seen.has(i)?"sig":"muted"]});});
      return { drawing: drawing+k.circle(650,130,7,{fill:k.pal.warn}), readings: { Distance: dist(best), Checks: seen.size },
        pass: [best===4&&!s.upper,best===4&&seen.size<=3] };
    });

  experiment("bm25", "Saturating term frequency", "Score one term with IDF 1, k1 1.2, b 0.75 and average length 100.",
    [["tf","Term occurrences",1,1,15],["length","Document tokens",200,50,300,10]],
    [["Reach 1.5 points.",{tf:6},"Increase term frequency."],
     ["Exceed 1.7 with at most three hits.",{tf:3,length:50},"Shorten the document."]],
    (s,k)=>{
      const score = f => 2.2*f/(f+1.2*(.25+.75*s.length/100)), v = score(s.tf);
      const graph = k.chart({x:24,y:10,w:670,h:240,title:"BM25 contribution",xlabel:"Occurrences",xmin:0,xmax:15,ymin:0,ymax:2.2,
        series:[{pts:series(16,i=>[i,score(i)])}]});
      return {drawing:graph.svg+k.circle(graph.px(s.tf),graph.py(v),7,{fill:k.pal.warn}),
        readings:{Score:v.toFixed(4),"Next hit adds":(score(s.tf+1)-v).toFixed(4)},pass:[v>=1.5,v>1.7&&s.tf<=3]};
    });

  experiment("rrf", "Fuse two ranked lists", "Compare a shared hit against two documents that each lead just one list.",
    [["rank","Shared rank in both lists",8,2,12],["offset","RRF constant",1,0,60]],
    [["Make the shared document win.",{offset:60},"Increase the rank constant."],
     ["Win by over 0.06 with a constant of 4.",{rank:2,offset:4},"Improve both ranks."]],
    s=>{
      const single=1/(s.offset+1), both=2/(s.offset+s.rank), gap=both-single;
      return {drawing:lanes("Reciprocal rank contributions · blue lexical, green dense",1,
        [["Lexical leader",[[0,single]]],["Shared hit",[[0,both/2],[both/2,both,"ok"]]],["Dense leader",[[0,single,"ok"]]]]),
        readings:{"Lead":gap.toFixed(4),Shared:both.toFixed(4),Single:single.toFixed(4)},pass:[gap>0,gap>.06&&s.offset===4]};
    });

  experiment("cross_encoder_reranker", "Rerank under deadline", "Rescore a retrieval prefix using fixed example pair scores at 8 ms per pair.",
    [["n","Candidate pool",2,1,8],["batch","Parallel pairs",1,1,4]],
    [["Put the relevant passage first.",{n:5},"Include passage five."],
     ["Return it within 16 ms.",{n:5,batch:3},"Process pairs in parallel."]],
    s=>{
      const scores=[.4,.6,.25,.8,.98,.45,.15,.31], order=series(s.n,i=>i).sort((a,b)=>scores[b]-scores[a]);
      const ms=8*Math.ceil(s.n/s.batch);
      return {drawing:lanes("Sorted query and passage scores",1,order.map(i=>["Passage "+(i+1),[[0,scores[i],i===4?"ok":"sig"]]])),
        readings:{"Top passage":order[0]+1,Latency:ms+" ms"},pass:[order[0]===4,order[0]===4&&ms<=16]};
    });

  experiment("pre_filtering", "Tenant retrieval", "Compare filtering before and after a bounded search. Only authorized hits can leave the service.",
    [["limit","Search limit",2,1,10],["pre","Restrict before search",false]],
    [["Deliver three allowed hits.",{limit:8},"Scan more candidates."],
     ["Deliver four with a limit of four.",{limit:4,pre:true},"Filter before ranking."]],
    s=>{
      const allowed=[0,1,0,0,1,0,1,0,1,1], pool=allowed.filter(x=>!s.pre||x).slice(0,s.limit), n=pool.filter(Boolean).length;
      const row=a=>a.map((x,i)=>[i,i+.93,x?"ok":"err"]);
      return {drawing:lanes("Green authorized · red other tenant",10,[["Rank order",row(allowed)],["Selected",row(pool)],["Returned",row(pool.filter(Boolean))]]),
        readings:{Delivered:n,Discarded:pool.length-n},pass:[n>=3,n>=4&&s.limit===4]};
    });

  experiment("query_rewriting", "Resolve a follow-up", "Rewrite “How do I reset it?” using the previous topic, then rank by query term coverage.",
    [["terms","Context terms",0,0,3],["noise","Append unrelated terms",true]],
    [["Rank the VPN token guide first.",{terms:2,noise:false},"Restore both topic words."],
     ["Match every query word with at least three terms.",{terms:2,noise:false},"Remove unrelated context."]],
    s=>{
      const q=["reset",...["vpn","token","remote"].slice(0,s.terms),...(s.noise?["email","password"]:[])];
      const docs=["reset email password","reset vpn token","remote vpn access"];
      const scores=docs.map(doc=>q.filter(w=>doc.split(" ").includes(w)).length/q.length);
      return {drawing:lanes("Search: "+q.join(" "),1,docs.map((d,i)=>[d,[[0,scores[i],i===1?"ok":"sig"]]])),
        readings:{Coverage:Math.round(scores[1]*100)+"%",Terms:q.length},
        pass:[scores[1]>Math.max(scores[0],scores[2]),scores[1]===1&&q.length>=3]};
    });
})();
