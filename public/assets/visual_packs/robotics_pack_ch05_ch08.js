/* Next Chapter Robotics A2UI Visual Explainer Pack: Chapters 05-08 (22 lessons)
 * Dark obsidian illustrated SVG explainers anchored to everyday analogies.
 * Zero external URLs, zero em dashes, readable labels >= 10.5px.
 */
(function () {
  "use strict";

  var ROOT = typeof window !== "undefined" ? window : globalThis;
  ROOT.NCA_ROBOTICS_PACKS = ROOT.NCA_ROBOTICS_PACKS || {};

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

  function header(title, badgeText, stroke, fill, textColor) {
    return (
      '<text x="24" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' + escText(title) + '</text>' +
      pill(496, 13, 200, 24, badgeText, stroke, fill, textColor, 10.8)
    );
  }

  function footer(text) {
    return '<text x="360" y="253" text-anchor="middle" font-size="10.8" fill="#a1a1aa">' + escText(text) + '</text>';
  }

  function pill(x, y, w, h, text, stroke, fill, textColor, fontSize) {
    var fs = fontSize || 11;
    return (
      '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + fs * 0.36) +
      '" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="' + textColor + '">' +
      escText(text) + '</text></g>'
    );
  }

  function card(x, y, w, h, fill, stroke, radius) {
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (radius || 10) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>'
    );
  }

  function label(x, y, text, color, size, weight, anchor, mono) {
    return (
      '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "start") +
      '" font-size="' + (size || 11) + '" font-weight="' + (weight || 600) +
      '" fill="' + (color || "#e4e4e7") + '"' +
      (mono ? ' font-family="' + MONO + '"' : "") +
      '>' + escText(text) + '</text>'
    );
  }

  function arrow(x1, y1, x2, y2, color, sw, dashed) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len;
    var uy = dy / len;
    var px = -uy;
    var py = ux;
    var hx = x2 - ux * 8;
    var hy = y2 - uy * 8;
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) +
      '" stroke="' + color + '" stroke-width="' + (sw || 2) + '"' +
      (dashed ? ' stroke-dasharray="5,4"' : "") + '/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' +
      (hx + px * 4.2).toFixed(1) + ',' + (hy + py * 4.2).toFixed(1) + ' ' +
      (hx - px * 4.2).toFixed(1) + ',' + (hy - py * 4.2).toFixed(1) +
      '" fill="' + color + '"/>'
    );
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

  function gearCircle(cx, cy, r, teeth, fill, stroke) {
    var d = "";
    var total = teeth * 2;
    for (var i = 0; i < total; i++) {
      var a = (i / total) * Math.PI * 2;
      var rad = i % 2 === 0 ? r + 5 : r - 2;
      var px = cx + Math.cos(a) * rad;
      var py = cy + Math.sin(a) * rad;
      d += (i === 0 ? "M" : "L") + px.toFixed(1) + "," + py.toFixed(1) + " ";
    }
    d += "Z";
    return (
      '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(5, r * 0.34).toFixed(1) + '" fill="#09090d" stroke="' + stroke + '" stroke-width="1.2"/>'
    );
  }

  function reg(slug, cfg) {
    ROOT.NCA_ROBOTICS_PACKS[slug] = {
      surfaceId: "surf_" + slug,
      catalogId: "Next Chapter Academy-visual-explainer-v1",
      analogyTitle: cfg.analogyTitle,
      ahaLine: cfg.ahaLine,
      initialData: cfg.initialData,
      controls: cfg.controls,
      steps: cfg.steps,
      metrics: cfg.metrics,
      components: baseComponents(slug, cfg.title, cfg.subtitle),
      renderSvg: cfg.renderSvg
    };
  }

  /* ======================================================================
   * CHAPTER 5: Mechanics, Motors and Control (5.1 - 5.6)
   * ====================================================================== */

  // 5.1 Torque, speed, gear ratios
  reg("rob_ch05_l01", {
    title: "Bicycle Gears Going Uphill vs Downhill",
    subtitle: "Gearbox trades raw motor RPM for wheel torque and ramp-climbing force",
    analogyTitle: "Bicycle Gears Going Uphill vs Downhill",
    ahaLine: "A high gear ratio (30:1) slows the wheel down like a climbing gear on a flyover so a tiny motor pushes heavy loads up ramps.",
    initialData: { ratio: "30" },
    controls: [
      {
        id: "ch05_l01_ratio",
        kind: "toggle",
        bind: "/ratio",
        label: "Gearbox Ratio",
        options: [
          { value: "10", label: "10:1 Fast Flat" },
          { value: "30", label: "30:1 Climb Ramp" },
          { value: "50", label: "50:1 Heavy Torque" }
        ]
      }
    ],
    steps: [
      { title: "1. Fast weak motor", text: "Bare DC motors spin ~6,000 RPM with tiny torque, so they stall directly on a heavy wheel." },
      { title: "2. Gearbox trades speed", text: "A 30:1 gear reduces speed 30x while multiplying torque by ~30 x 0.75 efficiency." },
      { title: "3. Wheel radius converts", text: "Smaller 65 mm wheels give stronger push (F = T / r) than tall 130 mm wheels." }
    ],
    metrics: function (data) {
      var g = Number((data && data.ratio) || 30);
      var rpm = Math.round(6000 / g);
      var torque = (0.008 * g * 0.75).toFixed(2);
      var speed = (2 * Math.PI * 0.0325 * (rpm / 60)).toFixed(2);
      var status = g === 10 ? "Stalls on 10 deg" : (g === 30 ? "Climbs cleanly" : "High torque, slow");
      var tone = g === 10 ? "red" : (g === 30 ? "green" : "blue");
      return [
        { label: "Wheel RPM", value: rpm + " RPM", tone: "blue" },
        { label: "Wheel Torque", value: torque + " N-m", tone: tone },
        { label: "Linear Speed", value: speed + " m/s", tone: "amber" },
        { label: "10 deg Ramp", value: status, tone: tone }
      ];
    },
    renderSvg: function (data) {
      var g = Number((data && data.ratio) || 30);
      var outR = g === 10 ? 28 : (g === 30 ? 44 : 56);
      var badge = g === 10 ? "10:1 High Gear (Risk)" : (g === 30 ? "30:1 Balanced Climb" : "50:1 Heavy Low Gear");
      var bCol = g === 10 ? "#f87171" : (g === 30 ? "#34d399" : "#60a5fa");
      var bFill = g === 10 ? "rgba(248,113,113,0.14)" : (g === 30 ? "rgba(52,211,153,0.14)" : "rgba(96,165,250,0.14)");
      var rampY = g === 10 ? 174 : (g === 30 ? 148 : 138);
      var o = svgOpen("Bicycle gear ratio torque speed ramp analogy");
      o += header("Gear Ratio: Motor RPM vs Wheel Force", badge, bCol, bFill, bCol);

      // Left box: Motor pinion -> Output gear
      o += card(26, 56, 336, 168, "#11131a", "#262c3a", 12);
      o += label(44, 78, "GEARBOX TRADE-OFF (6,000 RPM motor)", "#a1a1aa", 10.6, 700);
      o += gearCircle(116, 146, 20, 8, "#1d283a", "#60a5fa");
      o += label(116, 198, "Motor Gear", "#60a5fa", 10.8, 600, "middle");
      o += label(116, 212, "8 mN-m", "#a1a1aa", 10.5, 500, "middle", true);

      var outX = 116 + 20 + outR + 8;
      o += gearCircle(outX, 146, outR, g === 10 ? 10 : (g === 30 ? 16 : 20), "#182420", bCol);
      o += label(outX, 212, g + ":1 Output", bCol, 10.8, 700, "middle");
      o += arrow(150, 96, 270, 96, "#fbbf24", 2);
      o += label(210, 90, "eta = 75%", "#fbbf24", 10.6, 600, "middle", true);

      // Right box: Ramp climbing picture
      o += card(382, 56, 312, 168, "#11131a", "#262c3a", 12);
      o += label(400, 78, "2.0 kg ROVER ON 10 deg RAMP", "#a1a1aa", 10.6, 700);
      o += '<polygon points="408,202 666,202 666,118" fill="#181c26" stroke="#334155" stroke-width="1.3"/>';
      var roverX = g === 10 ? 452 : (g === 30 ? 548 : 576);
      o += '<g transform="translate(' + roverX + ',' + rampY + ') rotate(-18)">';
      o += '<rect x="-26" y="-22" width="52" height="20" rx="5" fill="#1e293b" stroke="' + bCol + '" stroke-width="1.6"/>';
      o += '<circle cx="-14" cy="0" r="10" fill="#0f172a" stroke="' + bCol + '" stroke-width="2"/>';
      o += '<circle cx="14" cy="0" r="10" fill="#0f172a" stroke="' + bCol + '" stroke-width="2"/>';
      o += '<circle cx="-14" cy="0" r="3" fill="' + bCol + '"/>';
      o += '<circle cx="14" cy="0" r="3" fill="' + bCol + '"/>';
      o += '</g>';
      o += arrow(roverX + 34, rampY - 12, roverX + 66, rampY - 22, bCol, 2.2);
      o += label(424, 114, g === 10 ? "Stalls! Strip risk" : "Smooth climb", bCol, 11, 700);
      o += label(598, 194, "10 deg slope", "#a1a1aa", 10.5, 600, "middle");

      o += footer("Same 6,000 RPM motor, r = 32.5 mm wheel: torque jumps with ratio while speed falls proportionally.");
      return o + "</svg>";
    }
  });

  // 5.2 H-bridge, motor current, PWM, safe stop
  reg("rob_ch05_l02", {
    title: "Four-Gate Water Valve Reversing a Paddle Wheel",
    subtitle: "Diagonal switches control direction, vertical pair shorting destroys the driver",
    analogyTitle: "Four-Gate Water Valve Reversing a Paddle Wheel",
    ahaLine: "Open diagonal gates (Q1+Q4 or Q2+Q3) to reverse a motor cleanly; opening both gates on one side shorts battery straight to ground.",
    initialData: { mode: "forward" },
    controls: [
      {
        id: "ch05_l02_mode",
        kind: "toggle",
        bind: "/mode",
        label: "H-Bridge State",
        options: [
          { value: "forward", label: "Forward (Q1+Q4)" },
          { value: "reverse", label: "Reverse (Q2+Q3)" },
          { value: "brake", label: "Active Brake" },
          { value: "shoot", label: "Shoot-Through!" }
        ]
      }
    ],
    steps: [
      { title: "1. Diagonal flow drives spin", text: "Closing Q1 + Q4 pushes current left-to-right; Q2 + Q3 flips current right-to-left." },
      { title: "2. 20 kHz PWM sets speed", text: "Pulsing above 20 kHz adjusts average motor voltage smoothly without loud audible whine." },
      { title: "3. Dead-time prevents shorts", text: "Pull-down resistors force safe coast on MCU boot; hardware dead-time blocks shoot-through." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "forward";
      if (m === "reverse") {
        return [
          { label: "Active FETs", value: "Q2 + Q3 ON", tone: "blue" },
          { label: "Motor Spin", value: "CCW Reverse", tone: "blue" },
          { label: "Driver Heat", value: "0.56 W (MOSFET)", tone: "green" },
          { label: "Safety", value: "Dead-time OK", tone: "green" }
        ];
      }
      if (m === "brake") {
        return [
          { label: "Active FETs", value: "Q3 + Q4 ON", tone: "amber" },
          { label: "Motor Spin", value: "Fast Stop", tone: "amber" },
          { label: "Leads", value: "Shorted to GND", tone: "blue" },
          { label: "Safety", value: "Controlled", tone: "green" }
        ];
      }
      if (m === "shoot") {
        return [
          { label: "Active FETs", value: "Q1 + Q3 ON!", tone: "red" },
          { label: "Current Path", value: "VM -> GND Short", tone: "red" },
          { label: "Driver Heat", value: "Instant Fault!", tone: "red" },
          { label: "Prevention", value: "HW Dead-Time", tone: "amber" }
        ];
      }
      return [
        { label: "Active FETs", value: "Q1 + Q4 ON", tone: "green" },
        { label: "Motor Spin", value: "CW Forward", tone: "green" },
        { label: "Driver Heat", value: "0.56 W (MOSFET)", tone: "green" },
        { label: "vs L298N", value: "2.6 W saved", tone: "blue" }
      ];
    },
    renderSvg: function (data) {
      var m = (data && data.mode) || "forward";
      var q1 = m === "forward" || m === "shoot";
      var q2 = m === "reverse";
      var q3 = m === "reverse" || m === "brake" || m === "shoot";
      var q4 = m === "forward" || m === "brake";
      var bCol = m === "shoot" ? "#f87171" : (m === "brake" ? "#fbbf24" : (m === "reverse" ? "#60a5fa" : "#34d399"));
      var bText = m === "shoot" ? "DANGER: Shoot-Through" : (m === "brake" ? "Active Brake (Q3+Q4)" : (m === "reverse" ? "Reverse Flow (Q2+Q3)" : "Forward Flow (Q1+Q4)"));

      var o = svgOpen("H-bridge four-gate valve reversing a motor paddle wheel");
      o += header("H-Bridge Four-Gate Motor Valve", bText, bCol, "rgba(255,255,255,0.06)", bCol);

      // Left H-bridge schematic card
      o += card(26, 54, 424, 174, "#11131a", "#262c3a", 12);
      o += label(238, 76, "VM = 12 V (via Fuse + Bulk Cap)", "#fbbf24", 11, 700, "middle", true);
      o += '<line x1="128" y1="86" x2="348" y2="86" stroke="#fbbf24" stroke-width="2.5"/>';
      o += '<line x1="128" y1="196" x2="348" y2="196" stroke="#64748b" stroke-width="2.5"/>';
      o += label(238, 214, "GND (Common Return)", "#94a3b8", 10.6, 600, "middle", true);

      // Vertical legs
      o += '<line x1="128" y1="86" x2="128" y2="196" stroke="#334155" stroke-width="2"/>';
      o += '<line x1="348" y1="86" x2="348" y2="196" stroke="#334155" stroke-width="2"/>';
      // Motor cross bar
      o += '<line x1="128" y1="141" x2="348" y2="141" stroke="#334155" stroke-width="2"/>';

      function gateBox(gx, gy, name, on, warn) {
        var col = warn ? "#f87171" : (on ? "#34d399" : "#475569");
        var fill = warn ? "#3a161c" : (on ? "#132922" : "#181b24");
        return pill(gx - 28, gy - 14, 56, 28, name + (on ? " ON" : " OFF"), col, fill, on ? col : "#94a3b8", 10.5);
      }

      o += gateBox(128, 112, "Q1", q1, m === "shoot");
      o += gateBox(348, 112, "Q2", q2, false);
      o += gateBox(128, 170, "Q3", q3, m === "shoot");
      o += gateBox(348, 170, "Q4", q4, false);

      // Current path arrows
      if (m === "forward") {
        o += arrow(128, 141, 200, 141, "#34d399", 3);
        o += arrow(276, 141, 348, 141, "#34d399", 3);
      } else if (m === "reverse") {
        o += arrow(348, 141, 276, 141, "#60a5fa", 3);
        o += arrow(200, 141, 128, 141, "#60a5fa", 3);
      } else if (m === "brake") {
        o += arrow(168, 141, 128, 141, "#fbbf24", 2.5, true);
        o += arrow(308, 141, 348, 141, "#fbbf24", 2.5, true);
      } else {
        o += arrow(104, 88, 104, 194, "#f87171", 4);
        o += label(66, 144, "SHORT!", "#f87171", 11, 700, "middle");
      }

      // Motor paddle circle
      o += '<circle cx="238" cy="141" r="28" fill="#18202c" stroke="' + bCol + '" stroke-width="2.2"/>';
      o += label(238, 138, "M", bCol, 15, 700, "middle");
      o += label(238, 153, m === "forward" ? "CW ->" : (m === "reverse" ? "<- CCW" : (m === "brake" ? "HOLD" : "0 V")), "#e4e4e7", 10.5, 600, "middle", true);

      // Right card: Driver heat comparison
      o += card(468, 54, 226, 174, "#11131a", "#262c3a", 12);
      o += label(486, 78, "LOSS AT 1.0 A LOAD", "#a1a1aa", 10.6, 700);
      o += label(486, 108, "Old L298N (2.6 V drop)", "#f87171", 10.8, 600);
      o += '<rect x="486" y="116" width="186" height="16" rx="4" fill="#241317"/>';
      o += '<rect x="486" y="116" width="160" height="16" rx="4" fill="#ef4444"/>';
      o += label(676, 128, "2.6 W", "#fca5a5", 10.5, 700, "end", true);

      o += label(486, 156, "MOSFET DRV8871 (0.56 ohm)", "#34d399", 10.8, 600);
      o += '<rect x="486" y="164" width="186" height="16" rx="4" fill="#12241d"/>';
      o += '<rect x="486" y="164" width="38" height="16" rx="4" fill="#10b981"/>';
      o += label(676, 176, "0.56 W", "#6ee7b7", 10.5, 700, "end", true);

      o += label(486, 208, "10k pull-downs = safe boot", "#a1a1aa", 10.5, 600);
      o += footer("Always disconnect battery power before rewiring and keep a physical E-stop switch on the VM rail.");
      return o + "</svg>";
    }
  });

  // 5.3 Quadrature encoders
  reg("rob_ch05_l03", {
    title: "Two Turnstile Counters Telling Both Speed and Direction",
    subtitle: "90-degree shifted pulse tracks (A and B) yield x4 resolution and spin direction",
    analogyTitle: "Two Turnstile Counters Telling Both Speed and Direction",
    ahaLine: "Beam A firing before B means forward; B before A means reverse. Counting all 4 edges turns 11 PPR into 1,320 ticks per wheel turn.",
    initialData: { dir: "fwd" },
    controls: [
      {
        id: "ch05_l03_dir",
        kind: "toggle",
        bind: "/dir",
        label: "Wheel Spin Direction",
        options: [
          { value: "fwd", label: "Forward (A leads B)" },
          { value: "rev", label: "Reverse (B leads A)" }
        ]
      }
    ],
    steps: [
      { title: "1. Two offset sensors", text: "Channel A and B sit 90 electrical degrees apart on the motor shaft ring." },
      { title: "2. Sequence gives direction", text: "00 -> 10 -> 11 -> 01 means forward; walking backwards flips the pattern." },
      { title: "3. x4 multiplies ticks", text: "11 PPR x 4 edges x 30:1 gearbox = 1,320 ticks per wheel turn (0.155 mm/tick)." }
    ],
    metrics: function (data) {
      var fwd = !data || data.dir !== "rev";
      return [
        { label: "Phase Lead", value: fwd ? "A leads B (+90)" : "B leads A (-90)", tone: fwd ? "green" : "blue" },
        { label: "State Order", value: fwd ? "00->10->11->01" : "00->01->11->10", tone: "amber" },
        { label: "Resolution (x4)", value: "1,320 ticks/rev", tone: "base" },
        { label: "Step Size (65mm)", value: "0.155 mm/tick", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var fwd = !data || data.dir !== "rev";
      var col = fwd ? "#34d399" : "#60a5fa";
      var o = svgOpen("Quadrature encoder two laser turnstiles A and B waveforms");
      o += header("Quadrature Encoder: Phase A vs B (x4)", fwd ? "Forward (+ticks)" : "Reverse (-ticks)", col, "rgba(255,255,255,0.06)", col);

      o += card(26, 54, 424, 174, "#11131a", "#262c3a", 12);
      o += label(44, 78, "CHANNEL A", "#34d399", 10.8, 700, "start", true);
      o += label(44, 134, "CHANNEL B (shifted 90 deg)", "#60a5fa", 10.8, 700, "start", true);

      // Draw square waves
      var waveA = fwd
        ? "M60,112 L100,112 L100,88 L180,88 L180,112 L260,112 L260,88 L340,88 L340,112 L420,112"
        : "M60,112 L140,112 L140,88 L220,88 L220,112 L300,112 L300,88 L380,88 L380,112 L420,112";
      var waveB = fwd
        ? "M60,168 L140,168 L140,144 L220,144 L220,168 L300,168 L300,144 L380,144 L380,168 L420,168"
        : "M60,168 L100,168 L100,144 L180,144 L180,168 L260,168 L260,144 L340,144 L340,168 L420,168";
      o += '<path d="' + waveA + '" fill="none" stroke="#34d399" stroke-width="2.6"/>';
      o += '<path d="' + waveB + '" fill="none" stroke="#60a5fa" stroke-width="2.6"/>';

      // Edge markers
      var edges = [100, 140, 180, 220, 260, 300, 340, 380];
      var states = fwd ? ["10", "11", "01", "00", "10", "11", "01", "00"] : ["01", "11", "10", "00", "01", "11", "10", "00"];
      for (var i = 0; i < edges.length; i++) {
        o += '<line x1="' + edges[i] + '" y1="84" x2="' + edges[i] + '" y2="174" stroke="#334155" stroke-width="1" stroke-dasharray="3,3"/>';
        o += label(edges[i], 190, states[i], "#fbbf24", 10.6, 700, "middle", true);
      }
      o += label(238, 212, "4 counted edges per pulse cycle = x4 decoding", "#a1a1aa", 10.5, 600, "middle");

      // Right card: Resolution math
      o += card(468, 54, 226, 174, "#11131a", "#262c3a", 12);
      o += label(486, 78, "TURNSTILE MATH", "#a1a1aa", 10.6, 700);
      o += pill(486, 94, 190, 28, "11 PPR x 4 edges = 44", "#60a5fa", "#131e2c", "#93c5fd", 10.6);
      o += arrow(581, 124, 581, 138, "#fbbf24", 2);
      o += pill(486, 140, 190, 28, "x 30:1 gear = 1,320 / rev", "#34d399", "#12241d", "#6ee7b7", 10.6);
      o += label(581, 190, "204.2 mm / 1320", "#a1a1aa", 10.6, 600, "middle", true);
      o += label(581, 208, "= 0.155 mm per tick", "#e4e4e7", 11.2, 700, "middle", true);

      o += footer("Use ESP32 hardware PCNT or fast interrupts so zero ticks drop at full motor RPM.");
      return o + "</svg>";
    }
  });

  // 5.4 Closed-loop PID wheel speed control (lab r08_pid_controller)
  reg("rob_ch05_l04", {
    title: "Highway Cruise Control Climbing a Flyover",
    subtitle: "Comparing sluggish P-only droop, ringing overshoot, and damped PID with anti-windup",
    analogyTitle: "Highway Cruise Control Climbing a Flyover",
    ahaLine: "P reacts right now, I clears lingering hill droop, D eases off before overshooting, and anti-windup stops runaway surges after a stall.",
    initialData: { tuning: "tuned" },
    controls: [
      {
        id: "ch05_l04_tuning",
        kind: "toggle",
        bind: "/tuning",
        label: "Controller Tuning",
        options: [
          { value: "p_only", label: "P Only (Droop)" },
          { value: "windup", label: "No Anti-Windup" },
          { value: "tuned", label: "Tuned PID + Guard" }
        ]
      }
    ],
    steps: [
      { title: "1. P pushes on gap", text: "Proportional alone cannot hold exact speed against steady friction, leaving droop." },
      { title: "2. I removes droop", text: "Integral remembers leftover error so wheel speed settles right on the target line." },
      { title: "3. Guard against windup", text: "Clamp output and freeze I during stalls; run D on measurement to stop target spikes." }
    ],
    metrics: function (data) {
      var t = (data && data.tuning) || "tuned";
      if (t === "p_only") {
        return [
          { label: "Overshoot", value: "2%", tone: "green" },
          { label: "Steady Error", value: "-14% droop", tone: "amber" },
          { label: "Anti-Windup", value: "N/A (Ki=0)", tone: "base" },
          { label: "Settling", value: "Never hits 100%", tone: "amber" }
        ];
      }
      if (t === "windup") {
        return [
          { label: "Overshoot", value: "+38% SURGE!", tone: "red" },
          { label: "Steady Error", value: "Slowly decays", tone: "amber" },
          { label: "Anti-Windup", value: "OFF (Runaway!)", tone: "red" },
          { label: "Risk", value: "Wall slam!", tone: "red" }
        ];
      }
      return [
        { label: "Overshoot", value: "6.5% (Pass)", tone: "green" },
        { label: "Steady Error", value: "< 1.5%", tone: "green" },
        { label: "Anti-Windup", value: "Conditional ON", tone: "blue" },
        { label: "D-Term", value: "On measurement", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var t = (data && data.tuning) || "tuned";
      var col = t === "windup" ? "#f87171" : (t === "p_only" ? "#fbbf24" : "#34d399");
      var badge = t === "windup" ? "Windup Overshoot (+38%)" : (t === "p_only" ? "P-Only Steady Droop" : "Tuned PID + Anti-Windup");

      var o = svgOpen("PID wheel speed step response cruise control analogy");
      o += header("Step Response: Target 1.0 rad/s", badge, col, "rgba(255,255,255,0.06)", col);

      o += card(26, 52, 668, 178, "#11131a", "#262c3a", 12);
      // Axes
      o += '<line x1="76" y1="202" x2="660" y2="202" stroke="#475569" stroke-width="1.5"/>';
      o += '<line x1="76" y1="74" x2="76" y2="202" stroke="#475569" stroke-width="1.5"/>';
      o += label(48, 204, "0.0", "#94a3b8", 10.5, 600, "middle", true);
      o += label(48, 120, "1.0", "#60a5fa", 10.5, 700, "middle", true);
      o += label(48, 86, "1.4", "#94a3b8", 10.5, 600, "middle", true);
      o += label(368, 222, "Time (seconds, dt = 20 ms loop)", "#a1a1aa", 10.6, 600, "middle");

      // Target dashed line at y=116
      o += '<line x1="76" y1="116" x2="660" y2="116" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="6,4"/>';
      o += label(654, 108, "Target 1.0 rad/s", "#60a5fa", 10.6, 600, "end");

      var curve;
      if (t === "p_only") {
        curve = "M76,202 C110,164 150,136 220,130 C320,129 490,129 656,129";
        o += arrow(520, 117, 520, 128, "#fbbf24", 2);
        o += label(530, 148, "14% droop gap", "#fbbf24", 10.8, 700);
      } else if (t === "windup") {
        curve = "M76,202 C125,202 150,82 225,79 C280,77 320,136 390,129 C450,124 490,108 560,115 L656,116";
        o += pill(182, 62, 138, 22, "+38% Surge!", "#f87171", "#3a161c", "#fca5a5", 10.5);
      } else {
        curve = "M76,202 C112,138 148,108 192,109 C232,110 264,117 320,116 L656,116";
        o += pill(166, 82, 152, 22, "6.5% peak, fast settle", "#34d399", "#12241d", "#6ee7b7", 10.5);
      }
      o += '<path d="' + curve + '" fill="none" stroke="' + col + '" stroke-width="3.2"/>';

      o += footer("Lab r08_pid_controller verifies step overshoot, output clamp, anti-windup, and derivative-on-measurement.");
      return o + "</svg>";
    }
  });

  // 5.5 Diff-drive kinematics & odometry drift (lab r09_diff_drive_odometry)
  reg("rob_ch05_l05", {
    title: "Manual Wheelchair Turns on a Tiled Floor",
    subtitle: "Wheel speed differences steer pose (x, y, theta); tiny track error curves squares",
    analogyTitle: "Manual Wheelchair Turns on a Tiled Floor",
    ahaLine: "Equal wheel speeds go straight, opposite speeds spin in place, and even a 3 mm track-width error bends a 4-corner square into drift.",
    initialData: { motion: "arc" },
    controls: [
      {
        id: "ch05_l05_motion",
        kind: "toggle",
        bind: "/motion",
        label: "Wheel Command",
        options: [
          { value: "straight", label: "Equal (Straight)" },
          { value: "arc", label: "vr > vl (Left Arc)" },
          { value: "spin", label: "Opposite (Spin)" }
        ]
      }
    ],
    steps: [
      { title: "1. Inverse kinematics", text: "vl = v - w*L/2 and vr = v + w*L/2 turn body commands into wheel targets." },
      { title: "2. Midpoint integration", text: "Evaluate cos/sin at theta + dtheta/2 so curves stay accurate instead of drifting." },
      { title: "3. Wrap heading angle", text: "Normalize theta into [-pi, +pi] so crossing 180 deg never causes a 358 deg spin." }
    ],
    metrics: function (data) {
      var m = (data && data.motion) || "arc";
      if (m === "straight") {
        return [
          { label: "Command (v, w)", value: "0.40 m/s, 0 rad/s", tone: "green" },
          { label: "vl / vr", value: "0.40 / 0.40 m/s", tone: "green" },
          { label: "Path", value: "Straight line", tone: "blue" },
          { label: "Drift Risk", value: "Wheel diam diff", tone: "amber" }
        ];
      }
      if (m === "spin") {
        return [
          { label: "Command (v, w)", value: "0.0 m/s, 2.0 rad/s", tone: "blue" },
          { label: "vl / vr", value: "-0.20 / +0.20 m/s", tone: "blue" },
          { label: "Path", value: "Zero-radius spin", tone: "green" },
          { label: "Drift Risk", value: "Track width L", tone: "amber" }
        ];
      }
      return [
        { label: "Command (v, w)", value: "0.40 m/s, 0.5 rad/s", tone: "green" },
        { label: "vl / vr (L=0.20)", value: "0.35 / 0.45 m/s", tone: "blue" },
        { label: "Turn Radius", value: "R = 0.80 m", tone: "amber" },
        { label: "Math", value: "Midpoint SE(2)", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var m = (data && data.motion) || "arc";
      var o = svgOpen("Differential drive kinematics wheelchair top view");
      o += header("Diff-Drive: Top-View Chassis (L = 0.20 m)", m === "straight" ? "Straight" : (m === "spin" ? "In-Place Spin" : "Left Turn Arc"), "#60a5fa", "rgba(96,165,250,0.14)", "#60a5fa");

      o += card(26, 54, 340, 174, "#11131a", "#262c3a", 12);
      o += label(44, 76, "TOP-VIEW WHEELCHAIR MODEL", "#a1a1aa", 10.6, 700);
      // Chassis box centered at (196, 146)
      o += '<rect x="150" y="114" width="92" height="64" rx="10" fill="#18202c" stroke="#60a5fa" stroke-width="2"/>';
      o += '<rect x="142" y="102" width="38" height="14" rx="4" fill="#34d399"/>';
      o += '<rect x="142" y="176" width="38" height="14" rx="4" fill="#fbbf24"/>';
      o += '<circle cx="228" cy="146" r="6" fill="#94a3b8"/>';
      o += label(196, 150, "base_link", "#e4e4e7", 10.6, 700, "middle", true);

      if (m === "straight") {
        o += arrow(186, 109, 250, 109, "#34d399", 2.8);
        o += arrow(186, 183, 250, 183, "#fbbf24", 2.8);
        o += label(266, 113, "vl = 0.40", "#34d399", 10.6, 700, "start", true);
        o += label(266, 187, "vr = 0.40", "#fbbf24", 10.6, 700, "start", true);
      } else if (m === "spin") {
        o += arrow(136, 109, 90, 109, "#34d399", 2.8);
        o += arrow(186, 183, 250, 183, "#fbbf24", 2.8);
        o += label(74, 100, "-0.20", "#34d399", 10.6, 700, "middle", true);
        o += label(276, 187, "+0.20", "#fbbf24", 10.6, 700, "start", true);
        o += '<path d="M196,118 A28,28 0 0,0 168,146" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4,3"/>';
      } else {
        o += arrow(186, 109, 232, 109, "#34d399", 2.8);
        o += arrow(186, 183, 274, 183, "#fbbf24", 2.8);
        o += label(242, 113, "vl=0.35", "#34d399", 10.6, 700, "start", true);
        o += label(282, 187, "vr=0.45", "#fbbf24", 10.6, 700, "start", true);
      }
      o += '<line x1="126" y1="116" x2="126" y2="176" stroke="#a1a1aa" stroke-width="1.4" stroke-dasharray="3,2"/>';
      o += label(108, 150, "L", "#e4e4e7", 11.5, 700, "middle");

      // Right card: Path preview
      o += card(386, 54, 308, 174, "#11131a", "#262c3a", 12);
      o += label(404, 76, "RESULTING TRAJECTORY", "#a1a1aa", 10.6, 700);
      if (m === "straight") {
        o += arrow(426, 150, 648, 150, "#34d399", 3.2);
        o += label(540, 134, "Pure forward translation", "#6ee7b7", 11, 700, "middle");
      } else if (m === "spin") {
        o += '<circle cx="540" cy="148" r="38" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-dasharray="6,4"/>';
        o += label(540, 152, "Spin in place", "#93c5fd", 11, 700, "middle");
      } else {
        o += '<path d="M430,192 Q540,192 612,92" fill="none" stroke="#34d399" stroke-width="3.2"/>';
        o += '<path d="M430,192 Q545,192 632,126" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="5,4"/>';
        o += label(546, 102, "Calibrated", "#34d399", 10.6, 700);
        o += label(584, 156, "Drift if L off!", "#f87171", 10.6, 700);
      }
      o += footer("Lab r09_diff_drive_odometry tests forward/inverse kinematics, midpoint updates, and angle wrapping.");
      return o + "</svg>";
    }
  });

  // 5.6 Safety integration
  reg("rob_ch05_l06", {
    title: "Train Driver Dead-Man Handle and Bumper Gate",
    subtitle: "Four safety layers where hardware E-stop and watchdogs always override remote commands",
    analogyTitle: "Train Driver Dead-Man Handle and Bumper Gate",
    ahaLine: "Never let a rover run on its last old Wi-Fi command: drop to zero speed after 350 ms of silence and keep a physical E-stop on power.",
    initialData: { fault: "normal" },
    controls: [
      {
        id: "ch05_l06_fault",
        kind: "toggle",
        bind: "/fault",
        label: "Inject Condition",
        options: [
          { value: "normal", label: "Normal Teleop" },
          { value: "wifi_loss", label: "Wi-Fi Lost (400 ms)" },
          { value: "obstacle", label: "Box at 0.25 m" },
          { value: "estop", label: "HW E-Stop Pressed" }
        ]
      }
    ],
    steps: [
      { title: "1. Layer 1: Hardware E-stop", text: "Physical red button disconnects battery rail unconditionally even if MCU hangs." },
      { title: "2. Layer 2: Command watchdog", text: "No fresh packet for 350 ms zeroes velocity and locks until neutral (0,0) re-arm." },
      { title: "3. Layer 3: Obstacle gate", text: "Front distance below 0.35 m blocks forward motion while still allowing slow reverse." }
    ],
    metrics: function (data) {
      var f = (data && data.fault) || "normal";
      if (f === "wifi_loss") return [
        { label: "Rover State", value: "WATCHDOG_TIMEOUT", tone: "amber" },
        { label: "Motor Cmd", value: "0.0 m/s (Locked)", tone: "red" },
        { label: "Stop Distance", value: "< 0.18 m", tone: "green" },
        { label: "Resume Rule", value: "Send (0,0) + Arm", tone: "blue" }
      ];
      if (f === "obstacle") return [
        { label: "Rover State", value: "OBSTACLE_HOLD", tone: "amber" },
        { label: "Forward v>0", value: "BLOCKED", tone: "red" },
        { label: "Reverse v<0", value: "Allowed (slow)", tone: "green" },
        { label: "Sensor", value: "0.25 m (< 0.35)", tone: "amber" }
      ];
      if (f === "estop") return [
        { label: "Rover State", value: "ESTOP_LATCHED", tone: "red" },
        { label: "Motor Rail", value: "0 V (Open Relay)", tone: "red" },
        { label: "MCU Logs", value: "Alive (USB/5V)", tone: "green" },
        { label: "Override", value: "HW Only!", tone: "red" }
      ];
      return [
        { label: "Rover State", value: "TELEOP_ACTIVE", tone: "green" },
        { label: "Packet Age", value: "42 ms (< 350)", tone: "green" },
        { label: "Front Range", value: "1.60 m (Clear)", tone: "green" },
        { label: "E-Stop Rail", value: "Closed (OK)", tone: "blue" }
      ];
    },
    renderSvg: function (data) {
      var f = (data && data.fault) || "normal";
      var o = svgOpen("Layered rover safety dead-man handle and bumper gate");
      var topCol = f === "estop" ? "#f87171" : (f === "normal" ? "#34d399" : "#fbbf24");
      o += header("4-Layer Rover Safety Hierarchy", f.toUpperCase().replace("_", " "), topCol, "rgba(255,255,255,0.06)", topCol);

      var layers = [
        { y: 58, t: "Layer 4: Teleop App (v <= 0.5 m/s, slew limit)", active: f === "normal", col: "#60a5fa", st: f === "normal" ? "DRIVING" : "OVERRIDDEN" },
        { y: 102, t: "Layer 3: Front Obstacle Gate (0.35 m threshold)", active: f === "obstacle", col: "#fbbf24", st: f === "obstacle" ? "BLOCK FWD" : "CLEAR" },
        { y: 146, t: "Layer 2: Command Watchdog (350 ms dead-man timer)", active: f === "wifi_loss", col: "#fbbf24", st: f === "wifi_loss" ? "TIMEOUT 0" : "ALIVE" },
        { y: 190, t: "Layer 1: Physical Hardware E-Stop on Battery Rail", active: f === "estop", col: "#f87171", st: f === "estop" ? "RAIL CUT!" : "ARMED" }
      ];
      for (var i = 0; i < layers.length; i++) {
        var ly = layers[i];
        var fill = ly.active ? "#1f1c24" : "#11131a";
        var stroke = ly.active ? ly.col : "#2a3140";
        o += card(34, ly.y, 492, 36, fill, stroke, 8);
        o += label(52, ly.y + 22, ly.t, ly.active ? "#e4e4e7" : "#94a3b8", 11, ly.active ? 700 : 600);
        o += pill(540, ly.y + 4, 146, 28, ly.st, stroke, fill, ly.active ? ly.col : "#94a3b8", 10.6);
      }
      o += footer("Lower, simpler safety layers ALWAYS override higher software layers.");
      return o + "</svg>";
    }
  });

  /* ======================================================================
   * CHAPTER 6: Linux and ROS 2 (6.1 - 6.6)
   * ====================================================================== */

  // 6.1 Linux, SSH & systemd
  reg("rob_ch06_l01", {
    title: "Building Watchman Restarting a Lift Panel and Logbook",
    subtitle: "SSH reaches headless SBCs; systemd restarts crashed nodes and records journalctl logs",
    analogyTitle: "Building Watchman Restarting a Lift Panel and Logbook",
    ahaLine: "Never leave field robots running inside an SSH tab; let systemd supervise bringup with exec and ROS_DOMAIN_ID isolation.",
    initialData: { state: "running" },
    controls: [
      {
        id: "ch06_l01_state",
        kind: "toggle",
        bind: "/state",
        label: "Service Event",
        options: [
          { value: "running", label: "Normal Running" },
          { value: "crashed", label: "Crash (kill -9)" },
          { value: "restarted", label: "Auto-Restarted" }
        ]
      }
    ],
    steps: [
      { title: "1. Key-based SSH entry", text: "Connect cleanly to robot1.local with Ed25519 keys; user joins dialout for USB serial." },
      { title: "2. systemd supervises", text: "Unit file runs exec ros2 launch so SIGTERM stops motors cleanly on shutdown." },
      { title: "3. journalctl remembers", text: "Crash times, exit codes, and Python tracebacks stay logged even after Wi-Fi drops." }
    ],
    metrics: function (data) {
      var s = (data && data.state) || "running";
      if (s === "crashed") return [
        { label: "Unit State", value: "activating (auto)", tone: "red" },
        { label: "Exit Signal", value: "SIGKILL (9)", tone: "red" },
        { label: "Restart Delay", value: "RestartSec=3s", tone: "amber" },
        { label: "Log Status", value: "Captured in journal", tone: "blue" }
      ];
      if (s === "restarted") return [
        { label: "Unit State", value: "active (running)", tone: "green" },
        { label: "Downtime", value: "3.1 s recovered", tone: "green" },
        { label: "ROS_DOMAIN_ID", value: "17 (isolated)", tone: "blue" },
        { label: "Serial Group", value: "dialout (non-root)", tone: "green" }
      ];
      return [
        { label: "Unit State", value: "active (running)", tone: "green" },
        { label: "SSH Auth", value: "Ed25519 Key", tone: "green" },
        { label: "ROS_DOMAIN_ID", value: "17 (isolated)", tone: "blue" },
        { label: "Logs", value: "journalctl -f", tone: "base" }
      ];
    },
    renderSvg: function (data) {
      var s = (data && data.state) || "running";
      var col = s === "crashed" ? "#f87171" : "#34d399";
      var o = svgOpen("Headless robot Linux SSH systemd watchman logbook");
      o += header("Headless SBC: systemd Watchman Flow", s.toUpperCase(), col, "rgba(255,255,255,0.06)", col);

      o += card(26, 70, 160, 118, "#11131a", "#60a5fa", 12);
      o += label(106, 98, "Laptop (SSH)", "#60a5fa", 11.5, 700, "middle");
      o += label(106, 122, "Ed25519 key", "#a1a1aa", 10.5, 500, "middle", true);
      o += label(106, 146, "Safe if closed!", "#6ee7b7", 10.6, 600, "middle");
      o += arrow(186, 129, 232, 129, "#60a5fa", 2.2, true);

      o += card(234, 58, 224, 152, "#11131a", col, 12);
      o += label(346, 82, "systemd Watchman", col, 11.8, 700, "middle");
      o += pill(254, 98, 184, 30, "rover-bringup.service", col, "#141c20", "#e4e4e7", 10.6);
      o += label(346, 150, s === "crashed" ? "PID killed! Waiting 3s..." : (s === "restarted" ? "New PID launched cleanly" : "exec ros2 launch (OK)"), col, 10.8, 700, "middle");
      o += label(346, 174, "ROS_DOMAIN_ID=17", "#fbbf24", 10.6, 600, "middle", true);
      o += label(346, 194, "User=robot (dialout)", "#94a3b8", 10.5, 500, "middle", true);

      o += arrow(458, 129, 500, 129, "#fbbf24", 2.2);
      o += card(502, 70, 192, 118, "#11131a", "#fbbf24", 12);
      o += label(598, 96, "journalctl Logbook", "#fbbf24", 11.5, 700, "middle");
      o += label(516, 122, "12:01 Started PID 412", "#a1a1aa", 10.5, 500, "start", true);
      o += label(516, 142, s === "running" ? "12:02 Heartbeat OK" : "12:02 SIGKILL detected", s === "running" ? "#6ee7b7" : "#f87171", 10.5, 600, "start", true);
      o += label(516, 162, s === "restarted" ? "12:02 Restart PID 819" : "12:02 Watching...", "#93c5fd", 10.5, 600, "start", true);

      o += footer("Always wrap startup scripts with exec so systemd delivers SIGTERM directly to ROS 2 nodes.");
      return o + "</svg>";
    }
  });

  // 6.2 ROS 2 packages, nodes, topics
  reg("rob_ch06_l02", {
    title: "Apartment Intercom Channels Instead of One Phonebook",
    subtitle: "Decoupled ROS 2 nodes publish and subscribe over typed DDS topics with no central master",
    analogyTitle: "Apartment Intercom Channels Instead of One Phonebook",
    ahaLine: "Splitting LiDAR, safety, and motors into separate topic-linked nodes stops one slow logger from freezing the wheels.",
    initialData: { view: "dds" },
    controls: [
      {
        id: "ch06_l02_view",
        kind: "toggle",
        bind: "/view",
        label: "Architecture",
        options: [
          { value: "mono", label: "One Giant Script" },
          { value: "dds", label: "ROS 2 DDS Nodes" }
        ]
      }
    ],
    steps: [
      { title: "1. Decoupled nodes", text: "Each node owns one clear job: sensor driver, odometry, safety guard, or logger." },
      { title: "2. Typed topics", text: "Publishers broadcast Twist or Odometry over /cmd_vel and /odom without knowing listeners." },
      { title: "3. Easy inspection", text: "Tap any live topic with ros2 topic hz or ros2 topic echo without pausing the robot." }
    ],
    metrics: function (data) {
      var mono = data && data.view === "mono";
      if (mono) return [
        { label: "Fault Isolation", value: "NONE (1 crash kills all)", tone: "red" },
        { label: "HTTP Stall Impact", value: "Freezes wheels!", tone: "red" },
        { label: "Swap Simulator", value: "Rewrite script", tone: "amber" },
        { label: "Master Node", value: "Tightly coupled", tone: "red" }
      ];
      return [
        { label: "Fault Isolation", value: "Per-process nodes", tone: "green" },
        { label: "Discovery", value: "DDS (No roscore)", tone: "blue" },
        { label: "Build Tool", value: "colcon symlink", tone: "green" },
        { label: "Live Debug", value: "topic hz / echo", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var mono = data && data.view === "mono";
      var o = svgOpen("ROS 2 decentralized DDS node topic graph vs monolith script");
      o += header(mono ? "Monolith Script (Fragile)" : "ROS 2 Nodes Over DDS Intercom", mono ? "Single Point of Failure" : "Decoupled & Swappable", mono ? "#f87171" : "#34d399", "rgba(255,255,255,0.06)", mono ? "#f87171" : "#34d399");

      if (mono) {
        o += card(140, 68, 440, 146, "#241317", "#f87171", 14);
        o += label(360, 102, "giant_robot.py (900 lines)", "#fca5a5", 13, 700, "middle", true);
        o += pill(170, 122, 114, 30, "Serial Encoders", "#64748b", "#181316", "#e4e4e7", 10.5);
        o += pill(302, 122, 114, 30, "HTTP Upload (2.5s!)", "#f87171", "#3a161c", "#fca5a5", 10.5);
        o += pill(434, 122, 114, 30, "Motor PWM", "#fbbf24", "#241c13", "#fde68a", 10.5);
        o += label(360, 184, "One blocked HTTP call freezes the motors!", "#f87171", 11.2, 700, "middle");
      } else {
        o += pill(34, 78, 144, 38, "lidar_node", "#60a5fa", "#131e2c", "#93c5fd", 11);
        o += pill(34, 146, 144, 38, "teleop_node", "#34d399", "#12241d", "#6ee7b7", 11);
        o += card(244, 62, 212, 152, "#131822", "#fbbf24", 12);
        o += label(350, 86, "DDS TOPIC CHANNELS", "#fbbf24", 10.8, 700, "middle");
        o += pill(264, 102, 172, 28, "/scan (LaserScan)", "#60a5fa", "#0f172a", "#93c5fd", 10.5);
        o += pill(264, 140, 172, 28, "/cmd_vel (Twist)", "#34d399", "#0f172a", "#6ee7b7", 10.5);
        o += pill(264, 178, 172, 26, "no central roscore", "#475569", "#0f172a", "#a1a1aa", 10.5);
        o += pill(522, 78, 160, 38, "safety_guard", "#34d399", "#12241d", "#6ee7b7", 11);
        o += pill(522, 146, 160, 38, "ros2 topic hz", "#a78bfa", "#1e162e", "#c4b5fd", 11);
        o += arrow(178, 97, 262, 114, "#60a5fa", 2);
        o += arrow(178, 165, 262, 154, "#34d399", 2);
        o += arrow(438, 154, 520, 97, "#34d399", 2);
        o += arrow(438, 114, 520, 165, "#a78bfa", 2, true);
      }
      o += footer("Remember to run source install/setup.bash after every new shell or colcon build.");
      return o + "</svg>";
    }
  });

  // 6.3 Services, actions & QoS (lab r10_ros2_qos_action_sim)
  reg("rob_ch06_l03", {
    title: "Swiggy Live Order Tracking vs One-Shot Bill Check",
    subtitle: "Action goals report feedback and cancel cleanly; QoS mismatch silently drops topics",
    analogyTitle: "Swiggy Live Order Tracking vs One-Shot Bill Check",
    ahaLine: "Topics broadcast, Services answer fast, Actions track and cancel long tasks, and BEST_EFFORT pub + RELIABLE sub connects zero messages.",
    initialData: { mode: "action" },
    controls: [
      {
        id: "ch06_l03_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Scene View",
        options: [
          { value: "action", label: "Action Cancel Flow" },
          { value: "qos_bug", label: "QoS Mismatch Bug" },
          { value: "qos_ok", label: "QoS Matched" }
        ]
      }
    ],
    steps: [
      { title: "1. Pick right primitive", text: "Stream sensor data on Topics, quick toggles on Services, multi-second moves on Actions." },
      { title: "2. Cancel safely", text: "EXECUTING -> CANCELING -> CANCELED must zero motor commands before returning." },
      { title: "3. Check QoS pairs", text: "Use ros2 topic info -v to spot BEST_EFFORT vs RELIABLE silent disconnects." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "action";
      if (m === "qos_bug") return [
        { label: "Publisher", value: "BEST_EFFORT", tone: "amber" },
        { label: "Subscriber", value: "RELIABLE", tone: "blue" },
        { label: "Messages Seen", value: "0 (SILENT DROP!)", tone: "red" },
        { label: "Debug Tool", value: "topic info -v", tone: "green" }
      ];
      if (m === "qos_ok") return [
        { label: "Publisher", value: "BEST_EFFORT", tone: "blue" },
        { label: "Subscriber", value: "BEST_EFFORT", tone: "green" },
        { label: "Stale Filter", value: "Drop > 150 ms", tone: "green" },
        { label: "Link Status", value: "MATCHED", tone: "green" }
      ];
      return [
        { label: "Goal", value: "Drive 3.0 m", tone: "blue" },
        { label: "Feedback", value: "Every 0.5 s", tone: "green" },
        { label: "Cancel @ 2.0 s", value: "CANCELED (1.0 m)", tone: "amber" },
        { label: "Velocity Cmd", value: "0.0 m/s Safe", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var m = (data && data.mode) || "action";
      var o = svgOpen("ROS 2 Action cancellation and QoS compatibility diagram");
      o += header("ROS 2 Actions & QoS Compatibility", m === "qos_bug" ? "Silent Drop Bug!" : (m === "qos_ok" ? "Matched QoS" : "Action Lifecycle"), m === "qos_bug" ? "#f87171" : "#34d399", "rgba(255,255,255,0.06)", m === "qos_bug" ? "#f87171" : "#34d399");

      if (m === "action") {
        o += pill(32, 108, 120, 42, "ACCEPTED", "#60a5fa", "#131e2c", "#93c5fd", 11);
        o += arrow(152, 129, 198, 129, "#60a5fa", 2.2);
        o += pill(200, 108, 136, 42, "EXECUTING", "#34d399", "#12241d", "#6ee7b7", 11);
        o += arrow(336, 129, 384, 129, "#fbbf24", 2.2);
        o += pill(386, 108, 130, 42, "CANCELING", "#fbbf24", "#241c13", "#fde68a", 11);
        o += arrow(516, 129, 558, 129, "#f87171", 2.2);
        o += pill(560, 108, 128, 42, "CANCELED", "#f87171", "#2a1418", "#fca5a5", 11);
        o += label(268, 86, "Feedback: 0.25 m, 0.50 m, 1.00 m", "#6ee7b7", 10.6, 600, "middle", true);
        o += label(451, 174, "Operator hits Cancel @ 2.0 s", "#fde68a", 10.6, 600, "middle");
        o += label(624, 174, "cmd_vel = 0!", "#fca5a5", 10.6, 700, "middle", true);
      } else {
        var ok = m === "qos_ok";
        o += card(42, 82, 224, 114, "#11131a", "#60a5fa", 12);
        o += label(154, 112, "LiDAR Publisher", "#60a5fa", 12, 700, "middle");
        o += pill(72, 134, 164, 32, "BEST_EFFORT", "#60a5fa", "#131e2c", "#93c5fd", 11);

        o += card(454, 82, 224, 114, "#11131a", ok ? "#34d399" : "#f87171", 12);
        o += label(566, 112, "Obstacle Subscriber", ok ? "#34d399" : "#f87171", 12, 700, "middle");
        o += pill(484, 134, 164, 32, ok ? "BEST_EFFORT" : "RELIABLE", ok ? "#34d399" : "#f87171", ok ? "#12241d" : "#2a1418", ok ? "#6ee7b7" : "#fca5a5", 11);

        if (ok) {
          o += arrow(268, 139, 452, 139, "#34d399", 3.2);
          o += pill(296, 98, 128, 24, "10 Hz Flowing", "#34d399", "#12241d", "#6ee7b7", 10.5);
        } else {
          o += '<line x1="274" y1="139" x2="342" y2="139" stroke="#f87171" stroke-width="3" stroke-dasharray="6,4"/>';
          o += label(360, 144, "X", "#f87171", 22, 700, "middle");
          o += pill(274, 170, 172, 24, "0 messages, no crash!", "#f87171", "#2a1418", "#fca5a5", 10.5);
        }
      }
      o += footer("Lab r10_ros2_qos_action_sim tests action cancellation and BEST_EFFORT vs RELIABLE filtering.");
      return o + "</svg>";
    }
  });

  // 6.4 URDF/Xacro & TF2 (lab r11_tf2_frame_tree)
  reg("rob_ch06_l04", {
    title: "Chained Landmarks From City Map to Roof Antenna",
    subtitle: "REP-105 TF2 frame chain transforms LiDAR hits cleanly into map coordinates",
    analogyTitle: "Chained Landmarks From City Map to Roof Antenna",
    ahaLine: "Chain local jumps (map -> odom -> base_link -> lidar_link) with right-hand rules (+X forward, +Y left, +Z up) and zero loops.",
    initialData: { yaw: "90" },
    controls: [
      {
        id: "ch06_l04_yaw",
        kind: "toggle",
        bind: "/yaw",
        label: "Robot Heading (yaw)",
        options: [
          { value: "0", label: "0 deg (+X East)" },
          { value: "90", label: "90 deg (+Y North)" }
        ]
      }
    ],
    steps: [
      { title: "1. Single parent tree", text: "Every child frame has exactly one parent; two publishers fighting makes RViz jump." },
      { title: "2. URDF static mounts", text: "robot_state_publisher broadcasts fixed base_link -> lidar_link offsets from Xacro." },
      { title: "3. Compose SE(2) hops", text: "Shift by mount offset, rotate by heading, add parent translation to reach map." }
    ],
    metrics: function (data) {
      var y90 = !data || data.yaw !== "0";
      return [
        { label: "map -> odom", value: "(1.0, 0.5, 0)", tone: "base" },
        { label: "odom -> base", value: y90 ? "(2.0, 0, +90 deg)" : "(2.0, 0, 0 deg)", tone: "blue" },
        { label: "Hit in lidar", value: "(1.0, 0.0) m", tone: "amber" },
        { label: "Hit in map", value: y90 ? "(3.00, 1.65) m" : "(4.15, 0.50) m", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var y90 = !data || data.yaw !== "0";
      var o = svgOpen("REP-105 TF2 frame tree chain from map to lidar");
      o += header("TF2 Chain: map -> odom -> base_link -> lidar", y90 ? "Yaw = +90 deg" : "Yaw = 0 deg", "#60a5fa", "rgba(96,165,250,0.14)", "#60a5fa");

      o += pill(28, 72, 122, 36, "map (City)", "#fbbf24", "#241c13", "#fde68a", 11);
      o += arrow(150, 90, 198, 90, "#fbbf24", 2);
      o += pill(200, 72, 130, 36, "odom (Gate)", "#60a5fa", "#131e2c", "#93c5fd", 11);
      o += arrow(330, 90, 380, 90, "#60a5fa", 2);
      o += pill(382, 72, 140, 36, "base_link", "#34d399", "#12241d", "#6ee7b7", 11);
      o += arrow(522, 90, 566, 90, "#34d399", 2);
      o += pill(568, 72, 124, 36, "lidar_link", "#a78bfa", "#1e162e", "#c4b5fd", 11);

      o += card(28, 128, 664, 100, "#11131a", "#262c3a", 12);
      o += label(48, 152, "WORKED SE(2) EXAMPLE (lidar mounted 0.15 m ahead, sees wall 1.0 m ahead)", "#a1a1aa", 10.6, 700);
      o += label(48, 180, "1. In base_link: (1.00 + 0.15, 0.00) = (1.15, 0.00)", "#e4e4e7", 11, 600, "start", true);
      o += label(48, 206, y90 ? "2. Rotate +90 deg -> (0.00, 1.15)  ->  3. Add odom+map = (3.00, 1.65) m" : "2. Rotate 0 deg -> (1.15, 0.00)   ->  3. Add odom+map = (4.15, 0.50) m", "#6ee7b7", 11, 700, "start", true);

      o += footer("Lab r11_tf2_frame_tree implements SE(2) compose, invert, and multi-hop TF2 chain lookup.");
      return o + "</svg>";
    }
  });

  // 6.5 ros2_control & ESP32 bridge
  reg("rob_ch06_l05", {
    title: "Hotel Receptionist Translating Requests to the Kitchen",
    subtitle: "ros2_control keeps controllers identical; CRC-16 framed UART rejects motor EMI glitches",
    analogyTitle: "Hotel Receptionist Translating Requests to the Kitchen",
    ahaLine: "A framed read() -> update() -> write() bridge with CRC-16 lets you swap Gazebo for an ESP32 without rewriting navigation.",
    initialData: { packet: "valid" },
    controls: [
      {
        id: "ch06_l05_packet",
        kind: "toggle",
        bind: "/packet",
        label: "UART Frame Test",
        options: [
          { value: "valid", label: "Valid CRC-16 Frame" },
          { value: "corrupt", label: "EMI Bit-Flip Noise" }
        ]
      }
    ],
    steps: [
      { title: "1. read() encoder state", text: "Pull fresh tick counts and velocities via short-timeout UART ring buffer." },
      { title: "2. update() controller", text: "diff_drive_controller computes new wheel velocity targets identically in sim or real." },
      { title: "3. write() CRC-16 frame", text: "0xAA55 header + sequence + payload + CRC rejects garbled EMI bytes safely." }
    ],
    metrics: function (data) {
      var bad = data && data.packet === "corrupt";
      return [
        { label: "Cycle Rate", value: "50 Hz (20 ms)", tone: "blue" },
        { label: "Baud Budget", value: "15.6% @ 115200", tone: "green" },
        { label: "CRC-16 Check", value: bad ? "FAIL (Dropped!)" : "PASS (Applied)", tone: bad ? "red" : "green" },
        { label: "Motor Action", value: bad ? "Keep safe / WDT" : "Track Target", tone: bad ? "amber" : "green" }
      ];
    },
    renderSvg: function (data) {
      var bad = data && data.packet === "corrupt";
      var o = svgOpen("ros2_control to ESP32 CRC-16 UART hardware bridge");
      o += header("ros2_control <-> ESP32 Serial Bridge", bad ? "Bad CRC Rejected!" : "50 Hz Clean Link", bad ? "#f87171" : "#34d399", "rgba(255,255,255,0.06)", bad ? "#f87171" : "#34d399");

      o += card(26, 62, 206, 126, "#11131a", "#60a5fa", 12);
      o += label(129, 88, "Linux Controller", "#60a5fa", 12, 700, "middle");
      o += pill(44, 104, 170, 28, "diff_drive_controller", "#60a5fa", "#131e2c", "#93c5fd", 10.5);
      o += label(129, 156, "read() -> update()", "#e4e4e7", 10.6, 600, "middle", true);
      o += label(129, 174, "-> write() @ 50 Hz", "#94a3b8", 10.5, 500, "middle", true);

      o += card(488, 62, 206, 126, "#11131a", bad ? "#f87171" : "#34d399", 12);
      o += label(591, 88, "ESP32 Firmware", bad ? "#f87171" : "#34d399", 12, 700, "middle");
      o += pill(506, 104, 170, 28, bad ? "CRC FAIL -> DROP" : "CRC OK -> PID", bad ? "#f87171" : "#34d399", bad ? "#2a1418" : "#12241d", bad ? "#fca5a5" : "#6ee7b7", 10.5);
      o += label(591, 156, bad ? "bad_crc_count++" : "Wheels track cmd", bad ? "#fca5a5" : "#6ee7b7", 10.6, 600, "middle", true);
      o += label(591, 174, "350 ms WDT armed", "#fbbf24", 10.5, 500, "middle", true);

      o += arrow(234, 114, 486, 114, bad ? "#f87171" : "#34d399", 2.4, bad);
      o += arrow(486, 150, 234, 150, "#60a5fa", 2.2);

      // Frame byte layout bar
      var fCol = bad ? "#f87171" : "#fbbf24";
      o += pill(252, 80, 56, 26, "AA 55", "#60a5fa", "#131e2c", "#93c5fd", 10.5);
      o += pill(312, 80, 44, 26, "SEQ", "#a78bfa", "#1e162e", "#c4b5fd", 10.5);
      o += pill(360, 80, 58, 26, bad ? "L=9F!" : "L, R", bad ? "#f87171" : "#34d399", bad ? "#2a1418" : "#12241d", bad ? "#fca5a5" : "#6ee7b7", 10.5);
      o += pill(422, 80, 50, 26, "CRC16", fCol, "#241c13", fCol, 10.5);
      o += label(360, 214, "Unplugging USB triggers ESP32 watchdog stop inside 400 ms", "#a1a1aa", 10.6, 600, "middle");
      o += footer("Framed binary UART avoids fragile ASCII parsing bugs next to noisy motor cables.");
      return o + "</svg>";
    }
  });

  // 6.6 Launch files, params, rosbag & diagnostics
  reg("rob_ch06_l06", {
    title: "Aircraft Black-Box Flight Recorder & Checklist",
    subtitle: "Launch files load YAML safely; MCAP rosbags replay failures offline with /clock",
    analogyTitle: "Aircraft Black-Box Flight Recorder and Pre-Flight Checklist",
    ahaLine: "Record /scan, /odom, /imu, /tf, and /diagnostics once during a glitch, then replay it safely on your laptop with use_sim_time:=true.",
    initialData: { mode: "replay" },
    controls: [
      {
        id: "ch06_l06_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Workflow Mode",
        options: [
          { value: "record", label: "Live Field Record" },
          { value: "replay", label: "Offline Laptop Replay" }
        ]
      }
    ],
    steps: [
      { title: "1. One-command launch", text: "YAML files keep wheel radius and speed caps out of code with startup range checks." },
      { title: "2. Lean MCAP recording", text: "Skip raw HD video (~80 MB/s) so a 10 min debug bag stays around 60 MB." },
      { title: "3. Replay safely", text: "Remap /cmd_vel and use --clock with use_sim_time:=true to reproduce bugs deterministically." }
    ],
    metrics: function (data) {
      var rec = data && data.mode === "record";
      return [
        { label: "use_sim_time", value: rec ? "false (Real clock)" : "true (--clock)", tone: rec ? "amber" : "blue" },
        { label: "10 min Bag Size", value: "~60 MB (no raw cam)", tone: "green" },
        { label: "Diagnostics", value: "OK/WARN/ERR/STALE", tone: "blue" },
        { label: "/cmd_vel Safety", value: rec ? "Hardware armed" : "Remapped offline", tone: rec ? "amber" : "green" }
      ];
    },
    renderSvg: function (data) {
      var rec = data && data.mode === "record";
      var col = rec ? "#fbbf24" : "#60a5fa";
      var o = svgOpen("ROS 2 launch file MCAP rosbag black box record vs replay");
      o += header("Black-Box Workflow: Record vs Replay", rec ? "Live Field Record" : "Offline Replay (--clock)", col, "rgba(255,255,255,0.06)", col);

      o += pill(28, 76, 154, 38, "bringup.launch.py", "#34d399", "#12241d", "#6ee7b7", 11);
      o += pill(28, 128, 154, 38, "params.yaml", "#60a5fa", "#131e2c", "#93c5fd", 11);
      o += pill(28, 180, 154, 34, "/diagnostics", "#a78bfa", "#1e162e", "#c4b5fd", 10.6);

      o += arrow(184, 146, 250, 146, col, 2.6);
      o += card(252, 76, 212, 138, "#161922", col, 14);
      o += label(358, 108, "corridor_01.mcap", col, 12.2, 700, "middle", true);
      o += label(358, 132, "/scan  /odom  /imu", "#e4e4e7", 10.6, 600, "middle", true);
      o += label(358, 152, "/tf  /tf_static", "#e4e4e7", 10.6, 600, "middle", true);
      o += label(358, 174, "/diagnostics", "#c4b5fd", 10.6, 600, "middle", true);
      o += label(358, 198, rec ? "Writing ~60 MB / 10m" : "Playing @ 0.5x rate", col, 10.5, 700, "middle");

      o += arrow(466, 146, 524, 146, col, 2.6);
      o += card(526, 86, 166, 118, "#11131a", "#34d399", 12);
      o += label(609, 114, rec ? "Live Rover SBC" : "Laptop Analysis", "#34d399", 11.4, 700, "middle");
      o += label(609, 142, rec ? "use_sim_time=false" : "use_sim_time=true", "#e4e4e7", 10.5, 600, "middle", true);
      o += label(609, 166, rec ? "Field logs saved" : "Fix SLAM/EKF safely", "#6ee7b7", 10.5, 600, "middle");

      o += footer("Never replay old /cmd_vel bags onto a powered physical robot.");
      return o + "</svg>";
    }
  });

  /* ======================================================================
   * CHAPTER 7: Simulation and Automated Testing (7.1 - 7.5)
   * ====================================================================== */

  // 7.1 Gazebo & physics URDF spawning
  reg("rob_ch07_l01", {
    title: "Cricket Net Practice Before a Stadium Match",
    subtitle: "Realistic inertia, simple collision shapes, and low caster friction keep Gazebo honest",
    analogyTitle: "Cricket Net Practice Before Playing a Stadium Match",
    ahaLine: "Practice safely in Gazebo with real wheel inertia and simple cylinder colliders before spending batteries or breaking frames.",
    initialData: { collider: "primitive" },
    controls: [
      {
        id: "ch07_l01_col",
        kind: "toggle",
        bind: "/collider",
        label: "Physics Setup",
        options: [
          { value: "heavy_mesh", label: "Raw CAD + Bad Inertia" },
          { value: "primitive", label: "Primitives + Real Mass" }
        ]
      }
    ],
    steps: [
      { title: "1. Honest <inertial>", text: "Compute cylinder/box inertia tensors; near-zero 1e-9 blows up physics contacts." },
      { title: "2. Lean <collision>", text: "Use simple boxes and cylinders for physics while keeping detailed STL strictly visual." },
      { title: "3. Friction & bridge", text: "Rubber tyres mu=0.9, caster mu=0.01; bridge only needed topics via ros_gz_bridge." }
    ],
    metrics: function (data) {
      var bad = data && data.collider === "heavy_mesh";
      return [
        { label: "Real-Time Factor", value: bad ? "0.28 (Slow!)" : "0.98 (Smooth)", tone: bad ? "red" : "green" },
        { label: "Contact Stability", value: bad ? "Jitter / Explode" : "Rock steady", tone: bad ? "red" : "green" },
        { label: "Caster mu", value: bad ? "0.90 (Drags!)" : "0.01 (Glides)", tone: bad ? "amber" : "green" },
        { label: "ROS Bridge", value: "ros_gz_bridge", tone: "blue" }
      ];
    },
    renderSvg: function (data) {
      var bad = data && data.collider === "heavy_mesh";
      var col = bad ? "#f87171" : "#34d399";
      var o = svgOpen("Gazebo physics collider and inertia stability comparison");
      o += header("Gazebo World & Rover Spawning", bad ? "Slow / Unstable" : "RTF 0.98 Stable", col, "rgba(255,255,255,0.06)", col);

      o += card(26, 62, 316, 158, "#11131a", col, 12);
      o += label(44, 86, bad ? "RAW CAD COLLIDER (12k tris)" : "PRIMITIVE COLLIDERS (Box+Cyl)", col, 10.6, 700);
      o += '<line x1="48" y1="184" x2="320" y2="184" stroke="#475569" stroke-width="2"/>';
      if (bad) {
        o += '<polygon points="122,126 168,112 222,130 238,162 114,158" fill="#3a161c" stroke="#f87171" stroke-width="2" transform="rotate(-14 180 144)"/>';
        o += label(184, 206, "Solver bounce & RTF drops to 0.28!", "#fca5a5", 10.6, 600, "middle");
      } else {
        o += '<rect x="118" y="132" width="132" height="36" rx="6" fill="#12241d" stroke="#34d399" stroke-width="2"/>';
        o += '<circle cx="146" cy="172" r="12" fill="#0f172a" stroke="#60a5fa" stroke-width="2"/>';
        o += '<circle cx="222" cy="172" r="12" fill="#0f172a" stroke="#60a5fa" stroke-width="2"/>';
        o += label(184, 206, "Smooth roll, caster mu=0.01", "#6ee7b7", 10.6, 600, "middle");
      }

      o += card(362, 62, 332, 158, "#11131a", "#262c3a", 12);
      o += label(380, 86, "TOPIC BRIDGE (ros_gz_bridge)", "#a1a1aa", 10.6, 700);
      o += pill(382, 106, 126, 30, "Gazebo World", "#60a5fa", "#131e2c", "#93c5fd", 10.6);
      o += arrow(510, 121, 550, 121, "#34d399", 2);
      o += pill(552, 106, 124, 30, "ROS 2 Nav2", "#34d399", "#12241d", "#6ee7b7", 10.6);
      o += label(528, 162, "/clock  /scan  /odom  /cmd_vel", "#e4e4e7", 10.6, 600, "middle", true);
      o += label(528, 188, "Separate ROS_DOMAIN_ID always!", "#fbbf24", 10.6, 600, "middle");

      o += footer("Compute real cylinder/box inertia formulas so simulated physics behave plausibly.");
      return o + "</svg>";
    }
  });

  // 7.2 Sensor noise, friction & latency scenarios
  reg("rob_ch07_l02", {
    title: "Testing a Scooter on Dry Concrete, Wet Tiles and Rain",
    subtitle: "Domain randomization exposes brittle gains before real floors punish them",
    analogyTitle: "Testing a Scooter on Dry Concrete, Wet Tiles and Rain",
    ahaLine: "A perfect zero-noise simulator hides weaving from Wi-Fi delay and slip on dusty marble; always sweep seeded stress profiles.",
    initialData: { scenario: "noisy" },
    controls: [
      {
        id: "ch07_l02_scn",
        kind: "toggle",
        bind: "/scenario",
        label: "Test Profile",
        options: [
          { value: "ideal", label: "Nominal Ideal" },
          { value: "noisy", label: "Noisy Wet Tile" },
          { value: "laggy", label: "180 ms Laggy Wi-Fi" }
        ]
      }
    ],
    steps: [
      { title: "1. Add sensor flaws", text: "Gaussian LiDAR noise, gyro bias drift, and 5% glass dropouts expose fragile filters." },
      { title: "2. Vary mass & friction", text: "Sweep mu=0.35..1.1 and load 1.8..3.2 kg so gains stay stable across real jobs." },
      { title: "3. Delay commands", text: "Injecting 40..200 ms latency reveals the exact speed limit where weaving starts." }
    ],
    metrics: function (data) {
      var s = (data && data.scenario) || "noisy";
      if (s === "ideal") return [
        { label: "Min Clearance", value: "0.34 m (Pass)", tone: "green" },
        { label: "Latency", value: "0 ms", tone: "blue" },
        { label: "Friction mu", value: "0.90 (Dry)", tone: "green" },
        { label: "Warning", value: "Too optimistic!", tone: "amber" }
      ];
      if (s === "laggy") return [
        { label: "Min Clearance", value: "0.03 m (NEAR HIT!)", tone: "red" },
        { label: "Latency", value: "180 ms", tone: "red" },
        { label: "Friction mu", value: "0.60", tone: "amber" },
        { label: "Finding", value: "Cap speed >120ms", tone: "blue" }
      ];
      return [
        { label: "Min Clearance", value: "0.18 m (Pass)", tone: "green" },
        { label: "LiDAR Noise", value: "std = 0.02 m", tone: "amber" },
        { label: "Friction mu", value: "0.45 (Tile)", tone: "amber" },
        { label: "Seed", value: "seed=42 (Repeatable)", tone: "blue" }
      ];
    },
    renderSvg: function (data) {
      var s = (data && data.scenario) || "noisy";
      var col = s === "laggy" ? "#f87171" : (s === "ideal" ? "#34d399" : "#fbbf24");
      var o = svgOpen("Corridor path under ideal, noisy tile, and laggy Wi-Fi scenarios");
      o += header("Doorway Corridor Stress Sweep", s.toUpperCase(), col, "rgba(255,255,255,0.06)", col);

      o += card(26, 56, 668, 168, "#11131a", "#262c3a", 12);
      // Corridor walls
      o += '<rect x="52" y="76" width="616" height="16" rx="4" fill="#273041"/>';
      o += '<rect x="52" y="190" width="616" height="16" rx="4" fill="#273041"/>';
      o += label(360, 72, "Hallway wall (0.90 m width)", "#94a3b8", 10.5, 600, "middle");

      var pathD = s === "ideal"
        ? "M76,141 L640,141"
        : (s === "noisy"
          ? "M76,141 C180,126 260,156 360,136 C460,118 540,152 640,140"
          : "M76,141 C150,94 230,188 310,96 C390,192 480,96 560,186 L640,138");
      o += '<path d="' + pathD + '" fill="none" stroke="' + col + '" stroke-width="3.2"/>';
      if (s === "laggy") {
        o += pill(252, 164, 152, 22, "0.03 m close scrape!", "#f87171", "#3a161c", "#fca5a5", 10.5);
      } else if (s === "noisy") {
        o += pill(296, 102, 146, 22, "0.18 m safe weave", "#fbbf24", "#241c13", "#fde68a", 10.5);
      } else {
        o += pill(296, 108, 146, 22, "0.34 m dead straight", "#34d399", "#12241d", "#6ee7b7", 10.5);
      }
      o += footer("Always pin random seeds (e.g., 42, 43, 44) so failed sweeps reproduce identically.");
      return o + "</svg>";
    }
  });

  // 7.3 SIL automated fault harness (lab r12_sil_fault_harness)
  reg("rob_ch07_l03", {
    title: "Fire Drill Alarm While the Real Building Stays Safe",
    subtitle: "Headless SIL loops run 200 dropout and latency drills in seconds with regression checks",
    analogyTitle: "Fire Drill Alarm While the Real Building Stays Safe",
    ahaLine: "SIL injects sensor dropouts, NaNs, and ring-buffer delay into your real control code without touching hardware or slow 3D rendering.",
    initialData: { fault: "dropout" },
    controls: [
      {
        id: "ch07_l03_fault",
        kind: "toggle",
        bind: "/fault",
        label: "Fault Drill",
        options: [
          { value: "nominal", label: "Nominal Run" },
          { value: "dropout", label: "Sensor Dropout" },
          { value: "regress", label: "Caught Regression" }
        ]
      }
    ],
    steps: [
      { title: "1. Fast math plant", text: "Simulate robot dynamics in milliseconds with fixed dt so CI finishes under 5 s." },
      { title: "2. Inject real faults", text: "Drop frames past timeout, inject NaN values, and shift signals through a k-tick ring buffer." },
      { title: "3. Compare baseline", text: "Scorecard JSON fails CI whenever overshoot or stopping time drifts outside tolerance." }
    ],
    metrics: function (data) {
      var f = (data && data.fault) || "dropout";
      if (f === "nominal") return [
        { label: "Dropout", value: "0 ticks", tone: "green" },
        { label: "Stop Time", value: "0.28 s (<=0.35)", tone: "green" },
        { label: "Runtime", value: "0.4 s (200 trials)", tone: "blue" },
        { label: "CI Verdict", value: "PASS", tone: "green" }
      ];
      if (f === "regress") return [
        { label: "Candidate", value: "stop = 0.55 s", tone: "red" },
        { label: "Baseline Limit", value: "<= 0.35 s", tone: "amber" },
        { label: "Delta", value: "+0.20 s WORSE", tone: "red" },
        { label: "CI Verdict", value: "FAIL (Blocked PR)", tone: "red" }
      ];
      return [
        { label: "Injected Fault", value: "10 ticks missing", tone: "amber" },
        { label: "Safe Stop", value: "Tick 6 (0.30 s)", tone: "green" },
        { label: "Motor Cmd", value: "0.0 m/s", tone: "green" },
        { label: "CI Verdict", value: "PASS (Fail-Closed)", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var f = (data && data.fault) || "dropout";
      var col = f === "regress" ? "#f87171" : (f === "dropout" ? "#fbbf24" : "#34d399");
      var o = svgOpen("Software in the loop SIL fault harness loop with ring buffer");
      o += header("Headless SIL Fault Harness", f === "regress" ? "CI Caught Regression!" : (f === "dropout" ? "Safe-Stop Verified" : "Nominal Pass"), col, "rgba(255,255,255,0.06)", col);

      o += pill(30, 96, 128, 42, "Plant (dt=0.05)", "#60a5fa", "#131e2c", "#93c5fd", 10.6);
      o += arrow(158, 117, 198, 117, "#60a5fa", 2.2);
      o += pill(200, 96, 146, 42, f === "dropout" ? "Dropout: DROP!" : "Latency Ring Buf", f === "dropout" ? "#fbbf24" : "#a78bfa", "#1e162e", "#e4e4e7", 10.6);
      o += arrow(346, 117, 386, 117, col, 2.2);
      o += pill(388, 96, 140, 42, "Safety + Control", col, "#141c20", col, 10.6);
      o += arrow(528, 117, 566, 117, col, 2.2);
      o += pill(568, 96, 124, 42, f === "regress" ? "FAIL CI" : "PASS CI", f === "regress" ? "#f87171" : "#34d399", f === "regress" ? "#2a1418" : "#12241d", f === "regress" ? "#fca5a5" : "#6ee7b7", 11);

      o += '<path d="M458,138 L458,186 L94,186 L94,140" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5,4"/>';
      o += label(276, 206, "Closed feedback loop (200 scenarios in < 3 seconds)", "#a1a1aa", 10.6, 600, "middle");
      o += footer("Lab r12_sil_fault_harness tests dropout handling, latency ring buffer, and regression comparator.");
      return o + "</svg>";
    }
  });

  // 7.4 HIL fixtures & sim-to-real gap
  reg("rob_ch07_l04", {
    title: "Engine Test Stand Bolted to a Workshop Bench",
    subtitle: "Elevated HIL catches real deadzone, EMI, and brownouts; log deltas to close sim gap",
    analogyTitle: "Engine Test Stand Bolted to a Workshop Bench",
    ahaLine: "Bolting real ESP32 hardware on a free-spin stand catches UART noise and 16% motor deadzone before a rover ever touches the floor.",
    initialData: { view: "gap" },
    controls: [
      {
        id: "ch07_l04_view",
        kind: "toggle",
        bind: "/view",
        label: "Compare Mode",
        options: [
          { value: "sim", label: "Ideal SIL Prediction" },
          { value: "gap", label: "SIL vs Real HIL Gap" }
        ]
      }
    ],
    steps: [
      { title: "1. Safe bench fixture", text: "Elevate wheels firmly on a stand behind a current-limited supply and physical E-stop." },
      { title: "2. Automated pytest", text: "Stream real serial ramps, bad CRC frames, and watchdog silence with zero manual clicks." },
      { title: "3. Close sim-to-real gap", text: "Feed measured 16% deadzone and 42 ms lag right back into your simulator YAML." }
    ],
    metrics: function (data) {
      var simOnly = data && data.view === "sim";
      if (simOnly) return [
        { label: "Rise Time", value: "0.24 s (Ideal)", tone: "blue" },
        { label: "PWM Deadzone", value: "0% (Assumed)", tone: "amber" },
        { label: "Serial Latency", value: "0 ms (Assumed)", tone: "amber" },
        { label: "Overshoot", value: "5.0%", tone: "green" }
      ];
      return [
        { label: "Real Rise Time", value: "0.34 s (+0.10 s)", tone: "amber" },
        { label: "Real Deadzone", value: "16% PWM!", tone: "red" },
        { label: "Real Latency", value: "42 ms", tone: "amber" },
        { label: "Action", value: "Add feedforward", tone: "green" }
      ];
    },
    renderSvg: function (data) {
      var simOnly = data && data.view === "sim";
      var o = svgOpen("Hardware in the loop HIL bench stand and sim to real gap bars");
      o += header("HIL Bench & Sim-to-Real Gap", simOnly ? "Ideal Sim Only" : "Measured Reality", simOnly ? "#60a5fa" : "#fbbf24", "rgba(255,255,255,0.06)", simOnly ? "#60a5fa" : "#fbbf24");

      o += card(26, 56, 668, 168, "#11131a", "#262c3a", 12);
      var rows = [
        { y: 84, k: "Rise Time (s)", sv: 140, st: "0.24 s", rv: 198, rt: "0.34 s" },
        { y: 124, k: "PWM Deadzone (%)", sv: 6, st: "0%", rv: 112, rt: "16%!" },
        { y: 164, k: "Serial Latency (ms)", sv: 6, st: "0 ms", rv: 148, rt: "42 ms" }
      ];
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        o += label(48, r.y + 14, r.k, "#e4e4e7", 10.8, 600);
        o += '<rect x="210" y="' + r.y + '" width="' + r.sv + '" height="11" rx="3" fill="#60a5fa"/>';
        o += label(218 + r.sv, r.y + 10, "Sim " + r.st, "#93c5fd", 10.5, 600, "start", true);
        if (!simOnly) {
          o += '<rect x="210" y="' + (r.y + 14) + '" width="' + r.rv + '" height="11" rx="3" fill="#fbbf24"/>';
          o += label(218 + r.rv, r.y + 24, "HIL " + r.rt, "#fde68a", 10.5, 700, "start", true);
        }
      }
      o += footer("Feed real measured friction, deadzone, and latency back into simulation YAML.");
      return o + "</svg>";
    }
  });

  // 7.5 CI & regression metrics
  reg("rob_ch07_l05", {
    title: "Factory Quality Gate Before Every Car Leaves the Line",
    subtitle: "Layered robotics CI runs fast checks on every PR and heavy Gazebo suites nightly",
    analogyTitle: "Factory Quality Gate Before Every Car Leaves the Line",
    ahaLine: "Fast unit + SIL checks catch broken footprints and missing watchdogs on every pull request in under two minutes.",
    initialData: { build: "pass" },
    controls: [
      {
        id: "ch07_l05_build",
        kind: "toggle",
        bind: "/build",
        label: "Pull Request Status",
        options: [
          { value: "pass", label: "Clean PR (Green)" },
          { value: "fail", label: "Bad Param PR (Blocked)" }
        ]
      }
    ],
    steps: [
      { title: "1. Fast PR layers", text: "Static lint, check_urdf, C/C++ + Python unit tests, and SIL run under 2 min." },
      { title: "2. Scorecard artifact", text: "Archive JSON with collisions, clearance, overshoot %, and exact seed per build." },
      { title: "3. Nightly Gazebo", text: "Reserve heavy 3D physics sweeps for nightly jobs so PR feedback stays fast." }
    ],
    metrics: function (data) {
      var bad = data && data.build === "fail";
      return [
        { label: "Stage 1-3 Time", value: "35 s (Fast Gate)", tone: "blue" },
        { label: "Collisions", value: bad ? "1 (Doorway hit!)" : "0", tone: bad ? "red" : "green" },
        { label: "Min Clearance", value: bad ? "0.00 m" : "0.22 m", tone: bad ? "red" : "green" },
        { label: "Merge Gate", value: bad ? "BLOCKED" : "APPROVED", tone: bad ? "red" : "green" }
      ];
    },
    renderSvg: function (data) {
      var bad = data && data.build === "fail";
      var o = svgOpen("Robotics CI testing pyramid and merge gate");
      o += header("Robotics CI Quality Gate Pyramid", bad ? "PR BLOCKED" : "PR GREEN", bad ? "#f87171" : "#34d399", "rgba(255,255,255,0.06)", bad ? "#f87171" : "#34d399");

      o += '<polygon points="360,58 266,104 454,104" fill="#1e162e" stroke="#a78bfa" stroke-width="1.5"/>';
      o += label(360, 92, "Nightly Gazebo (3-5m)", "#c4b5fd", 10.5, 700, "middle");

      o += '<polygon points="256,112 464,112 522,150 198,150" fill="' + (bad ? "#2a1418" : "#12241d") + '" stroke="' + (bad ? "#f87171" : "#34d399") + '" stroke-width="1.6"/>';
      o += label(360, 136, bad ? "SIL Scorecard: FAIL (footprint!)" : "SIL Fault Scorecard (10s): PASS", bad ? "#fca5a5" : "#6ee7b7", 10.8, 700, "middle");

      o += '<polygon points="188,158 532,158 588,194 132,194" fill="#131e2c" stroke="#60a5fa" stroke-width="1.5"/>';
      o += label(360, 181, "C/C++ (-Werror) & Python Unit Tests (15s)", "#93c5fd", 10.8, 700, "middle");

      o += '<polygon points="122,202 598,202 642,232 78,232" fill="#1a1d26" stroke="#fbbf24" stroke-width="1.4"/>';
      o += label(360, 222, "Static Lint, Xacro check_urdf & YAML Schema (10s)", "#fde68a", 10.8, 700, "middle");

      o += footer("Keep CI deterministic (fixed seed, fixed dt) so red builds always mean real regressions.");
      return o + "</svg>";
    }
  });

  /* ======================================================================
   * CHAPTER 8: Autonomous Navigation (8.1 - 8.5)
   * ====================================================================== */

  // 8.1 LiDAR, IMU & calibration
  reg("rob_ch08_l01", {
    title: "Spinning Torch Ruler Paired with a Pocket Spirit Level",
    subtitle: "Gyro bias and 50 ms timestamp lag smear maps during turns unless calibrated",
    analogyTitle: "Spinning Torch Ruler Paired with a Pocket Spirit Level",
    ahaLine: "Even sitting still, a tiny 0.012 rad/s gyro bias drifts 41 degrees per minute, and 60 ms lag rotates turning walls by 3.4 degrees.",
    initialData: { cal: "calibrated" },
    controls: [
      {
        id: "ch08_l01_cal",
        kind: "toggle",
        bind: "/cal",
        label: "Calibration State",
        options: [
          { value: "raw", label: "Raw Uncalibrated" },
          { value: "calibrated", label: "Bias + Sync Fixed" }
        ]
      }
    ],
    steps: [
      { title: "1. Zero gyro bias", text: "Average 300 stationary IMU samples (3 s) and subtract resting offset." },
      { title: "2. Align timestamps", text: "Stamp at capture time so turning at 1 rad/s never fans straight walls crooked." },
      { title: "3. Watch glass blind spots", text: "Infrared LiDAR shoots right through clear glass doors and bounces off mirrors." }
    ],
    metrics: function (data) {
      var raw = data && data.cal === "raw";
      return [
        { label: "60 s Idle Yaw Drift", value: raw ? "41.2 deg!" : "< 1.5 deg", tone: raw ? "red" : "green" },
        { label: "Stamp Lag Skew", value: raw ? "3.4 deg smear" : "< 0.4 deg", tone: raw ? "amber" : "green" },
        { label: "Wall Alignment", value: raw ? "Double Ghost!" : "Crisp Single Line", tone: raw ? "red" : "green" },
        { label: "Glass Door Risk", value: "Always Active", tone: "amber" }
      ];
    },
    renderSvg: function (data) {
      var raw = data && data.cal === "raw";
      var col = raw ? "#f87171" : "#34d399";
      var o = svgOpen("2D LiDAR wall scan skew and gyro bias calibration");
      o += header("LiDAR + IMU Alignment & Gyro Bias", raw ? "Double-Wall Smear!" : "Crisp Aligned Wall", col, "rgba(255,255,255,0.06)", col);

      o += card(26, 56, 360, 168, "#11131a", "#262c3a", 12);
      o += label(44, 78, "FLAT CORRIDOR WALL SCAN (TOP VIEW)", "#a1a1aa", 10.6, 700);
      o += '<circle cx="206" cy="184" r="14" fill="#131e2c" stroke="#60a5fa" stroke-width="2"/>';
      o += label(206, 188, "L", "#93c5fd", 11, 700, "middle");
      // Ideal flat wall
      o += '<line x1="76" y1="112" x2="336" y2="112" stroke="#34d399" stroke-width="3"/>';
      if (raw) {
        o += '<line x1="76" y1="126" x2="336" y2="96" stroke="#f87171" stroke-width="2.6" stroke-dasharray="6,4"/>';
        o += label(206, 90, "Turn smear (60 ms lag)", "#fca5a5", 10.6, 700, "middle");
      } else {
        o += label(206, 96, "Single crisp wall (< 1.5 deg)", "#6ee7b7", 10.6, 700, "middle");
      }
      o += '<line x1="206" y1="170" x2="118" y2="114" stroke="#60a5fa" stroke-width="1.2" opacity="0.5"/>';
      o += '<line x1="206" y1="170" x2="294" y2="114" stroke="#60a5fa" stroke-width="1.2" opacity="0.5"/>';

      o += card(406, 56, 288, 168, "#11131a", "#262c3a", 12);
      o += label(424, 78, "STATIONARY 60 s GYRO DRIFT", "#a1a1aa", 10.6, 700);
      o += '<line x1="428" y1="184" x2="668" y2="184" stroke="#475569" stroke-width="1.5"/>';
      if (raw) {
        o += '<line x1="428" y1="184" x2="660" y2="98" stroke="#f87171" stroke-width="3"/>';
        o += label(598, 94, "+41.2 deg!", "#fca5a5", 11, 700, "middle", true);
      } else {
        o += '<line x1="428" y1="184" x2="660" y2="178" stroke="#34d399" stroke-width="3"/>';
        o += label(598, 164, "< 1.5 deg", "#6ee7b7", 11, 700, "middle", true);
      }
      o += label(548, 206, "0 s -----------------> 60 s", "#94a3b8", 10.5, 500, "middle", true);

      o += footer("Use Class-1 eye-safe LiDAR and calibrate extrinsic yaw against a flat reference wall.");
      return o + "</svg>";
    }
  });

  // 8.2 Probability, covariance, EKF (lab r13_ekf_odom_imu)
  reg("rob_ch08_l02", {
    title: "Trusting Both a Foggy Compass and a Slipping Odometer",
    subtitle: "Kalman Gain blends prediction and measurement weighted by variance P and R",
    analogyTitle: "Trusting Both a Foggy Compass and a Slipping Odometer",
    ahaLine: "Prediction widens uncertainty (+Q); sharp IMU update pulls heading with K = P / (P + R) and shrinks covariance tighter than either sensor alone.",
    initialData: { trust: "imu_sharp" },
    controls: [
      {
        id: "ch08_l02_trust",
        kind: "toggle",
        bind: "/trust",
        label: "IMU Noise Variance (R)",
        options: [
          { value: "imu_sharp", label: "Sharp IMU (R=0.01)" },
          { value: "balanced", label: "Equal (R=0.04)" },
          { value: "imu_noisy", label: "Noisy IMU (R=0.16)" }
        ]
      }
    ],
    steps: [
      { title: "1. Predict widens P", text: "Blind motion adds slip noise Q, so uncertainty bell curve spreads wider." },
      { title: "2. Compute Kalman Gain", text: "K = P / (P + R) decides how far to pull toward the fresh measurement z." },
      { title: "3. Fuse avoids double-count", text: "In robot_localization, fuse vx from odom and vyaw from IMU with non-zero covariances." }
    ],
    metrics: function (data) {
      var t = (data && data.trust) || "imu_sharp";
      var R = t === "imu_sharp" ? 0.01 : (t === "balanced" ? 0.04 : 0.16);
      var P = 0.04;
      var K = P / (P + R);
      var est = 1.00 + K * (1.12 - 1.00);
      var pNew = (1 - K) * P;
      return [
        { label: "Kalman Gain K", value: K.toFixed(2), tone: "blue" },
        { label: "Fused Heading", value: est.toFixed(3) + " rad", tone: "green" },
        { label: "New Variance P", value: pNew.toFixed(3) + " rad^2", tone: "green" },
        { label: "Std Dev Shrink", value: Math.sqrt(pNew).toFixed(3) + " rad", tone: "amber" }
      ];
    },
    renderSvg: function (data) {
      var t = (data && data.trust) || "imu_sharp";
      var R = t === "imu_sharp" ? 0.01 : (t === "balanced" ? 0.04 : 0.16);
      var K = 0.04 / (0.04 + R);
      var predX = 190;
      var imuX = 520;
      var fusedX = Math.round(predX + K * (imuX - predX));
      var o = svgOpen("EKF Kalman gain blending slipping odometer and compass");
      o += header("EKF Fusion: K = P / (P + R)", "K = " + K.toFixed(2), "#34d399", "rgba(52,211,153,0.14)", "#34d399");

      o += card(26, 56, 668, 168, "#11131a", "#262c3a", 12);
      o += '<line x1="70" y1="186" x2="650" y2="186" stroke="#475569" stroke-width="1.6"/>';

      // Prediction bell
      o += '<path d="M90,186 Q190,82 290,186" fill="rgba(96,165,250,0.16)" stroke="#60a5fa" stroke-width="2.2"/>';
      o += label(predX, 114, "Odom Predict", "#93c5fd", 10.6, 700, "middle");
      o += label(predX, 204, "1.00 rad (P=0.04)", "#93c5fd", 10.5, 600, "middle", true);

      // IMU bell
      var imuW = t === "imu_sharp" ? 56 : (t === "balanced" ? 100 : 145);
      var imuH = t === "imu_sharp" ? 78 : (t === "balanced" ? 102 : 138);
      o += '<path d="M' + (imuX - imuW) + ',186 Q' + imuX + ',' + imuH + ' ' + (imuX + imuW) + ',186" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="2.2"/>';
      o += label(imuX, Math.max(74, imuH - 6), "IMU Meas", "#fde68a", 10.6, 700, "middle");
      o += label(imuX, 204, "1.12 rad (R=" + R.toFixed(2) + ")", "#fde68a", 10.5, 600, "middle", true);

      // Fused sharpest bell
      o += '<path d="M' + (fusedX - 42) + ',186 Q' + fusedX + ',66 ' + (fusedX + 42) + ',186" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="2.8"/>';
      o += pill(fusedX - 58, 60, 116, 22, "Fused " + (1.00 + K * 0.12).toFixed(3), "#34d399", "#12241d", "#6ee7b7", 10.5);

      o += footer("Lab r13_ekf_odom_imu implements 2D/heading EKF covariance prediction, update, and angle wrapping.");
      return o + "</svg>";
    }
  });

  // 8.3 SLAM Toolbox & log-odds occupancy grids
  reg("rob_ch08_l03", {
    title: "Sketching a Flat Floorplan on Graph Paper While Walking",
    subtitle: "Ray-tracing adds +0.85 for wall hits and -0.40 for free space, clamped so moved chairs clear",
    analogyTitle: "Sketching a Flat Floorplan on Graph Paper While Walking",
    ahaLine: "Log-odds turns Bayes updates into simple addition, while loop closure tugs crooked sketched corridors straight again.",
    initialData: { step: "hits" },
    controls: [
      {
        id: "ch08_l03_step",
        kind: "toggle",
        bind: "/step",
        label: "Cell History",
        options: [
          { value: "unknown", label: "Start (p=0.50)" },
          { value: "hits", label: "3 Wall Hits (+2.55)" },
          { value: "cleared", label: "Chair Moved (-0.65)" }
        ]
      }
    ],
    steps: [
      { title: "1. Log-odds addition", text: "l_occ = +0.85 on laser endpoint; l_free = -0.40 along ray path." },
      { title: "2. Clamp [-4.0, +4.0]", text: "Caps stubborn certainty so opening a door or moving a chair clears promptly." },
      { title: "3. Close the loop", text: "Drive slowly back over start so slam_toolbox snaps corridor drift shut." }
    ],
    metrics: function (data) {
      var s = (data && data.step) || "hits";
      if (s === "unknown") return [
        { label: "Log-Odds l(m)", value: "0.00", tone: "base" },
        { label: "Prob Occupied", value: "50.0%", tone: "base" },
        { label: "Cell State", value: "UNKNOWN", tone: "amber" },
        { label: "20x20 m @ 5cm", value: "~156 KB grid", tone: "blue" }
      ];
      if (s === "cleared") return [
        { label: "Log-Odds l(m)", value: "-0.65", tone: "green" },
        { label: "Prob Occupied", value: "34.3%", tone: "green" },
        { label: "Cell State", value: "CLEARING FREE", tone: "green" },
        { label: "Why Fast", value: "Clamped @ +4.0", tone: "blue" }
      ];
      return [
        { label: "Log-Odds l(m)", value: "+2.55", tone: "red" },
        { label: "Prob Occupied", value: "92.8%", tone: "red" },
        { label: "Cell State", value: "OCCUPIED WALL", tone: "red" },
        { label: "Update Math", value: "3 x (+0.85)", tone: "blue" }
      ];
    },
    renderSvg: function (data) {
      var s = (data && data.step) || "hits";
      var o = svgOpen("SLAM Toolbox log odds ray traced occupancy grid");
      o += header("Log-Odds Occupancy Grid (5 cm cells)", s === "hits" ? "OCCUPIED (92.8%)" : (s === "cleared" ? "FREE (34.3%)" : "UNKNOWN (50%)"), s === "hits" ? "#f87171" : (s === "cleared" ? "#34d399" : "#fbbf24"), "rgba(255,255,255,0.06)", s === "hits" ? "#f87171" : (s === "cleared" ? "#34d399" : "#fbbf24"));

      o += card(26, 56, 404, 168, "#11131a", "#262c3a", 12);
      // 7x4 grid
      for (var gx = 0; gx < 7; gx++) {
        for (var gy = 0; gy < 4; gy++) {
          var cx = 56 + gx * 48;
          var cy = 74 + gy * 34;
          var fill = "#1e2430";
          var stroke = "#334155";
          if (gx >= 1 && gx <= 4 && gy === 1) {
            fill = "#12241d";
            stroke = "#34d399";
          }
          if (gx === 5 && gy === 1) {
            fill = s === "hits" ? "#451820" : (s === "cleared" ? "#12241d" : "#27272a");
            stroke = s === "hits" ? "#f87171" : (s === "cleared" ? "#34d399" : "#fbbf24");
          }
          o += '<rect x="' + cx + '" y="' + cy + '" width="44" height="30" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>';
          if (gx === 0 && gy === 1) {
            o += label(cx + 22, cy + 19, "BOT", "#60a5fa", 10.5, 700, "middle");
          } else if (gx >= 1 && gx <= 4 && gy === 1) {
            o += label(cx + 22, cy + 19, "-0.4", "#6ee7b7", 10.5, 600, "middle", true);
          } else if (gx === 5 && gy === 1) {
            o += label(cx + 22, cy + 19, s === "hits" ? "+2.6" : (s === "cleared" ? "-0.7" : "0.0"), "#e4e4e7", 10.5, 700, "middle", true);
          }
        }
      }
      o += arrow(96, 123, 302, 123, "#fbbf24", 1.8, true);

      o += card(448, 56, 246, 168, "#11131a", "#262c3a", 12);
      o += label(466, 80, "LOG-ODDS CLAMP [-4, +4]", "#a1a1aa", 10.6, 700);
      o += label(466, 114, "Start (p=0.5): l = 0.00", "#e4e4e7", 10.6, 600, "start", true);
      o += label(466, 142, "3 hits (+0.85): l = +2.55", "#fca5a5", 10.6, 600, "start", true);
      o += label(466, 170, "8 clear (-0.40): l = -0.65", "#6ee7b7", 10.6, 600, "start", true);
      o += label(466, 200, "p = 1 / (1 + exp(-l))", "#93c5fd", 10.6, 700, "start", true);

      o += footer("Close loops gently back over your start area so pose-graph optimization aligns corridor walls.");
      return o + "</svg>";
    }
  });

  // 8.4 Nav2, AMCL, costmaps, A* (lab r14_occupancy_astar)
  reg("rob_ch08_l04", {
    title: "City Map, Street Signs and Wet-Paint Hallway Margins",
    subtitle: "Costmap inflation keeps A* paths centered; undersized robot_radius clips corners",
    analogyTitle: "City Map, Street Signs and Wet-Paint Hallway Margins",
    ahaLine: "AMCL pins you on the map, costmap inflation paints wet-paint cushions, A* routes down the middle, and local controllers dodge live obstacles.",
    initialData: { inflation: "on" },
    controls: [
      {
        id: "ch08_l04_inf",
        kind: "toggle",
        bind: "/inflation",
        label: "Costmap Inflation",
        options: [
          { value: "off", label: "Off (Wall-Hugging!)" },
          { value: "on", label: "On (Safe Center A*)" }
        ]
      }
    ],
    steps: [
      { title: "1. AMCL locates bot", text: "Particle filter scores laser scans against saved map to emit map -> odom." },
      { title: "2. Inflate obstacles", text: "Hard lethal zone = circumscribed radius; soft ring pushes A* off walls." },
      { title: "3. Plan & control", text: "A* finds optimal collision-free path; DWB/MPPI tracks it at 10-20 Hz." }
    ],
    metrics: function (data) {
      var on = !data || data.inflation !== "off";
      return [
        { label: "Corner Margin", value: on ? "0.22 m (Safe)" : "0.02 m (SCRAPE!)", tone: on ? "green" : "red" },
        { label: "Global Planner", value: "A* (Admissible)", tone: "blue" },
        { label: "AMCL Cloud", value: "Converged", tone: "green" },
        { label: "Footprint", value: on ? "Circumscribed" : "Undersized Bug", tone: on ? "green" : "red" }
      ];
    },
    renderSvg: function (data) {
      var on = !data || data.inflation !== "off";
      var o = svgOpen("Nav2 costmap inflation and A star shortest collision free path");
      o += header("Nav2 Costmap Inflation & A* Path", on ? "Centered Safe Route" : "Wall-Hug Collision Risk", on ? "#34d399" : "#f87171", "rgba(255,255,255,0.06)", on ? "#34d399" : "#f87171");

      o += card(26, 56, 444, 168, "#11131a", "#262c3a", 12);
      // Soft inflation glow
      if (on) {
        o += '<rect x="190" y="92" width="110" height="84" rx="14" fill="rgba(251,191,36,0.16)" stroke="rgba(251,191,36,0.45)" stroke-width="1.2" stroke-dasharray="4,3"/>';
      }
      // Obstacle wall block
      o += '<rect x="210" y="112" width="70" height="44" rx="4" fill="#451820" stroke="#f87171" stroke-width="2"/>';
      o += label(245, 138, "WALL", "#fca5a5", 10.6, 700, "middle");
      // Start & Goal
      o += '<circle cx="80" cy="134" r="10" fill="#60a5fa"/>';
      o += label(80, 162, "Start", "#93c5fd", 10.5, 600, "middle");
      o += '<circle cx="418" cy="134" r="10" fill="#34d399"/>';
      o += label(418, 162, "Goal", "#6ee7b7", 10.5, 600, "middle");

      var pD = on ? "M90,134 L168,78 L322,78 L408,134" : "M90,134 L204,104 L286,104 L408,134";
      o += '<path d="' + pD + '" fill="none" stroke="' + (on ? "#34d399" : "#f87171") + '" stroke-width="3.2"/>';
      o += label(245, on ? 70 : 98, on ? "Safe A* detour" : "Scrapes corner!", on ? "#6ee7b7" : "#fca5a5", 10.6, 700, "middle");

      o += card(488, 56, 206, 168, "#11131a", "#262c3a", 12);
      o += label(506, 80, "NAV2 PIPELINE", "#a1a1aa", 10.6, 700);
      o += pill(506, 94, 170, 26, "1. AMCL Particle Cloud", "#60a5fa", "#131e2c", "#93c5fd", 10.5);
      o += pill(506, 126, 170, 26, "2. Layered Costmaps", "#fbbf24", "#241c13", "#fde68a", 10.5);
      o += pill(506, 158, 170, 26, "3. A* Global Planner", "#34d399", "#12241d", "#6ee7b7", 10.5);
      o += pill(506, 190, 170, 26, "4. DWB/MPPI Controller", "#a78bfa", "#1e162e", "#c4b5fd", 10.5);

      o += footer("Lab r14_occupancy_astar implements log-odds updates, obstacle inflation, and shortest collision-free A*.");
      return o + "</svg>";
    }
  });

  // 8.5 Dynamic obstacles, recovery & docking
  reg("rob_ch08_l05", {
    title: "Parking an Auto-Rickshaw Gently Into a Tight Bay",
    subtitle: "Escalate calmly (Wait -> Clear -> BackUp) and split docking into staging + slow approach",
    analogyTitle: "Parking an Auto-Rickshaw Gently Into a Tight Charging Bay",
    ahaLine: "Pause patiently before spinning in recovery, and hand off from Nav2 at a 0.60 m staging pose into a slow 0.07 m/s final dock.",
    initialData: { phase: "dock" },
    controls: [
      {
        id: "ch08_l05_phase",
        kind: "toggle",
        bind: "/phase",
        label: "Behavior Mode",
        options: [
          { value: "recovery", label: "BT Recovery Ladder" },
          { value: "dock", label: "2-Stage Charger Dock" }
        ]
      }
    ],
    steps: [
      { title: "1. Clear moving ghosts", text: "Enable raytrace clearing so people walking past vanish cleanly from local_costmap." },
      { title: "2. Calm BT escalation", text: "Wait (2 s) -> Clear -> BackUp -> cautious Spin; cap retries at 2 before ABORTED." },
      { title: "3. Two-phase docking", text: "Nav2 reaches 0.60 m staging; slow <=0.08 m/s tracker hits pins within +-1 cm." }
    ],
    metrics: function (data) {
      var rec = data && data.phase === "recovery";
      if (rec) return [
        { label: "First Step", value: "Wait 2 s (Zero move)", tone: "green" },
        { label: "Escalation", value: "Clear -> BackUp", tone: "amber" },
        { label: "Max Retries", value: "2 cycles -> Alert", tone: "blue" },
        { label: "Clearing", value: "Raytrace ON", tone: "green" }
      ];
      return [
        { label: "Staging Pose", value: "0.60 m out (Nav2)", tone: "blue" },
        { label: "Final Speed", value: "<= 0.07 m/s", tone: "green" },
        { label: "Dock Accuracy", value: "+-1.0 cm, +-2 deg", tone: "green" },
        { label: "E-Stop / WDT", value: "Active always", tone: "amber" }
      ];
    },
    renderSvg: function (data) {
      var rec = data && data.phase === "recovery";
      var o = svgOpen("Nav2 behavior tree recovery ladder and two stage charger docking");
      o += header(rec ? "Recovery Escalation Ladder" : "Two-Stage Precision Docking", rec ? "Max 2 Retries" : "0.07 m/s Final", rec ? "#fbbf24" : "#34d399", "rgba(255,255,255,0.06)", rec ? "#fbbf24" : "#34d399");

      if (rec) {
        o += pill(28, 108, 118, 42, "1. Wait (2s)", "#34d399", "#12241d", "#6ee7b7", 10.6);
        o += arrow(146, 129, 174, 129, "#34d399", 2);
        o += pill(176, 108, 126, 42, "2. Clear Map", "#60a5fa", "#131e2c", "#93c5fd", 10.6);
        o += arrow(302, 129, 330, 129, "#60a5fa", 2);
        o += pill(332, 108, 124, 42, "3. BackUp 0.2m", "#fbbf24", "#241c13", "#fde68a", 10.6);
        o += arrow(456, 129, 484, 129, "#fbbf24", 2);
        o += pill(486, 108, 102, 42, "4. Spin?", "#f87171", "#2a1418", "#fca5a5", 10.6);
        o += arrow(588, 129, 610, 129, "#f87171", 2);
        o += pill(612, 108, 82, 42, "ABORT", "#f87171", "#3a161c", "#fca5a5", 10.6);
        o += label(360, 182, "Try zero-motion waits before swinging the robot body near bystanders.", "#a1a1aa", 10.8, 600, "middle");
      } else {
        o += card(26, 62, 668, 156, "#11131a", "#262c3a", 12);
        o += pill(54, 118, 134, 44, "Cruise (Nav2)", "#60a5fa", "#131e2c", "#93c5fd", 11);
        o += arrow(188, 140, 256, 140, "#60a5fa", 2.6);
        o += pill(258, 106, 146, 68, "Staging 0.60 m", "#fbbf24", "#241c13", "#fde68a", 11);
        o += arrow(404, 140, 514, 140, "#34d399", 2.8);
        o += label(459, 126, "0.07 m/s", "#6ee7b7", 10.6, 700, "middle", true);
        // Dock bay U-shape
        o += '<path d="M530,96 L646,96 L646,184 L530,184" fill="none" stroke="#34d399" stroke-width="4"/>';
        o += pill(540, 122, 92, 36, "CHARGER", "#34d399", "#12241d", "#6ee7b7", 10.5);
        o += label(331, 194, "AMCL +-4 cm OK here", "#fde68a", 10.5, 600, "middle");
        o += label(588, 204, "+-1.0 cm align", "#6ee7b7", 10.5, 600, "middle");
      }
      o += footer("Keep physical E-stop and watchdog active right through final slow docking contact.");
      return o + "</svg>";
    }
  });
})();
