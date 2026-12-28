/* Next Chapter A2UI Deep Dive Visual Pack: Robotics Electronics & Firmware (9 Flagship Visuals)
 * Dark obsidian illustrated SVG explainers keyed into window.NCA_ROBOTICS_DD_VISUALS.
 * Zero external URLs, zero em dashes, readable labels >= 10.5px.
 */
(function () {
  "use strict";

  var ROOT = typeof window !== "undefined" ? window : globalThis;
  ROOT.NCA_ROBOTICS_DD_VISUALS = ROOT.NCA_ROBOTICS_DD_VISUALS || {};

  var FONT = "-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif";
  var MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

  function escAttr(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escText(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function svgOpen(ariaLabel) {
    return (
      '<svg viewBox="0 0 720 270" role="img" aria-label="' +
      escAttr(ariaLabel) +
      '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;font-family:' +
      FONT +
      ';">' +
      '<rect x="0" y="0" width="720" height="270" rx="14" fill="#09090d"/>' +
      '<rect x="0.75" y="0.75" width="718.5" height="268.5" rx="13.25" fill="none" stroke="#222630" stroke-width="1"/>'
    );
  }

  function pill(x, y, w, h, text, stroke, fill, textColor, fontSize) {
    var fs = fontSize || 11;
    return (
      '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + fs * 0.36) +
      '" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="' + textColor + '">' +
      escText(text) + "</text></g>"
    );
  }

  function ddComponents(svgKey, title, subtitle) {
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

  function toneColors(tone) {
    if (tone === "red") return { stroke: "rgba(248,113,113,0.55)", fill: "rgba(248,113,113,0.14)", text: "#f87171" };
    if (tone === "amber") return { stroke: "rgba(251,191,36,0.55)", fill: "rgba(251,191,36,0.14)", text: "#fbbf24" };
    if (tone === "green") return { stroke: "rgba(74,222,128,0.55)", fill: "rgba(74,222,128,0.14)", text: "#4ade80" };
    return { stroke: "rgba(96,165,250,0.55)", fill: "rgba(96,165,250,0.14)", text: "#60a5fa" };
  }

  /* ======================================================================
   * 1. OHM'S LAW: Water Pipe / LED Resistor & Shunt Power Check
   * ====================================================================== */
  var OHMS_DATA = {
    led_safe: {
      pill: "Safe: 8.7 mA (11 mW)",
      tone: "green",
      supply: "3.3 V GPIO",
      resLabel: "150 ohm",
      vr: "1.3 V drop",
      current: "8.7 mA",
      power: "11 mW",
      barW: 62,
      barColor: "#4ade80",
      loadLabel: "Red LED (Vf=2.0V)",
      note: "Resistor absorbs 1.3 V and caps current safely below 12 mA GPIO limit."
    },
    led_short: {
      pill: "Danger: > 40 mA!",
      tone: "red",
      supply: "3.3 V GPIO",
      resLabel: "0 ohm (missing!)",
      vr: "0 V res drop",
      current: "> 40 mA",
      power: "> 130 mW",
      barW: 210,
      barColor: "#f87171",
      loadLabel: "Red LED (no limiter)",
      note: "Excess 1.3 V hits tiny wire resistance -> burns LED or ESP32 pin."
    },
    shunt_hot: {
      pill: "Heat Warning: 0.90 W",
      tone: "amber",
      supply: "12.0 V Motor",
      resLabel: "0.1 ohm shunt",
      vr: "0.30 V drop",
      current: "3.0 A",
      power: "0.90 W",
      barW: 162,
      barColor: "#fbbf24",
      loadLabel: "Shunt @ 3 A (I^2*R)",
      note: "Small resistance still cooks a 0.25 W part because P grows with I^2."
    }
  };

  function renderOhmsLaw(data) {
    var mode = (data && data.mode) || "led_safe";
    var d = OHMS_DATA[mode] || OHMS_DATA.led_safe;
    var tc = toneColors(d.tone);
    var isShunt = mode === "shunt_hot";
    var isShort = mode === "led_short";
    var flowCount = isShunt ? 5 : (isShort ? 4 : 2);
    var out = svgOpen("Ohm's Law schematic with DC battery, zigzag resistor, ammeter, LED or shunt load, and water-pipe analogy");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Ohm\'s Law: Pressure (V) Drives Flow (I) Through Resistance (R)</text>';
    out += pill(504, 13, 192, 24, d.pill, tc.stroke, tc.fill, tc.text, 11);

    /* Left circuit panel */
    out += '<rect x="24" y="52" width="420" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">SERIES SCHEMATIC + WATER-PIPE ANALOGY</text>';

    /* Schematic wires */
    out += '<path d="M 80 120 L 80 96 L 176 96" fill="none" stroke="#60a5fa" stroke-width="2.2"/>';
    out += '<path d="M 248 96 L 310 96" fill="none" stroke="' + tc.text + '" stroke-width="2.2"/>';
    out += '<path d="M 336 96 L 388 96 L 388 122" fill="none" stroke="' + tc.text + '" stroke-width="2.2"/>';
    out += '<path d="M 388 156 L 388 182 L 80 182 L 80 144" fill="none" stroke="#94a3b8" stroke-width="2.2"/>';

    /* Real DC battery symbol (left) */
    out += '<line x1="64" y1="120" x2="96" y2="120" stroke="#60a5fa" stroke-width="2.6"/>';
    out += '<line x1="72" y1="128" x2="88" y2="128" stroke="#60a5fa" stroke-width="4"/>';
    out += '<line x1="64" y1="136" x2="96" y2="136" stroke="#60a5fa" stroke-width="2.6"/>';
    out += '<line x1="72" y1="144" x2="88" y2="144" stroke="#60a5fa" stroke-width="4"/>';
    out += '<text x="58" y="122" text-anchor="end" font-size="10.8" font-weight="700" fill="#4ade80">+</text>';
    out += '<text x="58" y="148" text-anchor="end" font-size="10.8" font-weight="700" fill="#94a3b8">-</text>';
    out += '<text x="80" y="165" text-anchor="middle" font-size="10.5" fill="#e4e4e7" font-family="' + MONO + '">' + escText(isShunt ? "12 V" : "3.3 V") + '</text>';

    /* Real zigzag resistor (top) */
    if (isShort) {
      out += '<line x1="176" y1="96" x2="248" y2="96" stroke="#f87171" stroke-width="2.8" stroke-dasharray="6 3"/>';
      out += '<text x="212" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">0 ohm (short!)</text>';
    } else {
      out += '<polyline fill="none" stroke="' + tc.text + '" stroke-width="2.4" points="176,96 184,84 195,108 206,84 217,108 228,84 239,108 248,96"/>';
      out += '<text x="212" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + tc.text + '" font-family="' + MONO + '">' + escText(d.resLabel) + '</text>';
    }
    out += '<text x="212" y="122" text-anchor="middle" font-size="10.5" fill="#a1a1aa">' + escText(d.vr) + '</text>';

    /* Ammeter circle symbol */
    out += '<circle cx="323" cy="96" r="13" fill="#0d1017" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<text x="323" y="100" text-anchor="middle" font-size="10.8" font-weight="700" fill="#60a5fa">A</text>';
    out += '<text x="323" y="122" text-anchor="middle" font-size="10.5" fill="#60a5fa" font-family="' + MONO + '">' + escText(d.current) + '</text>';

    /* Load symbol (right): LED diode + rays or motor coil */
    if (isShunt) {
      out += '<circle cx="388" cy="139" r="17" fill="#0d1017" stroke="#a78bfa" stroke-width="1.8"/>';
      out += '<text x="388" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a78bfa">M</text>';
      out += '<text x="412" y="143" font-size="10.5" fill="#c4b5fd">3A</text>';
    } else {
      out += '<polygon points="376,126 400,126 388,148" fill="' + (isShort ? "#f87171" : "#fb7185") + '" fill-opacity="0.85" stroke="#e4e4e7" stroke-width="1"/>';
      out += '<line x1="376" y1="149" x2="400" y2="149" stroke="#e4e4e7" stroke-width="2.4"/>';
      /* Emitted light arrows */
      out += '<line x1="404" y1="130" x2="420" y2="118" stroke="' + (isShort ? "#f87171" : "#fbbf24") + '" stroke-width="1.6"/>';
      out += '<polygon points="415,117 423,115 419,123" fill="' + (isShort ? "#f87171" : "#fbbf24") + '"/>';
      out += '<line x1="406" y1="142" x2="422" y2="132" stroke="' + (isShort ? "#f87171" : "#fbbf24") + '" stroke-width="1.6"/>';
      out += '<polygon points="417,131 425,129 421,137" fill="' + (isShort ? "#f87171" : "#fbbf24") + '"/>';
      out += '<text x="388" y="168" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Vf=2.0V</text>';
    }

    /* Current flow chevrons along bottom return wire */
    for (var fi = 0; fi < flowCount; fi++) {
      var fx = 344 - fi * 52;
      out += '<polygon points="' + fx + ',177 ' + (fx - 9) + ',182 ' + fx + ',187" fill="' + tc.text + '"/>';
    }

    /* Water-pipe cross-section analogy strip */
    out += '<path d="M 46 198 L 160 198 Q 204 206 248 198 L 368 198" fill="none" stroke="#64748b" stroke-width="1.8"/>';
    out += '<path d="M 46 226 L 160 226 Q 204 218 248 226 L 368 226" fill="none" stroke="#64748b" stroke-width="1.8"/>';
    out += '<ellipse cx="46" cy="212" rx="6" ry="14" fill="#102038" stroke="#60a5fa" stroke-width="1.4"/>';
    out += '<ellipse cx="368" cy="212" rx="6" ry="14" fill="#102038" stroke="#60a5fa" stroke-width="1.4"/>';
    for (var wi = 0; wi < flowCount; wi++) {
      var wx = 78 + wi * 56;
      out += '<line x1="' + wx + '" y1="212" x2="' + (wx + 24) + '" y2="212" stroke="' + tc.text + '" stroke-width="2"/>';
      out += '<polygon points="' + (wx + 20) + ',208 ' + (wx + 28) + ',212 ' + (wx + 20) + ',216" fill="' + tc.text + '"/>';
    }
    out += '<text x="234" y="241" text-anchor="middle" font-size="10.5" fill="#a1a1aa">' + escText(d.note) + '</text>';

    /* Right formula & heat meter */
    out += '<rect x="460" y="52" width="236" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="478" y="74" font-size="10.8" font-weight="700" fill="#94a3b8">OHM\'S LAW + HEAT CHECK</text>';
    out += '<rect x="478" y="88" width="200" height="44" rx="8" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    out += '<text x="578" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">V = I * R   |   P = I^2 * R</text>';
    out += '<text x="578" y="123" text-anchor="middle" font-size="10.5" fill="#60a5fa" font-family="' + MONO + '">I=' + escText(d.current) + '   P=' + escText(d.power) + '</text>';

    out += '<text x="478" y="158" font-size="10.6" font-weight="700" fill="#e4e4e7">Thermal Load Bar (vs 0.25 W part)</text>';
    out += '<rect x="478" y="168" width="200" height="20" rx="6" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    out += '<rect x="479" y="169" width="' + Math.min(198, d.barW) + '" height="18" rx="5" fill="' + d.barColor + '" fill-opacity="0.85"/>';
    out += '<line x1="598" y1="164" x2="598" y2="193" stroke="#e4e4e7" stroke-width="1.5" stroke-dasharray="3 2"/>';
    out += '<text x="598" y="206" text-anchor="middle" font-size="10.5" fill="#a1a1aa">0.25 W limit</text>';
    out += '<text x="478" y="232" font-size="10.5" fill="' + tc.text + '" font-weight="600">' + escText(isShunt ? "Use >= 1 W shunt resistor!" : (isShort ? "Add 150 ohm resistor now!" : "Safe margin for 1/4 W part")) + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_ohms_law = {
    surfaceId: "rob_dd_ohms_law",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Water Pressure Pushing Flow Through a Narrow Pipe",
    ahaLine: "Ohm's Law sets current (`I = V / R`), and heat climbs with current squared (`P = I^2 * R`), so always check resistor wattage right alongside ohms.",
    initialData: { mode: "led_safe" },
    controls: [
      {
        id: "rob_ohms_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Circuit Case",
        options: [
          { value: "led_safe", label: "LED + 150 ohm" },
          { value: "led_short", label: "LED (No Resistor)" },
          { value: "shunt_hot", label: "0.1 ohm Shunt @ 3 A" }
        ]
      }
    ],
    steps: [
      { title: "1. Subtract diode drop first", text: "For an LED on 3.3 V, subtract ~2.0 V forward voltage so only 1.3 V sits across the series resistor." },
      { title: "2. Size R from target current", text: "R = 1.3 V / 0.010 A = 130 ohm (standard 150 ohm yields a safe 8.7 mA)." },
      { title: "3. Check I^2 * R heat", text: "Even a tiny 0.1 ohm shunt burns 0.90 W at 3 A, exceeding a standard 0.25 W SMD resistor." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "led_safe";
      if (mode === "led_short") {
        return [
          { label: "Resistor", value: "0 ohm", tone: "red" },
          { label: "Current", value: "> 40 mA", tone: "red" },
          { label: "Power", value: "> 130 mW", tone: "red" },
          { label: "Status", value: "Overload risk", tone: "red" }
        ];
      }
      if (mode === "shunt_hot") {
        return [
          { label: "Shunt", value: "0.1 ohm", tone: "base" },
          { label: "Current", value: "3.0 A", tone: "amber" },
          { label: "Heat (I^2*R)", value: "0.90 W", tone: "red" },
          { label: "Min Part", value: ">= 1 W rated", tone: "amber" }
        ];
      }
      return [
        { label: "Resistor", value: "150 ohm", tone: "base" },
        { label: "Current", value: "8.7 mA", tone: "green" },
        { label: "Heat (I^2*R)", value: "11 mW", tone: "green" },
        { label: "Status", value: "Safe on GPIO", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_ohms_law", "Ohm's Law Pipe & Heat Check", "Series drop, current limit, and I^2*R resistor wattage"),
    renderSvg: renderOhmsLaw
  };

  /* ======================================================================
   * 2. VOLTAGE DIVIDER: Unloaded Ratio vs Heavy Load Collapse
   * ====================================================================== */
  function renderVoltageDivider(data) {
    var mode = (data && data.mode) || "adc_ok";
    var loaded = mode === "heavy_load";
    var highZ = mode === "high_z";
    var tc = toneColors(loaded ? "red" : (highZ ? "amber" : "green"));

    var out = svgOpen("Voltage divider resistor ratio and load collapse diagram", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Voltage Divider: R1 &amp; R2 Scale Voltage Until a Load Steals Current</text>';
    out += pill(496, 13, 200, 24, loaded ? "Collapsed: 0.88 V!" : (highZ ? "ADC Error: Too High-Z" : "Clean: 2.91 V (Safe)"), tc.stroke, tc.fill, tc.text, 11);

    /* Left schematic */
    out += '<rect x="24" y="52" width="330" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">12.6 V 3S PACK -&gt; 3.3 V ADC TAP</text>';
    out += '<text x="120" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa" font-family="' + MONO + '">Vin = 12.6 V</text>';
    out += '<line x1="120" y1="102" x2="120" y2="116" stroke="#60a5fa" stroke-width="2"/>';
    out += '<rect x="92" y="116" width="56" height="32" rx="5" fill="#0d1017" stroke="#60a5fa" stroke-width="1.4"/>';
    out += '<text x="120" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + (highZ ? "10 M" : "100 k") + '</text>';
    out += '<text x="72" y="136" text-anchor="end" font-size="10.5" fill="#94a3b8">R1</text>';

    /* Mid tap */
    out += '<line x1="120" y1="148" x2="120" y2="176" stroke="#e4e4e7" stroke-width="2"/>';
    out += '<circle cx="120" cy="162" r="4" fill="' + tc.text + '"/>';
    out += '<line x1="120" y1="162" x2="210" y2="162" stroke="' + tc.text + '" stroke-width="2"/>';
    out += '<rect x="210" y="140" width="128" height="44" rx="7" fill="#0d1017" stroke="' + tc.text + '" stroke-width="1.4"/>';
    out += '<text x="274" y="159" text-anchor="middle" font-size="10.8" font-weight="700" fill="' + tc.text + '">' + (loaded ? "10 k Load!" : (highZ ? "ESP32 ADC (slow)" : "ESP32 ADC + 100nF")) + '</text>';
    out += '<text x="274" y="175" text-anchor="middle" font-size="10.5" fill="#e4e4e7" font-family="' + MONO + '">Vout = ' + (loaded ? "0.88 V" : (highZ ? "~2.4-2.9 V" : "2.91 V")) + '</text>';

    /* R2 */
    out += '<rect x="92" y="176" width="56" height="32" rx="5" fill="#0d1017" stroke="#fbbf24" stroke-width="1.4"/>';
    out += '<text x="120" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + (highZ ? "3 M" : "30 k") + '</text>';
    out += '<text x="72" y="196" text-anchor="end" font-size="10.5" fill="#94a3b8">R2</text>';
    out += '<line x1="120" y1="208" x2="120" y2="226" stroke="#94a3b8" stroke-width="2"/>';
    out += '<line x1="104" y1="226" x2="136" y2="226" stroke="#94a3b8" stroke-width="2.5"/>';
    out += '<text x="120" y="241" text-anchor="middle" font-size="10.5" fill="#94a3b8">GND</text>';

    /* Right voltage comparison bar chart */
    out += '<rect x="370" y="52" width="326" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="386" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">OUTPUT VOLTAGE VS ADC CEILING (3.3 V)</text>';

    /* Bars */
    var barMax = 250;
    var idealW = Math.round((2.91 / 3.3) * barMax);
    var actualV = loaded ? 0.88 : (highZ ? 2.48 : 2.91);
    var actualW = Math.round((actualV / 3.3) * barMax);

    out += '<text x="386" y="102" font-size="10.6" fill="#a1a1aa">Expected (unloaded formula)</text>';
    out += '<rect x="386" y="109" width="' + barMax + '" height="18" rx="5" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    out += '<rect x="387" y="110" width="' + idealW + '" height="16" rx="4" fill="#60a5fa" fill-opacity="0.7"/>';
    out += '<text x="646" y="122" font-size="10.5" fill="#60a5fa" font-family="' + MONO + '">2.91V</text>';

    out += '<text x="386" y="150" font-size="10.6" fill="#e4e4e7" font-weight="700">Measured Node Voltage</text>';
    out += '<rect x="386" y="157" width="' + barMax + '" height="20" rx="5" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    out += '<rect x="387" y="158" width="' + actualW + '" height="18" rx="4" fill="' + tc.text + '" fill-opacity="0.88"/>';
    out += '<text x="646" y="171" font-size="10.5" fill="' + tc.text + '" font-weight="700" font-family="' + MONO + '">' + actualV.toFixed(2) + 'V</text>';

    out += '<text x="386" y="204" font-size="10.6" font-weight="700" fill="#e4e4e7">Formula:</text>';
    out += '<text x="442" y="204" font-size="10.6" fill="#60a5fa" font-family="' + MONO + '">Vout = Vin * R2 / (R1 + R2)</text>';
    out += '<text x="386" y="226" font-size="10.5" fill="#a1a1aa">' + escText(loaded ? "10k || 30k = 7.5k bottom -> 70% voltage sag!" : (highZ ? "2.3 M ohm impedance starves ADC sample cap." : "97 uA quiescent drain, clean margin < 3.3 V.")) + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_voltage_divider = {
    surfaceId: "rob_dd_voltage_divider",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Two-Pipe Pressure Tap (Not a Power Regulator)",
    ahaLine: "A resistor divider accurately scales voltage only when the load draws almost zero current; heavy loads pull R2 down in parallel and collapse Vout.",
    initialData: { mode: "adc_ok" },
    controls: [
      {
        id: "rob_div_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Operating Case",
        options: [
          { value: "adc_ok", label: "100k / 30k + 100nF" },
          { value: "heavy_load", label: "With 10k Heavy Load" },
          { value: "high_z", label: "10M / 3M (Too High-Z)" }
        ]
      }
    ],
    steps: [
      { title: "1. Ratio sets unloaded tap", text: "With 100k top and 30k bottom, 12.6 V scales cleanly to 2.91 V (0.39 V margin below 3.3 V)." },
      { title: "2. Load puts R_load || R2", text: "Attaching a 10 k ohm load turns 30k into 7.5k effective, collapsing Vout from 2.91 V to 0.88 V." },
      { title: "3. Balance drain vs impedance", text: "Megaohm dividers starve ADC sampling caps; pair ~100k dividers with a 100 nF filter capacitor." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "adc_ok";
      if (mode === "heavy_load") {
        return [
          { label: "Expected", value: "2.91 V", tone: "blue" },
          { label: "Actual Vout", value: "0.88 V", tone: "red" },
          { label: "R2 || Load", value: "7.5 k ohm", tone: "red" },
          { label: "Verdict", value: "Use regulator", tone: "red" }
        ];
      }
      if (mode === "high_z") {
        return [
          { label: "Source Z", value: "2.3 M ohm", tone: "amber" },
          { label: "ADC Reading", value: "Drifted/noisy", tone: "amber" },
          { label: "Drain", value: "0.97 uA", tone: "green" },
          { label: "Fix", value: "100k + 100nF", tone: "blue" }
        ];
      }
      return [
        { label: "R1 / R2", value: "100k / 30k", tone: "base" },
        { label: "Vout @ 12.6V", value: "2.91 V", tone: "green" },
        { label: "Idle Drain", value: "97 uA", tone: "green" },
        { label: "ADC Margin", value: "0.39 V safe", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_voltage_divider", "Voltage Divider Tap & Loading", "Series ratio scaling vs parallel load collapse"),
    renderSvg: renderVoltageDivider
  };

  /* ======================================================================
   * 3. RC TIME CONSTANT: Charging Curve (1 tau = 63.2%, 5 tau = 99.3%)
   * ====================================================================== */
  function renderRcCurve(data) {
    var mode = (data && data.mode) || "debounce";
    var isFast = mode === "fast";
    var isSlow = mode === "i2c_bad";
    var tauLabel = isFast ? "tau = 10 us" : (isSlow ? "tau = 100 ms" : "tau = 10 ms");
    var fcLabel = isFast ? "fc = 15.9 kHz" : (isSlow ? "fc = 1.6 Hz" : "fc = 15.9 Hz");
    var tc = toneColors(isSlow ? "red" : (isFast ? "blue" : "green"));

    var out = svgOpen("RC charging exponential curve showing 1 tau, 3 tau, and 5 tau milestones", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">RC Time Constant: tau = R * C Shapes Charging Speed &amp; Filtering</text>';
    out += pill(500, 13, 196, 24, tauLabel + " (" + fcLabel + ")", tc.stroke, tc.fill, tc.text, 10.6);

    /* Plot panel */
    out += '<rect x="24" y="52" width="460" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">CAPACITOR VOLTAGE Vc(t) = Vin * (1 - exp(-t / tau))</text>';

    /* Grid axes */
    var x0 = 66, y0 = 216, gw = 396, gh = 128;
    out += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + gw) + '" y2="' + y0 + '" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="' + x0 + '" y1="' + (y0 - gh) + '" x2="' + x0 + '" y2="' + y0 + '" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="' + x0 + '" y1="' + (y0 - gh) + '" x2="' + (x0 + gw) + '" y2="' + (y0 - gh) + '" stroke="#334155" stroke-width="1" stroke-dasharray="4 3"/>';
    out += '<text x="58" y="' + (y0 - gh + 4) + '" text-anchor="end" font-size="10.5" fill="#94a3b8">100%</text>';
    out += '<text x="58" y="' + (y0 - Math.round(gh * 0.632) + 4) + '" text-anchor="end" font-size="10.5" fill="#fbbf24">63%</text>';
    out += '<text x="58" y="' + (y0 + 4) + '" text-anchor="end" font-size="10.5" fill="#94a3b8">0%</text>';

    /* Curve points */
    var scaleX = isFast ? 0.45 : (isSlow ? 1.85 : 1.0);
    var pts = [];
    for (var i = 0; i <= 40; i++) {
      var frac = i / 40;
      var tTau = (frac * 5.2) / scaleX;
      var v = 1 - Math.exp(-tTau);
      var px = Math.round(x0 + frac * gw);
      var py = Math.round(y0 - v * gh);
      pts.push(px + "," + py);
    }
    out += '<polyline fill="none" stroke="' + tc.text + '" stroke-width="3" points="' + pts.join(" ") + '"/>';

    /* Milestone markers along canonical curve */
    var marks = [1, 3, 5];
    for (var m = 0; m < marks.length; m++) {
      var tauN = marks[m];
      var fx = (tauN * scaleX) / 5.2;
      if (fx <= 0.99) {
        var mx = Math.round(x0 + fx * gw);
        var mv = 1 - Math.exp(-tauN);
        var my = Math.round(y0 - mv * gh);
        out += '<circle cx="' + mx + '" cy="' + my + '" r="4.5" fill="#09090d" stroke="#fbbf24" stroke-width="2"/>';
        out += '<text x="' + mx + '" y="' + (y0 + 16) + '" text-anchor="middle" font-size="10.5" fill="#e4e4e7">' + tauN + 't</text>';
      }
    }
    out += '<text x="' + (x0 + gw / 2) + '" y="243" text-anchor="middle" font-size="10.5" fill="#94a3b8">Time window shown: 0 to ' + (isFast ? "52 us" : (isSlow ? "52 ms (I2C bit = 2.5 us!)" : "52 ms")) + '</text>';

    /* Right summary panel */
    out += '<rect x="500" y="52" width="196" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="516" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">SELECTED RC VALUES</text>';
    out += '<text x="516" y="102" font-size="11.5" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">R = ' + (isFast ? "1 k ohm" : "10 k ohm") + '</text>';
    out += '<text x="516" y="122" font-size="11.5" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">C = ' + (isFast ? "10 nF" : (isSlow ? "10 uF" : "1 uF")) + '</text>';
    out += '<text x="516" y="148" font-size="11" fill="#4ade80" font-family="' + MONO + '">1 tau : 63.2%</text>';
    out += '<text x="516" y="168" font-size="11" fill="#fbbf24" font-family="' + MONO + '">3 tau : 95.0%</text>';
    out += '<text x="516" y="188" font-size="11" fill="#60a5fa" font-family="' + MONO + '">5 tau : 99.3%</text>';
    out += '<text x="516" y="218" font-size="10.5" fill="' + tc.text + '" font-weight="600">' + escText(isSlow ? "Kills 400 kHz I2C edges!" : (isFast ? "Keeps 5 kHz encoder crisp" : "Ideal button debounce")) + '</text>';
    out += '<text x="516" y="236" font-size="10.5" fill="#a1a1aa">' + escText(isSlow ? "Remove cap from bus lines." : (isFast ? "Rejects MHz brush spikes." : "Pair with Schmitt trigger.")) + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_rc_time_constant = {
    surfaceId: "rob_dd_rc_time_constant",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Filling a Bucket Through a Garden Hose",
    ahaLine: "A capacitor reaches 63.2% in 1 tau and 99.3% in 5 tau; pick tau carefully so you kill noise without turning crisp digital edges into muddy ramps.",
    initialData: { mode: "debounce" },
    controls: [
      {
        id: "rob_rc_mode",
        kind: "toggle",
        bind: "/mode",
        label: "RC Filter Preset",
        options: [
          { value: "debounce", label: "Button (10k + 1uF)" },
          { value: "fast", label: "Encoder (1k + 10nF)" },
          { value: "i2c_bad", label: "Bad I2C (10k + 10uF)" }
        ]
      }
    ],
    steps: [
      { title: "1. Fast start, slow finish", text: "Charging is steepest at t = 0 when (Vin - Vc) is largest, crossing 63.2% at 1 tau = R * C." },
      { title: "2. Plan settling at 5 tau", text: "Full settling (~99.3%) takes 5 tau: 50 ms for a 10k + 1uF debounce or reset delay." },
      { title: "3. Protect fast buses", text: "Adding big capacitance to a 400 kHz I2C line turns square edges into slow slopes that fail ACKs." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "debounce";
      if (mode === "fast") {
        return [
          { label: "tau (R*C)", value: "10 us", tone: "blue" },
          { label: "5 tau", value: "50 us", tone: "blue" },
          { label: "-3 dB Cutoff", value: "15.9 kHz", tone: "green" },
          { label: "Use", value: "Encoder glitch", tone: "green" }
        ];
      }
      if (mode === "i2c_bad") {
        return [
          { label: "tau (R*C)", value: "100 ms", tone: "red" },
          { label: "5 tau", value: "500 ms", tone: "red" },
          { label: "-3 dB Cutoff", value: "1.6 Hz", tone: "red" },
          { label: "400 kHz I2C", value: "Broken!", tone: "red" }
        ];
      }
      return [
        { label: "tau (R*C)", value: "10 ms", tone: "green" },
        { label: "5 tau", value: "50 ms", tone: "blue" },
        { label: "-3 dB Cutoff", value: "15.9 Hz", tone: "green" },
        { label: "Use", value: "Button debounce", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_rc_time_constant", "RC Bucket Charge & Cutoff", "Exponential 1-tau / 5-tau curve across real robot circuits"),
    renderSvg: renderRcCurve
  };

  /* ======================================================================
   * 4. FLYBACK DIODE: Unclamped Inductive Spike vs Safe Recirculation Loop
   * ====================================================================== */
  function renderFlyback(data) {
    var mode = (data && data.mode) || "protected";
    var safe = mode === "protected";
    var tc = toneColors(safe ? "green" : "red");

    var out = svgOpen("Flyback diode clamping inductive kickback voltage across a relay coil", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Flyback Diode: Safe Exit Loop When a Coil Switch Snaps Open</text>';
    out += pill(492, 13, 204, 24, safe ? "Clamped: 12.7 V (Safe)" : "Spike: 120+ V (MOSFET Dead!)", tc.stroke, tc.fill, tc.text, 11);

    /* Left circuit */
    out += '<rect x="24" y="52" width="380" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">12 V RELAY COIL AT SWITCH TURN-OFF (t = 0)</text>';
    out += '<text x="120" y="96" font-size="11" font-weight="700" fill="#60a5fa" font-family="' + MONO + '">+12 V</text>';
    out += '<line x1="158" y1="92" x2="260" y2="92" stroke="#60a5fa" stroke-width="2.2"/>';

    /* Coil box */
    out += '<rect x="134" y="114" width="60" height="58" rx="8" fill="#0d1017" stroke="#fbbf24" stroke-width="1.6"/>';
    out += '<text x="164" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">COIL</text>';
    out += '<text x="164" y="156" text-anchor="middle" font-size="10.5" fill="#e4e4e7">100 mH</text>';
    out += '<line x1="164" y1="92" x2="164" y2="114" stroke="#60a5fa" stroke-width="2"/>';
    out += '<line x1="164" y1="172" x2="164" y2="196" stroke="#e4e4e7" stroke-width="2"/>';

    /* Diode branch */
    if (safe) {
      out += '<line x1="258" y1="92" x2="258" y2="128" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<polygon points="246,150 270,150 258,128" fill="#4ade80"/>';
      out += '<line x1="244" y1="128" x2="272" y2="128" stroke="#4ade80" stroke-width="3"/>';
      out += '<line x1="258" y1="150" x2="258" y2="190" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<line x1="164" y1="190" x2="258" y2="190" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<text x="282" y="140" font-size="10.8" font-weight="700" fill="#4ade80">1N4007 /</text>';
      out += '<text x="282" y="155" font-size="10.8" font-weight="700" fill="#4ade80">Schottky</text>';
      out += '<text x="282" y="172" font-size="10.5" fill="#a1a1aa">Loops 0.25 A</text>';
    } else {
      out += '<text x="284" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">NO DIODE!</text>';
      out += '<text x="284" y="159" text-anchor="middle" font-size="10.5" fill="#f87171">Current has</text>';
      out += '<text x="284" y="174" text-anchor="middle" font-size="10.5" fill="#f87171">nowhere to go</text>';
    }

    /* Switch / MOSFET at bottom */
    out += '<rect x="116" y="198" width="96" height="32" rx="6" fill="#0d1017" stroke="' + tc.text + '" stroke-width="1.5"/>';
    out += '<text x="164" y="218" text-anchor="middle" font-size="10.6" font-weight="700" fill="' + tc.text + '">' + (safe ? "Drain: 12.7 V" : "Drain: 120+ V!") + '</text>';
    out += '<text x="228" y="218" font-size="10.5" fill="#a1a1aa">30 V MOSFET max</text>';

    /* Right drain voltage waveform */
    out += '<rect x="420" y="52" width="276" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="436" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">DRAIN VOLTAGE WAVEFORM</text>';
    out += '<line x1="444" y1="208" x2="676" y2="208" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="444" y1="92" x2="444" y2="208" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="444" y1="162" x2="676" y2="162" stroke="#f87171" stroke-width="1" stroke-dasharray="4 3"/>';
    out += '<text x="676" y="157" text-anchor="end" font-size="10.5" fill="#f87171">30 V MOSFET rating</text>';

    if (safe) {
      out += '<polyline fill="none" stroke="#4ade80" stroke-width="3" points="448,205 516,205 520,178 588,180 612,188 672,188"/>';
      out += '<text x="546" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">12.7 V flat clamp</text>';
    } else {
      out += '<polyline fill="none" stroke="#f87171" stroke-width="3" points="448,205 516,205 520,96 528,154 536,112 544,182 554,142 568,188 672,188"/>';
      out += '<text x="598" y="110" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">Avalanche Spike!</text>';
    }
    out += '<text x="436" y="232" font-size="10.5" fill="#a1a1aa">' + escText(safe ? "Cathode bar always faces +12 V supply." : "V = L * dI/dt spikes above breakdown.") + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_flyback_diode = {
    surfaceId: "rob_dd_flyback_diode",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A Bypass Pipe for a Slamming Water Valve",
    ahaLine: "Inductors refuse instant zero current; a reverse-wired flyback diode gives coil energy a safe loop and clamps the MOSFET drain to +V + Vf.",
    initialData: { mode: "protected" },
    controls: [
      {
        id: "rob_fly_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Protection",
        options: [
          { value: "protected", label: "With Flyback Diode" },
          { value: "missing", label: "No Diode (Spike!)" }
        ]
      }
    ],
    steps: [
      { title: "1. Coil stores magnetic energy", text: "While conducting, current builds magnetic energy (0.5 * L * I^2) inside the relay or solenoid winding." },
      { title: "2. Open switch forces dI/dt spike", text: "Without a recirculation path, V = L * dI/dt flips polarity and rockets past 100 V, destroying the MOSFET." },
      { title: "3. Diode clamps safely", text: "Cathode tied to +12 V forward-biases only at turn-off, clamping the drain safely to 12.7 V." }
    ],
    metrics: function (data) {
      var safe = ((data && data.mode) || "protected") === "protected";
      if (!safe) {
        return [
          { label: "Drain Peak", value: "120+ V spike", tone: "red" },
          { label: "30 V MOSFET", value: "Avalanche fail", tone: "red" },
          { label: "Nearby MCU", value: "EMI reset risk", tone: "red" },
          { label: "Fix", value: "Anti-parallel diode", tone: "amber" }
        ];
      }
      return [
        { label: "Drain Peak", value: "12.7 V clamped", tone: "green" },
        { label: "Diode Bias", value: "Reverse when ON", tone: "blue" },
        { label: "30 V MOSFET", value: "17.3 V margin", tone: "green" },
        { label: "Placement", value: "Right at coil", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_flyback_diode", "Flyback Bypass Valve", "Inductive turn-off clamping across relays, solenoids, and coils"),
    renderSvg: renderFlyback
  };

  /* ======================================================================
   * 5. MOSFET SWITCH: Logic-Level 3.3 V vs 10 V Gate Trap & Floating Gate
   * ====================================================================== */
  function renderMosfet(data) {
    var mode = (data && data.mode) || "logic_level";
    var bad10v = mode === "standard_10v";
    var floating = mode === "floating";
    var tc = toneColors(bad10v ? "red" : (floating ? "amber" : "green"));

    var out = svgOpen("Low-side N-channel MOSFET switch gate voltage and heat comparison", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">MOSFET Switch: Match Rds(on) to 3.3 V Gate &amp; Pull Down on Boot</text>';
    out += pill(488, 13, 208, 24, bad10v ? "Linear Trap: 24 W Heat!" : (floating ? "Boot Twitch (No Pull-Down)" : "Full ON: 0.40 W (Cool)"), tc.stroke, tc.fill, tc.text, 10.6);

    /* Left circuit */
    out += '<rect x="24" y="52" width="356" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">LOW-SIDE 12 V / 4 A PUMP SWITCH</text>';

    /* GPIO -> Rg -> Gate */
    out += '<rect x="38" y="138" width="74" height="36" rx="6" fill="#0d1017" stroke="#60a5fa" stroke-width="1.3"/>';
    out += '<text x="75" y="153" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">ESP32</text>';
    out += '<text x="75" y="167" text-anchor="middle" font-size="10.5" fill="#e4e4e7">' + (floating ? "FLOAT" : "3.3 V") + '</text>';
    out += '<line x1="112" y1="156" x2="146" y2="156" stroke="' + tc.text + '" stroke-width="2"/>';
    out += '<rect x="146" y="146" width="44" height="20" rx="4" fill="#0d1017" stroke="#a1a1aa" stroke-width="1"/>';
    out += '<text x="168" y="160" text-anchor="middle" font-size="10.5" fill="#e4e4e7">220</text>';
    out += '<line x1="190" y1="156" x2="232" y2="156" stroke="' + tc.text + '" stroke-width="2"/>';

    /* Pull-down branch */
    if (!floating) {
      out += '<line x1="208" y1="156" x2="208" y2="180" stroke="#4ade80" stroke-width="1.8"/>';
      out += '<rect x="188" y="180" width="40" height="30" rx="4" fill="#0d1017" stroke="#4ade80" stroke-width="1.2"/>';
      out += '<text x="208" y="199" text-anchor="middle" font-size="10.5" fill="#4ade80">10k</text>';
      out += '<line x1="208" y1="210" x2="208" y2="226" stroke="#94a3b8" stroke-width="1.8"/>';
      out += '<text x="208" y="240" text-anchor="middle" font-size="10.5" fill="#94a3b8">GND</text>';
    } else {
      out += '<text x="208" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">NO 10k!</text>';
      out += '<text x="208" y="211" text-anchor="middle" font-size="10.5" fill="#fbbf24">Stray charge</text>';
    }

    /* MOSFET box */
    out += '<rect x="234" y="128" width="126" height="62" rx="8" fill="#0d1017" stroke="' + tc.text + '" stroke-width="1.7"/>';
    out += '<text x="297" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="' + tc.text + '">' + (bad10v ? "IRF540N (10V)" : "Logic N-MOS") + '</text>';
    out += '<text x="297" y="166" text-anchor="middle" font-size="10.5" fill="#e4e4e7" font-family="' + MONO + '">Rds=' + (bad10v ? "~1.5 ohm" : (floating ? "partial" : "0.025 ohm")) + '</text>';
    out += '<text x="297" y="182" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Vds drop: ' + (bad10v ? "6.0 V!" : (floating ? "erratic" : "0.10 V")) + '</text>';
    out += '<line x1="297" y1="90" x2="297" y2="128" stroke="#60a5fa" stroke-width="2"/>';
    out += '<text x="297" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">Drain &lt;- Pump +12 V</text>';
    out += '<line x1="297" y1="190" x2="297" y2="226" stroke="#94a3b8" stroke-width="2"/>';
    out += '<text x="297" y="240" text-anchor="middle" font-size="10.5" fill="#94a3b8">Source -&gt; GND</text>';

    /* Right comparison */
    out += '<rect x="396" y="52" width="300" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="412" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">CHANNEL RESISTANCE &amp; HEAT @ 4 A</text>';
    var bars = [
      { label: "Logic-Level @ 3.3 V (0.025 ohm)", val: "0.40 W", w: 18, c: "#4ade80", active: mode === "logic_level" },
      { label: "Standard 10V @ 3.3 V (~1.5 ohm)", val: "24.0 W", w: 208, c: "#f87171", active: mode === "standard_10v" }
    ];
    for (var i = 0; i < bars.length; i++) {
      var by = 98 + i * 60;
      out += '<text x="412" y="' + by + '" font-size="10.5" font-weight="' + (bars[i].active ? "700" : "400") + '" fill="' + (bars[i].active ? "#e4e4e7" : "#94a3b8") + '">' + escText(bars[i].label) + '</text>';
      out += '<rect x="412" y="' + (by + 7) + '" width="216" height="20" rx="5" fill="#0d1017" stroke="' + (bars[i].active ? bars[i].c : "#334155") + '" stroke-width="1.2"/>';
      out += '<rect x="413" y="' + (by + 8) + '" width="' + bars[i].w + '" height="18" rx="4" fill="' + bars[i].c + '" fill-opacity="0.85"/>';
      out += '<text x="684" y="' + (by + 21) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="' + bars[i].c + '" font-family="' + MONO + '">' + bars[i].val + '</text>';
    }
    out += '<text x="412" y="218" font-size="10.5" font-weight="700" fill="' + tc.text + '">' + escText(floating ? "10k gate pull-down keeps motors OFF during boot." : (bad10v ? "Vgs(th) != full ON. Check Rds(on) @ 3.0 V!" : "Pump gets 11.9 V; MOSFET stays cool.")) + '</text>';
    out += '<text x="412" y="236" font-size="10.5" fill="#a1a1aa">Always check datasheet Rds(on) test Vgs.</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_mosfet_switch = {
    surfaceId: "rob_dd_mosfet_switch",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "An Insulated Valve Opened by Gate Voltage",
    ahaLine: "Ignore headline Vgs(th): verify Rds(on) at your actual 3.3 V GPIO voltage, and always tie a 10 k ohm pull-down on the gate so motors never twitch at boot.",
    initialData: { mode: "logic_level" },
    controls: [
      {
        id: "rob_mos_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Gate Design",
        options: [
          { value: "logic_level", label: "Logic-Level + 10k" },
          { value: "standard_10v", label: "IRF540N @ 3.3 V" },
          { value: "floating", label: "Missing Pull-Down" }
        ]
      }
    ],
    steps: [
      { title: "1. Check Rds(on) at 3.0-3.3 V", text: "A 10 V MOSFET barely opens at 3.3 V, turning 0.40 W conduction into 24 W of destructive linear heat." },
      { title: "2. Add 220 ohm series gate R", text: "Limits initial gate-capacitance current spikes and damps switching ringing from fast GPIOs." },
      { title: "3. Anchor gate with 10 k ohm", text: "Pins float during reset/flashing; a pull-down guarantees actuators stay OFF until firmware takes over." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "logic_level";
      if (mode === "standard_10v") {
        return [
          { label: "Rds(on) @ 3.3V", value: "~1.5 ohm", tone: "red" },
          { label: "Heat @ 4 A", value: "24.0 W", tone: "red" },
          { label: "Pump Voltage", value: "6.0 V sag", tone: "red" },
          { label: "Fix", value: "Logic-level MOS", tone: "amber" }
        ];
      }
      if (mode === "floating") {
        return [
          { label: "Boot Pin State", value: "High-Z float", tone: "amber" },
          { label: "Risk", value: "Actuator twitch", tone: "red" },
          { label: "Missing Part", value: "10k pull-down", tone: "amber" },
          { label: "Placement", value: "Gate to GND", tone: "blue" }
        ];
      }
      return [
        { label: "Rds(on) @ 3.0V", value: "0.025 ohm", tone: "green" },
        { label: "Heat @ 4 A", value: "0.40 W", tone: "green" },
        { label: "Pump Voltage", value: "11.9 V", tone: "green" },
        { label: "Boot Safety", value: "10k anchored", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_mosfet_switch", "MOSFET Gate Trap & Pull-Down", "Logic-level Rds(on) rating and safe reset state"),
    renderSvg: renderMosfet
  };

  /* ======================================================================
   * 6. DEBOUNCING: Raw Contact Chatter vs Clean Stability Window
   * ====================================================================== */
  function renderDebounce(data) {
    var mode = (data && data.mode) || "raw";
    var clean = mode === "debounced";
    var tc = toneColors(clean ? "green" : "red");

    var out = svgOpen("Push-button switch contacts schematic paired with oscilloscope bounce waveform vs clean debounced edge");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Debouncing: One Human Press Looks Like 6+ Edges to a 240 MHz MCU</text>';
    out += pill(496, 13, 200, 24, clean ? "Clean: 1 Event Registered" : "Bounced: 6 Fake Presses!", tc.stroke, tc.fill, tc.text, 11);

    /* Left schematic: real push-button switch contacts + pull-up + RC */
    out += '<rect x="24" y="52" width="182" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="115" y="72" text-anchor="middle" font-size="10.6" font-weight="700" fill="#94a3b8">SWITCH CONTACTS</text>';
    /* 3.3V top bar + pull-up zigzag */
    out += '<line x1="68" y1="86" x2="100" y2="86" stroke="#60a5fa" stroke-width="2"/>';
    out += '<text x="116" y="90" font-size="10.5" font-weight="700" fill="#60a5fa">3.3V</text>';
    out += '<polyline fill="none" stroke="#fbbf24" stroke-width="1.8" points="84,86 84,96 78,100 90,106 78,112 90,118 84,122 84,142"/>';
    /* Tap to GPIO */
    out += '<circle cx="84" cy="142" r="3.5" fill="' + tc.text + '"/>';
    out += '<line x1="84" y1="142" x2="160" y2="142" stroke="' + tc.text + '" stroke-width="2"/>';
    out += '<polygon points="154,137 164,142 154,147" fill="' + tc.text + '"/>';
    out += '<text x="168" y="146" font-size="10.5" font-weight="700" fill="' + tc.text + '">IO</text>';
    /* Push-button contacts + hinged lever */
    out += '<line x1="84" y1="142" x2="84" y2="162" stroke="#e4e4e7" stroke-width="2"/>';
    out += '<circle cx="84" cy="164" r="4" fill="#09090d" stroke="#e4e4e7" stroke-width="1.6"/>';
    out += '<circle cx="84" cy="196" r="4" fill="#09090d" stroke="#e4e4e7" stroke-width="1.6"/>';
    out += '<line x1="84" y1="164" x2="66" y2="192" stroke="#fbbf24" stroke-width="2.4"/>';
    /* Finger push arrow */
    out += '<line x1="48" y1="172" x2="68" y2="178" stroke="#a1a1aa" stroke-width="1.5"/>';
    out += '<polygon points="64,173 72,179 62,182" fill="#a1a1aa"/>';
    /* Optional RC filter cap */
    if (clean) {
      out += '<line x1="128" y1="142" x2="128" y2="172" stroke="#4ade80" stroke-width="1.8"/>';
      out += '<line x1="114" y1="172" x2="142" y2="172" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<line x1="114" y1="180" x2="142" y2="180" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<line x1="128" y1="180" x2="128" y2="210" stroke="#94a3b8" stroke-width="1.8"/>';
      out += '<line x1="116" y1="210" x2="140" y2="210" stroke="#94a3b8" stroke-width="2"/>';
      out += '<text x="150" y="180" font-size="10.5" fill="#4ade80">RC</text>';
    }
    /* GND symbol */
    out += '<line x1="84" y1="200" x2="84" y2="218" stroke="#94a3b8" stroke-width="2"/>';
    out += '<line x1="68" y1="218" x2="100" y2="218" stroke="#94a3b8" stroke-width="2"/>';
    out += '<line x1="74" y1="224" x2="94" y2="224" stroke="#94a3b8" stroke-width="1.6"/>';
    out += '<line x1="79" y1="230" x2="89" y2="230" stroke="#94a3b8" stroke-width="1.4"/>';
    out += '<text x="115" y="242" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Active-low pull-up</text>';

    /* Right oscilloscope top: raw chatter */
    out += '<rect x="218" y="52" width="478" height="90" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="234" y="71" font-size="10.6" font-weight="700" fill="#f87171">SCOPE CH1: RAW PIN (12 ms BOUNCE)</text>';
    /* Graticule lines */
    for (var gx = 280; gx < 680; gx += 64) {
      out += '<line x1="' + gx + '" y1="78" x2="' + gx + '" y2="128" stroke="#222a38" stroke-width="0.9" stroke-dasharray="2 3"/>';
    }
    out += '<line x1="234" y1="103" x2="678" y2="103" stroke="#222a38" stroke-width="0.9" stroke-dasharray="2 3"/>';
    out += '<polyline fill="none" stroke="#f87171" stroke-width="2.5" points="234,85 310,85 310,120 321,120 321,85 332,85 332,120 343,120 343,85 354,85 354,120 366,120 366,85 376,85 376,120 676,120"/>';
    out += '<line x1="376" y1="80" x2="376" y2="128" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3 2"/>';
    out += '<line x1="490" y1="80" x2="490" y2="128" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3 2"/>';
    out += '<text x="433" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">20 ms window</text>';
    out += '<text x="342" y="135" text-anchor="middle" font-size="10.5" fill="#f87171">6 rebounds</text>';

    /* Right oscilloscope bottom: output */
    out += '<rect x="218" y="154" width="478" height="96" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="234" y="173" font-size="10.6" font-weight="700" fill="' + tc.text + '">' + (clean ? "SCOPE CH2: CLEAN DEBOUNCED OUTPUT" : "SCOPE CH2: UNFILTERED EDGE COUNTER") + '</text>';
    for (var gx2 = 280; gx2 < 680; gx2 += 64) {
      out += '<line x1="' + gx2 + '" y1="180" x2="' + gx2 + '" y2="228" stroke="#222a38" stroke-width="0.9" stroke-dasharray="2 3"/>';
    }
    if (clean) {
      out += '<path d="M 234 188 L 490 188 Q 492 222 496 222 L 676 222" fill="none" stroke="#4ade80" stroke-width="3"/>';
      out += '<circle cx="492" cy="222" r="4.5" fill="#4ade80"/>';
      out += '<text x="504" y="206" font-size="10.6" font-weight="700" fill="#4ade80">Committed: count = 1</text>';
    } else {
      out += '<polyline fill="none" stroke="#f87171" stroke-width="2.5" points="234,188 310,188 310,222 321,222 321,188 332,188 332,222 343,222 343,188 354,188 354,222 366,222 366,188 376,188 376,222 676,222"/>';
      out += '<text x="504" y="206" font-size="10.6" font-weight="700" fill="#f87171">Bug: count = 6 hits!</text>';
    }
    out += '<text x="234" y="242" font-size="10.5" fill="#a1a1aa">Check: (uint32_t)(now_ms - last_change_ms) &gt;= 20U (no delay!)</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_debouncing = {
    surfaceId: "rob_dd_debouncing",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Waiting for a Slamming Door Latch to Stop Rattling",
    ahaLine: "Mechanical contacts rebound for 1-20 ms; wait for the raw pin to stay unchanged across a non-blocking window (or pair RC + Schmitt trigger) before committing.",
    initialData: { mode: "raw" },
    controls: [
      {
        id: "rob_deb_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Filter Mode",
        options: [
          { value: "raw", label: "Raw (Unfiltered)" },
          { value: "debounced", label: "20 ms Debouncer" }
        ]
      }
    ],
    steps: [
      { title: "1. Contacts physically bounce", text: "Spring leaves rebound for 1-20 ms, generating 5-30 edges from one single press." },
      { title: "2. Reset timer on every flip", text: "Each chatter edge updates last_change_ms instead of locking the CPU with delay(50)." },
      { title: "3. Commit once stable", text: "Use unsigned subtraction (now_ms - last_change_ms) >= debounce_ms so 49.7-day wraparound stays safe." }
    ],
    metrics: function (data) {
      var clean = ((data && data.mode) || "raw") === "debounced";
      if (clean) {
        return [
          { label: "Edges Counted", value: "1 press", tone: "green" },
          { label: "Window", value: "20 ms", tone: "blue" },
          { label: "CPU Blocking", value: "0 ms (tick)", tone: "green" },
          { label: "Rollover Safe", value: "uint32 diff", tone: "green" }
        ];
      }
      return [
        { label: "Edges Counted", value: "6 fake hits", tone: "red" },
        { label: "Bounce Span", value: "~12 ms", tone: "amber" },
        { label: "Bug Symptom", value: "Double toggle", tone: "red" },
        { label: "Fix", value: "20 ms window", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_debouncing", "Switch Chatter vs Stability Window", "Non-blocking software debounce and rollover-safe elapsed math"),
    renderSvg: renderDebounce
  };

  /* ======================================================================
   * 7. PWM: Duty Cycle Average Power vs Servo 50 Hz Pulse Width
   * ====================================================================== */
  function renderPwm(data) {
    var mode = (data && data.mode) || "motor_25";
    var isServo = mode === "servo";
    var duty = mode === "motor_75" ? 0.75 : (mode === "motor_25" ? 0.25 : 0.075);
    var vAvg = (12.0 * duty).toFixed(1);
    var tc = toneColors(isServo ? "amber" : (mode === "motor_75" ? "green" : "blue"));

    var out = svgOpen("PWM oscilloscope graticule comparing motor duty cycle against hobby servo pulse width and load response");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">PWM: Digital Switching Controls Motor Power or Servo Pulse Width</text>';
    out += pill(490, 13, 206, 24, isServo ? "50 Hz Servo: 1.5 ms (90 deg)" : ("20 kHz Motor: " + Math.round(duty * 100) + "% -> " + vAvg + " V"), tc.stroke, tc.fill, tc.text, 10.6);

    /* Left oscilloscope grid */
    out += '<rect x="24" y="52" width="510" height="140" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="42" y="72" font-size="10.6" font-weight="700" fill="#94a3b8">' + (isServo ? "SERVO FRAME (T = 20 ms / 50 Hz) -> PULSE WIDTH" : "MOTOR PWM (T = 50 us / 20 kHz, ABOVE HEARING)") + '</text>';

    var gx = 48, gy = 158, gw = 464, gh = 62;
    /* Oscilloscope graticule lines */
    for (var v = 0; v <= 4; v++) {
      var lx = gx + v * (gw / 4);
      out += '<line x1="' + lx + '" y1="' + (gy - gh - 4) + '" x2="' + lx + '" y2="' + (gy + 4) + '" stroke="#222a38" stroke-width="0.9" stroke-dasharray="2 3"/>';
    }
    for (var h = 0; h <= 2; h++) {
      var ly = gy - h * (gh / 2);
      out += '<line x1="' + gx + '" y1="' + ly + '" x2="' + (gx + gw) + '" y2="' + ly + '" stroke="#2a3345" stroke-width="0.9" stroke-dasharray="2 3"/>';
    }
    /* Solid baseline + trigger arrow */
    out += '<line x1="' + gx + '" y1="' + gy + '" x2="' + (gx + gw) + '" y2="' + gy + '" stroke="#475569" stroke-width="1.3"/>';
    out += '<polygon points="36,127 46,127 41,134" fill="#fbbf24"/>';

    if (isServo) {
      var pts = [];
      for (var s = 0; s < 3; s++) {
        var bx = gx + s * 154;
        var pw = 18;
        pts.push(bx + "," + gy);
        pts.push(bx + "," + (gy - gh));
        pts.push((bx + pw) + "," + (gy - gh));
        pts.push((bx + pw) + "," + gy);
        pts.push((bx + 154) + "," + gy);
      }
      out += '<polyline fill="none" stroke="#fbbf24" stroke-width="3" points="' + pts.join(" ") + '"/>';
      /* Dimension arrow across 1.5 ms pulse */
      out += '<line x1="' + gx + '" y1="88" x2="' + (gx + 18) + '" y2="88" stroke="#fbbf24" stroke-width="1.4"/>';
      out += '<text x="74" y="92" font-size="10.5" fill="#fbbf24" font-weight="700">1.5 ms = 90 deg</text>';
      out += '<text x="278" y="148" text-anchor="middle" font-size="10.5" fill="#a1a1aa">18.5 ms LOW gap inside 20 ms period</text>';
    } else {
      var periods = 4;
      var pwTotal = 116;
      var onW = Math.round(pwTotal * duty);
      var mpts = [];
      for (var p = 0; p < periods; p++) {
        var sx = gx + p * pwTotal;
        mpts.push(sx + "," + gy);
        mpts.push(sx + "," + (gy - gh));
        mpts.push((sx + onW) + "," + (gy - gh));
        mpts.push((sx + onW) + "," + gy);
        mpts.push((sx + pwTotal) + "," + gy);
      }
      out += '<polyline fill="none" stroke="' + tc.text + '" stroke-width="3" points="' + mpts.join(" ") + '"/>';
      /* Average voltage dashed line */
      var avgY = Math.round(gy - gh * duty);
      out += '<line x1="' + gx + '" y1="' + avgY + '" x2="' + (gx + gw) + '" y2="' + avgY + '" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 4"/>';
      out += '<circle cx="' + (gx + onW) + '" cy="' + avgY + '" r="3.5" fill="#fbbf24"/>';
      out += '<text x="' + (gx + gw - 4) + '" y="' + (avgY - 6) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#fbbf24">Vavg = ' + vAvg + ' V</text>';
    }
    out += '<text x="48" y="180" font-size="10.5" fill="#94a3b8">' + (isServo ? "1.0 ms -> 0 deg  |  1.5 ms -> 90 deg  |  2.0 ms -> 180 deg" : "Period T = 50 us  |  t_on = " + (50 * duty).toFixed(1) + " us  |  t_off = " + (50 * (1 - duty)).toFixed(1) + " us") + '</text>';

    /* Right actuator response gauge */
    out += '<rect x="546" y="52" width="150" height="140" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="621" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#94a3b8">' + (isServo ? "SERVO HORN" : "MOTOR SHAFT") + '</text>';
    if (isServo) {
      out += '<path d="M 576 138 A 45 45 0 0 1 666 138" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="3 3"/>';
      out += '<circle cx="621" cy="138" r="10" fill="#0d1017" stroke="#fbbf24" stroke-width="2"/>';
      out += '<line x1="621" y1="138" x2="621" y2="92" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>';
      out += '<text x="621" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">90 deg hold</text>';
      out += '<text x="621" y="180" text-anchor="middle" font-size="10.5" fill="#94a3b8">50 Hz frame</text>';
    } else {
      out += '<circle cx="621" cy="122" r="30" fill="#0d1017" stroke="' + tc.text + '" stroke-width="2"/>';
      out += '<path d="M 621 96 A 26 26 0 0 1 646 122" fill="none" stroke="#fbbf24" stroke-width="2.2"/>';
      out += '<polygon points="642,118 648,125 651,117" fill="#fbbf24"/>';
      out += '<text x="621" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#e4e4e7">M</text>';
      out += '<text x="621" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + tc.text + '">' + (mode === "motor_75" ? "Fast (9.0 V)" : "Slow (3.0 V)") + '</text>';
      out += '<text x="621" y="184" text-anchor="middle" font-size="10.5" fill="#94a3b8">Inductance smooths</text>';
    }

    /* Bottom rule card */
    out += '<rect x="24" y="204" width="672" height="46" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="225" font-size="10.8" font-weight="700" fill="' + tc.text + '">' + (isServo ? "Warning:" : "Timer Resolution Trade-Off:") + '</text>';
    out += '<text x="40" y="241" font-size="10.5" fill="#a1a1aa">' + escText(isServo ? "Never feed 20 kHz motor PWM into a hobby servo: absolute ms width matters, not duty %!" : "80 MHz clock / 20 kHz = 4,000 ticks (~12-bit smooth steps). Higher kHz shrinks step resolution.") + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_pwm = {
    surfaceId: "rob_dd_pwm",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Flicking a Light Switch Faster Than the Eye Can See",
    ahaLine: "Motors average duty-cycle percentage at ~20 kHz (quiet efficiency), whereas hobby servos strictly decode absolute 1.0-2.0 ms pulse width inside a 50 Hz frame.",
    initialData: { mode: "motor_25" },
    controls: [
      {
        id: "rob_pwm_mode",
        kind: "toggle",
        bind: "/mode",
        label: "PWM Signal",
        options: [
          { value: "motor_25", label: "Motor 25% (20 kHz)" },
          { value: "motor_75", label: "Motor 75% (20 kHz)" },
          { value: "servo", label: "Servo 1.5 ms (50 Hz)" }
        ]
      }
    ],
    steps: [
      { title: "1. Fully ON or fully OFF", text: "MOSFETs switch rail-to-rail instead of acting like hot resistors, keeping efficiency high." },
      { title: "2. Duty sets average motor V", text: "At 20 kHz on 12 V, 25% duty delivers ~3.0 V avg and 75% duty delivers ~9.0 V avg without whine." },
      { title: "3. Servos read pulse width", text: "RC servos expect 1.0-2.0 ms pulses every 20 ms (50 Hz), never high-frequency duty percentages." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "motor_25";
      if (mode === "motor_75") {
        return [
          { label: "Frequency", value: "20 kHz", tone: "green" },
          { label: "Duty", value: "75% (37.5 us)", tone: "green" },
          { label: "Avg Voltage", value: "9.0 V (of 12V)", tone: "blue" },
          { label: "Resolution", value: "~12 bits", tone: "base" }
        ];
      }
      if (mode === "servo") {
        return [
          { label: "Frequency", value: "50 Hz (20 ms)", tone: "amber" },
          { label: "Pulse Width", value: "1.50 ms", tone: "amber" },
          { label: "Duty %", value: "7.5%", tone: "base" },
          { label: "Target Angle", value: "90 deg center", tone: "green" }
        ];
      }
      return [
        { label: "Frequency", value: "20 kHz", tone: "blue" },
        { label: "Duty", value: "25% (12.5 us)", tone: "blue" },
        { label: "Avg Voltage", value: "3.0 V (of 12V)", tone: "blue" },
        { label: "Audible Whine", value: "None (>16 kHz)", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_pwm", "PWM Duty vs Servo Pulse", "20 kHz quiet motor control vs 50 Hz servo protocol"),
    renderSvg: renderPwm
  };

  /* ======================================================================
   * 8. INTERRUPT ISR: Fast Deferred Work vs Blocking printf() Crash
   * ====================================================================== */
  function renderIsr(data) {
    var mode = (data && data.mode) || "fast_defer";
    var bad = mode === "blocking_bad";
    var tc = toneColors(bad ? "red" : "green");

    var out = svgOpen("Hardware interrupt timeline comparing fast deferred ISR vs blocking ISR", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Interrupt ISR: Stamp the Edge, Wake a Task, Leave in Microseconds</text>';
    out += pill(490, 13, 206, 24, bad ? "Bad: 2.5 ms Block (Crash!)" : "Good: 1.5 us Deferred ISR", tc.stroke, tc.fill, tc.text, 10.6);

    /* Timeline container */
    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="74" font-size="10.8" font-weight="700" fill="#94a3b8">CPU EXECUTION TIMELINE (HARDWARE ENCODER EDGE ARRIVES AT t = 100 us)</text>';

    /* Track 1: Main / Worker Task */
    out += '<text x="40" y="114" font-size="10.6" font-weight="700" fill="#60a5fa">Worker Task</text>';
    out += '<rect x="134" y="96" width="536" height="28" rx="6" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    if (bad) {
      out += '<rect x="135" y="97" width="82" height="26" rx="5" fill="#60a5fa" fill-opacity="0.55"/>';
      out += '<text x="176" y="114" text-anchor="middle" font-size="10.5" fill="#e4e4e7">PID loop</text>';
      out += '<rect x="219" y="97" width="380" height="26" rx="5" fill="#f87171" fill-opacity="0.22" stroke="#f87171" stroke-width="1" stroke-dasharray="4 3"/>';
      out += '<text x="409" y="114" text-anchor="middle" font-size="10.5" fill="#f87171">STARVED (missed edges &amp; WDT timeout!)</text>';
    } else {
      out += '<rect x="135" y="97" width="82" height="26" rx="5" fill="#60a5fa" fill-opacity="0.55"/>';
      out += '<text x="176" y="114" text-anchor="middle" font-size="10.5" fill="#e4e4e7">PID loop</text>';
      out += '<rect x="256" y="97" width="210" height="26" rx="5" fill="#4ade80" fill-opacity="0.3" stroke="#4ade80" stroke-width="1"/>';
      out += '<text x="361" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Handles printf / math safely</text>';
      out += '<rect x="470" y="97" width="196" height="26" rx="5" fill="#60a5fa" fill-opacity="0.4"/>';
      out += '<text x="568" y="114" text-anchor="middle" font-size="10.5" fill="#e4e4e7">Next control tick</text>';
    }

    /* Track 2: Hardware ISR */
    out += '<text x="40" y="168" font-size="10.6" font-weight="700" fill="' + tc.text + '">GPIO ISR</text>';
    out += '<rect x="134" y="150" width="536" height="28" rx="6" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    if (bad) {
      out += '<rect x="217" y="151" width="382" height="26" rx="5" fill="#f87171" fill-opacity="0.82"/>';
      out += '<text x="408" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">printf() + malloc() + mutex wait (2,500 us!)</text>';
    } else {
      out += '<rect x="217" y="151" width="36" height="26" rx="4" fill="#4ade80"/>';
      out += '<text x="235" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">ISR</text>';
      out += '<text x="266" y="168" font-size="10.5" fill="#4ade80">count++ &amp; xTaskNotifyFromISR() (~1.5 us)</text>';
    }

    /* Preemption vertical arrows */
    out += '<line x1="217" y1="84" x2="217" y2="188" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="3 2"/>';
    out += '<text x="217" y="204" text-anchor="middle" font-size="10.5" fill="#fbbf24">IRQ fires</text>';

    /* Rule box */
    out += '<rect x="40" y="214" width="630" height="26" rx="6" fill="#0d1017" stroke="' + tc.stroke + '" stroke-width="1"/>';
    out += '<text x="52" y="231" font-size="10.5" font-weight="600" fill="' + tc.text + '">' + escText(bad ? "Never call printf, malloc, delay, or mutex take inside an ISR. Expect Guru Meditation / WDT resets." : "Use IRAM_ATTR on ESP32, mark shared counters volatile, and guard >32-bit reads in critical sections.") + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_interrupt_isr = {
    surfaceId: "rob_dd_interrupt_isr",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Emergency Dispatcher Taking a Quick Note and Hanging Up",
    ahaLine: "An ISR should behave like a 911 note-taker: grab the counter/flag, notify a worker task with FromISR APIs, and exit in microseconds.",
    initialData: { mode: "fast_defer" },
    controls: [
      {
        id: "rob_isr_mode",
        kind: "toggle",
        bind: "/mode",
        label: "ISR Style",
        options: [
          { value: "fast_defer", label: "Deferred Work (Safe)" },
          { value: "blocking_bad", label: "Blocking printf() (Bug)" }
        ]
      }
    ],
    steps: [
      { title: "1. Capture only tiny state", text: "Increment a volatile counter or push a small struct using xQueueSendFromISR / xTaskNotifyFromISR." },
      { title: "2. Exit inside microseconds", text: "Never run printf, malloc, Wi-Fi calls, or blocking mutex waits inside interrupt context." },
      { title: "3. Protect shared reads", text: "volatile stops register caching, not torn reads on 64-bit values; wrap multi-word reads in a critical section." }
    ],
    metrics: function (data) {
      var bad = ((data && data.mode) || "fast_defer") === "blocking_bad";
      if (bad) {
        return [
          { label: "ISR Duration", value: "2,500 us", tone: "red" },
          { label: "Missed Edges", value: "High risk", tone: "red" },
          { label: "RTOS Crash", value: "Mutex / WDT", tone: "red" },
          { label: "Rule", value: "Move to task", tone: "amber" }
        ];
      }
      return [
        { label: "ISR Duration", value: "~1.5 us", tone: "green" },
        { label: "API", value: "FromISR only", tone: "blue" },
        { label: "ESP32 Tag", value: "IRAM_ATTR", tone: "green" },
        { label: "Task Handoff", value: "Zero drops", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_interrupt_isr", "911 Dispatcher ISR Pattern", "Fast hardware capture + deferred FreeRTOS worker processing"),
    renderSvg: renderIsr
  };

  /* ======================================================================
   * 9. I2C vs SPI vs UART: Wire Topology, Speed & Use Case
   * ====================================================================== */
  var BUS_INFO = {
    i2c: {
      title: "I2C: 2 Shared Open-Drain Wires + Pull-Ups",
      pill: "100-400 kHz | Multi-Device",
      tone: "blue",
      wires: "SDA + SCL + 4.7k pull-ups",
      nodes: ["MCU (Ctrl)", "0x68 IMU", "0x40 INA", "0x3C OLED"],
      lineA: "SDA (Data)",
      lineB: "SCL (Clock)",
      pros: "Saves pins: up to ~112 addresses on 2 wires.",
      cons: "Watch address clashes, stuck SDA, and cable cap."
    },
    spi: {
      title: "SPI: Fastest Full-Duplex (3 Shared + 1 CS Each)",
      pill: "1-40 MHz | Push-Pull",
      tone: "green",
      wires: "MOSI + MISO + SCLK + CS per chip",
      nodes: ["MCU (Ctrl)", "CS0: IMU", "CS1: TFT", "CS2: SD"],
      lineA: "MOSI/MISO",
      lineB: "SCLK + CS",
      pros: "Fast deterministic bursts for 1 kHz IMU & displays.",
      cons: "More wires; keep traces short on the PCB."
    },
    uart: {
      title: "UART: Simple 2-Wire Async Point-to-Point",
      pill: "9.6k-921k | No Clock",
      tone: "amber",
      wires: "TX -> RX, RX <- TX (same baud)",
      nodes: ["MCU UART1", "GPS / LiDAR"],
      lineA: "TX -> RX",
      lineB: "RX <- TX",
      pros: "Dead-simple console, GPS, and 2D LiDAR links.",
      cons: "One-to-one only; switch to RS-485 for long runs."
    }
  };

  function renderBusCompare(data) {
    var mode = (data && data.mode) || "i2c";
    var b = BUS_INFO[mode] || BUS_INFO.i2c;
    var tc = toneColors(b.tone);

    var out = svgOpen("Comparison diagram of I2C, SPI, and UART wiring topologies", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' + escText(b.title) + '</text>';
    out += pill(490, 13, 206, 24, b.pill, tc.stroke, tc.fill, tc.text, 10.8);

    /* Bus wiring diagram */
    out += '<rect x="24" y="52" width="672" height="142" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">WIRING TOPOLOGY: ' + escText(b.wires) + '</text>';

    /* Shared horizontal bus lines */
    var lineEndX = mode === "uart" ? 390 : 624;
    out += '<line x1="120" y1="108" x2="' + lineEndX + '" y2="108" stroke="' + tc.text + '" stroke-width="2.4"/>';
    out += '<line x1="120" y1="126" x2="' + lineEndX + '" y2="126" stroke="#fbbf24" stroke-width="2.2"/>';
    out += '<text x="40" y="112" font-size="10.5" font-weight="700" fill="' + tc.text + '">' + escText(b.lineA) + '</text>';
    out += '<text x="40" y="130" font-size="10.5" font-weight="700" fill="#fbbf24">' + escText(b.lineB) + '</text>';

    if (mode === "i2c") {
      out += '<rect x="150" y="84" width="64" height="18" rx="4" fill="#0d1017" stroke="#60a5fa" stroke-width="1"/>';
      out += '<text x="182" y="97" text-anchor="middle" font-size="10.5" fill="#60a5fa">4.7k PU</text>';
    }

    var spacing = mode === "uart" ? 210 : 148;
    for (var i = 0; i < b.nodes.length; i++) {
      var nx = 136 + i * spacing;
      out += '<line x1="' + (nx + 52) + '" y1="108" x2="' + (nx + 52) + '" y2="146" stroke="' + tc.text + '" stroke-width="1.6"/>';
      out += '<line x1="' + (nx + 64) + '" y1="126" x2="' + (nx + 64) + '" y2="146" stroke="#fbbf24" stroke-width="1.6"/>';
      out += '<rect x="' + nx + '" y="146" width="114" height="36" rx="7" fill="#0d1017" stroke="' + (i === 0 ? "#60a5fa" : tc.text) + '" stroke-width="1.4"/>';
      out += '<text x="' + (nx + 57) + '" y="168" text-anchor="middle" font-size="10.8" font-weight="700" fill="#e4e4e7">' + escText(b.nodes[i]) + '</text>';
    }

    /* Bottom pros/cons bar */
    out += '<rect x="24" y="206" width="672" height="44" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="226" font-size="10.6" font-weight="700" fill="#4ade80">Strength: <tspan fill="#e4e4e7" font-weight="400">' + escText(b.pros) + '</tspan></text>';
    out += '<text x="40" y="242" font-size="10.6" font-weight="700" fill="#fbbf24">Watchout: <tspan fill="#a1a1aa" font-weight="400">' + escText(b.cons) + '</tspan></text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_i2c_spi_uart = {
    surfaceId: "rob_dd_i2c_spi_uart",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Party Line (I2C), Dedicated Highway (SPI), and Walkie Pair (UART)",
    ahaLine: "Use I2C for slow on-board sensors, SPI for fast IMUs/displays, UART for GPS/console, and upgrade to CAN or RS-485 outside the PCB enclosure.",
    initialData: { mode: "i2c" },
    controls: [
      {
        id: "rob_bus_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Serial Bus",
        options: [
          { value: "i2c", label: "I2C (2 Wires)" },
          { value: "spi", label: "SPI (Fastest)" },
          { value: "uart", label: "UART (Async)" }
        ]
      }
    ],
    steps: [
      { title: "1. I2C saves pins", text: "Two open-drain wires with 4.7k pull-ups talk to dozens of addressed sensors up to 400 kHz." },
      { title: "2. SPI wins speed", text: "Push-pull MOSI/MISO/SCLK + one CS pin per chip run at 10-40 MHz with full-duplex timing." },
      { title: "3. UART stays simple", text: "Crossed TX/RX with matching baud rate handles debug consoles, GPS, and 2D LiDAR cleanly." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "i2c";
      if (mode === "spi") {
        return [
          { label: "Wires (3 devs)", value: "3 + 3 CS = 6", tone: "amber" },
          { label: "Speed", value: "1-40 MHz", tone: "green" },
          { label: "Duplex", value: "Full-duplex", tone: "green" },
          { label: "Best For", value: "IMU / TFT / SD", tone: "blue" }
        ];
      }
      if (mode === "uart") {
        return [
          { label: "Wires (1 dev)", value: "2 (TX/RX)", tone: "green" },
          { label: "Speed", value: "9.6k-921k", tone: "amber" },
          { label: "Clock Wire", value: "None (async)", tone: "base" },
          { label: "Best For", value: "Debug / GPS", tone: "blue" }
        ];
      }
      return [
        { label: "Wires (3 devs)", value: "2 + pull-ups", tone: "green" },
        { label: "Speed", value: "100-400 kHz", tone: "amber" },
        { label: "Addressing", value: "7-bit addr", tone: "blue" },
        { label: "Best For", value: "Slow sensors", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_i2c_spi_uart", "Robot Serial Bus Picker", "Wiring topology, speed, and range across I2C, SPI, and UART"),
    renderSvg: renderBusCompare
  };
})();
