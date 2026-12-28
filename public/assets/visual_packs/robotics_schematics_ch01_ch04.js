(function () {
  window.NCA_ROBOTICS_SCHEMATICS = window.NCA_ROBOTICS_SCHEMATICS || {};

  // Color palette (dark blueprint + muted semantic accents)
  var C = {
    bg: "#09090d",
    grid: "#15151c",
    gridMaj: "#1f1f2a",
    panel: "#101018",
    panelBdr: "#27273a",
    wire: "#d4d4d8",
    dim: "#a1a1aa",
    txt: "#f4f4f6",
    sig: "#60a5fa",    // signals / voltage / SDA / RX
    ok: "#4ade80",     // output / safe / PWM / GND plane
    pwr: "#fbbf24",    // power / analog / clock / SCL
    err: "#f87171",    // fault / heat / kickback / high current
    mcu: "#a78bfa"     // logic / RTOS / MCU
  };

  var MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
  var SANS = "system-ui, -apple-system, BlinkMacSystemFont, sans-serif";

  function wrap(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300">' + gridBg() + inner + "</svg>";
  }

  function gridBg() {
    var s = '<rect x="0" y="0" width="720" height="300" fill="' + C.bg + '"/>';
    for (var x = 20; x < 720; x += 20) {
      s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="300" stroke="' + (x % 80 === 0 ? C.gridMaj : C.grid) + '" stroke-width="' + (x % 80 === 0 ? "0.9" : "0.5") + '"/>';
    }
    for (var y = 20; y < 300; y += 20) {
      s += '<line x1="0" y1="' + y + '" x2="720" y2="' + y + '" stroke="' + (y % 80 === 0 ? C.gridMaj : C.grid) + '" stroke-width="' + (y % 80 === 0 ? "0.9" : "0.5") + '"/>';
    }
    return s;
  }

  function escSvg(s) {
    return String(s)
      .replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function txt(x, y, t, size, fill, anchor, weight, mono) {
    return (
      '<text x="' + x + '" y="' + y + '" font-family="' + (mono ? MONO : SANS) +
      '" font-size="' + (size || 11) + '" font-weight="' + (weight || "400") +
      '" fill="' + (fill || C.txt) + '" text-anchor="' + (anchor || "start") + '">' + escSvg(t) + "</text>"
    );
  }

  function line(x1, y1, x2, y2, color, w, dash) {
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="' + (color || C.wire) + '" stroke-width="' + (w || 2) +
      '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + "/>"
    );
  }

  function dot(x, y, r, fill, stroke, sw) {
    return (
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3.5) +
      '" fill="' + (fill || C.wire) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : "") + "/>"
    );
  }

  function panel(x, y, w, h, label, stroke) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + C.panel + '" fill-opacity="0.82" stroke="' + (stroke || C.panelBdr) + '" stroke-width="1.2"/>';
    if (label) {
      s += txt(x + 10, y + 17, label, 10.5, C.dim, "start", "600", true);
    }
    return s;
  }

  function resistorH(x, y, len, color) {
    // IEEE zigzag horizontal resistor centered vertically on y, from x to x+len
    var c = color || C.pwr;
    var lead = Math.max(8, (len - 48) / 2);
    var x0 = x + lead;
    var d = "M " + x + " " + y + " L " + x0 + " " + y +
      " L " + (x0 + 4) + " " + (y - 7) +
      " L " + (x0 + 12) + " " + (y + 7) +
      " L " + (x0 + 20) + " " + (y - 7) +
      " L " + (x0 + 28) + " " + (y + 7) +
      " L " + (x0 + 36) + " " + (y - 7) +
      " L " + (x0 + 44) + " " + (y + 7) +
      " L " + (x0 + 48) + " " + y +
      " L " + (x + len) + " " + y;
    return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  function resistorV(x, y, len, color) {
    // IEEE zigzag vertical resistor centered horizontally on x, from y to y+len
    var c = color || C.pwr;
    var lead = Math.max(8, (len - 48) / 2);
    var y0 = y + lead;
    var d = "M " + x + " " + y + " L " + x + " " + y0 +
      " L " + (x - 7) + " " + (y0 + 4) +
      " L " + (x + 7) + " " + (y0 + 12) +
      " L " + (x - 7) + " " + (y0 + 20) +
      " L " + (x + 7) + " " + (y0 + 28) +
      " L " + (x - 7) + " " + (y0 + 36) +
      " L " + (x + 7) + " " + (y0 + 44) +
      " L " + x + " " + (y0 + 48) +
      " L " + x + " " + (y + len);
    return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  function capacitorV(x, y, len, color, pol) {
    var c = color || C.sig;
    var mid = y + len / 2;
    var s = line(x, y, x, mid - 4, C.wire, 2);
    s += line(x - 13, mid - 4, x + 13, mid - 4, c, 2.5);
    if (pol) {
      s += '<path d="M ' + (x - 13) + " " + (mid + 7) + " Q " + x + " " + (mid + 1) + " " + (x + 13) + " " + (mid + 7) + '" fill="none" stroke="' + c + '" stroke-width="2.5"/>';
      s += txt(x + 15, mid - 7, "+", 10.5, c, "start", "700", true);
    } else {
      s += line(x - 13, mid + 4, x + 13, mid + 4, c, 2.5);
    }
    s += line(x, mid + 4, x, y + len, C.wire, 2);
    return s;
  }

  function capacitorH(x, y, len, color) {
    var c = color || C.sig;
    var mid = x + len / 2;
    return (
      line(x, y, mid - 4, y, C.wire, 2) +
      line(mid - 4, y - 12, mid - 4, y + 12, c, 2.5) +
      line(mid + 4, y - 12, mid + 4, y + 12, c, 2.5) +
      line(mid + 4, y, x + len, y, C.wire, 2)
    );
  }

  function gnd(x, y, color) {
    var c = color || C.ok;
    return (
      line(x, y, x, y + 10, c, 2) +
      line(x - 13, y + 10, x + 13, y + 10, c, 2.2) +
      line(x - 8, y + 15, x + 8, y + 15, c, 2) +
      line(x - 3, y + 20, x + 3, y + 20, c, 1.8)
    );
  }

  function vcc(x, y, label, color) {
    var c = color || C.pwr;
    return (
      line(x, y, x, y - 14, c, 2) +
      line(x - 10, y - 14, x + 10, y - 14, c, 2.5) +
      txt(x, y - 20, label || "VCC", 10.5, c, "middle", "700", true)
    );
  }

  function led(x, y, dir, color) {
    // dir: 'down' or 'right'
    var c = color || C.err;
    if (dir === "right") {
      return (
        '<polygon points="' + (x - 9) + "," + (y - 9) + " " + (x - 9) + "," + (y + 9) + " " + (x + 9) + "," + y + '" fill="' + c + '" fill-opacity="0.22" stroke="' + c + '" stroke-width="2"/>' +
        line(x + 9, y - 10, x + 9, y + 10, c, 2.5) +
        arrow(x - 1, y - 14, x + 7, y - 23, c, 1.5) +
        arrow(x + 6, y - 12, x + 14, y - 21, c, 1.5)
      );
    }
    return (
      '<polygon points="' + (x - 10) + "," + (y - 9) + " " + (x + 10) + "," + (y - 9) + " " + x + "," + (y + 9) + '" fill="' + c + '" fill-opacity="0.22" stroke="' + c + '" stroke-width="2"/>' +
      line(x - 10, y + 9, x + 10, y + 9, c, 2.5) +
      arrow(x + 12, y - 2, x + 23, y + 6, c, 1.5) +
      arrow(x + 11, y + 7, x + 22, y + 15, c, 1.5)
    );
  }

  function diode(x, y, dir, color) {
    // dir: 'up', 'down', 'right', 'left' (direction of anode->cathode)
    var c = color || C.sig;
    if (dir === "up") {
      return (
        '<polygon points="' + (x - 9) + "," + (y + 8) + " " + (x + 9) + "," + (y + 8) + " " + x + "," + (y - 8) + '" fill="' + c + '" fill-opacity="0.2" stroke="' + c + '" stroke-width="2"/>' +
        line(x - 10, y - 8, x + 10, y - 8, c, 2.6)
      );
    }
    if (dir === "down") {
      return (
        '<polygon points="' + (x - 9) + "," + (y - 8) + " " + (x + 9) + "," + (y - 8) + " " + x + "," + (y + 8) + '" fill="' + c + '" fill-opacity="0.2" stroke="' + c + '" stroke-width="2"/>' +
        line(x - 10, y + 8, x + 10, y + 8, c, 2.6)
      );
    }
    return (
      '<polygon points="' + (x - 8) + "," + (y - 9) + " " + (x - 8) + "," + (y + 9) + " " + (x + 8) + "," + y + '" fill="' + c + '" fill-opacity="0.2" stroke="' + c + '" stroke-width="2"/>' +
      line(x + 8, y - 10, x + 8, y + 10, c, 2.6)
    );
  }

  function inductor(x, y, orient, color) {
    var c = color || C.pwr;
    if (orient === "v") {
      var d = "M " + x + " " + y +
        " C " + (x + 14) + " " + y + " " + (x + 14) + " " + (y + 12) + " " + x + " " + (y + 12) +
        " C " + (x + 14) + " " + (y + 12) + " " + (x + 14) + " " + (y + 24) + " " + x + " " + (y + 24) +
        " C " + (x + 14) + " " + (y + 24) + " " + (x + 14) + " " + (y + 36) + " " + x + " " + (y + 36) +
        " C " + (x + 14) + " " + (y + 36) + " " + (x + 14) + " " + (y + 48) + " " + x + " " + (y + 48);
      return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/>';
    }
    var dh = "M " + x + " " + y +
      " C " + x + " " + (y - 14) + " " + (x + 12) + " " + (y - 14) + " " + (x + 12) + " " + y +
      " C " + (x + 12) + " " + (y - 14) + " " + (x + 24) + " " + (y - 14) + " " + (x + 24) + " " + y +
      " C " + (x + 24) + " " + (y - 14) + " " + (x + 36) + " " + (y - 14) + " " + (x + 36) + " " + y +
      " C " + (x + 36) + " " + (y - 14) + " " + (x + 48) + " " + (y - 14) + " " + (x + 48) + " " + y;
    return '<path d="' + dh + '" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/>';
  }

  function nMosfet(x, y, color) {
    // Gate at (x-24, y+6), Drain at (x+14, y-24), Source at (x+14, y+24)
    var c = color || C.mcu;
    var s = '<circle cx="' + (x + 4) + '" cy="' + y + '" r="24" fill="' + c + '" fill-opacity="0.06" stroke="' + C.panelBdr + '" stroke-width="1.2"/>';
    // Gate plate
    s += line(x - 24, y + 8, x - 6, y + 8, c, 2);
    s += line(x - 6, y - 14, x - 6, y + 14, c, 2.5);
    // Dashed channel bars (enhancement mode)
    s += line(x, y - 14, x, y - 6, C.wire, 2.5);
    s += line(x, y - 3, x, y + 5, C.wire, 2.5);
    s += line(x, y + 8, x, y + 16, C.wire, 2.5);
    // Drain
    s += line(x, y - 10, x + 14, y - 10, C.wire, 2);
    s += line(x + 14, y - 10, x + 14, y - 24, C.wire, 2);
    // Source & body
    s += line(x, y + 12, x + 14, y + 12, C.wire, 2);
    s += line(x + 14, y + 12, x + 14, y + 24, C.wire, 2);
    s += line(x + 2, y + 1, x + 14, y + 1, C.wire, 1.8);
    s += line(x + 14, y + 1, x + 14, y + 12, C.wire, 1.8);
    // Arrow pointing into channel (N-channel)
    s += '<polygon points="' + (x + 1) + "," + (y + 1) + " " + (x + 7) + "," + (y - 3) + " " + (x + 7) + "," + (y + 5) + '" fill="' + C.ok + '"/>';
    // Body diode hint
    s += line(x + 14, y - 10, x + 22, y - 10, C.dim, 1.2);
    s += line(x + 22, y - 10, x + 22, y + 12, C.dim, 1.2);
    s += line(x + 22, y + 12, x + 14, y + 12, C.dim, 1.2);
    s += '<polygon points="' + (x + 18) + "," + (y + 4) + " " + (x + 26) + "," + (y + 4) + " " + (x + 22) + "," + (y - 3) + '" fill="' + C.dim + '" fill-opacity="0.4"/>';
    s += line(x + 18, y - 3, x + 26, y - 3, C.dim, 1.5);
    return s;
  }

  function opBox(x, y, w, h, title, sub, stroke) {
    var c = stroke || C.mcu;
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#131320" stroke="' + c + '" stroke-width="1.6"/>';
    s += txt(x + w / 2, y + (sub ? h / 2 - 3 : h / 2 + 4), title, 11.5, C.txt, "middle", "600", true);
    if (sub) s += txt(x + w / 2, y + h / 2 + 12, sub, 10.5, C.dim, "middle", "400", true);
    return s;
  }

  function waveGrid(x, y, w, h, cols, rows) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#0c0c14" stroke="' + C.panelBdr + '" stroke-width="1"/>';
    for (var i = 1; i < cols; i++) {
      var lx = x + (w * i) / cols;
      s += line(lx, y, lx, y + h, "#1c1c29", 0.8, "2,3");
    }
    for (var j = 1; j < rows; j++) {
      var ly = y + (h * j) / rows;
      s += line(x, ly, x + w, ly, "#1c1c29", 0.8, "2,3");
    }
    return s;
  }

  function pinNode(x, y, label, side, color) {
    var c = color || C.sig;
    var s = dot(x, y, 3.8, C.bg, c, 2);
    if (label) {
      var dx = side === "left" ? -8 : side === "right" ? 8 : 0;
      var dy = side === "top" ? -9 : side === "bottom" ? 15 : 4;
      var anc = side === "left" ? "end" : side === "right" ? "start" : "middle";
      s += txt(x + dx, y + dy, label, 10.5, C.txt, anc, "600", true);
    }
    return s;
  }

  function arrow(x1, y1, x2, y2, color, w) {
    var c = color || C.sig;
    var sw = w || 1.8;
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var ah = 6.5;
    var p1x = x2 - ah * Math.cos(ang - 0.48);
    var p1y = y2 - ah * Math.sin(ang - 0.48);
    var p2x = x2 - ah * Math.cos(ang + 0.48);
    var p2y = y2 - ah * Math.sin(ang + 0.48);
    return (
      line(x1, y1, x2, y2, c, sw) +
      '<polygon points="' + x2.toFixed(1) + "," + y2.toFixed(1) + " " + p1x.toFixed(1) + "," + p1y.toFixed(1) + " " + p2x.toFixed(1) + "," + p2y.toFixed(1) + '" fill="' + c + '"/>'
    );
  }

  function fuseH(x, y, len, color) {
    var c = color || C.pwr;
    var mid = x + len / 2;
    return (
      line(x, y, mid - 16, y, C.wire, 2) +
      '<rect x="' + (mid - 16) + '" y="' + (y - 7) + '" width="32" height="14" rx="2" fill="#181822" stroke="' + c + '" stroke-width="1.6"/>' +
      '<path d="M ' + (mid - 16) + " " + y + " Q " + (mid - 8) + " " + (y - 7) + " " + mid + " " + y + " T " + (mid + 16) + " " + y + '" fill="none" stroke="' + c + '" stroke-width="1.6"/>' +
      line(mid + 16, y, x + len, y, C.wire, 2)
    );
  }

  function switchNO(x, y, len, color) {
    var c = color || C.sig;
    var mid = x + len / 2;
    return (
      line(x, y, mid - 14, y, C.wire, 2) +
      dot(mid - 14, y, 2.8, C.bg, c, 1.8) +
      dot(mid + 14, y, 2.8, C.bg, c, 1.8) +
      line(mid - 12, y - 2, mid + 11, y - 13, c, 2.2) +
      line(mid + 14, y, x + len, y, C.wire, 2)
    );
  }

  Object.assign(window.NCA_ROBOTICS_SCHEMATICS, {
    // =========================================================================
    // CHAPTER 1: ELECTRONICS FUNDAMENTALS
    // =========================================================================
    rob_ch01_l01: {
      title: "LED Current-Limiting Series Circuit (Ohm's Law)",
      kind: "Circuit Schematic",
      svg: wrap(
        txt(360, 28, "5.0 V vs 3.3 V SERIES LED CURRENT LIMITING", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 370, 238, "5.0 V SUPPLY LOOP (Vf = 2.0 V, Vr = 3.0 V)", C.pwr) +
        // 5V source circle + loop
        '<circle cx="90" cy="162" r="24" fill="#14141f" stroke="' + C.pwr + '" stroke-width="2"/>' +
        txt(90, 159, "+5V", 11, C.pwr, "middle", "700", true) +
        txt(90, 174, "Vs", 10.5, C.dim, "middle", "400", true) +
        line(90, 138, 90, 96, C.pwr, 2) +
        line(90, 96, 154, 96, C.pwr, 2) +
        resistorH(154, 96, 92, C.pwr) +
        txt(200, 80, "R = 330 ohm", 11, C.pwr, "middle", "700", true) +
        txt(200, 118, "Vr = 3.0 V", 10.5, C.dim, "middle", "400", true) +
        line(246, 96, 316, 96, C.sig, 2) +
        arrow(265, 86, 303, 86, C.sig, 1.7) +
        txt(284, 79, "I = 9.1 mA", 10.5, C.sig, "middle", "600", true) +
        line(316, 96, 316, 150, C.sig, 2) +
        led(316, 160, "down", C.err) +
        txt(356, 156, "RED", 10.5, C.err, "middle", "700", true) +
        txt(356, 170, "Vf=2.0V", 10.5, C.dim, "middle", "400", true) +
        line(316, 170, 316, 224, C.ok, 2) +
        line(90, 186, 90, 224, C.ok, 2) +
        line(90, 224, 316, 224, C.ok, 2) +
        gnd(200, 224, C.ok) +
        txt(200, 260, "P(330) = 3.0 * 9.1m = 27.3 mW (&lt; 250 mW)", 10.5, C.dim, "middle", "400", true) +
        dot(140, 96, 3, C.pwr) + dot(260, 96, 3, C.sig) + dot(316, 224, 3, C.ok) +
        // Right panel: E12 table + 3.3V ESP32 comparison bar chart
        panel(412, 42, 282, 128, "5.0 V RESISTOR COMPARISON", C.sig) +
        txt(426, 77, "220 ohm", 11, C.txt, "start", "600", true) +
        '<rect x="492" y="66" width="118" height="14" rx="2" fill="' + C.err + '" fill-opacity="0.75"/>' +
        txt(616, 77, "13.6 mA", 10.5, C.err, "start", "600", true) +
        txt(426, 102, "330 ohm", 11, C.txt, "start", "600", true) +
        '<rect x="492" y="91" width="79" height="14" rx="2" fill="' + C.ok + '" fill-opacity="0.8"/>' +
        txt(578, 102, "9.1 mA", 10.5, C.ok, "start", "600", true) +
        txt(426, 127, "470 ohm", 11, C.txt, "start", "600", true) +
        '<rect x="492" y="116" width="55" height="14" rx="2" fill="' + C.sig + '" fill-opacity="0.8"/>' +
        txt(554, 127, "6.4 mA", 10.5, C.sig, "start", "600", true) +
        txt(426, 154, "Safe limit: &lt; 20 mA (1/4 W part)", 10.5, C.dim, "start", "400", true) +
        line(666, 60, 666, 138, C.err, 1.3, "3,3") +
        txt(666, 154, "20m", 10.5, C.err, "middle", "600", true) +
        // Bottom right: 3.3V ESP32 GPIO schematic
        panel(412, 182, 282, 98, "ESP32 3.3 V GPIO (Vr = 1.3 V)", C.mcu) +
        pinNode(446, 224, "GPIO", "bottom", C.mcu) +
        line(450, 224, 480, 224, C.mcu, 2) +
        resistorH(480, 224, 72, C.pwr) +
        txt(516, 210, "220 ohm", 10.5, C.pwr, "middle", "600", true) +
        line(552, 224, 588, 224, C.sig, 2) +
        led(598, 224, "right", C.ok) +
        line(607, 224, 650, 224, C.ok, 2) +
        gnd(650, 224, C.ok) +
        txt(552, 266, "220: 5.9 mA  |  330: 3.9 mA  |  120: 10.8 mA", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "Formula", value: "I = (Vs - Vf) / R" },
        { label: "330 ohm (5V)", value: "9.1 mA / 27.3 mW" },
        { label: "220 ohm (5V)", value: "13.6 mA / 40.9 mW" },
        { label: "330 ohm (3.3V)", value: "3.9 mA" }
      ],
      caption: "Always subtract LED forward voltage (Vf = 2.0 V) from supply voltage before applying Ohm's law, and verify resistor power dissipation."
    },

    rob_ch01_l02: {
      title: "Loaded Voltage Divider, KVL Loop & KCL Node",
      kind: "Circuit Schematic",
      svg: wrap(
        txt(360, 28, "5.0 V -> 3.33 V DIVIDER: UNLOADED vs 10 kOhm LOAD", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 410, 238, "DIVIDER TOPOLOGY (R1=10k, R2=20k)", C.sig) +
        vcc(140, 96, "+5.0 V Vin", C.pwr) +
        resistorV(140, 96, 64, C.pwr) +
        txt(106, 130, "R1 = 10k", 10.5, C.pwr, "end", "700", true) +
        arrow(160, 104, 160, 144, C.sig, 1.5) +
        txt(168, 128, "I1", 10.5, C.sig, "start", "700", true) +
        // KCL Junction
        dot(140, 168, 4.5, C.sig, C.txt, 1.2) +
        txt(126, 172, "Vout", 10.5, C.sig, "end", "700", true) +
        // R2 branch
        line(140, 160, 140, 168, C.wire, 2) +
        resistorV(140, 168, 72, C.ok) +
        txt(106, 208, "R2 = 20k", 10.5, C.ok, "end", "700", true) +
        gnd(140, 240, C.ok) +
        arrow(160, 184, 160, 224, C.ok, 1.5) +
        txt(168, 208, "I2", 10.5, C.ok, "start", "700", true) +
        // Switch + Load branch
        line(140, 168, 210, 168, C.sig, 2) +
        switchNO(210, 168, 60, C.err) +
        txt(240, 150, "SW LOAD", 10.5, C.err, "middle", "600", true) +
        line(270, 168, 300, 168, C.err, 2) +
        arrow(276, 158, 310, 158, C.err, 1.4) +
        txt(293, 149, "I_load", 10.5, C.err, "middle", "600", true) +
        resistorV(300, 168, 72, C.err) +
        txt(318, 200, "R_load", 10.5, C.err, "start", "700", true) +
        txt(318, 214, "10k / 1M", 10.5, C.dim, "start", "400", true) +
        gnd(300, 240, C.ok) +
        // KVL loop arc inside
        '<path d="M 68 98 C 46 135 46 210 68 242" fill="none" stroke="' + C.mcu + '" stroke-width="1.6" stroke-dasharray="4,3"/>' +
        arrow(64, 236, 70, 244, C.mcu, 1.5) +
        txt(44, 170, "KVL", 10.5, C.mcu, "middle", "700", true) +
        txt(220, 266, "KCL: I1 = I2 + I_load   |   KVL: Vin - V(R1) - Vout = 0", 10.5, C.dim, "middle", "400", true) +
        // Right panel: Output voltage sag chart
        panel(452, 42, 242, 238, "Vout SAG BY LOAD IMPEDANCE", C.err) +
        waveGrid(472, 74, 202, 144, 4, 5) +
        txt(472, 70, "5.0V", 10.5, C.dim, "start", "400", true) +
        line(472, 122, 674, 122, C.ok, 1.3, "3,3") +
        txt(672, 117, "3.33V", 10.5, C.ok, "end", "600", true) +
        // 3 bars
        '<rect x="492" y="122" width="38" height="96" fill="' + C.ok + '" fill-opacity="0.72"/>' +
        txt(511, 234, "Open", 10.5, C.txt, "middle", "600", true) +
        txt(511, 249, "0.17mA", 10.5, C.dim, "middle", "400", true) +
        '<rect x="554" y="123" width="38" height="95" fill="' + C.sig + '" fill-opacity="0.72"/>' +
        txt(573, 115, "3.31V", 10.5, C.sig, "middle", "600", true) +
        txt(573, 234, "1M ADC", 10.5, C.txt, "middle", "600", true) +
        txt(573, 249, "-0.6%", 10.5, C.sig, "middle", "400", true) +
        '<rect x="616" y="160" width="38" height="58" fill="' + C.err + '" fill-opacity="0.78"/>' +
        txt(635, 152, "2.00V", 10.5, C.err, "middle", "700", true) +
        txt(635, 234, "10k", 10.5, C.txt, "middle", "600", true) +
        txt(635, 249, "-40%", 10.5, C.err, "middle", "600", true) +
        txt(573, 269, "R_eq = 20k || 10k = 6.67k", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "Unloaded", value: "3.33 V (0.167 mA)" },
        { label: "1 MOhm ADC", value: "3.31 V (-0.6%)" },
        { label: "10 kOhm load", value: "2.00 V (-40% sag)" }
      ],
      caption: "Use voltage dividers strictly for high-impedance signal sensing (ADC pins), never to power modules or radios."
    },

    rob_ch01_l03: {
      title: "RC Charge Curve (tau = 1.0 s) & Flyback Diode Protection",
      kind: "Dual Schematic + Waveform",
      svg: wrap(
        txt(360, 28, "RC TIMING (10 kOhm * 100 uF) &amp; 1N4007 FLYBACK CLAMP", 12, C.txt, "middle", "700", true) +
        // Left: RC charge curve + mini RC
        panel(24, 42, 332, 238, "RC STEP RESPONSE (tau = R * C = 1.0 s)", C.sig) +
        // Mini RC schematic top
        txt(52, 92, "5V", 10.5, C.pwr, "end", "700", true) +
        resistorH(56, 88, 66, C.pwr) +
        txt(89, 77, "10k", 10.5, C.pwr, "middle", "600", true) +
        dot(140, 88, 3, C.sig) +
        line(122, 88, 178, 88, C.sig, 1.8) +
        txt(186, 92, "Vc(t)", 10.5, C.sig, "start", "600", true) +
        capacitorV(140, 88, 32, C.sig, true) +
        gnd(140, 120, C.ok) +
        txt(272, 76, "Decoupling:", 10.5, C.dim, "middle", "600", true) +
        txt(272, 92, "100nF + 10uF", 10.5, C.ok, "middle", "600", true) +
        // Waveform plot
        waveGrid(60, 144, 270, 108, 5, 4) +
        line(60, 144, 330, 144, C.pwr, 1.2, "3,3") +
        txt(55, 148, "5V", 10.5, C.pwr, "end", "600", true) +
        txt(55, 252, "0V", 10.5, C.dim, "end", "400", true) +
        '<path d="M 60 252 C 74 214 96 192 114 184 C 148 164 176 154 222 149 C 260 146 294 145 330 145" fill="none" stroke="' + C.sig + '" stroke-width="2.6"/>' +
        dot(114, 184, 4, C.ok, C.bg, 1) +
        txt(114, 174, "3.16V", 10.5, C.ok, "middle", "700", true) +
        dot(222, 149, 4, C.sig, C.bg, 1) +
        txt(222, 165, "4.75V", 10.5, C.sig, "middle", "600", true) +
        dot(330, 145, 4, C.pwr, C.bg, 1) +
        txt(312, 165, "4.97V", 10.5, C.pwr, "middle", "600", true) +
        txt(114, 268, "1t (63%)", 10.5, C.ok, "middle", "600", true) +
        txt(222, 268, "3t (95%)", 10.5, C.sig, "middle", "600", true) +
        txt(315, 268, "5t (99%)", 10.5, C.pwr, "middle", "600", true) +
        // Right: Inductive coil + flyback diode
        panel(370, 42, 326, 238, "12 V RELAY COIL + 1N4007 FLYBACK", C.err) +
        vcc(460, 96, "+12V", C.pwr) +
        line(460, 96, 520, 96, C.pwr, 2) +
        dot(460, 96, 3.5, C.pwr) +
        inductor(460, 102, "v", C.pwr) +
        line(460, 96, 460, 102, C.wire, 2) +
        line(460, 150, 460, 162, C.wire, 2) +
        txt(442, 128, "Coil", 10.5, C.pwr, "end", "600", true) +
        // Reverse-parallel 1N4007 diode
        line(520, 96, 520, 116, C.sig, 2) +
        diode(520, 120, "up", C.ok) +
        line(520, 128, 520, 162, C.sig, 2) +
        line(460, 162, 520, 162, C.wire, 2) +
        dot(460, 162, 3.5, C.sig) +
        txt(536, 116, "1N4007", 10.5, C.ok, "start", "700", true) +
        txt(536, 130, "K -> +12V", 10.5, C.dim, "start", "400", true) +
        // Recirculation loop arrow
        '<path d="M 482 146 C 498 146 498 102 482 102" fill="none" stroke="' + C.ok + '" stroke-width="1.6" stroke-dasharray="3,2"/>' +
        arrow(488, 102, 480, 102, C.ok, 1.5) +
        // Switch below
        line(460, 162, 460, 186, C.wire, 2) +
        switchNO(440, 198, 40, C.err) +
        line(460, 186, 440, 198, C.wire, 2) +
        line(480, 198, 480, 224, C.ok, 2) +
        gnd(480, 224, C.ok) +
        // Mini spike comparison inset
        waveGrid(568, 170, 112, 82, 4, 3) +
        line(568, 222, 680, 222, C.dim, 1, "2,2") +
        '<polyline points="572,222 594,222 598,176 604,222 624,222" fill="none" stroke="' + C.err + '" stroke-width="2"/>' +
        '<polyline points="628,222 646,222 648,214 662,222 678,222" fill="none" stroke="' + C.ok + '" stroke-width="2"/>' +
        txt(600, 165, "No diode", 10.5, C.err, "middle", "600", true) +
        txt(654, 206, "12.7V", 10.5, C.ok, "middle", "600", true) +
        txt(624, 268, "Clamped spike", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "tau = R * C", value: "10k * 100uF = 1.0 s" },
        { label: "1t / 3t / 5t", value: "63.2% / 95.0% / 99.3%" },
        { label: "1N4007 Clamp", value: "V_supply + 0.7 V" }
      ],
      caption: "Always orient a flyback diode reverse-parallel across inductive coils (cathode bar to +V) to clamp turn-off spikes safely."
    },

    rob_ch01_l04: {
      title: "Logic-Level N-MOSFET Low-Side Solenoid Switch",
      kind: "Circuit Schematic",
      svg: wrap(
        txt(360, 28, "3.3 V ESP32 GPIO -> 12 V 2.0 A SOLENOID (LOW-SIDE MOSFET)", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 462, 238, "SWITCH SCHEMATIC (AO3400 / IRLZ44N)", C.mcu) +
        // ESP32 block left
        opBox(48, 164, 92, 58, "ESP32", "GPIO (3.3V)", C.mcu) +
        line(140, 193, 166, 193, C.mcu, 2) +
        resistorH(166, 193, 72, C.pwr) +
        txt(202, 178, "R_g 220", 10.5, C.pwr, "middle", "700", true) +
        line(238, 193, 284, 193, C.mcu, 2) +
        // Gate pulldown
        dot(262, 193, 3.8, C.mcu) +
        resistorV(262, 193, 56, C.ok) +
        txt(248, 224, "10k", 10.5, C.ok, "end", "700", true) +
        txt(248, 237, "R_pd", 10.5, C.dim, "end", "400", true) +
        gnd(262, 249, C.ok) +
        // MOSFET centered at (310, 185) -> gate at (286, 193), drain (324, 161), source (324, 209)
        nMosfet(310, 185, C.mcu) +
        txt(348, 180, "Q1 N-MOS", 10.5, C.mcu, "start", "700", true) +
        txt(348, 195, "Vds>=30V", 10.5, C.dim, "start", "400", true) +
        txt(296, 160, "D", 10.5, C.sig, "end", "700", true) +
        txt(296, 222, "S", 10.5, C.ok, "end", "700", true) +
        // Source to GND
        line(324, 209, 324, 249, C.ok, 2.2) +
        gnd(324, 249, C.ok) +
        // Common GND tie
        line(94, 222, 94, 249, C.ok, 1.8) +
        line(94, 249, 262, 249, C.ok, 1.6, "4,3") +
        txt(176, 268, "Common GND tie (3.3V &amp; 12V)", 10.5, C.ok, "middle", "600", true) +
        // Drain up to solenoid + flyback
        vcc(324, 80, "+12V / 2A", C.pwr) +
        dot(324, 80, 3.5, C.pwr) +
        inductor(324, 92, "v", C.pwr) +
        line(324, 80, 324, 92, C.pwr, 2.2) +
        line(324, 140, 324, 161, C.wire, 2.2) +
        txt(306, 118, "Solenoid", 10.5, C.pwr, "end", "600", true) +
        txt(306, 132, "2.0 A", 10.5, C.err, "end", "600", true) +
        // Flyback diode parallel across solenoid
        line(324, 80, 386, 80, C.pwr, 2) +
        line(386, 80, 386, 108, C.ok, 2) +
        diode(386, 116, "up", C.ok) +
        line(386, 124, 386, 152, C.ok, 2) +
        line(324, 152, 386, 152, C.wire, 2) +
        dot(324, 152, 3.5, C.sig) +
        txt(404, 114, "1N5819 /", 10.5, C.ok, "start", "600", true) +
        txt(404, 128, "1N4007", 10.5, C.dim, "start", "400", true) +
        // Right panel: Conduction loss comparison
        panel(504, 42, 190, 238, "P = I^2 * Rds(on) AT 2A", C.err) +
        txt(599, 78, "Logic-Level (0.030 ohm)", 10.5, C.ok, "middle", "600", true) +
        '<rect x="524" y="88" width="16" height="22" rx="2" fill="' + C.ok + '"/>' +
        txt(548, 103, "0.12 W (COOL)", 10.5, C.ok, "start", "700", true) +
        txt(599, 146, "Wrong Part (0.50 ohm)", 10.5, C.err, "middle", "600", true) +
        '<rect x="524" y="156" width="142" height="22" rx="2" fill="' + C.err + '" fill-opacity="0.82"/>' +
        txt(595, 196, "2.00 W (HOT!)", 10.5, C.err, "middle", "700", true) +
        line(520, 214, 678, 214, C.panelBdr, 1) +
        txt(599, 235, "Check Rds(on) @ Vgs=3.3V", 10.5, C.txt, "middle", "600", true) +
        txt(599, 253, "NOT Vgs(th) threshold!", 10.5, C.pwr, "middle", "600", true)
      ),
      legend: [
        { label: "Gate Drive", value: "220 ohm series + 10k pulldown" },
        { label: "Loss @ 0.03 ohm", value: "0.12 W (no heatsink)" },
        { label: "Loss @ 0.50 ohm", value: "2.00 W (overheats)" }
      ],
      caption: "Verify Rds(on) at your actual logic-level gate voltage (3.3 V / 4.5 V), fit a 10 kOhm gate pulldown, and share ground."
    },

    rob_ch01_l05: {
      title: "Breadboard Rails & Multimeter Hookup Rules",
      kind: "Wiring Diagram",
      svg: wrap(
        txt(360, 28, "BREADBOARD SPLIT RAILS &amp; SAFE MULTIMETER PROBING", 12, C.txt, "middle", "700", true) +
        // Top half: breadboard with split rail jumper
        panel(26, 42, 668, 114, "830-POINT SOLDERLESS BREADBOARD (BRIDGE SPLIT POWER RAILS)", C.sig) +
        line(46, 80, 340, 80, C.err, 3) +
        line(382, 80, 674, 80, C.err, 3) +
        '<path d="M 340 80 Q 361 62 382 80" fill="none" stroke="' + C.pwr + '" stroke-width="2.2"/>' +
        txt(361, 74, "JMP", 10.5, C.pwr, "middle", "700", true) +
        txt(62, 74, "+5V", 10.5, C.err, "middle", "700", true) +
        line(46, 94, 340, 94, C.sig, 3) +
        line(382, 94, 674, 94, C.sig, 3) +
        '<path d="M 340 94 Q 361 112 382 94" fill="none" stroke="' + C.sig + '" stroke-width="2.2"/>' +
        txt(62, 108, "GND", 10.5, C.sig, "middle", "700", true) +
        // 5-hole vertical tie strips
        (function () {
          var o = "";
          for (var i = 0; i < 16; i++) {
            var bx = 110 + i * 34;
            if (bx > 330 && bx < 395) continue;
            o += line(bx, 112, bx, 144, C.panelBdr, 1.5);
            for (var j = 0; j < 3; j++) {
              o += dot(bx, 116 + j * 12, 2.5, "#1f1f2d", C.dim, 1);
            }
          }
          return o;
        })() +
        txt(361, 134, "CENTER GAP", 10.5, C.dim, "middle", "600", true) +
        // Bottom: 3 measurement mode panels
        // 1. Voltmeter Parallel
        panel(26, 168, 212, 112, "1. VOLTMETER (PARALLEL)", C.ok) +
        line(52, 214, 210, 214, C.pwr, 2) +
        resistorH(84, 214, 90, C.pwr) +
        txt(129, 200, "326 ohm", 10.5, C.pwr, "middle", "600", true) +
        line(80, 214, 80, 248, C.ok, 1.6) +
        line(178, 214, 178, 248, C.ok, 1.6) +
        line(80, 248, 109, 248, C.ok, 1.6) +
        line(149, 248, 178, 248, C.ok, 1.6) +
        '<circle cx="129" cy="248" r="19" fill="#101a14" stroke="' + C.ok + '" stroke-width="2"/>' +
        txt(129, 252, "V", 12, C.ok, "middle", "700", true) +
        txt(129, 274, "Vr = 2.98V (~10M Z)", 10.5, C.dim, "middle", "400", true) +
        // 2. Ammeter Series
        panel(254, 168, 212, 112, "2. AMMETER (SERIES!)", C.pwr) +
        line(276, 224, 306, 224, C.pwr, 2) +
        '<circle cx="326" cy="224" r="19" fill="#1a160c" stroke="' + C.pwr + '" stroke-width="2"/>' +
        txt(326, 228, "mA", 11, C.pwr, "middle", "700", true) +
        line(345, 224, 376, 224, C.sig, 2) +
        led(388, 224, "right", C.err) +
        line(397, 224, 444, 224, C.ok, 2) +
        txt(360, 260, "9.0 mA measured", 10.5, C.pwr, "middle", "600", true) +
        txt(360, 274, "Return lead to V/ohm!", 10.5, C.err, "middle", "600", true) +
        // 3. Ohm / Continuity Power OFF
        panel(482, 168, 212, 112, "3. OHM / BEEP (PWR OFF)", C.err) +
        line(508, 222, 540, 222, C.dim, 2, "3,2") +
        resistorH(540, 222, 92, C.sig) +
        line(632, 222, 666, 222, C.dim, 2, "3,2") +
        '<circle cx="586" cy="222" r="24" fill="none" stroke="' + C.err + '" stroke-width="1.6" stroke-dasharray="4,3"/>' +
        txt(586, 260, "5% tol: 313.5..346.5", 10.5, C.txt, "middle", "600", true) +
        txt(586, 274, "NEVER probe live rail", 10.5, C.err, "middle", "600", true)
      ),
      legend: [
        { label: "Rail / Actual R", value: "4.94 V / 326 ohm" },
        { label: "Vf + Vr", value: "1.96 V + 2.98 V = 4.94 V" },
        { label: "Amps Jack", value: "Return to V/ohm immediately" }
      ],
      caption: "Measure voltage in parallel, current in series, and resistance/continuity strictly with all power disconnected."
    },

    rob_ch01_l06: {
      title: "ESP32 Active-LOW Button, Debounce & 3-LED Traffic Light",
      kind: "Schematic + Waveform",
      svg: wrap(
        txt(360, 28, "GPIO INPUT_PULLUP, 40 ms DEBOUNCE &amp; NON-BLOCKING LEDs", 12, C.txt, "middle", "700", true) +
        // Left: ESP32 GPIO + Button + 3 LEDs
        panel(24, 42, 336, 238, "ESP32 3.3 V LOGIC + ACTIVE-LOW BUTTON", C.mcu) +
        opBox(42, 84, 86, 152, "ESP32", "3.3V IO", C.mcu) +
        // Button pull-up
        vcc(196, 86, "3.3V", C.pwr) +
        resistorV(196, 86, 42, C.pwr) +
        txt(212, 108, "10k ext /", 10.5, C.pwr, "start", "600", true) +
        txt(212, 121, "45k int", 10.5, C.dim, "start", "400", true) +
        dot(196, 128, 3.5, C.sig) +
        line(128, 128, 196, 128, C.sig, 2) +
        txt(160, 120, "GPIO4", 10.5, C.sig, "middle", "600", true) +
        switchNO(196, 128, 52, C.sig) +
        line(248, 128, 248, 152, C.ok, 2) +
        gnd(248, 152, C.ok) +
        txt(272, 124, "Active", 10.5, C.dim, "start", "600", true) +
        txt(272, 137, "LOW", 10.5, C.sig, "start", "700", true) +
        // 3 LEDs
        line(128, 178, 168, 178, C.err, 2) +
        resistorH(168, 178, 56, C.pwr) +
        led(242, 178, "right", C.err) +
        line(251, 178, 304, 178, C.ok, 1.8) +
        txt(312, 182, "R 4.0s", 10.5, C.err, "start", "600", true) +
        line(128, 206, 168, 206, C.pwr, 2) +
        resistorH(168, 206, 56, C.pwr) +
        led(242, 206, "right", C.pwr) +
        line(251, 206, 304, 206, C.ok, 1.8) +
        txt(312, 210, "Y 1.5s", 10.5, C.pwr, "start", "600", true) +
        line(128, 232, 168, 232, C.ok, 2) +
        resistorH(168, 232, 56, C.pwr) +
        led(242, 232, "right", C.ok) +
        line(251, 232, 304, 232, C.ok, 1.8) +
        txt(312, 236, "G 5.0s", 10.5, C.ok, "start", "600", true) +
        line(304, 178, 304, 246, C.ok, 1.8) +
        gnd(304, 246, C.ok) +
        txt(160, 268, "All LED Rs = 220 ohm", 10.5, C.dim, "middle", "400", true) +
        // Right: Bounce vs Debounce waveform + CMOS threshold band
        panel(374, 42, 322, 238, "BOUNCE (5-20 ms) vs 40 ms DEBOUNCE", C.sig) +
        txt(388, 78, "RAW PIN", 10.5, C.err, "start", "700", true) +
        waveGrid(388, 86, 294, 62, 6, 2) +
        // CMOS grey band
        '<rect x="388" y="102" width="294" height="30" fill="' + C.pwr + '" fill-opacity="0.09"/>' +
        txt(676, 98, "HIGH &gt;2.48V", 10.5, C.sig, "end", "600", true) +
        txt(676, 144, "LOW &lt;0.83V", 10.5, C.dim, "end", "600", true) +
        '<polyline points="388,96 446,96 446,138 456,138 456,96 465,96 465,138 474,138 474,96 484,96 484,138 682,138" fill="none" stroke="' + C.err + '" stroke-width="2.2"/>' +
        // Clean debounced waveform
        txt(388, 178, "DEBOUNCED STATE (stable >= 40 ms)", 10.5, C.ok, "start", "700", true) +
        waveGrid(388, 186, 294, 54, 6, 2) +
        '<rect x="446" y="186" width="110" height="54" fill="' + C.pwr + '" fill-opacity="0.1"/>' +
        txt(501, 200, "40ms wait", 10.5, C.pwr, "middle", "600", true) +
        '<polyline points="388,196 556,196 556,232 682,232" fill="none" stroke="' + C.ok + '" stroke-width="2.6"/>' +
        arrow(556, 248, 556, 234, C.ok, 1.5) +
        txt(536, 266, "(uint32_t)(now - start) >= 40 ms", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "CMOS Thresholds", value: "HIGH >2.48V, LOW <0.83V" },
        { label: "Debounce Window", value: "40 ms stable required" },
        { label: "Traffic Timing", value: "G 5s / Y 1.5s / R 4s" }
      ],
      caption: "Active-LOW buttons with pull-up resistors eliminate floating noise; unsigned millis() subtraction survives 49.7-day rollover."
    },

    // =========================================================================
    // CHAPTER 2: EMBEDDED FIRMWARE
    // =========================================================================
    rob_ch02_l01: {
      title: "8-Bit Register Bitmasks, Pointer Map & Pure C FSM",
      kind: "Architecture Schematic",
      svg: wrap(
        txt(360, 28, "BIT MANIPULATION (0x24 -> 0x25 -> 0x21 -> 0x01) &amp; FSM", 12, C.txt, "middle", "700", true) +
        // Top: 8-bit register cells
        panel(26, 42, 412, 128, "REG *0x3FF44004  START: 0x24 (0b0010_0100)", C.mcu) +
        (function () {
          var bits = [0, 0, 1, 0, 0, 1, 0, 0];
          var labels = ["b7", "b6", "b5", "b4", "b3", "b2", "b1", "b0"];
          var cols = [C.dim, C.dim, C.mcu, C.dim, C.dim, C.err, C.dim, C.ok];
          var s = "";
          for (var i = 0; i < 8; i++) {
            var bx = 46 + i * 46;
            s += '<rect x="' + bx + '" y="76" width="40" height="36" rx="3" fill="' + (bits[i] ? cols[i] : "#14141f") + '" fill-opacity="' + (bits[i] ? "0.26" : "1") + '" stroke="' + cols[i] + '" stroke-width="1.6"/>';
            s += txt(bx + 20, 99, String(bits[i]), 13, C.txt, "middle", "700", true);
            s += txt(bx + 20, 125, labels[i], 10.5, cols[i], "middle", "600", true);
          }
          return s;
        })() +
        txt(156, 146, "^= (1U&lt;&lt;5) LED", 10.5, C.mcu, "middle", "600", true) +
        txt(296, 146, "&amp;= ~(1U&lt;&lt;2)", 10.5, C.err, "middle", "600", true) +
        txt(394, 146, "|= 1U&lt;&lt;0", 10.5, C.ok, "middle", "600", true) +
        txt(232, 162, "0x24 -> 0x25 (set b0) -> 0x21 (clr b2) -> 0x01 (tog b5)", 10.5, C.dim, "middle", "400", true) +
        // Top Right: Pointer memory map
        panel(452, 42, 242, 128, "POINTER &amp; VOLATILE MAP", C.sig) +
        opBox(468, 76, 86, 44, "uint32_t *reg", "0x3FF44004", C.sig) +
        arrow(554, 98, 592, 98, C.sig, 2) +
        opBox(592, 76, 86, 44, "MMIO HW", "0x24 live", C.pwr) +
        txt(573, 142, "volatile prevents -O2", 10.5, C.err, "middle", "600", true) +
        txt(573, 158, "register caching in RAM", 10.5, C.dim, "middle", "400", true) +
        // Bottom: Pure C Host-Tested FSM
        panel(26, 182, 668, 98, "PURE C11 HOST-TESTED DEVICE FSM (ZERO HARDWARE DEPS)", C.ok) +
        '<circle cx="110" cy="234" r="28" fill="#141422" stroke="' + C.sig + '" stroke-width="2.2"/>' +
        txt(110, 238, "IDLE", 11, C.sig, "middle", "700", true) +
        arrow(138, 234, 248, 234, C.ok, 2) +
        txt(193, 224, "EV_ARM", 10.5, C.ok, "middle", "600", true) +
        '<circle cx="280" cy="234" r="30" fill="#141422" stroke="' + C.pwr + '" stroke-width="2.2"/>' +
        txt(280, 238, "ARMED", 11, C.pwr, "middle", "700", true) +
        arrow(310, 234, 418, 234, C.ok, 2) +
        txt(364, 224, "EV_START", 10.5, C.ok, "middle", "600", true) +
        '<circle cx="452" cy="234" r="32" fill="#141422" stroke="' + C.ok + '" stroke-width="2.2"/>' +
        txt(452, 238, "RUN", 11, C.ok, "middle", "700", true) +
        arrow(484, 234, 594, 234, C.err, 2) +
        txt(539, 224, "EV_FAULT", 10.5, C.err, "middle", "700", true) +
        '<circle cx="626" cy="234" r="30" fill="#1f1114" stroke="' + C.err + '" stroke-width="2.2"/>' +
        txt(626, 238, "FAULT", 11, C.err, "middle", "700", true) +
        // Return arc FAULT -> IDLE
        '<path d="M 626 264 Q 368 292 110 264" fill="none" stroke="' + C.dim + '" stroke-width="1.6" stroke-dasharray="4,3"/>' +
        arrow(122, 265, 110, 262, C.dim, 1.5) +
        txt(368, 276, "explicit EV_RESET (only after fault clears)", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "Unsigned Shift", value: "Always use 1U << n" },
        { label: "volatile", value: "Required for MMIO / ISR flags" },
        { label: "Test Build", value: "clang -Wall -Wextra -Werror" }
      ],
      caption: "Use fixed-width unsigned bitmasks, mark hardware/ISR-shared data volatile, and keep core FSM logic pure C for fast host tests."
    },

    rob_ch02_l02: {
      title: "ESP32 Blocking delay() vs Non-Blocking Timer Timeline",
      kind: "Timing Diagram",
      svg: wrap(
        txt(360, 28, "BLOCKING delay() vs vTaskDelay() + esp_timer_get_time()", 12, C.txt, "middle", "700", true) +
        // Top: Blocking
        panel(26, 42, 668, 86, "BAD: BLOCKING delay(500) FREEZES CPU &amp; MISSES EVENTS", C.err) +
        waveGrid(120, 68, 554, 42, 10, 1) +
        txt(110, 93, "CPU", 11, C.err, "end", "700", true) +
        '<rect x="120" y="72" width="220" height="34" rx="3" fill="' + C.err + '" fill-opacity="0.35" stroke="' + C.err + '"/>' +
        txt(230, 93, "STALLED delay(500)", 10.5, C.err, "middle", "700", true) +
        '<rect x="340" y="72" width="44" height="34" rx="3" fill="' + C.ok + '" fill-opacity="0.35" stroke="' + C.ok + '"/>' +
        txt(362, 93, "IO", 10.5, C.ok, "middle", "700", true) +
        '<rect x="384" y="72" width="220" height="34" rx="3" fill="' + C.err + '" fill-opacity="0.35" stroke="' + C.err + '"/>' +
        txt(494, 93, "STALLED delay(500)", 10.5, C.err, "middle", "700", true) +
        arrow(212, 56, 212, 71, C.pwr, 1.8) +
        txt(212, 53, "BTN MISSED!", 10.5, C.pwr, "middle", "700", true) +
        // Middle: Non-blocking timeline
        panel(26, 138, 668, 96, "GOOD: esp_timer_get_time() (64-bit us) + vTaskDelay(10 ms)", C.ok) +
        waveGrid(120, 162, 554, 58, 10, 2) +
        txt(110, 180, "LED1 350ms", 10.5, C.sig, "end", "600", true) +
        '<polyline points="120,185 120,168 232,168 232,185 344,185 344,168 456,168 456,185 568,185 568,168 674,168" fill="none" stroke="' + C.sig + '" stroke-width="2.2"/>' +
        txt(110, 210, "LED2 800ms", 10.5, C.ok, "end", "600", true) +
        '<polyline points="120,214 120,197 376,197 376,214 632,214 632,197 674,197" fill="none" stroke="' + C.ok + '" stroke-width="2.2"/>' +
        txt(396, 230, "Wi-Fi &amp; Watchdog stay serviced cleanly during every yield", 10.5, C.dim, "middle", "400", true) +
        // Bottom: Pin caution strip
        panel(26, 244, 668, 38, "", C.pwr) +
        dot(44, 263, 4.5, C.err) +
        txt(56, 267, "STRAPPING: GPIO 0, 2, 12, 15 (boot/flash V)", 10.5, C.err, "start", "600", true) +
        dot(372, 263, 4.5, C.pwr) +
        txt(384, 267, "INPUT-ONLY: GPIO 34-39 (no internal pull-up)", 10.5, C.pwr, "start", "600", true)
      ),
      legend: [
        { label: "Yield API", value: "vTaskDelay(pdMS_TO_TICKS(10))" },
        { label: "Monotonic Clock", value: "esp_timer_get_time() (64-bit)" },
        { label: "Pin Traps", value: "Strapping 0,2,12,15 | In 34-39" }
      ],
      caption: "ESP-IDF schedules FreeRTOS tasks cooperatively during vTaskDelay() while monotonic microsecond timestamps prevent drift."
    },

    rob_ch02_l03: {
      title: "12-Bit ADC Staircase Quantization & 5 kHz PWM Duty Cycles",
      kind: "Waveform + Transfer Plot",
      svg: wrap(
        txt(360, 28, "12-BIT SAR ADC (0..4095) &amp; 5 kHz PWM (T = 200 us)", 12, C.txt, "middle", "700", true) +
        // Left: ADC staircase
        panel(26, 42, 332, 238, "ADC1 (GPIO 34): 1 LSB = 3.3V / 4096 = 0.806 mV", C.pwr) +
        waveGrid(70, 74, 264, 152, 6, 4) +
        // Ideal ramp dashed
        line(70, 226, 334, 74, C.dim, 1.4, "4,3") +
        // Staircase quantization path
        '<polyline points="70,226 103,226 103,207 136,207 136,188 169,188 169,169 202,169 202,150 235,150 235,131 268,131 268,112 301,112 301,93 334,93" fill="none" stroke="' + C.pwr + '" stroke-width="2.4"/>' +
        dot(202, 150, 4.2, C.sig, C.bg, 1.2) +
        line(202, 150, 202, 226, C.sig, 1, "2,2") +
        txt(196, 134, "1.65V -> 2048", 10.5, C.sig, "end", "700", true) +
        txt(64, 80, "4095", 10.5, C.dim, "end", "400", true) +
        txt(64, 229, "0", 10.5, C.dim, "end", "400", true) +
        txt(70, 244, "0V", 10.5, C.dim, "start", "400", true) +
        txt(334, 244, "3.3V", 10.5, C.dim, "end", "400", true) +
        txt(192, 266, "Avg 16 samples  |  Use ADC1 (not ADC2 w/ Wi-Fi)", 10.5, C.err, "middle", "600", true) +
        // Right: PWM square waves 25%, 50%, 75%
        panel(372, 42, 322, 238, "LEDC 5 kHz PWM (duty = adc_avg >> 2 for 10-bit)", C.ok) +
        // 25%
        txt(386, 86, "25% (50us ON)", 10.5, C.sig, "start", "700", true) +
        waveGrid(386, 94, 290, 34, 6, 1) +
        line(386, 119, 676, 119, C.pwr, 1.1, "3,3") +
        '<polyline points="386,125 386,99 422,99 422,125 531,125 531,99 567,99 567,125 676,125" fill="none" stroke="' + C.sig + '" stroke-width="2.4"/>' +
        // 50%
        txt(386, 146, "50% (100us ON, raw 2048 -> 512)", 10.5, C.ok, "start", "700", true) +
        waveGrid(386, 154, 290, 34, 6, 1) +
        line(386, 171, 676, 171, C.pwr, 1.1, "3,3") +
        '<polyline points="386,185 386,159 458,159 458,185 531,185 531,159 603,159 603,185 676,185" fill="none" stroke="' + C.ok + '" stroke-width="2.4"/>' +
        // 75%
        txt(386, 206, "75% (150us ON)", 10.5, C.pwr, "start", "700", true) +
        waveGrid(386, 214, 290, 34, 6, 1) +
        line(386, 224, 676, 224, C.pwr, 1.1, "3,3") +
        '<polyline points="386,245 386,219 494,219 494,245 531,245 531,219 639,219 639,245 676,245" fill="none" stroke="' + C.pwr + '" stroke-width="2.4"/>' +
        txt(458, 266, "|&lt;--- T = 200 us ---&gt;|", 10.5, C.dim, "middle", "600", true) +
        txt(612, 266, "dashed = V_avg", 10.5, C.pwr, "middle", "400", true)
      ),
      legend: [
        { label: "12-bit LSB", value: "0.806 mV on 3.3 V" },
        { label: "Midpoint", value: "1.65 V -> 2048 raw" },
        { label: "PWM Freq", value: "5 kHz LED / 20 kHz motor" }
      ],
      caption: "ESP32 ADC2 shares hardware with Wi-Fi; always route analog sensors to ADC1 (GPIO 32-39) and average noisy samples."
    },

    rob_ch02_l04: {
      title: "Switch Bounce Spikes & IRAM_ATTR Falling-Edge ISR",
      kind: "Timing + Architecture",
      svg: wrap(
        txt(360, 28, "MECHANICAL BOUNCE vs 10 ms ISR DEBOUNCE LOCKOUT", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 668, 152, "REED SWITCH FALLING-EDGE CAPTURE (50 Hz MAX, 5 ms BOUNCE)", C.sig) +
        waveGrid(46, 68, 628, 86, 12, 2) +
        // 10 ms lockout shaded window
        '<rect x="116" y="68" width="160" height="86" fill="' + C.pwr + '" fill-opacity="0.1"/>' +
        txt(196, 84, "10 ms LOCKOUT", 10.5, C.pwr, "middle", "700", true) +
        // Signal with bounce at 100, 102, 104 ms and clean edge at 120 ms
        '<polyline points="46,96 116,96 116,138 140,138 140,96 154,96 154,138 176,138 176,96 190,96 190,138 446,138 446,96 476,96 476,138 674,138" fill="none" stroke="' + C.sig + '" stroke-width="2.4"/>' +
        // Markers
        arrow(116, 168, 116, 141, C.ok, 1.8) +
        txt(116, 182, "100ms OK #1", 10.5, C.ok, "middle", "700", true) +
        arrow(154, 168, 154, 141, C.err, 1.6) +
        txt(188, 166, "102, 104ms REJ", 10.5, C.err, "middle", "600", true) +
        arrow(190, 168, 190, 141, C.err, 1.6) +
        arrow(476, 168, 476, 141, C.ok, 1.8) +
        txt(476, 182, "120ms OK #2 (dt=20>=10)", 10.5, C.ok, "middle", "700", true) +
        txt(628, 182, "count=2 rej=2", 10.5, C.dim, "middle", "600", true) +
        // Bottom row: deferred ISR architecture
        panel(26, 204, 668, 76, "DEFERRED INTERRUPT PATTERN (NO printf / malloc / delay IN ISR!)", C.mcu) +
        opBox(46, 224, 144, 42, "IRAM_ATTR ISR", "dt >= debounce_us", C.pwr) +
        arrow(190, 245, 250, 245, C.ok, 2) +
        txt(220, 237, "volatile", 10.5, C.ok, "middle", "600", true) +
        opBox(250, 224, 156, 42, "Flag / Queue", "count++, rejected++", C.sig) +
        arrow(406, 245, 466, 245, C.mcu, 2) +
        txt(436, 237, "wake", 10.5, C.mcu, "middle", "600", true) +
        opBox(466, 224, 206, 42, "Main / RTOS Task", "LOG / UI / PID safely", C.ok)
      ),
      legend: [
        { label: "ESP32 Attr", value: "IRAM_ATTR (runs in RAM)" },
        { label: "Forbidden in ISR", value: "printf, malloc, vTaskDelay, I2C" },
        { label: "Lockout Math", value: "(uint32_t)(now - last) >= db" }
      ],
      caption: "Keep ISRs tiny and in IRAM: timestamp the edge, reject chatter inside the lockout window, and defer heavy work to a task."
    },

    rob_ch02_l05: {
      title: "UART, I2C (Open-Drain + Pull-Ups) & SPI Bus Wiring",
      kind: "Bus Topology Schematic",
      svg: wrap(
        txt(360, 28, "SERIAL BUSES: UART (1:1), I2C (0x76 + 4.7k), SPI (FAST)", 12, C.txt, "middle", "700", true) +
        // Panel 1: UART
        panel(22, 42, 214, 238, "UART  115200 8N1 (1:1)", C.sig) +
        opBox(34, 102, 66, 86, "ESP32", "UART", C.mcu) +
        opBox(158, 102, 66, 86, "GPS/", "PC", C.sig) +
        // Crossed TX->RX, RX<-TX
        line(100, 122, 118, 122, C.sig, 2) +
        line(118, 122, 140, 148, C.sig, 2) +
        arrow(140, 148, 158, 148, C.sig, 2) +
        txt(109, 114, "TX", 10.5, C.sig, "middle", "700", true) +
        line(158, 122, 140, 122, C.pwr, 2) +
        line(140, 122, 118, 148, C.pwr, 2) +
        arrow(118, 148, 100, 148, C.pwr, 2) +
        txt(148, 114, "TX", 10.5, C.pwr, "middle", "700", true) +
        line(100, 174, 158, 174, C.ok, 2) +
        txt(129, 166, "GND", 10.5, C.ok, "middle", "600", true) +
        txt(129, 224, "Max: 11.52 kB/s", 10.5, C.txt, "middle", "600", true) +
        txt(129, 242, "No shared clock", 10.5, C.dim, "middle", "400", true) +
        txt(129, 260, "30 B CSV = 0.26%", 10.5, C.ok, "middle", "600", true) +
        // Panel 2: I2C open-drain + pull-ups
        panel(248, 42, 226, 238, "I2C OPEN-DRAIN (100/400k)", C.pwr) +
        vcc(322, 96, "3.3V", C.pwr) +
        vcc(366, 96, "3.3V", C.pwr) +
        resistorV(322, 96, 34, C.pwr) +
        resistorV(366, 96, 34, C.pwr) +
        txt(309, 115, "4.7k", 10.5, C.pwr, "end", "700", true) +
        txt(379, 115, "4.7k", 10.5, C.pwr, "start", "700", true) +
        dot(322, 130, 3.5, C.sig) +
        dot(366, 154, 3.5, C.pwr) +
        line(366, 130, 366, 154, C.pwr, 2) +
        line(366, 130, 366, 154, C.pwr, 2) +
        opBox(260, 114, 52, 66, "MCU", "21/22", C.mcu) +
        line(312, 130, 456, 130, C.sig, 2) +
        line(312, 154, 456, 154, C.pwr, 2) +
        txt(454, 124, "SDA", 10.5, C.sig, "end", "700", true) +
        txt(454, 148, "SCL", 10.5, C.pwr, "end", "700", true) +
        // Two slave sensors on bus
        dot(392, 130, 3, C.sig) + dot(402, 154, 3, C.pwr) +
        line(392, 130, 392, 178, C.sig, 1.6) + line(402, 154, 402, 178, C.pwr, 1.6) +
        opBox(346, 178, 72, 38, "BME280", "0x76", C.ok) +
        dot(442, 130, 3, C.sig) + dot(452, 154, 3, C.pwr) +
        line(442, 130, 442, 224, C.sig, 1.6) + line(452, 154, 452, 224, C.pwr, 1.6) +
        opBox(390, 224, 72, 38, "IMU", "0x68", C.sig) +
        txt(302, 210, "Shared", 10.5, C.dim, "middle", "600", true) +
        txt(302, 226, "7-bit addr", 10.5, C.dim, "middle", "400", true) +
        txt(302, 246, "GND tied", 10.5, C.ok, "middle", "600", true) +
        // Panel 3: SPI
        panel(486, 42, 212, 238, "SPI  PUSH-PULL (1-20MHz+)", C.ok) +
        opBox(498, 96, 60, 114, "ESP32", "Master", C.mcu) +
        opBox(622, 92, 64, 52, "microSD", "Slave 1", C.ok) +
        opBox(622, 162, 64, 52, "TFT/IMU", "Slave 2", C.sig) +
        arrow(558, 110, 622, 110, C.sig, 1.8) + txt(590, 105, "MOSI", 10.5, C.sig, "middle", "600", true) +
        arrow(622, 128, 558, 128, C.ok, 1.8) + txt(590, 123, "MISO", 10.5, C.ok, "middle", "600", true) +
        arrow(558, 146, 622, 146, C.pwr, 1.8) + txt(590, 141, "SCLK", 10.5, C.pwr, "middle", "600", true) +
        line(558, 174, 622, 174, C.err, 1.6) + txt(590, 169, "CS1", 10.5, C.err, "middle", "600", true) +
        line(558, 196, 622, 196, C.mcu, 1.6) + txt(590, 191, "CS2", 10.5, C.mcu, "middle", "600", true) +
        txt(592, 240, "Full-duplex, 1 CS/dev", 10.5, C.txt, "middle", "600", true) +
        txt(592, 258, "Run I2C scan @ boot", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "UART", value: "TX->RX, 115200 8N1 (1:1)" },
        { label: "I2C", value: "SDA=21, SCL=22, 4.7k pull-ups" },
        { label: "SPI", value: "MOSI/MISO/SCLK + CS per slave" }
      ],
      caption: "I2C open-drain lines strictly need external 4.7 kOhm pull-ups at 400 kHz; SPI delivers multi-MHz full-duplex throughput."
    },

    rob_ch02_l06: {
      title: "BLE GATT Control Link & Dead-Man Safe-Cutoff Watchdog",
      kind: "Protocol + Timing",
      svg: wrap(
        txt(360, 28, "FLUTTER BLE GATT &lt;-&gt; ESP32 + 1500 ms DEAD-MAN TIMEOUT", 12, C.txt, "middle", "700", true) +
        // Top: Flutter <-> Radio <-> ESP32
        panel(26, 42, 668, 108, "WIRELESS COMMAND PATH (CLAMPED [-100, +100])", C.mcu) +
        opBox(46, 70, 136, 62, "Flutter App", "BLE GATT Client", C.sig) +
        // Radio waves
        '<path d="M 218 88 Q 228 100 218 112" fill="none" stroke="' + C.sig + '" stroke-width="2"/>' +
        '<path d="M 228 80 Q 244 100 228 120" fill="none" stroke="' + C.sig + '" stroke-width="2"/>' +
        arrow(184, 88, 396, 88, C.ok, 2) +
        txt(290, 81, "WRITE: mode,speed,seq", 10.5, C.ok, "middle", "600", true) +
        arrow(396, 116, 184, 116, C.pwr, 2) +
        txt(290, 131, "NOTIFY: uptime,rssi,state", 10.5, C.pwr, "middle", "600", true) +
        opBox(398, 70, 126, 62, "ESP32 Radio", "Parse + Clamp", C.mcu) +
        arrow(524, 101, 560, 101, C.ok, 2) +
        opBox(562, 70, 114, 62, "Actuator", "PWM / Safe=0", C.ok) +
        // Bottom: Dead-man timeout timeline
        panel(26, 162, 668, 118, "HEARTBEAT LOSS -> SAFE_DEFAULT &amp; EXPONENTIAL BACKOFF", C.err) +
        waveGrid(110, 188, 560, 68, 14, 2) +
        txt(100, 206, "CMD PKTs", 10.5, C.sig, "end", "600", true) +
        // Heartbeat spikes
        arrow(130, 188, 130, 212, C.sig, 2) +
        arrow(176, 188, 176, 212, C.sig, 2) +
        arrow(222, 188, 222, 212, C.sig, 2) +
        // Signal lost gap
        line(240, 198, 370, 198, C.err, 1.8, "4,3") +
        txt(305, 192, "LINK LOST", 10.5, C.err, "middle", "700", true) +
        // Reconnect ticks (backoff)
        line(420, 190, 420, 212, C.pwr, 2) + txt(420, 185, "1s", 10.5, C.pwr, "middle", "600", true) +
        line(470, 190, 470, 212, C.pwr, 2) + txt(470, 185, "2s", 10.5, C.pwr, "middle", "600", true) +
        line(550, 190, 550, 212, C.pwr, 2) + txt(550, 185, "4s", 10.5, C.pwr, "middle", "600", true) +
        line(648, 190, 648, 212, C.pwr, 2) + txt(648, 185, "8..30s", 10.5, C.pwr, "middle", "600", true) +
        // Motor output curve
        txt(100, 242, "SPEED %", 10.5, C.ok, "end", "600", true) +
        '<polyline points="110,252 130,228 370,228 370,252 670,252" fill="none" stroke="' + C.ok + '" stroke-width="2.6"/>' +
        line(222, 222, 370, 222, C.err, 1.6) +
        txt(296, 217, "1500 ms", 10.5, C.err, "middle", "700", true) +
        txt(520, 245, "SAFE_DEFAULT = 0 (requires fresh valid cmd)", 10.5, C.ok, "middle", "600", true)
      ),
      legend: [
        { label: "Dead-Man Timeout", value: "1500 ms -> speed = 0" },
        { label: "Backoff Schedule", value: "1s, 2s, 4s, 8s (cap 30s)" },
        { label: "Validation", value: "Length + clamp [-100, 100]" }
      ],
      caption: "Wireless links always drop eventually; treat command silence past 1.5 s as an immediate stop and back off reconnect retries."
    },

    // =========================================================================
    // CHAPTER 3: REAL-TIME AND INDUSTRIAL FIRMWARE
    // =========================================================================
    rob_ch03_l01: {
      title: "FreeRTOS Preemptive Priority Gantt & Jitter Comparison",
      kind: "RTOS Timing Diagram",
      svg: wrap(
        txt(360, 28, "FreeRTOS PREEMPTIVE SCHEDULING (HIGHER # = HIGHER PRIO)", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 668, 152, "10 ms CONTROL FRAME (100 Hz) WITH PREEMPTION", C.mcu) +
        waveGrid(134, 68, 540, 104, 12, 4) +
        txt(124, 86, "Prio 5 CTRL", 10.5, C.err, "end", "700", true) +
        txt(124, 112, "Prio 4 IMU", 10.5, C.pwr, "end", "700", true) +
        txt(124, 138, "Prio 2 LOG", 10.5, C.sig, "end", "700", true) +
        txt(124, 164, "Prio 0 IDLE", 10.5, C.dim, "end", "600", true) +
        // Tick 0 ms
        '<rect x="134" y="72" width="44" height="19" rx="2" fill="' + C.err + '"/>' +
        '<rect x="178" y="98" width="54" height="19" rx="2" fill="' + C.pwr + '"/>' +
        '<rect x="232" y="124" width="128" height="19" rx="2" fill="' + C.sig + '" fill-opacity="0.8"/>' +
        // Preempted at 10 ms!
        line(360, 68, 360, 174, C.err, 1.3, "3,2") +
        '<rect x="360" y="72" width="44" height="19" rx="2" fill="' + C.err + '"/>' +
        '<rect x="404" y="98" width="54" height="19" rx="2" fill="' + C.pwr + '"/>' +
        '<rect x="458" y="124" width="66" height="19" rx="2" fill="' + C.sig + '" fill-opacity="0.8"/>' +
        '<rect x="524" y="150" width="62" height="19" rx="2" fill="' + C.ok + '" fill-opacity="0.45"/>' +
        // Tick 20 ms
        line(586, 68, 586, 174, C.err, 1.3, "3,2") +
        '<rect x="586" y="72" width="44" height="19" rx="2" fill="' + C.err + '"/>' +
        '<rect x="630" y="98" width="44" height="19" rx="2" fill="' + C.pwr + '"/>' +
        // Preemption arrow
        arrow(360, 122, 360, 94, C.err, 1.6) +
        txt(360, 188, "10.0 ms", 10.5, C.err, "middle", "600", true) +
        txt(134, 188, "0 ms", 10.5, C.dim, "middle", "400", true) +
        txt(586, 188, "20.0 ms", 10.5, C.err, "middle", "600", true) +
        // Bottom: vTaskDelay vs vTaskDelayUntil drift
        panel(26, 204, 668, 76, "vTaskDelay(10) DRIFT vs vTaskDelayUntil(10) GRID LOCK", C.ok) +
        txt(124, 232, "vTaskDelay", 10.5, C.err, "end", "600", true) +
        line(134, 228, 668, 228, C.panelBdr, 1.2) +
        dot(140, 228, 4.5, C.err) + dot(268, 228, 4.5, C.err) + dot(418, 228, 4.5, C.err) + dot(582, 228, 4.5, C.err) +
        txt(342, 219, "11.8 ms (2.5 ms jitter, +18% drift!)", 10.5, C.err, "middle", "600", true) +
        txt(124, 260, "DelayUntil", 10.5, C.ok, "end", "600", true) +
        line(134, 256, 668, 256, C.panelBdr, 1.2) +
        dot(140, 256, 4.5, C.ok) + dot(260, 256, 4.5, C.ok) + dot(380, 256, 4.5, C.ok) + dot(500, 256, 4.5, C.ok) + dot(620, 256, 4.5, C.ok) +
        txt(380, 273, "0, 10, 20, 30, 40 ms  (sub-ms jitter, stack >= 25% free)", 10.5, C.ok, "middle", "600", true)
      ),
      legend: [
        { label: "Priority Rule", value: "Higher # preempts lower #" },
        { label: "vTaskDelay(10)", value: "11-13.5 ms (drifts)" },
        { label: "vTaskDelayUntil", value: "Exact 10.0 ms grid" }
      ],
      caption: "Anchor periodic control loops with vTaskDelayUntil() and monitor uxTaskGetStackHighWaterMark() for >= 25% free stack."
    },

    rob_ch03_l02: {
      title: "Bounded SPSC Ring Buffer & Priority Inheritance",
      kind: "Data Structure + RTOS Timeline",
      svg: wrap(
        txt(360, 28, "BOUNDED RING BUFFER (CAP=8) &amp; MUTEX PRIORITY INHERITANCE", 12, C.txt, "middle", "700", true) +
        // Left: Circular ring buffer of 8 slots
        panel(26, 42, 314, 238, "STATIC RING BUFFER (8 x 16B = 128B)", C.sig) +
        '<circle cx="176" cy="158" r="68" fill="none" stroke="' + C.panelBdr + '" stroke-width="26"/>' +
        (function () {
          var s = "";
          for (var i = 0; i < 8; i++) {
            var a = (i * 45 - 90) * Math.PI / 180;
            var a1 = ((i + 1) * 45 - 90) * Math.PI / 180;
            var x1 = 176 + 55 * Math.cos(a), y1 = 158 + 55 * Math.sin(a);
            var x2 = 176 + 81 * Math.cos(a), y2 = 158 + 81 * Math.sin(a);
            s += line(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), C.bg, 2);
            var am = (a + a1) / 2;
            var tx = 176 + 68 * Math.cos(am), ty = 158 + 68 * Math.sin(am);
            var filled = i < 6;
            if (filled) {
              s += dot(tx.toFixed(1), ty.toFixed(1), 6, C.sig, C.bg, 1);
            }
            s += txt((176 + 91 * Math.cos(am)).toFixed(1), (158 + 91 * Math.sin(am) + 4).toFixed(1), String(i), 10.5, filled ? C.sig : C.dim, "middle", "600", true);
          }
          return s;
        })() +
        txt(176, 154, "FULL=8", 11, C.txt, "middle", "700", true) +
        txt(176, 170, "0 malloc", 10.5, C.ok, "middle", "600", true) +
        arrow(282, 108, 250, 128, C.ok, 1.8) +
        txt(286, 102, "head (W)", 10.5, C.ok, "middle", "600", true) +
        arrow(72, 110, 102, 126, C.pwr, 1.8) +
        txt(72, 102, "tail (R)", 10.5, C.pwr, "middle", "600", true) +
        txt(183, 268, "12 pushed while stalled -> dropped = 4", 10.5, C.err, "middle", "600", true) +
        // Right: Priority Inversion vs Mutex Inheritance
        panel(354, 42, 340, 238, "MUTEX vs BINARY SEMAPHORE (I2C LOCK)", C.err) +
        txt(368, 82, "BINARY SEM (STARVATION!)", 10.5, C.err, "start", "700", true) +
        waveGrid(368, 90, 310, 62, 6, 3) +
        '<rect x="372" y="132" width="44" height="16" fill="' + C.ok + '"/>' +
        txt(394, 144, "L", 10.5, C.bg, "middle", "700", true) +
        '<rect x="416" y="112" width="176" height="16" fill="' + C.pwr + '"/>' +
        txt(504, 124, "MED preempts LOW!", 10.5, C.bg, "middle", "700", true) +
        '<rect x="416" y="92" width="176" height="16" fill="none" stroke="' + C.err + '" stroke-dasharray="3,2"/>' +
        txt(504, 104, "HIGH blocked!", 10.5, C.err, "middle", "700", true) +
        '<rect x="614" y="92" width="54" height="16" fill="' + C.err + '"/>' +
        txt(368, 178, "MUTEX + PRIORITY INHERITANCE", 10.5, C.ok, "start", "700", true) +
        waveGrid(368, 186, 310, 62, 6, 3) +
        '<rect x="372" y="228" width="44" height="16" fill="' + C.ok + '"/>' +
        '<rect x="416" y="188" width="52" height="16" fill="' + C.ok + '" stroke="' + C.txt + '" stroke-width="1"/>' +
        txt(442, 200, "L->H", 10.5, C.bg, "middle", "700", true) +
        arrow(416, 228, 416, 206, C.ok, 1.5) +
        '<rect x="468" y="188" width="60" height="16" fill="' + C.sig + '"/>' +
        txt(498, 200, "HIGH", 10.5, C.bg, "middle", "700", true) +
        '<rect x="528" y="208" width="110" height="16" fill="' + C.pwr + '"/>' +
        txt(583, 220, "MED runs after", 10.5, C.bg, "middle", "700", true) +
        txt(524, 268, "Always use xSemaphoreCreateMutex()", 10.5, C.ok, "middle", "600", true)
      ),
      legend: [
        { label: "Ring Buffer", value: "O(1), static RAM, explicit drops" },
        { label: "Overflow Test", value: "8 kept, 4 dropped" },
        { label: "Resource Lock", value: "Mutex (priority inheritance)" }
      ],
      caption: "Never use a binary semaphore to guard a shared bus; mutex priority inheritance prevents Mars-Pathfinder-style inversion."
    },

    rob_ch03_l03: {
      title: "Hardware Watchdog Countdown & Fail-Safe Latching FSM",
      kind: "Waveform + State Machine",
      svg: wrap(
        txt(360, 28, "TWDT (3000 ms) HEALTH MASK &amp; FAULT_LATCHED SAFETY", 12, C.txt, "middle", "700", true) +
        // Left: Watchdog sawtooth
        panel(26, 42, 390, 238, "WATCHDOG TIMER (kick ONLY when mask == 0x07)", C.pwr) +
        waveGrid(56, 74, 342, 134, 8, 4) +
        line(56, 94, 398, 94, C.err, 1.6, "4,3") +
        txt(394, 87, "3000 ms TRIP!", 10.5, C.err, "end", "700", true) +
        // Normal sawtooth kicks then hang
        '<polyline points="56,208 110,162 110,208 164,162 164,208 218,162 218,208 326,94 326,208 394,208" fill="none" stroke="' + C.pwr + '" stroke-width="2.5"/>' +
        arrow(110, 224, 110, 210, C.ok, 1.6) +
        arrow(164, 224, 164, 210, C.ok, 1.6) +
        arrow(218, 224, 218, 210, C.ok, 1.6) +
        txt(164, 238, "0x07 green stamps", 10.5, C.ok, "middle", "600", true) +
        dot(326, 94, 5, C.err, C.txt, 1.2) +
        txt(272, 126, "SENS miss", 10.5, C.err, "end", "600", true) +
        txt(360, 152, "RESET!", 10.5, C.err, "middle", "700", true) +
        txt(221, 266, "SENS=0x01  |  CTRL=0x02  |  COMMS=0x04  (no timer ISR kick!)", 10.5, C.dim, "middle", "400", true) +
        // Right: Fail-safe state machine
        panel(430, 42, 264, 238, "LATCHING FAIL-SAFE FSM", C.err) +
        opBox(498, 68, 128, 34, "INIT", "log reset_reason", C.sig) +
        arrow(562, 102, 562, 120, C.ok, 2) +
        opBox(498, 120, 128, 34, "HEALTHY", "outputs enabled", C.ok) +
        arrow(562, 154, 562, 172, C.pwr, 2) +
        opBox(498, 172, 128, 34, "DEGRADED", "warn / limit", C.pwr) +
        arrow(562, 206, 562, 224, C.err, 2) +
        opBox(486, 224, 152, 38, "FAULT_LATCHED", "PWM = 0 (latched)", C.err) +
        // Direct jump HEALTHY -> FAULT_LATCHED
        '<path d="M 498 137 C 452 150 452 224 486 242" fill="none" stroke="' + C.err + '" stroke-width="1.8"/>' +
        arrow(480, 239, 488, 243, C.err, 1.5) +
        txt(450, 192, "BOD/", 10.5, C.err, "middle", "600", true) +
        txt(450, 205, "E-Stop", 10.5, C.err, "middle", "600", true) +
        // Manual reset arc
        '<path d="M 638 242 C 678 220 678 152 626 137" fill="none" stroke="' + C.dim + '" stroke-width="1.5" stroke-dasharray="3,2"/>' +
        arrow(634, 139, 626, 136, C.dim, 1.4) +
        txt(676, 190, "clr", 10.5, C.dim, "middle", "600", true)
      ),
      legend: [
        { label: "Health Mask", value: "0x01 | 0x02 | 0x04 = 0x07" },
        { label: "Timeout", value: "1500 ms -> FAULT_LATCHED" },
        { label: "BOD", value: "Reset if 3.3V < 2.4-2.8V" }
      ],
      caption: "Only kick the watchdog when every critical subsystem checks in healthy; latch safety faults with outputs at zero."
    },

    rob_ch03_l04: {
      title: "Differential CAN/TWAI Bus & RS-485 Modbus CRC-16 Frame",
      kind: "Bus + Frame Anatomy",
      svg: wrap(
        txt(360, 28, "CAN_H / CAN_L (120 ohm ENDS = 60 ohm) &amp; MODBUS CRC-16", 12, C.txt, "middle", "700", true) +
        // Top: Differential bus topology
        panel(26, 42, 668, 128, "DIFFERENTIAL TWISTED PAIR (SN65HVD230 / MAX3485)", C.pwr) +
        // Bus wires
        line(72, 86, 648, 86, C.pwr, 2.4) +
        line(72, 114, 648, 114, C.sig, 2.4) +
        txt(638, 79, "CAN_H / A", 10.5, C.pwr, "end", "600", true) +
        txt(638, 129, "CAN_L / B", 10.5, C.sig, "end", "600", true) +
        // Termination resistors at both ends ONLY
        resistorV(72, 80, 40, C.ok) +
        txt(56, 104, "120", 10.5, C.ok, "end", "700", true) +
        resistorV(648, 80, 40, C.ok) +
        txt(662, 104, "120", 10.5, C.ok, "start", "700", true) +
        dot(72, 86, 3.2, C.pwr) + dot(72, 114, 3.2, C.sig) +
        dot(648, 86, 3.2, C.pwr) + dot(648, 114, 3.2, C.sig) +
        // 3 Nodes
        dot(176, 86, 3, C.pwr) + dot(188, 114, 3, C.sig) +
        line(176, 86, 176, 128, C.pwr, 1.5) + line(188, 114, 188, 128, C.sig, 1.5) +
        opBox(128, 128, 110, 32, "Node 1 (End)", "", C.ok) +
        dot(354, 86, 3, C.pwr) + dot(366, 114, 3, C.sig) +
        line(354, 86, 354, 128, C.pwr, 1.5) + line(366, 114, 366, 128, C.sig, 1.5) +
        opBox(300, 128, 120, 32, "Node 2 (No R)", "", C.mcu) +
        dot(528, 86, 3, C.pwr) + dot(540, 114, 3, C.sig) +
        line(528, 86, 528, 128, C.pwr, 1.5) + line(540, 114, 540, 128, C.sig, 1.5) +
        opBox(478, 128, 112, 32, "Node 3 (End)", "", C.ok) +
        txt(360, 68, "Power-OFF check: 120 || 120 = 60 ohm across H/L", 10.5, C.ok, "middle", "600", true) +
        // Bottom: Differential noise wave + Modbus frame
        panel(26, 180, 210, 100, "COMMON-MODE REJECT", C.sig) +
        waveGrid(40, 206, 182, 54, 6, 2) +
        '<polyline points="40,234 62,234 74,214 106,214 118,234 146,234 158,214 190,214 202,234 222,234" fill="none" stroke="' + C.pwr + '" stroke-width="2"/>' +
        '<polyline points="40,234 62,234 74,254 106,254 118,234 146,234 158,254 190,254 202,234 222,234" fill="none" stroke="' + C.sig + '" stroke-width="2"/>' +
        txt(131, 273, "V_diff = A - B cancels EMI", 10.5, C.dim, "middle", "400", true) +
        panel(250, 180, 444, 100, "MODBUS RTU FRAME (CRC-16 POLY 0xA001, INIT 0xFFFF)", C.mcu) +
        opBox(264, 212, 54, 38, "0x01", "Addr", C.sig) +
        opBox(322, 212, 54, 38, "0x03", "Func", C.mcu) +
        opBox(380, 212, 86, 38, "00 00", "Start Reg", C.pwr) +
        opBox(470, 212, 86, 38, "00 02", "Qty (2)", C.pwr) +
        opBox(560, 212, 58, 38, "0xC4", "CRC L", C.ok) +
        opBox(622, 212, 58, 38, "0x0B", "CRC H", C.ok) +
        txt(472, 270, "Computed CRC = 0x0BC4  |  Sent little-endian: C4 0B", 10.5, C.ok, "middle", "600", true)
      ),
      legend: [
        { label: "Termination", value: "Two 120 ohm ends = ~60 ohm" },
        { label: "CAN / TWAI", value: "500 kbps, CRC-15, arbitration" },
        { label: "Modbus CRC-16", value: "0x0BC4 -> 0xC4 0x0B" }
      ],
      caption: "Terminate twisted-pair buses strictly at the two physical ends and verify CRC-16 before acting on any field command."
    },

    rob_ch03_l05: {
      title: "4-Channel Logic Analyzer I2C Decode & SWD/JTAG Probe",
      kind: "Protocol Capture",
      svg: wrap(
        txt(360, 28, "LOGIC ANALYZER (8 MHz ON 400 kHz I2C) &amp; SWD WATCHPOINT", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 488, 238, "PULSEVIEW / SIGROK CAPTURE (20x OVERSAMPLING)", C.sig) +
        waveGrid(98, 70, 396, 152, 12, 4) +
        // Annotation band
        '<rect x="98" y="70" width="44" height="18" fill="' + C.ok + '" fill-opacity="0.25"/>' +
        txt(120, 83, "START", 10.5, C.ok, "middle", "700", true) +
        '<rect x="144" y="70" width="132" height="18" fill="' + C.sig + '" fill-opacity="0.22"/>' +
        txt(210, 83, "ADDR 0x3C W", 10.5, C.sig, "middle", "700", true) +
        '<rect x="278" y="70" width="46" height="18" fill="' + C.err + '" fill-opacity="0.32"/>' +
        txt(301, 83, "NACK", 10.5, C.err, "middle", "700", true) +
        '<rect x="326" y="70" width="120" height="18" fill="' + C.mcu + '" fill-opacity="0.22"/>' +
        txt(386, 83, "DATA 0x00", 10.5, C.mcu, "middle", "700", true) +
        '<rect x="448" y="70" width="46" height="18" fill="' + C.pwr + '" fill-opacity="0.25"/>' +
        txt(471, 83, "STOP", 10.5, C.pwr, "middle", "700", true) +
        // Channel labels
        txt(90, 118, "CH0 SDA", 10.5, C.sig, "end", "700", true) +
        txt(90, 154, "CH1 SCL", 10.5, C.pwr, "end", "700", true) +
        txt(90, 190, "CH2 CS", 10.5, C.mcu, "end", "700", true) +
        txt(90, 218, "CH3 PWM", 10.5, C.ok, "end", "700", true) +
        // CH0 SDA waveform
        '<polyline points="98,104 120,104 120,126 154,126 154,104 188,104 188,126 232,126 232,104 260,104 260,126 280,126 280,104 328,104 328,126 446,126 468,126 468,104 494,104" fill="none" stroke="' + C.sig + '" stroke-width="2.2"/>' +
        // CH1 SCL clock pulses
        '<polyline points="98,140 144,140 144,160 160,160 160,140 176,140 176,160 192,160 192,140 208,140 208,160 224,160 224,140 240,140 240,160 256,160 256,140 272,140 272,160 288,160 288,140 304,140 304,160 320,160 320,140 336,140 336,160 352,160 352,140 368,140 368,160 384,160 384,140 400,140 400,160 416,160 416,140 432,140 432,160 448,160 448,140 494,140" fill="none" stroke="' + C.pwr + '" stroke-width="2"/>' +
        // CH2 CS active-low
        '<polyline points="98,176 128,176 128,196 462,196 462,176 494,176" fill="none" stroke="' + C.mcu + '" stroke-width="2"/>' +
        // CH3 PWM
        '<polyline points="98,224 140,224 140,208 176,208 176,224 220,224 220,208 256,208 256,224 300,224 300,208 336,208 336,224 380,224 380,208 416,208 416,224 460,224 460,208 494,208" fill="none" stroke="' + C.ok + '" stroke-width="2"/>' +
        txt(296, 246, "0x3C [NACK] -> check strap (try 0x3D!)", 10.5, C.err, "middle", "600", true) +
        txt(296, 266, "Rule: sample >= 4x to 10x fastest bus clock", 10.5, C.dim, "middle", "400", true) +
        // Right: SWD / JTAG probe diagram
        panel(528, 42, 166, 238, "SWD / JTAG PROBE", C.mcu) +
        opBox(546, 74, 130, 48, "OpenOCD + GDB", "Host PC", C.mcu) +
        line(578, 122, 578, 174, C.sig, 2) + txt(570, 152, "DIO", 10.5, C.sig, "end", "600", true) +
        line(611, 122, 611, 174, C.pwr, 2) + txt(622, 146, "CLK", 10.5, C.pwr, "start", "600", true) +
        line(644, 122, 644, 174, C.ok, 2) + txt(652, 162, "GND", 10.5, C.ok, "start", "600", true) +
        opBox(546, 174, 130, 48, "Target MCU", "Watchpoint", C.ok) +
        txt(611, 246, "Zero printf drift", 10.5, C.ok, "middle", "600", true) +
        txt(611, 264, "Catches RAM bugs", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "Sample Rate", value: "8 MHz for 400 kHz I2C (20x)" },
        { label: "Decode", value: "NACK points to addr 0x3D" },
        { label: "SWD/JTAG", value: "Live watchpoints, zero drift" }
      ],
      caption: "Use structured logs first, logic analyzers for digital bus decoding, and SWD/JTAG watchpoints to catch silent RAM corruption."
    },

    rob_ch03_l06: {
      title: "4 MB Dual-Slot A/B OTA Flash Map & Rollback CI Flow",
      kind: "Memory Map + Flow",
      svg: wrap(
        txt(360, 28, "4 MB ESP32 A/B OTA PARTITIONS &amp; AUTOMATIC ROLLBACK", 12, C.txt, "middle", "700", true) +
        // Top: Flash Partition map bar
        panel(26, 42, 668, 108, "ESP32 4 MB FLASH LAYOUT (partition.csv)", C.sig) +
        '<rect x="44" y="76" width="52" height="44" rx="2" fill="' + C.dim + '" fill-opacity="0.28" stroke="' + C.dim + '"/>' +
        txt(70, 96, "nvs", 10.5, C.txt, "middle", "700", true) +
        txt(70, 111, "24K", 10.5, C.dim, "middle", "400", true) +
        '<rect x="98" y="76" width="56" height="44" rx="2" fill="' + C.pwr + '" fill-opacity="0.22" stroke="' + C.pwr + '"/>' +
        txt(126, 96, "otadata", 10.5, C.pwr, "middle", "700", true) +
        txt(126, 111, "8K", 10.5, C.dim, "middle", "400", true) +
        '<rect x="156" y="76" width="46" height="44" rx="2" fill="' + C.dim + '" fill-opacity="0.18" stroke="' + C.dim + '"/>' +
        txt(179, 96, "phy", 10.5, C.txt, "middle", "600", true) +
        txt(179, 111, "4K", 10.5, C.dim, "middle", "400", true) +
        // ota_0 active
        '<rect x="206" y="76" width="234" height="44" rx="3" fill="' + C.ok + '" fill-opacity="0.24" stroke="' + C.ok + '" stroke-width="2"/>' +
        txt(323, 96, "ota_0  (1792 KB)  v1.2.0", 11, C.ok, "middle", "700", true) +
        txt(323, 112, "KNOWN GOOD (ACTIVE)", 10.5, C.txt, "middle", "400", true) +
        // ota_1 pending
        '<rect x="444" y="76" width="234" height="44" rx="3" fill="' + C.mcu + '" fill-opacity="0.24" stroke="' + C.mcu + '" stroke-width="2"/>' +
        txt(561, 96, "ota_1  (1792 KB)  v1.3.0", 11, C.mcu, "middle", "700", true) +
        txt(561, 112, "PENDING_VERIFY", 10.5, C.txt, "middle", "400", true) +
        // Address offset ticks + bootloader pointer arrows
        line(44, 120, 44, 128, C.dim, 1.4) +
        line(206, 120, 206, 128, C.ok, 1.4) +
        line(444, 120, 444, 128, C.mcu, 1.4) +
        line(678, 120, 678, 128, C.dim, 1.4) +
        '<path d="M 126 74 Q 210 56 323 74" fill="none" stroke="' + C.ok + '" stroke-width="1.5"/>' +
        arrow(317, 72, 323, 75, C.ok, 1.4) +
        '<path d="M 126 74 Q 340 48 561 74" fill="none" stroke="' + C.mcu + '" stroke-width="1.4" stroke-dasharray="4,3"/>' +
        arrow(554, 72, 561, 75, C.mcu, 1.4) +
        dot(323, 126, 3.2, C.ok) +
        dot(561, 126, 3.2, C.mcu) +
        txt(360, 140, "Bootloader switches via otadata; untouched slot guarantees zero-brick rollback", 10.5, C.dim, "middle", "400", true) +
        // Bottom: CI + OTA Self-test Rollback Flow
        panel(26, 162, 668, 118, "CI BUILD GATE -> SIGNED OTA -> 30 s SELF-TEST -> COMMIT / ROLLBACK", C.mcu) +
        opBox(42, 198, 120, 48, "Host CI Tests", "-Wall -Werror ASan", C.sig) +
        arrow(162, 222, 188, 222, C.sig, 2) +
        opBox(190, 198, 120, 48, "Build + Sign", "SemVer + SHA256", C.mcu) +
        arrow(310, 222, 336, 222, C.mcu, 2) +
        opBox(338, 198, 134, 48, "30 s Self-Test", "Heap + IMU + MQTT", C.pwr) +
        // Pass arrow
        arrow(472, 210, 520, 198, C.ok, 2) +
        opBox(522, 184, 154, 30, "mark_app_valid()", "", C.ok) +
        '<circle cx="662" cy="199" r="7" fill="none" stroke="' + C.ok + '" stroke-width="1.5"/>' +
        '<polyline points="658,199 661,202 666,196" fill="none" stroke="' + C.ok + '" stroke-width="1.6"/>' +
        // Fail rollback arrow
        arrow(472, 234, 520, 246, C.err, 2) +
        opBox(522, 230, 154, 30, "Auto-Rollback -> ota_0", "", C.err) +
        '<path d="M 676 245 Q 690 175 678 100" fill="none" stroke="' + C.err + '" stroke-width="1.2" stroke-dasharray="3,2"/>' +
        txt(162, 268, "Never call mark_valid() on line 1 of app_main()!", 10.5, C.err, "start", "600", true) +
        txt(522, 272, "Requires IDLE &amp; safe battery", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "App Slots", value: "ota_0 & ota_1 (1792 KB each)" },
        { label: "Self-Test Gate", value: "Heap + IMU + MQTT (30 s)" },
        { label: "Version Tag", value: "SemVer + short Git SHA" }
      ],
      caption: "Delay esp_ota_mark_app_valid_cancel_rollback() until real sensor and network checks pass, or a bad config bricks the fleet."
    },

    // =========================================================================
    // CHAPTER 4: PCB DESIGN AND MANUFACTURING
    // =========================================================================
    rob_ch04_l01: {
      title: "12 V -> 5 V -> 3.3 V Power Tree & Buck vs LDO Thermal",
      kind: "Power Architecture",
      svg: wrap(
        txt(360, 28, "POWER TREE (12V -> 5V -> 3.3V) &amp; THERMAL LOSS (500 mA PEAK)", 12, C.txt, "middle", "700", true) +
        // Top: Power tree schematic
        panel(26, 42, 668, 128, "VOLTAGE DOMAINS &amp; INPUT PROTECTION (30-50% MARGIN)", C.pwr) +
        opBox(42, 86, 66, 44, "12V IN", "153mA", C.pwr) +
        line(108, 108, 122, 108, C.pwr, 2) +
        fuseH(122, 108, 50, C.err) +
        txt(147, 94, "Fuse", 10.5, C.err, "middle", "600", true) +
        dot(186, 108, 3.5, C.pwr) +
        line(172, 108, 212, 108, C.pwr, 2) +
        // TVS diode to GND
        line(186, 108, 186, 122, C.err, 1.5) +
        diode(186, 130, "up", C.err) +
        txt(186, 156, "TVS", 10.5, C.err, "middle", "600", true) +
        opBox(214, 86, 114, 44, "5V Buck", "90% eff", C.ok) +
        arrow(328, 108, 362, 108, C.ok, 2) +
        opBox(364, 86, 116, 44, "3.3V Buck", "1.5A rated", C.sig) +
        arrow(480, 108, 514, 108, C.sig, 2) +
        // Load branches
        line(514, 78, 514, 146, C.sig, 2) +
        arrow(514, 80, 536, 80, C.err, 1.8) +
        txt(542, 84, "ESP32 TX: 240 mA", 10.5, C.err, "start", "600", true) +
        arrow(514, 108, 536, 108, C.pwr, 1.8) +
        txt(542, 112, "IMU/CAN: 60 mA", 10.5, C.pwr, "start", "600", true) +
        arrow(514, 136, 536, 136, C.ok, 1.8) +
        txt(542, 140, "LED/Exp: 200 mA", 10.5, C.ok, "start", "600", true) +
        txt(360, 156, "Total Peak: 500 mA (1.65 W)  |  1.5x margin -> 750 mA..1.0 A min", 10.5, C.txt, "middle", "600", true) +
        // Bottom: Thermal loss bar comparison
        panel(26, 180, 668, 100, "HEAT DISSIPATION @ 500 mA LOAD (P_loss)", C.err) +
        txt(44, 212, "LDO 12V -> 3.3V", 10.5, C.err, "start", "700", true) +
        '<rect x="174" y="200" width="400" height="16" rx="2" fill="' + C.err + '" fill-opacity="0.82"/>' +
        txt(584, 212, "4.35 W  SMOKE!", 10.5, C.err, "start", "700", true) +
        txt(44, 238, "LDO  5V -> 3.3V", 10.5, C.pwr, "start", "700", true) +
        '<rect x="174" y="226" width="78" height="16" rx="2" fill="' + C.pwr + '" fill-opacity="0.82"/>' +
        txt(262, 238, "0.85 W  (hot SOT-23)", 10.5, C.pwr, "start", "600", true) +
        txt(44, 264, "Buck 12V -> 3.3V", 10.5, C.ok, "start", "700", true) +
        '<rect x="174" y="252" width="18" height="16" rx="2" fill="' + C.ok + '"/>' +
        txt(202, 264, "0.18 W  (90% eff, COOL)", 10.5, C.ok, "start", "700", true)
      ),
      legend: [
        { label: "Peak 3.3V Load", value: "500 mA (1.65 W)" },
        { label: "LDO 12V->3.3V", value: "4.35 W heat (reject)" },
        { label: "Buck 90% eff", value: "0.18 W loss (153mA in)" }
      ],
      caption: "Size regulators for Wi-Fi TX peaks plus 30-50% margin, and use switching bucks whenever dropping wide voltages."
    },

    rob_ch04_l02: {
      title: "ESP32-WROOM-32 KiCad Carrier Schematic Excerpt",
      kind: "KiCad Schematic",
      svg: wrap(
        txt(360, 28, "ESP32-WROOM-32 CARRIER: RESET, BOOT, DECOUPLING &amp; TPs", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 668, 238, "LEFT-TO-RIGHT FUNCTIONAL SHEET  (ERC: 0 ERRORS)", C.mcu) +
        // PWR_FLAG + decoupling
        vcc(96, 86, "+3V3", C.pwr) +
        '<polygon points="96,86 86,98 96,110 106,98" fill="' + C.ok + '" fill-opacity="0.2" stroke="' + C.ok + '" stroke-width="1.6"/>' +
        txt(96, 126, "PWR_FLAG", 10.5, C.ok, "middle", "600", true) +
        dot(148, 86, 3.2, C.pwr) + dot(196, 86, 3.2, C.pwr) +
        line(96, 86, 264, 86, C.pwr, 2) +
        capacitorV(148, 86, 44, C.sig, false) +
        txt(148, 144, "100nF", 10.5, C.sig, "middle", "600", true) +
        gnd(148, 130, C.ok) +
        capacitorV(196, 86, 44, C.pwr, true) +
        txt(196, 144, "10uF", 10.5, C.pwr, "middle", "600", true) +
        gnd(196, 130, C.ok) +
        // EN RC Reset network
        vcc(112, 182, "3V3", C.pwr) +
        resistorV(112, 182, 42, C.pwr) +
        txt(98, 206, "10k", 10.5, C.pwr, "end", "600", true) +
        dot(112, 224, 3.5, C.sig) +
        line(112, 224, 264, 224, C.sig, 2) +
        txt(224, 217, "EN (CHIP_PU)", 10.5, C.sig, "middle", "600", true) +
        capacitorV(150, 224, 34, C.sig, false) +
        txt(168, 244, "1uF", 10.5, C.sig, "start", "600", true) +
        gnd(150, 258, C.ok) +
        switchNO(72, 224, 40, C.err) +
        txt(52, 228, "RST", 10.5, C.err, "end", "600", true) +
        // ESP32 Module Center
        opBox(266, 76, 166, 188, "ESP32-WROOM-32", "U1  (3.3V)", C.mcu) +
        // NC X marker on unused pin
        line(266, 162, 244, 162, C.dim, 1.5) +
        line(238, 156, 248, 168, C.err, 2) + line(248, 156, 238, 168, C.err, 2) +
        txt(224, 166, "NC", 10.5, C.dim, "end", "600", true) +
        // Right side: IO0 BOOT + UART Header + I2C + Test Points
        line(432, 102, 488, 102, C.ok, 2) +
        txt(460, 95, "IO0", 10.5, C.ok, "middle", "600", true) +
        switchNO(488, 102, 46, C.ok) +
        txt(546, 106, "BOOT -> GND", 10.5, C.ok, "start", "600", true) +
        // UART Header
        line(432, 134, 492, 134, C.sig, 2) +
        line(432, 154, 492, 154, C.pwr, 2) +
        opBox(492, 122, 120, 46, "J1 UART HDR", "TX/RX/3V3/GND", C.sig) +
        // I2C pull-ups
        line(432, 190, 502, 190, C.sig, 2) +
        line(432, 212, 502, 212, C.pwr, 2) +
        resistorV(476, 168, 22, C.pwr) +
        resistorV(502, 168, 44, C.pwr) +
        txt(520, 194, "SDA 4.7k", 10.5, C.sig, "start", "600", true) +
        txt(520, 216, "SCL 4.7k", 10.5, C.pwr, "start", "600", true) +
        // Test points
        pinNode(628, 86, "TP_3V3", "right", C.pwr) +
        pinNode(628, 118, "TP_GND", "right", C.ok) +
        pinNode(628, 190, "TP_SDA", "right", C.sig) +
        pinNode(628, 212, "TP_SCL", "right", C.pwr) +
        // Status LED
        line(432, 246, 470, 246, C.err, 1.8) +
        resistorH(470, 246, 56, C.pwr) +
        led(546, 246, "right", C.err) +
        line(555, 246, 610, 246, C.ok, 1.8) +
        txt(620, 250, "220 ohm", 10.5, C.dim, "start", "400", true)
      ),
      legend: [
        { label: "Decoupling", value: "100 nF + 10 uF @ VDD" },
        { label: "EN Reset", value: "10k pull-up + 1 uF RC" },
        { label: "ERC Hygiene", value: "PWR_FLAG + NC X + TPs" }
      ],
      caption: "Place decoupling caps directly at module supply pins, keep EN RC delay clean, and add test points before routing copper."
    },

    rob_ch04_l03: {
      title: "2-Layer 60x45 mm PCB Cross-Section, Return Path & RF Keep-Out",
      kind: "PCB Stackup Cross-Section",
      svg: wrap(
        txt(360, 28, "2-LAYER 1.6 mm FR-4 (1 oz Cu = 35 um) &amp; ANTENNA KEEP-OUT", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 668, 238, "CROSS-SECTION STACKUP (60 x 45 mm CARRIER, 4x M3 HOLES)", C.ok) +
        // Top solder mask (thin green)
        '<rect x="64" y="106" width="440" height="8" fill="' + C.ok + '" fill-opacity="0.35"/>' +
        // F.Cu copper features (traces + QFN pad)
        '<rect x="92" y="96" width="52" height="14" rx="1" fill="' + C.pwr + '"/>' +
        txt(118, 86, "0.25mm sig", 10.5, C.sig, "middle", "600", true) +
        '<rect x="184" y="92" width="110" height="18" rx="1" fill="' + C.err + '"/>' +
        txt(239, 82, "1.0mm PWR (2A)", 10.5, C.err, "middle", "700", true) +
        '<rect x="336" y="90" width="136" height="20" rx="1" fill="' + C.pwr + '"/>' +
        txt(404, 78, "QFN/Reg GND Pad", 10.5, C.pwr, "middle", "700", true) +
        // FR-4 core dielectric
        '<rect x="64" y="114" width="440" height="84" fill="#1b1c14" stroke="#454a28" stroke-width="1.2"/>' +
        txt(180, 160, "FR-4 DIELECTRIC (1.6 mm)", 11, C.dim, "middle", "600", true) +
        // Thermal via chimneys from QFN pad down to B.Cu GND plane
        '<rect x="358" y="110" width="12" height="92" fill="#2e2412" stroke="' + C.pwr + '" stroke-width="2"/>' +
        '<rect x="398" y="110" width="12" height="92" fill="#2e2412" stroke="' + C.pwr + '" stroke-width="2"/>' +
        '<rect x="438" y="110" width="12" height="92" fill="#2e2412" stroke="' + C.pwr + '" stroke-width="2"/>' +
        // Heat flow arrows down vias
        arrow(364, 124, 364, 186, C.err, 1.5) +
        arrow(404, 124, 404, 186, C.err, 1.5) +
        arrow(444, 124, 444, 186, C.err, 1.5) +
        txt(404, 240, "0.3mm thermal vias (heat -> B.Cu)", 10.5, C.err, "middle", "600", true) +
        // Solid B.Cu GND return plane
        '<rect x="64" y="198" width="440" height="16" fill="' + C.ok + '" fill-opacity="0.72" stroke="' + C.ok + '"/>' +
        arrow(86, 124, 154, 124, C.sig, 1.8) +
        arrow(160, 224, 86, 224, C.ok, 2) +
        txt(222, 228, "Return current mirrors trace", 10.5, C.ok, "start", "700", true) +
        // Dimension bracket for FR-4 thickness
        line(74, 114, 74, 198, C.dim, 1.2, "2,2") +
        arrow(74, 126, 74, 114, C.dim, 1.2) +
        arrow(74, 186, 74, 198, C.dim, 1.2) +
        // Layer callouts left
        txt(56, 108, "F.Cu", 10.5, C.pwr, "end", "700", true) +
        txt(56, 160, "FR-4", 10.5, C.dim, "end", "600", true) +
        txt(56, 210, "B.Cu", 10.5, C.ok, "end", "700", true) +
        // Right: Antenna keep-out overhang zone + RF waves
        '<rect x="504" y="114" width="152" height="84" fill="#181216" stroke="' + C.err + '" stroke-width="1.8" stroke-dasharray="6,4"/>' +
        // Meander PCB antenna trace
        '<polyline points="524,104 524,84 544,84 544,104 564,104 564,84 584,84 584,104 604,104 604,84 624,84" fill="none" stroke="' + C.sig + '" stroke-width="2.4"/>' +
        '<path d="M 636 74 Q 650 86 636 98" fill="none" stroke="' + C.sig + '" stroke-width="1.6"/>' +
        '<path d="M 646 66 Q 666 86 646 106" fill="none" stroke="' + C.sig + '" stroke-width="1.4"/>' +
        txt(580, 74, "PCB Antenna", 10.5, C.sig, "middle", "700", true) +
        // Big X keep-out
        line(516, 124, 644, 188, C.err, 1.5, "4,4") +
        line(644, 124, 516, 188, C.err, 1.5, "4,4") +
        txt(580, 154, "NO COPPER", 11, C.err, "middle", "700", true) +
        txt(580, 170, "ALL LAYERS!", 10.5, C.err, "middle", "600", true) +
        txt(580, 224, "RF Keep-Out", 10.5, C.dim, "middle", "600", true) +
        txt(360, 266, "Solid B.Cu GND minimizes loop area &amp; EMI  |  DRC: 0 errors, 0 unrouted", 10.5, C.dim, "middle", "400", true)
      ),
      legend: [
        { label: "Traces", value: "0.25mm sig / 1.0mm PWR" },
        { label: "B.Cu Plane", value: "Unbroken GND + 0.3mm vias" },
        { label: "RF Antenna", value: "Keep-out across all layers" }
      ],
      caption: "Never pour ground copper beneath an ESP32 PCB antenna; keep B.Cu GND unbroken so return currents mirror outgoing traces."
    },

    rob_ch04_l04: {
      title: "PCB Gerber & Excellon Drill Fabrication Stack",
      kind: "Fabrication Layer Stack",
      svg: wrap(
        txt(360, 28, "RS-274X GERBER LAYERS &amp; EXCELLON DRILL ALIGNMENT", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 462, 238, "GERBER VIEWER ALIGNMENT CHECK (gerbers.zip)", C.sig) +
        // 6 stacked isometric layer plates (top -> bottom)
        (function () {
          var layers = [
            { name: "F.Silkscreen", desc: "Labels &amp; pin-1", col: C.txt, y: 74 },
            { name: "F.Mask", desc: "Pad openings", col: C.ok, y: 106 },
            { name: "F.Cu", desc: "Top copper traces", col: C.pwr, y: 138 },
            { name: "Drill (.drl)", desc: "PTH + NPTH holes", col: C.sig, y: 170 },
            { name: "B.Cu", desc: "Bottom GND pour", col: C.ok, y: 202 },
            { name: "Edge.Cuts", desc: "Closed outline", col: C.err, y: 234 }
          ];
          var s = "";
          for (var i = 0; i < layers.length; i++) {
            var l = layers[i];
            var x0 = 66, w = 230, sk = 28, h = 22;
            var pts = x0 + "," + (l.y + 10) + " " + (x0 + sk) + "," + l.y + " " + (x0 + w) + "," + l.y + " " + (x0 + w - sk) + "," + (l.y + 10);
            s += '<polygon points="' + pts + '" fill="' + l.col + '" fill-opacity="0.16" stroke="' + l.col + '" stroke-width="1.6"/>';
            // Registration holes
            s += dot(x0 + 36, l.y + 5, 2.4, C.bg, l.col, 1.2);
            s += dot(x0 + 186, l.y + 5, 2.4, C.bg, l.col, 1.2);
            s += txt(314, l.y + 9, l.name, 10.5, l.col, "start", "700", true);
            s += txt(404, l.y + 9, l.desc, 10.5, C.dim, "start", "400", true);
          }
          // Vertical alignment guide lines through registration holes
          s += line(102, 74, 102, 244, C.sig, 1, "3,3");
          s += line(252, 74, 252, 244, C.sig, 1, "3,3");
          return s;
        })() +
        txt(256, 268, "Verify ZERO silkscreen ink printed over exposed copper pads", 10.5, C.pwr, "middle", "600", true) +
        // Right: DFM Rules card
        panel(502, 42, 192, 238, "2-LAYER FAB DFM LIMITS", C.pwr) +
        txt(516, 82, "Trace / Space:", 10.5, C.dim, "start", "600", true) +
        txt(516, 98, ">= 0.127mm (5 mil)", 10.5, C.ok, "start", "700", true) +
        txt(516, 122, "Min Via Drill:", 10.5, C.dim, "start", "600", true) +
        txt(516, 138, ">= 0.30mm (0.6 pad)", 10.5, C.sig, "start", "700", true) +
        txt(516, 162, "Copper-to-Edge:", 10.5, C.dim, "start", "600", true) +
        txt(516, 178, ">= 0.30 - 0.50mm", 10.5, C.pwr, "start", "700", true) +
        line(516, 196, 680, 196, C.panelBdr, 1) +
        txt(516, 218, "PCBA Extras:", 10.5, C.dim, "start", "600", true) +
        txt(516, 236, "BOM.csv (MPN/LCSC)", 10.5, C.txt, "start", "400", true) +
        txt(516, 252, "CPL.csv (X/Y/Rot)", 10.5, C.txt, "start", "400", true) +
        txt(516, 268, "HASL / ENIG notes", 10.5, C.ok, "start", "600", true)
      ),
      legend: [
        { label: "Outline Layer", value: "Closed Edge.Cuts polygon" },
        { label: "Drills", value: "Separate PTH &amp; NPTH .drl" },
        { label: "Fab Proof", value: "Re-open zip in gerbview" }
      ],
      caption: "Always inspect the exported Gerber zip inside an independent viewer to catch missing Edge.Cuts, rotations, or mask bugs."
    },

    rob_ch04_l05: {
      title: "Rail-First PCB Bring-Up & Test-Point Checklist",
      kind: "Bring-Up Test Map",
      svg: wrap(
        txt(360, 28, "RAIL-FIRST BRING-UP (SN-001): PWR-OFF OHMS -> CC SUPPLY", 12, C.txt, "middle", "700", true) +
        panel(26, 42, 668, 152, "PROGRESSIVE POWER-UP SEQUENCE (NEVER PLUG A 5 A WALL BRICK FIRST!)", C.ok) +
        // Bench CC supply -> rails -> MCU -> load
        opBox(40, 88, 108, 54, "CC SUPPLY", "12.0V / 0.10A", C.pwr) +
        arrow(148, 115, 178, 115, C.pwr, 2) +
        pinNode(184, 115, "TP_12V", "top", C.pwr) +
        txt(184, 138, "11.98V", 10.5, C.ok, "middle", "600", true) +
        arrow(190, 115, 224, 115, C.ok, 2) +
        opBox(226, 94, 72, 42, "5V Buck", "4mA idle", C.ok) +
        arrow(298, 115, 328, 115, C.ok, 2) +
        pinNode(334, 115, "TP_5V", "top", C.ok) +
        txt(334, 138, "5.02V", 10.5, C.ok, "middle", "600", true) +
        arrow(340, 115, 374, 115, C.sig, 2) +
        opBox(376, 94, 72, 42, "3.3V", "Reg", C.sig) +
        arrow(448, 115, 478, 115, C.sig, 2) +
        pinNode(484, 115, "TP_3V3", "top", C.sig) +
        txt(484, 138, "3.31V", 10.5, C.ok, "middle", "600", true) +
        arrow(490, 115, 524, 115, C.mcu, 2) +
        opBox(526, 88, 86, 54, "ESP32", "48mA idle", C.mcu) +
        arrow(612, 115, 636, 115, C.err, 1.8) +
        opBox(638, 94, 46, 42, "LOAD", "Last", C.err) +
        // PWR OFF Ohm checks
        line(184, 148, 184, 166, C.err, 1.4, "3,2") +
        txt(184, 179, "GND-12V &gt;10k", 10.5, C.err, "middle", "600", true) +
        line(484, 148, 484, 166, C.err, 1.4, "3,2") +
        txt(484, 179, "GND-3V3 &gt;2k", 10.5, C.err, "middle", "600", true) +
        // Bottom 4-step gate boxes
        opBox(26, 206, 156, 70, "STEP 1: PWR OFF", "Visual + Ohm check", C.err) +
        arrow(182, 241, 196, 241, C.dim, 1.8) +
        opBox(198, 206, 156, 70, "STEP 2: CC 100mA", "TP rails +-5%, heat", C.pwr) +
        arrow(354, 241, 368, 241, C.dim, 1.8) +
        opBox(370, 206, 156, 70, "STEP 3: 500mA", "Blink, UART, I2C scan", C.sig) +
        arrow(526, 241, 540, 241, C.dim, 1.8) +
        opBox(542, 206, 152, 70, "STEP 4: LOAD", "Unloaded actuators", C.ok)
      ),
      legend: [
        { label: "PWR-OFF Ohms", value: "12V >10k, 3.3V >2k" },
        { label: "First Power", value: "12.0 V / 0.10 A CC limit" },
        { label: "Measured TPs", value: "11.98V / 5.02V / 3.31V" }
      ],
      caption: "Verify zero dead shorts with power OFF and clamp initial current to 100 mA before attaching expensive MCUs or motors."
    },

    rob_ch04_l06: {
      title: "Rev A Errata -> Bodge Wire Rework -> Rev B Clean PCB",
      kind: "Rework Comparison",
      svg: wrap(
        txt(360, 28, "ERR-01 (TX/TX SWAP) &amp; ERR-02 (I2C PULL-UPS): REV A -> REV B", 12, C.txt, "middle", "700", true) +
        // Column 1: Rev A Errata
        panel(22, 42, 212, 238, "1. REV A ERRATA (FAIL)", C.err) +
        opBox(36, 92, 62, 76, "MCU", "TX/RX", C.mcu) +
        opBox(158, 92, 62, 76, "HDR", "TX/RX", C.sig) +
        line(98, 114, 158, 114, C.err, 2.4) +
        line(98, 146, 158, 146, C.err, 2.4) +
        txt(128, 106, "TX-TX!", 10.5, C.err, "middle", "700", true) +
        txt(128, 162, "RX-RX!", 10.5, C.err, "middle", "700", true) +
        txt(128, 206, "ERR-01: Flash silent", 10.5, C.err, "middle", "600", true) +
        txt(128, 228, "ERR-02: Missing 4.7k", 10.5, C.pwr, "middle", "600", true) +
        txt(128, 246, "on 400kHz I2C bus", 10.5, C.dim, "middle", "400", true) +
        // Arrow 1->2
        arrow(234, 150, 250, 150, C.pwr, 2.2) +
        // Column 2: Bodge Wire Rework
        panel(252, 42, 216, 238, "2. REV A BODGE (PROVEN)", C.pwr) +
        opBox(266, 92, 62, 76, "MCU", "TX/RX", C.mcu) +
        opBox(392, 92, 62, 76, "HDR", "TX/RX", C.sig) +
        // Cut original traces with red X
        line(328, 114, 392, 114, C.dim, 1.4, "3,2") +
        line(328, 146, 392, 146, C.dim, 1.4, "3,2") +
        line(354, 108, 366, 120, C.err, 2.2) + line(366, 108, 354, 120, C.err, 2.2) +
        line(354, 140, 366, 152, C.err, 2.2) + line(366, 140, 354, 152, C.err, 2.2) +
        // 30 AWG Kynar cross bodge wires
        '<path d="M 332 114 C 344 76 376 184 388 146" fill="none" stroke="' + C.pwr + '" stroke-width="2.2"/>' +
        '<path d="M 332 146 C 346 184 374 76 388 114" fill="none" stroke="' + C.sig + '" stroke-width="2.2"/>' +
        txt(360, 198, "30 AWG Kynar + Kapton", 10.5, C.pwr, "middle", "600", true) +
        txt(360, 222, "Dead-bug 0603 4.7k", 10.5, C.ok, "middle", "600", true) +
        txt(360, 240, "OK: 921k + 1000/1000", 10.5, C.ok, "middle", "600", true) +
        // Arrow 2->3
        arrow(468, 150, 484, 150, C.ok, 2.2) +
        // Column 3: Rev B Clean PCB
        panel(486, 42, 212, 238, "3. REV B CLEAN (PASS)", C.ok) +
        opBox(500, 92, 62, 76, "MCU", "TX/RX", C.mcu) +
        opBox(622, 92, 62, 76, "HDR", "RX/TX", C.ok) +
        arrow(562, 114, 622, 114, C.ok, 2.2) +
        arrow(622, 146, 562, 146, C.sig, 2.2) +
        txt(592, 106, "TX->RX", 10.5, C.ok, "middle", "700", true) +
        txt(592, 162, "RX&lt;-TX", 10.5, C.sig, "middle", "700", true) +
        txt(592, 204, "R14/R15 added (I2C)", 10.5, C.ok, "middle", "600", true) +
        txt(592, 226, "Silk: Rev B + Date", 10.5, C.txt, "middle", "600", true) +
        txt(592, 246, "ERC=0 DRC=0 hw-v1.1", 10.5, C.ok, "middle", "700", true)
      ),
      legend: [
        { label: "ERR-01", value: "TX-TX -> crossed bodge -> swap" },
        { label: "ERR-02", value: "0603 4.7k -> R14/R15 footprints" },
        { label: "Git Tag", value: "hw-v1.1-revB + changelog" }
      ],
      caption: "Always cut and physically verify bodge reworks on Rev A before batching every confirmed fix into one clean Rev B spin."
    }
  });
})();
