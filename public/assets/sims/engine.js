/* Next Chapter Academy Interactive Electronics, PCB & Robotics Simulator Engine
 * Self-contained, zero-CDN, pure ES5/ES6 browser JS (Node VM safe).
 * Deep Obsidian dark blueprint palette.
 */
(function () {
  "use strict";

  var ROOT = (typeof window !== "undefined" && window) ? window : {};
  ROOT.NCA_SIMS = ROOT.NCA_SIMS || {};

  var SVG_NS = "http://www.w3.org/2000/svg";

  var PAL = {
    bg: "#09090d",
    scopeBg: "#060609",
    panel: "#101014",
    card: "#141418",
    border: "#23232a",
    borderStrong: "#27273a",
    wire: "#d4d4d8",
    muted: "#a1a1aa",
    text: "#f4f4f6",
    sig: "#60a5fa",
    ok: "#4ade80",
    warn: "#fbbf24",
    err: "#f87171",
    logic: "#a78bfa",
    pcbMask: "#0b2418",
    pcbCopper: "#1a4d35",
    pcbTrace: "#38a169",
    pcbGold: "#d4a843"
  };

  var NET_COLORS = {
    "+12V": "#f87171",
    "+5V": "#fbbf24",
    "+3V3": "#fb923c",
    "GND": "#4ade80",
    "I2C_SDA": "#60a5fa",
    "I2C_SCL": "#93c5fd",
    "UART_TX": "#a78bfa",
    "UART_RX": "#c4b5fd",
    "PWM_M1": "#4ade80",
    "CAN": "#38bdf8"
  };

  /* Live instances, newest last (a lesson sim can stay mounted under a deep-dive dialog). */
  var _live = [];

  /* ---------------- Utilities ---------------- */

  function hasDoc() {
    return typeof document !== "undefined" && document && typeof document.createElement === "function";
  }

  function nowMs() {
    if (typeof performance !== "undefined" && performance && typeof performance.now === "function") {
      return performance.now();
    }
    return Date.now();
  }

  function raf(fn) {
    if (typeof requestAnimationFrame === "function") return requestAnimationFrame(fn);
    if (ROOT.requestAnimationFrame) return ROOT.requestAnimationFrame(fn);
    return 0;
  }

  function caf(id) {
    if (!id) return;
    if (typeof cancelAnimationFrame === "function") { cancelAnimationFrame(id); return; }
    if (ROOT.cancelAnimationFrame) { ROOT.cancelAnimationFrame(id); }
  }

  function clamp(v, lo, hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
  }

  function num(v, d) {
    var n = Number(v);
    return isFinite(n) ? n : d;
  }

  function bool(v, d) {
    if (typeof v === "boolean") return v;
    if (v === undefined || v === null) return Boolean(d);
    return Boolean(v);
  }

  function str(v, d) {
    if (typeof v === "string" && v.length) return v;
    return d;
  }

  function fmt(v, digits) {
    var n = Number(v);
    if (!isFinite(n)) return "0";
    return n.toFixed(digits === undefined ? 2 : digits);
  }

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj || {}));
    } catch (_e) {
      var out = {};
      if (obj && typeof obj === "object") {
        Object.keys(obj).forEach(function (k) { out[k] = obj[k]; });
      }
      return out;
    }
  }

  function seededRand(seed) {
    var s = (Math.floor(num(seed, 1)) % 2147483647);
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function isFault(state, id) {
    return Boolean(state && state.faults && state.faults[id]);
  }

  function toneColor(tone) {
    if (tone === "ok") return PAL.ok;
    if (tone === "warn") return PAL.warn;
    if (tone === "err") return PAL.err;
    if (tone === "sig") return PAL.sig;
    if (tone === "logic") return PAL.logic;
    return PAL.text;
  }

  function sizeCanvas(canvas, cssW, cssH) {
    if (!canvas || typeof canvas.getContext !== "function") return null;
    var dpr = clamp(num(ROOT.devicePixelRatio, 1), 1, 2);
    var rect = (typeof canvas.getBoundingClientRect === "function")
      ? canvas.getBoundingClientRect()
      : { width: cssW, height: cssH };
    var w = Math.max(120, Math.round(rect.width > 40 ? rect.width : cssW));
    var h = Math.max(60, Math.round(cssH));
    var tw = Math.round(w * dpr);
    var th = Math.round(h * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    if (typeof ctx.setTransform === "function") {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    return { ctx: ctx, w: w, h: h, dpr: dpr };
  }

  function clearEl(el) {
    if (!el) return;
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function makeEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  /* ---------------- SVG Drawing Primitives ---------------- */

  function svgOpen(w, h, label) {
    return '<svg xmlns="' + SVG_NS + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || "Simulator diagram") + '" style="width:100%;height:auto;display:block;background:' + PAL.bg + ';">';
  }

  function svgGrid(w, h, step) {
    var s = step || 24;
    var p = '';
    p += '<defs>';
    p += '<pattern id="ncaSimGrid" width="' + s + '" height="' + s + '" patternUnits="userSpaceOnUse">';
    p += '<path d="M ' + s + ' 0 L 0 0 0 ' + s + '" fill="none" stroke="#15151d" stroke-width="1"/>';
    p += '</pattern>';
    p += '<filter id="ncaGlow" x="-60%" y="-60%" width="220%" height="220%">';
    p += '<feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>';
    p += '</filter>';
    p += '</defs>';
    p += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="' + PAL.bg + '"/>';
    p += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="url(#ncaSimGrid)"/>';
    return p;
  }

  function svgTxt(x, y, txt, opts) {
    var o = opts || {};
    var sz = Math.max(12, num(o.size, 12));
    var fill = o.fill || PAL.text;
    var anchor = o.anchor || "start";
    var weight = o.weight || "500";
    var mono = o.mono ? 'font-family="ui-monospace,SFMono-Regular,Menlo,monospace"' : 'font-family="system-ui,-apple-system,sans-serif"';
    return '<text x="' + fmt(x, 1) + '" y="' + fmt(y, 1) + '" fill="' + fill + '" font-size="' + sz + '" font-weight="' + weight + '" text-anchor="' + anchor + '" ' + mono + '>' + esc(txt) + '</text>';
  }

  function svgWire(x1, y1, x2, y2, color, width, dash) {
    var da = dash ? ' stroke-dasharray="' + dash + '"' : '';
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (color || PAL.wire) + '" stroke-width="' + (width || 2.2) + '" stroke-linecap="round"' + da + '/>';
  }

  function svgFlowPath(d, currentA, phase, color, faulty) {
    var out = '<path d="' + d + '" fill="none" stroke="' + (color || PAL.wire) + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
    var mag = Math.abs(num(currentA, 0));
    if (mag > 0.0002 || faulty) {
      var dotColor = faulty ? PAL.err : (currentA < 0 ? PAL.warn : PAL.ok);
      var speed = faulty ? 160 : clamp(18 + Math.sqrt(mag * 1000) * 14, 18, 150);
      var off = -(phase * speed) % 24;
      out += '<path d="' + d + '" fill="none" stroke="' + dotColor + '" stroke-width="' + (faulty ? 3.2 : 2.6) + '" stroke-dasharray="3 21" stroke-dashoffset="' + fmt(off, 1) + '" stroke-linecap="round" opacity="' + (faulty ? 0.95 : clamp(0.45 + mag * 3, 0.45, 0.95)) + '"/>';
    }
    return out;
  }

  function svgResistorH(cx, cy, label, color) {
    var c = color || PAL.warn;
    var pts = [
      (cx - 28) + ',' + cy,
      (cx - 22) + ',' + (cy - 8),
      (cx - 13) + ',' + (cy + 8),
      (cx - 4) + ',' + (cy - 8),
      (cx + 5) + ',' + (cy + 8),
      (cx + 14) + ',' + (cy - 8),
      (cx + 22) + ',' + (cy + 8),
      (cx + 28) + ',' + cy
    ].join(' ');
    var s = '<polyline points="' + pts + '" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if (label) s += svgTxt(cx, cy - 15, label, { anchor: "middle", size: 11, fill: c, mono: true });
    return s;
  }

  function svgResistorV(cx, cy, label, color) {
    var c = color || PAL.warn;
    var pts = [
      cx + ',' + (cy - 26),
      (cx - 8) + ',' + (cy - 19),
      (cx + 8) + ',' + (cy - 11),
      (cx - 8) + ',' + (cy - 3),
      (cx + 8) + ',' + (cy + 5),
      (cx - 8) + ',' + (cy + 13),
      (cx + 8) + ',' + (cy + 20),
      cx + ',' + (cy + 26)
    ].join(' ');
    var s = '<polyline points="' + pts + '" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if (label) s += svgTxt(cx + 15, cy + 4, label, { size: 11, fill: c, mono: true });
    return s;
  }

  function svgCapV(cx, cy, label, color) {
    var c = color || PAL.sig;
    var s = svgWire(cx - 15, cy - 5, cx + 15, cy - 5, c, 2.8) +
      svgWire(cx - 15, cy + 5, cx + 15, cy + 5, c, 2.8);
    if (label) s += svgTxt(cx + 21, cy + 4, label, { size: 11, fill: c, mono: true });
    return s;
  }

  function svgInductorH(cx, cy, label, color) {
    var c = color || PAL.logic;
    var d = 'M ' + (cx - 28) + ' ' + cy +
      ' A 7 8 0 0 1 ' + (cx - 14) + ' ' + cy +
      ' A 7 8 0 0 1 ' + cx + ' ' + cy +
      ' A 7 8 0 0 1 ' + (cx + 14) + ' ' + cy +
      ' A 7 8 0 0 1 ' + (cx + 28) + ' ' + cy;
    var s = '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.5"/>';
    if (label) s += svgTxt(cx, cy - 16, label, { anchor: "middle", size: 11, fill: c, mono: true });
    return s;
  }

  function svgBattery(x, y, label) {
    var s = '';
    s += svgWire(x - 16, y - 6, x + 16, y - 6, PAL.warn, 3);
    s += svgWire(x - 9, y + 6, x + 9, y + 6, PAL.ok, 3);
    s += svgTxt(x - 24, y - 3, "+", { anchor: "end", size: 12, fill: PAL.warn, weight: "700" });
    s += svgTxt(x - 24, y + 10, "-", { anchor: "end", size: 12, fill: PAL.ok, weight: "700" });
    if (label) s += svgTxt(x - 26, y + 26, label, { anchor: "middle", size: 11, fill: PAL.text, mono: true });
    return s;
  }

  function svgGnd(x, y) {
    return svgWire(x, y, x, y + 10, PAL.ok, 2) +
      svgWire(x - 13, y + 10, x + 13, y + 10, PAL.ok, 2.2) +
      svgWire(x - 8, y + 15, x + 8, y + 15, PAL.ok, 2) +
      svgWire(x - 4, y + 20, x + 4, y + 20, PAL.ok, 1.8);
  }

  function svgLedV(cx, cy, brightness, reversed, overCurrent) {
    var glowR = 14 + clamp(brightness, 0, 1.2) * 18;
    var col = overCurrent ? PAL.err : (brightness > 0.05 ? PAL.ok : PAL.muted);
    var s = '';
    if (brightness > 0.04 || overCurrent) {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + fmt(glowR, 1) + '" fill="' + col + '" opacity="' + fmt(clamp(brightness * 0.35 + (overCurrent ? 0.25 : 0), 0.08, 0.55), 2) + '" filter="url(#ncaGlow)"/>';
    }
    if (overCurrent) {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="28" fill="none" stroke="' + PAL.err + '" stroke-width="2" stroke-dasharray="4 3"/>';
    }
    if (reversed) {
      s += '<polygon points="' + (cx - 12) + ',' + (cy + 10) + ' ' + (cx + 12) + ',' + (cy + 10) + ' ' + cx + ',' + (cy - 10) + '" fill="' + PAL.card + '" stroke="' + PAL.err + '" stroke-width="2.2"/>';
      s += svgWire(cx - 12, cy - 10, cx + 12, cy - 10, PAL.err, 2.5);
    } else {
      s += '<polygon points="' + (cx - 12) + ',' + (cy - 10) + ' ' + (cx + 12) + ',' + (cy - 10) + ' ' + cx + ',' + (cy + 10) + '" fill="' + (brightness > 0.05 ? col : PAL.card) + '" stroke="' + col + '" stroke-width="2.2"/>';
      s += svgWire(cx - 12, cy + 10, cx + 12, cy + 10, col, 2.5);
    }
    if (brightness > 0.05 && !reversed) {
      s += svgWire(cx + 16, cy - 4, cx + 27, cy - 14, col, 1.8);
      s += svgWire(cx + 18, cy + 6, cx + 29, cy - 4, col, 1.8);
    }
    return s;
  }

  function svgDiodeV(cx, cy, color, pointingUp) {
    var c = color || PAL.sig;
    var s = '';
    if (pointingUp) {
      s += '<polygon points="' + (cx - 10) + ',' + (cy + 8) + ' ' + (cx + 10) + ',' + (cy + 8) + ' ' + cx + ',' + (cy - 8) + '" fill="' + PAL.card + '" stroke="' + c + '" stroke-width="2"/>';
      s += svgWire(cx - 10, cy - 8, cx + 10, cy - 8, c, 2.2);
    } else {
      s += '<polygon points="' + (cx - 10) + ',' + (cy - 8) + ' ' + (cx + 10) + ',' + (cy - 8) + ' ' + cx + ',' + (cy + 8) + '" fill="' + PAL.card + '" stroke="' + c + '" stroke-width="2"/>';
      s += svgWire(cx - 10, cy + 8, cx + 10, cy + 8, c, 2.2);
    }
    return s;
  }

  function svgProbe(id, x, y, label, selectedId, tone) {
    var sel = selectedId === id;
    var c = sel ? PAL.sig : (tone ? toneColor(tone) : PAL.muted);
    return '<g class="sim-clickable" data-probe="' + esc(id) + '">' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (sel ? 12 : 9) + '" fill="' + (sel ? "rgba(96,165,250,0.22)" : "rgba(20,20,24,0.85)") + '" stroke="' + c + '" stroke-width="' + (sel ? 2.4 : 1.6) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="3.5" fill="' + c + '"/>' +
      svgTxt(x, y - 14, label, { anchor: "middle", size: 10, fill: sel ? PAL.text : c, weight: "700", mono: true }) +
      '</g>';
  }

  function drawScopeGrid(ctx, w, h, title, ch1Lbl, ch2Lbl) {
    ctx.fillStyle = PAL.scopeBg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#161620";
    ctx.lineWidth = 1;
    var cols = 8;
    var rows = 4;
    var i;
    for (i = 1; i < cols; i++) {
      var x = (w / cols) * i;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (i = 1; i < rows; i++) {
      var y = (h / rows) * i;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
    if (title) {
      ctx.fillStyle = PAL.muted;
      ctx.fillText(title, 8, 12);
    }
    if (ch1Lbl) {
      ctx.fillStyle = PAL.sig;
      ctx.fillText(ch1Lbl, Math.max(8, w - 210), 12);
    }
    if (ch2Lbl) {
      ctx.fillStyle = PAL.ok;
      ctx.fillText(ch2Lbl, Math.max(8, w - 105), 12);
    }
  }

  function plotWave(ctx, pts, color, w, h, minY, maxY, width) {
    if (!pts || !pts.length) return;
    var padT = 18;
    var padB = 8;
    var spanY = Math.max(1e-6, maxY - minY);
    var usableH = h - padT - padB;
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 1.9;
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var x = (i / Math.max(1, pts.length - 1)) * w;
      var norm = (pts[i] - minY) / spanY;
      var y = padT + (1 - clamp(norm, 0, 1)) * usableH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  /* ---------------- CORE 1: Circuit Physics ---------------- */

  function flat(v, n) {
    var a = [];
    for (var i = 0; i < (n || 80); i++) a.push(v);
    return a;
  }

  /* Seconds, ohms and volts with a sensible prefix. */
  function eng(v, unit) {
    var a = Math.abs(v);
    if (a === 0) return "0 " + unit;
    if (a >= 1e3) return fmt(v / 1e3, a >= 1e4 ? 0 : 1) + " k" + unit;
    if (a >= 1) return fmt(v, a >= 100 ? 0 : 2) + " " + unit;
    if (a >= 1e-3) return fmt(v * 1e3, a >= 0.1 ? 0 : 1) + " m" + unit;
    if (a >= 1e-6) return fmt(v * 1e6, a >= 1e-4 ? 0 : 1) + " u" + unit;
    return fmt(v * 1e9, 0) + " n" + unit;
  }

  /* N-MOSFET (square law) with a resistive load from vs to the drain: returns the operating point. */
  function solveFet(vg, vth, vs, r, k) {
    var ov = vg - vth;
    if (ov <= 0) return { region: "CUTOFF", id: 0, vds: vs };
    var isat = 0.5 * k * ov * ov;
    if (vs - isat * r >= ov) return { region: "SATURATION", id: isat, vds: vs - isat * r };
    /* ohmic: k(ov*v - v^2/2) = (vs - v)/r */
    var b = k * r * ov + 1;
    var v = (b - Math.sqrt(b * b - 2 * k * r * vs)) / (k * r);
    return { region: "OHMIC", id: (vs - v) / r, vds: v };
  }

  /* Li-ion open-circuit voltage against state of charge (typical NMC cell at 25 C). */
  var OCV = [3.0, 3.45, 3.55, 3.6, 3.64, 3.68, 3.75, 3.85, 3.95, 4.06, 4.2];
  function cellOcv(soc) {
    var p = clamp(soc, 0, 100) / 10;
    var i = Math.min(9, Math.floor(p));
    return OCV[i] + (OCV[i + 1] - OCV[i]) * (p - i);
  }

  function computeCircuit(state, config) {
    var topo = str(config && config.topology, "led_series");
    var meters = [];
    var probes = {};
    var scope = { title: "SCOPE", ch1Lbl: "CH1 V", ch2Lbl: "CH2 I", ch1: [], ch2: [], min1: 0, max1: 12, min2: 0, max2: 1 };
    var i;
    var summary = "";

    if (topo === "led_series") {
      var vSup = clamp(num(state.v_sup, 5), 0, 24);
      var rSeries = Math.max(1, num(state.r_series, 220));
      var vF = clamp(num(state.v_f, 2.0), 0.6, 4.5);
      var ledOn = bool(state.led_on, true);
      var openR = isFault(state, "open_resistor");
      var shortR = !openR && isFault(state, "short_resistor");
      var revLed = isFault(state, "reversed_led");
      var rBulk = 10; /* what is left of the loop once the resistor is bypassed: LED bulk + wiring */
      var iMa = (ledOn && !openR && !revLed && vSup > vF) ? ((vSup - vF) / (shortR ? rBulk : rSeries)) * 1000 : 0;
      var vRes = !ledOn || shortR ? 0 : (openR ? (revLed ? 0 : vSup) : (iMa / 1000) * rSeries);
      var vLed = ledOn ? vSup - vRes : 0;
      var pLedMw = iMa * vLed;
      var pResMw = iMa * vRes;
      var overI = iMa > 20;
      var bright = clamp(iMa / 18, 0, 1.2);
      var statusTxt = !ledOn ? "SWITCH OFF" : (openR ? "OPEN R" : (revLed ? "REVERSED" : (overI ? "OVERCURRENT" : (iMa >= 1 ? "LIT" : (iMa > 0 ? "VERY DIM" : "OFF")))));
      meters = [
        { k: "LED Current", v: fmt(iMa, 1) + " mA", tone: overI ? "err" : (iMa >= 5 ? "ok" : "warn") },
        { k: "Resistor Drop", v: fmt(vRes, 2) + " V", tone: "sig" },
        { k: "Resistor Heat", v: fmt(pResMw, 1) + " mW", tone: pResMw > 250 ? "err" : (pResMw > 125 ? "warn" : "ok") },
        { k: "LED Heat", v: fmt(pLedMw, 1) + " mW", tone: overI ? "err" : "ok" },
        { k: "Status", v: statusTxt, tone: overI || openR || revLed ? "err" : (iMa >= 5 ? "ok" : "warn") }
      ];
      probes = {
        vcc: { label: "VCC rail", v: fmt(vSup, 2) + " V", i: fmt(iMa, 1) + " mA", note: "Supply delivers " + fmt(vSup * iMa, 0) + " mW in total" },
        node_r: { label: "LED node", v: fmt(vLed, 2) + " V", i: fmt(iMa, 1) + " mA", note: shortR ? "Resistor bypassed: only about 10 ohm of LED and wire resistance limits current" : (revLed ? "Reversed LED blocks and sees the full " + fmt(vSup, 1) + " V backwards" + (vSup > 5 ? ", above the usual 5 V reverse rating" : "") : (openR ? "Broken resistor: no current, so the whole supply appears across the gap" : "(" + fmt(vSup, 1) + " - " + fmt(vF, 1) + ") V / " + fmt(rSeries, 0) + " ohm")) },
        gnd: { label: "GND return", v: "0.00 V", i: fmt(iMa, 1) + " mA", note: "The same current flows at every point of a series loop" }
      };
      scope.title = "DC LOOP"; scope.ch1Lbl = "CH1 V_led"; scope.ch2Lbl = "CH2 I (mA)";
      scope.max1 = Math.max(6, vSup + 1); scope.max2 = Math.max(30, iMa * 1.25);
      scope.ch1 = flat(vLed); scope.ch2 = flat(iMa);
      summary = "LED " + fmt(iMa, 1) + " mA from " + fmt(vSup, 1) + " V through " + rSeries + " ohm (" + statusTxt + ")";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vSup: vSup, rSeries: rSeries, vF: vF, iMa: iMa, vRes: vRes, pResMw: pResMw, bright: bright, overI: overI, openR: openR, shortR: shortR, revLed: revLed, ledOn: ledOn } };
    }

    if (topo === "voltage_divider") {
      /* resistances arrive in kohm, so currents come out in mA */
      var vIn = clamp(num(state.v_in, 5), 0, 24);
      var r1 = Math.max(0.1, num(state.r1, 10));
      var r2 = Math.max(0.1, num(state.r2, 10));
      var rLoad = Math.max(0.1, num(state.r_load, 10));
      var loadOn = bool(state.load_connected, false);
      var openR2 = isFault(state, "open_r2");
      var shortLd = isFault(state, "short_load");
      var brown = isFault(state, "brownout");
      var vEffIn = brown ? vIn * 0.62 : vIn;
      var g2 = openR2 ? 0 : 1 / r2;
      var gL = loadOn ? 1 / rLoad : 0;
      var vUnloaded = vEffIn * (1 / r1) / (1 / r1 + g2);
      var vOut = shortLd ? 0 : vEffIn * (1 / r1) / (1 / r1 + g2 + gL);
      var rTh = 1 / (1 / r1 + g2);
      var droopPct = vUnloaded > 0.01 ? ((vUnloaded - vOut) / vUnloaded) * 100 : 0;
      var iMaDiv = (vEffIn - vOut) / r1;
      var iR2 = vOut * g2;
      var iLd = iMaDiv - iR2;
      meters = [
        { k: "Loaded Vout", v: fmt(vOut, 2) + " V", tone: vOut > 3.6 || shortLd ? "err" : (vOut > 3.45 ? "warn" : "ok") },
        { k: "Unloaded Vout", v: fmt(vUnloaded, 2) + " V", tone: "sig" },
        { k: "Load Droop", v: fmt(droopPct, 1) + "%", tone: droopPct >= 10 ? "err" : (droopPct > 2 ? "warn" : "ok") },
        { k: "Source R (R1||R2)", v: fmt(rTh, 1) + " kohm", tone: "sig" },
        { k: "Supply Current", v: fmt(iMaDiv, 3) + " mA", tone: "sig" }
      ];
      probes = {
        vin: { label: "VIN node", v: fmt(vEffIn, 2) + " V", i: fmt(iMaDiv, 3) + " mA", note: brown ? "Supply has sagged to 62% of its set point" : "All divider and load current enters here" },
        vout: { label: "VOUT tap", v: fmt(vOut, 2) + " V", i: fmt(iLd, 3) + " mA into load", note: shortLd ? "Tap shorted to ground; only R1 limits the current" : (openR2 ? "R2 open: nothing pulls the tap down" : (vOut > 3.6 ? "Above 3.6 V, the usual absolute maximum of a 3.3 V pin" : "KCL: " + fmt(iMaDiv, 3) + " mA in = " + fmt(iR2, 3) + " + " + fmt(iLd, 3) + " mA out")) },
        gnd: { label: "GND", v: "0.00 V", i: fmt(iMaDiv, 3) + " mA", note: "R2 current plus load current return here" }
      };
      scope.title = brown ? "SUPPLY SAG" : "DIVIDER TAP"; scope.ch1Lbl = "CH1 VIN"; scope.ch2Lbl = "CH2 VOUT";
      scope.max1 = scope.max2 = Math.max(5.5, vIn + 0.5);
      for (i = 0; i < 80; i++) { /* a brownout is drawn as the step that caused it */
        var before = brown && i < 30 ? 1 / 0.62 : 1;
        scope.ch1.push(vEffIn * before);
        scope.ch2.push(vOut * before);
      }
      summary = "Divider Vout " + fmt(vOut, 2) + " V (unloaded " + fmt(vUnloaded, 2) + " V, droop " + fmt(droopPct, 1) + "%)";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vIn: vEffIn, r1: r1, r2: r2, rLoad: rLoad, loadOn: loadOn, vOut: vOut, vUnloaded: vUnloaded, droopPct: droopPct, iMa: iMaDiv, iLoadMa: iLd, iR2Ma: iR2, openR2: openR2, shortLd: shortLd, brown: brown } };
    }

    if (topo === "rc_flyback") {
      /* Two circuits ganged on one switch: R-C (R in kohm, C in uF) and a relay coil on a low-side transistor. */
      var vSupRc = clamp(num(state.v_sup, 12), 1, 24);
      var rOhm = Math.max(0.01, num(state.r_val, 10)) * 1000;
      var cUf = Math.max(0.1, num(state.c_uf, 47));
      var swOn = bool(state.switch_on, true);
      var hasDiode = bool(state.has_diode, true) && !isFault(state, "no_flyback");
      var ind = bool(state.inductive, true);
      var capOpen = isFault(state, "cap_open");
      var highEsr = isFault(state, "high_esr");
      var esr = highEsr ? 500 : 0;
      var tauS = capOpen ? 0 : (rOhm + esr) * cUf * 1e-6;
      var rCoil = 120, lCoil = 0.5, cStray = 200e-12, vBreak = 60;
      var iCoil = vSupRc / rCoil;
      var ringV = vSupRc + iCoil * Math.sqrt(lCoil / cStray); /* where the coil would go if nothing broke down */
      var peakV = !ind ? vSupRc : (hasDiode ? vSupRc + 0.7 : Math.min(vBreak, ringV));
      var danger = ind && !hasDiode;
      var coilE = 0.5 * lCoil * iCoil * iCoil;
      meters = [
        { k: "Time Const tau", v: capOpen ? "NONE (open)" : eng(tauS, "s"), tone: capOpen ? "err" : "sig" },
        { k: "Full in 5 tau", v: capOpen ? "no storage" : eng(5 * tauS, "s"), tone: capOpen ? "err" : "sig" },
        { k: ind ? "Coil Current" : "Load Current", v: fmt(swOn ? iCoil * 1000 : 0, 0) + " mA", tone: "sig" },
        { k: "Turn-off Peak", v: fmt(peakV, 1) + " V", tone: danger ? "err" : "ok" },
        { k: "Transistor", v: danger ? "AVALANCHE" : (ind ? "CLAMPED" : "NO KICK"), tone: danger ? "err" : "ok" }
      ];
      probes = {
        cap: { label: "Cap node", v: "aims for " + fmt(swOn ? vSupRc : 0, 1) + " V", i: "starts at " + eng(vSupRc / (rOhm + esr), "A"), note: capOpen ? "Open capacitor: the node jumps instantly, no delay and no filtering" : ("63.2% (" + fmt(0.632 * vSupRc, 2) + " V) after one tau of " + eng(tauS, "s") + (highEsr ? "; 500 ohm ESR makes the node jump " + fmt(vSupRc * esr / (rOhm + esr), 2) + " V at once" : "")) },
        sw: { label: "Transistor drain", v: "peak " + fmt(peakV, 1) + " V", i: fmt(iCoil * 1000, 0) + " mA before turn-off", note: danger ? "No path for the coil current: an ideal switch would see " + eng(ringV, "V") + "; a 60 V part breaks down and absorbs " + fmt(coilE * 1000, 1) + " mJ" : (ind ? "Diode carries the coil current, so the drain stops at Vs + 0.7 V" : "A resistor stores no energy, so the drain just rises to Vs") }
      };
      scope.title = capOpen ? "NO RC DELAY" : "1 div = 1 tau = " + eng(tauS, "s");
      scope.ch1Lbl = "CH1 V_drain"; scope.ch2Lbl = "CH2 V_cap";
      scope.max1 = Math.max(15, danger ? 66 : vSupRc + 4);
      scope.max2 = scope.max1;
      for (i = 0; i < 160; i++) { /* switch is thrown at the first division */
        var nTau = i / 20 - 1;
        var kEsr = esr / (rOhm + esr);
        var gone = nTau < 0 ? 0 : (capOpen ? 1 : 1 - (1 - kEsr) * Math.exp(-nTau));
        scope.ch2.push(vSupRc * (swOn ? gone : 1 - gone));
        scope.ch1.push(swOn ? (nTau < 0 ? vSupRc : 0.1) : (nTau < 0 ? 0.1 : (ind && nTau < 0.08 ? peakV : vSupRc)));
      }
      summary = "RC tau " + (capOpen ? "none" : eng(tauS, "s")) + ", turn-off peak " + fmt(peakV, 1) + " V (" + (danger ? "unclamped" : "safe") + ")";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vSup: vSupRc, rOhm: rOhm, cUf: cUf, tauS: tauS, swOn: swOn, hasDiode: hasDiode, ind: ind, capOpen: capOpen, highEsr: highEsr, iCoil: swOn ? iCoil : 0, peakV: peakV, danger: danger } };
    }

    if (topo === "mosfet_switch") {
      var vG = clamp(num(state.v_gate, 3.3), 0, 12);
      var vTh = clamp(num(state.v_th, 1.8), 0.5, 5) + (isFault(state, "high_vth_fet") ? 2.2 : 0);
      var vSupM = clamp(num(state.v_sup, 12), 1, 24);
      var rLd = Math.max(1, num(state.r_load, 10));
      var rGate = Math.max(1, num(state.r_gate, 220));
      var duty = clamp(num(state.duty_pct, 60), 0, 100) / 100;
      var pulldown = bool(state.pulldown, true) && !isFault(state, "no_pulldown");
      var fly = bool(state.flyback, true) && !isFault(state, "no_flyback");
      var K_FET = 20, Q_GD = 12e-9, F_PWM = 1000, L_LOAD = 1e-3, V_BR = 60;
      var op = solveFet(vG, vTh, vSupM, rLd, K_FET);
      var iPeak = op.id;
      var rdsOn = iPeak > 0 ? op.vds / iPeak : Infinity;
      var plateau = vTh + Math.sqrt(2 * iPeak / K_FET);
      var tSw = rGate * Q_GD / Math.max(0.05, vG - plateau);
      var switching = duty > 0 && duty < 1 && iPeak > 0;
      var pCond = iPeak * op.vds * duty;
      var pSw = switching ? vSupM * iPeak * Math.min(tSw, 0.5 / F_PWM) * F_PWM : 0; /* half V*I*t at each of two edges */
      var pAval = switching && !fly ? 0.5 * L_LOAD * iPeak * iPeak * F_PWM * V_BR / (V_BR - vSupM) : 0;
      var pFet = pCond + pSw + pAval;
      var iGate = vG / rGate * 1000;
      /* Gate left floating while the MCU boots: supply rise couples through Cgd, then 50 nA of pin leakage charges 1.7 nF for 0.2 s. */
      var vFloat = pulldown ? 0 : Math.min(3.6, vSupM * 0.088 + 50e-9 * 0.2 / 1.7e-9);
      var bootI = solveFet(vFloat, vTh, vSupM, rLd, K_FET).id;
      var region = op.region === "OHMIC" ? "FULLY ON" : (op.region === "SATURATION" ? "HALF ON (HOT)" : "OFF");
      meters = [
        { k: "FET State", v: region, tone: op.region === "OHMIC" ? "ok" : (op.region === "CUTOFF" ? "sig" : "err") },
        { k: "Rds(on)", v: iPeak > 0 ? eng(rdsOn, "ohm") : "OPEN", tone: rdsOn > 0.1 ? "err" : "ok" },
        { k: "FET Heat", v: fmt(pFet, 2) + " W", tone: pFet > 1 ? "err" : (pFet > 0.5 ? "warn" : "ok") },
        { k: "Avg Load I", v: fmt(iPeak * duty, 2) + " A", tone: "sig" },
        { k: "Drain Peak", v: iPeak > 0 ? (fly ? fmt(vSupM + 0.7, 1) + " V" : "60 V BREAKDOWN") : fmt(vSupM, 1) + " V", tone: fly || iPeak === 0 ? "ok" : "err" },
        { k: "Gate Peak I", v: fmt(iGate, 0) + " mA", tone: iGate > 40 ? "err" : (iGate > 34 ? "warn" : "ok") },
        { k: "During MCU Boot", v: pulldown ? "HELD OFF" : (bootI > 0 ? "TURNS ON " + fmt(bootI, 1) + " A" : "GATE FLOATS"), tone: pulldown ? "ok" : "err" }
      ];
      probes = {
        gate: { label: "Gate", v: fmt(vG, 2) + " V driven", i: fmt(iGate, 0) + " mA for " + eng(tSw, "s") + " per edge", note: (vG > vTh ? "Vgs is " + fmt(vG - vTh, 2) + " V above threshold" : "Vgs is below threshold, so no channel forms") + (pulldown ? "" : "; undriven it can drift to about " + fmt(vFloat, 1) + " V") },
        drain: { label: "Drain", v: fmt(op.vds, 2) + " V when on", i: fmt(iPeak, 2) + " A when on", note: "Heat: conduction " + fmt(pCond, 2) + " W + edges " + fmt(pSw, 2) + " W" + (pAval ? " + breakdown " + fmt(pAval, 2) + " W" : "") }
      };
      scope.title = "BOOT, THEN 1 kHz PWM"; scope.ch1Lbl = "CH1 V_gate"; scope.ch2Lbl = "CH2 V_drain";
      scope.max1 = 12.5; scope.max2 = fly ? 30 : 66;
      for (i = 0; i < 240; i++) {
        if (i < 60) {
          var vb = vFloat * i / 60;
          scope.ch1.push(vb);
          scope.ch2.push(solveFet(vb, vTh, vSupM, rLd, K_FET).vds);
        } else {
          var cyc = ((i - 60) / 45) % 1;
          var on = cyc < duty;
          scope.ch1.push(on ? vG : 0);
          scope.ch2.push(on ? op.vds : (switching && cyc < duty + 0.07 ? (fly ? vSupM + 0.7 : V_BR) : vSupM));
        }
      }
      summary = "MOSFET " + region + ", Vgs " + fmt(vG, 1) + " V against Vth " + fmt(vTh, 1) + " V, heat " + fmt(pFet, 2) + " W";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vG: vG, vTh: vTh, vSup: vSupM, rLoad: rLd, rGate: rGate, iPeak: iPeak, iAvg: iPeak * duty, pFet: pFet, rdsOn: iPeak > 0 ? rdsOn : null, iGateMa: iGate, region: region, on: op.region === "OHMIC", bootI: bootI, pulldown: pulldown, fly: fly } };
    }

    if (topo === "breadboard_meter") {
      var vSupB = clamp(num(state.v_sup, 5), 0, 24);
      var rValB = Math.max(1, num(state.r_val, 1000));
      var mode = str(state.meter_mode, "DCV");
      var supplyOn = bool(state.power_on, true);
      var deadRail = isFault(state, "dead_rail");
      var limitMa = Math.max(1, num(state.current_limit_ma, 250));
      var wrongJack = isFault(state, "wrong_jack");
      var badGnd = isFault(state, "bad_ground");
      var shortRail = isFault(state, "short_rail");
      var R_SHORT = 0.2, R_SHUNT = 0.05;
      /* Everything hanging between the two rails, including a meter whose red lead sits in the amps jack. */
      var gRail = 1 / rValB + (shortRail ? 1 / R_SHORT : 0) + (wrongJack ? 1 / R_SHUNT : 0);
      var live = supplyOn && !deadRail && !badGnd;
      var iLoadMa = live ? Math.min(vSupB * gRail * 1000, limitMa) : 0;
      var vRail = iLoadMa / 1000 / gRail;
      var limiting = live && vSupB * gRail * 1000 > limitMa;
      var reading, unit, warnTxt = "SAFE", tone = "ok";
      if (mode === "DCV") {
        unit = "V DC";
        reading = wrongJack ? "0.00" : fmt(vRail, 2);
        if (!supplyOn) { warnTxt = "SUPPLY OFF"; tone = "warn"; }
        else if (deadRail) { warnTxt = "NO POWER HERE"; tone = "err"; }
        else if (badGnd) { warnTxt = "NO GND PATH"; tone = "err"; }
      } else if (mode === "DCA") {
        unit = "mA";
        reading = fmt(iLoadMa, 1);
        if (shortRail) { warnTxt = "RAIL SHORT"; tone = "err"; }
        else if (!live) { warnTxt = "NO CURRENT"; tone = "warn"; }
        else warnTxt = "IN SERIES";
      } else {
        unit = mode === "OHM" ? "ohm" : "continuity";
        var rSeen = 1 / (1 / rValB + (shortRail ? 1 / R_SHORT : 0));
        if (vRail > 0.01) { reading = "INVALID"; warnTxt = "LIVE CIRCUIT"; tone = "err"; }
        else if (wrongJack) { reading = "OL"; }
        else if (mode === "OHM") { reading = fmt(rSeen, rSeen < 10 ? 1 : 0); if (shortRail) { warnTxt = "SHORT FOUND"; tone = "err"; } }
        else { reading = rSeen < 40 ? "BEEP" : "SILENT"; warnTxt = shortRail ? "SHORT FOUND" : fmt(rSeen, 0) + " ohm"; tone = shortRail ? "err" : "ok"; }
      }
      if (wrongJack) { warnTxt = live ? "METER SHORTS RAIL" : "WRONG JACK"; tone = "err"; }
      meters = [
        { k: "DMM Readout", v: reading + " " + unit, tone: tone },
        { k: "Meter Safety", v: warnTxt, tone: tone },
        { k: "Rail Voltage", v: fmt(vRail, 2) + " V", tone: !live ? "warn" : (vRail < vSupB * 0.95 ? "err" : "sig") },
        { k: "Supply Current", v: fmt(iLoadMa, 1) + " mA", tone: limiting ? "err" : "ok" },
        { k: "Bench Supply", v: !supplyOn ? "OFF" : (limiting ? "CURRENT LIMIT" : "ON"), tone: limiting ? "err" : (supplyOn ? "sig" : "ok") }
      ];
      probes = {
        rail: { label: "+ rail", v: fmt(vRail, 2) + " V", i: fmt(iLoadMa, 1) + " mA", note: limiting ? "Load wants " + eng(vSupB * gRail, "A") + "; the supply holds " + fmt(limitMa, 0) + " mA by dropping its voltage" : (deadRail ? "The rail strip is split halfway: this half has no jumper" : "Switch the supply off before OHM or CONT") },
        gnd: { label: "- rail", v: badGnd && supplyOn && !deadRail ? "floats to " + fmt(vSupB, 1) + " V" : "0.00 V", i: fmt(iLoadMa, 1) + " mA", note: badGnd ? "Loose jumper: the DUT pulls this rail up to the + rail, so a meter across the DUT reads 0 V" : "Return path to the supply is intact" }
      };
      scope.title = "BENCH RAIL (DC)"; scope.ch1Lbl = "CH1 V_rail"; scope.ch2Lbl = "CH2 I (mA)";
      scope.max1 = Math.max(6, vSupB + 1); scope.max2 = Math.max(50, limitMa * 1.1);
      scope.ch1 = flat(vRail); scope.ch2 = flat(iLoadMa);
      summary = "DMM " + mode + ": " + reading + " " + unit + " (" + warnTxt + ")";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { mode: mode, reading: reading, unit: unit, warnTxt: warnTxt, tone: tone, supplyOn: supplyOn, live: live, vSup: vSupB, vRail: vRail, rVal: rValB, iMa: iLoadMa, limiting: limiting, shortRail: shortRail, deadRail: deadRail, badGnd: badGnd, wrongJack: wrongJack } };
    }

    if (topo === "power_tree") {
      var vInP = clamp(num(state.v_in, 12), 5, 24);
      var iMcu = Math.max(0, num(state.i_mcu_ma, 180));
      var iExp = Math.max(0, num(state.i_servo_ma, 600));
      var iSen = Math.max(0, num(state.i_sensor_ma, 120));
      var reg = str(state.reg_type, "ldo");
      var buckEff = clamp(num(state.buck_eff, 90), 60, 97) / 100;
      var cBulk = Math.max(1, num(state.c_bulk_uf, 47));
      var revPol = isFault(state, "reverse_polarity");
      var missDecap = isFault(state, "missing_decoupling");
      var thetaJa = isFault(state, "ldo_overheat") ? 110 : 60; /* C/W: small package on bare board or on a copper pour */
      var vOutP = 3.3;
      var iTotA = (iMcu + iExp + iSen) / 1000;
      var pLoadW = vOutP * iTotA;
      var pLossW = reg === "ldo" ? (vInP - vOutP) * iTotA : pLoadW * (1 / buckEff - 1);
      var pInW = pLoadW + pLossW;
      var tJ = 25 + pLossW * thetaJa;
      var shutdown = !revPol && tJ > 150;
      if (revPol) { pLoadW = 0; pLossW = 0; pInW = 0; tJ = 25; }
      var railOk = !revPol && !shutdown;
      var effPct = pInW > 0 ? (pLoadW / pInW) * 100 : 0;
      /* Wi-Fi burst: the bulk cap alone feeds the step until the regulator loop reacts. */
      var tResp = reg === "ldo" ? 5e-6 : 20e-6;
      var droopMv = Math.min(3300, iMcu / 1000 * tResp / (cBulk * 1e-6) * 1000);
      var spikeMv = missDecap ? 20e-9 * (iMcu / 1000) / 20e-9 * 1000 : 0; /* 20 nH of trace, 20 ns edge, no 100 nF beside the pin */
      var dipMv = railOk ? Math.min(3300, droopMv + spikeMv) : 0;
      meters = [
        { k: "Regulator Heat", v: fmt(pLossW, 2) + " W", tone: pLossW > 1 ? "err" : (pLossW > 0.5 ? "warn" : "ok") },
        { k: "Junction Temp", v: shutdown ? "OFF near 150 C" : fmt(tJ, 0) + " C", tone: tJ > 125 ? "err" : (tJ > 85 ? "warn" : "ok") },
        { k: "Efficiency", v: fmt(effPct, 1) + "%", tone: effPct >= 80 ? "ok" : (effPct >= 50 ? "warn" : "err") },
        { k: "Burst Dip", v: railOk ? fmt(dipMv, 0) + " mV" : "NO RAIL", tone: !railOk || dipMv > 300 ? "err" : (dipMv > 165 ? "warn" : "ok") },
        { k: "Battery Draw", v: fmt(pInW, 2) + " W", tone: "sig" }
      ];
      probes = {
        vin: { label: "VIN bus", v: (revPol ? "-" : "") + fmt(vInP, 1) + " V", i: fmt(pInW / vInP, 2) + " A", note: revPol ? "Leads swapped: with a protection FET nothing powers up, without one the regulator is destroyed" : (reg === "ldo" ? "An LDO draws its full output current from the battery" : "A buck trades voltage for current, so the battery supplies less than the load gets") },
        v33: { label: "3.3 V rail", v: railOk ? fmt(3.3 - dipMv / 1000, 2) + " V at the dip" : "0.00 V", i: fmt(railOk ? iTotA : 0, 2) + " A", note: shutdown ? "The regulator would reach " + fmt(tJ, 0) + " C, so thermal protection switches it off near 150 C" : "Dip = burst x " + fmt(tResp * 1e6, 0) + " us / C = " + fmt(droopMv, 0) + " mV" + (missDecap ? ", plus " + fmt(spikeMv, 0) + " mV of trace-inductance spike" : "") }
      };
      scope.title = "WI-FI BURST, 100 us"; scope.ch1Lbl = "CH1 3V3 rail"; scope.ch2Lbl = "CH2 burst";
      scope.min1 = 2.4; scope.max1 = 3.5; scope.max2 = 1.3;
      for (i = 0; i < 200; i++) {
        var tb = (i / 2 - 20) * 1e-6;
        var sag = tb < 0 ? 0 : (tb < tResp ? droopMv * tb / tResp : droopMv * Math.exp(-(tb - tResp) / (2 * tResp)));
        if (tb >= 0 && tb < 0.5e-6) sag += spikeMv;
        scope.ch1.push(railOk ? 3.3 - Math.min(3300, sag) / 1000 : 0);
        scope.ch2.push(tb < 0 || !railOk ? 0 : iMcu / 500);
      }
      summary = "Power tree " + reg.toUpperCase() + ": " + fmt(effPct, 0) + "% efficient, " + fmt(pLossW, 2) + " W heat, " + fmt(dipMv, 0) + " mV dip";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { reg: reg, vIn: vInP, iMcu: iMcu, iExp: iExp, iSen: iSen, iA: railOk ? iTotA : 0, pLossW: pLossW, effPct: effPct, dipMv: dipMv, tJ: tJ, shutdown: shutdown, railOk: railOk, revPol: revPol } };
    }

    if (topo === "h_bridge") {
      /* 12 V gearmotor from the lesson: 0.35 A no load, 0.90 A loaded, 3.6 A stalled; DRV8871-class bridge, 0.56 ohm, 3.6 A peak. */
      var R_MOT = 12 / 3.6, R_BR = 0.56, KE = (12 - 0.35 * (R_MOT + R_BR)) / 200, I_RUN = 0.9, I_FRIC = 0.35, ACC = 381, I_PEAK = 3.6;
      var vSupH = clamp(num(state.v_sup, 12), 3, 24) * (isFault(state, "brownout") ? 0.65 : 1);
      var dutyH = clamp(num(state.duty_pct, 55), 0, 100) / 100;
      var dir = str(state.dir, "fwd");
      var limA = Math.max(0.1, num(state.stall_limit_a, 3.0));
      var shoot = isFault(state, "shoot_through");
      var stall = isFault(state, "motor_stall");
      var driving = dir === "fwd" || dir === "rev";
      var sign = dir === "rev" ? -1 : 1;
      var speedAt = function (dty) { return Math.max(0, (vSupH * dty - Math.min(I_RUN, limA) * (R_MOT + R_BR)) / KE); };
      var iStall = Math.min(limA, vSupH * dutyH / (R_MOT + R_BR));
      var rpm = driving && !stall && !shoot && limA >= I_RUN ? speedAt(dutyH) : 0;
      var rpm0 = speedAt(dutyH > 0 ? dutyH : 0.6); /* speed when brake or coast is commanded */
      var iBrake = rpm0 * KE / (R_MOT + R_BR / 2);
      var iShoot = vSupH / (R_BR + 0.05);
      var iMotor = shoot ? iShoot : (driving ? (rpm > 0 ? I_RUN : iStall) : (dir === "brake" ? iBrake : 0));
      var stopT = 0, w = rpm0, stopTrace = [];
      for (i = 0; i < 400; i++) { /* 2 s at 5 ms */
        if (i % 5 === 0) stopTrace.push(w);
        if (w > 0) { w -= ACC * (I_FRIC + (dir === "brake" ? w * KE / (R_MOT + R_BR / 2) : 0)) * 0.005; stopT = (i + 1) * 0.005; }
        w = Math.max(0, w);
      }
      var heat = shoot ? vSupH * iShoot : (driving ? iMotor * iMotor * R_BR : 0);
      meters = [
        { k: "Wheel Speed", v: driving ? fmt(sign * rpm, 0) + " RPM" : fmt(rpm0, 0) + " to 0 RPM", tone: driving && rpm === 0 && dutyH > 0 ? "err" : "ok" },
        { k: shoot ? "Rail Current" : (dir === "brake" ? "Brake Current" : "Motor Current"), v: fmt(iMotor, 2) + " A", tone: shoot || iMotor > I_PEAK ? "err" : (iMotor > 1.5 ? "warn" : "sig") },
        { k: "If It Stalls", v: fmt(iStall, 2) + " A", tone: iStall > I_PEAK || limA > I_PEAK ? "err" : "ok" },
        { k: "Driver Heat", v: fmt(heat, 2) + " W", tone: heat > 2 ? "err" : "ok" },
        driving ? { k: "State", v: shoot ? "SHOOT-THROUGH" : (rpm === 0 && dutyH > 0 ? "NOT TURNING" : dir.toUpperCase()), tone: shoot || stall ? "err" : "ok" }
          : { k: "Time To Stop", v: shoot ? "SHOOT-THROUGH" : fmt(stopT, 2) + " s", tone: shoot ? "err" : (dir === "brake" ? "ok" : "warn") }
      ];
      probes = {
        ma: { label: "Motor A", v: (shoot ? "about " + fmt(vSupH / 2, 1) : fmt(dir === "fwd" ? vSupH * dutyH : 0, 1)) + " V average", i: fmt(iMotor, 2) + " A", note: shoot ? "Q1 and Q3 are both on: battery current bypasses the motor completely" : "Average = VM x duty" },
        mb: { label: "Motor B", v: fmt(dir === "rev" ? vSupH * dutyH : 0, 1) + " V average", i: fmt(iMotor, 2) + " A", note: driving ? "Back-EMF at this speed: " + fmt(rpm * KE, 1) + " V, which is why running current is far below stall current" : (dir === "brake" ? "Both low-side FETs short the motor, so its own back-EMF brakes it" : "All FETs off: only friction slows the wheel") }
      };
      if (driving) {
        var ripple = shoot || rpm === 0 ? 0 : vSupH * dutyH * (1 - dutyH) / (1.5e-3 * 20000); /* 1.5 mH winding at 20 kHz */
        scope.title = "20 kHz PWM, 25 us/div"; scope.ch1Lbl = "CH1 V_A-B"; scope.ch2Lbl = "CH2 I (A)";
        scope.min1 = -24; scope.max1 = 24; scope.max2 = shoot ? 45 : 4;
        for (i = 0; i < 240; i++) {
          var phH = (i / 60) % 1;
          var hi = phH < dutyH;
          scope.ch1.push(shoot || !hi ? 0 : sign * vSupH);
          var saw = dutyH <= 0 || dutyH >= 1 ? 0 : (hi ? phH / dutyH - 0.5 : 0.5 - (phH - dutyH) / (1 - dutyH));
          scope.ch2.push(iMotor + ripple * saw);
        }
      } else {
        scope.title = "STOPPING, 0.25 s/div"; scope.ch1Lbl = "CH1 RPM"; scope.ch2Lbl = "CH2 I (A)";
        scope.max1 = Math.max(60, rpm0 * 1.15); scope.max2 = shoot ? 45 : 4;
        scope.ch1 = stopTrace;
        scope.ch2 = stopTrace.map(function (x) { return shoot ? iShoot : (dir === "brake" ? x * KE / (R_MOT + R_BR / 2) : 0); });
      }
      summary = "H-bridge " + dir + " at " + fmt(dutyH * 100, 0) + "%: " + fmt(rpm, 0) + " RPM, " + fmt(iMotor, 2) + " A" + (shoot ? ", SHOOT-THROUGH" : "");
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vSup: vSupH, duty: dutyH, dir: dir, rpm: rpm, iA: iMotor, iStall: iStall, heat: heat, stopS: driving ? null : stopT, shoot: shoot, stall: stall } };
    }

    /* bms_dock: protected Li-ion pack, 5 Ah, 25 mohm per cell, 2.5 A dock charger */
    var CAP_AH = 5, R_CELL = 0.025, I_CHG = 2.5;
    var soc = clamp(num(state.soc_pct, 68), 0, 100);
    var cells = clamp(parseInt(state.cells, 10) || 4, 1, 6);
    var loadA = Math.max(0, num(state.load_a, 1.8));
    var docked = bool(state.docked, true);
    var tempC = num(state.temp_c, 28) + (isFault(state, "over_temp") ? 35 : 0);
    var imbal = isFault(state, "cell_imbalance");
    var chargeOk = docked && tempC >= 0 && tempC <= 45 && soc < 100;
    var iNet = (chargeOk ? I_CHG : 0) - loadA; /* positive charges the pack */
    var weakSoc = imbal ? soc - 25 : soc; /* one tired cell holds a quarter less */
    var vCell = cellOcv(soc) + iNet * R_CELL;
    var vWeak = weakSoc < 0 ? 2.5 : cellOcv(weakSoc) + iNet * R_CELL;
    var trip = tempC > 60 ? "OVER TEMP" : (vWeak < 3.0 && iNet < 0 ? "UNDER VOLTAGE" : "");
    if (trip) { iNet = 0; vCell = cellOcv(soc); vWeak = weakSoc < 0 ? 2.5 : cellOcv(weakSoc); }
    var vPack = vCell * cells - (vCell - vWeak);
    var deltaMv = (vCell - vWeak) * 1000;
    var reserveH = iNet < 0 ? Math.max(0, (weakSoc - 20) / 100 * CAP_AH / -iNet) : null;
    var fullH = iNet > 0 ? (100 - soc) / 100 * CAP_AH / iNet : null;
    var action = trip ? "BMS CUTOFF" : (iNet > 0 ? "CHARGING" : (weakSoc < 12 ? "SHUT DOWN NOW" : (weakSoc < 20 ? "RETURN TO DOCK" : "RUNNING")));
    meters = [
      { k: "Pack Voltage", v: fmt(vPack, 2) + " V (" + cells + "S)", tone: "sig" },
      { k: "Pack Current", v: (iNet > 0 ? "+" : "") + fmt(iNet, 2) + " A", tone: iNet >= 0 ? "ok" : (iNet < -5 ? "err" : "sig") },
      { k: iNet > 0 ? "Time To Full" : "Time To 20% Reserve", v: trip ? "CUT OFF" : (fullH !== null ? fmt(fullH * 60, 0) + " min" : (reserveH === null ? "holding" : fmt(reserveH * 60, 0) + " min")), tone: trip || (reserveH !== null && reserveH < 0.25) ? "err" : "ok" },
      { k: "Cell Spread", v: fmt(deltaMv, 0) + " mV", tone: deltaMv > 100 ? "err" : (deltaMv > 30 ? "warn" : "ok") },
      { k: "Pack Temp", v: fmt(tempC, 0) + " C", tone: tempC > 60 ? "err" : (tempC > 45 ? "warn" : "ok") },
      { k: "Action", v: action, tone: trip || weakSoc < 12 && iNet <= 0 ? "err" : (weakSoc < 20 && iNet <= 0 ? "warn" : "ok") }
    ];
    probes = {
      pack: { label: "Pack +", v: fmt(vPack, 2) + " V", i: fmt(Math.abs(iNet), 2) + " A", note: trip ? "The BMS opened its FETs: " + trip.toLowerCase() : fmt(CAP_AH, 0) + " Ah pack delivering " + fmt(vPack * Math.max(0, -iNet), 1) + " W; the weakest cell decides when it stops" },
      dock: { label: "Dock contact", v: docked ? "connected" : "open", i: fmt(chargeOk ? I_CHG : 0, 1) + " A", note: !docked ? "Not on the charger" : (chargeOk ? "Charger current feeds the load first, the rest charges the cells" : (soc >= 100 ? "Pack is full" : "Charging blocked: lithium cells must not be charged above 45 C")) }
    };
    var horizon = Math.max(0.2, fullH !== null ? fullH : (iNet < 0 ? Math.max(0, weakSoc) / 100 * CAP_AH / -iNet : 1));
    scope.title = iNet === 0 ? "PACK IDLE" : "NEXT " + fmt(horizon * 60, 0) + " MIN"; scope.ch1Lbl = "CH1 V_pack"; scope.ch2Lbl = "CH2 V_cutoff";
    scope.min1 = scope.min2 = cells * 2.8; scope.max1 = scope.max2 = cells * 4.4;
    for (i = 0; i < 80; i++) {
      var dSoc = iNet * horizon * (i / 79) / CAP_AH * 100;
      var vg = cellOcv(soc + dSoc) + iNet * R_CELL, vw = cellOcv(weakSoc + dSoc) + iNet * R_CELL;
      scope.ch1.push(vg * (cells - 1) + vw);
      scope.ch2.push(cells * 3.0);
    }
    summary = "BMS " + cells + "S " + fmt(vPack, 1) + " V at " + fmt(soc, 0) + "%, " + fmt(iNet, 2) + " A, " + fmt(tempC, 0) + " C: " + action;
    return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { soc: soc, weakSoc: Math.max(0, weakSoc), cells: cells, vPack: vPack, vCell: vCell, vWeak: vWeak, netA: iNet, loadA: loadA, reserveMin: reserveH === null ? null : reserveH * 60, imbal: imbal, tempC: tempC, docked: docked, charging: chargeOk && !trip, trip: trip, action: action, deltaMv: deltaMv } };
  }

  function renderCircuitSvg(res, phase, selProbe) {
    var d = res.data;
    var t = res.topo;
    var s = svgOpen(720, 320, "Circuit schematic " + t) + svgGrid(720, 320, 24);
    var title = function (x) { return svgTxt(22, 26, x, { fill: PAL.sig, size: 13, weight: "700", mono: true }); };
    var note = function (x, c) { return svgTxt(360, 304, x, { anchor: "middle", fill: c, size: 13, weight: "700", mono: true }); };
    var box = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + PAL.card + '" stroke="' + c + '" stroke-width="2"/>'; };
    var mid = function (x, y, txt, c, size) { return svgTxt(x, y, txt, { anchor: "middle", size: size || 12, fill: c || PAL.text, weight: "700", mono: true }); };
    var i;

    if (t === "led_series") {
      var iA = d.iMa / 1000;
      s += title("SERIES LED LOOP");
      s += svgFlowPath("M 130 152 L 130 85 L 176 85", iA, phase, PAL.warn, false);
      s += '<circle cx="180" cy="85" r="4" fill="' + PAL.text + '"/><circle cx="224" cy="85" r="4" fill="' + PAL.text + '"/>';
      s += svgWire(180, 85, d.ledOn ? 224 : 218, d.ledOn ? 85 : 64, d.ledOn ? PAL.ok : PAL.err, 2.8);
      s += svgFlowPath("M 228 85 L 285 85", iA, phase, PAL.warn, false);
      if (d.shortR) s += svgWire(285, 85, 341, 85, PAL.err, 3) + mid(313, 70, "BYPASSED", PAL.err);
      else s += svgResistorH(313, 85, d.openR ? "BROKEN" : d.rSeries + " ohm", d.openR ? PAL.err : PAL.warn);
      s += svgFlowPath("M 341 85 L 540 85 L 540 150", iA, phase, PAL.wire, false);
      s += svgFlowPath("M 540 170 L 540 245 L 130 245 L 130 164", iA, phase, PAL.ok, false);
      s += svgBattery(130, 158, fmt(d.vSup, 1) + " V");
      s += svgLedV(540, 160, d.bright, d.revLed, d.overI);
      s += svgTxt(592, 158, fmt(d.iMa, 1) + " mA", { fill: d.overI ? PAL.err : PAL.ok, size: 15, weight: "700", mono: true });
      s += svgTxt(592, 178, "Vf " + fmt(d.vF, 1) + " V", { fill: PAL.muted, size: 12, mono: true });
      s += svgGnd(130, 245);
      s += svgProbe("vcc", 150, 85, "VCC", selProbe, "warn") + svgProbe("node_r", 440, 85, "LED NODE", selProbe, d.overI ? "err" : "sig") + svgProbe("gnd", 350, 245, "GND", selProbe, "ok");
      if (!d.ledOn) s += note("Switch open: no loop, no current", PAL.muted);
      else if (d.openR) s += note("Broken resistor: the loop is open", PAL.err);
      else if (d.revLed) s += note("LED is backwards and blocks the current", PAL.err);
      else if (d.overI) s += note("Above 20 mA: this LED will overheat", PAL.err);
      else s += note("(" + fmt(d.vSup, 1) + " V - " + fmt(d.vF, 1) + " V) / " + fmt(d.rSeries, 0) + " ohm = " + fmt(d.iMa, 1) + " mA", PAL.muted);
    } else if (t === "voltage_divider") {
      s += title("LOADED VOLTAGE DIVIDER");
      s += svgFlowPath("M 130 152 L 130 70 L 310 70 L 310 92", d.iMa / 1000, phase, PAL.warn, false);
      s += svgResistorV(310, 118, "R1 " + d.r1 + "k", PAL.warn);
      s += svgFlowPath("M 310 144 L 310 190", d.iMa / 1000, phase, PAL.sig, false);
      s += svgResistorV(310, 216, d.openR2 ? "R2 OPEN" : "R2 " + d.r2 + "k", d.openR2 ? PAL.err : PAL.sig);
      s += svgFlowPath("M 310 242 L 310 262 L 130 262 L 130 164", d.iMa / 1000, phase, PAL.ok, false);
      s += svgBattery(130, 158, fmt(d.vIn, 1) + " V");
      s += svgFlowPath("M 310 166 L 510 166 L 510 190", d.iLoadMa / 1000, phase, d.loadOn || d.shortLd ? PAL.logic : PAL.borderStrong, d.shortLd);
      s += box(456, 190, 108, 46, d.shortLd ? PAL.err : (d.loadOn ? PAL.logic : PAL.borderStrong));
      s += mid(510, 210, d.shortLd ? "SHORT" : (d.loadOn ? "LOAD" : "NO LOAD"), d.shortLd ? PAL.err : PAL.text);
      s += mid(510, 227, d.shortLd ? "0 ohm" : (d.rLoad >= 1000 ? fmt(d.rLoad / 1000, 0) + " Mohm" : d.rLoad + " kohm"), PAL.muted);
      s += svgFlowPath("M 510 236 L 510 262 L 310 262", d.iLoadMa / 1000, phase, d.loadOn || d.shortLd ? PAL.ok : PAL.borderStrong, false);
      s += svgTxt(560, 130, "Vout " + fmt(d.vOut, 2) + " V", { fill: d.vOut > 3.6 || d.shortLd ? PAL.err : PAL.ok, size: 15, weight: "700", mono: true });
      s += svgTxt(560, 150, "no load " + fmt(d.vUnloaded, 2) + " V", { fill: PAL.sig, size: 12, mono: true });
      s += svgGnd(310, 262);
      s += svgProbe("vin", 220, 70, "VIN", selProbe, "warn") + svgProbe("vout", 420, 166, "VOUT", selProbe, d.vOut > 3.6 ? "err" : "sig") + svgProbe("gnd", 210, 262, "GND", selProbe, "ok");
    } else if (t === "rc_flyback") {
      s += title("ONE SWITCH, TWO CIRCUITS");
      s += svgTxt(22, 60, "R-C TIMING", { size: 12, fill: PAL.muted, mono: true }) + svgTxt(400, 60, "COIL ON A LOW-SIDE TRANSISTOR", { size: 12, fill: PAL.muted, mono: true });
      /* left: R-C fed from Vs or ground */
      s += mid(60, 108, "+" + fmt(d.vSup, 1) + "V", PAL.warn) + mid(60, 172, "GND", PAL.ok);
      s += '<circle cx="96" cy="104" r="4" fill="' + PAL.warn + '"/><circle cx="96" cy="168" r="4" fill="' + PAL.ok + '"/><circle cx="130" cy="136" r="4" fill="' + PAL.text + '"/>';
      s += svgWire(130, 136, 96, d.swOn ? 104 : 168, d.swOn ? PAL.ok : PAL.err, 2.8);
      s += svgWire(130, 136, 162, 136, PAL.wire) + svgResistorH(190, 136, eng(d.rOhm, "ohm"), PAL.warn);
      s += svgWire(218, 136, 280, 136, PAL.sig) + svgWire(280, 136, 280, 185, PAL.sig);
      s += svgCapV(280, 190, d.capOpen ? "OPEN" : fmt(d.cUf, 0) + " uF", d.capOpen ? PAL.err : PAL.sig);
      if (d.highEsr) s += svgTxt(301, 214, "+500 ohm", { size: 12, fill: PAL.err, mono: true });
      s += svgWire(280, 195, 280, 245, PAL.ok) + svgGnd(280, 245);
      /* right: coil, diode, transistor */
      s += svgFlowPath("M 500 78 L 500 97", d.iCoil, phase, PAL.warn, false) + svgTxt(512, 84, "+" + fmt(d.vSup, 1) + "V", { size: 12, fill: PAL.warn, weight: "700", mono: true });
      if (d.ind) s += '<g transform="rotate(90 500 125)">' + svgInductorH(500, 125, "", PAL.logic) + "</g>" + svgTxt(484, 129, "COIL", { anchor: "end", size: 12, fill: PAL.logic, mono: true });
      else s += svgResistorV(500, 125, "", PAL.logic) + svgTxt(484, 129, "RESISTOR", { anchor: "end", size: 12, fill: PAL.logic, mono: true });
      s += svgFlowPath("M 500 153 L 500 190", d.iCoil, phase, PAL.wire, d.danger && !d.swOn);
      s += svgWire(500, 92, 590, 92, d.hasDiode ? PAL.ok : PAL.borderStrong, 1.8, d.hasDiode ? "" : "4 4") + svgWire(500, 160, 590, 160, d.hasDiode ? PAL.ok : PAL.borderStrong, 1.8, d.hasDiode ? "" : "4 4");
      if (d.hasDiode) s += svgWire(590, 92, 590, 160, PAL.ok, 1.8) + svgDiodeV(590, 126, PAL.ok, true) + svgTxt(608, 130, "FLYBACK", { size: 12, fill: PAL.ok, mono: true });
      else s += svgTxt(560, 130, "NO DIODE", { size: 12, fill: PAL.err, weight: "700", mono: true });
      s += '<circle cx="500" cy="190" r="4" fill="' + PAL.text + '"/><circle cx="500" cy="230" r="4" fill="' + PAL.text + '"/>';
      s += svgWire(500, 230, d.swOn ? 500 : 478, 190 + (d.swOn ? 0 : 4), d.swOn ? PAL.ok : PAL.err, 2.8) + svgTxt(516, 214, d.swOn ? "ON" : "OFF", { size: 12, fill: d.swOn ? PAL.ok : PAL.err, weight: "700", mono: true });
      s += svgWire(500, 230, 500, 245, PAL.ok) + svgGnd(500, 245);
      s += svgProbe("cap", 280, 136, "CAP", selProbe, "sig") + svgProbe("sw", 500, 172, "", selProbe, d.danger ? "err" : "warn");
      s += note(d.danger ? "Turn-off kicks the drain to " + fmt(d.peakV, 0) + " V" : "Drain never exceeds " + fmt(d.peakV, 1) + " V", d.danger ? PAL.err : PAL.ok);
    } else if (t === "mosfet_switch") {
      var fetCol = d.on ? PAL.ok : (d.region === "OFF" ? PAL.muted : PAL.err);
      s += title("LOW-SIDE N-MOSFET SWITCH");
      s += mid(420, 48, "+" + fmt(d.vSup, 1) + " V", PAL.warn, 13);
      s += svgFlowPath("M 420 56 L 420 75", d.iAvg, phase, PAL.warn, false);
      s += box(380, 75, 80, 44, PAL.logic) + mid(420, 102, d.rLoad + " ohm");
      s += svgFlowPath("M 420 119 L 420 168", d.iAvg, phase, PAL.wire, false);
      if (d.fly) {
        s += svgWire(420, 64, 515, 64, PAL.ok, 1.8) + svgWire(515, 64, 515, 130, PAL.ok, 1.8) + svgWire(515, 130, 420, 130, PAL.ok, 1.8);
        s += svgDiodeV(515, 97, PAL.ok, true) + svgTxt(534, 101, "FLYBACK", { size: 12, fill: PAL.ok, mono: true });
      } else s += svgTxt(480, 101, "NO FLYBACK DIODE", { size: 12, fill: PAL.err, weight: "700", mono: true });
      s += '<circle cx="415" cy="182" r="34" fill="' + PAL.card + '" stroke="' + fetCol + '" stroke-width="2.2"/>';
      s += svgWire(398, 162, 398, 202, fetCol, 2.5) + svgWire(405, 162, 405, 202, fetCol, 2.5);
      s += svgWire(405, 168, 420, 168, fetCol, 2.2) + svgWire(420, 168, 420, 150, PAL.wire, 2.2);
      s += svgWire(405, 196, 420, 196, fetCol, 2.2) + svgFlowPath("M 420 196 L 420 250", d.iAvg, phase, PAL.ok, false) + svgGnd(420, 250);
      s += svgWire(212, 182, 247, 182, PAL.sig) + svgWire(303, 182, 398, 182, PAL.sig);
      s += svgResistorH(275, 182, "Rg " + d.rGate, PAL.sig);
      if (d.pulldown) s += svgWire(325, 182, 325, 192, PAL.ok, 2) + svgResistorV(325, 218, "", PAL.ok) + svgTxt(310, 224, "10k", { anchor: "end", size: 12, fill: PAL.ok, mono: true }) + svgWire(325, 244, 325, 250, PAL.ok, 2) + svgGnd(325, 250);
      else s += mid(325, 226, "NO PULLDOWN", PAL.err);
      s += box(92, 156, 120, 52, PAL.sig) + mid(152, 177, "MCU PIN", PAL.sig) + mid(152, 197, fmt(d.vG, 1) + " V", PAL.text, 13);
      s += svgTxt(480, 182, d.region, { fill: fetCol, size: 14, weight: "700", mono: true });
      s += svgTxt(480, 202, "heat " + fmt(d.pFet, 2) + " W", { fill: d.pFet > 1 ? PAL.err : PAL.muted, size: 12, mono: true });
      s += svgProbe("gate", 362, 182, "GATE", selProbe, d.pulldown ? "sig" : "err") + svgProbe("drain", 420, 142, "", selProbe, d.fly ? "ok" : "err");
      s += svgTxt(400, 144, "DRAIN", { anchor: "end", size: 12, fill: PAL.muted, mono: true });
      s += note(d.region === "OFF" ? "Gate drive is below the threshold: the load stays off" : (d.on ? "Channel fully open at " + fmt(d.iPeak, 2) + " A" : "Gate drive is barely above threshold: the FET burns the power"), fetCol);
    } else if (t === "breadboard_meter") {
      s += title("BREADBOARD AND MULTIMETER");
      s += '<rect x="42" y="62" width="370" height="212" rx="12" fill="#171721" stroke="' + PAL.borderStrong + '" stroke-width="2"/>';
      s += svgWire(62, 96, d.deadRail ? 92 : 392, 96, PAL.warn, 4);
      if (d.deadRail) s += svgWire(110, 96, 392, 96, PAL.borderStrong, 4);
      s += svgWire(62, 246, d.badGnd ? 92 : 392, 246, PAL.ok, 4);
      if (d.badGnd) s += svgWire(110, 246, 392, 246, PAL.borderStrong, 4);
      s += svgTxt(62, 84, "+ RAIL " + fmt(d.vRail, 2) + " V" + (d.deadRail ? "  (SPLIT)" : ""), { fill: d.vRail > 0 ? PAL.warn : PAL.muted, size: 12, mono: true });
      s += svgTxt(62, 266, d.badGnd ? "- RAIL: JUMPER LOOSE" : "- RAIL", { fill: d.badGnd ? PAL.err : PAL.ok, size: 12, mono: true });
      for (var col = 0; col < 10; col++) for (var row = 0; row < 4; row++) s += '<circle cx="' + (92 + col * 31) + '" cy="' + (132 + row * 26) + '" r="3" fill="#09090d" stroke="#3f3f52"/>';
      s += svgFlowPath("M 150 96 L 150 160 L 192 160", d.shortRail ? 0 : d.iMa / 1000, phase, PAL.warn, false);
      s += svgResistorH(220, 160, d.rVal + " ohm", PAL.sig);
      s += svgFlowPath("M 248 160 L 290 160 L 290 246", d.shortRail ? 0 : d.iMa / 1000, phase, PAL.ok, false);
      if (d.shortRail) s += svgFlowPath("M 350 96 L 350 246", d.iMa / 1000, phase, PAL.err, d.live) + svgTxt(342, 200, "SHORT", { anchor: "end", size: 12, fill: PAL.err, weight: "700", mono: true });
      var dCol = toneColor(d.tone);
      s += '<rect x="462" y="44" width="222" height="236" rx="16" fill="#18181f" stroke="' + dCol + '" stroke-width="2.4"/>';
      s += '<rect x="478" y="60" width="190" height="66" rx="8" fill="#0b1512" stroke="#2c3e35" stroke-width="1.5"/>';
      s += mid(573, 92, d.reading, dCol, 24) + mid(573, 116, d.unit, dCol);
      s += '<circle cx="573" cy="172" r="28" fill="#101014" stroke="' + PAL.borderStrong + '" stroke-width="2"/>';
      var ang = { DCV: -1.1, OHM: -0.4, CONT: 0.4, DCA: 1.1 }[d.mode] || 0;
      s += svgWire(573, 172, 573 + Math.sin(ang) * 22, 172 - Math.cos(ang) * 22, PAL.warn, 4);
      s += svgTxt(612, 176, d.mode, { size: 13, weight: "700", mono: true });
      /* jacks and leads */
      var red = d.wrongJack || d.mode === "DCA" ? 510 : 640;
      [[510, "10A"], [573, "COM"], [640, "V/ohm"]].forEach(function (j) { s += '<circle cx="' + j[0] + '" cy="232" r="7" fill="#09090d" stroke="' + PAL.muted + '"/>' + mid(j[0], 218, j[1], PAL.muted); });
      s += '<circle cx="' + red + '" cy="232" r="5" fill="' + PAL.err + '"/><circle cx="573" cy="232" r="5" fill="' + PAL.wire + '"/>';
      s += mid(573, 266, d.warnTxt, dCol, 13);
      s += svgProbe("rail", 250, 96, "", selProbe, d.vRail > 0 ? "warn" : "ok") + svgProbe("gnd", 220, 246, "", selProbe, d.badGnd ? "err" : "ok");
      s += note(d.wrongJack ? "Red lead in the 10A jack: the meter is a 0.05 ohm wire across the rails" : (d.mode === "DCA" ? "Current mode: the meter is part of the loop" : "Meter leads sit across the resistor"), d.wrongJack ? PAL.err : PAL.muted);
    } else if (t === "power_tree") {
      s += title("3.3 V POWER TREE");
      s += box(42, 110, 110, 76, d.revPol ? PAL.err : PAL.warn) + mid(97, 144, "BATTERY", PAL.warn) + mid(97, 166, (d.revPol ? "-" : "") + fmt(d.vIn, 1) + " V", d.revPol ? PAL.err : PAL.text, 14);
      s += svgFlowPath("M 152 148 L 238 148", d.iA, phase, d.revPol ? PAL.err : PAL.warn, false);
      var regCol = !d.railOk || d.pLossW > 1 ? PAL.err : (d.pLossW > 0.5 ? PAL.warn : PAL.ok);
      s += box(238, 92, 160, 112, regCol) + mid(318, 118, d.reg === "buck" ? "BUCK" : "LDO", regCol, 15);
      s += mid(318, 141, "heat " + fmt(d.pLossW, 2) + " W", regCol, 13) + mid(318, 162, "projected " + fmt(d.tJ, 0) + " C", d.tJ > 125 ? PAL.err : PAL.text, 13) + mid(318, 183, d.shutdown ? "SHUT DOWN" : fmt(d.effPct, 0) + "% efficient", d.shutdown ? PAL.err : PAL.muted);
      s += svgFlowPath("M 398 148 L 490 148", d.iA, phase, PAL.sig, false);
      [[80, "ESP32", d.iMcu, PAL.sig], [148, "LEDS / EXP", d.iExp, PAL.warn], [216, "SENSORS", d.iSen, PAL.ok]].forEach(function (ld) {
        s += svgFlowPath("M 490 148 L 490 " + ld[0] + " L 534 " + ld[0], d.railOk ? ld[2] / 1000 : 0, phase, ld[3], false);
        s += box(534, ld[0] - 24, 150, 48, ld[3]) + mid(609, ld[0] - 3, ld[1]) + mid(609, ld[0] + 15, d.railOk ? ld[2] + " mA" : "NO POWER", d.railOk ? PAL.muted : PAL.err);
      });
      s += svgProbe("vin", 195, 148, "VIN", selProbe, d.revPol ? "err" : "warn") + svgProbe("v33", 444, 148, "3V3", selProbe, !d.railOk || d.dipMv > 300 ? "err" : "sig");
      s += note(d.revPol ? "Battery leads are swapped" : (d.shutdown ? "Thermal shutdown: every load loses power" : "Wi-Fi burst dips the rail to " + fmt(3.3 - d.dipMv / 1000, 2) + " V"), !d.railOk || d.dipMv > 300 ? PAL.err : PAL.ok);
    } else if (t === "h_bridge") {
      s += title("H-BRIDGE MOTOR DRIVER");
      var q1 = d.dir === "fwd" || d.shoot, q2 = d.dir === "rev", q3 = d.dir === "rev" || d.dir === "brake" || d.shoot, q4 = d.dir === "fwd" || d.dir === "brake";
      s += svgWire(220, 62, 500, 62, PAL.warn, 3) + mid(360, 50, "VM " + fmt(d.vSup, 1) + " V", PAL.warn);
      s += svgWire(220, 262, 500, 262, PAL.ok, 3) + svgGnd(540, 262) + svgWire(500, 262, 540, 262, PAL.ok, 3);
      [[220, 110, "Q1", q1, true], [500, 110, "Q2", q2], [220, 214, "Q3", q3, true], [500, 214, "Q4", q4]].forEach(function (q) {
        var bad = d.shoot && q[4], qc = bad ? PAL.err : (q[3] ? PAL.ok : PAL.borderStrong);
        s += box(q[0] - 42, q[1] - 24, 84, 48, qc) + mid(q[0], q[1] - 2, q[2], q[3] ? PAL.text : PAL.muted) + mid(q[0], q[1] + 15, q[3] ? "ON" : "OFF", bad ? PAL.err : (q[3] ? PAL.ok : PAL.muted));
      });
      s += svgWire(500, 62, 500, 86, PAL.warn) + svgWire(500, 134, 500, 190, PAL.wire) + svgWire(500, 238, 500, 262, PAL.ok);
      if (d.shoot) s += svgFlowPath("M 220 62 L 220 86", d.iA, phase, PAL.err, true) + svgFlowPath("M 220 134 L 220 190", d.iA, phase, PAL.err, true) + svgFlowPath("M 220 238 L 220 262", d.iA, phase, PAL.err, true);
      else s += svgWire(220, 62, 220, 86, PAL.warn) + svgWire(220, 134, 220, 190, PAL.wire) + svgWire(220, 238, 220, 262, PAL.ok);
      s += svgFlowPath(d.dir === "fwd" ? "M 220 162 L 500 162" : "M 500 162 L 220 162", d.shoot ? 0 : d.iA, phase, PAL.sig, false);
      var rot = phase * d.rpm * (d.dir === "rev" ? -6 : 6) * 0.25; /* drawn at quarter speed */
      s += '<circle cx="360" cy="162" r="42" fill="' + PAL.panel + '" stroke="' + (d.shoot || d.stall ? PAL.err : PAL.sig) + '" stroke-width="2.5"/>';
      s += '<g transform="rotate(' + fmt(rot % 360, 1) + ' 360 162)">' + svgWire(330, 162, 390, 162, PAL.ok, 3.5) + svgWire(360, 132, 360, 192, PAL.warn, 3.5) + "</g>";
      s += mid(360, 226, d.stopS === null ? fmt(d.rpm, 0) + " RPM" : (d.shoot ? "" : "stops in " + fmt(d.stopS, 2) + " s"), PAL.text, 13);
      s += svgProbe("ma", 272, 162, "A", selProbe, d.shoot ? "err" : "sig") + svgProbe("mb", 448, 162, "B", selProbe, "sig");
      s += note(d.shoot ? "Q1 and Q3 short the battery: " + fmt(d.iA, 0) + " A through the bridge" : (d.stopS !== null ? (d.dir === "brake" ? "Both low-side FETs short the motor" : "All FETs off: friction only") : "If the wheel jams now, current rises to " + fmt(d.iStall, 2) + " A"), d.shoot || d.iStall > 3.6 ? PAL.err : PAL.muted);
    } else {
      s += title("PROTECTED LI-ION PACK, " + d.cells + "S 5 AH");
      for (i = 0; i < d.cells; i++) {
        var cx = 60 + i * 62, weak = d.imbal && i === d.cells - 1, cs = weak ? d.weakSoc : d.soc;
        var cc = d.trip ? PAL.err : (cs < 12 ? PAL.err : (cs < 20 || weak ? PAL.warn : PAL.ok));
        s += '<rect x="' + cx + '" y="90" width="54" height="124" rx="8" fill="' + PAL.card + '" stroke="' + cc + '" stroke-width="2"/>';
        s += '<rect x="' + (cx + 6) + '" y="' + fmt(96 + (1 - cs / 100) * 112, 1) + '" width="42" height="' + fmt(cs / 100 * 112, 1) + '" rx="4" fill="' + cc + '" opacity="0.5"/>';
        s += mid(cx + 27, 146, fmt(cs, 0) + "%") + mid(cx + 27, 234, fmt(weak ? d.vWeak : d.vCell, 2) + "V", weak ? PAL.err : PAL.muted);
      }
      var px = 60 + d.cells * 62;
      s += svgFlowPath(d.netA > 0 ? "M 545 155 L " + px + " 155" : "M " + px + " 155 L 545 155", d.charging || d.netA < 0 ? Math.abs(d.netA) : 0, phase, PAL.wire, false);
      s += box(545, 96, 140, 44, d.trip ? PAL.err : PAL.sig) + mid(615, 115, "ROBOT LOAD") + mid(615, 132, d.trip && !d.charging ? "NO POWER" : fmt(d.loadA, 1) + " A", d.trip ? PAL.err : PAL.muted);
      s += box(545, 170, 140, 44, d.charging ? PAL.ok : PAL.borderStrong) + mid(615, 189, "DOCK") + mid(615, 206, !d.docked ? "not docked" : (d.charging ? "2.5 A in" : "blocked"), d.charging ? PAL.ok : (d.docked ? PAL.err : PAL.muted));
      s += svgWire(545, 118, 545, 192, PAL.wire);
      s += svgProbe("pack", px + 12, 155, "", selProbe, d.trip ? "err" : "sig") + svgProbe("dock", 545, 155, "", selProbe, d.charging ? "ok" : "warn");
      s += svgTxt(545, 238, "pack " + fmt(d.tempC, 0) + " C", { size: 12, fill: d.tempC > 60 ? PAL.err : (d.tempC > 45 ? PAL.warn : PAL.ok), mono: true });
      s += note(d.trip ? "BMS cutoff: " + d.trip.toLowerCase() : d.action, d.trip || d.action === "SHUT DOWN NOW" ? PAL.err : (d.action === "RETURN TO DOCK" ? PAL.warn : PAL.ok));
    }
    return s + "</svg>";
  }

  /* ---------------- CORE 2: Digital Bus & Logic Analyzer ---------------- */

  function computeDigitalBus(state, config) {
    var sub = str(config && config.submode, "serial_bus");
    var meters = [];
    var probes = {};
    var lanes = [];
    var svg = "";
    var summary = "";
    var i;

    if (sub === "gpio_debounce") {
      var bounceMs = clamp(num(state.bounce_ms, 12), 0, 40);
      var debMs = clamp(num(state.debounce_ms, 20), 0, 80);
      var pullup = bool(state.pullup, true) && !isFault(state, "floating_pin");
      var useIsr = bool(state.use_isr, true) && !isFault(state, "blocking_delay");
      var missVol = isFault(state, "missing_volatile");
      // One sample per millisecond. The filter accepts a level only after it stays stable.
      lanes = ["RAW_PIN","DEBOUNCED","ISR_FLAG","MAIN_LOOP"].map(function (name,i) {
        return { name: name, color: [PAL.warn,PAL.ok,PAL.sig,PAL.logic][i], pts: [] };
      });
      var rawEdges = 0, cleanEdges = 0, last = 1, stable = 1, changed = 0;
      var press = num(state.press_btn,0);
      var lostEvents = !useIsr || missVol;
      for (i = 0; i < 128; i++) {
        var elapsed = i - 10;
        var raw = !pullup ? (Math.sin(i * 1.9 + press) > 0 ? 1 : 0)
          : elapsed < 0 ? 1 : elapsed >= bounceMs ? 0 : Math.floor(elapsed / (1 + press % 4)) % 2;
        if (raw !== last) {
          if (!raw) rawEdges++;
          last = raw;
          changed = i;
        }
        var falling = false;
        if (i - changed >= debMs && stable !== raw) {
          stable = raw;
          if (!stable) { cleanEdges++; falling = true; }
        }
        lanes[0].pts.push(raw);
        lanes[1].pts.push(stable);
        lanes[2].pts.push(!lostEvents && falling ? 1 : 0);
        lanes[3].pts.push(i % (useIsr ? 8 : 24) === 0 ? 1 : 0);
      }
      meters = [
        { k: "Raw falls", v: String(rawEdges), tone: rawEdges > 1 ? "warn" : "ok" },
        { k: "Clean count", v: String(cleanEdges), tone: cleanEdges === 1 && pullup ? "ok" : "err" },
        { k: "Pin state", v: pullup ? "PULL-UP" : "FLOATING", tone: pullup ? "ok" : "err" },
        { k: "Capture", v: missVol ? "FLAG RISK" : (useIsr ? "ISR" : "POLLING"), tone: lostEvents ? "warn" : "ok" },
        { k: "Press trial", v: String(press+1) }
      ];
      svg = svgOpen(720, 148, "GPIO Debounce diagram") + svgGrid(720, 148, 24) +
        svgTxt(22, 24, "GPIO INPUT -> DEBOUNCE -> ISR", { fill: PAL.sig, size: 11, weight: "700", mono: true }) +
        '<rect x="34" y="48" width="136" height="62" rx="10" fill="' + PAL.card + '" stroke="' + (pullup ? PAL.ok : PAL.err) + '" stroke-width="2"/>' +
        svgTxt(102, 74, "BUTTON + " + (pullup ? "PULL-UP" : "FLOAT!"), { anchor: "middle", size: 10, fill: pullup ? PAL.ok : PAL.err, weight: "700", mono: true }) +
        svgTxt(102, 92, "Bounce " + fmt(bounceMs, 0) + " ms", { anchor: "middle", size: 10, fill: PAL.muted, mono: true }) +
        svgWire(170, 79, 250, 79, PAL.wire, 2.2) +
        '<rect x="250" y="48" width="175" height="62" rx="10" fill="' + PAL.card + '" stroke="' + (cleanEdges === 1 ? PAL.ok : PAL.warn) + '" stroke-width="2"/>' +
        svgTxt(337, 74, "DEBOUNCE FILTER", { anchor: "middle", size: 10, fill: PAL.text, weight: "700", mono: true }) +
        svgTxt(337, 92, "Window " + fmt(debMs, 0) + " ms", { anchor: "middle", size: 10, fill: PAL.sig, mono: true }) +
        svgWire(425, 79, 505, 79, PAL.wire, 2.2) +
        '<rect x="505" y="48" width="180" height="62" rx="10" fill="' + PAL.card + '" stroke="' + (lostEvents ? PAL.err : PAL.logic) + '" stroke-width="2"/>' +
        svgTxt(595, 74, useIsr ? "EDGE ISR" : "POLLING DELAY", { anchor: "middle", size: 10, fill: lostEvents ? PAL.err : PAL.logic, weight: "700", mono: true }) +
        svgTxt(595, 92, missVol ? "volatile missing!" : ("Edges: " + rawEdges + " -> " + cleanEdges), { anchor: "middle", size: 10, fill: PAL.muted, mono: true }) +
        '</svg>';
      summary = "GPIO debounce=" + fmt(debMs, 0) + "ms vs bounce=" + fmt(bounceMs, 0) + "ms, cleanEdges=" + cleanEdges;
    } else if (sub === "adc_pwm") {
      var vRef = Math.max(1.0, num(state.v_ref, 3.3));
      var vInA = Math.max(0, num(state.v_in, 1.65));
      var bits = clamp(Math.round(num(state.adc_bits, 12)), 4, 16);
      var dutyA = clamp(num(state.duty_pct, 50), 0, 100);
      var pwmHz = Math.max(20, num(state.pwm_hz, 1000));
      if (isFault(state, "clipping_3v3")) vInA = Math.max(vInA, 3.45);
      var clipped = vInA > vRef;
      var vClamp = clamp(vInA, 0, vRef);
      var levels = Math.pow(2, bits) - 1;
      // An ideal unipolar ADC has 2^N equal-width bins but maximum code 2^N - 1.
      function adcCode(fraction) { return clamp(Math.floor(fraction * (levels + 1)), 0, levels); }
      var code = adcCode(vClamp / vRef);
      var stepMv = (vRef / (levels + 1)) * 1000;
      var pwmAvgV = (dutyA / 100) * 3.3;
      var periodUs = 1e6 / pwmHz;
      var flicker = pwmHz < 120 || isFault(state, "low_pwm_flicker");
      var alias = isFault(state, "no_antialias");
      meters = [
        { k: "ADC Code", v: code + " / " + levels, tone: clipped ? "err" : "sig" },
        { k: "Step Size", v: fmt(stepMv, 2) + " mV", tone: "ok" },
        { k: "PWM Avg V", v: fmt(pwmAvgV, 2) + " V", tone: "warn" },
        { k: "Period", v: fmt(periodUs, 0) + " us", tone: flicker ? "err" : "ok" }
      ];
      lanes = [
        { name: "ANALOG_IN", color: PAL.warn, pts: [] },
        { name: "ADC_QUANT", color: PAL.sig, pts: [] },
        { name: "PWM_OUT", color: PAL.ok, pts: [] },
        { name: "PWM_MEAN", color: PAL.logic, pts: [] }
      ];
      for (i = 0; i < 80; i++) {
        var an = clamp((vClamp / vRef) + (alias ? 0.14 * Math.sin(i * 1.4) : 0), 0, 1);
        lanes[0].pts.push(an);
        lanes[1].pts.push(adcCode(an) / levels);
        var freqCycles = 4; // normalized scope, four periods per trace
        lanes[2].pts.push(((i / 80) * freqCycles) % 1 < (dutyA / 100) ? 1 : 0);
        lanes[3].pts.push(dutyA / 100);
      }
      svg = svgOpen(720, 140, "ADC and PWM Pipeline") + svgGrid(720, 140, 24) +
        svgTxt(22, 24, "IDEAL ADC & 3.3 V PWM  |  FOUR PERIODS", { fill: PAL.sig, size: 11, weight: "700", mono: true }) +
        '<rect x="44" y="48" width="180" height="60" rx="10" fill="' + PAL.card + '" stroke="' + (clipped ? PAL.err : PAL.warn) + '" stroke-width="2"/>' +
        svgTxt(134, 72, "Vin " + fmt(vInA, 2) + "V / Vref " + fmt(vRef, 1) + "V", { anchor: "middle", size: 10, fill: clipped ? PAL.err : PAL.warn, weight: "700", mono: true }) +
        svgTxt(134, 92, clipped ? "CLIPPED AT RAIL!" : (alias ? "NO AA FILTER" : "ANTI-ALIASED"), { anchor: "middle", size: 10, fill: clipped || alias ? PAL.err : PAL.ok, mono: true }) +
        svgWire(224, 78, 286, 78, PAL.wire, 2.2) +
        '<rect x="286" y="48" width="150" height="60" rx="10" fill="' + PAL.card + '" stroke="' + PAL.sig + '" stroke-width="2"/>' +
        svgTxt(361, 72, bits + "-BIT ADC", { anchor: "middle", size: 11, fill: PAL.sig, weight: "700", mono: true }) +
        svgTxt(361, 92, "Code " + code, { anchor: "middle", size: 10, fill: PAL.text, mono: true }) +
        svgWire(436, 78, 496, 78, PAL.wire, 2.2) +
        '<rect x="496" y="48" width="180" height="60" rx="10" fill="' + PAL.card + '" stroke="' + (flicker ? PAL.err : PAL.ok) + '" stroke-width="2"/>' +
        svgTxt(586, 72, "PWM " + fmt(dutyA, 0) + "% @ " + Math.round(pwmHz) + "Hz", { anchor: "middle", size: 10, fill: flicker ? PAL.err : PAL.ok, weight: "700", mono: true }) +
        svgTxt(586, 92, flicker ? "FLICKER RISK" : ("Vavg " + fmt(pwmAvgV, 2) + " V"), { anchor: "middle", size: 10, fill: PAL.muted, mono: true }) +
        '</svg>';
      summary = "ADC " + bits + "b code=" + code + " (" + fmt(stepMv, 2) + "mV/step), PWM " + fmt(dutyA, 0) + "% @" + Math.round(pwmHz) + "Hz";
    } else if (sub === "serial_bus") {
      var proto = str(state.protocol, "i2c").toLowerCase();
      var baudK = Math.max(9.6, num(state.baud_khz, 400));
      var pullK = Math.max(0.5, num(state.pullup_kohm, 4.7));
      var cableM = Math.max(0.1, num(state.cable_m, 0.5));
      var capPf = Math.max(10, num(state.bus_cap_pf, 80));
      var noPull = isFault(state, "no_pullup");
      var badBaud = isFault(state, "bad_baud");
      var payload = (172 + num(state.tx_btn, 0)) & 255;
      var riseNs = pullK * (capPf + cableM * 45) * 0.8473;
      var budget = baudK <= 100 ? 1000 : baudK <= 400 ? 300 : 120;
      var busOk = !badBaud && (proto !== "i2c" || (!noPull && baudK <= 1000 && riseNs <= budget));
      meters = [
        { k: "Protocol", v: proto.toUpperCase() + " " + Math.round(baudK) + "k", tone: "sig" },
        { k: "Bit period", v: fmt(1e6 / baudK, 1) + " ns" },
        { k: "Timing", v: busOk ? "PASS" : "FAIL", tone: busOk ? "ok" : "err" },
        { k: "Test byte", v: "0x" + payload.toString(16).padStart(2, "0") }
      ];
      if (proto === "i2c") meters.push({ k: "Rise / limit", v: noPull ? "No pull-up" : baudK > 1000 ? "Outside model" : fmt(riseNs,0) + " / " + budget + " ns" });
      if (proto === "i2c") {
        lanes = [
          { name: "SCL", color: PAL.warn, pts: [] },
          { name: "SDA", color: PAL.sig, pts: [] },
          { name: "ACK", color: PAL.ok, pts: [] },
          { name: "ERR_FLAG", color: PAL.err, pts: [] }
        ];
        var sdaBits = series(8, j => (payload >> (7-j)) & 1).concat([busOk ? 0 : 1, 1]);
        for (i = 0; i < 80; i++) {
          var bIdx = Math.floor(i / 8);
          var subP = (i % 8) / 8;
          var tau = riseNs / .8473;
          var level = t => noPull ? 0 : 1 - Math.exp(-t * 1e6 / (baudK * tau));
          lanes[0].pts.push(subP >= .25 && subP < .75 ? level(subP - .25) : 0);
          lanes[1].pts.push(sdaBits[bIdx] ? level(subP) : 0);
          lanes[2].pts.push(bIdx === 8 && busOk ? 1 : 0);
          lanes[3].pts.push(busOk ? 0 : 1);
        }
      } else if (proto === "spi") {
        lanes = [
          { name: "CS_N", color: PAL.warn, pts: [] },
          { name: "SCLK", color: PAL.sig, pts: [] },
          { name: "MOSI", color: PAL.ok, pts: [] },
          { name: "MISO", color: PAL.logic, pts: [] }
        ];
        for (i = 0; i < 80; i++) {
          var act = i >= 8 && i < 72;
          lanes[0].pts.push(act ? 0 : 1);
          lanes[1].pts.push(act ? ((i % 8) >= 4 ? 1 : 0) : 0);
          lanes[2].pts.push(act ? ((payload >> (8 - Math.floor(i/8))) & 1) : 0);
          lanes[3].pts.push(act ? (Math.floor(i / 8) % 2) : 0);
        }
      } else if (proto === "uart") {
        lanes = [
          { name: "TX_LINE", color: PAL.sig, pts: [] },
          { name: "RX_SAMP", color: badBaud ? PAL.err : PAL.ok, pts: [] },
          { name: "BAUD_ERR", color: PAL.warn, pts: [] },
          { name: "FRAME_OK", color: PAL.logic, pts: [] }
        ];
        var ubits = [0].concat(series(8, j => (payload >> j) & 1), [1]);
        for (i = 0; i < 80; i++) {
          var uIdx = Math.floor(i / 8);
          var rIdx = clamp(Math.floor((i + (badBaud ? 4 : 0)) / 8), 0, 9);
          lanes[0].pts.push(ubits[uIdx]);
          lanes[1].pts.push(ubits[rIdx]);
          lanes[2].pts.push(badBaud ? (i % 6 < 3 ? 1 : 0) : 0);
          lanes[3].pts.push(busOk ? 1 : 0);
        }
      }
      svg = svgOpen(720, 138, "Serial bus topology") + svgGrid(720, 138, 24) +
        svgTxt(22, 24, proto.toUpperCase() + " BUS TOPOLOGY (" + fmt(cableM, 1) + " m)", { fill: PAL.sig, size: 11, weight: "700", mono: true }) +
        '<rect x="44" y="54" width="144" height="54" rx="8" fill="' + PAL.card + '" stroke="' + PAL.sig + '" stroke-width="2"/>' +
        svgTxt(116, 86, "MASTER MCU", { anchor: "middle", size: 11, fill: PAL.text, weight: "700", mono: true }) +
        svgWire(188, 72, 532, 72, proto === "i2c" && noPull ? PAL.err : PAL.sig, 2.2) +
        svgWire(188, 90, 532, 90, busOk ? PAL.warn : PAL.err, 2.2) +
        svgTxt(360, 62, proto === "i2c" ? noPull ? "No pull-up" : ("Pull-up " + fmt(pullK, 1) + "k | tr=" + fmt(riseNs, 0) + "ns") : (proto === "uart" ? "8N1, LSB first" : "Mode 0, MSB first"), { anchor: "middle", size: 10, fill: busOk ? PAL.ok : PAL.err, mono: true }) +
        '<rect x="532" y="54" width="144" height="54" rx="8" fill="' + PAL.card + '" stroke="' + (!busOk ? PAL.err : PAL.ok) + '" stroke-width="2"/>' +
        svgTxt(604, 86, !busOk ? "TIMING FAULT" : "NODE / SENSOR", { anchor: "middle", size: 11, fill: !busOk ? PAL.err : PAL.text, weight: "700", mono: true }) +
        '</svg>';
      summary = proto.toUpperCase() + " " + baudK + "k, byte " + payload + (busOk ? " clean" : " timing fault");
    } else {
      /* ota_ble_fsm */
      var rssi = num(state.rssi_dbm, -62);
      var signed = bool(state.signed_fw, true) && !isFault(state, "bad_signature");
      var timeout = num(state.timeout_ms, 3000);
      var selfOk = timeout >= 1500 && bool(state.self_test_pass, true) && !isFault(state, "boot_loop");
      var dropLink = isFault(state, "drop_link") || rssi < -88;
      var phase = num(state.action_btn, 0) % 5;
      var activeState = ["IDLE", "VERIFY", "FLASH_B", "BOOT_TEST", "COMMIT"][phase];
      var marginDb = rssi - (-90);
      if (phase >= 2 && !signed) activeState = "SAFE_STOP";
      else if (phase >= 2 && dropLink) activeState = "ROLLBACK";
      else if (phase === 4 && !selfOk) activeState = "ROLLBACK";
      meters = [
        { k: "FSM State", v: activeState, tone: activeState === "COMMIT" ? "ok" : (activeState === "ROLLBACK" || activeState === "SAFE_STOP" ? "err" : "sig") },
        { k: "Link Margin", v: fmt(marginDb, 0) + " dB", tone: marginDb < 6 ? "err" : (marginDb < 14 ? "warn" : "ok") },
        { k: "Signature", v: signed ? "VERIFIED" : "INVALID!", tone: signed ? "ok" : "err" },
        { k: "Time budget", v: timeout + " ms" },
        { k: "Self-Test", v: phase < 4 || !signed || dropLink ? "Pending" : selfOk ? "PASS" : "ROLLBACK", tone: phase < 4 || !signed || dropLink ? "sig" : selfOk ? "ok" : "err" }
      ];
      lanes = [
        { name: "WIFI_RSSI", color: dropLink ? PAL.err : PAL.sig, pts: [] },
        { name: "SLOT_B", color: PAL.warn, pts: [] },
        { name: "SIG_OK", color: signed ? PAL.ok : PAL.err, pts: [] },
        { name: "SAFE_BUS", color: activeState === "SAFE_STOP" ? PAL.err : PAL.logic, pts: [] }
      ];
      for (i = 0; i < 80; i++) {
        lanes[0].pts.push(clamp((marginDb / 40) + (dropLink ? -0.4 : 0.05 * Math.sin(i * 0.4)), 0, 1));
        lanes[1].pts.push(activeState === "FLASH_B" || activeState === "BOOT_TEST" || activeState === "COMMIT" ? 1 : 0);
        lanes[2].pts.push(signed ? 1 : 0);
        lanes[3].pts.push(activeState === "SAFE_STOP" ? 1 : 0);
      }
      var nodes = [
        { id: "IDLE", x: 64, y: 80 },
        { id: "VERIFY", x: 168, y: 80 },
        { id: "FLASH_B", x: 274, y: 80 },
        { id: "BOOT_TEST", x: 386, y: 80 },
        { id: "COMMIT", x: 506, y: 60 },
        { id: "ROLLBACK", x: 506, y: 120 },
        { id: "SAFE_STOP", x: 636, y: 90 }
      ];
      svg = svgOpen(720, 162, "OTA update state machine") + svgGrid(720, 162, 24) +
        svgTxt(22, 24, "A/B OTA & SAFE-STOP STATE MACHINE", { fill: PAL.sig, size: 11, weight: "700", mono: true }) +
        svgWire(104, 80, 128, 80, PAL.wire, 2) + svgWire(208, 80, 234, 80, PAL.wire, 2) +
        svgWire(314, 80, 342, 80, PAL.wire, 2) + svgWire(430, 74, 462, 60, PAL.ok, 2) +
        svgWire(430, 88, 462, 120, PAL.err, 2) + svgWire(550, 120, 590, 96, PAL.err, 1.8);
      nodes.forEach(function (n) {
        var on = n.id === activeState;
        var nc = on ? (n.id === "COMMIT" ? PAL.ok : (n.id === "ROLLBACK" || n.id === "SAFE_STOP" ? PAL.err : PAL.sig)) : PAL.borderStrong;
        svg += '<g class="sim-clickable" data-probe="' + esc(n.id) + '">' +
          '<rect x="' + (n.x - 42) + '" y="' + (n.y - 20) + '" width="84" height="40" rx="8" fill="' + (on ? "rgba(96,165,250,0.16)" : PAL.card) + '" stroke="' + nc + '" stroke-width="' + (on ? 2.6 : 1.5) + '"/>' +
          svgTxt(n.x, n.y + 4, n.id, { anchor: "middle", size: 10, fill: on ? PAL.text : PAL.muted, weight: "700", mono: true }) +
          '</g>';
        probes[n.id] = { label: "State " + n.id, v: on ? "ACTIVE" : "IDLE", i: fmt(marginDb, 0) + " dB", p: signed ? "SIGNED" : "BAD SIG", note: on ? "Current FSM transition target" : "Click Action button to advance OTA flow" };
      });
      svg += '</svg>';
      summary = "OTA FSM=" + activeState + ", RSSI=" + rssi + "dBm, sig=" + (signed ? "OK" : "BAD");
    }

    return { cleanEdges, code, clipped, busOk, riseNs, activeState, sub: sub, meters: meters, probes: probes, lanes: lanes, svg: svg, summary: summary };
  }

  function renderLogicCanvas(canvas, res) {
    var s = sizeCanvas(canvas, 640, 150);
    if (!s) return;
    var ctx = s.ctx;
    var w = s.w;
    var h = s.h;
    ctx.fillStyle = PAL.scopeBg;
    ctx.fillRect(0, 0, w, h);
    var lanes = res.lanes || [];
    if (!lanes.length) return;
    var leftPad = 82;
    var plotW = Math.max(80, w - leftPad - 10);
    var laneH = h / lanes.length;

    /* Vertical trigger line */
    ctx.strokeStyle = "rgba(251,191,36,0.35)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(leftPad + plotW * 0.2, 0);
    ctx.lineTo(leftPad + plotW * 0.2, h);
    ctx.stroke();
    ctx.setLineDash([]);

    lanes.forEach(function (lane, idx) {
      var top = idx * laneH + 5;
      var bh = Math.max(12, laneH - 12);
      ctx.strokeStyle = "#171722";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, (idx + 1) * laneH);
      ctx.lineTo(w, (idx + 1) * laneH);
      ctx.stroke();

      ctx.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = lane.color || PAL.sig;
      ctx.fillText(lane.name, 8, top + bh * 0.65);

      var pts = lane.pts || [];
      if (!pts.length) return;
      ctx.strokeStyle = lane.color || PAL.sig;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) {
        var x = leftPad + (i / Math.max(1, pts.length - 1)) * plotW;
        var v = clamp(pts[i], 0, 1);
        var y = top + (1 - v) * bh;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
  }

  /* ---------------- CORE 3: 2-Layer 60x45mm ESP32 PCB CAD ---------------- */

  function computePcb(state) {
    var traceW = clamp(num(state.trace_w_mm, 0.8), 0.15, 3.0);
    var decapOk = bool(state.decap_ok, true) && !isFault(state, "missing_decap");
    var clearMm = Math.max(0, num(state.enclosure_clear_mm, 2.5));
    var rev = str(state.rev, "A");
    var qcPass = bool(state.qc_pass, true);
    var rfViol = isFault(state, "rf_pour_violation");
    var splitGnd = isFault(state, "split_gnd_plane");
    if (isFault(state, "thin_power_trace")) traceW = Math.min(traceW, 0.15);
    var coldSolder = isFault(state, "cold_solder");
    var short3v3 = isFault(state, "short_3v3_gnd");
    var bodge = rev === "B" || isFault(state, "bodge_wire");

    /* IPC-2221 external layer approx (1 oz Cu = 1.378 mil, dT = 10C) */
    var areaMil2 = (traceW / 0.0254) * 1.378;
    var iCapA = 0.048 * Math.pow(10, 0.44) * Math.pow(Math.max(1, areaMil2), 0.725);
    var thinPwr = iCapA < 2;
    var dT = Math.pow(2.0 / (0.048 * Math.pow(Math.max(1, areaMil2), 0.725)), 1 / 0.44);
    var rippleMv = (short3v3 ? 420 : (decapOk ? 32 : 210)) + (splitGnd ? 85 : 0);
    var drcCount = (rfViol ? 1 : 0) + (splitGnd ? 1 : 0) + (!decapOk ? 1 : 0) + (thinPwr ? 1 : 0) + (coldSolder ? 1 : 0) + (short3v3 ? 1 : 0);
    var meters = [
      { k: "Trace I Cap", v: fmt(iCapA, 2) + " A", tone: thinPwr ? "err" : "ok" },
      { k: "dT @ 2A", v: fmt(dT, 1) + " C", tone: dT > 25 ? "err" : (dT > 12 ? "warn" : "ok") },
      { k: "Rail Ripple", v: fmt(rippleMv, 0) + " mV", tone: rippleMv > 120 ? "err" : "ok" },
      { k: "DRC Errors", v: drcCount + (drcCount === 0 ? " CLEAN" : " FAIL"), tone: drcCount === 0 ? "ok" : "err" }
    ];
    var selNet = str(state.selected_net, "");
    var probes = {
      TP1: { label: "TP1 (+12V)", v: "12.02 V", i: "1.45 A", p: "17.4 W", note: thinPwr ? "Thin trace drops voltage under peak current!" : "Screw terminal input rail" },
      TP2: { label: "TP2 (+5V)", v: "5.01 V", i: "0.85 A", p: "4.3 W", note: "Buck regulator output rail" },
      TP3: { label: "TP3 (+3V3)", v: short3v3 ? "0.24 V" : "3.29 V", i: short3v3 ? "1.90 A" : "0.24 A", p: fmt(short3v3 ? 0.456 : 0.7896, 2) + " W", note: short3v3 ? "SHORT TO GND detected!" : (!decapOk ? "Missing decoupling cap raises switching ripple" : "Clean ESP32 supply") },
      TP4: { label: "TP4 (GND)", v: splitGnd ? "0.18 V" : "0.00 V", i: "1.45 A", p: splitGnd ? "0.26 W" : "0.0 W", note: splitGnd ? "Split GND plane forces long EMI return loop!" : "Solid B.Cu reference plane" },
      TP5: { label: "TP5 (PWM_M1)", v: "3.30 Vpp", i: "0.01 A", p: "0.03 W", note: "Gate drive output to MOSFET driver" }
    };
    var scope = {
      title: "PCB +3V3 rail (example ripple)",
      ch1Lbl: "CH1 V_dc",
      ch2Lbl: "CH2 Ripple",
      ch1: [], ch2: [],
      min1: short3v3 ? 0 : 2.8, max1: 3.8,
      min2: -0.35, max2: 0.35
    };
    for (var i = 0; i < 80; i++) {
      var rp = (Math.sin(i * 0.65) * 0.6 + Math.cos(i * 1.7) * 0.4) * (rippleMv / 1000);
      scope.ch1.push((short3v3 ? 0.24 : 3.29) + rp);
      scope.ch2.push(rp);
    }
    var summary = "PCB Rev " + rev + " 60x45mm, w=" + fmt(traceW, 2) + "mm (" + fmt(iCapA, 2) + "A), DRC=" + drcCount + ", ripple=" + fmt(rippleMv, 0) + "mV";
    return {
      meters: meters, probes: probes, scope: scope, summary: summary,
      data: { traceW: traceW, decapOk: decapOk, clearMm: clearMm, rev: rev, qcPass: qcPass, rfViol: rfViol, splitGnd: splitGnd, thinPwr: thinPwr, coldSolder: coldSolder, short3v3: short3v3, bodge: bodge, drcCount: drcCount, selNet: selNet }
    };
  }

  function renderPcbSvg(state, res, selProbe) {
    var d = res.data;
    var showF = bool(state.layer_fcu, true);
    var showB = bool(state.layer_bcu, true);
    var showSilk = bool(state.layer_silk, true);
    var showMask = bool(state.layer_mask, true);
    var showVias = bool(state.layer_vias, true);
    var showRf = bool(state.layer_rf, true);
    var showRet = bool(state.layer_return, false);
    var selNet = d.selNet;

    function netOp(net) {
      if (!selNet) return "1";
      return selNet === net ? "1" : "0.22";
    }

    var s = svgOpen(720, 340, "60x45mm 2-Layer ESP32 Carrier PCB") + svgGrid(720, 340, 20);
    s += svgTxt(22, 22, "2-LAYER PCB 60x45mm | REV " + d.rev + " | IPC-2221 VIEWER", { fill: PAL.sig, size: 11, weight: "700", mono: true });

    /* Board outline */
    s += '<rect x="70" y="38" width="580" height="268" rx="14" fill="' + (showMask ? PAL.pcbMask : "#0e0e14") + '" stroke="' + (d.drcCount > 0 ? PAL.err : PAL.ok) + '" stroke-width="2.5"/>';

    /* B.Cu Ground Pour */
    if (showB) {
      s += '<rect x="82" y="50" width="556" height="244" rx="8" fill="' + PAL.pcbCopper + '" opacity="' + (selNet && selNet !== "GND" ? "0.22" : "0.45") + '"/>';
      if (d.splitGnd) {
        s += '<rect x="352" y="50" width="14" height="244" fill="' + PAL.bg + '" stroke="' + PAL.err + '" stroke-width="1.5" stroke-dasharray="5 3"/>';
        s += svgTxt(359, 175, "SPLIT GND", { anchor: "middle", size: 10, fill: PAL.err, weight: "700", mono: true });
      }
    }

    /* Mounting holes */
    [[90, 58], [630, 58], [90, 286], [630, 286]].forEach(function (pt) {
      s += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="9" fill="' + PAL.bg + '" stroke="' + PAL.pcbGold + '" stroke-width="2.5"/>';
    });

    /* RF Antenna Keep-out Zone */
    if (showRf) {
      s += '<rect x="524" y="96" width="102" height="92" rx="6" fill="' + (d.rfViol ? "rgba(248,113,113,0.22)" : "rgba(9,9,13,0.92)") + '" stroke="' + (d.rfViol ? PAL.err : PAL.warn) + '" stroke-width="1.8" stroke-dasharray="5 4"/>';
      s += svgTxt(575, 144, d.rfViol ? "RF POUR VIOL!" : "RF KEEP-OUT", { anchor: "middle", size: 10, fill: d.rfViol ? PAL.err : PAL.warn, weight: "700", mono: true });
    }

    /* F.Cu traces (clickable data-net) */
    if (showF) {
      var pw = clamp(d.traceW * 4.5, 2.2, 9);
      var nets = [
        { net: "+12V", d: "M 122 92 L 222 92 L 222 140 L 296 140", w: pw },
        { net: "+5V", d: "M 296 158 L 360 158 L 360 112 L 420 112", w: Math.max(2.5, pw * 0.85) },
        { net: "+3V3", d: "M 296 176 L 392 176 L 392 142 L 444 142", w: 3.0 },
        { net: "GND", d: "M 122 118 L 190 118 L 190 250 L 580 250", w: 3.4 },
        { net: "I2C_SDA", d: "M 444 166 L 368 166 L 368 264 L 288 264", w: 2.2 },
        { net: "I2C_SCL", d: "M 444 176 L 378 176 L 378 274 L 320 274", w: 2.2 },
        { net: "UART_TX", d: "M 444 106 L 350 106 L 350 66 L 145 66", w: 2.0 },
        { net: "UART_RX", d: "M 444 116 L 340 116 L 340 74 L 145 74", w: 2.0 },
        { net: "PWM_M1", d: "M 444 196 L 444 236 L 548 236", w: 2.6 },
        { net: "CAN", d: "M 444 206 L 424 206 L 424 276 L 520 276", w: 2.4 }
      ];
      nets.forEach(function (n) {
        var nc = NET_COLORS[n.net] || PAL.pcbTrace;
        s += '<g class="sim-clickable" data-net="' + esc(n.net) + '" opacity="' + netOp(n.net) + '">' +
          '<path d="' + n.d + '" fill="none" stroke="' + nc + '" stroke-width="' + fmt(n.w, 1) + '" stroke-linejoin="round" stroke-linecap="round"/>' +
          '</g>';
      });
    }

    /* Dashed purple return-current mirror line */
    if (showRet) {
      s += '<path d="M 444 196 L ' + (d.splitGnd ? '352 196 L 352 288 L 368 288 L 368 236 L 548 236' : '444 236 L 548 236') + '" fill="none" stroke="' + PAL.logic + '" stroke-width="2.4" stroke-dasharray="6 4"/>';
      s += svgTxt(478, 222, "RET I", { anchor: "middle", size: 10, fill: PAL.logic, weight: "700", mono: true });
    }

    /* Components */
    var comps = [
      { x: 444, y: 92, w: 92, h: 118, title: "ESP32", sub: "WROOM", c: PAL.sig },
      { x: 222, y: 128, w: 74, h: 66, title: "BUCK", sub: "5V/3V3", c: PAL.warn },
      { x: 86, y: 78, w: 54, h: 58, title: "PWR", sub: "+12V", c: PAL.err },
      { x: 86, y: 184, w: 54, h: 60, title: "USB-C", sub: "PROG", c: PAL.logic },
      { x: 548, y: 210, w: 68, h: 52, title: "MOSFET", sub: "M1 DRV", c: PAL.ok },
      { x: 256, y: 244, w: 92, h: 42, title: "I2C HDR", sub: "SDA/SCL", c: PAL.sig },
      { x: 448, y: 256, w: 86, h: 36, title: "CAN/485", sub: "J3", c: "#38bdf8" }
    ];
    comps.forEach(function (cp) {
      s += '<rect x="' + cp.x + '" y="' + cp.y + '" width="' + cp.w + '" height="' + cp.h + '" rx="6" fill="#14141c" stroke="' + cp.c + '" stroke-width="1.8"/>';
      if (showSilk) {
        s += svgTxt(cp.x + cp.w / 2, cp.y + cp.h / 2 - 2, cp.title, { anchor: "middle", size: 10, fill: PAL.text, weight: "700", mono: true });
        s += svgTxt(cp.x + cp.w / 2, cp.y + cp.h / 2 + 12, cp.sub, { anchor: "middle", size: 10, fill: PAL.muted, mono: true });
      }
    });

    /* Decoupling Cap */
    s += '<rect x="412" y="128" width="20" height="22" rx="3" fill="' + (d.decapOk ? PAL.pcbGold : PAL.bg) + '" stroke="' + (d.decapOk ? PAL.ok : PAL.err) + '" stroke-width="1.6"/>';
    if (!d.decapOk) s += svgTxt(412, 122, "NO CAP!", { anchor: "middle", size: 10, fill: PAL.err, weight: "700", mono: true });

    /* Thermal vias grid */
    if (showVias) {
      for (var vx = 0; vx < 4; vx++) {
        for (var vy = 0; vy < 3; vy++) {
          s += '<circle cx="' + (242 + vx * 12) + '" cy="' + (206 + vy * 10) + '" r="2.8" fill="' + PAL.bg + '" stroke="' + PAL.pcbGold + '" stroke-width="1.4"/>';
        }
      }
    }

    /* Yellow bodge wire for Rev B or fault */
    if (d.bodge) {
      s += '<path d="M 140 202 Q 290 296 448 272" fill="none" stroke="' + PAL.warn + '" stroke-width="2.6" stroke-dasharray="7 3"/>';
      s += svgTxt(290, 294, "REV B BODGE", { anchor: "middle", size: 10, fill: PAL.warn, weight: "700", mono: true });
    }

    /* Virtual Test Points */
    var tps = [
      { id: "TP1", x: 175, y: 118, net: "+12V" },
      { id: "TP2", x: 356, y: 112, net: "+5V" },
      { id: "TP3", x: 392, y: 162, net: "+3V3" },
      { id: "TP4", x: 190, y: 248, net: "GND" },
      { id: "TP5", x: 520, y: 248, net: "PWM_M1" }
    ];
    tps.forEach(function (tp) {
      s += svgProbe(tp.id, tp.x, tp.y, tp.id, selProbe, d.short3v3 && tp.id === "TP3" ? "err" : "ok");
    });

    if (d.coldSolder) s += svgTxt(582, 200, "COLD SOLDER!", { anchor: "middle", size: 10, fill: PAL.err, weight: "700", mono: true });
    if (d.short3v3) s += svgTxt(392, 198, "3V3-GND SHORT!", { anchor: "middle", size: 10, fill: PAL.err, weight: "700", mono: true });
    if (d.thinPwr) s += svgTxt(254, 74, "THIN +12V TRACE", { anchor: "middle", size: 10, fill: PAL.err, weight: "700", mono: true });

    s += svgTxt(360, 326, "Click any trace net or TP1-TP5 to inspect | 1 oz Cu, clearance " + fmt(d.clearMm, 1) + " mm", { anchor: "middle", size: 10, fill: PAL.muted, mono: true });
    s += '</svg>';
    return s;
  }

  /* ---------------- Lab-mode drawing kit (passed to preset.view) ---------------- */

  function kAttrs(o) {
    var s = "";
    Object.keys(o || {}).forEach(function (k) { if (o[k] !== undefined && o[k] !== null) s += " " + k + '="' + esc(o[k]) + '"'; });
    return s;
  }

  var KIT = {
    pal: PAL, clamp: clamp, num: num, fmt: fmt, esc: esc, rand: seededRand, tone: toneColor,
    /* Every lab diagram is 720 units wide; choose the height. */
    svg: function (h, label, inner) { return svgOpen(720, h, label) + svgGrid(720, h) + inner + "</svg>"; },
    txt: function (x, y, t, o) {
      o = o || {};
      return svgTxt(x, y, t, { size: Math.max(12, num(o.size, 13)), fill: o.fill, anchor: o.anchor, weight: o.weight, mono: o.mono });
    },
    line: svgWire,
    rect: function (x, y, w, h, o) { return "<rect" + kAttrs(Object.assign({ x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), rx: 5, fill: PAL.card, stroke: PAL.border }, o)) + "/>"; },
    circle: function (x, y, r, o) { return "<circle" + kAttrs(Object.assign({ cx: x, cy: y, r: r, fill: PAL.sig }, o)) + "/>"; },
    path: function (d, o) { return "<path" + kAttrs(Object.assign({ d: d, fill: "none", stroke: PAL.wire, "stroke-width": 2 }, o)) + "/>"; },
    arrow: function (x1, y1, x2, y2, color, width) {
      var a = Math.atan2(y2 - y1, x2 - x1), c = color || PAL.wire, n = 9;
      return svgWire(x1, y1, x2, y2, c, width || 2) + '<polygon fill="' + c + '" points="' + fmt(x2, 1) + "," + fmt(y2, 1) + " " +
        fmt(x2 - n * Math.cos(a - 0.45), 1) + "," + fmt(y2 - n * Math.sin(a - 0.45), 1) + " " +
        fmt(x2 - n * Math.cos(a + 0.45), 1) + "," + fmt(y2 - n * Math.sin(a + 0.45), 1) + '"/>';
    },
    /* Clickable group: preset.onAction(state, "id", "arg") for act "id:arg". */
    act: function (act, label, inner) { return '<g class="sim-clickable" tabindex="0" role="button" aria-label="' + esc(label) + '" data-act="' + esc(act) + '">' + inner + "</g>"; },
    btn: function (act, x, y, w, label, on) {
      return KIT.act(act, label, KIT.rect(x, y, w, 28, { fill: on ? "#1c3350" : PAL.card, stroke: on ? PAL.sig : PAL.borderStrong }) + KIT.txt(x + w / 2, y + 19, label, { anchor: "middle", weight: "600" }));
    },
    /* Draggable handle: preset.onDrag(state, id, x, y) in diagram units; arrow keys work too. */
    handle: function (id, x, y, label, color, r) {
      return '<g class="sim-drag" tabindex="0" role="slider" aria-label="' + esc(label) + '" aria-valuetext="' + fmt(x, 0) + ", " + fmt(y, 0) + '" data-drag="' + esc(id) + '" data-x="' + fmt(x, 2) + '" data-y="' + fmt(y, 2) + '">' +
        KIT.circle(x, y, (r || 9) + 9, { fill: "transparent" }) + KIT.circle(x, y, r || 9, { fill: color || PAL.sig, stroke: "#fff", "stroke-width": 2 }) + "</g>";
    },
    /* Line chart. o: {x,y,w,h,xmin,xmax,ymin,ymax,xlabel,ylabel,title,series:[{pts:[[x,y]],color,label,dash}],marks:[{x|y,color,label}]}.
       Returns {svg, px(x), py(y)} so callers can place handles on the axes. */
    chart: function (o) {
      var L = o.x + 44, T = o.y + 22, W = o.w - 56, H = o.h - 56;
      var px = function (v) { return L + clamp((v - o.xmin) / ((o.xmax - o.xmin) || 1), 0, 1) * W; };
      var py = function (v) { return T + H - clamp((v - o.ymin) / ((o.ymax - o.ymin) || 1), 0, 1) * H; };
      var tick = function (v) { var a = Math.abs(v); return a >= 1e6 ? fmt(v / 1e6, 1) + "M" : a >= 1e4 ? fmt(v / 1e3, 0) + "k" : String(Number(v.toPrecision(3))); };
      var s = KIT.rect(L, T, W, H, { rx: 2, fill: PAL.scopeBg });
      for (var i = 0; i <= 4; i++) {
        var gx = o.xmin + (o.xmax - o.xmin) * i / 4, gy = o.ymin + (o.ymax - o.ymin) * i / 4;
        s += svgWire(px(gx), T, px(gx), T + H, "#1b1b24", 1) + svgWire(L, py(gy), L + W, py(gy), "#1b1b24", 1);
        s += KIT.txt(px(gx), T + H + 15, tick(gx), { size: 12, anchor: "middle", fill: PAL.muted }) + KIT.txt(L - 6, py(gy) + 4, tick(gy), { size: 12, anchor: "end", fill: PAL.muted });
      }
      s += KIT.txt(L, o.y + 13, o.title || o.ylabel || "", { size: 12, fill: PAL.text, weight: "600" }) + KIT.txt(L + W, T + H + 30, o.xlabel || "", { size: 12, anchor: "end", fill: PAL.muted });
      var lx = L + W;
      (o.series || []).slice().reverse().forEach(function (q) {
        s += KIT.path(q.pts.map(function (p, i) { return (i ? "L" : "M") + fmt(px(p[0]), 1) + " " + fmt(py(p[1]), 1); }).join(" "), { stroke: q.color || PAL.sig, "stroke-dasharray": q.dash });
        if (q.label) { s += KIT.txt(lx, o.y + 13, q.label, { size: 12, anchor: "end", fill: q.color || PAL.sig }); lx -= q.label.length * 7 + 14; }
      });
      (o.marks || []).forEach(function (m) {
        var v = m.x !== undefined;
        s += v ? svgWire(px(m.x), T, px(m.x), T + H, m.color || PAL.warn, 1.5, "4 4") : svgWire(L, py(m.y), L + W, py(m.y), m.color || PAL.warn, 1.5, "4 4");
        if (m.label) s += v ? KIT.txt(px(m.x) + 4, T + 13, m.label, { size: 12, fill: m.color || PAL.warn }) : KIT.txt(L + 5, py(m.y) - 4, m.label, { size: 12, fill: m.color || PAL.warn });
      });
      return { svg: s, px: px, py: py };
    }
  };

  /* ---------------- Mounting & Lifecycle ---------------- */

  function getPreset(slug) {
    if (!slug) return null;
    var p = ROOT.NCA_SIMS[slug];
    return p && typeof p === "object" ? p : null;
  }

  function destroyInst(inst) {
    inst.alive = false;
    if (inst.rafId) { caf(inst.rafId); inst.rafId = 0; }
    inst.cleanups.forEach(function (fn) { try { fn(); } catch (_e) {} });
    _live = _live.filter(function (x) { return x !== inst; });
  }

  function destroyActive() {
    _live.slice().forEach(destroyInst);
  }

  function missionsOf(preset) {
    return preset.missions || (preset.challenge ? [preset.challenge] : []);
  }

  function checkMission(preset, idx, state, out) {
    var m = missionsOf(preset)[idx];
    if (!m) return { passed: false, hint: "", label: "" };
    var r = m.check(state, out) || {};
    return { label: str(m.label, ""), passed: Boolean(r.passed), hint: str(r.hint, "") };
  }

  function freshState(preset) {
    var st = clone(preset.initialState || {});
    st.faults = st.faults || {};
    (preset.faults || []).forEach(function (f) { st.faults[f.id] = Boolean(f.active || st.faults[f.id]); });
    if (st.selected_net === undefined) st.selected_net = "";
    if (st.selected_probe === undefined) st.selected_probe = "";
    return st;
  }

  /* DOM-free evaluation used by scripts/check_sims.mjs and lab-mode rendering. */
  function evaluate(preset, state, phase) {
    var cfg = preset.config || {};
    if (preset.mode === "lab") return preset.view(state, KIT, phase || 0);
    if (preset.mode === "circuit") {
      var cr = computeCircuit(state, cfg);
      cr.svg = renderCircuitSvg(cr, phase || 0, state.selected_probe);
      return cr;
    }
    if (preset.mode === "digital_bus") return computeDigitalBus(state, cfg);
    if (preset.mode === "pcb") {
      var pr = computePcb(state);
      pr.svg = renderPcbSvg(state, pr, state.selected_probe);
      return pr;
    }
    return null;
  }

  function buildLiveState(inst) {
    if (!inst) return null;
    var ch = checkMission(inst.preset, inst.mission, inst.state, inst.lastOut);
    return {
      slug: inst.preset.slug,
      mode: inst.preset.mode,
      title: inst.preset.title,
      state: clone(inst.state),
      faults: clone(inst.state.faults || {}),
      challenge: ch,
      selectedNet: str(inst.state.selected_net, ""),
      selectedProbe: str(inst.state.selected_probe, ""),
      summary: str(inst.lastSummary, "")
    };
  }

  function getLiveState() {
    return buildLiveState(_live[_live.length - 1]);
  }

  function mount(container, slug, opts) {
    var preset = getPreset(slug);
    if (!container || !preset || !hasDoc()) return null;
    _live.filter(function (x) { return x.container === container || !x.container.isConnected; }).forEach(destroyInst);

    var inst = {
      alive: true,
      container: container,
      preset: preset,
      opts: opts || {},
      state: freshState(preset),
      mission: 0,
      wins: (opts && opts.wins || []).slice(),
      lastOut: null,
      playing: true,
      fullscreen: false,
      phase: 0,
      lastT: nowMs(),
      lastNotify: 0,
      rafId: 0,
      cleanups: [],
      lastSummary: "",
      probes: {},
      sliderEls: {},
      ctrlValEls: {},
      selectEls: {},
      textEls: {},
      toggleEls: {},
      faultBtns: {}
    };
    _live.push(inst);

    clearEl(container);
    var isLab = preset.mode === "lab";
    var shell = makeEl("div", "sim-shell" + (isLab ? " is-lab" : ""));
    var toolbar = makeEl("div", "sim-toolbar");
    var titleWrap = makeEl("div", "sim-title-wrap");
    titleWrap.appendChild(makeEl("div", "sim-badge", preset.badge || preset.mode.replace("_", " ")));
    titleWrap.appendChild(makeEl("div", "sim-title", preset.title || slug));
    if (preset.subtitle) titleWrap.appendChild(makeEl("div", "sim-subtitle", preset.subtitle));

    var actions = makeEl("div", "sim-toolbar-actions");
    var playBtn = makeEl("button", "sim-btn is-active", "Pause");
    playBtn.type = "button";
    var resetBtn = makeEl("button", "sim-btn", "Reset");
    resetBtn.type = "button";
    var fsBtn = makeEl("button", "sim-btn", "Full Screen");
    fsBtn.type = "button";
    actions.appendChild(playBtn);
    actions.appendChild(resetBtn);
    actions.appendChild(fsBtn);
    toolbar.appendChild(titleWrap);
    toolbar.appendChild(actions);

    var body = makeEl("div", "sim-body");
    var stageCol = makeEl("div", "sim-stage-col");
    var stage = makeEl("div", "sim-stage");
    var scopeWrap = makeEl("div", "sim-scope-wrap");
    var scopeLabel = makeEl("div", "sim-scope-label");
    var scopeCanvas = document.createElement("canvas");
    scopeCanvas.height = 96;
    scopeWrap.appendChild(scopeLabel);
    scopeWrap.appendChild(scopeCanvas);
    stageCol.appendChild(stage);
    stageCol.appendChild(scopeWrap);

    var side = makeEl("div", "sim-side");
    side.appendChild(makeEl("div", "sim-section-lbl", "Live Telemetry"));
    var metersEl = makeEl("div", "sim-meters");
    side.appendChild(metersEl);

    var probeNote = makeEl("div", "sim-probe-note", "Click a probe, net, or stage node to inspect.");
    if (!isLab) side.appendChild(probeNote);

    side.appendChild(makeEl("div", "sim-section-lbl", "Controls"));
    var ctrlsEl = makeEl("div", "sim-controls");
    side.appendChild(ctrlsEl);

    var faultsWrap = null;
    if (Array.isArray(preset.faults) && preset.faults.length) {
      side.appendChild(makeEl("div", "sim-section-lbl", "Fault Injection"));
      faultsWrap = makeEl("div", "sim-faults");
      side.appendChild(faultsWrap);
    }

    body.appendChild(stageCol);
    body.appendChild(side);

    var chBar = makeEl("div", "sim-challenge");
    var chPill = makeEl("span", "sim-ch-pill", "GOAL");
    var chTextWrap = makeEl("div", "sim-ch-text");
    var chLbl = makeEl("div", "", "");
    var chHint = makeEl("div", "sim-ch-hint", "");
    chTextWrap.appendChild(chLbl);
    chTextWrap.appendChild(chHint);
    chBar.appendChild(chPill);
    chBar.appendChild(chTextWrap);
    chBar.setAttribute("aria-live", "polite");
    var missions = missionsOf(preset);
    var chChips = makeEl("div", "sim-missions");
    if (missions.length > 1) {
      missions.forEach(function (m, i) {
        var chip = makeEl("button", "sim-btn", "");
        chip.type = "button";
        chip.addEventListener("click", function () { inst.mission = i; updateChallenge(); notify(true); });
        chChips.appendChild(chip);
      });
      chBar.appendChild(chChips);
    }

    shell.appendChild(toolbar);
    shell.appendChild(body);
    shell.appendChild(chBar);
    container.appendChild(shell);

    function notify(force) {
      if (typeof inst.opts.onStateChange !== "function") return;
      var t = nowMs();
      if (!force && (t - inst.lastNotify) < 120) return;
      inst.lastNotify = t;
      try { inst.opts.onStateChange(buildLiveState(inst)); } catch (_e) {}
    }

    function renderMeters(list) {
      clearEl(metersEl);
      (list || []).forEach(function (m) {
        var box = makeEl("div", "sim-meter" + (m.tone ? " is-" + m.tone : ""));
        box.appendChild(makeEl("div", "sim-meter-k", m.k));
        box.appendChild(makeEl("div", "sim-meter-v", m.v));
        metersEl.appendChild(box);
      });
    }

    function updateProbeNote() {
      var sp = inst.state.selected_probe;
      var sn = inst.state.selected_net;
      if (sp && inst.probes[sp]) {
        var p = inst.probes[sp];
        probeNote.textContent = [p.label, p.v, p.i, p.note].filter(Boolean).join(" | ");
      } else if (sn) {
        probeNote.textContent = "Net " + sn + " highlighted (click trace again to clear).";
      } else {
        probeNote.textContent = "Click a probe, net, or stage node to inspect.";
      }
    }

    function updateChallenge() {
      var ch = checkMission(preset, inst.mission, inst.state, inst.lastOut);
      if (ch.passed && inst.wins.indexOf(inst.mission) < 0) {
        inst.wins.push(inst.mission);
        if (typeof inst.opts.onWin === "function") inst.opts.onWin(slug, inst.wins.slice());
      }
      chBar.classList.toggle("is-pass", ch.passed);
      chPill.textContent = ch.passed ? "PASS" : (missions.length > 1 ? "MISSION " + (inst.mission + 1) : "GOAL");
      if (chLbl.textContent !== ch.label) chLbl.textContent = ch.label;
      if (chHint.textContent !== ch.hint) chHint.textContent = ch.hint;
      for (var i = 0; i < chChips.children.length; i++) {
        var won = inst.wins.indexOf(i) >= 0;
        chChips.children[i].textContent = (won ? "\u2713 " : "") + "Mission " + (i + 1);
        chChips.children[i].className = "sim-btn" + (won ? " is-ok" : (i === inst.mission ? " is-active" : ""));
        chChips.children[i].setAttribute("aria-pressed", i === inst.mission ? "true" : "false");
      }
    }

    /* Push state changed by the diagram (drag, click, step) back into the control widgets. */
    function syncControls() {
      (preset.controls || []).forEach(function (c) {
        var v = inst.state[c.id];
        var el = inst.sliderEls[c.id] || inst.selectEls[c.id] || inst.textEls[c.id];
        if (el && el !== document.activeElement && el.value !== String(v)) el.value = String(v);
        if (inst.ctrlValEls[c.id]) inst.ctrlValEls[c.id].textContent = sliderText(c, v);
        var tb = inst.toggleEls[c.id];
        if (tb) {
          tb.classList.toggle("is-active", Boolean(v));
          tb.setAttribute("aria-pressed", v ? "true" : "false");
          tb.textContent = (c.label || c.id) + ": " + (v ? "ON" : "OFF");
        }
      });
    }

    function sliderText(c, v) {
      return (typeof c.format === "function" ? c.format(v) : String(v)) + (c.unit ? " " + c.unit : "");
    }

    function afterChange() {
      renderFrame(false);
      if (isLab) syncControls();
      notify(true);
    }

    function svgPoint(ev) {
      var svg = stage.querySelector("svg");
      var r = svg.getBoundingClientRect();
      var vb = svg.viewBox.baseVal;
      return { x: (ev.clientX - r.left) * vb.width / r.width, y: (ev.clientY - r.top) * vb.height / r.height };
    }

    function fireAct(el) {
      var parts = el.getAttribute("data-act").split(":");
      if (typeof preset.onAction === "function") preset.onAction(inst.state, parts[0], parts.slice(1).join(":"));
      afterChange();
    }

    /* Delegated on the stage because every animated frame replaces the SVG nodes. */
    function bindStage() {
      var dragId = null;
      stage.addEventListener("pointerdown", function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var el = t.closest("[data-drag]");
        if (el) {
          dragId = el.getAttribute("data-drag");
          stage.setPointerCapture(ev.pointerId);
          ev.preventDefault();
          return;
        }
        el = t.closest("[data-act]");
        if (el) { ev.preventDefault(); fireAct(el); return; }
        el = t.closest("[data-probe]");
        if (el) {
          var id = el.getAttribute("data-probe");
          inst.state.selected_probe = (inst.state.selected_probe === id) ? "" : id;
          afterChange();
          return;
        }
        el = t.closest("[data-net]");
        if (el) {
          var net = el.getAttribute("data-net");
          inst.state.selected_net = (inst.state.selected_net === net) ? "" : net;
          if (inst.selectEls.selected_net) inst.selectEls.selected_net.value = inst.state.selected_net || "ALL";
          afterChange();
        }
      });
      stage.addEventListener("pointermove", function (ev) {
        if (dragId === null) return;
        var p = svgPoint(ev);
        preset.onDrag(inst.state, dragId, p.x, p.y);
        afterChange();
      });
      ["pointerup", "pointercancel"].forEach(function (n) {
        stage.addEventListener(n, function () { dragId = null; });
      });
      stage.addEventListener("keydown", function (ev) {
        var el = ev.target && ev.target.closest ? ev.target.closest("[data-drag],[data-act]") : null;
        if (!el) return;
        if (el.hasAttribute("data-act") && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); fireAct(el); return; }
        var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
        if (!d || !el.hasAttribute("data-drag")) return;
        ev.preventDefault();
        var step = ev.shiftKey ? 20 : 6;
        if (preset.axisStep) {
          step = preset.axisStep * (ev.shiftKey ? 5 : 1);
          d = [d[0] || -d[1], 0];
        }
        preset.onDrag(inst.state, el.getAttribute("data-drag"), Number(el.getAttribute("data-x")) + d[0] * step, Number(el.getAttribute("data-y")) + d[1] * step);
        afterChange();
      });
    }

    function setStageSvg(svg) {
      var f = document.activeElement;
      var sel = null;
      if (f && stage.contains(f)) {
        ["data-drag", "data-act"].forEach(function (a) {
          if (f.hasAttribute(a)) sel = "[" + a + '="' + f.getAttribute(a) + '"]';
        });
      }
      stage.innerHTML = svg;
      if (sel) { var again = stage.querySelector(sel); if (again) again.focus({ preventScroll: true }); }
    }

    function renderFrame(animTick) {
      var mode = preset.mode;
      var cfg = preset.config || {};
      inst.lastOut = null;
      if (mode === "lab") {
        scopeWrap.style.display = "none";
        var lab = preset.view(inst.state, KIT, inst.phase);
        inst.lastOut = lab;
        inst.lastSummary = str(lab.summary, "");
        setStageSvg(lab.svg);
        renderMeters(lab.meters);
      } else if (mode === "circuit") {
        var cr = computeCircuit(inst.state, cfg);
        inst.lastOut = cr;
        inst.probes = cr.probes;
        inst.lastSummary = cr.summary;
        setStageSvg(renderCircuitSvg(cr, inst.phase, inst.state.selected_probe));
        scopeWrap.style.display = "block";
        scopeLabel.textContent = cr.scope.title + " | " + cr.scope.ch1Lbl + " / " + cr.scope.ch2Lbl;
        var sc = sizeCanvas(scopeCanvas, 640, 96);
        if (sc) {
          drawScopeGrid(sc.ctx, sc.w, sc.h, cr.scope.title, cr.scope.ch1Lbl, cr.scope.ch2Lbl);
          plotWave(sc.ctx, cr.scope.ch1, PAL.sig, sc.w, sc.h, cr.scope.min1, cr.scope.max1, 2);
          plotWave(sc.ctx, cr.scope.ch2, PAL.ok, sc.w, sc.h, cr.scope.min2, cr.scope.max2, 1.8);
        }
        renderMeters(cr.meters);
      } else if (mode === "digital_bus") {
        var dr = computeDigitalBus(inst.state, cfg);
        inst.lastOut = dr;
        inst.probes = dr.probes;
        inst.lastSummary = dr.summary;
        setStageSvg(dr.svg);
        scopeWrap.style.display = "block";
        scopeLabel.textContent = "LOGIC ANALYZER (4 CH)";
        scopeCanvas.height = 150;
        scopeCanvas.style.height = "150px";
        renderLogicCanvas(scopeCanvas, dr);
        renderMeters(dr.meters);
      } else if (mode === "pcb") {
        var pr = computePcb(inst.state);
        inst.lastOut = pr;
        inst.probes = pr.probes;
        inst.lastSummary = pr.summary;
        setStageSvg(renderPcbSvg(inst.state, pr, inst.state.selected_probe));
        scopeWrap.style.display = "block";
        scopeLabel.textContent = pr.scope.title + " | " + pr.scope.ch1Lbl + " / " + pr.scope.ch2Lbl;
        var ps = sizeCanvas(scopeCanvas, 640, 96);
        if (ps) {
          drawScopeGrid(ps.ctx, ps.w, ps.h, pr.scope.title, pr.scope.ch1Lbl, pr.scope.ch2Lbl);
          plotWave(ps.ctx, pr.scope.ch1, PAL.sig, ps.w, ps.h, pr.scope.min1, pr.scope.max1, 2);
          plotWave(ps.ctx, pr.scope.ch2, PAL.warn, ps.w, ps.h, pr.scope.min2, pr.scope.max2, 1.7);
        }
        renderMeters(pr.meters);
      }
      updateProbeNote();
      updateChallenge();
    }

    /* Build Controls */
    function rebuildControls() {
      clearEl(ctrlsEl);
      inst.sliderEls = {};
      inst.ctrlValEls = {};
      inst.selectEls = {};
      inst.textEls = {};
      inst.toggleEls = {};
      (preset.controls || []).forEach(function (ctrl) {
        if (!ctrl || !ctrl.id) return;
        var row = makeEl("div", "sim-ctrl");
        if (ctrl.kind === "slider") {
          var head = makeEl("div", "sim-ctrl-head");
          head.appendChild(makeEl("span", "", ctrl.label || ctrl.id));
          var valSpan = makeEl("span", "sim-ctrl-val", sliderText(ctrl, inst.state[ctrl.id] !== undefined ? inst.state[ctrl.id] : num(ctrl.value, 0)));
          head.appendChild(valSpan);
          var inp = document.createElement("input");
          inp.type = "range";
          inp.setAttribute("aria-label", ctrl.label || ctrl.id);
          inp.min = String(ctrl.min !== undefined ? ctrl.min : 0);
          inp.max = String(ctrl.max !== undefined ? ctrl.max : 100);
          inp.step = String(ctrl.step !== undefined ? ctrl.step : 1);
          inp.value = String(inst.state[ctrl.id] !== undefined ? inst.state[ctrl.id] : num(ctrl.value, 0));
          inp.addEventListener("input", function () {
            var v = Number(inp.value);
            inst.state[ctrl.id] = v;
            valSpan.textContent = sliderText(ctrl, v);
            afterChange();
          });
          inst.sliderEls[ctrl.id] = inp;
          inst.ctrlValEls[ctrl.id] = valSpan;
          row.appendChild(head);
          row.appendChild(inp);
        } else if (ctrl.kind === "toggle") {
          var cur = bool(inst.state[ctrl.id], ctrl.value);
          var tBtn = makeEl("button", "sim-btn" + (cur ? " is-active" : ""), (ctrl.label || ctrl.id) + ": " + (cur ? "ON" : "OFF"));
          tBtn.type = "button";
          tBtn.setAttribute("aria-pressed", cur ? "true" : "false");
          inst.toggleEls[ctrl.id] = tBtn;
          tBtn.addEventListener("click", function () {
            var nv = !bool(inst.state[ctrl.id], false);
            inst.state[ctrl.id] = nv;
            tBtn.setAttribute("aria-pressed", nv ? "true" : "false");
            tBtn.classList.toggle("is-active", nv);
            tBtn.textContent = (ctrl.label || ctrl.id) + ": " + (nv ? "ON" : "OFF");
            afterChange();
          });
          row.appendChild(tBtn);
        } else if (ctrl.kind === "button") {
          var bBtn = makeEl("button", "sim-btn", ctrl.label || ctrl.id);
          bBtn.type = "button";
          bBtn.addEventListener("click", function () {
            inst.state[ctrl.id] = (num(inst.state[ctrl.id], 0)) + 1;
            inst.state.__lastAction = ctrl.id;
            if (typeof preset.onAction === "function") preset.onAction(inst.state, ctrl.id, "");
            afterChange();
          });
          row.appendChild(bBtn);
        } else if (ctrl.kind === "select") {
          var sHead = makeEl("div", "sim-ctrl-head");
          sHead.appendChild(makeEl("span", "", ctrl.label || ctrl.id));
          var sel = document.createElement("select");
          sel.setAttribute("aria-label", ctrl.label || ctrl.id);
          (ctrl.options || []).forEach(function (opt) {
            var oVal = (typeof opt === "object" && opt !== null) ? opt.value : opt;
            var oLbl = (typeof opt === "object" && opt !== null) ? (opt.label || opt.value) : opt;
            var op = document.createElement("option");
            op.value = String(oVal);
            op.textContent = String(oLbl);
            if (String(inst.state[ctrl.id]) === String(oVal)) op.selected = true;
            sel.appendChild(op);
          });
          sel.addEventListener("change", function () {
            inst.state[ctrl.id] = sel.value;
            afterChange();
          });
          inst.selectEls[ctrl.id] = sel;
          row.appendChild(sHead);
          row.appendChild(sel);
        } else if (ctrl.kind === "text") {
          var xHead = makeEl("div", "sim-ctrl-head");
          xHead.appendChild(makeEl("span", "", ctrl.label || ctrl.id));
          var ti = document.createElement("input");
          ti.type = "text";
          ti.maxLength = ctrl.maxLength || 160;
          ti.value = String(inst.state[ctrl.id] || "");
          ti.setAttribute("aria-label", ctrl.label || ctrl.id);
          ti.addEventListener("input", function () { inst.state[ctrl.id] = ti.value; afterChange(); });
          inst.textEls[ctrl.id] = ti;
          row.appendChild(xHead);
          row.appendChild(ti);
        }
        ctrlsEl.appendChild(row);
      });
    }

    function rebuildFaults() {
      if (!faultsWrap) return;
      clearEl(faultsWrap);
      inst.faultBtns = {};
      (preset.faults || []).forEach(function (f) {
        if (!f || !f.id) return;
        var active = Boolean(inst.state.faults[f.id]);
        var fb = makeEl("button", "sim-btn" + (active ? " is-fault" : ""), f.label || f.id);
        fb.type = "button";
        fb.addEventListener("click", function () {
          var nv = !Boolean(inst.state.faults[f.id]);
          inst.state.faults[f.id] = nv;
          fb.classList.toggle("is-fault", nv);
          fb.setAttribute("aria-pressed", nv ? "true" : "false");
          afterChange();
        });
        inst.faultBtns[f.id] = fb;
        faultsWrap.appendChild(fb);
      });
    }

    /* Toolbar handlers */
    playBtn.addEventListener("click", function () {
      inst.playing = !inst.playing;
      playBtn.classList.toggle("is-active", inst.playing);
      playBtn.textContent = inst.playing ? "Pause" : "Play";
      if (inst.playing) {
        inst.lastT = nowMs();
        scheduleTick();
      } else if (inst.rafId) {
        caf(inst.rafId);
        inst.rafId = 0;
      }
    });

    resetBtn.addEventListener("click", function () {
      inst.state = freshState(preset);
      inst.phase = 0;
      rebuildControls();
      rebuildFaults();
      renderFrame(false);
      notify(true);
    });

    function setFullscreen(on) {
      inst.fullscreen = Boolean(on);
      shell.classList.toggle("is-fullscreen", inst.fullscreen);
      fsBtn.textContent = inst.fullscreen ? "Exit Full Screen" : "Full Screen";
      renderFrame(false);
    }

    fsBtn.addEventListener("click", function () { setFullscreen(!inst.fullscreen); });

    var onKey = function (ev) {
      if (ev && ev.key === "Escape" && inst.fullscreen) setFullscreen(false);
    };
    if (document.addEventListener) document.addEventListener("keydown", onKey);
    inst.cleanups.push(function () {
      if (document.removeEventListener) document.removeEventListener("keydown", onKey);
    });

    /* Animation loop (only when playing & animating) */
    function shouldAnimate() {
      if (!inst.playing) return false;
      if (preset.mode === "circuit" || (isLab && (preset.step || preset.animate))) return true;
      return false;
    }

    function tick() {
      if (!inst.alive) return;
      inst.rafId = 0;
      var t = nowMs();
      var dt = clamp((t - inst.lastT) / 1000, 0.008, 0.08);
      inst.lastT = t;
      inst.phase += dt;
      if (shouldAnimate()) {
        if (preset.step) preset.step(inst.state, dt);
        renderFrame(true);
        if (preset.step) syncControls();
        notify(false);
        scheduleTick();
      }
    }

    function scheduleTick() {
      if (!inst.alive || inst.rafId || !shouldAnimate()) return;
      inst.rafId = raf(tick);
    }

    if (isLab && !preset.step && !preset.animate) playBtn.style.display = "none";
    bindStage();
    rebuildControls();
    rebuildFaults();
    renderFrame(false);
    notify(true);
    scheduleTick();

    return {
      destroy: function () { destroyInst(inst); },
      getLiveState: function () { return buildLiveState(inst); }
    };
  }

  // Parameter sweeps share a draggable input axis. Models own their units, geometry and goals.
  function experiment(key, title, subtitle, inputs, goals, model) {
    var initialState = {}, controls = inputs.map(function ([id, label, value, min, max, step]) {
      initialState[id] = value;
      return { id, label, kind: typeof value === "boolean" ? "toggle" : "slider", min, max, step: step || 1 };
    });
    var axis = controls[0];
    ROOT.NCA_SIMS[key] = {
      slug: key, mode: "lab", badge: "Experiment", title, subtitle, controls, initialState,
      axisStep: 610 * axis.step / (axis.max - axis.min),
      onDrag: function (s, id, x) {
        if (id !== axis.id) return;
        var value = axis.min + clamp((x - 55) / 610, 0, 1) * (axis.max - axis.min);
        s[id] = +clamp(axis.min + Math.round((value - axis.min) / axis.step) * axis.step, axis.min, axis.max).toFixed(6);
      },
      view: function (s, k) {
        var { drawing, readings, pass } = model(s, k);
        var x = 55 + 610 * (s[axis.id] - axis.min) / (axis.max - axis.min);
        var rail = k.line(55, 281, 665, 281, PAL.wire, 3) + k.handle(axis.id, x, 281, axis.label)
          + k.txt(45, 311, axis.min) + k.txt(675, 311, axis.max, { anchor: "end" })
          + k.txt(360, 311, axis.label + " = " + s[axis.id], { anchor: "middle", fill: PAL.sig });
        var meters = Object.entries(readings).map(([k, v]) => ({ k, v: String(v) }));
        return { svg: k.svg(326, title, drawing + rail), meters, pass,
          summary: meters.map(m => m.k + " " + m.v).join(" · ") };
      },
      missions: goals.map(([label, patch, hint], i) => ({ label, check: (s, o) => ({
        passed: !!o.pass[i], hint: o.pass[i] ? label : o.meters[0].k + " = " + o.meters[0].v + ". " + hint
      }) })),
      solutions: goals.map(g => g[1])
    };
  }

  function series(n, fn) { return Array.from({ length: n }, (_, i) => fn(i)); }

  function plot(title, xlabel, points, target, second) {
    var all = points.concat(second || []);
    var xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    var lines = [{ pts: points, color: PAL.sig }];
    if (second) lines.push({ pts: second, color: PAL.ok });
    return KIT.chart({ x: 33, y: 12, w: 655, h: 236, title, xlabel,
      xmin: Math.min(0, ...xs), xmax: Math.max(1, ...xs),
      ymin: Math.min(0, ...ys, target || 0), ymax: Math.max(0.01, ...ys, target || 0) * 1.08,
      marks: target == null ? [] : [{ y: target }], series: lines }).svg;
  }

  // Time or address spans, with a common origin across lanes.
  function lanes(title, limit, rows) {
    var height = 191 / rows.length;
    return KIT.txt(25, 27, title, { weight: 600 }) + rows.map(([name, spans], i) => {
      var y = 44 + i * height;
      return KIT.txt(25, y + height / 2 + 4, name)
        + KIT.rect(164, y, 525, height - 4)
        + spans.map(([a, b, color]) => KIT.rect(164 + 525 * a / limit, y + 3, 525 * (b - a) / limit,
          height - 10, { rx: 2, fill: PAL[color || "sig"] })).join("");
    }).join("") + KIT.txt(164, 253, "0") + KIT.txt(689, 253, limit, { anchor: "end" });
  }

  function chain(title, nodes) {
    var pitch = 680 / nodes.length;
    return KIT.txt(26, 33, title, { weight: 600 }) + nodes.map(([label, value, ok], i) => {
      var x = 20 + i * pitch, c = ok == null ? PAL.sig : ok ? PAL.ok : PAL.err;
      var center = { anchor: "middle", fill: c, weight: 600 };
      return KIT.rect(x, 80, pitch - 24, 117, { stroke: c })
        + KIT.txt(x + pitch / 2 - 12, 124, label, { anchor: "middle" })
        + KIT.txt(x + pitch / 2 - 12, 160, value, center)
        + (i ? KIT.arrow(x - 24, 138, x, 138, c) : "");
    }).join("");
  }

  ROOT.NcaSimEngine = {
    experiment, series, plot, lanes, chain,
    mount: mount,
    getPreset: getPreset,
    getLiveState: getLiveState,
    destroyActive: destroyActive,
    evaluate: evaluate,
    freshState: freshState,
    missionsOf: missionsOf,
    checkMission: checkMission
  };
})();
