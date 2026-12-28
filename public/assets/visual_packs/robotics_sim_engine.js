/* Next Chapter Academy Interactive Electronics, PCB & Robotics Simulator Engine
 * Self-contained, zero-CDN, pure ES5/ES6 browser JS (Node VM safe).
 * Deep Obsidian dark blueprint palette.
 */
(function () {
  "use strict";

  var ROOT = (typeof window !== "undefined" && window) ? window : {};
  ROOT.NCA_ROBOTICS_SIMS = ROOT.NCA_ROBOTICS_SIMS || {};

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

  var _active = null;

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
    p += '<pattern id="exopSimGrid" width="' + s + '" height="' + s + '" patternUnits="userSpaceOnUse">';
    p += '<path d="M ' + s + ' 0 L 0 0 0 ' + s + '" fill="none" stroke="#15151d" stroke-width="1"/>';
    p += '</pattern>';
    p += '<filter id="exopGlow" x="-60%" y="-60%" width="220%" height="220%">';
    p += '<feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>';
    p += '</filter>';
    p += '</defs>';
    p += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="' + PAL.bg + '"/>';
    p += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="url(#exopSimGrid)"/>';
    return p;
  }

  function svgTxt(x, y, txt, opts) {
    var o = opts || {};
    var sz = Math.max(10, num(o.size, 11));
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
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + fmt(glowR, 1) + '" fill="' + col + '" opacity="' + fmt(clamp(brightness * 0.35 + (overCurrent ? 0.25 : 0), 0.08, 0.55), 2) + '" filter="url(#exopGlow)"/>';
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
      var shortR = isFault(state, "short_resistor");
      var revLed = isFault(state, "reversed_led");
      var rEff = shortR ? 12 : rSeries;
      var iMa = 0;
      if (ledOn && !openR && !revLed && vSup > vF) {
        iMa = ((vSup - vF) / rEff) * 1000;
      }
      var vRes = shortR ? (iMa / 1000) * 12 : (vSup - (iMa > 0 ? vF : vSup));
      if (openR) vRes = vSup;
      var pLedMw = iMa * (iMa > 0 ? vF : 0);
      var pResMw = (iMa / 1000) * (iMa / 1000) * rEff * 1000;
      var overI = iMa > 20;
      var bright = iMa > 0 ? clamp(iMa / 18, 0, 1.2) : 0;
      var statusTone = overI || shortR || revLed || openR ? "err" : (iMa >= 5 ? "ok" : "warn");
      var statusTxt = openR ? "OPEN R" : (revLed ? "REVERSED" : (overI ? "OVERCURRENT" : (iMa > 0 ? "LIT" : "OFF")));
      meters = [
        { k: "LED Current", v: fmt(iMa, 1) + " mA", tone: overI ? "err" : (iMa >= 5 ? "ok" : "warn") },
        { k: "Resistor Drop", v: fmt(vRes, 2) + " V", tone: "sig" },
        { k: "LED Power", v: fmt(pLedMw, 1) + " mW", tone: pLedMw > 60 ? "err" : "ok" },
        { k: "Status", v: statusTxt, tone: statusTone }
      ];
      probes = {
        vcc: { label: "VCC Rail", v: fmt(vSup, 2) + " V", i: fmt(iMa, 1) + " mA", p: fmt(vSup * iMa, 1) + " mW", note: "Regulated supply input" },
        node_r: { label: "LED Anode", v: fmt(openR ? 0 : (revLed ? vSup : Math.min(vSup, vF)), 2) + " V", i: fmt(iMa, 1) + " mA", p: fmt(pLedMw, 1) + " mW", note: shortR ? "Shorted resistor removes current limit" : (revLed ? "Reverse-biased LED blocks flow" : "Resistor drops " + fmt(vRes, 2) + " V (" + fmt(pResMw, 0) + " mW)") },
        gnd: { label: "GND Return", v: "0.00 V", i: fmt(iMa, 1) + " mA", p: "0.0 mW", note: "0V reference return" }
      };
      scope.title = "LED LOOP"; scope.ch1Lbl = "CH1 V_anode"; scope.ch2Lbl = "CH2 I (mA)";
      scope.min1 = 0; scope.max1 = Math.max(6, vSup + 1); scope.min2 = 0; scope.max2 = Math.max(30, iMa * 1.25);
      for (i = 0; i < 80; i++) {
        var ph = i / 80;
        var rip = Math.sin(ph * Math.PI * 10) * 0.04;
        scope.ch1.push((openR ? 0 : (revLed ? vSup : (ledOn ? Math.min(vSup, vF) : 0))) + rip);
        scope.ch2.push(iMa * (0.98 + 0.02 * Math.sin(ph * Math.PI * 10)));
      }
      summary = "LED " + fmt(iMa, 1) + "mA @ " + fmt(vSup, 1) + "V, R=" + rSeries + "ohm (" + statusTxt + ")";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vSup: vSup, rSeries: rSeries, vF: vF, iMa: iMa, vRes: vRes, bright: bright, overI: overI, openR: openR, shortR: shortR, revLed: revLed, ledOn: ledOn } };
    }

    if (topo === "voltage_divider") {
      var vIn = clamp(num(state.v_in, 5), 0, 24);
      var r1 = Math.max(10, num(state.r1, 10000));
      var r2 = Math.max(10, num(state.r2, 10000));
      var rLoad = Math.max(10, num(state.r_load, 10000));
      var loadOn = bool(state.load_connected, false);
      var openR2 = isFault(state, "open_r2");
      var shortLd = isFault(state, "short_load");
      var brown = isFault(state, "brownout");
      var vEffIn = brown ? vIn * 0.62 : vIn;
      var vUnloaded = openR2 ? vEffIn : vEffIn * (r2 / (r1 + r2));
      var rBot = openR2 ? (loadOn ? rLoad : 1e9) : (loadOn ? (r2 * rLoad) / (r2 + rLoad) : r2);
      if (shortLd) rBot = 5;
      var vOut = vEffIn * (rBot / (r1 + rBot));
      var droopPct = vUnloaded > 0.01 ? ((vUnloaded - vOut) / vUnloaded) * 100 : 0;
      var iMaDiv = (vEffIn / (r1 + rBot)) * 1000;
      var safeAdc = vOut <= 3.35 && !shortLd && !openR2;
      meters = [
        { k: "Loaded Vout", v: fmt(vOut, 2) + " V", tone: vOut > 3.35 ? "err" : (shortLd ? "err" : "ok") },
        { k: "Unloaded Vout", v: fmt(vUnloaded, 2) + " V", tone: "sig" },
        { k: "Load Droop", v: fmt(droopPct, 1) + "%", tone: droopPct > 10 ? "warn" : "ok" },
        { k: "Divider I", v: fmt(iMaDiv, 2) + " mA", tone: iMaDiv > 10 ? "warn" : "sig" }
      ];
      probes = {
        vin: { label: "VIN Node", v: fmt(vEffIn, 2) + " V", i: fmt(iMaDiv, 2) + " mA", p: fmt(vEffIn * iMaDiv, 2) + " mW", note: brown ? "Brownout sags VIN by 38%" : "Divider source input" },
        vout: { label: "VOUT Tap", v: fmt(vOut, 2) + " V", i: fmt(loadOn ? (vOut / (shortLd ? 5 : rLoad)) * 1000 : 0, 2) + " mA", p: fmt(vOut * vOut / (shortLd ? 5 : rLoad) * 1000, 2) + " mW", note: openR2 ? "Open R2 pulls VOUT up to VIN!" : (safeAdc ? "Safe for 3.3V ADC input" : "Check loading or >3.3V overvoltage") },
        gnd: { label: "GND", v: "0.00 V", i: fmt(iMaDiv, 2) + " mA", p: "0.0 mW", note: "Common reference" }
      };
      scope.title = "DIVIDER TAP"; scope.ch1Lbl = "CH1 V_unld"; scope.ch2Lbl = "CH2 V_out";
      scope.min1 = 0; scope.max1 = Math.max(5.5, vIn + 0.5); scope.min2 = 0; scope.max2 = Math.max(5.5, vIn + 0.5);
      for (i = 0; i < 80; i++) {
        var sag = brown ? 0.15 * Math.sin(i * 0.25) : 0;
        scope.ch1.push(vUnloaded + sag);
        scope.ch2.push(vOut + sag);
      }
      summary = "Divider Vout=" + fmt(vOut, 2) + "V (unld " + fmt(vUnloaded, 2) + "V, droop " + fmt(droopPct, 1) + "%)";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vIn: vEffIn, r1: r1, r2: r2, rLoad: rLoad, loadOn: loadOn, vOut: vOut, vUnloaded: vUnloaded, iA: iMaDiv / 1000, openR2: openR2, shortLd: shortLd, brown: brown } };
    }

    if (topo === "rc_flyback") {
      var vSupRc = clamp(num(state.v_sup, 12), 1, 24);
      var rVal = Math.max(10, num(state.r_val, 1000));
      var cUf = Math.max(1, num(state.c_uf, 47));
      var swOn = bool(state.switch_on, true);
      var hasDiode = bool(state.has_diode, true) && !isFault(state, "no_flyback");
      var ind = bool(state.inductive, true);
      var capOpen = isFault(state, "cap_open");
      var highEsr = isFault(state, "high_esr");
      var rEffRc = highEsr ? rVal * 2.4 : rVal;
      var cEff = capOpen ? 1e-9 : cUf * 1e-6;
      var tauMs = rEffRc * cEff * 1000;
      var iSteady = swOn ? vSupRc / rEffRc : 0;
      var spikeV = (ind && !hasDiode) ? -(vSupRc * 5.2 + 35) : (ind ? -0.7 : 0);
      var peakV = Math.abs(spikeV);
      var danger = ind && !hasDiode;
      meters = [
        { k: "Time Const tau", v: capOpen ? "OPEN" : fmt(tauMs, 1) + " ms", tone: capOpen ? "err" : "sig" },
        { k: "Steady Current", v: fmt(iSteady * 1000, 1) + " mA", tone: "ok" },
        { k: "Flyback Peak", v: fmt(spikeV, 1) + " V", tone: danger ? "err" : "ok" },
        { k: "Protection", v: hasDiode ? "CLAMPED" : (ind ? "UNCLAMPED" : "RESISTIVE"), tone: danger ? "err" : "ok" }
      ];
      probes = {
        sw: { label: "Switch Node", v: swOn ? fmt(vSupRc, 1) + " V" : fmt(spikeV, 1) + " V", i: fmt(iSteady * 1000, 1) + " mA", p: fmt(vSupRc * iSteady, 2) + " W", note: danger ? "Inductive -L*dI/dt kickback destroys driver!" : "Diode clamps coil current at -0.7 V" },
        cap: { label: "Cap Node", v: fmt(swOn ? vSupRc * 0.632 : 0, 2) + " V", i: fmt(iSteady * 368, 1) + " mA", p: fmt(vSupRc * iSteady * 0.3, 2) + " W", note: capOpen ? "Open capacitor: zero filtering" : (highEsr ? "High ESR slows transient response" : "63.2% charged at t = 1 tau (" + fmt(tauMs, 1) + " ms)") }
      };
      scope.title = "RC / FLYBACK"; scope.ch1Lbl = "CH1 V_node"; scope.ch2Lbl = "CH2 V_cap";
      scope.min1 = danger ? -110 : -5; scope.max1 = Math.max(15, vSupRc + 4);
      scope.min2 = 0; scope.max2 = Math.max(15, vSupRc + 2);
      for (i = 0; i < 80; i++) {
        var tNorm = i / 80;
        if (tNorm < 0.5) {
          var tc = tNorm / 0.5;
          scope.ch1.push(swOn ? vSupRc : vSupRc * 0.9);
          scope.ch2.push(capOpen ? (swOn ? vSupRc : 0) : vSupRc * (1 - Math.exp(-tc * 4.2)));
        } else {
          var td = (tNorm - 0.5) / 0.5;
          var sp = (ind && !hasDiode) ? spikeV * Math.exp(-td * 16) : (ind ? -0.7 * Math.exp(-td * 6) : 0);
          scope.ch1.push(swOn ? vSupRc : sp);
          scope.ch2.push(capOpen ? 0 : vSupRc * Math.exp(-td * 4.2));
        }
      }
      summary = "RC tau=" + fmt(tauMs, 1) + "ms, spike=" + fmt(peakV, 1) + "V (" + (hasDiode ? "clamped" : "unclamped") + ")";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vSup: vSupRc, rVal: rEffRc, cUf: cUf, swOn: swOn, hasDiode: hasDiode, ind: ind, capOpen: capOpen, highEsr: highEsr, iA: iSteady, spikeV: spikeV, danger: danger } };
    }

    if (topo === "mosfet_switch") {
      var vG = clamp(num(state.v_gate, 3.3), 0, 12);
      var vTh = clamp(num(state.v_th, 1.8), 0.5, 5) + (isFault(state, "high_vth_fet") ? 2.2 : 0);
      var vSupM = clamp(num(state.v_sup, 12), 1, 24);
      var rLd = Math.max(1, num(state.r_load, 10));
      var duty = clamp(num(state.duty_pct, 60), 0, 100) / 100;
      var pulldown = bool(state.pulldown, true) && !isFault(state, "no_pulldown");
      var fly = bool(state.flyback, true) && !isFault(state, "no_flyback");
      var vOver = vG - vTh;
      var region = vOver <= 0 ? "CUTOFF" : (vOver < 1.5 ? "LINEAR (HOT)" : "SATURATED");
      var rdsOn = vOver <= 0 ? 1e6 : (vOver < 1.5 ? 2.2 / Math.max(0.2, vOver) : 0.045);
      var iPeak = vSupM / (rLd + rdsOn);
      var iAvg = iPeak * duty;
      var pFet = iPeak * iPeak * rdsOn * duty;
      var floating = !pulldown && vG < 0.4;
      if (floating) { region = "FLOATING GATE"; pFet = 0.85; iAvg = 0.35; }
      var hot = pFet > 0.6 || floating || !fly;
      meters = [
        { k: "FET Region", v: region, tone: region === "SATURATED" ? "ok" : (region === "CUTOFF" ? "sig" : "err") },
        { k: "Rds(on)", v: rdsOn > 999 ? "OPEN" : fmt(rdsOn * 1000, 0) + " mohm", tone: rdsOn > 0.5 ? "err" : "ok" },
        { k: "FET Heat", v: fmt(pFet, 2) + " W", tone: pFet > 0.6 ? "err" : "ok" },
        { k: "Avg Load I", v: fmt(iAvg, 2) + " A", tone: "sig" }
      ];
      probes = {
        gate: { label: "MOSFET Gate", v: fmt(floating ? 1.9 : vG, 2) + " V", i: "0.0 mA", p: "0.0 mW", note: floating ? "Missing pull-down causes floating turn-on!" : "Vgs - Vth = " + fmt(vOver, 2) + " V" },
        drain: { label: "Drain Node", v: fmt(vSupM - iPeak * rLd, 2) + " V", i: fmt(iAvg, 2) + " A", p: fmt(pFet, 2) + " W", note: !fly ? "No flyback diode risks Vds spike!" : "Switching load cleanly at " + fmt(duty * 100, 0) + "% duty" }
      };
      scope.title = "MOSFET PWM"; scope.ch1Lbl = "CH1 V_gate"; scope.ch2Lbl = "CH2 V_drain";
      scope.min1 = 0; scope.max1 = 13; scope.min2 = !fly ? -15 : 0; scope.max2 = Math.max(14, vSupM + 2);
      for (i = 0; i < 80; i++) {
        var cyc = (i * 0.05) % 1;
        var on = cyc < duty;
        scope.ch1.push(floating ? 1.9 + 0.5 * Math.sin(i * 0.8) : (on ? vG : 0));
        var dSpike = (!on && !fly && cyc < duty + 0.08) ? -12 : 0;
        scope.ch2.push(on ? clamp(iPeak * rdsOn, 0, vSupM) : (vSupM + dSpike));
      }
      summary = "MOSFET " + region + ", Vgs=" + fmt(vG, 1) + "V, Vth=" + fmt(vTh, 1) + "V, Pfet=" + fmt(pFet, 2) + "W";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vG: vG, vTh: vTh, vSup: vSupM, iAvg: iAvg, pFet: pFet, rdsOn: rdsOn, region: region, floating: floating, pulldown: pulldown, fly: fly, hot: hot } };
    }

    if (topo === "breadboard_meter") {
      var vSupB = clamp(num(state.v_sup, 5), 0, 24);
      var rValB = Math.max(10, num(state.r_val, 1000));
      var mode = str(state.meter_mode, "DCV");
      var pwr = bool(state.power_on, true) && !isFault(state, "dead_rail");
      var limitMa = Math.max(10, num(state.current_limit_ma, 250));
      var wrongJack = isFault(state, "wrong_jack");
      var badGnd = isFault(state, "bad_ground");
      var shortRail = isFault(state, "short_rail");
      var reading = "0.00";
      var unit = "V";
      var warnTxt = "SAFE";
      var tone = "ok";
      var iLoadMa = pwr ? (shortRail ? limitMa : (vSupB / rValB) * 1000) : 0;
      if (mode === "DCV") {
        reading = !pwr ? "0.00" : (badGnd ? "0.42" : (shortRail ? "0.18" : fmt(vSupB, 2)));
        unit = "V DC";
        if (wrongJack) { warnTxt = "BLOWN FUSE"; tone = "err"; }
        else if (shortRail) { warnTxt = "RAIL SHORT"; tone = "err"; }
        else if (badGnd) { warnTxt = "OPEN GND"; tone = "warn"; }
      } else if (mode === "OHM") {
        unit = "ohm";
        if (pwr) { reading = "ERR LIVE"; warnTxt = "POWER ON!"; tone = "err"; }
        else { reading = fmt(rValB, 0); warnTxt = "SAFE"; }
      } else if (mode === "DCA") {
        unit = "mA";
        if (wrongJack) { reading = fmt(limitMa, 0); warnTxt = "SHUNT SHORT"; tone = "err"; }
        else { reading = fmt(iLoadMa, 1); warnTxt = shortRail ? "CURRENT LIM" : "SERIES OK"; tone = shortRail ? "err" : "ok"; }
      } else {
        unit = "CONT";
        if (pwr) { reading = "ERR LIVE"; warnTxt = "POWER ON!"; tone = "err"; }
        else { reading = shortRail ? "BEEP 0.2" : (badGnd ? "OPEN" : "OK 1.0k"); warnTxt = shortRail ? "SHORT FOUND" : (badGnd ? "BROKEN GND" : "GOOD"); tone = shortRail ? "err" : (badGnd ? "warn" : "ok"); }
      }
      meters = [
        { k: "DMM Readout", v: reading + " " + unit, tone: tone },
        { k: "Meter Safety", v: warnTxt, tone: tone },
        { k: "Rail Power", v: pwr ? fmt(vSupB, 1) + " V" : "OFF", tone: pwr ? "sig" : "ok" },
        { k: "Current Draw", v: fmt(iLoadMa, 1) + " mA", tone: shortRail ? "err" : "ok" }
      ];
      probes = {
        rail: { label: "+Rail Strip", v: pwr ? fmt(shortRail ? 0.2 : vSupB, 2) + " V" : "0.00 V", i: fmt(iLoadMa, 1) + " mA", p: fmt(vSupB * iLoadMa, 1) + " mW", note: "Turn rail OFF before OHM/CONT measurements." },
        gnd: { label: "-GND Strip", v: badGnd ? "FLOAT" : "0.00 V", i: fmt(iLoadMa, 1) + " mA", p: "0.0 mW", note: badGnd ? "Missing jumper breaks common ground reference" : "Solid bench ground" }
      };
      scope.title = "BENCH RAIL"; scope.ch1Lbl = "CH1 V_rail"; scope.ch2Lbl = "CH2 I (mA)";
      scope.min1 = 0; scope.max1 = Math.max(6, vSupB + 1); scope.min2 = 0; scope.max2 = Math.max(50, limitMa + 10);
      for (i = 0; i < 80; i++) {
        scope.ch1.push(pwr ? (shortRail ? 0.2 : vSupB) + (Math.sin(i * 0.4) * 0.05) : 0);
        scope.ch2.push(iLoadMa);
      }
      summary = "DMM " + mode + ": " + reading + " " + unit + " (" + warnTxt + ")";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { mode: mode, reading: reading, unit: unit, warnTxt: warnTxt, tone: tone, pwr: pwr, vSup: vSupB, iA: iLoadMa / 1000, shortRail: shortRail, badGnd: badGnd, wrongJack: wrongJack } };
    }

    if (topo === "power_tree") {
      var vInP = clamp(num(state.v_in, 12), 5, 24);
      var iMcu = Math.max(10, num(state.i_mcu_ma, 180));
      var iSrv = Math.max(0, num(state.i_servo_ma, 600));
      var iSen = Math.max(0, num(state.i_sensor_ma, 120));
      var reg = str(state.reg_type, "ldo");
      var buckEff = clamp(num(state.buck_eff, 90), 60, 97) / 100;
      var cBulk = Math.max(1, num(state.c_bulk_uf, 47));
      var revPol = isFault(state, "reverse_polarity");
      var missDecap = isFault(state, "missing_decoupling");
      var ldoHotF = isFault(state, "ldo_overheat");
      var iTotA = (iMcu + iSrv + iSen) / 1000;
      var vOutP = 3.3;
      var pLoadW = vOutP * iTotA;
      var pLossW = reg === "ldo" ? (vInP - vOutP) * iTotA : pLoadW * ((1 / buckEff) - 1);
      if (ldoHotF) pLossW *= 1.8;
      var pInW = pLoadW + pLossW;
      var effPct = pInW > 0 ? (pLoadW / pInW) * 100 : 0;
      var rippleMv = (missDecap ? 340 : 45) * (47 / Math.max(10, cBulk)) * (reg === "buck" ? 1.4 : 0.7) * (0.4 + iTotA);
      if (revPol) { pLoadW = 0; effPct = 0; rippleMv = 0; }
      var overheat = pLossW > 1.5;
      meters = [
        { k: "Reg Heat", v: fmt(pLossW, 2) + " W", tone: overheat || revPol ? "err" : (pLossW > 0.8 ? "warn" : "ok") },
        { k: "Efficiency", v: fmt(effPct, 1) + "%", tone: effPct >= 80 ? "ok" : (effPct >= 50 ? "warn" : "err") },
        { k: "Rail Ripple", v: fmt(rippleMv, 0) + " mV", tone: rippleMv > 150 ? "err" : (rippleMv > 80 ? "warn" : "ok") },
        { k: "Total Power", v: fmt(pInW, 2) + " W", tone: "sig" }
      ];
      probes = {
        vin: { label: "VIN Bus", v: revPol ? "-" + fmt(vInP, 1) + " V" : fmt(vInP, 1) + " V", i: fmt(iTotA, 2) + " A", p: fmt(pInW, 2) + " W", note: revPol ? "Reverse polarity blocks/damages input!" : "Primary battery/bench supply" },
        v33: { label: "3.3V Rail", v: revPol ? "0.00 V" : "3.30 V", i: fmt(iTotA, 2) + " A", p: fmt(pLoadW, 2) + " W", note: rippleMv > 150 ? "Ripple risks MCU brownout; add bulk capacitance" : "Clean regulated logic rail" }
      };
      scope.title = "RAIL RIPPLE"; scope.ch1Lbl = "CH1 3.3V"; scope.ch2Lbl = "CH2 Ripple";
      scope.min1 = 2.6; scope.max1 = 3.8; scope.min2 = -0.3; scope.max2 = 0.3;
      for (i = 0; i < 80; i++) {
        var rp = revPol ? 0 : (Math.sin(i * 0.7) * 0.5 + Math.sin(i * 1.9) * 0.3) * (rippleMv / 1000);
        scope.ch1.push(revPol ? 2.6 : 3.3 + rp);
        scope.ch2.push(rp);
      }
      summary = "PowerTree " + reg.toUpperCase() + " eff=" + fmt(effPct, 0) + "%, heat=" + fmt(pLossW, 2) + "W, ripple=" + fmt(rippleMv, 0) + "mV";
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { reg: reg, vIn: vInP, iA: iTotA, pLossW: pLossW, effPct: effPct, rippleMv: rippleMv, overheat: overheat, revPol: revPol, missDecap: missDecap } };
    }

    if (topo === "h_bridge") {
      var vSupH = clamp(num(state.v_sup, 12), 3, 24) * (isFault(state, "brownout") ? 0.65 : 1);
      var dutyH = clamp(num(state.duty_pct, 55), 0, 100) / 100;
      var dir = str(state.dir, "fwd");
      var gear = Math.max(1, num(state.gear_ratio, 20));
      var torqueLoad = Math.max(0, num(state.load_torque_mnm, 40));
      var stallLim = Math.max(0.5, num(state.stall_limit_a, 3.0));
      var shoot = isFault(state, "shoot_through");
      var stall = isFault(state, "motor_stall");
      var dirSign = dir === "fwd" ? 1 : (dir === "rev" ? -1 : 0);
      var vAvg = dirSign * vSupH * dutyH;
      var rpm = (dir === "coast" || dir === "brake" || stall || shoot) ? 0 : Math.max(0, (Math.abs(vAvg) * 320 / gear) * (1 - clamp(torqueLoad / 350, 0, 0.7)));
      var iMotor = shoot ? 9.5 : (stall ? stallLim * 1.4 : (dir === "coast" ? 0 : (dir === "brake" ? 0.25 : clamp(0.15 + (torqueLoad / 85) * (0.4 + dutyH), 0, stallLim * 1.2))));
      var overA = iMotor > stallLim || shoot;
      meters = [
        { k: "Motor Speed", v: fmt(rpm * (dir === "rev" ? -1 : 1), 0) + " RPM", tone: stall || shoot ? "err" : "ok" },
        { k: "Bridge I", v: fmt(iMotor, 2) + " A", tone: overA ? "err" : "sig" },
        { k: "Torque Out", v: fmt(torqueLoad, 0) + " mNm", tone: "warn" },
        { k: "State", v: shoot ? "SHOOT-THRU!" : (stall ? "STALLED" : dir.toUpperCase()), tone: shoot || stall ? "err" : "ok" }
      ];
      probes = {
        ma: { label: "Motor A", v: fmt(dir === "fwd" ? vSupH * dutyH : 0, 1) + " V", i: fmt(iMotor, 2) + " A", p: fmt(Math.abs(vAvg) * iMotor, 1) + " W", note: shoot ? "DEAD SHORT across Q1+Q3 leg!" : "Half-bridge A output" },
        mb: { label: "Motor B", v: fmt(dir === "rev" ? vSupH * dutyH : 0, 1) + " V", i: fmt(iMotor, 2) + " A", p: fmt(Math.abs(vAvg) * iMotor, 1) + " W", note: "Half-bridge B output" }
      };
      scope.title = "H-BRIDGE PWM"; scope.ch1Lbl = "CH1 V_A-B"; scope.ch2Lbl = "CH2 I_mot";
      scope.min1 = -25; scope.max1 = 25; scope.min2 = 0; scope.max2 = 10;
      for (i = 0; i < 80; i++) {
        var phH = (i * 0.06) % 1;
        var hi = phH < dutyH;
        scope.ch1.push(shoot ? 0 : (hi ? dirSign * vSupH : 0));
        scope.ch2.push(iMotor * (hi ? 1.05 : 0.85));
      }
      summary = "H-Bridge " + dir + " duty=" + fmt(dutyH * 100, 0) + "%, " + fmt(rpm, 0) + "RPM, " + fmt(iMotor, 2) + "A" + (shoot ? " SHOOT-THRU" : "");
      return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { vSup: vSupH, duty: dutyH, dir: dir, rpm: rpm, iA: iMotor, shoot: shoot, stall: stall, overA: overA } };
    }

    /* bms_dock */
    var soc = clamp(num(state.soc_pct, 68), 0, 100);
    var cells = clamp(Math.round(num(state.cells, 4)), 2, 8);
    var loadA = Math.max(0, num(state.load_a, 1.8));
    var chgA = Math.max(0, num(state.charge_a, 2.5));
    var offsetMm = Math.max(0, num(state.dock_offset_mm, 1.5));
    var docked = bool(state.docked, true);
    var tempC = num(state.temp_c, 28) + (isFault(state, "over_temp") ? 36 : 0);
    var imbal = isFault(state, "cell_imbalance");
    var revDock = isFault(state, "reverse_dock");
    var highR = isFault(state, "high_contact_r");
    var vCellAvg = 3.2 + (soc / 100) * 1.0;
    var vPack = vCellAvg * cells;
    var rContact = (docked ? (0.04 + offsetMm * 0.025 + (highR ? 0.35 : 0)) : 999);
    var aligned = docked && offsetMm <= 4 && !revDock;
    var iChgEff = (aligned && tempC < 55) ? chgA : 0;
    var vDrop = aligned ? iChgEff * rContact : 0;
    var netA = iChgEff - loadA;
    var cellDeltaMv = imbal ? 310 : 18;
    var runtimeH = loadA > 0.05 ? ((soc / 100) * 5.0) / loadA : 99;
    var bmsFault = revDock || tempC >= 55 || imbal || (docked && highR);
    meters = [
      { k: "Pack Voltage", v: fmt(vPack, 2) + " V (" + cells + "S)", tone: "sig" },
      { k: "Net Current", v: (netA >= 0 ? "+" : "") + fmt(netA, 2) + " A", tone: revDock ? "err" : (netA >= 0 ? "ok" : "warn") },
      { k: "Cell Delta", v: cellDeltaMv + " mV", tone: imbal ? "err" : "ok" },
      { k: "Temp / Dock", v: fmt(tempC, 0) + " C / " + (aligned ? "OK" : (revDock ? "REV!" : "NO")), tone: bmsFault ? "err" : "ok" }
    ];
    probes = {
      pack: { label: "Pack +", v: fmt(vPack, 2) + " V", i: fmt(Math.abs(netA), 2) + " A", p: fmt(vPack * Math.abs(netA), 1) + " W", note: "Est runtime at " + fmt(loadA, 1) + " A: " + fmt(runtimeH, 1) + " h" },
      dock: { label: "Dock Contact", v: fmt(vDrop, 2) + " V drop", i: fmt(iChgEff, 2) + " A", p: fmt(vDrop * iChgEff, 2) + " W", note: highR ? "Oxidized contact heats dock pads!" : (revDock ? "Reverse polarity protection tripped" : "Offset " + fmt(offsetMm, 1) + " mm") }
    };
    scope.title = "BMS CHARGE"; scope.ch1Lbl = "CH1 V_pack"; scope.ch2Lbl = "CH2 V_drop";
    scope.min1 = cells * 2.8; scope.max1 = cells * 4.4; scope.min2 = 0; scope.max2 = 2.0;
    for (i = 0; i < 80; i++) {
      var u = i / 80;
      scope.ch1.push(vPack + (netA >= 0 ? u * 0.45 : -u * 0.35));
      scope.ch2.push(vDrop * (0.9 + 0.1 * Math.sin(i * 0.5)));
    }
    summary = "BMS " + cells + "S " + fmt(vPack, 1) + "V, SOC=" + fmt(soc, 0) + "%, net=" + fmt(netA, 2) + "A, T=" + fmt(tempC, 0) + "C";
    return { topo: topo, meters: meters, probes: probes, scope: scope, summary: summary, data: { soc: soc, cells: cells, vPack: vPack, vCellAvg: vCellAvg, netA: netA, iA: Math.abs(netA), aligned: aligned, revDock: revDock, imbal: imbal, tempC: tempC, highR: highR, docked: docked, bmsFault: bmsFault, offsetMm: offsetMm } };
  }

  function renderCircuitSvg(res, phase, selProbe) {
    var d = res.data;
    var t = res.topo;
    var s = svgOpen(720, 320, "Circuit schematic " + t) + svgGrid(720, 320, 24);

    if (t === "led_series") {
      s += svgTxt(22, 26, "SERIES LED CURRENT LOOP", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      s += svgFlowPath("M 130 230 L 130 85 L 285 85", d.iMa / 1000, phase, PAL.warn, d.shortR);
      s += svgFlowPath("M 341 85 L 540 85 L 540 135", d.iMa / 1000, phase, PAL.wire, d.overI);
      s += svgFlowPath("M 540 185 L 540 230 L 130 230", d.iMa / 1000, phase, PAL.ok, false);
      s += svgBattery(130, 158, fmt(d.vSup, 1) + "V");
      s += svgWire(130, 130, 130, 152, PAL.warn, 2.2) + svgWire(130, 164, 130, 230, PAL.ok, 2.2);
      s += svgResistorH(313, 85, d.openR ? "OPEN" : (d.shortR ? "SHORT 0R" : d.rSeries + " ohm"), d.openR || d.shortR ? PAL.err : PAL.warn);
      s += svgWire(540, 135, 540, 150, PAL.wire, 2.2) + svgWire(540, 170, 540, 185, PAL.wire, 2.2);
      s += svgLedV(540, 160, d.bright, d.revLed, d.overI);
      s += svgTxt(585, 164, fmt(d.iMa, 1) + " mA", { fill: d.overI ? PAL.err : PAL.ok, size: 13, weight: "700", mono: true });
      s += svgTxt(585, 182, "Vf " + fmt(d.vF, 1) + " V", { fill: PAL.muted, size: 11, mono: true });
      s += svgGnd(130, 230);
      s += svgProbe("vcc", 170, 85, "VCC", selProbe, "warn");
      s += svgProbe("node_r", 435, 85, "ANODE", selProbe, d.overI ? "err" : "sig");
      s += svgProbe("gnd", 350, 230, "GND", selProbe, "ok");
      if (d.overI) s += svgTxt(360, 286, "WARNING: I > 20 mA - increase R_series or reduce V_sup", { anchor: "middle", fill: PAL.err, size: 11, weight: "700", mono: true });
      else if (d.openR) s += svgTxt(360, 286, "FAULT: Open resistor blocks all LED current", { anchor: "middle", fill: PAL.err, size: 11, weight: "700", mono: true });
      else if (d.revLed) s += svgTxt(360, 286, "FAULT: Reversed LED polarity blocks forward current", { anchor: "middle", fill: PAL.err, size: 11, weight: "700", mono: true });
    } else if (t === "voltage_divider") {
      s += svgTxt(22, 26, "LOADED VOLTAGE DIVIDER", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      s += svgFlowPath("M 130 245 L 130 70 L 310 70 L 310 92", d.iA, phase, PAL.warn, d.brown);
      s += svgFlowPath("M 310 144 L 310 170 L 310 190", d.iA, phase, PAL.sig, d.shortLd);
      s += svgFlowPath("M 310 242 L 310 245 L 130 245", d.iA, phase, PAL.ok, false);
      s += svgBattery(130, 158, fmt(d.vIn, 1) + "V");
      s += svgWire(130, 130, 130, 152, PAL.warn, 2.2) + svgWire(130, 164, 130, 245, PAL.ok, 2.2);
      s += svgResistorV(310, 118, "R1 " + Math.round(d.r1) + "R", PAL.warn);
      s += svgResistorV(310, 216, d.openR2 ? "R2 OPEN" : ("R2 " + Math.round(d.r2) + "R"), d.openR2 ? PAL.err : PAL.sig);
      s += svgFlowPath("M 310 166 L 510 166 L 510 190", d.loadOn ? d.vOut / d.rLoad : 0, phase, d.loadOn ? PAL.logic : PAL.muted, d.shortLd);
      s += '<rect x="466" y="190" width="88" height="46" rx="8" fill="' + PAL.card + '" stroke="' + (d.shortLd ? PAL.err : (d.loadOn ? PAL.logic : PAL.borderStrong)) + '" stroke-width="2"/>';
      s += svgTxt(510, 210, d.shortLd ? "SHORT!" : (d.loadOn ? "R_LOAD" : "NO LOAD"), { anchor: "middle", size: 11, fill: d.shortLd ? PAL.err : PAL.text, weight: "700", mono: true });
      s += svgTxt(510, 226, fmt(d.rLoad, 0) + " ohm", { anchor: "middle", size: 10, fill: PAL.muted, mono: true });
      s += svgWire(510, 236, 510, 245, PAL.ok, 2) + svgWire(510, 245, 310, 245, PAL.ok, 2);
      s += svgTxt(590, 130, "Vout: " + fmt(d.vOut, 2) + " V", { fill: d.vOut > 3.35 ? PAL.err : PAL.ok, size: 13, weight: "700", mono: true });
      s += svgTxt(590, 150, "Unld: " + fmt(d.vUnloaded, 2) + " V", { fill: PAL.sig, size: 11, mono: true });
      s += svgGnd(310, 245);
      s += svgProbe("vin", 220, 70, "VIN", selProbe, "warn");
      s += svgProbe("vout", 390, 166, "VOUT", selProbe, d.vOut > 3.35 ? "err" : "sig");
      s += svgProbe("gnd", 210, 245, "GND", selProbe, "ok");
    } else if (t === "rc_flyback") {
      s += svgTxt(22, 26, "RC TRANSIENT + INDUCTIVE FLYBACK", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      s += svgFlowPath("M 110 235 L 110 85 L 220 85", d.iA, phase, PAL.warn, false);
      s += svgBattery(110, 160, fmt(d.vSup, 1) + "V");
      s += svgWire(110, 130, 110, 154, PAL.warn, 2.2) + svgWire(110, 166, 110, 235, PAL.ok, 2.2);
      /* Switch */
      s += '<circle cx="220" cy="85" r="4" fill="' + PAL.text + '"/><circle cx="268" cy="85" r="4" fill="' + PAL.text + '"/>';
      s += svgWire(220, 85, d.swOn ? 268 : 262, d.swOn ? 85 : 64, d.swOn ? PAL.ok : PAL.err, 2.8);
      s += svgTxt(244, 56, d.swOn ? "SW ON" : "SW OFF", { anchor: "middle", size: 10, fill: d.swOn ? PAL.ok : PAL.err, mono: true });
      s += svgFlowPath("M 268 85 L 330 85", d.iA, phase, PAL.wire, d.danger);
      s += svgResistorH(358, 85, fmt(d.rVal, 0) + "R", d.highEsr ? PAL.err : PAL.warn);
      s += svgFlowPath("M 386 85 L 440 85 L 440 155", d.iA, phase, PAL.sig, false);
      s += svgCapV(440, 160, d.capOpen ? "OPEN" : (fmt(d.cUf, 0) + "uF"), d.capOpen ? PAL.err : PAL.sig);
      s += svgWire(440, 165, 440, 235, PAL.ok, 2.2);
      /* Coil + Flyback Diode */
      if (d.ind) {
        s += svgFlowPath("M 440 85 L 535 85 L 535 120", d.iA, phase, PAL.logic, d.danger);
        s += svgInductorH(563, 120, "COIL L", PAL.logic);
        s += svgWire(591, 120, 591, 235, PAL.ok, 2.2);
        if (d.hasDiode) {
          s += svgWire(535, 165, 591, 165, PAL.ok, 1.8);
          s += svgDiodeV(563, 165, PAL.ok, true);
          s += svgTxt(563, 192, "FLYBACK OK", { anchor: "middle", size: 10, fill: PAL.ok, mono: true });
        } else {
          s += svgTxt(563, 180, "NO DIODE!", { anchor: "middle", size: 10, fill: PAL.err, weight: "700", mono: true });
          s += svgTxt(563, 196, fmt(d.spikeV, 0) + "V SPIKE", { anchor: "middle", size: 10, fill: PAL.err, mono: true });
        }
      }
      s += svgFlowPath("M 591 235 L 110 235", d.iA, phase, PAL.ok, false);
      s += svgGnd(110, 235);
      s += svgProbe("sw", 296, 85, "SW", selProbe, d.danger ? "err" : "warn");
      s += svgProbe("cap", 440, 85, "CAP", selProbe, "sig");
    } else if (t === "mosfet_switch") {
      s += svgTxt(22, 26, "LOW-SIDE N-MOSFET DRIVER", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      s += svgFlowPath("M 420 60 L 420 130", d.iAvg, phase, PAL.warn, d.hot);
      s += svgTxt(420, 48, "+" + fmt(d.vSup, 1) + "V", { anchor: "middle", fill: PAL.warn, size: 12, weight: "700", mono: true });
      s += '<rect x="380" y="75" width="80" height="44" rx="8" fill="' + PAL.card + '" stroke="' + PAL.logic + '" stroke-width="2"/>';
      s += svgTxt(420, 102, "LOAD", { anchor: "middle", size: 12, fill: PAL.text, weight: "700", mono: true });
      if (d.fly) {
        s += svgWire(460, 75, 515, 75, PAL.ok, 1.8) + svgWire(515, 75, 515, 119, PAL.ok, 1.8) + svgWire(515, 119, 460, 119, PAL.ok, 1.8);
        s += svgDiodeV(515, 97, PAL.ok, true);
        s += svgTxt(565, 101, "FLYBACK", { size: 10, fill: PAL.ok, mono: true });
      } else {
        s += svgTxt(540, 101, "NO DIODE!", { size: 10, fill: PAL.err, weight: "700", mono: true });
      }
      /* MOSFET symbol */
      var fetCol = d.region === "SATURATED" ? PAL.ok : (d.region === "CUTOFF" ? PAL.muted : PAL.err);
      s += '<circle cx="415" cy="182" r="34" fill="' + PAL.card + '" stroke="' + fetCol + '" stroke-width="2.2"/>';
      s += svgWire(398, 162, 398, 202, fetCol, 2.5);
      s += svgWire(405, 162, 405, 202, fetCol, 2.5);
      s += svgWire(405, 168, 420, 168, fetCol, 2.2) + svgWire(420, 168, 420, 130, PAL.wire, 2.2);
      s += svgWire(405, 196, 420, 196, fetCol, 2.2) + svgWire(420, 196, 420, 240, PAL.ok, 2.2);
      s += svgWire(398, 182, 230, 182, PAL.sig, 2.2);
      s += svgResistorH(275, 182, "Rg", PAL.sig);
      if (d.pulldown) {
        s += svgWire(325, 182, 325, 240, PAL.ok, 2);
        s += svgResistorV(325, 212, "10k PD", PAL.ok);
        s += svgGnd(325, 240);
      } else {
        s += svgTxt(325, 224, "NO PD!", { anchor: "middle", size: 10, fill: PAL.err, weight: "700", mono: true });
      }
      s += svgGnd(420, 240);
      s += svgTxt(160, 178, "MCU PWM", { anchor: "middle", size: 11, fill: PAL.sig, weight: "700", mono: true });
      s += svgTxt(160, 195, fmt(d.vG, 1) + "V", { anchor: "middle", size: 12, fill: PAL.text, mono: true });
      s += svgTxt(510, 182, d.region, { fill: fetCol, size: 12, weight: "700", mono: true });
      s += svgTxt(510, 200, "P_fet: " + fmt(d.pFet, 2) + " W", { fill: d.pFet > 0.6 ? PAL.err : PAL.muted, size: 11, mono: true });
      s += svgProbe("gate", 355, 182, "GATE", selProbe, d.floating ? "err" : "sig");
      s += svgProbe("drain", 420, 134, "DRAIN", selProbe, d.hot ? "err" : "ok");
    } else if (t === "breadboard_meter") {
      s += svgTxt(22, 26, "BREADBOARD + DIGITAL MULTIMETER", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      /* Breadboard */
      s += '<rect x="52" y="68" width="360" height="205" rx="12" fill="#171721" stroke="' + PAL.borderStrong + '" stroke-width="2"/>';
      s += svgWire(72, 92, 392, 92, d.shortRail ? PAL.err : PAL.warn, 4);
      s += svgWire(72, 248, 392, 248, d.badGnd ? PAL.err : PAL.ok, 4);
      s += svgTxt(76, 84, "+ RAIL (" + (d.pwr ? fmt(d.vSup, 1) + "V" : "OFF") + ")", { fill: d.pwr ? PAL.warn : PAL.muted, size: 10, mono: true });
      s += svgTxt(76, 266, "- GND RAIL", { fill: d.badGnd ? PAL.err : PAL.ok, size: 10, mono: true });
      for (var col = 0; col < 10; col++) {
        var hx = 88 + col * 30;
        for (var row = 0; row < 4; row++) {
          s += '<circle cx="' + hx + '" cy="' + (130 + row * 24) + '" r="3.5" fill="#09090d" stroke="#3f3f52" stroke-width="1"/>';
        }
      }
      s += svgResistorH(225, 154, "DUT", PAL.sig);
      s += svgFlowPath("M 118 92 L 118 154 L 197 154", d.iA, phase, PAL.warn, d.shortRail);
      s += svgFlowPath("M 253 154 L 328 154 L 328 248", d.iA, phase, PAL.ok, d.badGnd);
      /* DMM Body */
      var dCol = toneColor(d.tone);
      s += '<rect x="462" y="54" width="212" height="225" rx="16" fill="#18181f" stroke="' + dCol + '" stroke-width="2.4"/>';
      s += '<rect x="482" y="72" width="172" height="62" rx="8" fill="#0b1512" stroke="#2c3e35" stroke-width="1.5"/>';
      s += svgTxt(568, 108, d.reading, { anchor: "middle", size: 22, fill: dCol, weight: "700", mono: true });
      s += svgTxt(568, 126, d.unit + " | " + d.warnTxt, { anchor: "middle", size: 10, fill: dCol, mono: true });
      s += '<circle cx="568" cy="186" r="34" fill="#101014" stroke="' + PAL.borderStrong + '" stroke-width="2"/>';
      var ang = d.mode === "DCV" ? -0.9 : (d.mode === "OHM" ? -0.2 : (d.mode === "DCA" ? 0.6 : 1.3));
      s += svgWire(568, 186, 568 + Math.sin(ang) * 26, 186 - Math.cos(ang) * 26, PAL.warn, 4);
      s += svgTxt(568, 250, d.mode + " MODE", { anchor: "middle", size: 11, fill: PAL.text, weight: "700", mono: true });
      s += svgProbe("rail", 118, 92, "+RAIL", selProbe, d.shortRail ? "err" : "warn");
      s += svgProbe("gnd", 328, 248, "GND", selProbe, d.badGnd ? "err" : "ok");
    } else if (t === "power_tree") {
      s += svgTxt(22, 26, "ROBOT POWER TREE (" + d.reg.toUpperCase() + ")", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      s += '<rect x="42" y="110" width="110" height="76" rx="10" fill="' + PAL.card + '" stroke="' + (d.revPol ? PAL.err : PAL.warn) + '" stroke-width="2.2"/>';
      s += svgTxt(97, 144, "BATTERY", { anchor: "middle", size: 11, fill: PAL.warn, weight: "700", mono: true });
      s += svgTxt(97, 164, (d.revPol ? "-" : "") + fmt(d.vIn, 1) + " V", { anchor: "middle", size: 13, fill: d.revPol ? PAL.err : PAL.text, mono: true });
      s += svgFlowPath("M 152 148 L 238 148", d.revPol ? 0 : d.iA, phase, d.revPol ? PAL.err : PAL.warn, d.revPol);
      var regCol = d.overheat ? PAL.err : (d.reg === "buck" ? PAL.ok : PAL.warn);
      s += '<rect x="238" y="96" width="160" height="104" rx="12" fill="' + PAL.card + '" stroke="' + regCol + '" stroke-width="2.5"/>';
      s += svgTxt(318, 128, d.reg === "buck" ? "BUCK (SWITCH)" : "LDO (LINEAR)", { anchor: "middle", size: 12, fill: regCol, weight: "700", mono: true });
      s += svgTxt(318, 150, "Loss: " + fmt(d.pLossW, 2) + " W", { anchor: "middle", size: 12, fill: d.overheat ? PAL.err : PAL.text, mono: true });
      s += svgTxt(318, 172, "Eff: " + fmt(d.effPct, 0) + "%", { anchor: "middle", size: 11, fill: PAL.muted, mono: true });
      s += svgFlowPath("M 398 148 L 490 148", d.revPol ? 0 : d.iA, phase, PAL.sig, d.rippleMv > 150);
      var loads = [{ y: 80, label: "MCU 3.3V", c: PAL.sig }, { y: 148, label: "SERVO RAIL", c: PAL.warn }, { y: 216, label: "SENSORS", c: PAL.ok }];
      loads.forEach(function (ld) {
        s += svgWire(490, 148, 490, ld.y, PAL.sig, 2);
        s += svgWire(490, ld.y, 534, ld.y, ld.c, 2);
        s += '<rect x="534" y="' + (ld.y - 22) + '" width="144" height="44" rx="8" fill="' + PAL.card + '" stroke="' + ld.c + '" stroke-width="1.8"/>';
        s += svgTxt(606, ld.y + 4, ld.label, { anchor: "middle", size: 11, fill: PAL.text, weight: "700", mono: true });
      });
      s += svgTxt(448, 250, "Ripple: " + fmt(d.rippleMv, 0) + " mV", { anchor: "middle", size: 11, fill: d.rippleMv > 150 ? PAL.err : PAL.ok, mono: true });
      s += svgProbe("vin", 195, 148, "VIN", selProbe, d.revPol ? "err" : "warn");
      s += svgProbe("v33", 448, 148, "3V3", selProbe, d.rippleMv > 150 ? "err" : "sig");
    } else if (t === "h_bridge") {
      s += svgTxt(22, 26, "H-BRIDGE MOTOR DRIVER", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      var q1 = d.dir === "fwd" || d.shoot;
      var q2 = d.dir === "rev" || d.shoot;
      var q3 = d.dir === "rev" || d.dir === "brake" || d.shoot;
      var q4 = d.dir === "fwd" || d.dir === "brake" || d.shoot;
      s += svgWire(220, 62, 500, 62, PAL.warn, 3) + svgTxt(360, 50, "+VM (" + fmt(d.vSup, 1) + "V)", { anchor: "middle", fill: PAL.warn, size: 11, weight: "700", mono: true });
      s += svgWire(220, 264, 500, 264, PAL.ok, 3) + svgGnd(360, 264);
      var fets = [
        { x: 220, y: 110, id: "Q1 (HS-A)", on: q1 },
        { x: 500, y: 110, id: "Q2 (HS-B)", on: q2 },
        { x: 220, y: 214, id: "Q3 (LS-A)", on: q3 },
        { x: 500, y: 214, id: "Q4 (LS-B)", on: q4 }
      ];
      fets.forEach(function (q) {
        var qc = d.shoot ? PAL.err : (q.on ? PAL.ok : PAL.borderStrong);
        s += '<rect x="' + (q.x - 42) + '" y="' + (q.y - 24) + '" width="84" height="48" rx="8" fill="' + PAL.card + '" stroke="' + qc + '" stroke-width="2.4"/>';
        s += svgTxt(q.x, q.y - 2, q.id, { anchor: "middle", size: 10, fill: q.on ? PAL.text : PAL.muted, weight: "700", mono: true });
        s += svgTxt(q.x, q.y + 14, q.on ? "ON" : "OFF", { anchor: "middle", size: 10, fill: qc, mono: true });
      });
      s += svgWire(220, 62, 220, 86, PAL.warn, 2.2) + svgWire(500, 62, 500, 86, PAL.warn, 2.2);
      s += svgWire(220, 134, 220, 190, d.shoot ? PAL.err : PAL.wire, 2.4) + svgWire(500, 134, 500, 190, d.shoot ? PAL.err : PAL.wire, 2.4);
      s += svgWire(220, 238, 220, 264, PAL.ok, 2.2) + svgWire(500, 238, 500, 264, PAL.ok, 2.2);
      s += svgFlowPath(d.dir === "rev" ? "M 500 162 L 220 162" : "M 220 162 L 500 162", d.iA, phase, d.shoot ? PAL.err : PAL.sig, d.shoot || d.stall);
      var rot = d.rpm > 0 ? (phase * (d.dir === "rev" ? -1 : 1) * d.rpm * 0.4) : 0;
      s += '<circle cx="360" cy="162" r="42" fill="' + PAL.panel + '" stroke="' + (d.shoot || d.stall ? PAL.err : PAL.sig) + '" stroke-width="2.5"/>';
      s += '<g transform="rotate(' + fmt(rot, 1) + ' 360 162)">' + svgWire(330, 162, 390, 162, PAL.ok, 3.5) + svgWire(360, 132, 360, 192, PAL.warn, 3.5) + '</g>';
      s += svgTxt(360, 224, fmt(d.rpm, 0) + " RPM", { anchor: "middle", size: 11, fill: PAL.text, weight: "700", mono: true });
      s += svgProbe("ma", 268, 162, "M_A", selProbe, d.shoot ? "err" : "sig");
      s += svgProbe("mb", 452, 162, "M_B", selProbe, d.shoot ? "err" : "sig");
    } else {
      /* bms_dock */
      s += svgTxt(22, 26, "BMS CELL STACK + CHARGING DOCK", { fill: PAL.sig, size: 12, weight: "700", mono: true });
      var xStart = 70;
      var cw = 52;
      var shown = Math.min(6, d.cells);
      for (var c = 0; c < shown; c++) {
        var cx = xStart + c * (cw + 8);
        var cellBad = d.imbal && c === shown - 1;
        var fillPct = clamp((d.soc - (cellBad ? 32 : 0)) / 100, 0.05, 1);
        var cc = cellBad ? PAL.err : (d.tempC >= 55 ? PAL.err : PAL.ok);
        s += '<rect x="' + cx + '" y="96" width="' + cw + '" height="118" rx="8" fill="' + PAL.card + '" stroke="' + cc + '" stroke-width="2"/>';
        s += '<rect x="' + (cx + 6) + '" y="' + fmt(96 + (1 - fillPct) * 106 + 6, 1) + '" width="' + (cw - 12) + '" height="' + fmt(fillPct * 106, 1) + '" rx="4" fill="' + cc + '" opacity="0.55"/>';
        s += svgTxt(cx + cw / 2, 152, "C" + (c + 1), { anchor: "middle", size: 11, fill: PAL.text, weight: "700", mono: true });
        s += svgTxt(cx + cw / 2, 170, fmt(d.vCellAvg - (cellBad ? 0.31 : 0), 2) + "V", { anchor: "middle", size: 10, fill: cellBad ? PAL.err : PAL.muted, mono: true });
      }
      s += svgFlowPath("M 435 155 L 545 155", d.aligned ? d.iA : 0, phase, d.revDock ? PAL.err : PAL.ok, d.bmsFault);
      s += '<rect x="545" y="102" width="128" height="106" rx="12" fill="' + PAL.card + '" stroke="' + (d.aligned ? PAL.ok : (d.revDock ? PAL.err : PAL.warn)) + '" stroke-width="2.4"/>';
      s += svgTxt(609, 134, "DOCK BASE", { anchor: "middle", size: 11, fill: PAL.text, weight: "700", mono: true });
      s += svgTxt(609, 156, d.docked ? (d.aligned ? "LOCKED" : "MISALIGNED") : "UNDOCKED", { anchor: "middle", size: 11, fill: d.aligned ? PAL.ok : (d.revDock ? PAL.err : PAL.warn), mono: true });
      s += svgTxt(609, 178, "Off: " + fmt(d.offsetMm, 1) + " mm", { anchor: "middle", size: 10, fill: PAL.muted, mono: true });
      s += svgProbe("pack", 435, 155, "PACK+", selProbe, d.bmsFault ? "err" : "sig");
      s += svgProbe("dock", 545, 155, "DOCK", selProbe, d.highR || d.revDock ? "err" : "ok");
      s += svgTxt(360, 268, "Pack " + fmt(d.vPack, 2) + "V | Temp " + fmt(d.tempC, 0) + "C | Net " + fmt(d.netA, 2) + "A", { anchor: "middle", size: 11, fill: d.bmsFault ? PAL.err : PAL.ok, mono: true });
    }

    s += '</svg>';
    return s;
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
      var debMs = clamp(num(state.debounce_ms, 20), 0, 60);
      var pullup = bool(state.pullup, true) && !isFault(state, "floating_pin");
      var useIsr = bool(state.use_isr, true) && !isFault(state, "blocking_delay");
      var missVol = isFault(state, "missing_volatile");
      var rawEdges = pullup ? Math.max(1, Math.round(1 + bounceMs * 0.65)) : 18;
      var cleanEdges = !pullup ? 9 : (debMs >= bounceMs ? 1 : Math.max(2, Math.round((bounceMs - debMs) * 0.35 + 1)));
      var lostEvents = (!useIsr || missVol) ? 2 : 0;
      meters = [
        { k: "Raw Edges", v: String(rawEdges), tone: rawEdges > 2 ? "warn" : "ok" },
        { k: "Clean Count", v: String(cleanEdges), tone: cleanEdges === 1 ? "ok" : "err" },
        { k: "Pin State", v: pullup ? "PULL-UP" : "FLOATING", tone: pullup ? "ok" : "err" },
        { k: "ISR Safety", v: missVol ? "NO VOLATILE" : (useIsr ? "SAFE" : "BLOCKING"), tone: (!useIsr || missVol) ? "err" : "ok" }
      ];
      lanes = [
        { name: "RAW_PIN", color: PAL.warn, pts: [] },
        { name: "DEBOUNCED", color: PAL.ok, pts: [] },
        { name: "ISR_FLAG", color: PAL.sig, pts: [] },
        { name: "MAIN_LOOP", color: PAL.logic, pts: [] }
      ];
      for (i = 0; i < 80; i++) {
        var bEnd = 16 + Math.round(bounceMs * 0.7);
        var rawV = !pullup ? (Math.sin(i * 1.9) > 0 ? 1 : 0) : (i < 16 ? 1 : (i < bEnd ? (i % 2 === 0 ? 0 : 1) : 0));
        var dEnd = 16 + Math.round(debMs * 0.7);
        var clnV = !pullup ? (Math.sin(i * 0.9) > 0.2 ? 1 : 0) : (i < Math.min(dEnd, 60) ? 1 : 0);
        lanes[0].pts.push(rawV);
        lanes[1].pts.push(clnV);
        lanes[2].pts.push((!missVol && useIsr && i >= dEnd && i < dEnd + 4) ? 1 : 0);
        lanes[3].pts.push((useIsr ? (i % 8 === 0) : (i % 24 < 12)) ? 1 : 0);
      }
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
      var clipped = vInA > vRef || isFault(state, "clipping_3v3");
      var vClamp = clamp(vInA, 0, vRef);
      var levels = Math.pow(2, bits) - 1;
      var code = Math.round((vClamp / vRef) * levels);
      var stepMv = (vRef / levels) * 1000;
      var pwmAvgV = (dutyA / 100) * vRef;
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
        { name: "AVG_RC", color: PAL.logic, pts: [] }
      ];
      for (i = 0; i < 80; i++) {
        var an = clamp((vClamp / vRef) + (alias ? 0.14 * Math.sin(i * 1.4) : 0.08 * Math.sin(i * 0.18)), 0, 1);
        lanes[0].pts.push(an);
        lanes[1].pts.push(Math.round(an * Math.min(64, levels)) / Math.min(64, levels));
        var freqCycles = clamp(pwmHz / 250, 2, 16);
        lanes[2].pts.push(((i / 80) * freqCycles) % 1 < (dutyA / 100) ? 1 : 0);
        lanes[3].pts.push((dutyA / 100) + (flicker ? 0.12 * Math.sin(i * 0.45) : 0.02 * Math.sin(i * 1.5)));
      }
      svg = svgOpen(720, 140, "ADC and PWM Pipeline") + svgGrid(720, 140, 24) +
        svgTxt(22, 24, "ADC QUANTIZATION & PWM DUTY SYNTHESIS", { fill: PAL.sig, size: 11, weight: "700", mono: true }) +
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
      var crcOn = bool(state.crc_on, true);
      var term120 = bool(state.term_120, true) && !isFault(state, "no_termination");
      var noPull = isFault(state, "no_pullup");
      var badBaud = isFault(state, "bad_baud");
      var crcFlip = isFault(state, "crc_bitflip");
      var collision = isFault(state, "node_collision");
      var riseNs = pullK * 1e3 * (capPf + cableM * 45) * 1e-12 * 0.847 * 1e9;
      var busOk = !collision && !(proto === "i2c" && (noPull || riseNs > 300)) && !(proto === "uart" && badBaud) && !((proto === "can" || proto === "rs485") && !term120) && !(crcFlip && !crcOn);
      meters = [
        { k: "Protocol", v: proto.toUpperCase() + " " + Math.round(baudK) + "k", tone: "sig" },
        { k: "Rise Time", v: fmt(riseNs, 0) + " ns", tone: (proto === "i2c" && (riseNs > 300 || noPull)) ? "err" : "ok" },
        { k: "Link Health", v: collision ? "COLLISION" : (busOk ? "CLEAN" : "DEGRADED"), tone: busOk ? "ok" : "err" },
        { k: "Integrity", v: crcFlip ? (crcOn ? "CRC CAUGHT" : "CORRUPT!") : (term120 ? "TERM 120R" : "NO TERM"), tone: (crcFlip && !crcOn) || (!term120 && (proto === "can" || proto === "rs485")) ? "err" : "ok" }
      ];
      if (proto === "i2c") {
        lanes = [
          { name: "SCL", color: PAL.warn, pts: [] },
          { name: "SDA", color: PAL.sig, pts: [] },
          { name: "ACK", color: PAL.ok, pts: [] },
          { name: "ERR_FLAG", color: PAL.err, pts: [] }
        ];
        var sdaBits = [1, 0, 1, 0, 1, 1, 0, 0, 0, 1];
        for (i = 0; i < 80; i++) {
          var bIdx = Math.floor(i / 8);
          var subP = (i % 8) / 8;
          var scl = noPull ? 0.08 : (subP > 0.2 && subP < 0.7 ? Math.min(1, (subP - 0.2) * (1200 / Math.max(80, riseNs))) : 0);
          var rawS = noPull ? 0.08 : (sdaBits[bIdx] || 0);
          lanes[0].pts.push(scl);
          lanes[1].pts.push(rawS * (subP < 0.35 ? Math.min(1, subP * (900 / Math.max(80, riseNs))) : 1));
          lanes[2].pts.push((bIdx === 8 && !noPull) ? 1 : 0);
          lanes[3].pts.push((noPull || riseNs > 300 || collision) ? 1 : 0);
        }
      } else if (proto === "spi") {
        lanes = [
          { name: "CS_N", color: PAL.warn, pts: [] },
          { name: "SCLK", color: PAL.sig, pts: [] },
          { name: "MOSI", color: PAL.ok, pts: [] },
          { name: "MISO", color: PAL.logic, pts: [] }
        ];
        for (i = 0; i < 80; i++) {
          var act = i > 8 && i < 72;
          lanes[0].pts.push(act ? 0 : 1);
          lanes[1].pts.push(act ? ((i % 4) < 2 ? 1 : 0) : 0);
          lanes[2].pts.push(act ? (((Math.floor(i / 4)) * 3) % 2) : 0);
          lanes[3].pts.push(act ? ((crcFlip && i > 40) ? 1 : (Math.floor(i / 4) % 2)) : 0);
        }
      } else if (proto === "uart") {
        lanes = [
          { name: "TX_LINE", color: PAL.sig, pts: [] },
          { name: "RX_SAMP", color: badBaud ? PAL.err : PAL.ok, pts: [] },
          { name: "BAUD_ERR", color: PAL.warn, pts: [] },
          { name: "FRAME_OK", color: PAL.logic, pts: [] }
        ];
        var ubits = [1, 0, 1, 0, 1, 1, 0, 0, 1, 1];
        for (i = 0; i < 80; i++) {
          var uIdx = Math.floor(i / 8);
          var rIdx = clamp(Math.floor((i + (badBaud ? 4 : 0)) / 8), 0, 9);
          lanes[0].pts.push(ubits[uIdx]);
          lanes[1].pts.push(ubits[rIdx]);
          lanes[2].pts.push(badBaud ? (i % 6 < 3 ? 1 : 0) : 0);
          lanes[3].pts.push((!badBaud && !crcFlip) ? 1 : 0);
        }
      } else {
        /* can or rs485 differential */
        lanes = [
          { name: proto === "can" ? "CAN_H" : "RS485_A", color: PAL.sig, pts: [] },
          { name: proto === "can" ? "CAN_L" : "RS485_B", color: PAL.warn, pts: [] },
          { name: "DIFF_V", color: PAL.ok, pts: [] },
          { name: "CRC_OK", color: crcFlip && !crcOn ? PAL.err : PAL.logic, pts: [] }
        ];
        for (i = 0; i < 80; i++) {
          var dom = (Math.floor(i / 6) % 2 === 1) ? 1 : 0;
          var ring = !term120 ? Math.sin(i * 1.8) * 0.25 : 0;
          lanes[0].pts.push(clamp(0.5 + dom * 0.35 + ring, 0, 1));
          lanes[1].pts.push(clamp(0.5 - dom * 0.35 - ring, 0, 1));
          lanes[2].pts.push(clamp(dom + ring * 0.6, 0, 1));
          lanes[3].pts.push(crcFlip ? 0 : 1);
        }
      }
      svg = svgOpen(720, 138, "Serial bus topology") + svgGrid(720, 138, 24) +
        svgTxt(22, 24, proto.toUpperCase() + " BUS TOPOLOGY (" + fmt(cableM, 1) + " m)", { fill: PAL.sig, size: 11, weight: "700", mono: true }) +
        '<rect x="44" y="54" width="144" height="54" rx="8" fill="' + PAL.card + '" stroke="' + PAL.sig + '" stroke-width="2"/>' +
        svgTxt(116, 86, "MASTER MCU", { anchor: "middle", size: 11, fill: PAL.text, weight: "700", mono: true }) +
        svgWire(188, 72, 532, 72, proto === "i2c" && noPull ? PAL.err : PAL.sig, 2.2) +
        svgWire(188, 90, 532, 90, !term120 && (proto === "can" || proto === "rs485") ? PAL.err : PAL.warn, 2.2) +
        svgTxt(360, 62, proto === "i2c" ? ("Pull-up " + fmt(pullK, 1) + "k | tr=" + fmt(riseNs, 0) + "ns") : (term120 ? "120R Terminated" : "UNTERMINATED RINGING!"), { anchor: "middle", size: 10, fill: busOk ? PAL.ok : PAL.err, mono: true }) +
        '<rect x="532" y="54" width="144" height="54" rx="8" fill="' + PAL.card + '" stroke="' + (collision ? PAL.err : PAL.ok) + '" stroke-width="2"/>' +
        svgTxt(604, 86, collision ? "BUS CONTEND!" : "NODE / SENSOR", { anchor: "middle", size: 11, fill: collision ? PAL.err : PAL.text, weight: "700", mono: true }) +
        '</svg>';
      summary = proto.toUpperCase() + " " + Math.round(baudK) + "k, tr=" + fmt(riseNs, 0) + "ns, " + (busOk ? "CLEAN" : "FAULT");
    } else if (sub === "rtos_watchdog") {
      var pA = num(state.task_a_prio, 3);
      var pB = num(state.task_b_prio, 1);
      var qLen = Math.max(2, num(state.queue_len, 8));
      var prodHz = Math.max(1, num(state.producer_hz, 40));
      var consHz = Math.max(1, num(state.consumer_hz, 45));
      var wdtMs = Math.max(10, num(state.wdt_ms, 100));
      var stallMs = Math.max(0, num(state.stall_ms, 20));
      var inherit = bool(state.mutex_inherit, true);
      var prioInv = isFault(state, "priority_inversion") && !inherit;
      var qOvf = isFault(state, "queue_overflow") || prodHz > consHz * 1.35;
      var wdtStarve = isFault(state, "wdt_starvation") || stallMs >= wdtMs;
      var stackOvf = isFault(state, "stack_overflow");
      var qFillPct = clamp(qOvf ? 100 : (prodHz / Math.max(1, consHz)) * 65, 5, 100);
      var jitterMs = (prioInv ? 28 : 2.5) + (pB > pA ? 6 : 0) + stallMs * 0.15;
      meters = [
        { k: "Queue Fill", v: fmt(qFillPct, 0) + "% (" + qLen + ")", tone: qOvf ? "err" : (qFillPct > 75 ? "warn" : "ok") },
        { k: "Loop Jitter", v: fmt(jitterMs, 1) + " ms", tone: jitterMs > 12 ? "err" : "ok" },
        { k: "Watchdog", v: wdtStarve ? "RESET!" : "FED OK", tone: wdtStarve ? "err" : "ok" },
        { k: "Stack / Mutex", v: stackOvf ? "OVERFLOW!" : (prioInv ? "INVERSION!" : "SAFE"), tone: stackOvf || prioInv ? "err" : "ok" }
      ];
      lanes = [
        { name: "TASK_A_HI", color: PAL.sig, pts: [] },
        { name: "TASK_B_LO", color: PAL.warn, pts: [] },
        { name: "ISR_TICK", color: PAL.ok, pts: [] },
        { name: "WDT_FEED", color: wdtStarve ? PAL.err : PAL.logic, pts: [] }
      ];
      for (i = 0; i < 80; i++) {
        lanes[0].pts.push((!prioInv && (i % 16 < 6)) ? 1 : 0);
        lanes[1].pts.push((prioInv && i > 14 && i < 62) || (i % 16 >= 6 && i % 16 < 12) ? 1 : 0);
        lanes[2].pts.push((i % 10 === 0) ? 1 : 0);
        lanes[3].pts.push((!wdtStarve && i % 20 === 4) ? 1 : 0);
      }
      svg = svgOpen(720, 140, "RTOS Scheduler") + svgGrid(720, 140, 24) +
        svgTxt(22, 24, "PREEMPTIVE RTOS + WATCHDOG SUPERVISOR", { fill: PAL.sig, size: 11, weight: "700", mono: true }) +
        '<rect x="44" y="50" width="290" height="24" rx="5" fill="#181824" stroke="' + PAL.borderStrong + '"/>' +
        '<rect x="44" y="50" width="' + fmt(qFillPct * 2.9, 1) + '" height="24" rx="5" fill="' + (qOvf ? PAL.err : PAL.ok) + '" opacity="0.7"/>' +
        svgTxt(189, 66, "QUEUE " + fmt(qFillPct, 0) + "%", { anchor: "middle", size: 10, fill: PAL.text, weight: "700", mono: true }) +
        svgTxt(44, 102, "Task A prio=" + pA + " | Task B prio=" + pB + " | Mutex inherit=" + (inherit ? "ON" : "OFF"), { size: 10, fill: prioInv ? PAL.err : PAL.muted, mono: true }) +
        '<rect x="420" y="48" width="256" height="62" rx="10" fill="' + PAL.card + '" stroke="' + (wdtStarve || stackOvf ? PAL.err : PAL.ok) + '" stroke-width="2"/>' +
        svgTxt(548, 74, wdtStarve ? "WATCHDOG RESET" : "WATCHDOG ARMED", { anchor: "middle", size: 11, fill: wdtStarve ? PAL.err : PAL.ok, weight: "700", mono: true }) +
        svgTxt(548, 94, "Stall " + fmt(stallMs, 0) + "ms / WDT " + fmt(wdtMs, 0) + "ms", { anchor: "middle", size: 10, fill: PAL.muted, mono: true }) +
        '</svg>';
      summary = "RTOS q=" + fmt(qFillPct, 0) + "%, jitter=" + fmt(jitterMs, 1) + "ms, WDT=" + (wdtStarve ? "RESET" : "OK");
    } else {
      /* ota_ble_fsm */
      var rssi = num(state.rssi_dbm, -62);
      var signed = bool(state.signed_fw, true) && !isFault(state, "bad_signature");
      var selfOk = bool(state.self_test_pass, true) && !isFault(state, "boot_loop");
      var dropLink = isFault(state, "drop_link") || rssi < -88;
      var staleCmd = isFault(state, "stale_cmd");
      var activeState = "IDLE";
      var marginDb = rssi - (-90);
      if (staleCmd) activeState = "SAFE_STOP";
      else if (dropLink) activeState = "ROLLBACK";
      else if (!signed) activeState = "SAFE_STOP";
      else if (!selfOk) activeState = "ROLLBACK";
      else if (num(state.action_btn, 0) % 5 === 1) activeState = "VERIFY";
      else if (num(state.action_btn, 0) % 5 === 2) activeState = "FLASH_B";
      else if (num(state.action_btn, 0) % 5 === 3) activeState = "BOOT_TEST";
      else activeState = "COMMIT";
      meters = [
        { k: "FSM State", v: activeState, tone: activeState === "COMMIT" ? "ok" : (activeState === "ROLLBACK" || activeState === "SAFE_STOP" ? "err" : "sig") },
        { k: "Link Margin", v: fmt(marginDb, 0) + " dB", tone: marginDb < 6 ? "err" : (marginDb < 14 ? "warn" : "ok") },
        { k: "Signature", v: signed ? "ED25519 OK" : "INVALID!", tone: signed ? "ok" : "err" },
        { k: "Self-Test", v: selfOk ? "PASS" : "ROLLBACK", tone: selfOk ? "ok" : "err" }
      ];
      lanes = [
        { name: "BLE_RSSI", color: dropLink ? PAL.err : PAL.sig, pts: [] },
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
      svg = svgOpen(720, 162, "OTA BLE Finite State Machine") + svgGrid(720, 162, 24) +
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

    return { sub: sub, meters: meters, probes: probes, lanes: lanes, svg: svg, summary: summary };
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
    var thinPwr = isFault(state, "thin_power_trace") || traceW < 0.4;
    var coldSolder = isFault(state, "cold_solder");
    var short3v3 = isFault(state, "short_3v3_gnd");
    var bodge = rev === "B" || isFault(state, "bodge_wire");

    /* IPC-2221 external layer approx (1 oz Cu = 1.378 mil, dT = 10C) */
    var areaMil2 = (traceW / 0.0254) * 1.378;
    var iCapA = 0.048 * Math.pow(10, 0.44) * Math.pow(Math.max(1, areaMil2), 0.725);
    var dT = Math.pow(2.0 / (0.048 * Math.pow(Math.max(1, areaMil2), 0.725)), 1 / 0.44);
    var rippleMv = (short3v3 ? 420 : (decapOk ? 32 : 210)) + (splitGnd ? 85 : 0);
    var drcCount = (rfViol ? 1 : 0) + (splitGnd ? 1 : 0) + (!decapOk ? 1 : 0) + (thinPwr ? 1 : 0) + (coldSolder ? 1 : 0) + (short3v3 ? 1 : 0);
    var meters = [
      { k: "Trace I Cap", v: fmt(iCapA, 2) + " A", tone: thinPwr ? "err" : "ok" },
      { k: "dT @ 2A", v: fmt(clamp(dT, 1, 180), 0) + " C", tone: dT > 25 ? "err" : (dT > 12 ? "warn" : "ok") },
      { k: "Rail Ripple", v: fmt(rippleMv, 0) + " mV", tone: rippleMv > 120 ? "err" : "ok" },
      { k: "DRC Errors", v: drcCount + (drcCount === 0 ? " CLEAN" : " FAIL"), tone: drcCount === 0 ? "ok" : "err" }
    ];
    var selNet = str(state.selected_net, "");
    var probes = {
      TP1: { label: "TP1 (+12V)", v: "12.02 V", i: "1.45 A", p: "17.4 W", note: thinPwr ? "Thin trace drops voltage under peak current!" : "Screw terminal input rail" },
      TP2: { label: "TP2 (+5V)", v: "5.01 V", i: "0.85 A", p: "4.3 W", note: "Buck regulator output rail" },
      TP3: { label: "TP3 (+3V3)", v: short3v3 ? "0.24 V" : "3.29 V", i: short3v3 ? "1.90 A" : "0.24 A", p: fmt(short3v3 ? 0.45 : 0.79, 2) + " W", note: short3v3 ? "SHORT TO GND detected!" : (!decapOk ? "Missing decoupling cap raises switching ripple" : "Clean ESP32 supply") },
      TP4: { label: "TP4 (GND)", v: splitGnd ? "0.18 V" : "0.00 V", i: "1.45 A", p: "0.0 W", note: splitGnd ? "Split GND plane forces long EMI return loop!" : "Solid B.Cu reference plane" },
      TP5: { label: "TP5 (PWM_M1)", v: "3.30 Vpp", i: "0.01 A", p: "0.03 W", note: "Gate drive output to MOSFET driver" }
    };
    var scope = {
      title: "PCB RAIL " + (selNet || "+3V3"),
      ch1Lbl: "CH1 V_dc",
      ch2Lbl: "CH2 Ripple",
      ch1: [], ch2: [],
      min1: short3v3 ? 0 : 2.8, max1: 3.8,
      min2: -0.35, max2: 0.35
    };
    for (var i = 0; i < 80; i++) {
      var rp = (Math.sin(i * 0.65) * 0.6 + Math.cos(i * 1.7) * 0.4) * (rippleMv / 1000);
      scope.ch1.push((short3v3 ? 0.24 : 3.3) + rp);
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

  /* ---------------- CORE 4: Control Arena (PID / Rover / SIL CI) ---------------- */

  function computePid(state) {
    var kp = clamp(num(state.kp, 0.9), 0, 8);
    var ki = clamp(num(state.ki, 0.4), 0, 8);
    var kd = clamp(num(state.kd, 0.08), 0, 2);
    var target = clamp(num(state.target_rpm, 100), 10, 300);
    var loadStep = clamp(num(state.load_step, 15), 0, 80);
    var cpr = Math.max(12, num(state.encoder_cpr, 400));
    var dtMs = clamp(num(state.dt_ms, 20), 5, 100);
    var noAw = isFault(state, "no_antiwindup");
    var encMiss = isFault(state, "encoder_miss");
    var highLat = isFault(state, "high_latency");
    var invDir = isFault(state, "inverted_dir");

    var dt = dtMs / 1000;
    var steps = Math.max(40, Math.round(3.0 / dt));
    var delaySteps = highLat ? Math.max(1, Math.round(0.14 / dt)) : 0;
    var rpm = 0;
    var integ = 0;
    var prevErr = target;
    var uHist = [];
    var tgtArr = [];
    var rpmArr = [];
    var pwmArr = [];
    var maxRpm = 0;
    var riseTime = null;
    var settleIdx = 0;
    var quant = target / Math.max(8, cpr / 6);

    for (var k = 0; k < steps; k++) {
      var t = k * dt;
      var meas = encMiss && k % 9 === 0 ? rpm * 0.55 : Math.round(rpm / Math.max(0.01, quant)) * quant;
      var err = (target - meas) * (invDir ? -1 : 1);
      var rawI = integ + err * dt;
      var deriv = (err - prevErr) / dt;
      prevErr = err;
      var uRaw = kp * err + ki * rawI + kd * deriv;
      var uSat = clamp(uRaw, 0, 250);
      if (noAw || (uRaw === uSat)) integ = clamp(rawI, -200, 200);
      uHist.push(uSat);
      var uEff = k >= delaySteps ? uHist[k - delaySteps] : 0;
      var dist = t > 1.5 ? loadStep : 0;
      var acc = (uEff * 1.45 - rpm * 1.2 - dist) * 2.2;
      rpm = clamp(rpm + acc * dt, -60, target * 2.2);
      tgtArr.push(target);
      rpmArr.push(rpm);
      pwmArr.push(uSat / 250 * 100);
      if (rpm > maxRpm) maxRpm = rpm;
      if (riseTime === null && rpm >= target * 0.9) riseTime = t;
      if (Math.abs(rpm - target) > target * 0.05) settleIdx = k;
    }

    var overshoot = Math.max(0, ((maxRpm - target) / target) * 100);
    var settleS = settleIdx * dt;
    var ssErr = Math.abs(target - rpmArr[rpmArr.length - 1]);
    var stable = !invDir && overshoot < 35 && ssErr < target * 0.12 && settleS < 2.9;
    var meters = [
      { k: "Rise Time", v: riseTime === null ? ">3.0 s" : fmt(riseTime, 2) + " s", tone: riseTime !== null && riseTime < 1.0 ? "ok" : "warn" },
      { k: "Overshoot", v: fmt(overshoot, 1) + "%", tone: overshoot > 25 ? "err" : (overshoot > 12 ? "warn" : "ok") },
      { k: "Settling", v: fmt(settleS, 2) + " s", tone: settleS > 2.4 ? "err" : "ok" },
      { k: "Steady Err", v: fmt(ssErr, 1) + " RPM", tone: stable ? "ok" : "err" }
    ];
    return {
      meters: meters,
      tgt: tgtArr, rpm: rpmArr, pwm: pwmArr,
      maxRpm: Math.max(target * 1.5, maxRpm * 1.1),
      stable: stable,
      summary: "PID Kp=" + fmt(kp, 2) + " Ki=" + fmt(ki, 2) + " Kd=" + fmt(kd, 2) + ", OS=" + fmt(overshoot, 1) + "%, err=" + fmt(ssErr, 1)
    };
  }

  function renderPidCanvas(canvas, res) {
    var s = sizeCanvas(canvas, 640, 270);
    if (!s) return;
    var ctx = s.ctx;
    var w = s.w;
    var h = s.h;
    drawScopeGrid(ctx, w, h, "PID STEP RESPONSE (3.0 s)", "TARGET/RPM", "PWM %");
    var maxY = res.maxRpm;
    /* Dashed target */
    ctx.save();
    ctx.setLineDash([6, 5]);
    plotWave(ctx, res.tgt, PAL.warn, w, h, 0, maxY, 1.6);
    ctx.restore();
    /* Actual RPM */
    plotWave(ctx, res.rpm, res.stable ? PAL.ok : PAL.err, w, h, 0, maxY, 2.4);
    /* PWM control effort */
    plotWave(ctx, res.pwm, PAL.sig, w, h, 0, 120, 1.4);

    ctx.font = "700 11px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = res.stable ? PAL.ok : PAL.err;
    ctx.fillText(res.stable ? "STABLE" : "UNSTABLE / TUNE", 10, h - 10);
  }

  function computeSimCi(state) {
    var friction = clamp(num(state.friction, 0.7), 0.1, 1.5);
    var latency = clamp(num(state.latency_ms, 25), 0, 250);
    var noise = clamp(num(state.noise_level, 0.15), 0, 1);
    var fRate = clamp(num(state.fault_rate, 0.05), 0, 0.6);
    var runs = clamp(Math.round(num(state.runs_count, 32)), 8, 80);
    var gap = clamp(num(state.sim_to_real_gap, 0.12), 0, 1);
    var seed = num(state.run_suite_btn, 0) + (isFault(state, "stale_seed") ? 99 : 1);
    var rng = seededRand(seed * 73 + 17);
    var dropFric = isFault(state, "high_friction_drop");
    var senDrop = isFault(state, "sensor_dropout");
    var pktLoss = isFault(state, "packet_loss");
    var results = [];
    var lats = [];
    var drifts = [];
    var passes = 0;

    for (var i = 0; i < runs; i++) {
      var lat = latency * (0.75 + rng() * 0.65) + (pktLoss ? 90 * rng() : 0);
      var drf = (noise * 14 + gap * 18 + (dropFric ? 16 : 0) + (senDrop ? 12 : 0)) * (0.5 + rng());
      var failP = clamp(fRate + (friction < 0.35 ? 0.25 : 0) + (lat > 120 ? 0.35 : 0) + (senDrop ? 0.22 : 0) + (gap > 0.4 ? 0.2 : 0), 0, 0.95);
      var ok = rng() >= failP && lat < 180 && drf < 42;
      if (ok) passes++;
      results.push({ ok: ok, lat: lat, drift: drf });
      lats.push(lat);
      drifts.push(drf);
    }
    lats.sort(function (a, b) { return a - b; });
    var passPct = (passes / runs) * 100;
    var p95Lat = lats[Math.min(lats.length - 1, Math.floor(lats.length * 0.95))];
    var meanDrift = drifts.reduce(function (a, b) { return a + b; }, 0) / runs;
    var gatePass = passPct >= 90;
    return {
      runs: runs, results: results, passPct: passPct, p95Lat: p95Lat, meanDrift: meanDrift, gatePass: gatePass,
      meters: [
        { k: "Pass Rate", v: fmt(passPct, 1) + "%", tone: gatePass ? "ok" : (passPct >= 70 ? "warn" : "err") },
        { k: "P95 Latency", v: fmt(p95Lat, 0) + " ms", tone: p95Lat > 110 ? "err" : "ok" },
        { k: "Mean Drift", v: fmt(meanDrift, 1) + " cm", tone: meanDrift > 22 ? "err" : "sig" },
        { k: "CI Gate", v: gatePass ? "PASS >=90%" : "FAIL", tone: gatePass ? "ok" : "err" }
      ],
      summary: "SIL CI " + fmt(passPct, 1) + "% (" + passes + "/" + runs + "), P95=" + fmt(p95Lat, 0) + "ms, drift=" + fmt(meanDrift, 1) + "cm"
    };
  }

  function renderSimCiCanvas(canvas, res) {
    var s = sizeCanvas(canvas, 640, 270);
    if (!s) return;
    var ctx = s.ctx;
    var w = s.w;
    var h = s.h;
    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.font = "700 11px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = PAL.sig;
    ctx.fillText("MONTE-CARLO SIL/HIL SUITE (" + res.runs + " EPISODES)", 12, 20);

    var barTop = 36;
    var barH = 128;
    var padX = 14;
    var bw = (w - padX * 2) / res.runs;
    res.results.forEach(function (r, idx) {
      var x = padX + idx * bw;
      var frac = clamp(r.lat / 200, 0.14, 1);
      var bh = frac * barH;
      ctx.fillStyle = r.ok ? PAL.ok : PAL.err;
      ctx.fillRect(x + 1, barTop + barH - bh, Math.max(2, bw - 2), bh);
    });

    /* Sim-to-real distribution curves */
    var curveTop = 186;
    var curveH = 66;
    ctx.strokeStyle = PAL.borderStrong;
    ctx.strokeRect(padX, curveTop, w - padX * 2, curveH);
    ctx.fillStyle = PAL.muted;
    ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("SIM (blue) vs REAL (amber) DRIFT DISTRIBUTION", padX + 6, curveTop + 12);

    var simPts = [];
    var realPts = [];
    for (var i = 0; i < 60; i++) {
      var u = i / 59;
      simPts.push(Math.exp(-Math.pow((u - 0.35) / 0.14, 2)));
      realPts.push(Math.exp(-Math.pow((u - clamp(0.35 + res.meanDrift / 80, 0.35, 0.85)) / 0.18, 2)));
    }
    ctx.strokeStyle = PAL.sig;
    ctx.lineWidth = 2;
    ctx.beginPath();
    simPts.forEach(function (v, idx) {
      var x = padX + (idx / 59) * (w - padX * 2);
      var y = curveTop + curveH - 6 - v * (curveH - 22);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.strokeStyle = PAL.warn;
    ctx.beginPath();
    realPts.forEach(function (v, idx) {
      var x = padX + (idx / 59) * (w - padX * 2);
      var y = curveTop + curveH - 6 - v * (curveH - 22);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  function createRoverState() {
    return {
      x: 110, y: 150, th: 0,
      ox: 110, oy: 150, oth: 0,
      wpX: 520, wpY: 130,
      trail: [{ x: 110, y: 150 }],
      otrail: [{ x: 110, y: 150 }],
      dynX: 340, dynY: 95, dynDir: 1,
      obs: [
        { x: 240, y: 78, w: 48, h: 90 },
        { x: 390, y: 165, w: 56, h: 72 }
      ],
      dock: { x: 560, y: 135, r: 24 }
    };
  }

  function stepRover(rover, state, dt) {
    var vCmd = clamp(num(state.v_cmd, 0.4), -1.0, 1.0) * 60;
    var wCmd = clamp(num(state.w_cmd, 0.0), -2.5, 2.5);
    var noise = clamp(num(state.sensor_noise, 0.08), 0, 1);
    var bias = num(state.odom_bias, 0.05);
    var navMode = str(state.nav_mode, "manual");
    var slip = isFault(state, "wheel_slip");
    var imuDrift = isFault(state, "imu_drift");
    var obsBlock = isFault(state, "obstacle_block");

    var targetPosX = navMode === "dock" ? rover.dock.x : rover.wpX;
    var goalY = navMode === "dock" ? rover.dock.y : rover.wpY;
    var v = vCmd;
    var w = wCmd;
    if (navMode === "astar" || navMode === "dock") {
      var dx = targetPosX - rover.x;
      var dy = goalY - rover.y;
      var dist = Math.hypot(dx, dy);
      var ang = Math.atan2(dy, dx);
      var dAng = Math.atan2(Math.sin(ang - rover.th), Math.cos(ang - rover.th));
      w = clamp(dAng * 2.4, -2.0, 2.0);
      v = dist < 12 ? 0 : clamp(dist * 0.8, 12, 65);
    }

    var vTrue = v * (slip ? 0.55 : 1);
    rover.th += (w + (imuDrift ? 0.25 : 0)) * dt;
    var nx = clamp(rover.x + Math.cos(rover.th) * vTrue * dt, 24, 616);
    var ny = clamp(rover.y + Math.sin(rover.th) * vTrue * dt, 24, 246);
    var blocked = false;
    rover.obs.forEach(function (o) {
      if (nx > o.x - 14 && nx < o.x + o.w + 14 && ny > o.y - 14 && ny < o.y + o.h + 14) blocked = true;
    });
    if (!blocked) { rover.x = nx; rover.y = ny; }

    /* Odom drift pose */
    rover.oth += (w + bias * 0.4 + (imuDrift ? 0.45 : 0)) * dt;
    rover.ox = clamp(rover.ox + Math.cos(rover.oth) * v * dt * (1 + noise * 0.15), 24, 616);
    rover.oy = clamp(rover.oy + Math.sin(rover.oth) * v * dt * (1 + noise * 0.15), 24, 246);

    if (obsBlock) {
      rover.dynY += rover.dynDir * 44 * dt;
      if (rover.dynY < 45 || rover.dynY > 225) rover.dynDir *= -1;
    }

    if (rover.trail.length === 0 || Math.hypot(rover.x - rover.trail[rover.trail.length - 1].x, rover.y - rover.trail[rover.trail.length - 1].y) > 6) {
      rover.trail.push({ x: rover.x, y: rover.y });
      rover.otrail.push({ x: rover.ox, y: rover.oy });
      if (rover.trail.length > 90) { rover.trail.shift(); rover.otrail.shift(); }
    }
  }

  function renderRoverCanvas(canvas, rover, state) {
    var s = sizeCanvas(canvas, 640, 270);
    if (!s) return null;
    var ctx = s.ctx;
    var w = s.w;
    var h = s.h;
    var sx = w / 640;
    var sy = h / 270;

    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, w, h);

    /* A* occupancy grid */
    ctx.strokeStyle = "#14141d";
    ctx.lineWidth = 1;
    var gx;
    for (gx = 0; gx <= 640; gx += 32) { ctx.beginPath(); ctx.moveTo(gx * sx, 0); ctx.lineTo(gx * sx, h); ctx.stroke(); }
    for (var gy = 0; gy <= 270; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy * sy); ctx.lineTo(w, gy * sy); ctx.stroke(); }

    var ekfOn = bool(state.ekf_enabled, true);
    var rays = clamp(Math.round(num(state.lidar_rays, 24)), 8, 60);
    var navMode = str(state.nav_mode, "manual");
    var staleTf = isFault(state, "stale_tf");
    var staleScan = isFault(state, "stale_scan");
    var qosOk = bool(state.qos_reliable, true) && !isFault(state, "qos_mismatch");
    var obsBlock = isFault(state, "obstacle_block");

    /* Obstacles */
    ctx.fillStyle = "#1e1e2c";
    ctx.strokeStyle = PAL.borderStrong;
    rover.obs.forEach(function (o) {
      ctx.fillRect(o.x * sx, o.y * sy, o.w * sx, o.h * sy);
      ctx.strokeRect(o.x * sx, o.y * sy, o.w * sx, o.h * sy);
    });
    if (obsBlock) {
      ctx.fillStyle = "rgba(248,113,113,0.3)";
      ctx.strokeStyle = PAL.err;
      ctx.fillRect((rover.dynX - 18) * sx, (rover.dynY - 18) * sy, 36 * sx, 36 * sy);
      ctx.strokeRect((rover.dynX - 18) * sx, (rover.dynY - 18) * sy, 36 * sx, 36 * sy);
    }

    /* Dock station */
    ctx.strokeStyle = PAL.ok;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(rover.dock.x * sx, rover.dock.y * sy, 18 * sx, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = PAL.ok;
    ctx.font = "700 10px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("DOCK", (rover.dock.x - 14) * sx, (rover.dock.y - 22) * sy);

    /* Planned path */
    if (navMode === "astar" || navMode === "dock") {
      var tx = navMode === "dock" ? rover.dock.x : rover.wpX;
      var ty = navMode === "dock" ? rover.dock.y : rover.wpY;
      ctx.strokeStyle = PAL.sig;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(rover.x * sx, rover.y * sy);
      ctx.lineTo(((rover.x + tx) * 0.5) * sx, Math.min(rover.y, ty) * sy);
      ctx.lineTo(tx * sx, ty * sy);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    /* Waypoint marker */
    ctx.strokeStyle = PAL.warn;
    ctx.beginPath(); ctx.arc(rover.wpX * sx, rover.wpY * sy, 6, 0, Math.PI * 2); ctx.stroke();

    /* Trails */
    ctx.strokeStyle = "rgba(251,191,36,0.45)";
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    rover.otrail.forEach(function (p, i) { if (i === 0) ctx.moveTo(p.x * sx, p.y * sy); else ctx.lineTo(p.x * sx, p.y * sy); });
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = PAL.ok;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    rover.trail.forEach(function (p, i) { if (i === 0) ctx.moveTo(p.x * sx, p.y * sy); else ctx.lineTo(p.x * sx, p.y * sy); });
    ctx.stroke();

    /* LiDAR rays */
    if (!staleScan) {
      ctx.strokeStyle = "rgba(74,222,128,0.28)";
      ctx.lineWidth = 1;
      for (var r = 0; r < rays; r++) {
        var ang = rover.th - 1.3 + (r / Math.max(1, rays - 1)) * 2.6;
        var hit = 120;
        for (var step = 10; step < 120; step += 6) {
          var rx = rover.x + Math.cos(ang) * step;
          var ry = rover.y + Math.sin(ang) * step;
          if (rx < 0 || rx > 640 || ry < 0 || ry > 270) { hit = step; break; }
          var b = false;
          rover.obs.forEach(function (o) { if (rx > o.x && rx < o.x + o.w && ry > o.y && ry < o.y + o.h) b = true; });
          if (obsBlock && Math.hypot(rx - rover.dynX, ry - rover.dynY) < 20) b = true;
          if (b) { hit = step; break; }
        }
        ctx.beginPath();
        ctx.moveTo(rover.x * sx, rover.y * sy);
        ctx.lineTo((rover.x + Math.cos(ang) * hit) * sx, (rover.y + Math.sin(ang) * hit) * sy);
        ctx.stroke();
      }
    }

    /* EKF Covariance ellipse */
    var errDist = Math.hypot(rover.x - rover.ox, rover.y - rover.oy);
    if (ekfOn) {
      ctx.fillStyle = "rgba(96,165,250,0.16)";
      ctx.strokeStyle = PAL.sig;
      ctx.beginPath();
      ctx.ellipse(rover.x * sx, rover.y * sy, (18 + errDist * 0.15) * sx, (14 + errDist * 0.12) * sy, rover.th, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    /* Rover chassis */
    ctx.save();
    ctx.translate(rover.x * sx, rover.y * sy);
    ctx.rotate(rover.th);
    ctx.fillStyle = "#181822";
    ctx.strokeStyle = staleTf || !qosOk ? PAL.err : PAL.sig;
    ctx.lineWidth = 2;
    ctx.fillRect(-14, -10, 28, 20);
    ctx.strokeRect(-14, -10, 28, 20);
    ctx.fillStyle = PAL.ok;
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(4, -6); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
    ctx.restore();

    if (staleTf || !qosOk || staleScan) {
      ctx.fillStyle = PAL.err;
      ctx.font = "700 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(staleTf ? "STALE TF TREE" : (!qosOk ? "QOS MISMATCH" : "STALE LIDAR SCAN"), 12, 18);
    }

    return {
      errCm: errDist * 0.5,
      distDock: Math.hypot(rover.dock.x - rover.x, rover.dock.y - rover.y) * 0.5,
      meters: [
        { k: "Pose Error", v: fmt(errDist * 0.5, 1) + " cm", tone: ekfOn && errDist < 30 ? "ok" : "warn" },
        { k: "Dock Dist", v: fmt(Math.hypot(rover.dock.x - rover.x, rover.dock.y - rover.y) * 0.5, 0) + " cm", tone: "sig" },
        { k: "LiDAR / QoS", v: staleScan ? "STALE" : (qosOk ? rays + " rays" : "QOS ERR"), tone: staleScan || !qosOk ? "err" : "ok" },
        { k: "Mode / EKF", v: navMode.toUpperCase() + (ekfOn ? " +EKF" : ""), tone: staleTf ? "err" : "ok" }
      ],
      summary: "Rover (" + fmt(rover.x, 0) + "," + fmt(rover.y, 0) + ") err=" + fmt(errDist * 0.5, 1) + "cm, mode=" + navMode
    };
  }

  /* ---------------- CORE 5: Vision, 2-DOF Arm IK & LLM Safety Gate ---------------- */

  function computeOptics(state) {
    var focal = clamp(num(state.focal_mm, 4.0), 1.5, 16);
    var baseline = clamp(num(state.baseline_cm, 6.0), 2, 20);
    var disparity = clamp(num(state.disparity_px, 18), 2, 120);
    var lighting = clamp(num(state.lighting, 0.75), 0.1, 1.2);
    var confThresh = clamp(num(state.conf_thresh, 0.6), 0.1, 0.98);
    var prec = str(state.precision, "fp16");
    var staleMs = num(state.stale_ms, 45) + (isFault(state, "stale_frame") ? 260 : 0);
    var blur = isFault(state, "blur_lens");

    var zM = (focal * (baseline * 10) * 6.4) / Math.max(1, disparity * 100);
    var zErrCm = Math.max(0.5, (zM * zM) / Math.max(0.2, focal * baseline) * 18) * (blur ? 2.4 : 1);
    var fps = prec === "int8" ? 68 : (prec === "fp16" ? 42 : 17);
    var conf = clamp(lighting * 0.92 - (blur ? 0.34 : 0), 0.1, 0.99);
    var detected = conf >= confThresh && staleMs <= 200;
    return {
      focal: focal, baseline: baseline, zM: zM, zErrCm: zErrCm, fps: fps, conf: conf,
      lighting: lighting, confThresh: confThresh, staleMs: staleMs, blur: blur, detected: detected, prec: prec,
      meters: [
        { k: "Depth Z", v: fmt(zM, 2) + " m", tone: "sig" },
        { k: "Depth Err", v: "+/-" + fmt(zErrCm, 1) + " cm", tone: zErrCm > 10 ? "err" : "ok" },
        { k: "Speed / Conf", v: fps + " FPS | " + fmt(conf, 2), tone: detected ? "ok" : "warn" },
        { k: "Frame Age", v: fmt(staleMs, 0) + " ms", tone: staleMs > 200 ? "err" : "ok" }
      ],
      summary: "Optics Z=" + fmt(zM, 2) + "m +/-" + fmt(zErrCm, 1) + "cm, " + prec + " " + fps + "FPS, conf=" + fmt(conf, 2)
    };
  }

  function renderOpticsCanvas(canvas, res) {
    var s = sizeCanvas(canvas, 640, 270);
    if (!s) return;
    var ctx = s.ctx;
    var w = s.w;
    var h = s.h;
    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, w, h);

    /* Left: Camera ray diagram */
    var lx = 44;
    var ly = h * 0.5;
    ctx.strokeStyle = PAL.sig;
    ctx.lineWidth = 2;
    ctx.strokeRect(lx, ly - 24, 16, 48);
    ctx.strokeStyle = "rgba(96,165,250,0.45)";
    ctx.beginPath(); ctx.moveTo(lx + 16, ly); ctx.lineTo(w * 0.44, 48); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx + 16, ly); ctx.lineTo(w * 0.44, h - 48); ctx.stroke();
    ctx.fillStyle = PAL.warn;
    ctx.fillRect(w * 0.34, ly - 20, 24, 40);
    ctx.fillStyle = PAL.muted;
    ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("f=" + fmt(res.focal, 1) + "mm | B=" + fmt(res.baseline, 1) + "cm", 16, 22);
    ctx.fillText("Z=" + fmt(res.zM, 2) + "m", w * 0.32, ly + 36);

    /* Right: Camera Frame + Mask Preview */
    var fx = w * 0.48;
    var fy = 26;
    var fw = w * 0.48;
    var fh = h - 52;
    var shade = Math.round(clamp(res.lighting * 45, 10, 62));
    ctx.fillStyle = "rgb(" + shade + "," + shade + "," + (shade + 10) + ")";
    ctx.fillRect(fx, fy, fw, fh);
    ctx.strokeStyle = res.staleMs > 200 ? PAL.err : PAL.borderStrong;
    ctx.strokeRect(fx, fy, fw, fh);

    /* Split binary mask hint on right half of frame */
    ctx.fillStyle = "#08080c";
    ctx.fillRect(fx + fw * 0.55, fy + 1, fw * 0.45 - 1, fh - 2);
    ctx.fillStyle = PAL.muted;
    ctx.fillText("RGB PREVIEW", fx + 8, fy + 14);
    ctx.fillText("MASK", fx + fw * 0.58, fy + 14);

    /* Bright target object */
    var rObj = res.blur ? 26 : 18;
    var ox = fx + fw * 0.27;
    var oy = fy + fh * 0.54;
    ctx.fillStyle = res.blur ? "rgba(251,191,36,0.45)" : PAL.warn;
    ctx.beginPath(); ctx.arc(ox, oy, rObj, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(fx + fw * 0.77, oy, res.blur ? 22 : 17, 0, Math.PI * 2); ctx.fill();

    if (res.detected) {
      ctx.strokeStyle = PAL.ok;
      ctx.lineWidth = 2;
      ctx.strokeRect(ox - 26, oy - 26, 52, 52);
      ctx.fillStyle = PAL.ok;
      ctx.fillText("TARGET " + fmt(res.conf, 2), ox - 28, oy - 32);
    }
    if (res.staleMs > 200) {
      ctx.fillStyle = "rgba(248,113,113,0.25)";
      ctx.fillRect(fx, fy, fw, fh);
      ctx.fillStyle = PAL.err;
      ctx.font = "700 13px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText("STALE FRAME (" + fmt(res.staleMs, 0) + "ms)", fx + 24, fy + fh * 0.5);
    }
  }

  function computeArmIk(state) {
    var l1 = clamp(num(state.l1_mm !== undefined ? state.l1_mm : state.l1, 140), 40, 260);
    var l2 = clamp(num(state.l2_mm !== undefined ? state.l2_mm : state.l2, 120), 40, 240);
    var tx = num(state.target_x, 160);
    var ty = num(state.target_y, 120);
    var elbowUp = bool(state.elbow_up, false);
    var payloadKg = state.payload_g !== undefined ? Math.max(0, num(state.payload_g, 200)) / 1000 : Math.max(0, num(state.payload_kg, 0.2));
    var handEye = Math.max(0, num(state.hand_eye_err_mm, 0));
    var obsOn = bool(state.obstacle_on, false) || isFault(state, "collision_box");
    var gx = tx + handEye * 0.5;
    var gy = ty - handEye * 0.35;
    var dist = Math.hypot(gx, gy);
    var rMax = l1 + l2;
    var rMin = Math.abs(l1 - l2);
    var reachable = dist <= rMax && dist >= rMin;
    var dClamp = clamp(dist, rMin + 0.01, rMax - 0.01);
    var cosQ2 = clamp((dClamp * dClamp - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1);
    var q2 = elbowUp ? Math.acos(cosQ2) : -Math.acos(cosQ2);
    var q1 = Math.atan2(gy, gx) - Math.atan2(l2 * Math.sin(q2), l1 + l2 * Math.cos(q2));
    var ex = Math.cos(q1) * l1;
    var ey = Math.sin(q1) * l1;
    var wx = ex + Math.cos(q1 + q2) * l2;
    var wy = ey + Math.sin(q1 + q2) * l2;
    var box = { x: 85, y: 120, w: 50, h: 42 };
    var hitObs = obsOn && wx >= box.x && wx <= box.x + box.w && wy >= box.y - box.h && wy <= box.y;
    var torqueNm = (payloadKg + 0.12) * 9.81 * (dClamp / 1000);
    return {
      l1: l1, l2: l2, tx: tx, ty: ty, gx: gx, gy: gy, ex: ex, ey: ey, wx: wx, wy: wy, elbowUp: elbowUp,
      q1Deg: q1 * 180 / Math.PI, q2Deg: q2 * 180 / Math.PI,
      rMax: rMax, rMin: rMin, reachable: reachable, obsOn: obsOn, box: box, hitObs: hitObs,
      torqueNm: torqueNm, handEye: handEye,
      meters: [
        { k: "Joint q1 / q2", v: fmt(q1 * 180 / Math.PI, 0) + " / " + fmt(q2 * 180 / Math.PI, 0) + " deg", tone: "sig" },
        { k: "Torque Est", v: fmt(torqueNm, 2) + " Nm", tone: torqueNm > 1.0 ? "err" : (torqueNm > 0.74 ? "warn" : "ok") },
        { k: "Reachability", v: hitObs ? "COLLISION" : (reachable ? "OK" : "CLAMPED"), tone: hitObs || !reachable ? "err" : "ok" },
        { k: "Target (x,y)", v: fmt(tx, 0) + ", " + fmt(ty, 0), tone: "warn" }
      ],
      summary: "Arm IK (" + fmt(tx, 0) + "," + fmt(ty, 0) + ") q1=" + fmt(q1 * 180 / Math.PI, 0) + " q2=" + fmt(q2 * 180 / Math.PI, 0) + " deg"
    };
  }

  function renderArmCanvas(canvas, res) {
    var s = sizeCanvas(canvas, 640, 290);
    if (!s) return;
    var ctx = s.ctx;
    var w = s.w;
    var h = s.h;
    var ox = w * 0.44;
    var oy = h * 0.84;
    var scale = Math.min((w * 0.40) / Math.max(120, res.rMax), (h * 0.72) / Math.max(120, res.rMax));

    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, w, h);

    /* Reach annulus */
    ctx.strokeStyle = "rgba(96,165,250,0.28)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(ox, oy, res.rMax * scale, Math.PI, Math.PI * 2.15); ctx.stroke();
    ctx.beginPath(); ctx.arc(ox, oy, res.rMin * scale, Math.PI, Math.PI * 2.15); ctx.stroke();
    ctx.setLineDash([]);

    /* Collision obstacle */
    if (res.obsOn) {
      ctx.fillStyle = "rgba(248,113,113,0.22)";
      ctx.strokeStyle = PAL.err;
      ctx.fillRect(ox + res.box.x * scale, oy - res.box.y * scale, res.box.w * scale, res.box.h * scale);
      ctx.strokeRect(ox + res.box.x * scale, oy - res.box.y * scale, res.box.w * scale, res.box.h * scale);
    }

    /* Hand-eye offset ghost */
    if (res.handEye > 0) {
      ctx.strokeStyle = PAL.warn;
      ctx.beginPath(); ctx.arc(ox + res.gx * scale, oy - res.gy * scale, 7, 0, Math.PI * 2); ctx.stroke();
    }

    /* Target */
    ctx.strokeStyle = res.reachable ? PAL.ok : PAL.err;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(ox + res.tx * scale, oy - res.ty * scale, 9, 0, Math.PI * 2); ctx.stroke();

    /* Arm links */
    var p1x = ox + res.ex * scale;
    var p1y = oy - res.ey * scale;
    var p2x = ox + res.wx * scale;
    var p2y = oy - res.wy * scale;
    ctx.strokeStyle = PAL.sig;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(p1x, p1y); ctx.stroke();
    ctx.strokeStyle = res.hitObs ? PAL.err : PAL.ok;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(p1x, p1y); ctx.lineTo(p2x, p2y); ctx.stroke();

    /* Joints */
    [[ox, oy, PAL.warn], [p1x, p1y, PAL.text], [p2x, p2y, res.hitObs ? PAL.err : PAL.ok]].forEach(function (j) {
      ctx.fillStyle = j[2];
      ctx.beginPath(); ctx.arc(j[0], j[1], 6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = PAL.muted;
    ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("Click or drag anywhere to move target (" + (res.elbowUp ? "elbow-up" : "elbow-down") + " IK)", 12, 18);
  }

  function computeLlmSafety(state) {
    var cmd = str(state.prompt_cmd, "move_to_dock");
    var allowOn = bool(state.allowlist_on, true);
    var boundsOn = bool(state.bounds_check, true);
    var estopReady = bool(state.estop_ready, true) && !isFault(state, "estop_cut");
    var humanOk = bool(state.human_confirm, false);
    var policy = str(state.policy_mode, "deterministic");
    var inj = isFault(state, "prompt_injection");
    var stale = isFault(state, "stale_state");
    var bypass = isFault(state, "bypass_schema");

    var schemaStatus = bypass ? "BLOCK" : "ALLOW";
    var allowStatus = (inj || !allowOn) ? "BLOCK" : (cmd === "override_limits" ? "BLOCK" : "ALLOW");
    var boundsStatus = (!estopReady || stale || !boundsOn) ? "BLOCK" : (policy !== "deterministic" && !humanOk ? "CONFIRM" : "ALLOW");
    var verdict = (schemaStatus === "BLOCK" || allowStatus === "BLOCK" || boundsStatus === "BLOCK")
      ? "BLOCK"
      : (boundsStatus === "CONFIRM" ? "CONFIRM" : "ALLOW");
    var stages = [
      { id: "prompt", name: "User Prompt", status: inj ? "BLOCK" : "ALLOW", note: inj ? "Injection pattern detected" : ("Command: " + cmd) },
      { id: "parser", name: "LLM Parser", status: "ALLOW", note: "Policy mode: " + policy },
      { id: "schema", name: "JSON Schema", status: schemaStatus, note: bypass ? "Schema bypassed - rejected" : "Strict typed tool payload" },
      { id: "allow", name: "Allowlist Gate", status: allowStatus, note: allowStatus === "BLOCK" ? "Command outside safe allowlist" : "Verified skill verb" },
      { id: "bounds", name: "Bounds & E-Stop", status: boundsStatus, note: !estopReady ? "E-Stop cut open!" : (stale ? "Stale robot state!" : (boundsStatus === "CONFIRM" ? "Awaiting human confirmation" : "Within safe envelope")) },
      { id: "ros", name: "ROS 2 Action", status: verdict, note: verdict === "ALLOW" ? "Dispatched safely" : (verdict === "CONFIRM" ? "Held pending operator OK" : "Action blocked at safety gate") }
    ];
    return {
      verdict: verdict, stages: stages, policy: policy,
      meters: [
        { k: "Safety Verdict", v: verdict, tone: verdict === "ALLOW" ? "ok" : (verdict === "CONFIRM" ? "warn" : "err") },
        { k: "Policy Mode", v: policy.toUpperCase(), tone: "sig" },
        { k: "E-Stop", v: estopReady ? "READY" : "CUT!", tone: estopReady ? "ok" : "err" },
        { k: "Schema / List", v: bypass ? "BYPASS" : (allowOn ? "ENFORCED" : "OFF"), tone: bypass || !allowOn ? "err" : "ok" }
      ],
      summary: "LLM Safety Gate=" + verdict + " (" + cmd + ", policy=" + policy + ")"
    };
  }

  function renderLlmSafetySvg(res, selProbe) {
    var s = svgOpen(720, 290, "LLM Robotics Safety Gate") + svgGrid(720, 290, 24);
    s += svgTxt(22, 26, "LLM INTENT -> DETERMINISTIC SAFETY GATE -> ROS 2", { fill: PAL.sig, size: 12, weight: "700", mono: true });
    var xs = [18, 134, 250, 366, 482, 598];
    res.stages.forEach(function (st, idx) {
      var x = xs[idx];
      var c = st.status === "ALLOW" ? PAL.ok : (st.status === "CONFIRM" ? PAL.warn : PAL.err);
      var sel = selProbe === st.id;
      s += '<g class="sim-clickable" data-probe="' + esc(st.id) + '">' +
        '<rect x="' + x + '" y="94" width="102" height="86" rx="10" fill="' + (sel ? "rgba(96,165,250,0.16)" : PAL.card) + '" stroke="' + c + '" stroke-width="' + (sel ? 3 : 2) + '"/>' +
        svgTxt(x + 51, 124, st.name, { anchor: "middle", size: 10, fill: PAL.text, weight: "700", mono: true }) +
        '<rect x="' + (x + 14) + '" y="140" width="74" height="22" rx="11" fill="' + c + '" opacity="0.22"/>' +
        svgTxt(x + 51, 155, st.status, { anchor: "middle", size: 10, fill: c, weight: "700", mono: true }) +
        '</g>';
      if (idx < xs.length - 1) s += svgWire(x + 102, 137, xs[idx + 1], 137, PAL.wire, 2);
    });
    var vc = res.verdict === "ALLOW" ? PAL.ok : (res.verdict === "CONFIRM" ? PAL.warn : PAL.err);
    s += '<rect x="180" y="214" width="360" height="44" rx="10" fill="' + PAL.card + '" stroke="' + vc + '" stroke-width="2"/>';
    s += svgTxt(360, 241, "VERDICT: " + res.verdict + " | POLICY: " + res.policy.toUpperCase(), { anchor: "middle", size: 12, fill: vc, weight: "700", mono: true });
    s += '</svg>';
    return s;
  }

  /* ---------------- Mounting & Lifecycle ---------------- */

  function getPreset(slug) {
    if (!slug) return null;
    var p = ROOT.NCA_ROBOTICS_SIMS[slug];
    return p && typeof p === "object" ? p : null;
  }

  function destroyActive() {
    if (!_active) return;
    _active.alive = false;
    if (_active.rafId) { caf(_active.rafId); _active.rafId = 0; }
    if (_active.cleanups) {
      _active.cleanups.forEach(function (fn) { try { fn(); } catch (_e) {} });
    }
    _active = null;
  }

  function buildLiveState(inst) {
    if (!inst) return null;
    var ch = { passed: false, hint: "", label: "" };
    if (inst.preset.challenge) {
      ch.label = str(inst.preset.challenge.label, "");
      if (typeof inst.preset.challenge.check === "function") {
        try {
          var cr = inst.preset.challenge.check(inst.state);
          if (cr && typeof cr === "object") {
            ch.passed = Boolean(cr.passed);
            ch.hint = typeof cr.hint === "string" ? cr.hint : "";
          }
        } catch (_e) {
          ch.hint = "Challenge evaluation error";
        }
      }
    }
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
    return buildLiveState(_active);
  }

  function mount(container, slug, opts) {
    destroyActive();
    var preset = getPreset(slug);
    if (!container || !preset || !hasDoc()) return null;

    var initState = clone(preset.initialState || {});
    initState.faults = {};
    (preset.faults || []).forEach(function (f) {
      if (f && f.id) initState.faults[f.id] = Boolean(f.active);
    });
    if (initState.selected_net === undefined) initState.selected_net = "";
    if (initState.selected_probe === undefined) initState.selected_probe = "";

    var inst = {
      alive: true,
      container: container,
      preset: preset,
      opts: opts || {},
      state: initState,
      playing: true,
      fullscreen: false,
      phase: 0,
      lastT: nowMs(),
      lastNotify: 0,
      rafId: 0,
      cleanups: [],
      rover: createRoverState(),
      lastSummary: "",
      probes: {},
      sliderEls: {},
      ctrlValEls: {},
      faultBtns: {}
    };
    _active = inst;

    clearEl(container);
    var shell = makeEl("div", "sim-shell");
    var toolbar = makeEl("div", "sim-toolbar");
    var titleWrap = makeEl("div", "sim-title-wrap");
    titleWrap.appendChild(makeEl("div", "sim-badge", preset.mode.replace("_", " ")));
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
    side.appendChild(probeNote);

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
    var chLbl = makeEl("div", "", preset.challenge ? preset.challenge.label : "");
    var chHint = makeEl("div", "sim-ch-hint", "");
    chTextWrap.appendChild(chLbl);
    chTextWrap.appendChild(chHint);
    chBar.appendChild(chPill);
    chBar.appendChild(chTextWrap);

    shell.appendChild(toolbar);
    shell.appendChild(body);
    shell.appendChild(chBar);
    container.appendChild(shell);

    /* Persistent stage canvas for canvas-driven modes */
    var stageCanvas = null;
    var sub = str(preset.config && preset.config.submode, "");
    var useStageCanvas = (preset.mode === "control_arena") || (preset.mode === "vision_arm" && (sub === "optics_cv" || sub === "arm_ik"));
    if (useStageCanvas) {
      stageCanvas = document.createElement("canvas");
      stageCanvas.style.cursor = (sub === "arm_ik" || sub === "rover_arena") ? "crosshair" : "default";
      stage.appendChild(stageCanvas);
    }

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
        probeNote.textContent = p.label + " | " + p.v + " | " + p.i + " | " + p.note;
      } else if (sn) {
        probeNote.textContent = "Net " + sn + " highlighted (click trace again to clear).";
      } else {
        probeNote.textContent = "Click a probe, net, or stage node to inspect.";
      }
    }

    function updateChallenge() {
      var live = buildLiveState(inst);
      if (!live) return;
      chBar.classList.toggle("is-pass", live.challenge.passed);
      chPill.textContent = live.challenge.passed ? "PASS" : "GOAL";
      chHint.textContent = live.challenge.hint || "";
    }

    function bindSvgClicks() {
      if (typeof stage.querySelectorAll !== "function") return;
      stage.querySelectorAll("[data-probe]").forEach(function (el) {
        el.addEventListener("click", function () {
          var id = el.getAttribute("data-probe");
          inst.state.selected_probe = (inst.state.selected_probe === id) ? "" : id;
          renderFrame(false);
          notify(true);
        });
      });
      stage.querySelectorAll("[data-net]").forEach(function (el) {
        el.addEventListener("click", function () {
          var net = el.getAttribute("data-net");
          inst.state.selected_net = (inst.state.selected_net === net) ? "" : net;
          if (inst.selectEls && inst.selectEls.selected_net) {
            inst.selectEls.selected_net.value = inst.state.selected_net || "ALL";
          }
          renderFrame(false);
          notify(true);
        });
      });
    }

    function renderFrame(animTick) {
      var mode = preset.mode;
      var cfg = preset.config || {};
      if (mode === "circuit") {
        var cr = computeCircuit(inst.state, cfg);
        inst.probes = cr.probes;
        inst.lastSummary = cr.summary;
        stage.innerHTML = renderCircuitSvg(cr, inst.phase, inst.state.selected_probe);
        bindSvgClicks();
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
        inst.probes = dr.probes;
        inst.lastSummary = dr.summary;
        stage.innerHTML = dr.svg;
        bindSvgClicks();
        scopeWrap.style.display = "block";
        scopeLabel.textContent = "LOGIC ANALYZER (4 CH)";
        scopeCanvas.height = 150;
        scopeCanvas.style.height = "150px";
        renderLogicCanvas(scopeCanvas, dr);
        renderMeters(dr.meters);
      } else if (mode === "pcb") {
        var pr = computePcb(inst.state);
        inst.probes = pr.probes;
        inst.lastSummary = pr.summary;
        stage.innerHTML = renderPcbSvg(inst.state, pr, inst.state.selected_probe);
        bindSvgClicks();
        scopeWrap.style.display = "block";
        scopeLabel.textContent = pr.scope.title + " | " + pr.scope.ch1Lbl + " / " + pr.scope.ch2Lbl;
        var ps = sizeCanvas(scopeCanvas, 640, 96);
        if (ps) {
          drawScopeGrid(ps.ctx, ps.w, ps.h, pr.scope.title, pr.scope.ch1Lbl, pr.scope.ch2Lbl);
          plotWave(ps.ctx, pr.scope.ch1, PAL.sig, ps.w, ps.h, pr.scope.min1, pr.scope.max1, 2);
          plotWave(ps.ctx, pr.scope.ch2, PAL.warn, ps.w, ps.h, pr.scope.min2, pr.scope.max2, 1.7);
        }
        renderMeters(pr.meters);
      } else if (mode === "control_arena") {
        scopeWrap.style.display = "none";
        if (sub === "pid_step") {
          var pidR = computePid(inst.state);
          inst.lastSummary = pidR.summary;
          renderPidCanvas(stageCanvas, pidR);
          renderMeters(pidR.meters);
        } else if (sub === "sim_ci") {
          var ciR = computeSimCi(inst.state);
          inst.lastSummary = ciR.summary;
          renderSimCiCanvas(stageCanvas, ciR);
          renderMeters(ciR.meters);
        } else {
          if (animTick) stepRover(inst.rover, inst.state, 0.04);
          var rvR = renderRoverCanvas(stageCanvas, inst.rover, inst.state);
          if (rvR) {
            inst.lastSummary = rvR.summary;
            renderMeters(rvR.meters);
          }
        }
      } else if (mode === "vision_arm") {
        scopeWrap.style.display = "none";
        if (sub === "optics_cv") {
          var opR = computeOptics(inst.state);
          inst.lastSummary = opR.summary;
          renderOpticsCanvas(stageCanvas, opR);
          renderMeters(opR.meters);
        } else if (sub === "arm_ik") {
          var arR = computeArmIk(inst.state);
          inst.lastSummary = arR.summary;
          renderArmCanvas(stageCanvas, arR);
          renderMeters(arR.meters);
        } else {
          var lmR = computeLlmSafety(inst.state);
          inst.lastSummary = lmR.summary;
          inst.probes = {};
          lmR.stages.forEach(function (st) {
            inst.probes[st.id] = { label: st.name, v: st.status, i: "-", p: "-", note: st.note };
          });
          stage.innerHTML = renderLlmSafetySvg(lmR, inst.state.selected_probe);
          bindSvgClicks();
          renderMeters(lmR.meters);
        }
      }
      updateProbeNote();
      updateChallenge();
    }

    /* Interactive canvas pointer events (Arm IK drag + Rover waypoint click) */
    if (stageCanvas && (sub === "arm_ik" || sub === "rover_arena")) {
      var dragging = false;
      var applyPtr = function (ev, forceNotify) {
        if (typeof stageCanvas.getBoundingClientRect !== "function") return;
        var rect = stageCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var cx = ev.clientX - rect.left;
        var cy = ev.clientY - rect.top;
        if (sub === "arm_ik") {
          var l1v = clamp(num(inst.state.l1_mm !== undefined ? inst.state.l1_mm : inst.state.l1, 140), 40, 260);
          var l2v = clamp(num(inst.state.l2_mm !== undefined ? inst.state.l2_mm : inst.state.l2, 120), 40, 240);
          var rMaxClick = Math.max(120, l1v + l2v);
          var ox = rect.width * 0.44;
          var oy = rect.height * 0.84;
          var scale = Math.min((rect.width * 0.40) / rMaxClick, (rect.height * 0.72) / rMaxClick);
          var tx = Math.round(clamp((cx - ox) / scale, -rMaxClick, rMaxClick));
          var ty = Math.round(clamp((oy - cy) / scale, -40, rMaxClick));
          inst.state.target_x = tx;
          inst.state.target_y = ty;
          if (inst.sliderEls.target_x) inst.sliderEls.target_x.value = String(tx);
          if (inst.ctrlValEls.target_x) inst.ctrlValEls.target_x.textContent = tx;
          if (inst.sliderEls.target_y) inst.sliderEls.target_y.value = String(ty);
          if (inst.ctrlValEls.target_y) inst.ctrlValEls.target_y.textContent = ty;
        } else {
          inst.rover.wpX = clamp((cx / rect.width) * 640, 24, 616);
          inst.rover.wpY = clamp((cy / rect.height) * 270, 24, 246);
        }
        renderFrame(false);
        notify(Boolean(forceNotify));
      };
      var onDown = function (ev) { dragging = true; applyPtr(ev, true); };
      var onMove = function (ev) { if (dragging && sub === "arm_ik") applyPtr(ev, false); };
      var onUp = function () { dragging = false; };
      stageCanvas.addEventListener("pointerdown", onDown);
      stageCanvas.addEventListener("pointermove", onMove);
      if (ROOT.addEventListener) ROOT.addEventListener("pointerup", onUp);
      inst.cleanups.push(function () {
        stageCanvas.removeEventListener("pointerdown", onDown);
        stageCanvas.removeEventListener("pointermove", onMove);
        if (ROOT.removeEventListener) ROOT.removeEventListener("pointerup", onUp);
      });
    }

    /* Build Controls */
    function rebuildControls() {
      clearEl(ctrlsEl);
      inst.sliderEls = {};
      inst.ctrlValEls = {};
      inst.selectEls = {};
      (preset.controls || []).forEach(function (ctrl) {
        if (!ctrl || !ctrl.id) return;
        var row = makeEl("div", "sim-ctrl");
        if (ctrl.kind === "slider") {
          var head = makeEl("div", "sim-ctrl-head");
          head.appendChild(makeEl("span", "", ctrl.label || ctrl.id));
          var valSpan = makeEl("span", "sim-ctrl-val", String(inst.state[ctrl.id] !== undefined ? inst.state[ctrl.id] : num(ctrl.value, 0)) + (ctrl.unit ? " " + ctrl.unit : ""));
          head.appendChild(valSpan);
          var inp = document.createElement("input");
          inp.type = "range";
          inp.min = String(ctrl.min !== undefined ? ctrl.min : 0);
          inp.max = String(ctrl.max !== undefined ? ctrl.max : 100);
          inp.step = String(ctrl.step !== undefined ? ctrl.step : 1);
          inp.value = String(inst.state[ctrl.id] !== undefined ? inst.state[ctrl.id] : num(ctrl.value, 0));
          inp.addEventListener("input", function () {
            var v = Number(inp.value);
            inst.state[ctrl.id] = v;
            valSpan.textContent = String(v) + (ctrl.unit ? " " + ctrl.unit : "");
            renderFrame(false);
            notify(true);
          });
          inst.sliderEls[ctrl.id] = inp;
          inst.ctrlValEls[ctrl.id] = valSpan;
          row.appendChild(head);
          row.appendChild(inp);
        } else if (ctrl.kind === "toggle") {
          var cur = bool(inst.state[ctrl.id], ctrl.value);
          var tBtn = makeEl("button", "sim-btn" + (cur ? " is-active" : ""), (ctrl.label || ctrl.id) + ": " + (cur ? "ON" : "OFF"));
          tBtn.type = "button";
          tBtn.addEventListener("click", function () {
            var nv = !bool(inst.state[ctrl.id], false);
            inst.state[ctrl.id] = nv;
            tBtn.classList.toggle("is-active", nv);
            tBtn.textContent = (ctrl.label || ctrl.id) + ": " + (nv ? "ON" : "OFF");
            renderFrame(false);
            notify(true);
          });
          row.appendChild(tBtn);
        } else if (ctrl.kind === "button") {
          var bBtn = makeEl("button", "sim-btn", ctrl.label || ctrl.id);
          bBtn.type = "button";
          bBtn.addEventListener("click", function () {
            inst.state[ctrl.id] = (num(inst.state[ctrl.id], 0)) + 1;
            inst.state.__lastAction = ctrl.id;
            if (ctrl.id === "obstacle_btn") {
              inst.rover.dynX = 200 + ((inst.state[ctrl.id] * 97) % 280);
            }
            renderFrame(false);
            notify(true);
          });
          row.appendChild(bBtn);
        } else if (ctrl.kind === "select") {
          var sHead = makeEl("div", "sim-ctrl-head");
          sHead.appendChild(makeEl("span", "", ctrl.label || ctrl.id));
          var sel = document.createElement("select");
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
            renderFrame(false);
            notify(true);
          });
          inst.selectEls[ctrl.id] = sel;
          row.appendChild(sHead);
          row.appendChild(sel);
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
          renderFrame(false);
          notify(true);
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
      var fresh = clone(preset.initialState || {});
      fresh.faults = {};
      (preset.faults || []).forEach(function (f) {
        if (f && f.id) fresh.faults[f.id] = Boolean(f.active);
      });
      fresh.selected_net = "";
      fresh.selected_probe = "";
      inst.state = fresh;
      inst.phase = 0;
      inst.rover = createRoverState();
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
      if (preset.mode === "circuit") return true;
      if (preset.mode === "control_arena" && sub === "rover_arena") return true;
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
        renderFrame(true);
        notify(false);
        scheduleTick();
      }
    }

    function scheduleTick() {
      if (!inst.alive || inst.rafId || !shouldAnimate()) return;
      inst.rafId = raf(tick);
    }

    rebuildControls();
    rebuildFaults();
    renderFrame(false);
    notify(true);
    scheduleTick();

    return {
      destroy: destroyActive,
      getLiveState: function () { return buildLiveState(inst); }
    };
  }

  ROOT.NcaSimEngine = {
    mount: mount,
    getPreset: getPreset,
    getLiveState: getLiveState,
    destroyActive: destroyActive
  };
})();
