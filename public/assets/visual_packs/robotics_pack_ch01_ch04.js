/* Next Chapter Robotics A2UI Visual Explainer Pack: Chapters 01-04 (24 Lessons)
 * Dark obsidian illustrated SVG explainers anchored to everyday analogies.
 * Zero external URLs, zero em dashes, readable labels >= 10.5px.
 */
(function () {
  "use strict";

  var ROOT = typeof window !== "undefined" ? window : globalThis;
  ROOT.NCA_ROBOTICS_PACKS = ROOT.NCA_ROBOTICS_PACKS || {};

  var FONT = "-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif";
  var MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

  function escAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escText(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function svgOpen(aria) {
    return (
      '<svg viewBox="0 0 720 270" role="img" aria-label="' + escAttr(aria) +
      '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;font-family:' + FONT + ';">' +
      '<rect x="0" y="0" width="720" height="270" rx="14" fill="#09090d"/>' +
      '<rect x="0.75" y="0.75" width="718.5" height="268.5" rx="13.25" fill="none" stroke="#222630" stroke-width="1"/>'
    );
  }
  function pill(x, y, w, h, label, stroke, fill, color, fs) {
    var sz = fs || 11;
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + sz * 0.36) +
      '" text-anchor="middle" font-size="' + sz + '" font-weight="600" fill="' + color + '">' +
      escText(label) + '</text>'
    );
  }
  function hdr(title, badge, tone) {
    var map = {
      green: ["rgba(74,222,128,0.45)", "rgba(74,222,128,0.12)", "#4ade80"],
      blue: ["rgba(96,165,250,0.45)", "rgba(96,165,250,0.12)", "#60a5fa"],
      amber: ["rgba(251,191,36,0.5)", "rgba(251,191,36,0.12)", "#fbbf24"],
      red: ["rgba(248,113,113,0.5)", "rgba(248,113,113,0.14)", "#f87171"]
    };
    var t = map[tone] || map.blue;
    return (
      '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' + escText(title) + '</text>' +
      pill(496, 13, 200, 24, badge, t[0], t[1], t[2], 11)
    );
  }
  function sideCard(x, y, w, h, title, lines) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    s += '<text x="' + (x + 16) + '" y="' + (y + 26) + '" font-size="11.5" font-weight="700" fill="#e4e4e7">' + escText(title) + '</text>';
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      if (ln.sep) {
        s += '<line x1="' + (x + 16) + '" y1="' + (y + 40 + i * 20) + '" x2="' + (x + w - 16) + '" y2="' + (y + 40 + i * 20) + '" stroke="#282d3a" stroke-width="1"/>';
      } else {
        s += '<text x="' + (x + 16) + '" y="' + (y + 50 + i * 20) + '" font-size="10.8" font-weight="' + (ln.bold ? 700 : 400) + '" fill="' + (ln.color || "#a1a1aa") + '">' + escText(ln.text) + '</text>';
      }
    }
    return s;
  }
  function baseComponents(svgKey, title, subtitle) {
    return [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: title, subtitle: subtitle },
      { id: "scene", component: "IllustratedScene", svgKey: svgKey },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ];
  }
  function box(x, y, w, h, label, sub, stroke, fill, textColor) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (fill || "#141821") + '" stroke="' + (stroke || "#3b4252") + '" stroke-width="1.4"/>';
    s += '<text x="' + (x + w / 2) + '" y="' + (y + (sub ? h / 2 - 4 : h / 2 + 4)) + '" text-anchor="middle" font-size="11.2" font-weight="700" fill="' + (textColor || "#e4e4e7") + '">' + escText(label) + '</text>';
    if (sub) {
      s += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 12) + '" text-anchor="middle" font-size="10.5" fill="#a1a1aa">' + escText(sub) + '</text>';
    }
    return s;
  }
  function register(slug, num, analogyTitle, ahaLine, initialData, controls, steps, metricsFn, subtitle, renderFn) {
    ROOT.NCA_ROBOTICS_PACKS[slug] = {
      surfaceId: "surf_rob_" + String(num < 10 ? "0" + num : num),
      catalogId: "Next Chapter Academy-visual-explainer-v1",
      analogyTitle: analogyTitle,
      ahaLine: ahaLine,
      initialData: initialData,
      controls: controls,
      steps: steps,
      metrics: metricsFn,
      components: baseComponents(slug, analogyTitle, subtitle),
      renderSvg: renderFn
    };
  }

  /* ================= CHAPTER 1: ELECTRONICS FUNDAMENTALS ================= */

  /* 1.1 Ohm's Law & LED Resistor */
  function calc11(d) {
    var rail = (d && d.rail === "3v3") ? 3.3 : 5.0;
    var r = parseInt((d && d.res) || "330", 10);
    if (isNaN(r) || r <= 0) r = 330;
    var vr = Math.max(0, rail - 2.0);
    var ma = (vr / r) * 1000;
    var mw = vr * (vr / r) * 1000;
    return { rail: rail, r: r, vr: vr, ma: ma, mw: mw };
  }
  register(
    "rob_ch01_l01", 1,
    "Water Tank Pressure & Tap Valve",
    "Subtract the LED drop (2.0 V) first; the leftover tank pressure pushes water through your chosen resistor valve.",
    { rail: "5v", res: "330" },
    [
      { id: "r11_rail", kind: "toggle", bind: "/rail", label: "Supply Rail", options: [{ value: "5v", label: "5.0 V Rail" }, { value: "3v3", label: "3.3 V ESP32" }] },
      { id: "r11_res", kind: "toggle", bind: "/res", label: "Resistor", options: [{ value: "220", label: "220 ohm" }, { value: "330", label: "330 ohm" }, { value: "470", label: "470 ohm" }] }
    ],
    [
      { title: "1. Tank gives pressure", text: "5.0 V pushes harder than a 3.3 V ESP32 pin across the same LED." },
      { title: "2. LED drops 2.0 V", text: "Leftover voltage Vr = Vs - 2.0 V sets the resistor drop (3.0 V vs 1.3 V)." },
      { title: "3. Valve sets flow", text: "I = Vr / R gives 9.1 mA (330 ohm), 13.6 mA (220), or 6.4 mA (470) on 5 V." }
    ],
    function (d) {
      var c = calc11(d);
      return [
        { label: "Resistor Drop", value: c.vr.toFixed(1) + " V", tone: "blue" },
        { label: "LED Current", value: c.ma.toFixed(1) + " mA", tone: c.ma > 12 ? "amber" : "green" },
        { label: "Resistor Heat", value: c.mw.toFixed(1) + " mW", tone: "base" },
        { label: "1/4 W Margin", value: c.mw < 125 ? "Cool & Safe" : "Check Wattage", tone: "green" }
      ];
    },
    "Ohm's law across 5 V and 3.3 V LED loops",
    function (d) {
      var c = calc11(d);
      var pipeH = c.ma > 12 ? 18 : (c.ma > 7 ? 12 : 7);
      var glowOp = Math.min(1, c.ma / 14).toFixed(2);
      var tankH = c.rail > 4 ? 112 : 74;
      var s = svgOpen("Overhead water tank feeding resistor valve and LED loop", "#09090d");
      s += hdr("Ohm's Law: " + c.rail.toFixed(1) + " V Tank -> " + c.r + " ohm Valve", c.ma.toFixed(1) + " mA Flow", c.ma > 12 ? "amber" : "green");
      /* Tank */
      s += '<rect x="38" y="64" width="96" height="150" rx="10" fill="#131720" stroke="#3b4252" stroke-width="1.6"/>';
      s += '<rect x="44" y="' + (208 - tankH) + '" width="84" height="' + tankH + '" rx="6" fill="rgba(96,165,250,0.35)" stroke="#60a5fa" stroke-width="1"/>';
      s += '<text x="86" y="128" text-anchor="middle" font-size="14" font-weight="700" fill="#e4e4e7">' + c.rail.toFixed(1) + ' V</text>';
      s += '<text x="86" y="146" text-anchor="middle" font-size="10.5" fill="#93c5fd">Supply</text>';
      /* Pipe + Resistor Valve */
      s += '<rect x="134" y="150" width="96" height="22" fill="#18202c" stroke="#334155" stroke-width="1"/>';
      s += '<rect x="134" y="' + (161 - pipeH / 2) + '" width="96" height="' + pipeH + '" fill="#60a5fa" fill-opacity="0.72"/>';
      s += '<rect x="230" y="138" width="92" height="46" rx="8" fill="#1d2230" stroke="#fbbf24" stroke-width="1.8"/>';
      s += '<text x="276" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#fbbf24">' + c.r + ' ohm</text>';
      s += '<text x="276" y="174" text-anchor="middle" font-size="10.5" fill="#e4e4e7">Vr = ' + c.vr.toFixed(1) + ' V</text>';
      s += '<rect x="322" y="150" width="44" height="22" fill="#18202c" stroke="#334155" stroke-width="1"/>';
      s += '<rect x="322" y="' + (161 - pipeH / 2) + '" width="44" height="' + pipeH + '" fill="#4ade80" fill-opacity="0.78"/>';
      /* LED lamp */
      s += '<circle cx="394" cy="161" r="34" fill="#4ade80" fill-opacity="' + (parseFloat(glowOp) * 0.25).toFixed(2) + '"/>';
      s += '<circle cx="394" cy="161" r="22" fill="#16211c" stroke="#4ade80" stroke-width="2"/>';
      s += '<text x="394" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">LED</text>';
      s += '<text x="394" y="173" text-anchor="middle" font-size="10.5" fill="#e4e4e7">Vf 2V</text>';
      /* Flow caption */
      s += '<text x="236" y="238" text-anchor="middle" font-size="11" fill="#a1a1aa">Flow I = (' + c.rail.toFixed(1) + ' - 2.0) / ' + c.r + ' = ' + c.ma.toFixed(1) + ' mA   |   Heat = ' + c.mw.toFixed(1) + ' mW</text>';
      /* Right card */
      s += sideCard(456, 56, 238, 190, "Standard 5 V Comparison", [
        { text: "220 ohm -> 13.6 mA (bright)", color: "#fbbf24" },
        { text: "330 ohm ->  9.1 mA (balanced)", color: "#4ade80", bold: true },
        { text: "470 ohm ->  6.4 mA (low power)", color: "#60a5fa" },
        { sep: true },
        { text: "3.3 V ESP32 (Vr = 1.3 V):", color: "#e4e4e7", bold: true },
        { text: "330 ohm -> 3.9 mA (soft glow)", color: "#a1a1aa" },
        { text: "220 ohm -> 5.9 mA (safe pin)", color: "#4ade80" }
      ]);
      return s + "</svg>";
    }
  );

  /* 1.2 Voltage Divider Loading */
  register(
    "rob_ch01_l02", 2,
    "Garden Hose Split & Loaded Divider Sag",
    "Tapping a low-resistance load onto a resistor divider collapses midpoint pressure from 3.33 V down to 2.00 V.",
    { load: "unloaded" },
    [
      { id: "r12_load", kind: "toggle", bind: "/load", label: "Midpoint Load", options: [
        { value: "unloaded", label: "Unloaded" },
        { value: "adc1m", label: "1 MOhm ADC" },
        { value: "heavy10k", label: "10 kOhm Load" }
      ]}
    ],
    [
      { title: "1. Two resistors split 5 V", text: "R1 = 10 kOhm and R2 = 20 kOhm give 3.33 V when nothing pulls current." },
      { title: "2. High-Z ADC stays accurate", text: "A 1 MOhm ADC input draws microamps so midpoint holds 3.31 V (0.6% error)." },
      { title: "3. Heavy load collapses Vout", text: "A 10 kOhm load parallels R2 down to 6.67 kOhm, sagging Vout to 2.00 V." }
    ],
    function (d) {
      var ld = (d && d.load) || "unloaded";
      if (ld === "heavy10k") return [
        { label: "Bottom Req", value: "6.67 kOhm", tone: "red" },
        { label: "Midpoint Vout", value: "2.00 V", tone: "red" },
        { label: "Voltage Sag", value: "-40.0%", tone: "amber" },
        { label: "Safe Use?", value: "NO (Use Regulator)", tone: "red" }
      ];
      if (ld === "adc1m") return [
        { label: "Bottom Req", value: "19.61 kOhm", tone: "green" },
        { label: "Midpoint Vout", value: "3.31 V", tone: "green" },
        { label: "Voltage Sag", value: "-0.6%", tone: "blue" },
        { label: "Safe Use?", value: "YES (Signal Only)", tone: "green" }
      ];
      return [
        { label: "Bottom Req", value: "20.00 kOhm", tone: "blue" },
        { label: "Midpoint Vout", value: "3.33 V", tone: "green" },
        { label: "Divider Current", value: "0.167 mA", tone: "base" },
        { label: "KCL Sum", value: "Exact Match", tone: "green" }
      ];
    },
    "Loaded vs unloaded voltage divider error",
    function (d) {
      var ld = (d && d.load) || "unloaded";
      var vout = ld === "heavy10k" ? "2.00 V" : (ld === "adc1m" ? "3.31 V" : "3.33 V");
      var tone = ld === "heavy10k" ? "red" : "green";
      var vColor = ld === "heavy10k" ? "#f87171" : "#4ade80";
      var s = svgOpen("Series divider R1 10k R2 20k with toggleable load branch", "#09090d");
      s += hdr("5 V Divider (10 kOhm / 20 kOhm)", "Vout = " + vout, tone);
      /* Top rail 5V */
      s += '<line x1="120" y1="62" x2="210" y2="62" stroke="#60a5fa" stroke-width="2.5"/>';
      s += '<text x="108" y="66" text-anchor="end" font-size="11.5" font-weight="700" fill="#60a5fa">5.0 V</text>';
      /* R1 */
      s += '<line x1="180" y1="62" x2="180" y2="82" stroke="#94a3b8" stroke-width="2"/>';
      s += box(138, 82, 84, 38, "R1 = 10k", "Top leg", "#60a5fa", "#141a26", "#e4e4e7");
      s += '<line x1="180" y1="120" x2="180" y2="146" stroke="#94a3b8" stroke-width="2"/>';
      /* Midpoint node */
      s += '<circle cx="180" cy="146" r="5" fill="' + vColor + '"/>';
      s += '<line x1="180" y1="146" x2="294" y2="146" stroke="' + vColor + '" stroke-width="2.2"/>';
      s += pill(224, 118, 92, 22, "Vout: " + vout, vColor, "#131720", vColor, 11);
      /* R2 */
      s += '<line x1="180" y1="146" x2="180" y2="168" stroke="#94a3b8" stroke-width="2"/>';
      s += box(138, 168, 84, 38, "R2 = 20k", "Bottom leg", "#4ade80", "#131f1a", "#e4e4e7");
      s += '<line x1="180" y1="206" x2="180" y2="230" stroke="#94a3b8" stroke-width="2"/>';
      /* Load branch */
      if (ld !== "unloaded") {
        s += '<line x1="294" y1="146" x2="294" y2="168" stroke="' + vColor + '" stroke-width="2"/>';
        s += box(248, 168, 92, 38, ld === "heavy10k" ? "Load 10k" : "ADC 1M", ld === "heavy10k" ? "Sags -40%!" : "Tiny draw", vColor, ld === "heavy10k" ? "#261619" : "#131f1a", vColor);
        s += '<line x1="294" y1="206" x2="294" y2="230" stroke="#94a3b8" stroke-width="2"/>';
      } else {
        s += '<text x="294" y="182" text-anchor="middle" font-size="10.8" fill="#64748b">(Open)</text>';
      }
      /* Ground bar */
      s += '<line x1="140" y1="230" x2="334" y2="230" stroke="#64748b" stroke-width="2.5"/>';
      s += '<text x="236" y="250" text-anchor="middle" font-size="10.8" fill="#a1a1aa">GND (0 V Reference)   |   KCL: I(R1) = I(R2) + I(Load)</text>';
      s += sideCard(430, 56, 264, 190, "Rule of Thumb", [
        { text: "Unloaded: 5 * 20 / 30 = 3.33 V", color: "#60a5fa" },
        { text: "1 MOhm ADC: 3.31 V (OK!)", color: "#4ade80" },
        { text: "10 kOhm Load: 2.00 V (SAG!)", color: "#f87171", bold: true },
        { sep: true },
        { text: "Never power GPS, motors, or", color: "#e4e4e7" },
        { text: "MCUs from a resistor divider.", color: "#fbbf24", bold: true },
        { text: "Use a buck or LDO regulator.", color: "#a1a1aa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 1.3 RC Timing & Flyback Diode */
  register(
    "rob_ch01_l03", 3,
    "Buffer Tank Curve & One-Way Check Valve",
    "RC fills hit 63.2% at 1 tau and 99.3% at 5 tau, while one reverse flyback diode catches deadly coil spikes.",
    { mode: "rc" },
    [
      { id: "r13_mode", kind: "toggle", bind: "/mode", label: "Concept View", options: [
        { value: "rc", label: "RC Curve (tau=1s)" },
        { value: "no_diode", label: "No Flyback Spike" },
        { value: "flyback", label: "With Flyback Diode" }
      ]}
    ],
    [
      { title: "1. tau = R * C sets speed", text: "10 kOhm times 100 uF equals 1.0 s per time constant." },
      { title: "2. Coils kick back hard", text: "Opening a relay switch without a diode triggers a high-voltage spike." },
      { title: "3. Cathode toward +V", text: "A reverse-parallel 1N4007 clamps the turn-off spike safely near +12.7 V." }
    ],
    function (d) {
      var m = (d && d.mode) || "rc";
      if (m === "no_diode") return [
        { label: "Switch State", value: "Just Opened", tone: "amber" },
        { label: "Peak Spike", value: "> 150 V!", tone: "red" },
        { label: "MOSFET Safety", value: "DAMAGED", tone: "red" },
        { label: "Fix", value: "Add 1N4007", tone: "green" }
      ];
      if (m === "flyback") return [
        { label: "Diode Path", value: "Cathode -> +12V", tone: "blue" },
        { label: "Clamped Peak", value: "12.7 V Safe", tone: "green" },
        { label: "Coil Energy", value: "Loops Safely", tone: "green" },
        { label: "MCU Resets", value: "Eliminated", tone: "green" }
      ];
      return [
        { label: "Time Constant", value: "tau = 1.0 s", tone: "blue" },
        { label: "At 1 * tau", value: "3.16 V (63.2%)", tone: "amber" },
        { label: "At 3 * tau", value: "4.75 V (95.0%)", tone: "green" },
        { label: "At 5 * tau", value: "4.97 V (99.3%)", tone: "green" }
      ];
    },
    "RC exponential curve and inductive kickback protection",
    function (d) {
      var m = (d && d.mode) || "rc";
      var s = svgOpen("RC charging curve and flyback diode clamp visualization", "#09090d");
      if (m === "rc") {
        s += hdr("RC Charge Curve (R=10k, C=100uF)", "tau = 1.0 second", "blue");
        /* Axes */
        s += '<line x1="60" y1="216" x2="410" y2="216" stroke="#475569" stroke-width="1.5"/>';
        s += '<line x1="60" y1="62" x2="60" y2="216" stroke="#475569" stroke-width="1.5"/>';
        s += '<line x1="60" y1="74" x2="410" y2="74" stroke="#334155" stroke-dasharray="4 4" stroke-width="1"/>';
        s += '<text x="52" y="78" text-anchor="end" font-size="10.5" fill="#94a3b8">5.0V</text>';
        s += '<text x="52" y="129" text-anchor="end" font-size="10.5" fill="#fbbf24">3.16V</text>';
        s += '<text x="52" y="218" text-anchor="end" font-size="10.5" fill="#94a3b8">0V</text>';
        /* Curve path */
        s += '<path d="M60,216 C92,155 110,136 128,126 C165,105 215,87 264,81 C315,76 365,75 400,75" fill="none" stroke="#60a5fa" stroke-width="3"/>';
        s += '<circle cx="128" cy="126" r="5" fill="#fbbf24"/><text x="128" y="234" text-anchor="middle" font-size="10.5" fill="#fbbf24">1t (63%)</text>';
        s += '<circle cx="264" cy="81" r="5" fill="#4ade80"/><text x="264" y="234" text-anchor="middle" font-size="10.5" fill="#4ade80">3t (95%)</text>';
        s += '<circle cx="400" cy="75" r="5" fill="#4ade80"/><text x="394" y="234" text-anchor="middle" font-size="10.5" fill="#4ade80">5t (99%)</text>';
        s += sideCard(438, 56, 256, 190, "Key Milestones", [
          { text: "1 tau (1.0 s) = 63.2% (3.16 V)", color: "#fbbf24" },
          { text: "2 tau (2.0 s) = 86.5% (4.32 V)", color: "#60a5fa" },
          { text: "3 tau (3.0 s) = 95.0% (4.75 V)", color: "#4ade80" },
          { text: "5 tau (5.0 s) = 99.3% (4.97 V)", color: "#4ade80", bold: true },
          { sep: true },
          { text: "Decoupling pair on every IC:", color: "#e4e4e7", bold: true },
          { text: "100 nF ceramic + 10 uF bulk", color: "#a1a1aa" }
        ]);
      } else {
        var safe = m === "flyback";
        s += hdr(safe ? "Flyback Diode Clamps Spike" : "No Diode: Destructive Kickback", safe ? "Clamped at 12.7 V" : "Spike > 150 V!", safe ? "green" : "red");
        /* Waveform box */
        s += '<rect x="34" y="64" width="380" height="162" rx="10" fill="#10131a" stroke="#282d3a" stroke-width="1"/>';
        s += '<line x1="50" y1="154" x2="398" y2="154" stroke="#334155" stroke-dasharray="4 3" stroke-width="1"/>';
        s += '<text x="54" y="148" font-size="10.5" fill="#94a3b8">+12 V Rail</text>';
        if (safe) {
          s += '<polyline points="50,154 190,154 196,138 220,154 398,154" fill="none" stroke="#4ade80" stroke-width="3"/>';
          s += '<text x="206" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">12.7 V Safe Clamp</text>';
        } else {
          s += '<polyline points="50,154 190,154 196,72 214,154 398,154" fill="none" stroke="#f87171" stroke-width="3"/>';
          s += '<text x="234" y="88" font-size="11.5" font-weight="700" fill="#f87171">+150 V+ Spike!</text>';
        }
        s += '<text x="190" y="212" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Switch Opens Here</text>';
        s += sideCard(438, 56, 256, 190, "Check-Valve Orientation", [
          { text: "Diode across coil in parallel", color: "#e4e4e7", bold: true },
          { text: "Cathode band -> +12 V rail", color: "#60a5fa", bold: true },
          { text: "Anode -> MOSFET Drain", color: "#a1a1aa" },
          { sep: true },
          { text: safe ? "Normal ON: diode blocks." : "No escape path for L*dI/dt.", color: safe ? "#4ade80" : "#f87171" },
          { text: safe ? "Turn OFF: energy circulates." : "Destroys switch transistor!", color: safe ? "#4ade80" : "#f87171", bold: true },
          { text: "Parts: 1N4007 or 1N5819", color: "#a1a1aa" }
        ]);
      }
      return s + "</svg>";
    }
  );

  /* 1.4 Logic-Level MOSFET Low-Side Switch */
  register(
    "rob_ch01_l04", 4,
    "Light Finger on a Heavy Kitchen Valve Lever",
    "Never drive a 2 A motor from a GPIO pin; pick a logic-level MOSFET rated at 3.3 V/4.5 V so Rds(on) heat stays at 0.12 W.",
    { part: "logic" },
    [
      { id: "r14_part", kind: "toggle", bind: "/part", label: "MOSFET Choice", options: [
        { value: "logic", label: "Logic-Level (0.03 ohm)" },
        { value: "std", label: "Non-Logic (0.50 ohm)" }
      ]}
    ],
    [
      { title: "1. Low-side switch layout", text: "Load sits on +12 V, MOSFET switches Drain to GND via GPIO gate drive." },
      { title: "2. Always add 10k pulldown", text: "Holds gate at 0 V during ESP32 boot so motors never twitch unexpectedly." },
      { title: "3. P = I^2 * Rds(on)", text: "At 2 A, 0.03 ohm burns 0.12 W (cool); 0.50 ohm burns 2.0 W (overheats!)." }
    ],
    function (d) {
      var ok = ((d && d.part) || "logic") === "logic";
      return [
        { label: "Load Current", value: "2.0 A @ 12 V", tone: "blue" },
        { label: "Rds(on) @ 3.3V", value: ok ? "0.030 ohm" : "0.500 ohm", tone: ok ? "green" : "red" },
        { label: "Conduction Heat", value: ok ? "0.12 W (Cool)" : "2.00 W (Hot!)", tone: ok ? "green" : "red" },
        { label: "Gate Pulldown", value: "10 kOhm -> GND", tone: "base" }
      ];
    },
    "Low-side MOSFET switching and Rds(on) power calculation",
    function (d) {
      var ok = ((d && d.part) || "logic") === "logic";
      var c = ok ? "#4ade80" : "#f87171";
      var s = svgOpen("Low-side N-channel MOSFET driving a 12V 2A coil from 3.3V GPIO", "#09090d");
      s += hdr(ok ? "Logic-Level MOSFET (Safe)" : "Wrong MOSFET (Half-On Heater)", ok ? "P = 0.12 W" : "P = 2.00 W!", ok ? "green" : "red");
      s += box(34, 126, 98, 52, "ESP32 GPIO", "3.3 V / 12 mA max", "#60a5fa", "#141a26", "#93c5fd");
      s += '<line x1="132" y1="152" x2="178" y2="152" stroke="#60a5fa" stroke-width="2"/>';
      s += box(178, 134, 70, 36, "220 ohm", "Gate R", "#fbbf24", "#1b1d26", "#fbbf24");
      s += '<line x1="248" y1="152" x2="300" y2="152" stroke="#fbbf24" stroke-width="2"/>';
      /* Pulldown */
      s += '<line x1="274" y1="152" x2="274" y2="188" stroke="#94a3b8" stroke-width="1.8"/>';
      s += box(238, 188, 72, 32, "10k PD", "Safe OFF", "#475569", "#131720", "#a1a1aa");
      s += '<line x1="274" y1="220" x2="274" y2="238" stroke="#64748b" stroke-width="2"/>';
      /* MOSFET block */
      s += box(300, 126, 118, 56, ok ? "AO3400/IRLZ" : "IRF540N", ok ? "Fully Open" : "HOT! " + "2.0 W", c, ok ? "#12211a" : "#261518", c);
      /* Load above */
      s += '<line x1="359" y1="62" x2="359" y2="74" stroke="#60a5fa" stroke-width="2.2"/>';
      s += '<text x="359" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">+12 V Rail</text>';
      s += box(308, 74, 102, 36, "Motor / Valve", "2.0 A + Diode", "#60a5fa", "#141a26", "#e4e4e7");
      s += '<line x1="359" y1="110" x2="359" y2="126" stroke="#94a3b8" stroke-width="2"/>';
      s += '<line x1="359" y1="182" x2="359" y2="238" stroke="#94a3b8" stroke-width="2.2"/>';
      s += '<line x1="240" y1="238" x2="404" y2="238" stroke="#64748b" stroke-width="2.5"/>';
      s += '<text x="322" y="255" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Common GND (12 V &amp; 3.3 V tied together)</text>';
      s += sideCard(446, 56, 248, 190, "Datasheet Checklist", [
        { text: "1. Ignore Vgs(th) alone!", color: "#fbbf24", bold: true },
        { text: "Check Rds(on) at Vgs 3.3-4.5V", color: "#e4e4e7" },
        { text: "2. P = I^2 * Rds(on)", color: "#60a5fa" },
        { text: ok ? "   4 * 0.03 = 0.12 W (OK)" : "   4 * 0.50 = 2.00 W (BURN)", color: c, bold: true },
        { sep: true },
        { text: "3. Vds >= 2x supply (>= 30 V)", color: "#a1a1aa" },
        { text: "4. Flyback diode on coil", color: "#4ade80" }
      ]);
      return s + "</svg>";
    }
  );

  /* 1.5 Multimeter & Breadboard Safety */
  register(
    "rob_ch01_l05", 5,
    "Checking Tyre Pressure vs Splicing a Flow Meter",
    "Voltage probes sit beside the loop (parallel), current meters sit inside it (series), and ohms are strictly power-OFF.",
    { mode: "voltage" },
    [
      { id: "r15_mode", kind: "toggle", bind: "/mode", label: "Meter Mode", options: [
        { value: "voltage", label: "V DC (Parallel)" },
        { value: "current", label: "mA (Series)" },
        { value: "ohms", label: "Ohms (Power OFF)" }
      ]}
    ],
    [
      { title: "1. V DC goes across", text: "10 MOhm internal resistance peeks at voltage without disturbing the circuit." },
      { title: "2. mA splices in series", text: "Break one wire to insert the meter; return red lead to V/ohm right after!" },
      { title: "3. Ohms strictly OFF", text: "Power off before measuring resistor tolerance or checking breadboard splits." }
    ],
    function (d) {
      var m = (d && d.mode) || "voltage";
      if (m === "current") return [
        { label: "Connection", value: "In Series (Break)", tone: "amber" },
        { label: "Red Jack", value: "mA / A Socket", tone: "red" },
        { label: "Expected LED", value: "~9.0 mA", tone: "green" },
        { label: "After Test", value: "Return to V/ohm!", tone: "amber" }
      ];
      if (m === "ohms") return [
        { label: "Power Rail", value: "MUST BE OFF", tone: "red" },
        { label: "330 ohm 5%", value: "313.5 - 346.5 ohm", tone: "blue" },
        { label: "Rail Split?", value: "Beep Test First", tone: "green" },
        { label: "Red Jack", value: "V / ohm Socket", tone: "base" }
      ];
      return [
        { label: "Connection", value: "Parallel Across", tone: "green" },
        { label: "Meter Impedance", value: "~10 MOhm", tone: "blue" },
        { label: "Expected Vf", value: "~1.96 V", tone: "base" },
        { label: "Red Jack", value: "V / ohm Socket", tone: "green" }
      ];
    },
    "Safe multimeter probing rules on breadboards",
    function (d) {
      var m = (d && d.mode) || "voltage";
      var color = m === "voltage" ? "#4ade80" : (m === "current" ? "#fbbf24" : "#60a5fa");
      var s = svgOpen("Multimeter probe setup for voltage, current, and resistance modes", "#09090d");
      s += hdr(m === "voltage" ? "Volts Mode: Parallel Across Load" : (m === "current" ? "Current Mode: Series Inside Loop" : "Ohms Mode: Power Strictly OFF"), m === "voltage" ? "Safe 10 MOhm" : (m === "current" ? "Move Red Lead Back!" : "Unplug Supply First"), m === "current" ? "amber" : (m === "ohms" ? "blue" : "green"));
      s += box(44, 96, 134, 112, m === "ohms" ? "SUPPLY OFF" : "5.0 V USB", m === "ohms" ? "Disconnected!" : "Current-Limited", m === "ohms" ? "#f87171" : "#60a5fa", "#141821", m === "ohms" ? "#f87171" : "#e4e4e7");
      s += box(264, 96, 148, 112, "DMM Meter", m === "voltage" ? "Mode: V DC" : (m === "current" ? "Mode: mA (Series)" : "Mode: Ohm / Beep"), color, "#141a24", color);
      s += '<line x1="178" y1="126" x2="264" y2="126" stroke="' + color + '" stroke-width="2.5"/>';
      s += '<line x1="178" y1="178" x2="264" y2="178" stroke="#64748b" stroke-width="2.5"/>';
      s += '<text x="222" y="118" text-anchor="middle" font-size="10.5" fill="' + color + '">' + (m === "current" ? "Break wire here" : "Red probe") + '</text>';
      s += '<text x="222" y="196" text-anchor="middle" font-size="10.5" fill="#94a3b8">COM (Black)</text>';
      s += sideCard(440, 56, 254, 190, "Bench Safety Rules", [
        { text: "1. Disconnect power to rewire", color: "#e4e4e7" },
        { text: "2. Never probe rails in mA mode", color: "#f87171", bold: true },
        { text: "3. Check 830-pt rail center split", color: "#fbbf24" },
        { sep: true },
        { text: "5% tolerance check:", color: "#60a5fa", bold: true },
        { text: "330 ohm -> 313.5 to 346.5 ohm", color: "#a1a1aa" },
        { text: "Log actual vs simulated gap", color: "#4ade80" }
      ]);
      return s + "</svg>";
    }
  );

  /* 1.6 GPIO, Pull-Up & Non-Blocking Traffic Light */
  register(
    "rob_ch01_l06", 6,
    "Kitchen Timer & Springy Doorbell Button",
    "INPUT_PULLUP stops floating noise, 40 ms debounce filters spring bounce, and millis() replaces blocking delay().",
    { state: "green" },
    [
      { id: "r16_state", kind: "toggle", bind: "/state", label: "Traffic FSM", options: [
        { value: "green", label: "GREEN (5000 ms)" },
        { value: "yellow", label: "YELLOW (1500 ms)" },
        { value: "red", label: "RED (4000 ms)" }
      ]}
    ],
    [
      { title: "1. Active-LOW pull-up", text: "Unpressed reads HIGH (3.3 V); pressed pulls cleanly to GND (LOW)." },
      { title: "2. Debounce chatter", text: "Ignore bouncing contacts until level stays steady for 30 to 50 ms." },
      { title: "3. Non-blocking loop", text: "(uint32_t)(now - start) >= wait handles rollover without delay()." }
    ],
    function (d) {
      var st = (d && d.state) || "green";
      return [
        { label: "Active Light", value: st.toUpperCase(), tone: st === "red" ? "red" : (st === "yellow" ? "amber" : "green") },
        { label: "Pin Config", value: "INPUT_PULLUP", tone: "blue" },
        { label: "Debounce Window", value: "40 ms steady", tone: "base" },
        { label: "Blocking Calls", value: "0 delay() used", tone: "green" }
      ];
    },
    "Non-blocking ESP32 traffic light and button debounce",
    function (d) {
      var st = (d && d.state) || "green";
      var s = svgOpen("Traffic light FSM with debounced active-LOW pedestrian button waveform", "#09090d");
      s += hdr("Non-Blocking Traffic Light FSM", "Zero delay() Calls", st === "red" ? "red" : (st === "yellow" ? "amber" : "green"));
      /* Traffic light housing */
      s += '<rect x="52" y="56" width="84" height="190" rx="18" fill="#13161e" stroke="#334155" stroke-width="2"/>';
      s += '<circle cx="94" cy="94" r="21" fill="' + (st === "red" ? "#f87171" : "#2c1b1d") + '" stroke="#475569" stroke-width="1.2"/>';
      s += '<circle cx="94" cy="151" r="21" fill="' + (st === "yellow" ? "#fbbf24" : "#2b2517") + '" stroke="#475569" stroke-width="1.2"/>';
      s += '<circle cx="94" cy="208" r="21" fill="' + (st === "green" ? "#4ade80" : "#16261d") + '" stroke="#475569" stroke-width="1.2"/>';
      /* Debounce waveform */
      s += '<rect x="166" y="62" width="246" height="106" rx="10" fill="#10131a" stroke="#282d3a" stroke-width="1"/>';
      s += '<text x="180" y="82" font-size="11" font-weight="700" fill="#60a5fa">Button Bounce (5-20 ms) -> Clean Press</text>';
      s += '<polyline points="180,104 218,104 218,144 224,104 230,144 236,104 242,144 336,144 336,104 398,104" fill="none" stroke="#fbbf24" stroke-width="2.2"/>';
      s += '<line x1="242" y1="150" x2="296" y2="150" stroke="#4ade80" stroke-width="3"/>';
      s += '<text x="269" y="162" text-anchor="middle" font-size="10.5" fill="#4ade80">40 ms stable</text>';
      s += '<rect x="166" y="182" width="246" height="58" rx="10" fill="#131720" stroke="#282d3a" stroke-width="1"/>';
      s += '<text x="180" y="205" font-size="10.8" fill="#e4e4e7" font-family="' + MONO + '">(uint32_t)(now - t0) &gt;= dur</text>';
      s += '<text x="180" y="225" font-size="10.5" fill="#4ade80">Rollover-safe past 49.7 days!</text>';
      s += sideCard(436, 56, 258, 190, "Why Not delay()?", [
        { text: "delay(5000) freezes button reads", color: "#f87171" },
        { text: "Floating pins flip randomly", color: "#fbbf24" },
        { text: "INPUT_PULLUP pins read HIGH idle", color: "#4ade80" },
        { sep: true },
        { text: "ESP32 CMOS thresholds (3.3 V):", color: "#60a5fa", bold: true },
        { text: "HIGH >= 2.48 V   LOW <= 0.83 V", color: "#a1a1aa" },
        { text: "NOT 5 V tolerant!", color: "#f87171", bold: true }
      ]);
      return s + "</svg>";
    }
  );

  /* ================= CHAPTER 2: EMBEDDED FIRMWARE ================= */

  /* 2.1 C Bit Masks & Device FSM */
  register(
    "rob_ch02_l01", 7,
    "Switch Panel Bit Masks & Pure C FSM",
    "Flip one control bit with 1U << n without touching neighbors, and test your FSM on laptop before flashing.",
    { bit: "set" },
    [
      { id: "r21_bit", kind: "toggle", bind: "/bit", label: "Register Op", options: [
        { value: "set", label: "Set Bit 0 (|=)" },
        { value: "clr", label: "Clear Bit 2 (&= ~)" },
        { value: "tog", label: "Toggle Bit 5 (^=)" }
      ]}
    ],
    [
      { title: "1. Fixed-width types", text: "Use uint8_t and uint32_t plus unsigned 1U shifts for predictable widths." },
      { title: "2. volatile for live memory", text: "Stops -O2 optimization from caching ISR flags or hardware registers." },
      { title: "3. Host-testable FSM", text: "Keep IDLE->ARMED->RUNNING->FAULT free of hardware calls." }
    ],
    function (d) {
      var op = (d && d.bit) || "set";
      var val = op === "set" ? "0x25 (bit 0 ON)" : (op === "clr" ? "0x20 (bit 2 OFF)" : "0x04 (bit 5 flip)");
      return [
        { label: "Start Reg", value: "0x24 (00100100)", tone: "base" },
        { label: "Result Reg", value: val, tone: "green" },
        { label: "C Keyword", value: "volatile", tone: "amber" },
        { label: "Host Lab", value: "r02_c_device_fsm", tone: "blue" }
      ];
    },
    "Bit manipulation and host-tested device FSM",
    function (d) {
      var op = (d && d.bit) || "set";
      var bits = [0, 0, 1, 0, 0, 1, 0, 0]; /* 0x24 MSB..LSB */
      var target = op === "set" ? 7 : (op === "clr" ? 5 : 2);
      if (op === "set") bits[7] = 1;
      if (op === "clr") bits[5] = 0;
      if (op === "tog") bits[2] = 0;
      var s = svgOpen("8-bit register panel and finite state machine diagram", "#09090d");
      s += hdr("Control Register: 0x24 -> " + (op === "set" ? "0x25" : (op === "clr" ? "0x20" : "0x04")), op === "set" ? "reg |= (1U<<0)" : (op === "clr" ? "reg &= ~(1U<<2)" : "reg ^= (1U<<5)"), "blue");
      for (var i = 0; i < 8; i++) {
        var bx = 36 + i * 48;
        var bitNum = 7 - i;
        var isT = (i === target);
        s += '<rect x="' + bx + '" y="68" width="42" height="58" rx="8" fill="' + (isT ? "#1b2838" : "#131720") + '" stroke="' + (isT ? "#fbbf24" : "#334155") + '" stroke-width="' + (isT ? 2 : 1) + '"/>';
        s += '<text x="' + (bx + 21) + '" y="94" text-anchor="middle" font-size="18" font-weight="700" fill="' + (bits[i] ? "#4ade80" : "#64748b") + '">' + bits[i] + '</text>';
        s += '<text x="' + (bx + 21) + '" y="116" text-anchor="middle" font-size="10.5" fill="#94a3b8">b' + bitNum + '</text>';
      }
      /* FSM states */
      s += box(36, 174, 82, 40, "IDLE", "", "#60a5fa", "#141a26", "#93c5fd");
      s += box(136, 174, 82, 40, "ARMED", "", "#fbbf24", "#241f14", "#fbbf24");
      s += box(236, 174, 88, 40, "RUNNING", "", "#4ade80", "#13211a", "#4ade80");
      s += box(342, 174, 78, 40, "FAULT", "", "#f87171", "#261619", "#f87171");
      s += '<text x="127" y="198" text-anchor="middle" font-size="12" fill="#94a3b8">-&gt;</text>';
      s += '<text x="227" y="198" text-anchor="middle" font-size="12" fill="#94a3b8">-&gt;</text>';
      s += '<text x="333" y="198" text-anchor="middle" font-size="12" fill="#f87171">!</text>';
      s += '<text x="228" y="242" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Pure C11 FSM compiles and tests in milliseconds on host CPU</text>';
      s += sideCard(442, 56, 252, 190, "Embedded C Rules", [
        { text: "1. uint8_t / uint32_t always", color: "#e4e4e7" },
        { text: "2. Always shift unsigned (1U)", color: "#60a5fa" },
        { text: "3. volatile stops -O2 caching", color: "#fbbf24", bold: true },
        { sep: true },
        { text: "Any state + Fault -> FAULT", color: "#f87171" },
        { text: "Explicit Reset -> IDLE", color: "#4ade80" },
        { text: "clang -Wall -Wextra -Werror", color: "#a1a1aa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 2.2 ESP-IDF vs Arduino */
  register(
    "rob_ch02_l02", 8,
    "Automatic Car vs Full Workshop Dashboard",
    "Arduino speeds up hour-one demos; ESP-IDF unlocks FreeRTOS control, OTA rollback, and deterministic production builds.",
    { fw: "espidf" },
    [
      { id: "r22_fw", kind: "toggle", bind: "/fw", label: "Framework", options: [
        { value: "espidf", label: "ESP-IDF (Production)" },
        { value: "arduino", label: "Arduino (Prototype)" }
      ]}
    ],
    [
      { title: "1. Entry & config", text: "ESP-IDF boots app_main() with explicit sdkconfig and CMake builds." },
      { title: "2. Non-blocking yields", text: "vTaskDelay() yields CPU to Wi-Fi and watchdogs instead of spinning." },
      { title: "3. Watch pin rules", text: "GPIO 34-39 are input-only; keep external pull-ups off GPIO 12 strapping pin." }
    ],
    function (d) {
      var idf = ((d && d.fw) || "espidf") === "espidf";
      return [
        { label: "Entry Point", value: idf ? "app_main()" : "setup() / loop()", tone: "blue" },
        { label: "Timer API", value: idf ? "esp_timer_get_time" : "millis()", tone: "green" },
        { label: "Input-Only", value: "GPIO 34-39", tone: "amber" },
        { label: "Best Stage", value: idf ? "Product / Fleet" : "Day-1 Demo", tone: "base" }
      ];
    },
    "ESP-IDF vs Arduino-ESP32 toolchain and pin rules",
    function (d) {
      var idf = ((d && d.fw) || "espidf") === "espidf";
      var s = svgOpen("Comparison between ESP-IDF production stack and Arduino wrapper", "#09090d");
      s += hdr(idf ? "ESP-IDF: Workshop Dashboard" : "Arduino-ESP32: Quick Prototype", idf ? "CMake + FreeRTOS" : "Fast Sketches", idf ? "green" : "amber");
      s += box(36, 72, 178, 52, "Your Firmware", idf ? "app_main() + gpio_config" : "setup() / loop()", "#60a5fa", "#141a26", "#93c5fd");
      s += box(36, 136, 178, 48, idf ? "ESP-IDF APIs" : "Arduino Wrapper", idf ? "LEDC / TWAI / OTA" : "digitalWrite / Wire", idf ? "#4ade80" : "#fbbf24", "#141b19", idf ? "#4ade80" : "#fbbf24");
      s += box(36, 196, 178, 44, "FreeRTOS + ESP32 HW", "Dual-core 240 MHz", "#475569", "#131720", "#e4e4e7");
      s += sideCard(240, 62, 206, 180, "ESP32 Pin Watchlist", [
        { text: "Strapping: 0, 2, 12, 15", color: "#f87171", bold: true },
        { text: "GPIO 12 HIGH breaks boot!", color: "#f87171" },
        { sep: true },
        { text: "Input-Only: 34, 35, 36, 39", color: "#fbbf24", bold: true },
        { text: "No internal pull-ups!", color: "#a1a1aa" },
        { text: "Ideal for ADC1 sensing", color: "#4ade80" }
      ]);
      s += sideCard(466, 62, 228, 180, "Timing APIs", [
        { text: "esp_timer_get_time()", color: "#4ade80", bold: true },
        { text: "64-bit microsecond clock", color: "#a1a1aa" },
        { sep: true },
        { text: "vTaskDelay(pdMS_TO_TICKS)", color: "#60a5fa", bold: true },
        { text: "Yields CPU cleanly", color: "#a1a1aa" },
        { text: "Never busy-wait loops!", color: "#f87171" }
      ]);
      return s + "</svg>";
    }
  );

  /* 2.3 ADC Quantization & PWM Duty */
  function calc23(d) {
    var raw = parseInt((d && d.raw) || "2048", 10);
    if (isNaN(raw)) raw = 2048;
    var v = (raw / 4095) * 3.3;
    var pct = Math.round((raw / 4095) * 100);
    var onUs = Math.round((pct / 100) * 200);
    return { raw: raw, v: v, pct: pct, onUs: onUs };
  }
  register(
    "rob_ch02_l03", 9,
    "Staircase Ruler & Fast Flickering Light Switch",
    "A 12-bit ADC rounds 3.3 V into 4,096 steps (0.81 mV each); 5 kHz PWM smoothly dims LEDs via duty cycle.",
    { raw: 2048 },
    [
      { id: "r23_raw", kind: "slider", bind: "/raw", label: "Potentiometer ADC (0-4095)", min: 0, max: 4095, step: 256, unit: " cnt" }
    ],
    [
      { title: "1. 12-bit quantization", text: "3.3 V divided by 4,096 steps gives 0.806 mV per integer count." },
      { title: "2. Always pick ADC1", text: "Wi-Fi shares ADC2 hardware internally; route sensors to ADC1 (GPIO 32-39)." },
      { title: "3. PWM duty fades smoothly", text: "At 5 kHz (200 us period), 50% duty holds HIGH for 100 us every cycle." }
    ],
    function (d) {
      var c = calc23(d);
      return [
        { label: "Raw ADC (12-bit)", value: c.raw + " / 4095", tone: "blue" },
        { label: "Voltage", value: c.v.toFixed(2) + " V", tone: "green" },
        { label: "PWM Duty (5 kHz)", value: c.pct + "%", tone: "amber" },
        { label: "HIGH Pulse", value: c.onUs + " / 200 us", tone: "base" }
      ];
    },
    "Interactive 12-bit ADC to 5 kHz PWM converter",
    function (d) {
      var c = calc23(d);
      var pw = Math.max(2, Math.round((c.pct / 100) * 140));
      var s = svgOpen("ADC staircase voltage reading converted into 5 kHz PWM pulse wave", "#09090d");
      s += hdr("ADC " + c.raw + " (" + c.v.toFixed(2) + " V) -> PWM " + c.pct + "%", "1 LSB = 0.81 mV", "green");
      /* Pot bar */
      s += '<rect x="36" y="72" width="166" height="148" rx="10" fill="#131720" stroke="#282d3a" stroke-width="1"/>';
      s += '<text x="119" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e4e4e7">12-bit ADC1 Input</text>';
      var barH = Math.max(4, Math.round((c.raw / 4095) * 90));
      s += '<rect x="88" y="108" width="62" height="90" rx="6" fill="#0d1016" stroke="#334155" stroke-width="1"/>';
      s += '<rect x="92" y="' + (194 - barH) + '" width="54" height="' + barH + '" rx="4" fill="#60a5fa"/>';
      s += '<text x="119" y="212" text-anchor="middle" font-size="10.5" fill="#93c5fd">' + c.v.toFixed(2) + ' V</text>';
      /* PWM wave */
      s += '<rect x="224" y="72" width="468" height="148" rx="10" fill="#10131a" stroke="#282d3a" stroke-width="1"/>';
      s += '<text x="242" y="96" font-size="11.5" font-weight="700" fill="#fbbf24">5 kHz PWM Output (Period = 200 us, HIGH = ' + c.onUs + ' us)</text>';
      var pts = "";
      for (var k = 0; k < 3; k++) {
        var ox = 244 + k * 140;
        if (c.pct === 0) {
          pts += ox + ",190 " + (ox + 140) + ",190 ";
        } else if (c.pct === 100) {
          pts += ox + ",122 " + (ox + 140) + ",122 ";
        } else {
          pts += ox + ",190 " + ox + ",122 " + (ox + pw) + ",122 " + (ox + pw) + ",190 " + (ox + 140) + ",190 ";
        }
      }
      s += '<polyline points="' + pts.trim() + '" fill="none" stroke="#4ade80" stroke-width="3"/>';
      s += '<text x="360" y="246" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Average 16 samples on ADC1 (GPIO 32-39); shift &gt;&gt; 4 for 8-bit LEDC PWM (0..255)</text>';
      return s + "</svg>";
    }
  );

  /* 2.4 Hardware Interrupts (ISRs) & Debounce */
  register(
    "rob_ch02_l04", 10,
    "Doorbell Post-It Note (Fast ISR)",
    "Keep ISRs microsecond-short in IRAM_ATTR; never print or delay inside them, and reject bounce edges inside 10-30 ms.",
    { mode: "debounced" },
    [
      { id: "r24_mode", kind: "toggle", bind: "/mode", label: "ISR Handling", options: [
        { value: "debounced", label: "Safe IRAM + Debounce" },
        { value: "raw", label: "Raw Bounce Bug" }
      ]}
    ],
    [
      { title: "1. Mark IRAM_ATTR", text: "Keeps ISR runnable in internal RAM during ESP32 flash writes." },
      { title: "2. Defer heavy work", text: "Never call printf, malloc, or vTaskDelay inside an interrupt." },
      { title: "3. Reject bounce bursts", text: "Lock out chatter edges shorter than your debounce window." }
    ],
    function (d) {
      var ok = ((d && d.mode) || "debounced") === "debounced";
      return [
        { label: "Physical Clicks", value: "2 presses", tone: "blue" },
        { label: "Accepted Counts", value: ok ? "2 (Exact!)" : "6 (Inflated!)", tone: ok ? "green" : "red" },
        { label: "Rejected Bounce", value: ok ? "4 edges" : "0 filtered", tone: ok ? "amber" : "red" },
        { label: "Lab Module", value: "r03_irq_debounce", tone: "base" }
      ];
    },
    "Interrupt service routine timing and bounce lockout",
    function (d) {
      var ok = ((d && d.mode) || "debounced") === "debounced";
      var s = svgOpen("ISR edge arrival timeline comparing raw bounce versus debounced counting", "#09090d");
      s += hdr(ok ? "Debounced ISR: 2 Accepted, 4 Rejected" : "Raw ISR Bug: 6 False Counts!", ok ? "10 ms Lockout" : "No Filter!", ok ? "green" : "red");
      s += '<line x1="40" y1="158" x2="416" y2="158" stroke="#475569" stroke-width="2"/>';
      var edges = [
        { x: 76, t: "100ms", keep: true },
        { x: 112, t: "102ms", keep: false },
        { x: 148, t: "104ms", keep: false },
        { x: 280, t: "150ms", keep: true },
        { x: 316, t: "153ms", keep: false },
        { x: 352, t: "155ms", keep: false }
      ];
      for (var i = 0; i < edges.length; i++) {
        var e = edges[i];
        var kept = !ok || e.keep;
        var col = kept ? (e.keep ? "#4ade80" : "#f87171") : "#64748b";
        s += '<line x1="' + e.x + '" y1="98" x2="' + e.x + '" y2="158" stroke="' + col + '" stroke-width="3"/>';
        s += '<circle cx="' + e.x + '" cy="96" r="6" fill="' + col + '"/>';
        s += '<text x="' + e.x + '" y="178" text-anchor="middle" font-size="10.5" fill="' + col + '">' + e.t + '</text>';
        s += '<text x="' + e.x + '" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + col + '">' + (kept ? "CNT" : "REJ") + '</text>';
      }
      if (ok) {
        s += '<rect x="76" y="196" width="96" height="14" rx="4" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1"/>';
        s += '<text x="124" y="226" text-anchor="middle" font-size="10.5" fill="#fbbf24">10 ms lockout</text>';
      }
      s += sideCard(440, 56, 254, 190, "FORBIDDEN Inside ISR", [
        { text: "X  printf / Serial.println", color: "#f87171" },
        { text: "X  malloc / free", color: "#f87171" },
        { text: "X  vTaskDelay / blocking I2C", color: "#f87171" },
        { sep: true },
        { text: "SAFE Inside ISR:", color: "#4ade80", bold: true },
        { text: "IRAM_ATTR + volatile flag", color: "#e4e4e7" },
        { text: "uint32_t dt = now - last;", color: "#60a5fa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 2.5 UART / I2C / SPI Bus Comparison */
  register(
    "rob_ch02_l05", 11,
    "Phone Line, Party Mic, and Express Conveyor",
    "UART is 1-to-1 async, I2C shares 2 open-drain wires with 4.7k pull-ups, and SPI races full-duplex with push-pull speed.",
    { bus: "i2c" },
    [
      { id: "r25_bus", kind: "toggle", bind: "/bus", label: "Serial Bus", options: [
        { value: "uart", label: "UART (2 wire)" },
        { value: "i2c", label: "I2C (4.7k Pull-Up)" },
        { value: "spi", label: "SPI (4 wire Fast)" }
      ]}
    ],
    [
      { title: "1. UART for logs & GPS", text: "TX->RX cross-wired, 115200 8N1 gives ~11.5 kB/s (10 bits per byte)." },
      { title: "2. I2C shares addresses", text: "External 4.7 kOhm pull-ups lift SDA/SCL HIGH for 100/400 kHz reads." },
      { title: "3. SPI pushes megahertz", text: "Dedicated MOSI/MISO/SCLK + one CS pin per slave for IMUs & SD cards." }
    ],
    function (d) {
      var b = (d && d.bus) || "i2c";
      if (b === "uart") return [
        { label: "Wires", value: "TX, RX, GND", tone: "blue" },
        { label: "Topology", value: "1-to-1 Async", tone: "base" },
        { label: "115200 8N1", value: "11.5 kB/s max", tone: "green" },
        { label: "Typical Use", value: "Logs / GPS / LiDAR", tone: "amber" }
      ];
      if (b === "spi") return [
        { label: "Wires", value: "MOSI/MISO/CLK/CS", tone: "blue" },
        { label: "Topology", value: "1 CS per slave", tone: "base" },
        { label: "Speed", value: "1 - 20+ MHz", tone: "green" },
        { label: "Typical Use", value: "SD Card / Fast IMU", tone: "amber" }
      ];
      return [
        { label: "Wires", value: "SDA, SCL, GND", tone: "blue" },
        { label: "Pull-Ups", value: "4.7 kOhm to 3.3V", tone: "amber" },
        { label: "Speed", value: "100 / 400 kHz", tone: "green" },
        { label: "Typical Use", value: "BME280 / IMU / OLED", tone: "base" }
      ];
    },
    "Comparing UART, I2C, and SPI robotics buses",
    function (d) {
      var b = (d && d.bus) || "i2c";
      var s = svgOpen("Wiring topology comparison for UART, I2C, and SPI serial buses", "#09090d");
      s += hdr(b === "uart" ? "UART: Private 2-Wire Phone Line" : (b === "spi" ? "SPI: Express Full-Duplex Conveyor" : "I2C: Shared Party-Line Bus"), b.toUpperCase() + " Topology", "blue");
      s += box(36, 98, 128, 108, "ESP32", "Master / Host", "#60a5fa", "#141a26", "#93c5fd");
      if (b === "uart") {
        s += '<line x1="164" y1="126" x2="296" y2="126" stroke="#4ade80" stroke-width="2.5"/>';
        s += '<line x1="164" y1="176" x2="296" y2="176" stroke="#fbbf24" stroke-width="2.5"/>';
        s += '<text x="230" y="118" text-anchor="middle" font-size="10.5" fill="#4ade80">TX -&gt; RX</text>';
        s += '<text x="230" y="168" text-anchor="middle" font-size="10.5" fill="#fbbf24">RX &lt;- TX</text>';
        s += box(296, 106, 120, 92, "GPS / PC", "115200 8N1", "#4ade80", "#13211a", "#4ade80");
      } else if (b === "i2c") {
        s += '<text x="218" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">4.7k Pull-Ups to 3.3 V</text>';
        s += '<line x1="204" y1="80" x2="204" y2="124" stroke="#fbbf24" stroke-width="2"/>';
        s += '<line x1="232" y1="80" x2="232" y2="152" stroke="#fbbf24" stroke-width="2"/>';
        s += '<line x1="164" y1="124" x2="416" y2="124" stroke="#4ade80" stroke-width="2.5"/>';
        s += '<line x1="164" y1="152" x2="416" y2="152" stroke="#60a5fa" stroke-width="2.5"/>';
        s += box(256, 178, 74, 42, "IMU", "0x68", "#4ade80", "#13211a", "#4ade80");
        s += box(342, 178, 74, 42, "BME280", "0x76", "#60a5fa", "#141a26", "#93c5fd");
      } else {
        s += '<line x1="164" y1="108" x2="296" y2="108" stroke="#4ade80" stroke-width="2.2"/>';
        s += '<line x1="164" y1="134" x2="296" y2="134" stroke="#60a5fa" stroke-width="2.2"/>';
        s += '<line x1="164" y1="160" x2="296" y2="160" stroke="#fbbf24" stroke-width="2.2"/>';
        s += '<line x1="164" y1="186" x2="296" y2="186" stroke="#f87171" stroke-width="2.2"/>';
        s += '<text x="230" y="103" text-anchor="middle" font-size="10.5" fill="#4ade80">MOSI</text>';
        s += '<text x="230" y="129" text-anchor="middle" font-size="10.5" fill="#60a5fa">MISO</text>';
        s += '<text x="230" y="155" text-anchor="middle" font-size="10.5" fill="#fbbf24">SCLK (10 MHz)</text>';
        s += '<text x="230" y="181" text-anchor="middle" font-size="10.5" fill="#f87171">CS (active LOW)</text>';
        s += box(296, 98, 120, 108, "SD / IMU", "Full Duplex", "#4ade80", "#13211a", "#4ade80");
      }
      s += sideCard(442, 56, 252, 190, "Bring-Up Checklist", [
        { text: "1. Common GND always wired", color: "#e4e4e7" },
        { text: "2. 3.3 V logic (no 5 V pins)", color: "#f87171" },
        { text: "3. I2C scan prints hex address", color: "#4ade80" },
        { sep: true },
        { text: "4. Always enforce read timeout", color: "#fbbf24", bold: true },
        { text: "Unplugged SDA must NOT hang", color: "#a1a1aa" },
        { text: "Log CSV with ms timestamps", color: "#60a5fa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 2.6 Wi-Fi / BLE Dead-Man Timeout */
  register(
    "rob_ch02_l06", 12,
    "Dead-Man Switch on a Train Lever",
    "Silence over Wi-Fi or BLE is a stop command: drop output to 0 inside 1.5 s and reconnect with exponential backoff.",
    { link: "connected" },
    [
      { id: "r26_link", kind: "toggle", bind: "/link", label: "Link Status", options: [
        { value: "connected", label: "Heartbeat Alive" },
        { value: "dropped", label: "Signal Lost (>1.5s)" }
      ]}
    ],
    [
      { title: "1. Validate & clamp", text: "Check framing and clamp speeds strictly inside [-100, +100]." },
      { title: "2. Enforce 1.5 s timeout", text: "Missing heartbeats force SAFE_DEFAULT (speed = 0 / OFF)." },
      { title: "3. Exponential backoff", text: "Retry at 1 s, 2 s, 4 s, 8 s (cap 30 s) without freezing safety loops." }
    ],
    function (d) {
      var up = ((d && d.link) || "connected") === "connected";
      return [
        { label: "Radio Link", value: up ? "ACTIVE" : "DROPPED", tone: up ? "green" : "red" },
        { label: "Output Cmd", value: up ? "Speed = 50%" : "SAFE_DEFAULT (0)", tone: up ? "blue" : "amber" },
        { label: "Timeout Cap", value: "1500 ms", tone: "base" },
        { label: "Reconnect", value: up ? "Idle" : "1s -> 2s -> 4s..", tone: up ? "green" : "amber" }
      ];
    },
    "Wireless dead-man timeout and backoff reconnect",
    function (d) {
      var up = ((d && d.link) || "connected") === "connected";
      var c = up ? "#4ade80" : "#f87171";
      var s = svgOpen("Flutter app connected via BLE or Wi-Fi to ESP32 with dead-man timeout", "#09090d");
      s += hdr(up ? "BLE/Wi-Fi Active: Heartbeat OK" : "Signal Lost > 1.5 s -> SAFE STOP!", up ? "Output Running" : "Speed Forced 0", up ? "green" : "red");
      s += box(36, 108, 126, 78, "Flutter App", up ? "TX every 250ms" : "Out of Range", "#60a5fa", "#141a26", "#93c5fd");
      s += '<line x1="162" y1="147" x2="278" y2="147" stroke="' + c + '" stroke-width="3" stroke-dasharray="' + (up ? "none" : "8 6") + '"/>';
      s += '<text x="220" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="' + c + '">' + (up ? "Heartbeat OK" : "X  SILENCE") + '</text>';
      s += box(278, 108, 138, 78, "ESP32 Node", up ? "PWM = 50%" : "SAFE_DEFAULT = 0", c, up ? "#12211a" : "#261619", c);
      s += '<text x="226" y="232" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Wi-Fi TX bursts: 150-240 mA   |   BLE: low power, no router needed</text>';
      s += sideCard(440, 56, 254, 190, "3 Mandatory Rules", [
        { text: "1. Heartbeat timeout = 1500 ms", color: "#fbbf24", bold: true },
        { text: "2. Clamp cmds [-100, +100]", color: "#60a5fa" },
        { text: "3. Backoff: 1, 2, 4, 8 .. 30 s", color: "#4ade80" },
        { sep: true },
        { text: "On restore: require a fresh", color: "#e4e4e7" },
        { text: "valid command before moving!", color: "#f87171", bold: true }
      ]);
      return s + "</svg>";
    }
  );

  /* ================= CHAPTER 3: REAL-TIME & INDUSTRIAL FIRMWARE ================= */

  /* 3.1 FreeRTOS Scheduling & Jitter */
  register(
    "rob_ch03_l01", 13,
    "Emergency Room Triage Desk",
    "Higher FreeRTOS priority preempts telemetry immediately; vTaskDelayUntil locks your 100 Hz control loop to exact 10 ms ticks.",
    { api: "until" },
    [
      { id: "r31_api", kind: "toggle", bind: "/api", label: "Timing API", options: [
        { value: "until", label: "vTaskDelayUntil (Exact)" },
        { value: "delay", label: "vTaskDelay (Drifts)" }
      ]}
    ],
    [
      { title: "1. Higher number = urgent", text: "Control (prio 5) preempts telemetry (prio 2) within microseconds." },
      { title: "2. Anchor to wall clock", text: "vTaskDelayUntil prevents execution time from adding loop drift." },
      { title: "3. Watch stack headroom", text: "Check uxTaskGetStackHighWaterMark() and keep >= 25% free." }
    ],
    function (d) {
      var u = ((d && d.api) || "until") === "until";
      return [
        { label: "Control Rate", value: u ? "100.0 Hz Exact" : "84-91 Hz Drift", tone: u ? "green" : "red" },
        { label: "Jitter", value: u ? "< 1 ms" : "2-14 ms", tone: u ? "green" : "amber" },
        { label: "Prio Order", value: "Higher = Urgent", tone: "blue" },
        { label: "Stack Margin", value: ">= 25% Free", tone: "base" }
      ];
    },
    "FreeRTOS preemptive scheduling and jitter comparison",
    function (d) {
      var u = ((d && d.api) || "until") === "until";
      var s = svgOpen("FreeRTOS timeline comparing vTaskDelayUntil versus drifting vTaskDelay", "#09090d");
      s += hdr(u ? "vTaskDelayUntil: Crisp 10 ms Grid" : "vTaskDelay: Accumulating Drift", u ? "Sub-ms Jitter" : "Period Stretches!", u ? "green" : "red");
      /* Lanes */
      s += '<text x="36" y="108" font-size="11" font-weight="700" fill="#4ade80">Control (P5)</text>';
      s += '<line x1="126" y1="104" x2="420" y2="104" stroke="#282d3a" stroke-width="2"/>';
      var xs = u ? [136, 206, 276, 346] : [136, 218, 308, 392];
      for (var i = 0; i < xs.length; i++) {
        s += '<rect x="' + xs[i] + '" y="86" width="18" height="36" rx="4" fill="#4ade80"/>';
        s += '<text x="' + (xs[i] + 9) + '" y="140" text-anchor="middle" font-size="10.5" fill="' + (u ? "#4ade80" : "#f87171") + '">' + (u ? (i * 10) + "ms" : [0, 12, 25, 37][i] + "ms") + '</text>';
      }
      s += '<text x="36" y="188" font-size="11" font-weight="700" fill="#60a5fa">Logger (P2)</text>';
      s += '<line x1="126" y1="184" x2="420" y2="184" stroke="#282d3a" stroke-width="2"/>';
      s += '<rect x="156" y="168" width="48" height="32" rx="4" fill="#60a5fa" fill-opacity="0.7"/>';
      s += '<rect x="226" y="168" width="48" height="32" rx="4" fill="#60a5fa" fill-opacity="0.7"/>';
      s += '<rect x="296" y="168" width="48" height="32" rx="4" fill="#60a5fa" fill-opacity="0.7"/>';
      s += sideCard(442, 56, 252, 190, "Priority Map (FreeRTOS)", [
        { text: "Prio 5: Control / Safety (100Hz)", color: "#4ade80", bold: true },
        { text: "Prio 4: IMU Sensor Read", color: "#60a5fa" },
        { text: "Prio 2: Wi-Fi / Telemetry", color: "#fbbf24" },
        { text: "Prio 0: Idle Task", color: "#a1a1aa" },
        { sep: true },
        { text: "Always monitor stack:", color: "#e4e4e7" },
        { text: "uxTaskGetStackHighWaterMark()", color: "#60a5fa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 3.2 Bounded Ring Buffer & Priority Inversion */
  register(
    "rob_ch03_l02", 14,
    "Short Ticket Tray & Pantry Key Inversion",
    "Bounded static ring buffers prevent heap crashes and log dropped samples; mutex priority inheritance defeats inversion.",
    { state: "normal" },
    [
      { id: "r32_state", kind: "toggle", bind: "/state", label: "Pipeline Mode", options: [
        { value: "normal", label: "Ring OK (5/8 used)" },
        { value: "overflow", label: "Full + Dropped=4" }
      ]}
    ],
    [
      { title: "1. Zero heap malloc", text: "Static ring capacity (8 slots) guarantees bounded RAM forever." },
      { title: "2. Count every drop", text: "Full buffer drops newest item and increments dropped counter visibly." },
      { title: "3. Mutex, not semaphore", text: "Priority inheritance lets Low finish so High never starves behind Medium." }
    ],
    function (d) {
      var full = ((d && d.state) || "normal") === "overflow";
      return [
        { label: "Capacity", value: "8 Static Slots", tone: "blue" },
        { label: "Used", value: full ? "8 / 8 (FULL)" : "5 / 8 Slots", tone: full ? "red" : "green" },
        { label: "Dropped Count", value: full ? "4 Dropped" : "0 Dropped", tone: full ? "amber" : "green" },
        { label: "Lock Type", value: "Mutex (Inherit)", tone: "base" }
      ];
    },
    "Bounded SPSC ring buffer and mutex priority inheritance",
    function (d) {
      var full = ((d && d.state) || "normal") === "overflow";
      var used = full ? 8 : 5;
      var s = svgOpen("8-slot bounded FIFO ring buffer showing tail, head, and dropped count", "#09090d");
      s += hdr(full ? "Ring Full: Overload Visible (dropped=4)" : "Bounded Ring Buffer: 5/8 Healthy", "Lab r04_rtos_ring", full ? "amber" : "green");
      for (var i = 0; i < 8; i++) {
        var bx = 38 + i * 48;
        var filled = i < used;
        s += '<rect x="' + bx + '" y="94" width="42" height="54" rx="8" fill="' + (filled ? (full ? "#2b1d17" : "#15251f") : "#131720") + '" stroke="' + (filled ? (full ? "#fbbf24" : "#4ade80") : "#334155") + '" stroke-width="1.6"/>';
        s += '<text x="' + (bx + 21) + '" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (filled ? "#e4e4e7" : "#475569") + '">' + (filled ? ("#" + (i + 1)) : "-") + '</text>';
        s += '<text x="' + (bx + 21) + '" y="168" text-anchor="middle" font-size="10.5" fill="#94a3b8">[' + i + ']</text>';
      }
      s += '<text x="228" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="' + (full ? "#f87171" : "#4ade80") + '">' + (full ? "Producer pushed 12 -> 8 kept, 4 dropped visibly!" : "FIFO wrap-around keeps O(1) latency, zero malloc()") + '</text>';
      s += sideCard(442, 56, 252, 190, "Priority Inversion Fix", [
        { text: "Bug (Mars Pathfinder):", color: "#f87171", bold: true },
        { text: "Med preempts Low holding lock", color: "#a1a1aa" },
        { text: "-> High starves indefinitely!", color: "#f87171" },
        { sep: true },
        { text: "Fix: xSemaphoreCreateMutex()", color: "#4ade80", bold: true },
        { text: "Boosts Low temporarily so", color: "#e4e4e7" },
        { text: "High gets the lock fast.", color: "#4ade80" }
      ]);
      return s + "</svg>";
    }
  );

  /* 3.3 Watchdog & Fail-Safe Latch */
  register(
    "rob_ch03_l03", 15,
    "Guard Dog Waiting for Three Green Stamps",
    "Feed the watchdog ONLY when control, sensor, and comms all check healthy; severe faults latch actuators at 0.",
    { health: "ok" },
    [
      { id: "r33_health", kind: "toggle", bind: "/health", label: "System Mask", options: [
        { value: "ok", label: "0x07 All Healthy" },
        { value: "fault", label: "Sensor Missing -> Latch" }
      ]}
    ],
    [
      { title: "1. Multi-task health mask", text: "Require SENSOR (0x01) + CONTROL (0x02) + COMMS (0x04) before kicking." },
      { title: "2. Never blind-kick in ISR", text: "Timer ISR feeding masks deadlocks and keeps hung robots running." },
      { title: "3. Latch severe faults", text: "FAULT_LATCHED forces output 0 until fault clears AND reset runs." }
    ],
    function (d) {
      var ok = ((d && d.health) || "ok") === "ok";
      return [
        { label: "Health Mask", value: ok ? "0x07 (All Green)" : "0x06 (Sensor Dead)", tone: ok ? "green" : "red" },
        { label: "System State", value: ok ? "HEALTHY" : "FAULT_LATCHED", tone: ok ? "green" : "red" },
        { label: "Actuator Cmd", value: ok ? "Enabled" : "FORCED 0 (SAFE)", tone: ok ? "blue" : "amber" },
        { label: "WDT Timeout", value: "3000 ms", tone: "base" }
      ];
    },
    "Watchdog supervisor bitmask and fault latching",
    function (d) {
      var ok = ((d && d.health) || "ok") === "ok";
      var s = svgOpen("Three-task watchdog supervisor health mask leading to actuator enable or fault latch", "#09090d");
      s += hdr(ok ? "Mask 0x07: Watchdog Fed Safely" : "Sensor Timeout: FAULT_LATCHED!", "Lab r05_watchdog", ok ? "green" : "red");
      s += box(36, 70, 128, 42, "SENSOR (0x01)", ok ? "Alive" : "TIMEOUT!", ok ? "#4ade80" : "#f87171", ok ? "#13211a" : "#261619", ok ? "#4ade80" : "#f87171");
      s += box(36, 126, 128, 42, "CONTROL (0x02)", "Alive", "#4ade80", "#13211a", "#4ade80");
      s += box(36, 182, 128, 42, "COMMS (0x04)", "Alive", "#4ade80", "#13211a", "#4ade80");
      s += '<line x1="164" y1="91" x2="218" y2="147" stroke="' + (ok ? "#4ade80" : "#f87171") + '" stroke-width="2"/>';
      s += '<line x1="164" y1="147" x2="218" y2="147" stroke="#4ade80" stroke-width="2"/>';
      s += '<line x1="164" y1="203" x2="218" y2="147" stroke="#4ade80" stroke-width="2"/>';
      s += box(218, 112, 188, 70, ok ? "Kick WDT (OK)" : "FAULT_LATCHED", ok ? "Actuator Enabled" : "Output = 0 (Locked)", ok ? "#4ade80" : "#f87171", ok ? "#13211a" : "#261619", ok ? "#4ade80" : "#f87171");
      s += sideCard(434, 56, 260, 190, "3 Defense Layers", [
        { text: "1. TWDT resets hung firmware", color: "#60a5fa" },
        { text: "2. BOD holds reset on low V", color: "#fbbf24" },
        { text: "3. FAULT_LATCHED needs reset", color: "#4ade80", bold: true },
        { sep: true },
        { text: "Log esp_reset_reason() at boot!", color: "#e4e4e7" },
        { text: "Hardware E-stop always required.", color: "#f87171", bold: true }
      ]);
      return s + "</svg>";
    }
  );

  /* 3.4 CAN/TWAI & RS-485/Modbus CRC-16 */
  register(
    "rob_ch03_l04", 16,
    "Twin Twisted Wires & Tamper Seal CRC-16",
    "120 ohm end resistors measure 60 ohm across power-OFF CAN/RS-485; CRC-16 (0xA001) rejects corrupted frames immediately.",
    { term: "both" },
    [
      { id: "r34_term", kind: "toggle", bind: "/term", label: "Termination", options: [
        { value: "both", label: "Both Ends (60 ohm)" },
        { value: "missing", label: "Missing (Echo Noise)" }
      ]}
    ],
    [
      { title: "1. Differential noise cancel", text: "Twisted A/B or CAN_H/L lift together so subtraction erases EMI." },
      { title: "2. 120 || 120 = 60 ohm", text: "Power-OFF meter check verifies both end terminators are fitted." },
      { title: "3. Little-endian CRC-16", text: "Modbus 0x0BC4 transmits on the wire as low byte 0xC4, high 0x0B." }
    ],
    function (d) {
      var ok = ((d && d.term) || "both") === "both";
      return [
        { label: "Power-OFF Ohms", value: ok ? "~60 ohm (OK)" : "High / Open!", tone: ok ? "green" : "red" },
        { label: "Signal Quality", value: ok ? "Clean Edges" : "Reflections!", tone: ok ? "green" : "red" },
        { label: "CRC-16 Poly", value: "0xA001 (Modbus)", tone: "blue" },
        { label: "Test Vector", value: "0xC4, 0x0B", tone: "base" }
      ];
    },
    "CAN/RS-485 120-ohm termination and CRC-16 verification",
    function (d) {
      var ok = ((d && d.term) || "both") === "both";
      var c = ok ? "#4ade80" : "#f87171";
      var s = svgOpen("Differential two-node CAN or RS-485 trunk cable with 120 ohm termination", "#09090d");
      s += hdr(ok ? "Terminated Trunk: 60 ohm Measured" : "Missing Terminators: Signal Echoes!", "Lab r06_can_modbus", ok ? "green" : "red");
      /* End resistors */
      if (ok) {
        s += box(32, 108, 48, 80, "120", "ohm", "#fbbf24", "#241f14", "#fbbf24");
        s += box(374, 108, 48, 80, "120", "ohm", "#fbbf24", "#241f14", "#fbbf24");
      } else {
        s += '<text x="56" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">OPEN</text>';
        s += '<text x="398" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">ECHO</text>';
      }
      s += '<line x1="80" y1="130" x2="374" y2="130" stroke="' + c + '" stroke-width="3"/>';
      s += '<line x1="80" y1="166" x2="374" y2="166" stroke="#60a5fa" stroke-width="3"/>';
      s += box(112, 62, 102, 42, "Node A", "ESP32 + Xcvr", "#60a5fa", "#141a26", "#93c5fd");
      s += box(246, 192, 102, 42, "Node B", "ESP32 + Xcvr", "#4ade80", "#13211a", "#4ade80");
      s += sideCard(442, 56, 252, 190, "Modbus CRC-16 Check", [
        { text: "Frame: 01 03 00 00 00 02", color: "#e4e4e7", bold: true },
        { text: "Poly: 0xA001   Init: 0xFFFF", color: "#60a5fa" },
        { text: "Wire CRC: 0xC4, 0x0B (LE)", color: "#4ade80", bold: true },
        { sep: true },
        { text: "1-bit flip -> Rejected!", color: "#fbbf24" },
        { text: "RS-485 DE/RE waits TX done.", color: "#a1a1aa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 3.5 Logic Analyzer & SWD/JTAG */
  register(
    "rob_ch03_l05", 17,
    "Diary, Traffic Camera, and X-Ray Vision",
    "Sample logic analyzers at 4x-10x bus clock to spot missing NACKs and swapped CS pins without printf timing bugs.",
    { tool: "la" },
    [
      { id: "r35_tool", kind: "toggle", bind: "/tool", label: "Debug Tool", options: [
        { value: "la", label: "Logic Analyzer" },
        { value: "jtag", label: "SWD / JTAG" }
      ]}
    ],
    [
      { title: "1. Structured logs first", text: "[ms][LVL][TAG] key=val logs avoid random noisy prints." },
      { title: "2. Oversample 4x to 10x", text: "Capture 400 kHz I2C at >= 4 MHz to decode ACK/NACK accurately." },
      { title: "3. Watchpoints catch memory", text: "JTAG/SWD halts CPU on the exact line corrupting a variable." }
    ],
    function (d) {
      var la = ((d && d.tool) || "la") === "la";
      return [
        { label: "Best For", value: la ? "I2C/SPI/UART/PWM" : "Crashes / RAM Bugs", tone: "blue" },
        { label: "Sample Rule", value: la ? ">= 4x-10x Clock" : "Live Breakpoint", tone: "green" },
        { label: "Timing Impact", value: "Zero printf drift", tone: "green" },
        { label: "Blind Spot", value: la ? "Hides Analog Shape" : "Needs Debug Pins", tone: "amber" }
      ];
    },
    "Debugging hierarchy: logs, logic analyzer, and JTAG",
    function (d) {
      var la = ((d && d.tool) || "la") === "la";
      var s = svgOpen("Digital waveform decode and JTAG debugging diagram", "#09090d");
      s += hdr(la ? "Logic Analyzer: 8 MHz Capture on 400 kHz I2C" : "SWD / JTAG: Hardware Watchpoint", la ? "20x Oversample" : "Exact Line Trace", "blue");
      if (la) {
        s += '<rect x="34" y="64" width="384" height="168" rx="10" fill="#10131a" stroke="#282d3a" stroke-width="1"/>';
        s += '<text x="48" y="96" font-size="11" font-weight="700" fill="#60a5fa">SCL</text>';
        s += '<polyline points="86,104 106,104 106,82 126,82 126,104 146,104 146,82 166,82 166,104 186,104 186,82 206,82 206,104 226,104 226,82 246,82 246,104 398,104" fill="none" stroke="#60a5fa" stroke-width="2.2"/>';
        s += '<text x="48" y="156" font-size="11" font-weight="700" fill="#4ade80">SDA</text>';
        s += '<polyline points="86,142 126,142 126,164 186,164 186,142 266,142 266,164 316,164 316,142 398,142" fill="none" stroke="#4ade80" stroke-width="2.2"/>';
        s += pill(120, 184, 146, 26, "Addr 0x3C [NACK!]", "#f87171", "#261619", "#f87171", 10.8);
        s += pill(280, 184, 120, 26, "Try 0x3D [ACK]", "#4ade80", "#13211a", "#4ade80", 10.8);
      } else {
        s += box(38, 78, 174, 62, "ESP32 CPU", "Halted at PC=0x400d...", "#f87171", "#261619", "#f87171");
        s += box(240, 78, 174, 62, "OpenOCD + GDB", "Call Stack &amp; Regs", "#60a5fa", "#141a26", "#93c5fd");
        s += box(38, 162, 376, 62, "Hardware Data Watchpoint", "Breaks the exact instant variable X changes", "#4ade80", "#13211a", "#4ade80");
      }
      s += sideCard(442, 56, 252, 190, "Rule of Thumb", [
        { text: "1. Logs = quick overview", color: "#e4e4e7" },
        { text: "2. LA = exact bus protocol", color: "#60a5fa", bold: true },
        { text: "3. Scope = analog rise/ringing", color: "#fbbf24" },
        { text: "4. JTAG = live RAM &amp; backtrace", color: "#4ade80", bold: true },
        { sep: true },
        { text: "Always clip probe GND first!", color: "#f87171" }
      ]);
      return s + "</svg>";
    }
  );

  /* 3.6 Firmware CI & Dual-Slot A/B OTA Rollback */
  register(
    "rob_ch03_l06", 18,
    "Two Runways & a Safety Undo Button",
    "Never overwrite your only running firmware; A/B OTA boots on probation and rolls back automatically if self-test fails.",
    { boot: "ok" },
    [
      { id: "r36_boot", kind: "toggle", bind: "/boot", label: "OTA Self-Test", options: [
        { value: "ok", label: "Self-Test PASS" },
        { value: "fail", label: "Crash -> Rollback" }
      ]}
    ],
    [
      { title: "1. Flash inactive slot", text: "v1.3.0 writes to ota_1 while v1.2.0 stays safe inside ota_0." },
      { title: "2. Boot PENDING_VERIFY", text: "Check sensors, heap, and network BEFORE calling mark_valid." },
      { title: "3. Automatic rollback", text: "Crash or WDT timeout reverts straight back to v1.2.0." }
    ],
    function (d) {
      var ok = ((d && d.boot) || "ok") === "ok";
      return [
        { label: "Active Slot", value: ok ? "ota_1 (v1.3.0)" : "ota_0 (v1.2.0)", tone: ok ? "green" : "amber" },
        { label: "Self-Test", value: ok ? "PASS -> Validated" : "FAIL -> Reverted", tone: ok ? "green" : "red" },
        { label: "Fleet Bricked", value: "0 Units", tone: "green" },
        { label: "CI Flags", value: "-Wall -Werror", tone: "blue" }
      ];
    },
    "Dual-slot A/B OTA partition layout and rollback",
    function (d) {
      var ok = ((d && d.boot) || "ok") === "ok";
      var s = svgOpen("ESP32 4 MB flash map showing dual-slot A/B OTA partitions and rollback", "#09090d");
      s += hdr(ok ? "OTA v1.3.0 Verified Permanent" : "Crash in Probation -> Rolled Back!", "4 MB Flash Map", ok ? "green" : "amber");
      s += box(36, 98, 72, 74, "NVS", "24 KB", "#64748b", "#141821", "#a1a1aa");
      s += box(116, 98, 66, 74, "otadata", "8 KB", "#fbbf24", "#241f14", "#fbbf24");
      s += box(190, 98, 108, 74, "ota_0", "v1.2.0 (Safe)", ok ? "#475569" : "#4ade80", ok ? "#141821" : "#13211a", ok ? "#a1a1aa" : "#4ade80");
      s += box(306, 98, 108, 74, "ota_1", "v1.3.0 (New)", ok ? "#4ade80" : "#f87171", ok ? "#13211a" : "#261619", ok ? "#4ade80" : "#f87171");
      s += '<text x="225" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="' + (ok ? "#4ade80" : "#fbbf24") + '">' + (ok ? "mark_app_valid() called AFTER sensors + MQTT pass" : "Reverted safely to untouched ota_0 (v1.2.0)!") + '</text>';
      s += sideCard(438, 56, 256, 190, "Release Discipline", [
        { text: "1. SemVer: MAJOR.MINOR.PATCH", color: "#60a5fa", bold: true },
        { text: "2. Print Git SHA on boot banner", color: "#e4e4e7" },
        { text: "3. Host CI + ASan/UBSan tests", color: "#4ade80" },
        { sep: true },
        { text: "Never update while motors run!", color: "#f87171", bold: true },
        { text: "Require IDLE + battery OK.", color: "#a1a1aa" }
      ]);
      return s + "</svg>";
    }
  );

  /* ================= CHAPTER 4: PCB DESIGN & MANUFACTURING ================= */

  /* 4.1 Power Budget: LDO vs Buck */
  function calc41(d) {
    var vin = (d && d.vin === "5v") ? 5.0 : 12.0;
    var ma = parseInt((d && d.load) || "500", 10);
    if (isNaN(ma)) ma = 500;
    var amps = ma / 1000;
    var pOut = 3.3 * amps;
    var pLdo = (vin - 3.3) * amps;
    var pBuck = pOut * (1 / 0.9 - 1);
    return { vin: vin, ma: ma, pOut: pOut, pLdo: pLdo, pBuck: pBuck };
  }
  register(
    "rob_ch04_l01", 19,
    "Building Plumbing & Thermal Valve Check",
    "LDOs burn extra voltage as heat (4.35 W at 12->3.3 V, 500 mA); a 90% buck loses only 0.18 W.",
    { vin: "12v", load: 500 },
    [
      { id: "r41_vin", kind: "toggle", bind: "/vin", label: "Input Rail", options: [{ value: "12v", label: "12 V Battery" }, { value: "5v", label: "5 V Rail" }] },
      { id: "r41_load", kind: "slider", bind: "/load", label: "Peak 3.3V Load", min: 100, max: 1000, step: 100, unit: " mA" }
    ],
    [
      { title: "1. Sum PEAK currents", text: "Include ESP32 Wi-Fi TX bursts (240 mA), not just sleep average." },
      { title: "2. Add 30-50% margin", text: "500 mA peak calls for a >= 1.0 A rated regulator." },
      { title: "3. Compare LDO vs Buck", text: "Wide voltage drops demand switching bucks to prevent shutdown." }
    ],
    function (d) {
      var c = calc41(d);
      return [
        { label: "3.3V Load Power", value: c.pOut.toFixed(2) + " W", tone: "blue" },
        { label: "LDO Heat Loss", value: c.pLdo.toFixed(2) + " W", tone: c.pLdo > 0.8 ? "red" : "amber" },
        { label: "Buck Heat (90%)", value: c.pBuck.toFixed(2) + " W", tone: "green" },
        { label: "Lab Module", value: "r07_power_budget", tone: "base" }
      ];
    },
    "Interactive LDO vs buck converter thermal calculator",
    function (d) {
      var c = calc41(d);
      var ldoW = Math.min(240, Math.round((c.pLdo / 8.7) * 240) + 12);
      var buckW = Math.min(240, Math.round((c.pBuck / 8.7) * 240) + 12);
      var s = svgOpen("Bar chart comparing LDO linear heat loss against switching buck heat loss", "#09090d");
      s += hdr(c.vin.toFixed(0) + " V -> 3.3 V @ " + c.ma + " mA Peak", c.pLdo > 1.0 ? "Use Buck Converter!" : "Check Package Temp", c.pLdo > 1.0 ? "red" : "amber");
      s += '<rect x="38" y="72" width="376" height="162" rx="10" fill="#131720" stroke="#282d3a" stroke-width="1"/>';
      s += '<text x="56" y="102" font-size="11.5" font-weight="700" fill="#f87171">Linear LDO Heat = ' + c.pLdo.toFixed(2) + ' W</text>';
      s += '<rect x="56" y="112" width="' + ldoW + '" height="28" rx="6" fill="#f87171"/>';
      s += '<text x="56" y="168" font-size="11.5" font-weight="700" fill="#4ade80">90% Buck Loss = ' + c.pBuck.toFixed(2) + ' W</text>';
      s += '<rect x="56" y="178" width="' + buckW + '" height="28" rx="6" fill="#4ade80"/>';
      s += sideCard(440, 56, 254, 190, "BOM Essentials", [
        { text: "1. Designator &amp; Value", color: "#e4e4e7" },
        { text: "2. Exact Footprint", color: "#60a5fa" },
        { text: "3. Primary MPN + Alt Source", color: "#4ade80", bold: true },
        { sep: true },
        { text: "Always add input fuse +", color: "#fbbf24" },
        { text: "reverse-polarity protection!", color: "#f87171", bold: true }
      ]);
      return s + "</svg>";
    }
  );

  /* 4.2 KiCad Schematic & ERC */
  register(
    "rob_ch04_l02", 20,
    "Architect's Electrical Wiring Blueprint",
    "Tidy left-to-right blocks, EN RC delay, decoupling caps, test points, and PWR_FLAG deliver zero-error KiCad ERC.",
    { erc: "clean" },
    [
      { id: "r42_erc", kind: "toggle", bind: "/erc", label: "ERC State", options: [
        { value: "clean", label: "0 Errors (Ready)" },
        { value: "missing", label: "Missing PWR_FLAG" }
      ]}
    ],
    [
      { title: "1. Group into blocks", text: "Power -> MCU -> Comms -> Actuators -> Test Points left-to-right." },
      { title: "2. Mandatory MCU support", text: "100 nF + 10 uF caps, EN RC (10k + 1uF), BOOT header, I2C pull-ups." },
      { title: "3. Clear every ERC error", text: "Place explicit No-Connect X flags and PWR_FLAG before PCB layout." }
    ],
    function (d) {
      var ok = ((d && d.erc) || "clean") === "clean";
      return [
        { label: "ERC Status", value: ok ? "0 Errors" : "2 Errors!", tone: ok ? "green" : "red" },
        { label: "EN Reset", value: "10k + 1uF RC", tone: "blue" },
        { label: "Decoupling", value: "100nF + 10uF", tone: "green" },
        { label: "Test Points", value: "TP_3V3 / GND / I2C", tone: "base" }
      ];
    },
    "ESP32 carrier KiCad schematic blocks and ERC",
    function (d) {
      var ok = ((d && d.erc) || "clean") === "clean";
      var s = svgOpen("Functional block layout of an ESP32 carrier schematic with ERC check", "#09090d");
      s += hdr(ok ? "KiCad Schematic: Zero ERC Errors" : "ERC Flag: Undriven Power Rail!", ok ? "Ready for Layout" : "Add PWR_FLAG", ok ? "green" : "red");
      s += box(36, 72, 114, 72, "Power Block", ok ? "3.3V + PWR_FLAG" : "No PWR_FLAG!", ok ? "#4ade80" : "#f87171", ok ? "#13211a" : "#261619", ok ? "#4ade80" : "#f87171");
      s += box(166, 72, 126, 72, "ESP32-WROOM", "100nF + EN RC", "#60a5fa", "#141a26", "#93c5fd");
      s += box(308, 72, 110, 72, "I2C + UART", "4.7k + BOOT", "#fbbf24", "#241f14", "#fbbf24");
      s += box(36, 166, 186, 62, "Low-Side MOSFET", "AO3400 + 10k PD + Diode", "#4ade80", "#13211a", "#4ade80");
      s += box(238, 166, 180, 62, "Test Points", "TP_12V TP_3V3 TP_GND", "#60a5fa", "#141a26", "#93c5fd");
      s += sideCard(442, 56, 252, 190, "Before Leaving Schematic", [
        { text: "1. Check MOSFET pinout 1-2-3", color: "#fbbf24" },
        { text: "2. Place No-Connect X markers", color: "#e4e4e7" },
        { text: "3. Add RESET + BOOT pads", color: "#60a5fa" },
        { text: "4. Zero ERC errors required", color: "#4ade80", bold: true },
        { sep: true },
        { text: "Export clean PDF blueprint.", color: "#a1a1aa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 4.3 2-Layer PCB Layout & RF Keep-Out */
  register(
    "rob_ch04_l03", 21,
    "Return Highways & Clear Antenna Window",
    "Keep the bottom GND plane solid under outgoing traces, stitch thermal vias, and clear ALL copper under the ESP32 antenna.",
    { rf: "keepout" },
    [
      { id: "r43_rf", kind: "toggle", bind: "/rf", label: "Antenna Zone", options: [
        { value: "keepout", label: "Clear Keep-Out (35 m)" },
        { value: "poured", label: "Copper Pour Bug (2 m)" }
      ]}
    ],
    [
      { title: "1. Solid B.Cu GND plane", text: "Minimizes return-loop area and stops traces radiating EMI." },
      { title: "2. Size power traces", text: "0.25 mm for signals; ~1.0 mm+ for 2 A external power trunks." },
      { title: "3. RF keep-out all layers", text: "Pouring copper beneath a PCB antenna crushes Wi-Fi range." }
    ],
    function (d) {
      var ok = ((d && d.rf) || "keepout") === "keepout";
      return [
        { label: "Wi-Fi Range", value: ok ? "~35 m Healthy" : "< 2 m Blocked!", tone: ok ? "green" : "red" },
        { label: "B.Cu Plane", value: "Solid GND Pour", tone: "blue" },
        { label: "Power Trace", value: "1.0 mm (~2 A)", tone: "base" },
        { label: "DRC Status", value: ok ? "0 Errors" : "RF Warning!", tone: ok ? "green" : "red" }
      ];
    },
    "2-layer PCB stackup, thermal vias, and antenna keep-out",
    function (d) {
      var ok = ((d && d.rf) || "keepout") === "keepout";
      var s = svgOpen("Top-down 2-layer PCB showing solid GND plane and ESP32 antenna keep-out", "#09090d");
      s += hdr(ok ? "Clean PCB: Keep-Out + Solid GND" : "Bug: Copper Shielding Antenna!", ok ? "0 DRC Errors" : "Wi-Fi Range < 2 m", ok ? "green" : "red");
      /* PCB outline */
      s += '<rect x="44" y="64" width="368" height="176" rx="10" fill="#13221a" stroke="#4ade80" stroke-width="2"/>';
      s += '<text x="64" y="88" font-size="10.5" font-weight="700" fill="#4ade80">Solid B.Cu GND Plane + Thermal Vias</text>';
      /* Mounting holes */
      s += '<circle cx="62" cy="82" r="6" fill="#09090d" stroke="#fbbf24" stroke-width="1.5"/>';
      s += '<circle cx="62" cy="222" r="6" fill="#09090d" stroke="#fbbf24" stroke-width="1.5"/>';
      /* ESP32 module */
      s += box(220, 102, 114, 96, "ESP32", "Decoupling near", "#60a5fa", "#141a26", "#93c5fd");
      /* Antenna area */
      s += '<rect x="334" y="102" width="66" height="96" rx="4" fill="' + (ok ? "#09090d" : "#261619") + '" stroke="' + (ok ? "#4ade80" : "#f87171") + '" stroke-dasharray="4 3" stroke-width="1.8"/>';
      s += '<text x="367" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (ok ? "#4ade80" : "#f87171") + '">' + (ok ? "NO CU" : "GND!") + '</text>';
      s += '<text x="367" y="164" text-anchor="middle" font-size="10.5" fill="' + (ok ? "#a1a1aa" : "#f87171") + '">' + (ok ? "RF OK" : "Detuned") + '</text>';
      /* Power trace */
      s += '<line x1="72" y1="152" x2="220" y2="152" stroke="#fbbf24" stroke-width="6"/>';
      s += '<text x="146" y="142" text-anchor="middle" font-size="10.5" fill="#fbbf24">1.0 mm Power Trunk</text>';
      s += sideCard(438, 56, 256, 190, "2-Layer Rules (1 oz Cu)", [
        { text: "Signal traces: 0.20 - 0.25 mm", color: "#e4e4e7" },
        { text: "Power traces: 1.0 mm+ (2 A)", color: "#fbbf24" },
        { text: "Thermal vias under QFN/buck", color: "#60a5fa" },
        { text: "M3 holes + silkscreen pin 1", color: "#4ade80" },
        { sep: true },
        { text: "DRC: 0 errors, 0 unconnected", color: "#4ade80", bold: true }
      ]);
      return s + "</svg>";
    }
  );

  /* 4.4 Manufacturing Gerbers & DFM */
  register(
    "rob_ch04_l04", 22,
    "Camera-Ready Plates for the Printing Press",
    "Factories build strictly from flat Gerbers and Excellon drill files; always inspect your zip in gerbview before ordering.",
    { view: "fab" },
    [
      { id: "r44_view", kind: "toggle", bind: "/view", label: "Package Tab", options: [
        { value: "fab", label: "Gerber + Drill Zip" },
        { value: "pcba", label: "PCBA Assembly Files" }
      ]}
    ],
    [
      { title: "1. Export full layer set", text: "Cu, Mask, Silkscreen, closed Edge.Cuts, plus PTH and NPTH drills." },
      { title: "2. Check fab minimums", text: ">= 0.127 mm trace/space, >= 0.3 mm drill, >= 0.3 mm edge gap." },
      { title: "3. Re-open in gerbview", text: "Catch missing Edge.Cuts or silkscreen sitting over copper pads." }
    ],
    function (d) {
      var fab = ((d && d.view) || "fab") === "fab";
      return [
        { label: "Package", value: fab ? "RS-274X + .drl" : "BOM + CPL + PDF", tone: "blue" },
        { label: "Min Trace/Space", value: ">= 0.127 mm (5 mil)", tone: "green" },
        { label: "Min Via Drill", value: ">= 0.30 mm", tone: "green" },
        { label: "Edge Clearance", value: ">= 0.30 - 0.50 mm", tone: "amber" }
      ];
    },
    "Gerber layers, Excellon drills, and DFM rules",
    function (d) {
      var fab = ((d && d.view) || "fab") === "fab";
      var s = svgOpen("Stacked PCB manufacturing output layers and fab rule limits", "#09090d");
      s += hdr(fab ? "Bare PCB Zip: Gerbers + Drills" : "PCBA Package: BOM + Centroid CPL", "Check in gerbview!", "blue");
      var items = fab
        ? ["F.Silkscreen / B.Silkscreen", "F.Mask / B.Mask (Openings)", "F.Cu / B.Cu (Copper)", "Edge.Cuts (Closed Outline)", "PTH.drl + NPTH.drl (Holes)"]
        : ["bom_revA.csv (Exact MPN)", "positions_revA.csv (X/Y/Rot)", "assembly_revA.pdf (Pin 1)", "gerbers_revA.zip", "README_fab_notes.txt"];
      var cols = ["#e4e4e7", "#60a5fa", "#fbbf24", "#4ade80", "#94a3b8"];
      for (var i = 0; i < items.length; i++) {
        s += '<rect x="44" y="' + (62 + i * 36) + '" width="366" height="28" rx="6" fill="#131720" stroke="' + cols[i] + '" stroke-width="1.4"/>';
        s += '<text x="62" y="' + (80 + i * 36) + '" font-size="11.2" font-weight="600" fill="' + cols[i] + '">' + escText(items[i]) + '</text>';
      }
      s += sideCard(436, 56, 258, 190, "10-Second DFM Check", [
        { text: "1. Edge.Cuts closed polygon?", color: "#4ade80" },
        { text: "2. Zero silk over exposed pads?", color: "#fbbf24" },
        { text: "3. Drills align with copper?", color: "#60a5fa" },
        { text: "4. 2-layer, 1.6mm, 1oz noted?", color: "#e4e4e7" },
        { sep: true },
        { text: "HASL = budget prototyping", color: "#a1a1aa" },
        { text: "ENIG = flat fine-pitch QFN", color: "#60a5fa" }
      ]);
      return s + "</svg>";
    }
  );

  /* 4.5 Rail-First Bring-Up Checklist */
  register(
    "rob_ch04_l05", 23,
    "Turning On One House Breaker at a Time",
    "Check GND-to-rail ohms power-OFF, enable a 100 mA bench limit first, verify rails, and only then attach MCU and loads.",
    { step: "ohms" },
    [
      { id: "r45_step", kind: "toggle", bind: "/step", label: "Bring-Up Gate", options: [
        { value: "ohms", label: "1. Power-OFF Ohms" },
        { value: "rails", label: "2. 100mA Rail Limit" },
        { value: "mcu", label: "3. MCU & Sensors" }
      ]}
    ],
    [
      { title: "1. Power-OFF shorts first", text: "Probe GND to 12V, 5V, 3V3. Never power ON a dead short." },
      { title: "2. Current-limited supply", text: "100 mA limit catches shorts safely before expensive chips burn." },
      { title: "3. Test subsystems in order", text: "Rails +-5% -> blink/UART -> I2C scan -> unloaded actuators." }
    ],
    function (d) {
      var st = (d && d.step) || "ohms";
      return [
        { label: "Stage", value: st === "ohms" ? "1: Power OFF" : (st === "rails" ? "2: Rails Only" : "3: MCU + Bus"), tone: "blue" },
        { label: "Supply Limit", value: st === "ohms" ? "0 V (OFF)" : (st === "rails" ? "100 mA Cap" : "500 mA Cap"), tone: st === "ohms" ? "amber" : "green" },
        { label: "Target Tolerance", value: "+/- 5% Rails", tone: "green" },
        { label: "Serial Log", value: "SN-001 Recorded", tone: "base" }
      ];
    },
    "Progressive rail-first PCB bring-up checklist",
    function (d) {
      var st = (d && d.step) || "ohms";
      var idx = st === "ohms" ? 0 : (st === "rails" ? 1 : 2);
      var s = svgOpen("Four-gate progressive PCB bring-up sequence", "#09090d");
      s += hdr("Rail-First PCB Bring-Up Sequence", "Stop Magic Smoke", "green");
      var boxes = [
        ["1. Visual & Ohms", "Power OFF shorts"],
        ["2. 100 mA Supply", "12V/5V/3.3V +-5%"],
        ["3. MCU Blink/UART", "Thermal check OK"],
        ["4. Bus & Loads", "Unloaded first"]
      ];
      for (var i = 0; i < 4; i++) {
        var bx = 34 + i * 96;
        var active = i <= idx;
        s += box(bx, 114, 88, 72, boxes[i][0], boxes[i][1], active ? "#4ade80" : "#334155", active ? "#13211a" : "#131720", active ? "#4ade80" : "#64748b");
        if (i < 3) s += '<text x="' + (bx + 92) + '" y="155" text-anchor="middle" font-size="13" fill="#64748b">&gt;</text>';
      }
      s += '<text x="224" y="224" text-anchor="middle" font-size="11" fill="#fbbf24">Never connect a bare lithium pack or 5 A brick on power-up #1!</text>';
      s += sideCard(438, 56, 256, 190, "SN-001 Sample Readings", [
        { text: "GND -> 12V: > 10 kOhm (OK)", color: "#4ade80" },
        { text: "GND -> 3V3: >  2 kOhm (OK)", color: "#4ade80" },
        { text: "12.0V -> 11.98V (4 mA)", color: "#60a5fa" },
        { text: "3.3V  ->  3.31V (48 mA MCU)", color: "#60a5fa" },
        { sep: true },
        { text: "Ventilated solder area always!", color: "#fbbf24" }
      ]);
      return s + "</svg>";
    }
  );

  /* 4.6 Revision Engineering & Rev B Release */
  register(
    "rob_ch04_l06", 24,
    "Flight Incident Log Before Redesigning the Wing",
    "Reproduce bugs, prove fixes physically with Rev A bodge wires, log errata cleanly, and batch into one tagged Rev B release.",
    { rev: "reva" },
    [
      { id: "r46_rev", kind: "toggle", bind: "/rev", label: "Board Stage", options: [
        { value: "reva", label: "Rev A + Bodge Proof" },
        { value: "revb", label: "Rev B Clean Release" }
      ]}
    ],
    [
      { title: "1. Isolate root cause", text: "Separate schematic errors, wrong pinouts, layout noise, and firmware." },
      { title: "2. Prove with bodge wire", text: "Cut trace, bridge 30 AWG Kynar wire, tape down, and verify physically." },
      { title: "3. Batch into Rev B", text: "Update silkscreen to Rev B, re-run ERC/DRC, and tag Git release." }
    ],
    function (d) {
      var b = ((d && d.rev) || "reva") === "revb";
      return [
        { label: "Board Tag", value: b ? "hw-v1.1-revB" : "Rev A (Errata)", tone: b ? "green" : "amber" },
        { label: "ERR-01 (TX/RX)", value: b ? "Fixed in Copper" : "30 AWG Bodge", tone: b ? "green" : "blue" },
        { label: "ERR-02 (I2C)", value: b ? "R14/R15 Added" : "Dead-Bug 4.7k", tone: b ? "green" : "blue" },
        { label: "Rev C Needed?", value: b ? "Avoided!" : "Prove First!", tone: "green" }
      ];
    },
    "Errata log, bodge wire rework, and Rev B release cycle",
    function (d) {
      var b = ((d && d.rev) || "reva") === "revb";
      var s = svgOpen("Rev A bodge rework loop feeding verified changes into tagged Rev B release", "#09090d");
      s += hdr(b ? "Rev B Released: Verified & Tagged" : "Rev A Bring-Up: Bodge Fixes Proven", b ? "hw-v1.1-revB" : "Prove Before Spin", b ? "green" : "amber");
      s += box(36, 98, 114, 78, "Rev A Bug", "TX/RX + I2C", "#f87171", "#261619", "#f87171");
      s += '<text x="160" y="142" text-anchor="middle" font-size="14" fill="#94a3b8">-&gt;</text>';
      s += box(170, 98, 118, 78, "Bodge Proof", "30 AWG + 4.7k", "#fbbf24", "#241f14", "#fbbf24");
      s += '<text x="298" y="142" text-anchor="middle" font-size="14" fill="#94a3b8">-&gt;</text>';
      s += box(308, 98, 112, 78, "Rev B PCB", b ? "RELEASED" : "Queued", b ? "#4ade80" : "#60a5fa", b ? "#13211a" : "#141a26", b ? "#4ade80" : "#93c5fd");
      s += '<text x="228" y="220" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Keep one red-taped Rev A bodge board as a golden debug reference</text>';
      s += sideCard(442, 56, 252, 190, "Errata Table Columns", [
        { text: "ID | Symptom | Root Cause", color: "#e4e4e7", bold: true },
        { text: "Bodge Fix | Proof | Rev B", color: "#60a5fa" },
        { sep: true },
        { text: "1. Bump silkscreen to Rev B", color: "#4ade80" },
        { text: "2. Re-run ERC + DRC + Gerbers", color: "#4ade80" },
        { text: "3. Commit Rev A->B changelog", color: "#fbbf24" }
      ]);
      return s + "</svg>";
    }
  );
})();
