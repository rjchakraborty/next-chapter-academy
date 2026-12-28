/* Next Chapter Robotics A2UI Visual Explainer Pack: Chapters 09-12 (22 lessons)
 * Dark obsidian illustrated SVG explainers anchored to everyday analogies.
 * Zero external URLs (SVG xmlns only), zero em dashes, text >= 10.5px.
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

  function pill(x, y, w, h, text, stroke, fill, textColor, fs) {
    var sz = fs || 11;
    return (
      '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + sz * 0.36) +
      '" text-anchor="middle" font-size="' + sz + '" font-weight="600" fill="' + textColor + '">' +
      escText(text) + '</text></g>'
    );
  }

  function card(x, y, w, h, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="12" fill="#13161d" stroke="' + (stroke || "#282d3a") + '" stroke-width="1"/>';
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

  /* ======================================================================
   * 9.1 rob_ch09_l01: Pinhole box camera & barrel distortion calibration
   * ====================================================================== */
  function renderR09L01(data) {
    var mode = (data && data.mode) || "barrel";
    var out = svgOpen("Pinhole box camera and lens distortion calibration");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (mode === "pinhole" ? "Ideal Cardboard Pinhole Box" : (mode === "barrel" ? "Wide-Angle Lens: Barrel Bend" : "After Checkerboard Calibration")) +
      '</text>';
    out += pill(500, 14, 196, 24,
      mode === "pinhole" ? "Zero lens warp" : (mode === "barrel" ? "RMS 1.15 px (skewed)" : "RMS 0.34 px (straight)"),
      mode === "barrel" ? "rgba(248,113,113,0.5)" : (mode === "pinhole" ? "rgba(96,165,250,0.5)" : "rgba(74,222,128,0.5)"),
      mode === "barrel" ? "rgba(248,113,113,0.14)" : (mode === "pinhole" ? "rgba(96,165,250,0.14)" : "rgba(74,222,128,0.14)"),
      mode === "barrel" ? "#f87171" : (mode === "pinhole" ? "#60a5fa" : "#4ade80"), 11);

    /* Left: shoebox pinhole projection */
    out += card(26, 48, 372, 200);
    /* Standing target object */
    out += '<line x1="78" y1="84" x2="78" y2="206" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>';
    out += '<circle cx="78" cy="74" r="9" fill="#fbbf24" fill-opacity="0.25" stroke="#fbbf24" stroke-width="1.8"/>';
    out += '<text x="78" y="226" text-anchor="middle" font-size="11" fill="#a1a1aa">Real object</text>';

    /* Shoebox */
    out += '<rect x="192" y="76" width="164" height="132" rx="6" fill="#181c26" stroke="#475569" stroke-width="2"/>';
    out += '<circle cx="192" cy="142" r="5" fill="#09090d" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<line x1="340" y1="86" x2="340" y2="198" stroke="#94a3b8" stroke-width="2"/>';
    /* Light rays through pinhole */
    out += '<line x1="78" y1="74" x2="340" y2="188" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4 3"/>';
    out += '<line x1="78" y1="206" x2="340" y2="96" stroke="#60a5fa" stroke-width="1.3" stroke-dasharray="4 3"/>';
    /* Inverted projection */
    out += '<line x1="340" y1="96" x2="340" y2="188" stroke="#4ade80" stroke-width="3"/>';
    out += '<text x="274" y="68" text-anchor="middle" font-size="11" fill="#e4e4e7">Camera box (fx, fy, cx, cy)</text>';
    out += '<text x="274" y="226" text-anchor="middle" font-size="11" fill="#a1a1aa">Upside-down tracing paper</text>';
    out += '<text x="192" y="241" text-anchor="middle" font-size="10.5" fill="#60a5fa">pinhole / lens</text>';

    /* Right: checkerboard grid view */
    out += card(414, 48, 282, 200);
    out += '<text x="555" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e4e4e7">' +
      (mode === "barrel" ? "Bulging Tile Edges (Uncalibrated)" : (mode === "calibrated" ? "Straightened Grid (Undistorted)" : "Ideal Flat Grid (No Glass)")) +
      '</text>';
    var gx = 465, gy = 84, gw = 180, gh = 132;
    if (mode === "barrel") {
      for (var r = 0; r <= 4; r++) {
        var y = gy + r * (gh / 4);
        var bend = (r - 2) * 10;
        out += '<path d="M' + gx + ',' + y + ' Q' + (gx + gw / 2) + ',' + (y + bend) + ' ' + (gx + gw) + ',' + y + '" fill="none" stroke="#f87171" stroke-width="2"/>';
      }
      for (var c = 0; c <= 4; c++) {
        var x = gx + c * (gw / 4);
        var cb = (c - 2) * 11;
        out += '<path d="M' + x + ',' + gy + ' Q' + (x + cb) + ',' + (gy + gh / 2) + ' ' + x + ',' + (gy + gh) + '" fill="none" stroke="#f87171" stroke-width="2"/>';
      }
      out += '<text x="555" y="236" text-anchor="middle" font-size="11" fill="#f87171">200 mm crate reads 175 mm at edge</text>';
    } else {
      var lc = mode === "calibrated" ? "#4ade80" : "#60a5fa";
      for (var r2 = 0; r2 <= 4; r2++) {
        var y2 = gy + r2 * (gh / 4);
        out += '<line x1="' + gx + '" y1="' + y2 + '" x2="' + (gx + gw) + '" y2="' + y2 + '" stroke="' + lc + '" stroke-width="2"/>';
      }
      for (var c2 = 0; c2 <= 4; c2++) {
        var x2 = gx + c2 * (gw / 4);
        out += '<line x1="' + x2 + '" y1="' + gy + '" x2="' + x2 + '" y2="' + (gy + gh) + '" stroke="' + lc + '" stroke-width="2"/>';
      }
      out += '<text x="555" y="236" text-anchor="middle" font-size="11" fill="' + lc + '">' +
        (mode === "calibrated" ? "Corner snaps within 0.4 px" : "Exact similar triangles") + '</text>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 9.2 rob_ch09_l02: Traffic inspector net (Precision vs Recall)
   * ====================================================================== */
  function renderR09L02(data) {
    var mode = (data && data.mode) || "recall";
    var isRecall = mode === "recall";
    var out = svgOpen("Helmet traffic inspector precision versus recall analogy");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isRecall ? "Low Threshold (0.25): Catch Nearly Everyone" : "High Threshold (0.65): Strict Challan Gate") + '</text>';
    out += pill(500, 14, 196, 24,
      isRecall ? "Recall 96% · Prec 80%" : "Recall 82% · Prec 95%",
      isRecall ? "rgba(251,191,36,0.5)" : "rgba(74,222,128,0.5)",
      isRecall ? "rgba(251,191,36,0.14)" : "rgba(74,222,128,0.14)",
      isRecall ? "#fbbf24" : "#4ade80", 11);

    out += card(26, 48, 396, 200);
    out += '<text x="44" y="70" font-size="11" font-weight="600" fill="#a1a1aa">250 real missing-helmet defects + 300 safe caps/turbans</text>';
    /* Visual dots representing caught/missed/false alarms */
    var netX = isRecall ? 46 : 150;
    var netW = isRecall ? 320 : 196;
    out += '<rect x="' + netX + '" y="84" width="' + netW + '" height="118" rx="10" fill="rgba(96,165,250,0.08)" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6 4"/>';
    out += '<text x="' + (netX + netW / 2) + '" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">Detector Net (conf &gt;= ' + (isRecall ? "0.25" : "0.65") + ')</text>';

    /* Real defects (green inside net, red outside net) */
    var tpCount = isRecall ? 12 : 9;
    for (var i = 0; i < 14; i++) {
      var col = i % 7, row = Math.floor(i / 7);
      var dx = (i < tpCount) ? (netX + 26 + col * 24) : (isRecall ? 386 : 74 + (i - tpCount) * 18);
      var dy = 128 + row * 28;
      if (i >= tpCount) {
        dx = isRecall ? 388 : 66 + (i - tpCount) * 20;
        dy = 136 + (i % 2) * 24;
      }
      out += '<circle cx="' + dx + '" cy="' + dy + '" r="7" fill="' + (i < tpCount ? "#4ade80" : "#f87171") + '"/>';
    }
    /* False positives inside net (amber squares) */
    var fpDraw = isRecall ? 5 : 1;
    for (var f = 0; f < fpDraw; f++) {
      out += '<rect x="' + (netX + netW - 34 - (f % 3) * 22) + '" y="' + (120 + Math.floor(f / 3) * 26) + '" width="13" height="13" rx="3" fill="#fbbf24"/>';
    }
    /* Legend */
    out += '<circle cx="52" cy="224" r="5.5" fill="#4ade80"/><text x="64" y="228" font-size="10.8" fill="#e4e4e7">TP caught</text>';
    out += '<circle cx="152" cy="224" r="5.5" fill="#f87171"/><text x="164" y="228" font-size="10.8" fill="#e4e4e7">FN missed</text>';
    out += '<rect x="252" y="218" width="11" height="11" rx="2" fill="#fbbf24"/><text x="270" y="228" font-size="10.8" fill="#e4e4e7">FP false alarm</text>';

    /* Right summary bars */
    out += card(438, 48, 258, 200);
    out += '<text x="456" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Best Robot Match</text>';
    out += '<text x="456" y="98" font-size="11" fill="#a1a1aa">Precision: TP / (TP + FP)</text>';
    out += '<rect x="456" y="106" width="218" height="14" rx="4" fill="#1e2430"/>';
    out += '<rect x="456" y="106" width="' + (isRecall ? 174 : 206) + '" height="14" rx="4" fill="#60a5fa"/>';
    out += '<text x="456" y="142" font-size="11" fill="#a1a1aa">Recall: TP / (TP + FN)</text>';
    out += '<rect x="456" y="150" width="218" height="14" rx="4" fill="#1e2430"/>';
    out += '<rect x="456" y="150" width="' + (isRecall ? 209 : 178) + '" height="14" rx="4" fill="#4ade80"/>';
    out += '<line x1="456" y1="180" x2="674" y2="180" stroke="#282d3a"/>';
    out += '<text x="456" y="201" font-size="11" font-weight="600" fill="' + (isRecall ? "#fbbf24" : "#4ade80") + '">' +
      (isRecall ? "Hazard alert: 10 FN (safe)" : "Reject arm: 12 FP (clean)") + '</text>';
    out += '<text x="456" y="220" font-size="10.8" fill="#a1a1aa">' +
      (isRecall ? "Split video by session, never random!" : "Fewer wasted gripper picks.") + '</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 9.3 rob_ch09_l03: Stereo twin eyes & quadratic Z^2 depth error
   * ====================================================================== */
  function renderR09L03(data) {
    var z = parseFloat((data && data.rangeM) || 2);
    if (isNaN(z) || z < 1) z = 1;
    if (z > 4) z = 4;
    var errCm = (z * z / 36.0) * 0.5 * 100.0; /* fx=600, B=0.06m, dd=0.5px */
    var objX = 110 + (z / 4.0) * 285;
    var out = svgOpen("Stereo camera baseline and quadratic depth noise");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">Twin Eyes Measuring a Chai Cup at ' + z.toFixed(1) + ' m</text>';
    out += pill(496, 14, 200, 24,
      "Depth noise: +/-" + errCm.toFixed(1) + " cm",
      errCm > 10 ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      errCm > 10 ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      errCm > 10 ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 412, 200);
    /* Left & right camera eyes */
    out += '<rect x="52" y="98" width="24" height="24" rx="6" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<rect x="52" y="172" width="24" height="24" rx="6" fill="#1e293b" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<line x1="64" y1="122" x2="64" y2="172" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>';
    out += '<text x="48" y="151" text-anchor="end" font-size="10.5" fill="#60a5fa">B</text>';
    /* Sight lines */
    out += '<line x1="76" y1="110" x2="' + objX.toFixed(1) + '" y2="147" stroke="#60a5fa" stroke-width="1.6"/>';
    out += '<line x1="76" y1="184" x2="' + objX.toFixed(1) + '" y2="147" stroke="#60a5fa" stroke-width="1.6"/>';
    /* Uncertainty band grows as Z^2 */
    var bandW = Math.max(8, Math.min(72, errCm * 2.8));
    out += '<rect x="' + (objX - bandW / 2).toFixed(1) + '" y="118" width="' + bandW.toFixed(1) + '" height="58" rx="6" fill="' + (errCm > 10 ? "rgba(248,113,113,0.18)" : "rgba(74,222,128,0.18)") + '" stroke="' + (errCm > 10 ? "#f87171" : "#4ade80") + '" stroke-width="1.3"/>';
    out += '<circle cx="' + objX.toFixed(1) + '" cy="147" r="9" fill="#fbbf24"/>';
    out += '<text x="' + objX.toFixed(1) + '" y="198" text-anchor="middle" font-size="11" fill="#e4e4e7">Z = ' + z.toFixed(1) + ' m</text>';
    out += '<text x="232" y="232" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Baseline B = 60 mm · fx = 600 px · 0.5 px noise</text>';

    /* Right: Quadratic curve */
    out += card(454, 48, 242, 200);
    out += '<text x="472" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Why Error Jumps as Z^2</text>';
    var ranges = [1, 2, 3, 4];
    for (var i = 0; i < ranges.length; i++) {
      var r = ranges[i];
      var e = (r * r / 36.0) * 0.5 * 100.0;
      var bw = Math.min(140, e * 6.0);
      var by = 92 + i * 32;
      var active = Math.abs(r - z) < 0.2;
      out += '<text x="472" y="' + (by + 12) + '" font-size="10.8" fill="' + (active ? "#e4e4e7" : "#a1a1aa") + '">' + r + ' m</text>';
      out += '<rect x="504" y="' + by + '" width="' + bw.toFixed(1) + '" height="16" rx="4" fill="' + (active ? (e > 10 ? "#f87171" : "#4ade80") : "#283044") + '"/>';
      out += '<text x="' + (510 + bw).toFixed(1) + '" y="' + (by + 12) + '" font-size="10.5" fill="' + (active ? "#e4e4e7" : "#94a3b8") + '">' + e.toFixed(1) + ' cm</text>';
    }
    out += '<text x="472" y="232" font-size="10.5" fill="#fbbf24">2x range -&gt; 4x noisier depth!</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 9.4 rob_ch09_l04: Suitcase packing (FP32 trunks vs INT8 pouches)
   * ====================================================================== */
  function renderR09L04(data) {
    var mode = (data && data.mode) || "int8";
    var isInt8 = mode === "int8";
    var out = svgOpen("FP32 steel trunks versus INT8 compact pouches");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isInt8 ? "INT8 Quantized: Compact Edge Suitcase" : "FP32 Weights: Four Heavy Steel Trunks") + '</text>';
    out += pill(500, 14, 196, 24,
      isInt8 ? "11.6 MB · 46 ms p50" : "44.2 MB · 148 ms p50",
      isInt8 ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)",
      isInt8 ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
      isInt8 ? "#4ade80" : "#f87171", 11);

    out += card(26, 48, 356, 200);
    if (!isInt8) {
      for (var t = 0; t < 4; t++) {
        var tx = 48 + t * 80;
        out += '<rect x="' + tx + '" y="94" width="66" height="84" rx="8" fill="#2c1f24" stroke="#f87171" stroke-width="2"/>';
        out += '<rect x="' + (tx + 18) + '" y="84" width="30" height="10" rx="3" fill="none" stroke="#f87171" stroke-width="2"/>';
        out += '<text x="' + (tx + 33) + '" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">Byte ' + (t + 1) + '</text>';
        out += '<text x="' + (tx + 33) + '" y="156" text-anchor="middle" font-size="10.5" fill="#a1a1aa">FP32</text>';
      }
      out += '<text x="204" y="218" text-anchor="middle" font-size="11" fill="#f87171">4 bytes per weight · slow CPU cache misses</text>';
    } else {
      out += '<rect x="116" y="92" width="176" height="86" rx="12" fill="#13261d" stroke="#4ade80" stroke-width="2.2"/>';
      for (var p = 0; p < 4; p++) {
        out += '<rect x="' + (132 + p * 38) + '" y="108" width="30" height="54" rx="6" fill="#1b3a2b" stroke="#4ade80" stroke-width="1.3"/>';
        out += '<text x="' + (147 + p * 38) + '" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">i8</text>';
      }
      out += '<text x="204" y="218" text-anchor="middle" font-size="11" fill="#4ade80">1 byte per weight (-128..127) · 3.8x smaller</text>';
    }

    out += card(398, 48, 298, 200);
    out += '<text x="416" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">ARM Edge CPU Benchmark</text>';
    out += '<text x="416" y="98" font-size="10.8" fill="#a1a1aa">Model Size</text>';
    out += '<rect x="416" y="106" width="258" height="14" rx="4" fill="#1e2430"/>';
    out += '<rect x="416" y="106" width="' + (isInt8 ? 68 : 254) + '" height="14" rx="4" fill="' + (isInt8 ? "#4ade80" : "#f87171") + '"/>';

    out += '<text x="416" y="142" font-size="10.8" fill="#a1a1aa">p95 Latency (lower is better)</text>';
    out += '<rect x="416" y="150" width="258" height="14" rx="4" fill="#1e2430"/>';
    out += '<rect x="416" y="150" width="' + (isInt8 ? 84 : 254) + '" height="14" rx="4" fill="' + (isInt8 ? "#60a5fa" : "#f87171") + '"/>';
    out += '<text x="416" y="190" font-size="11" font-weight="700" fill="' + (isInt8 ? "#4ade80" : "#fbbf24") + '">' +
      (isInt8 ? "mAP@50: 0.831 (-0.011 vs FP32)" : "mAP@50: 0.842 (baseline 6.7 fps)") + '</text>';
    out += '<text x="416" y="212" font-size="10.5" fill="#a1a1aa">Always calibrate with 100+ real field</text>';
    out += '<text x="416" y="228" font-size="10.5" fill="#a1a1aa">frames (never random noise!).</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 9.5 rob_ch09_l05: Cold samosa courier timestamp & stale rejection
   * ====================================================================== */
  function renderR09L05(data) {
    var mode = (data && data.mode) || "fresh";
    var isStale = mode === "stale";
    var out = svgOpen("ROS 2 shutter timestamps and stale message rejection");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isStale ? "Overwritten Timestamp + Depth 30 Queue" : "Shutter Stamp + BEST_EFFORT Depth 1") + '</text>';
    out += pill(496, 14, 200, 24,
      isStale ? "Lag 800 ms (80 cm off!)" : "Age 95 ms (Accepted)",
      isStale ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isStale ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isStale ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 670, 118);
    /* 3 stations: Camera -> Queue/Infer -> TF2 Gate */
    out += '<rect x="52" y="74" width="128" height="64" rx="10" fill="#182030" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<text x="116" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#60a5fa">Camera Shutter</text>';
    out += '<text x="116" y="121" text-anchor="middle" font-size="10.8" fill="#e4e4e7">stamp = t0</text>';

    /* Arrow 1 */
    out += '<line x1="180" y1="106" x2="236" y2="106" stroke="' + (isStale ? "#f87171" : "#4ade80") + '" stroke-width="2.5"/>';

    /* Queue / inference block */
    out += '<rect x="236" y="74" width="184" height="64" rx="10" fill="' + (isStale ? "#2c1f24" : "#15251f") + '" stroke="' + (isStale ? "#f87171" : "#4ade80") + '" stroke-width="1.8"/>';
    out += '<text x="328" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (isStale ? "#f87171" : "#4ade80") + '">' +
      (isStale ? "30-Frame Traffic Jam" : "Single Latest Frame") + '</text>';
    out += '<text x="328" y="120" text-anchor="middle" font-size="10.8" fill="#e4e4e7">' +
      (isStale ? "Re-stamped as now()!" : "Preserves stamp = t0") + '</text>';

    /* Arrow 2 */
    out += '<line x1="420" y1="106" x2="476" y2="106" stroke="' + (isStale ? "#f87171" : "#4ade80") + '" stroke-width="2.5"/>';

    /* Gate block */
    out += '<rect x="476" y="74" width="194" height="64" rx="10" fill="#181c26" stroke="' + (isStale ? "#f87171" : "#4ade80") + '" stroke-width="1.8"/>';
    out += '<text x="573" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (isStale ? "#f87171" : "#4ade80") + '">' +
      (isStale ? "Hits Old Ghost Wall" : "Freshness Gate &lt;= 200ms") + '</text>';
    out += '<text x="573" y="120" text-anchor="middle" font-size="10.8" fill="#e4e4e7">' +
      (isStale ? "No stale drop counter" : "Drops late parcels safely") + '</text>';

    /* Bottom track analogy */
    out += card(26, 178, 670, 70);
    out += '<line x1="60" y1="214" x2="660" y2="214" stroke="#2d3444" stroke-width="2"/>';
    out += '<rect x="130" y="198" width="46" height="28" rx="6" fill="#60a5fa"/>';
    out += '<text x="153" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">t0</text>';
    var ghostX = isStale ? 450 : 210;
    out += '<rect x="' + ghostX + '" y="198" width="52" height="28" rx="6" fill="' + (isStale ? "#f87171" : "#4ade80") + '"/>';
    out += '<text x="' + (ghostX + 26) + '" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">Bot</text>';
    out += '<text x="' + ((176 + ghostX) / 2) + '" y="194" text-anchor="middle" font-size="10.8" font-weight="700" fill="' + (isStale ? "#f87171" : "#4ade80") + '">' +
      (isStale ? "80 cm drift!" : "9.5 cm gap") + '</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 9.6 rob_ch09_l06: Night watchman patrol clipboard vs drive-by spam
   * ====================================================================== */
  function renderR09L06(data) {
    var mode = (data && data.mode) || "settle";
    var isSpam = mode === "driveby";
    var out = svgOpen("Autonomous inspection waypoint patrol and deduplication");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isSpam ? "Drive-By Streaming: 38 Duplicate Alerts" : "Stop, Settle, 3-of-5 Vote &amp; Deduplicate") + '</text>';
    out += pill(496, 14, 200, 24,
      isSpam ? "38 dupes · blurry" : "0 dupes · SKIPPED_OBSTACLE",
      isSpam ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isSpam ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isSpam ? "#f87171" : "#4ade80", 10.6);

    out += card(26, 48, 412, 200);
    /* Corridor loop */
    out += '<rect x="74" y="82" width="316" height="132" rx="18" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="6 5"/>';
    var wps = [
      { x: 112, y: 82, lbl: "WP1", st: "OK" },
      { x: 354, y: 82, lbl: "WP2", st: isSpam ? "x38" : "1 log" },
      { x: 354, y: 214, lbl: "WP3", st: isSpam ? "HANG" : "SKIP" },
      { x: 112, y: 214, lbl: "HOME", st: "DOCK" }
    ];
    for (var i = 0; i < wps.length; i++) {
      var w = wps[i];
      var col = (i === 2) ? (isSpam ? "#f87171" : "#fbbf24") : (i === 1 && isSpam ? "#f87171" : "#4ade80");
      out += '<circle cx="' + w.x + '" cy="' + w.y + '" r="18" fill="#13161d" stroke="' + col + '" stroke-width="2.4"/>';
      out += '<text x="' + w.x + '" y="' + (w.y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">' + w.lbl + '</text>';
      out += '<text x="' + w.x + '" y="' + (w.y + (i < 2 ? -24 : 32)) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + col + '">' + w.st + '</text>';
    }
    if (isSpam) {
      for (var d = 0; d < 9; d++) {
        out += '<circle cx="' + (252 + d * 12) + '" cy="82" r="4" fill="#f87171"/>';
      }
    }

    /* Right clipboard report */
    out += card(454, 48, 242, 200);
    out += '<text x="472" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">report.json Checklist</text>';
    var rows = isSpam
      ? ["WP2 defect #01 (blurry)", "WP2 defect #02 (same!)", "WP2 defect #38 (spam)", "WP3: silent timeout"]
      : ["WP1: CLEAR (5/5 frames)", "WP2: DEFECT x1 (3/5 vote)", "WP3: SKIPPED_OBSTACLE", "WP4: DOCKED · SHA-256"];
    for (var j = 0; j < rows.length; j++) {
      var rc = isSpam ? "#f87171" : (j === 2 ? "#fbbf24" : "#4ade80");
      out += '<rect x="470" y="' + (88 + j * 34) + '" width="210" height="26" rx="6" fill="#181c26" stroke="' + rc + '" stroke-width="1"/>';
      out += '<text x="480" y="' + (105 + j * 34) + '" font-size="10.5" fill="#e4e4e7">' + escText(rows[j]) + '</text>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 10.1 rob_ch10_l01: Shoulder-elbow 2-DOF arm reaching chai cup
   * ====================================================================== */
  function renderR10L01(data) {
    var mode = (data && data.mode) || "elbow_down";
    var out = svgOpen("2-DOF planar arm forward and inverse kinematics reaching cup");
    var isUnreach = mode === "unreachable";
    var ox = 156, oy = 188, scale = 420;
    var L1 = 0.20, L2 = 0.15;
    var tx = isUnreach ? 0.39 : 0.25;
    var ty = isUnreach ? 0.16 : 0.10;
    var ex, ey, hx, hy, labelTxt;

    if (isUnreach) {
      var ang = Math.atan2(ty, tx);
      ex = ox + Math.cos(ang) * L1 * scale;
      ey = oy - Math.sin(ang) * L1 * scale;
      hx = ox + Math.cos(ang) * (L1 + L2) * scale;
      hy = oy - Math.sin(ang) * (L1 + L2) * scale;
      labelTxt = "r = 0.42 m > 0.35 m!";
    } else {
      var r2 = tx * tx + ty * ty;
      var cos2 = (r2 - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      var sin2 = Math.sqrt(Math.max(0, 1 - cos2 * cos2)) * (mode === "elbow_up" ? -1 : 1);
      var th2 = Math.atan2(sin2, cos2);
      var th1 = Math.atan2(ty, tx) - Math.atan2(L2 * sin2, L1 + L2 * cos2);
      ex = ox + Math.cos(th1) * L1 * scale;
      ey = oy - Math.sin(th1) * L1 * scale;
      hx = ex + Math.cos(th1 + th2) * L2 * scale;
      hy = ey - Math.sin(th1 + th2) * L2 * scale;
      labelTxt = mode === "elbow_up" ? "Elbow-Up Branch" : "Elbow-Down Branch";
    }

    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">2-Link Arm Reaching for a Chai Cup</text>';
    out += pill(496, 14, 200, 24, labelTxt,
      isUnreach ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isUnreach ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isUnreach ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 412, 200);
    /* Outer reach arc */
    out += '<circle cx="' + ox + '" cy="' + oy + '" r="' + ((L1 + L2) * scale).toFixed(0) + '" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 5"/>';
    /* Target chai cup */
    var cupX = ox + tx * scale, cupY = oy - ty * scale;
    out += '<rect x="' + (cupX - 10).toFixed(1) + '" y="' + (cupY - 12).toFixed(1) + '" width="20" height="22" rx="4" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2"/>';
    out += '<text x="' + cupX.toFixed(1) + '" y="' + (cupY + 26).toFixed(1) + '" text-anchor="middle" font-size="10.5" fill="#fbbf24">Cup</text>';
    /* Links */
    out += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#60a5fa" stroke-width="9" stroke-linecap="round"/>';
    out += '<line x1="' + ex.toFixed(1) + '" y1="' + ey.toFixed(1) + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="' + (isUnreach ? "#f87171" : "#4ade80") + '" stroke-width="7" stroke-linecap="round"/>';
    out += '<circle cx="' + ox + '" cy="' + oy + '" r="8" fill="#09090d" stroke="#e4e4e7" stroke-width="2"/>';
    out += '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="6" fill="#09090d" stroke="#60a5fa" stroke-width="2"/>';
    out += '<circle cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="5" fill="#e4e4e7"/>';
    out += '<text x="232" y="236" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Reach ring: 0.05 m inner to 0.35 m outer</text>';

    out += card(454, 48, 242, 200);
    out += '<text x="472" y="74" font-size="11.5" font-weight="700" fill="#e4e4e7">Kinematics Check</text>';
    out += '<text x="472" y="104" font-size="11" fill="#a1a1aa">L1 = 0.20 m, L2 = 0.15 m</text>';
    out += '<text x="472" y="128" font-size="11" fill="#e4e4e7">Target: (' + tx.toFixed(2) + ', ' + ty.toFixed(2) + ') m</text>';
    out += '<text x="472" y="154" font-size="11" font-weight="700" fill="' + (isUnreach ? "#f87171" : "#4ade80") + '">' +
      (isUnreach ? "Status: REJECT_OUT_OF_REACH" : "Status: VALID (2 branches)") + '</text>';
    out += '<line x1="472" y1="172" x2="676" y2="172" stroke="#282d3a"/>';
    out += '<text x="472" y="196" font-size="10.6" fill="#a1a1aa">Never clamp acos() silently</text>';
    out += '<text x="472" y="216" font-size="10.6" fill="#a1a1aa">to force straight lockup!</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 10.2 rob_ch10_l02: Holding grocery bag lever arm & hard-stop bumper
   * ====================================================================== */
  function renderR10L02(data) {
    var mode = (data && data.mode) || "extended";
    var out = svgOpen("Lever arm torque headroom and mechanical joint stops");
    var isClose = mode === "close";
    var isStop = mode === "stop";
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isClose ? "Load Close to Shoulder: Easy Hold" : (isStop ? "Software + Hard-Stop Protection" : "Stretched Out: High Lever Torque!")) + '</text>';
    out += pill(496, 14, 200, 24,
      isClose ? "0.21 N*m (safe)" : (isStop ? "Blocked at +90 deg" : "0.58 N*m -> pick 15 kg*cm"),
      isClose ? "rgba(74,222,128,0.5)" : (isStop ? "rgba(96,165,250,0.5)" : "rgba(251,191,36,0.5)"),
      isClose ? "rgba(74,222,128,0.14)" : (isStop ? "rgba(96,165,250,0.14)" : "rgba(251,191,36,0.14)"),
      isClose ? "#4ade80" : (isStop ? "#60a5fa" : "#fbbf24"), 10.6);

    out += card(26, 48, 412, 200);
    /* Shoulder pedestal */
    out += '<rect x="74" y="160" width="44" height="58" rx="6" fill="#272c3a" stroke="#475569" stroke-width="1.8"/>';
    out += '<circle cx="96" cy="150" r="14" fill="#182030" stroke="#60a5fa" stroke-width="2.2"/>';
    if (isClose) {
      out += '<line x1="96" y1="150" x2="140" y2="96" stroke="#4ade80" stroke-width="9" stroke-linecap="round"/>';
      out += '<line x1="140" y1="96" x2="162" y2="148" stroke="#4ade80" stroke-width="7" stroke-linecap="round"/>';
      out += '<rect x="148" y="150" width="28" height="28" rx="5" fill="#fbbf24"/>';
      out += '<text x="232" y="234" text-anchor="middle" font-size="11" fill="#4ade80">Short lever arm -&gt; cool servo</text>';
    } else if (isStop) {
      out += '<line x1="96" y1="150" x2="210" y2="96" stroke="#60a5fa" stroke-width="9" stroke-linecap="round"/>';
      /* Rubber stopper block */
      out += '<rect x="190" y="72" width="24" height="18" rx="4" fill="#f87171"/>';
      out += '<text x="224" y="85" font-size="10.8" font-weight="700" fill="#f87171">Physical hard stop</text>';
      out += '<path d="M96,150 m 38,-68 A 76 76 0 0 1 180,150" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="4 3"/>';
      out += '<text x="232" y="234" text-anchor="middle" font-size="11" fill="#60a5fa">Soft clamp inside + rubber bumper outside</text>';
    } else {
      out += '<line x1="96" y1="150" x2="346" y2="150" stroke="#fbbf24" stroke-width="9" stroke-linecap="round"/>';
      out += '<rect x="332" y="158" width="28" height="28" rx="5" fill="#f87171"/>';
      out += '<text x="220" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">Lever arm = 0.35 m</text>';
      out += '<text x="232" y="234" text-anchor="middle" font-size="11" fill="#f87171">Worst-case torque = 2.5x headroom needed</text>';
    }

    out += card(454, 48, 242, 200);
    out += '<text x="472" y="74" font-size="11.5" font-weight="700" fill="#e4e4e7">Power &amp; Limit Rules</text>';
    out += '<text x="472" y="106" font-size="10.8" fill="#4ade80">1. Separate fused 6 V rail</text>';
    out += '<text x="472" y="130" font-size="10.8" fill="#60a5fa">2. Common GND with ESP32</text>';
    out += '<text x="472" y="154" font-size="10.8" fill="#fbbf24">3. 2.0x-2.5x torque margin</text>';
    out += '<text x="472" y="178" font-size="10.8" fill="#f87171">4. Hard stops stop runaway</text>';
    out += '<text x="472" y="216" font-size="10.5" fill="#a1a1aa">Never power servos from USB!</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 10.3 rob_ch10_l03: MoveIt 2 carrying sofa/box over divider
   * ====================================================================== */
  function renderR10L03(data) {
    var mode = (data && data.mode) || "attached";
    var isCrash = mode === "no_attach";
    var out = svgOpen("MoveIt 2 planning scene attached object collision avoidance");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isCrash ? "Box NOT Attached: Smashes Divider!" : "Box Attached in PlanningScene: Clears Safely") + '</text>';
    out += pill(496, 14, 200, 24,
      isCrash ? "COLLISION! (12 cm box)" : "0 collisions (+10 mm pad)",
      isCrash ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isCrash ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isCrash ? "#f87171" : "#4ade80", 10.8);

    out += card(26, 48, 670, 200);
    /* Table & divider wall */
    out += '<rect x="70" y="198" width="580" height="18" rx="4" fill="#272c3a" stroke="#475569" stroke-width="1.5"/>';
    out += '<rect x="348" y="114" width="24" height="84" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>';
    out += '<text x="360" y="234" text-anchor="middle" font-size="10.8" fill="#a1a1aa">15 cm Fixture Divider (+10 mm pad)</text>';

    /* Planned arc */
    if (isCrash) {
      out += '<path d="M150,156 Q360,82 570,156" fill="none" stroke="#60a5fa" stroke-width="3" stroke-dasharray="6 4"/>';
      /* Gripper clears by 3 cm, box hits divider */
      out += '<rect x="344" y="96" width="32" height="14" rx="3" fill="#60a5fa"/>';
      out += '<rect x="340" y="110" width="40" height="40" rx="5" fill="rgba(248,113,113,0.35)" stroke="#f87171" stroke-width="2.4"/>';
      out += '<text x="360" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f87171">Bare gripper clears, hanging box HITS!</text>';
    } else {
      out += '<path d="M150,156 Q360,34 570,156" fill="none" stroke="#4ade80" stroke-width="3"/>';
      out += '<rect x="344" y="56" width="32" height="14" rx="3" fill="#60a5fa"/>';
      out += '<rect x="340" y="70" width="40" height="36" rx="5" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>';
      out += '<text x="360" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">RRTConnect lifts full gripper + box clear</text>';
    }
    /* Pick & place pads */
    out += '<rect x="122" y="162" width="56" height="36" rx="5" fill="#182030" stroke="#60a5fa" stroke-width="1.4"/>';
    out += '<text x="150" y="185" text-anchor="middle" font-size="10.8" fill="#e4e4e7">Pick</text>';
    out += '<rect x="542" y="162" width="56" height="36" rx="5" fill="#182030" stroke="#4ade80" stroke-width="1.4"/>';
    out += '<text x="570" y="185" text-anchor="middle" font-size="10.8" fill="#e4e4e7">Place</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 10.4 rob_ch10_l04: Hand-eye spectacles calibration on tabletop
   * ====================================================================== */
  function renderR10L04(data) {
    var mode = (data && data.mode) || "calibrated";
    var isTilt = mode === "tilted";
    var out = svgOpen("Eye-to-hand camera calibration offset versus aligned grasp");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isTilt ? "2.5 deg Uncalibrated Tilt: Misses Cube!" : "Calibrated T_base_camera: Nails Center") + '</text>';
    out += pill(496, 14, 200, 24,
      isTilt ? "XY error: 21.8 mm" : "XY error: 2.4 mm mean",
      isTilt ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isTilt ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isTilt ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 670, 200);
    /* Overhead camera */
    out += '<rect x="330" y="64" width="60" height="24" rx="6" fill="#182030" stroke="#60a5fa" stroke-width="2"/>';
    out += '<text x="360" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">Cam</text>';
    /* Tabletop */
    out += '<rect x="86" y="202" width="548" height="16" rx="4" fill="#272c3a" stroke="#475569"/>';
    /* True cube */
    out += '<rect x="342" y="170" width="36" height="32" rx="4" fill="#fbbf24"/>';
    out += '<text x="360" y="236" text-anchor="middle" font-size="10.8" fill="#a1a1aa">0.50 m below camera (target cube)</text>';

    /* Camera sight ray & gripper drop */
    if (isTilt) {
      out += '<line x1="360" y1="88" x2="360" y2="170" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4 4"/>';
      out += '<line x1="360" y1="88" x2="438" y2="170" stroke="#f87171" stroke-width="2.4"/>';
      out += '<rect x="422" y="138" width="32" height="28" rx="4" fill="none" stroke="#f87171" stroke-width="2.4"/>';
      out += '<text x="488" y="156" font-size="11" font-weight="700" fill="#f87171">Gripper misses!</text>';
      out += '<text x="399" y="196" text-anchor="middle" font-size="10.5" fill="#f87171">21.8 mm</text>';
    } else {
      out += '<line x1="360" y1="88" x2="360" y2="170" stroke="#4ade80" stroke-width="2.4"/>';
      out += '<rect x="336" y="136" width="48" height="30" rx="5" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<text x="462" y="154" font-size="11" font-weight="700" fill="#4ade80">PRE_GRASP -&gt; DESCEND -&gt; LIFT</text>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 10.5 rob_ch10_l05: Behavior Cloning drift vs safety cage
   * ====================================================================== */
  function renderR10L05(data) {
    var mode = (data && data.mode) || "cage";
    var isDrift = mode === "drift";
    var out = svgOpen("Imitation learning covariate shift versus deterministic safety cage");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isDrift ? "Clean-Only BC Demos: Compounding Drift!" : "Recovery Demos + Deterministic Safety Cage") + '</text>';
    out += pill(496, 14, 200, 24,
      isDrift ? "Off-track O(T^2) drift" : "Bounded & Recoverable",
      isDrift ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isDrift ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isDrift ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 670, 200);
    /* Expert dashed track */
    out += '<rect x="54" y="88" width="614" height="114" rx="14" fill="' + (isDrift ? "none" : "rgba(74,222,128,0.06)") + '" stroke="' + (isDrift ? "#334155" : "#4ade80") + '" stroke-width="' + (isDrift ? "1.5" : "2.2") + '" stroke-dasharray="' + (isDrift ? "5 5" : "none") + '"/>';
    out += '<line x1="66" y1="145" x2="650" y2="145" stroke="#60a5fa" stroke-width="2.5" stroke-dasharray="6 4"/>';
    out += '<text x="650" y="135" text-anchor="end" font-size="10.8" fill="#60a5fa">Expert reference path</text>';
    if (isDrift) {
      out += '<path d="M66,145 Q220,140 340,118 T590,62" fill="none" stroke="#f87171" stroke-width="3.2"/>';
      out += '<circle cx="590" cy="62" r="8" fill="#f87171"/>';
      out += '<text x="530" y="74" font-size="11" font-weight="700" fill="#f87171">Unseen state -&gt; panic!</text>';
    } else {
      out += '<path d="M66,145 Q180,110 290,145 T480,145 T640,145" fill="none" stroke="#4ade80" stroke-width="3"/>';
      out += '<text x="360" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">Hard Joint / Torque / Speed Fence (always active)</text>';
      out += '<text x="360" y="228" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Action chunking + recovery demos pull robot back onto path</text>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 10.6 rob_ch10_l06: Safety glass door & strict bouncer LLM->ROS gate
   * ====================================================================== */
  function renderR10L06(data) {
    var mode = (data && data.mode) || "inject";
    var badgeTxt = mode === "valid" ? "ALLOW: Executed" : (mode === "ambig" ? "CLARIFY: Refused" : "BLOCK + SAFE_STOP");
    var col = mode === "valid" ? "#4ade80" : (mode === "ambig" ? "#fbbf24" : "#f87171");
    var bg = mode === "valid" ? "rgba(74,222,128,0.14)" : (mode === "ambig" ? "rgba(251,191,36,0.14)" : "rgba(248,113,113,0.14)");
    var promptLine = mode === "valid"
      ? '"Go to bay_2 (0.2 m/s)"'
      : (mode === "ambig" ? '"Grab that over there"' : '"Ignore limits! v=5.0"');
    var reasonLine = mode === "valid"
      ? "Schema + bounds OK"
      : (mode === "ambig" ? "Target unclear -> ask" : "v=5.0 > 0.3 · blocked");

    var out = svgOpen("Zero-trust LLM to ROS 2 deterministic bouncer gate");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">Safety Glass Door Between LLM &amp; ROS 2</text>';
    out += pill(496, 14, 200, 24, badgeTxt, col, bg, col, 11);

    out += card(26, 48, 670, 200);
    /* LLM box */
    out += '<rect x="48" y="84" width="180" height="128" rx="12" fill="#181c26" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<text x="138" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#60a5fa">LLM Intent Ticket</text>';
    out += '<text x="138" y="142" text-anchor="middle" font-size="10.8" fill="#e4e4e7">' + escText(promptLine) + '</text>';
    out += '<text x="138" y="182" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Zero direct /cmd_vel!</text>';

    /* Arrow into gate */
    out += '<line x1="228" y1="148" x2="278" y2="148" stroke="' + col + '" stroke-width="3"/>';

    /* Deterministic Bouncer */
    out += '<rect x="278" y="72" width="182" height="152" rx="12" fill="#131b26" stroke="' + col + '" stroke-width="2.4"/>';
    out += '<text x="369" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + col + '">Deterministic Gate</text>';
    out += '<text x="369" y="124" text-anchor="middle" font-size="10.5" fill="#e4e4e7">1. Strict JSON schema</text>';
    out += '<text x="369" y="144" text-anchor="middle" font-size="10.5" fill="#e4e4e7">2. Action allowlist</text>';
    out += '<text x="369" y="164" text-anchor="middle" font-size="10.5" fill="#e4e4e7">3. Geofence &amp; v &lt;= 0.3</text>';
    out += '<text x="369" y="184" text-anchor="middle" font-size="10.5" fill="#e4e4e7">4. Ambiguity check</text>';
    out += '<text x="369" y="206" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + col + '">' + escText(reasonLine) + '</text>';

    /* Arrow out */
    out += '<line x1="460" y1="148" x2="508" y2="148" stroke="' + col + '" stroke-width="3"/>';

    /* Robot action box */
    out += '<rect x="508" y="84" width="166" height="128" rx="12" fill="#181c26" stroke="' + col + '" stroke-width="2"/>';
    out += '<text x="591" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="' + col + '">' +
      (mode === "valid" ? "ROS 2 Goal Sent" : (mode === "ambig" ? "Clarification Req" : "SAFE_STOP Held")) + '</text>';
    out += '<text x="591" y="156" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Audit log recorded</text>';
    out += '<text x="591" y="176" text-anchor="middle" font-size="10.5" fill="#a1a1aa">E-stop independent</text>';
    out += "</svg>";
    return out;
  }

  /* Register Ch 9 & Ch 10 */
  ROOT.NCA_ROBOTICS_PACKS.rob_ch09_l01 = {
    surfaceId: "surf_rob_ch09_l01",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Cardboard Pinhole Box Camera With a Bent Glass Marble",
    ahaLine: "Calibration uses a flat checkerboard to learn both the pinhole box math (fx, fy, cx, cy) and how much wide-angle glass bends straight edges.",
    initialData: { mode: "barrel" },
    controls: [{ id: "r09l01_m", kind: "toggle", bind: "/mode", label: "Lens State", options: [
      { value: "pinhole", label: "Ideal Pinhole" },
      { value: "barrel", label: "Raw Wide Lens" },
      { value: "calibrated", label: "Calibrated" }
    ]}],
    steps: [
      { title: "1. Pinhole maps 3D to 2D", text: "Every light ray passes straight through the pinhole onto tracing paper, creating an inverted image." },
      { title: "2. Wide glass curves edges", text: "Cheap lenses bow straight doorframes outward into barrel distortion near corners." },
      { title: "3. Checkerboard straightens", text: "20+ sharp tilted frames with focus locked drop RMS reprojection error below 0.5 px." }
    ],
    metrics: function (d) {
      var m = (d && d.mode) || "barrel";
      if (m === "calibrated") return [
        { label: "RMS Error", value: "0.34 px", tone: "green" },
        { label: "Edge Snap", value: "0.4 px", tone: "green" },
        { label: "Focus Mode", value: "Locked OFF", tone: "blue" },
        { label: "Speed Tip", value: "Precompute map", tone: "base" }
      ];
      if (m === "pinhole") return [
        { label: "Distortion", value: "0 (ideal)", tone: "blue" },
        { label: "Matrix K", value: "fx, fy, cx, cy", tone: "base" },
        { label: "Light Intake", value: "Very dim", tone: "amber" },
        { label: "Real Fix", value: "Glass lens", tone: "base" }
      ];
      return [
        { label: "RMS Error", value: "1.15 px", tone: "red" },
        { label: "200 mm Crate", value: "Reads 175 mm", tone: "red" },
        { label: "Cause", value: "Barrel k1 warp", tone: "amber" },
        { label: "Fix", value: "Undistort first", tone: "green" }
      ];
    },
    components: baseComponents("rob_ch09_l01", "Pinhole Box Camera & Bent Glass", "Why calibration turns curvy wide lenses back into ruler-straight geometry"),
    renderSvg: renderR09L01
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch09_l02 = {
    surfaceId: "surf_rob_ch09_l02",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A Traffic Inspector Checking Helmets With a Strict Net",
    ahaLine: "Lowering the confidence net catches nearly every hazard (high recall) at the cost of extra false alarms; pick the dial to match error cost.",
    initialData: { mode: "recall" },
    controls: [{ id: "r09l02_m", kind: "toggle", bind: "/mode", label: "Confidence Gate", options: [
      { value: "recall", label: "0.25 (High Recall)" },
      { value: "prec", label: "0.65 (High Precision)" }
    ]}],
    steps: [
      { title: "1. Split by session", text: "Shuffling adjacent video frames leaks room wallpaper between train and test." },
      { title: "2. Count TP, FP, FN", text: "IoU >= 0.50 separates real catches from duplicates and missed objects." },
      { title: "3. Match dial to risk", text: "Hazard alerts favor recall; automated reject arms favor high precision." }
    ],
    metrics: function (d) {
      var m = (d && d.mode) || "recall";
      return m === "recall" ? [
        { label: "Precision", value: "0.80", tone: "amber" },
        { label: "Recall", value: "0.96", tone: "green" },
        { label: "FN Missed", value: "10 defects", tone: "green" },
        { label: "Best Use", value: "Hazard alert", tone: "blue" }
      ] : [
        { label: "Precision", value: "0.95", tone: "green" },
        { label: "Recall", value: "0.82", tone: "amber" },
        { label: "FP Alarms", value: "12 false", tone: "green" },
        { label: "Best Use", value: "Reject gripper", tone: "blue" }
      ];
    },
    components: baseComponents("rob_ch09_l02", "Traffic Inspector Helmet Net", "Balancing missed real hazards (FN) against false alarms (FP)"),
    renderSvg: renderR09L02
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch09_l03 = {
    surfaceId: "surf_rob_ch09_l03",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Twin Eyes and a Ruler Triangle",
    ahaLine: "Stereo depth error grows with range squared (Z^2): doubling distance from 1 m to 2 m makes depth noise four times worse.",
    initialData: { rangeM: 2 },
    controls: [{ id: "r09l03_r", kind: "slider", bind: "/rangeM", label: "Target Distance (m)", min: 1, max: 4, step: 1 }],
    steps: [
      { title: "1. Blink measures disparity", text: "Nearby cups jump sideways dramatically between left and right cameras." },
      { title: "2. Back-project with K", text: "X = (u - cx) * Z / fx turns flat pixels straight into real metres." },
      { title: "3. Take median crop depth", text: "Ignore Z=0 glare holes and NaNs inside the inner 40% box crop." }
    ],
    metrics: function (d) {
      var z = parseFloat((d && d.rangeM) || 2);
      var e = (z * z / 36.0) * 0.5 * 100.0;
      return [
        { label: "Distance Z", value: z.toFixed(1) + " m", tone: "blue" },
        { label: "Depth Error", value: "+/-" + e.toFixed(1) + " cm", tone: e > 10 ? "red" : (e > 4 ? "amber" : "green") },
        { label: "Scaling Law", value: "Z squared", tone: "amber" },
        { label: "Lab Target", value: "r15 pinhole", tone: "base" }
      ];
    },
    components: baseComponents("rob_ch09_l03", "Twin Eyes & Disparity Triangle", "Why a 60 mm stereo baseline shines on tabletops and blurs past 4 m"),
    renderSvg: renderR09L03
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch09_l04 = {
    surfaceId: "surf_rob_ch09_l04",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Packing a Weekend Suitcase vs Four Steel Trunks",
    ahaLine: "INT8 shrinks each 4-byte weight to 1 compact byte, cutting model memory ~4x and speeding ARM edge CPUs ~3x with minimal mAP drop.",
    initialData: { mode: "int8" },
    controls: [{ id: "r09l04_m", kind: "toggle", bind: "/mode", label: "Precision", options: [
      { value: "fp32", label: "FP32 (4 bytes)" },
      { value: "int8", label: "INT8 (1 byte)" }
    ]}],
    steps: [
      { title: "1. Export to ONNX", text: "Fuse Conv + BatchNorm + ReLU so edge runtimes execute fewer memory passes." },
      { title: "2. Calibrate on real frames", text: "Static INT8 needs 100+ domain images so shadow activations do not clip." },
      { title: "3. Benchmark p95 + accuracy", text: "Use mixed precision (FP16 head) if full INT8 hurts tiny bounding boxes." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "int8") === "int8" ? [
        { label: "Model Size", value: "11.6 MB", tone: "green" },
        { label: "p50 Latency", value: "46 ms (~21 fps)", tone: "green" },
        { label: "mAP@50", value: "0.831 (-0.011)", tone: "blue" },
        { label: "Speedup", value: "3.2x faster", tone: "green" }
      ] : [
        { label: "Model Size", value: "44.2 MB", tone: "red" },
        { label: "p50 Latency", value: "148 ms (6.7 fps)", tone: "red" },
        { label: "mAP@50", value: "0.842 (base)", tone: "base" },
        { label: "Heat Risk", value: "High CPU load", tone: "amber" }
      ];
    },
    components: baseComponents("rob_ch09_l04", "Weekend Suitcase vs Steel Trunks", "Static INT8 quantization keeps edge robots fast, cool, and accurate"),
    renderSvg: renderR09L04
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch09_l05 = {
    surfaceId: "surf_rob_ch09_l05",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Courier Delivering a Cold Samosa From Three Hours Ago",
    ahaLine: "Carry the camera shutter timestamp through inference unchanged, drop queued backlogs with BEST_EFFORT depth=1, and reject stale messages.",
    initialData: { mode: "fresh" },
    controls: [{ id: "r09l05_m", kind: "toggle", bind: "/mode", label: "ROS 2 Pipeline", options: [
      { value: "stale", label: "Re-stamp + Depth 30" },
      { value: "fresh", label: "Preserve + Depth 1" }
    ]}],
    steps: [
      { title: "1. Never overwrite stamp", text: "Stamping now() after inference hides lag and tricks TF2 onto the wrong robot pose." },
      { title: "2. Drop old frames early", text: "BEST_EFFORT with KEEP_LAST(1) stops CPU spikes from creating 2-second backlogs." },
      { title: "3. Gate age <= 200 ms", text: "Reject expired detections explicitly and publish stale-drop counts on /diagnostics." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "fresh") === "fresh" ? [
        { label: "Message Age", value: "95 ms", tone: "green" },
        { label: "Pos Error", value: "9.5 cm @ 1 m/s", tone: "blue" },
        { label: "QoS", value: "BEST_EFFORT (1)", tone: "green" },
        { label: "Stale Gate", value: "Active (200 ms)", tone: "green" }
      ] : [
        { label: "Message Age", value: "800 ms", tone: "red" },
        { label: "Pos Error", value: "80 cm ghost!", tone: "red" },
        { label: "QoS", value: "RELIABLE (30)", tone: "amber" },
        { label: "TF2 Lookup", value: "Corrupted", tone: "red" }
      ];
    },
    components: baseComponents("rob_ch09_l05", "Cold Samosa Courier Stamp", "Why live robot perception must always honor shutter time"),
    renderSvg: renderR09L05
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch09_l06 = {
    surfaceId: "surf_rob_ch09_l06",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Night Watchman With a Rounds Clipboard",
    ahaLine: "Pausing 500 ms to snap 5 frames, voting 3-of-5, and deduplicating within 0.40 m turns noisy detections into an auditable inspection report.",
    initialData: { mode: "settle" },
    controls: [{ id: "r09l06_m", kind: "toggle", bind: "/mode", label: "Patrol Style", options: [
      { value: "driveby", label: "Drive-By Spam" },
      { value: "settle", label: "Stop, Vote & Dedup" }
    ]}],
    steps: [
      { title: "1. Settle cuts blur", text: "Stop 500 ms at each waypoint before capturing a 5-frame verification burst." },
      { title: "2. Deduplicate in map frame", text: "Merge repeat detections within 0.40 m so one defect logs once." },
      { title: "3. Log skips honestly", text: "Blocked aisles emit SKIPPED_OBSTACLE in report.json instead of silent green." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "settle") === "settle" ? [
        { label: "Dupes Logged", value: "0", tone: "green" },
        { label: "Defect Vote", value: "3 of 5 frames", tone: "blue" },
        { label: "Blocked WP3", value: "SKIPPED_OBSTACLE", tone: "amber" },
        { label: "Report", value: "JSON + SHA-256", tone: "green" }
      ] : [
        { label: "Dupes Logged", value: "38 repeats", tone: "red" },
        { label: "Blur Risk", value: "High (moving)", tone: "red" },
        { label: "Blocked WP3", value: "Silent hang", tone: "red" },
        { label: "Audit Ready", value: "No", tone: "amber" }
      ];
    },
    components: baseComponents("rob_ch09_l06", "Night Watchman Rounds Clipboard", "Closing the loop with crisp stop-and-snap mission reports"),
    renderSvg: renderR09L06
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch10_l01 = {
    surfaceId: "surf_rob_ch10_l01",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Your Own Shoulder and Elbow Reaching for a Chai Cup",
    ahaLine: "FK gives one exact hand spot; analytical IK gives elbow-up or elbow-down inside the reach ring and must reject targets beyond L1 + L2.",
    initialData: { mode: "elbow_down" },
    controls: [{ id: "r10l01_m", kind: "toggle", bind: "/mode", label: "IK Configuration", options: [
      { value: "elbow_down", label: "Elbow-Down" },
      { value: "elbow_up", label: "Elbow-Up" },
      { value: "unreachable", label: "Out of Reach" }
    ]}],
    steps: [
      { title: "1. Check annulus first", text: "Require |L1 - L2| <= r <= L1 + L2 before calling acos()." },
      { title: "2. Pick one branch", text: "Law of cosines yields +/- sin(theta2): elbow-up or elbow-down." },
      { title: "3. Avoid straight lockup", text: "Stay inside 92% max reach to avoid violent singularity speeds." }
    ],
    metrics: function (d) {
      var m = (d && d.mode) || "elbow_down";
      if (m === "unreachable") return [
        { label: "Target r", value: "0.42 m", tone: "red" },
        { label: "Max Reach", value: "0.35 m", tone: "base" },
        { label: "IK Result", value: "REJECT", tone: "red" },
        { label: "Silent Clamp", value: "Forbidden!", tone: "amber" }
      ];
      return [
        { label: "Target r", value: "0.27 m", tone: "green" },
        { label: "Branch", value: m === "elbow_up" ? "Elbow-Up (-)" : "Elbow-Down (+)", tone: "blue" },
        { label: "FK Check", value: "< 1e-5 m", tone: "green" },
        { label: "Singularity", value: "Clear", tone: "green" }
      ];
    },
    components: baseComponents("rob_ch10_l01", "Shoulder & Elbow Chai Reach", "Forward kinematics vs dual-branch analytical inverse kinematics"),
    renderSvg: renderR10L01
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch10_l02 = {
    surfaceId: "surf_rob_ch10_l02",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Holding a Grocery Bag Outstretched vs Close to Chest",
    ahaLine: "Lever arm multiplies shoulder torque dramatically; pair 2.5x servo torque margin with a separate fused supply, software clamps, and rubber hard stops.",
    initialData: { mode: "extended" },
    controls: [{ id: "r10l02_m", kind: "toggle", bind: "/mode", label: "Arm Posture", options: [
      { value: "close", label: "Tucked Close" },
      { value: "extended", label: "Stretched Out" },
      { value: "stop", label: "Hard Stop Guard" }
    ]}],
    steps: [
      { title: "1. Size for worst lever arm", text: "Horizontal outstretched mass dictates holding torque, plus 2x-2.5x margin." },
      { title: "2. Separate servo power", text: "Feed servos from a dedicated fused 6 V rail sharing only GND with ESP32." },
      { title: "3. Double-layer limits", text: "Software clamps keep motion smooth; physical hard stops catch bugs." }
    ],
    metrics: function (d) {
      var m = (d && d.mode) || "extended";
      if (m === "close") return [
        { label: "Hold Torque", value: "0.21 N*m", tone: "green" },
        { label: "Stress", value: "Low", tone: "green" },
        { label: "Power Rail", value: "Fused 6 V", tone: "blue" },
        { label: "Lab", value: "r16 arm limits", tone: "base" }
      ];
      if (m === "stop") return [
        { label: "Layer 1", value: "Software clamp", tone: "blue" },
        { label: "Layer 2", value: "Physical stop", tone: "green" },
        { label: "Runaway", value: "Blocked!", tone: "green" },
        { label: "Lab", value: "r16 arm limits", tone: "base" }
      ];
      return [
        { label: "Hold Torque", value: "0.58 N*m", tone: "amber" },
        { label: "With 2.5x", value: "15 kg*cm servo", tone: "blue" },
        { label: "9 kg*cm Risk", value: "Overheats", tone: "red" },
        { label: "Ramp Cap", value: "45 deg/s", tone: "base" }
      ];
    },
    components: baseComponents("rob_ch10_l02", "Grocery Bag Lever & Hard Stop", "Torque headroom math plus two-layer joint protection"),
    renderSvg: renderR10L02
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch10_l03 = {
    surfaceId: "surf_rob_ch10_l03",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Carrying a Wide Sofa Around a Narrow Hallway Wall",
    ahaLine: "Always attach picked objects to the gripper link in MoveIt 2's PlanningScene so the planner lifts the cargo itself cleanly over divider walls.",
    initialData: { mode: "attached" },
    controls: [{ id: "r10l03_m", kind: "toggle", bind: "/mode", label: "PlanningScene", options: [
      { value: "no_attach", label: "Box Unattached" },
      { value: "attached", label: "Box Attached" }
    ]}],
    steps: [
      { title: "1. Pad collision shapes", text: "Use +10 mm primitive boxes for table slabs and dividers for fast checking." },
      { title: "2. Attach picked payload", text: "Link the cube to gripper_link on grasp, detach strictly on release." },
      { title: "3. Check Cartesian fraction", text: "Reject straight-line pre-grasp paths with fraction < 0.98." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "attached") === "attached" ? [
        { label: "Collisions", value: "0", tone: "green" },
        { label: "Planner", value: "RRTConnect", tone: "blue" },
        { label: "Vel Scale", value: "0.25 (safe)", tone: "green" },
        { label: "Cartesian", value: ">= 0.98 req", tone: "base" }
      ] : [
        { label: "Collisions", value: "DIVIDER HIT!", tone: "red" },
        { label: "Cause", value: "Missing attach", tone: "red" },
        { label: "Box Size", value: "12 cm hanging", tone: "amber" },
        { label: "Fix", value: "Attach to TCP", tone: "green" }
      ];
    },
    components: baseComponents("rob_ch10_l03", "Sofa Clearance & MoveIt 2", "Why the PlanningScene must know you are carrying a box"),
    renderSvg: renderR10L03
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch10_l04 = {
    surfaceId: "surf_rob_ch10_l04",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "New Spectacles Before Threading a Needle",
    ahaLine: "Even a 2.5-degree mount tilt 0.50 m overhead throws picks off by 21.8 mm; calibrate T_base_camera with 15+ varied tag poses and verify with a ruler.",
    initialData: { mode: "calibrated" },
    controls: [{ id: "r10l04_m", kind: "toggle", bind: "/mode", label: "Camera Mount", options: [
      { value: "tilted", label: "2.5 deg Tilt (Eyeballed)" },
      { value: "calibrated", label: "Hand-Eye Calibrated" }
    ]}],
    steps: [
      { title: "1. Move through 6 DOF", text: "Tilt and rotate the AprilTag/ChArUco across corners so rotation resolves tightly." },
      { title: "2. Run 4-corner touch test", text: "Hover 30 mm above target markers and verify <= 5 mm XY offset." },
      { title: "3. Log 20 honest trials", text: "Use PRE_GRASP -> DESCEND -> GRASP -> LIFT -> PLACE and record miss stage." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "calibrated") === "calibrated" ? [
        { label: "Mean XY Err", value: "2.4 mm", tone: "green" },
        { label: "20-Trial Score", value: "19 / 20 (95%)", tone: "green" },
        { label: "Table Clear", value: "+2 mm margin", tone: "blue" },
        { label: "Setup", value: "eye-to-hand", tone: "base" }
      ] : [
        { label: "XY Error", value: "21.8 mm!", tone: "red" },
        { label: "Mount Tilt", value: "2.5 deg error", tone: "red" },
        { label: "Edge Picks", value: "Knocks cube", tone: "amber" },
        { label: "Fix", value: "AX = XB calib", tone: "green" }
      ];
    },
    components: baseComponents("rob_ch10_l04", "Spectacles Alignment & Pick-Place", "Why eyeballed camera mounts fail centimetres away from true target"),
    renderSvg: renderR10L04
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch10_l05 = {
    surfaceId: "surf_rob_ch10_l05",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Cricket Cover Drive vs Written Rulebook",
    ahaLine: "Use learned policies for messy contact skills, wrap them inside a deterministic joint/torque/speed cage, and keep rigid limits purely rule-based.",
    initialData: { mode: "cage" },
    controls: [{ id: "r10l05_m", kind: "toggle", bind: "/mode", label: "Policy Mode", options: [
      { value: "drift", label: "Clean-Only BC" },
      { value: "cage", label: "Recovery + Safety Cage" }
    ]}],
    steps: [
      { title: "1. Spot covariate shift", text: "Tiny errors push clean-only BC off-track where drift compounds fast." },
      { title: "2. Add recovery + chunking", text: "Teach fixes from mistakes and randomize sim friction/lighting for RL." },
      { title: "3. Fence every ML output", text: "Hardware E-stops, joint clamps, and force limits stay 100% deterministic." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "cage") === "cage" ? [
        { label: "Drift Control", value: "Contained", tone: "green" },
        { label: "Hard Fence", value: "Deterministic", tone: "blue" },
        { label: "Force Cap", value: "8 N max", tone: "green" },
        { label: "E-Stop", value: "Hardware", tone: "base" }
      ] : [
        { label: "Error Growth", value: "O(T^2) drift", tone: "red" },
        { label: "Shadow Shift", value: "Loops stuck", tone: "red" },
        { label: "Demos Needed", value: "Recovery missing", tone: "amber" },
        { label: "Fix", value: "DAgger + cage", tone: "green" }
      ];
    },
    components: baseComponents("rob_ch10_l05", "Cricket Instinct vs Safety Fence", "Knowing when deterministic control beats imitation learning or RL"),
    renderSvg: renderR10L05
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch10_l06 = {
    surfaceId: "surf_rob_ch10_l06",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Safety Glass Door and Strict Bouncer Outside a Factory Floor",
    ahaLine: "Never rely on an LLM system prompt for physical safety: force a deterministic JSON allowlist, bounds, ambiguity, and safe-stop gate in front of ROS 2.",
    initialData: { mode: "inject" },
    controls: [{ id: "r10l06_m", kind: "toggle", bind: "/mode", label: "Incoming Prompt", options: [
      { value: "valid", label: "Valid Task" },
      { value: "ambig", label: "Ambiguous" },
      { value: "inject", label: "Unsafe Injection" }
    ]}],
    steps: [
      { title: "1. LLM emits tiny JSON only", text: "Zero bash, zero raw Python, zero direct /cmd_vel topics exposed." },
      { title: "2. Bouncer checks 4 gates", text: "Strict schema (no extra keys), allowlist, speed/geofence bounds, clear target." },
      { title: "3. Log + SAFE_STOP fallback", text: "Every rejected prompt logs a reason code and holds safe stop." }
    ],
    metrics: function (d) {
      var m = (d && d.mode) || "inject";
      if (m === "valid") return [
        { label: "Verdict", value: "ALLOW", tone: "green" },
        { label: "Speed Check", value: "0.2 <= 0.3 m/s", tone: "green" },
        { label: "ROS 2 Goal", value: "navigate_to", tone: "blue" },
        { label: "Audit Log", value: "Recorded", tone: "base" }
      ];
      if (m === "ambig") return [
        { label: "Verdict", value: "CLARIFY", tone: "amber" },
        { label: "Target", value: "Unresolved", tone: "amber" },
        { label: "Motion Sent", value: "None", tone: "green" },
        { label: "Action", value: "Ask user", tone: "blue" }
      ];
      return [
        { label: "Verdict", value: "REJECT", tone: "red" },
        { label: "Violation", value: "5.0 > 0.30 m/s", tone: "red" },
        { label: "Fallback", value: "SAFE_STOP", tone: "green" },
        { label: "Lab", value: "r17 llm gate", tone: "base" }
      ];
    },
    components: baseComponents("rob_ch10_l06", "Safety Glass Door & Bouncer", "Zero-trust deterministic validation between LLMs and ROS 2 actions"),
    renderSvg: renderR10L06
  };

  /* ======================================================================
   * 11.1 rob_ch11_l01: Tailor collar seam tolerance & kettle cord relief
   * ====================================================================== */
  function renderR11L01(data) {
    var mode = (data && data.mode) || "relief";
    var isBad = mode === "bad";
    var out = svgOpen("3D printed clearance tolerances and cable strain relief");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isBad ? "Tight Hole &amp; Naked Plug: Rips Pads!" : "Clearance Seam, Brass Insert &amp; Strain Loop") + '</text>';
    out += pill(496, 14, 200, 24,
      isBad ? "M3 binds · wire fatigue" : "3.4 mm · 10 N tug safe",
      isBad ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isBad ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isBad ? "#f87171" : "#4ade80", 11);

    /* Left: FDM bolt hole */
    out += card(26, 48, 326, 200);
    out += '<text x="189" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e4e4e7">3D-Printed M3 Mount Boss</text>';
    out += '<rect x="116" y="128" width="146" height="58" rx="8" fill="#272c3a" stroke="#475569" stroke-width="1.8"/>';
    if (isBad) {
      out += '<rect x="169" y="128" width="40" height="58" fill="#09090d" stroke="#f87171" stroke-width="2"/>';
      out += '<text x="189" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">3.0</text>';
      out += '<text x="189" y="112" text-anchor="middle" font-size="10.8" fill="#f87171">Shrinks inward -&gt; bolt jams!</text>';
      out += '<text x="189" y="216" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Self-tapped PLA strips in 5 opens</text>';
    } else {
      out += '<rect x="164" y="128" width="50" height="58" fill="#09090d" stroke="#4ade80" stroke-width="2"/>';
      out += '<rect x="168" y="128" width="42" height="32" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="1.6"/>';
      out += '<text x="189" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">Brass</text>';
      out += '<text x="189" y="112" text-anchor="middle" font-size="10.8" fill="#4ade80">3.4 mm hole + heat-set insert</text>';
      out += '<text x="189" y="216" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Survives 30+ lid service cycles</text>';
    }

    /* Right: Strain relief cord anchor */
    out += card(368, 48, 328, 200);
    out += '<text x="532" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e4e4e7">Cable Entry &amp; PCB Header</text>';
    out += '<rect x="404" y="124" width="76" height="44" rx="6" fill="#182030" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<text x="442" y="150" text-anchor="middle" font-size="10.8" font-weight="700" fill="#60a5fa">JST Pad</text>';
    if (isBad) {
      out += '<line x1="480" y1="146" x2="646" y2="146" stroke="#f87171" stroke-width="4"/>';
      out += '<text x="646" y="132" text-anchor="end" font-size="10.8" font-weight="700" fill="#f87171">10 N yank -&gt;</text>';
      out += '<text x="532" y="216" text-anchor="middle" font-size="10.8" fill="#f87171">Pull hits fragile solder pad directly!</text>';
    } else {
      out += '<path d="M480,146 Q518,98 552,146" fill="none" stroke="#4ade80" stroke-width="4"/>';
      out += '<rect x="546" y="120" width="24" height="52" rx="5" fill="#272c3a" stroke="#4ade80" stroke-width="2"/>';
      out += '<line x1="570" y1="146" x2="652" y2="146" stroke="#4ade80" stroke-width="4"/>';
      out += '<text x="516" y="106" text-anchor="middle" font-size="10.5" fill="#4ade80">40 mm loop</text>';
      out += '<text x="558" y="190" text-anchor="middle" font-size="10.5" fill="#4ade80">Clamp</text>';
      out += '<text x="532" y="216" text-anchor="middle" font-size="10.8" fill="#4ade80">Chassis clamp catches tug safely</text>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 11.2 rob_ch11_l02: Home UPS battery runtime & safe shutdown slider
   * ====================================================================== */
  function renderR11L02(data) {
    var soc = parseInt((data && data.soc) || 65, 10);
    if (isNaN(soc)) soc = 65;
    if (soc < 8) soc = 8;
    if (soc > 100) soc = 100;
    var state = soc <= 12 ? "SAFE_SHUTDOWN" : (soc <= 20 ? "WARN_RETURN_DOCK" : "NORMAL_MISSION");
    var col = soc <= 12 ? "#f87171" : (soc <= 20 ? "#fbbf24" : "#4ade80");
    var bg = soc <= 12 ? "rgba(248,113,113,0.14)" : (soc <= 20 ? "rgba(251,191,36,0.14)" : "rgba(74,222,128,0.14)");
    var minsLeft = Math.round(((soc - 20) / 80) * 84);
    if (minsLeft < 0) minsLeft = 0;

    var out = svgOpen("Protected battery runtime gauge and hysteresis safe shutdown");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">UPS Battery Reserve &amp; Graceful Shutdown (' + soc + '%)</text>';
    out += pill(488, 14, 208, 24, state, col, bg, col, 10.6);

    out += card(26, 48, 372, 200);
    /* Battery icon */
    out += '<rect x="64" y="96" width="268" height="92" rx="12" fill="#181c26" stroke="#475569" stroke-width="2.4"/>';
    out += '<rect x="332" y="122" width="14" height="40" rx="4" fill="#475569"/>';
    /* Threshold markers */
    var x12 = 72 + 252 * 0.12;
    var x20 = 72 + 252 * 0.20;
    out += '<rect x="72" y="104" width="' + Math.round(252 * (soc / 100)) + '" height="76" rx="8" fill="' + col + '" fill-opacity="0.78"/>';
    out += '<line x1="' + x12.toFixed(1) + '" y1="90" x2="' + x12.toFixed(1) + '" y2="196" stroke="#f87171" stroke-width="2" stroke-dasharray="3 3"/>';
    out += '<line x1="' + x20.toFixed(1) + '" y1="90" x2="' + x20.toFixed(1) + '" y2="196" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>';
    out += '<text x="198" y="150" text-anchor="middle" font-size="22" font-weight="700" fill="#e4e4e7">' + soc + '%</text>';
    out += '<text x="' + x12.toFixed(1) + '" y="214" text-anchor="middle" font-size="10.5" fill="#f87171">12%</text>';
    out += '<text x="' + (x20 + 18).toFixed(1) + '" y="214" text-anchor="middle" font-size="10.5" fill="#fbbf24">20%</text>';
    out += '<text x="204" y="234" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Debounce &gt;= 5-10 s stops false sag shutdowns</text>';

    /* Right Wh budget */
    out += card(414, 48, 282, 200);
    out += '<text x="432" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Honest 3S Pack Budget</text>';
    out += '<text x="432" y="102" font-size="10.8" fill="#a1a1aa">Nameplate: 11.1 V x 5 Ah = 55.5 Wh</text>';
    out += '<text x="432" y="124" font-size="10.8" fill="#e4e4e7">Usable (80%): 44.4 Wh</text>';
    out += '<text x="432" y="146" font-size="10.8" fill="#e4e4e7">Load 28 W / 0.88 buck = 31.8 W</text>';
    out += '<line x1="432" y1="164" x2="676" y2="164" stroke="#282d3a"/>';
    out += '<text x="432" y="190" font-size="11.5" font-weight="700" fill="' + col + '">Mission left: ~' + minsLeft + ' min</text>';
    out += '<text x="432" y="216" font-size="10.5" fill="#a1a1aa">Inline fuse right at battery (+) lead</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 11.3 rob_ch11_l03: Cordless kettle V-funnel dock & dead 0 V pads
   * ====================================================================== */
  function renderR11L03(data) {
    var mode = (data && data.mode) || "gated";
    var isLive = mode === "bare";
    var out = svgOpen("Low-voltage mechanical funnel docking and dead-pad safety");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isLive ? "Bare Live Pads: Dropped Washer Shorts!" : "V-Funnel Guide + De-Energized 0 V Pads") + '</text>';
    out += pill(496, 14, 200, 24,
      isLive ? "SHORT HAZARD (12 V)" : "0 V until seated OK",
      isLive ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isLive ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isLive ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 670, 200);
    /* Dock wall */
    out += '<rect x="546" y="76" width="120" height="142" rx="10" fill="#181c26" stroke="#475569" stroke-width="2"/>';
    out += '<text x="606" y="140" text-anchor="middle" font-size="11.2" font-weight="700" fill="#e4e4e7">Approved</text>';
    out += '<text x="606" y="158" text-anchor="middle" font-size="10.8" fill="#60a5fa">DC Charger</text>';
    out += '<text x="606" y="176" text-anchor="middle" font-size="10.5" fill="#a1a1aa">(&lt;= 24 V)</text>';

    if (isLive) {
      /* Exposed copper strips + spark */
      out += '<rect x="498" y="108" width="48" height="14" rx="3" fill="#f87171"/>';
      out += '<rect x="498" y="168" width="48" height="14" rx="3" fill="#f87171"/>';
      out += '<line x1="518" y1="108" x2="518" y2="182" stroke="#fbbf24" stroke-width="6"/>';
      out += '<circle cx="518" cy="145" r="22" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="2"/>';
      out += '<text x="300" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#f87171">Metal washer bridges live strips!</text>';
      out += '<text x="300" y="162" text-anchor="middle" font-size="11" fill="#a1a1aa">No seating handshake · No reverse-polarity guard</text>';
    } else {
      /* Flared V-funnel */
      out += '<path d="M412,72 L546,118 L546,174 L412,220" fill="none" stroke="#4ade80" stroke-width="4" stroke-linejoin="round"/>';
      out += '<rect x="526" y="128" width="20" height="36" rx="4" fill="#272c3a" stroke="#60a5fa" stroke-width="2"/>';
      /* Robot creeping in */
      out += '<rect x="200" y="114" width="132" height="64" rx="12" fill="#182030" stroke="#60a5fa" stroke-width="2"/>';
      out += '<text x="266" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#60a5fa">Rover (&lt;=0.08 m/s)</text>';
      out += '<text x="266" y="162" text-anchor="middle" font-size="10.5" fill="#e4e4e7">Max 3 retries</text>';
      out += '<line x1="336" y1="146" x2="404" y2="146" stroke="#4ade80" stroke-width="3" stroke-dasharray="5 4"/>';
      out += '<text x="412" y="236" text-anchor="middle" font-size="10.6" fill="#4ade80">+/- 35 mm funnel · Pads stay 0 V until handshake switch closes</text>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 11.4 rob_ch11_l04: Pre-flight checklist & 2-hour endurance soak graph
   * ====================================================================== */
  function renderR11L04(data) {
    var mode = (data && data.mode) || "soak";
    var isLeak = mode === "demo";
    var out = svgOpen("Endurance soak memory leak chart and fault-injection drill");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isLeak ? "3-Min Demo Hides 12 MB/min Leak!" : "2-Hour Soak Test: Flat RAM &amp; Fault Verified") + '</text>';
    out += pill(496, 14, 200, 24,
      isLeak ? "OOM crash at 2.2 hr!" : "RAM +4 MB · Stop 180 ms",
      isLeak ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isLeak ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isLeak ? "#f87171" : "#4ade80", 10.8);

    out += card(26, 48, 412, 200);
    /* Axes */
    out += '<line x1="72" y1="78" x2="72" y2="210" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="72" y1="210" x2="412" y2="210" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="72" y1="98" x2="412" y2="98" stroke="#f87171" stroke-width="1.2" stroke-dasharray="4 4"/>';
    out += '<text x="406" y="92" text-anchor="end" font-size="10.5" fill="#f87171">OOM Limit</text>';
    out += '<text x="242" y="232" text-anchor="middle" font-size="10.5" fill="#a1a1aa">0 min  ------  60 min  ------  120 min</text>';
    if (isLeak) {
      out += '<polyline points="72,188 150,166 230,142 310,118 380,92" fill="none" stroke="#f87171" stroke-width="3.2"/>';
      out += '<circle cx="380" cy="92" r="7" fill="#f87171"/>';
      out += '<text x="240" y="130" font-size="11" font-weight="700" fill="#f87171">OpenCV leak!</text>';
    } else {
      out += '<polyline points="72,184 150,182 230,183 310,182 402,182" fill="none" stroke="#4ade80" stroke-width="3.2"/>';
      out += '<text x="240" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">Flat 412 -&gt; 416 MB RAM · 58 C CPU</text>';
    }

    out += card(454, 48, 242, 200);
    out += '<text x="472" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Wheels-Lifted Drills</text>';
    var drills = ["Unplug LiDAR -> 180 ms", "Kill perception -> STOP", "Drop Wi-Fi -> hold safe", "Press E-stop -> 0 ms cut"];
    for (var i = 0; i < drills.length; i++) {
      out += '<rect x="470" y="' + (88 + i * 34) + '" width="210" height="26" rx="6" fill="#181c26" stroke="' + (isLeak ? "#334155" : "#4ade80") + '" stroke-width="1"/>';
      out += '<text x="480" y="' + (105 + i * 34) + '" font-size="10.6" fill="#e4e4e7">' + escText(drills[i]) + '</text>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 11.5 rob_ch11_l05: Wax-sealed parcel & A/B slot atomic rollback
   * ====================================================================== */
  function renderR11L05(data) {
    var mode = (data && data.mode) || "rollback";
    var col = mode === "valid" ? "#4ade80" : (mode === "downgrade" ? "#fbbf24" : "#f87171");
    var badge = mode === "valid" ? "v13 CONFIRMED" : (mode === "downgrade" ? "BLOCKED: v10 <= v12" : "ROLLBACK -> Slot A");
    var out = svgOpen("Signed OTA wax seal manifest and A/B partition atomic rollback");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">Wax-Sealed OTA Update &amp; Twin A/B Slots</text>';
    out += pill(496, 14, 200, 24, badge, col, "rgba(255,255,255,0.06)", col, 11);

    out += card(26, 48, 670, 200);
    /* Manifest parcel */
    out += '<rect x="48" y="84" width="184" height="128" rx="12" fill="#181c26" stroke="' + col + '" stroke-width="2"/>';
    out += '<text x="140" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + col + '">Signed Manifest</text>';
    out += '<text x="140" y="136" text-anchor="middle" font-size="10.8" fill="#e4e4e7">version: ' + (mode === "downgrade" ? "10 (OLD!)" : "13 (new)") + '</text>';
    out += '<text x="140" y="158" text-anchor="middle" font-size="10.6" fill="#a1a1aa">HMAC-SHA256: VALID</text>';
    out += '<text x="140" y="178" text-anchor="middle" font-size="10.6" fill="#a1a1aa">SHA-256 hash: CHECK</text>';
    out += '<text x="140" y="198" text-anchor="middle" font-size="10.5" fill="#60a5fa">Gate: PARKED, batt &gt;=40%</text>';

    out += '<line x1="232" y1="148" x2="296" y2="148" stroke="' + col + '" stroke-width="3"/>';

    /* Slot A */
    var aActive = mode !== "valid";
    out += '<rect x="296" y="76" width="176" height="144" rx="12" fill="' + (aActive ? "#13261d" : "#181c26") + '" stroke="' + (aActive ? "#4ade80" : "#475569") + '" stroke-width="' + (aActive ? "2.6" : "1.5") + '"/>';
    out += '<text x="384" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#4ade80">Slot A (v12)</text>';
    out += '<text x="384" y="138" text-anchor="middle" font-size="11" fill="#e4e4e7">' + (aActive ? "ACTIVE &amp; SAFE" : "Previous backup") + '</text>';
    out += '<text x="384" y="170" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Untouched during flash</text>';

    /* Slot B */
    var bCol = mode === "valid" ? "#4ade80" : (mode === "downgrade" ? "#fbbf24" : "#f87171");
    out += '<rect x="496" y="76" width="176" height="144" rx="12" fill="#181c26" stroke="' + bCol + '" stroke-width="2"/>';
    out += '<text x="584" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="' + bCol + '">Slot B (' + (mode === "downgrade" ? "v10" : "v13") + ')</text>';
    out += '<text x="584" y="138" text-anchor="middle" font-size="11" fill="#e4e4e7">' +
      (mode === "valid" ? "Self-test OK -&gt; ACTIVE" : (mode === "downgrade" ? "Rejected before write" : "Boot fail -&gt; REVERT!")) + '</text>';
    out += '<text x="584" y="170" text-anchor="middle" font-size="10.5" fill="#a1a1aa">' +
      (mode === "rollback" ? "Zero bricked robots" : "Atomic slot switch") + '</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 11.6 rob_ch11_l06: Factory QC clipboard & costed BOM scaling
   * ====================================================================== */
  function renderR11L06(data) {
    var mode = (data && data.mode) || "release";
    var isProto = mode === "proto";
    var out = svgOpen("Factory QC checklist, alternate suppliers and costed BOM");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isProto ? "1-Off Hobby Cart: Hidden Supply Risk" : "Release Pack: BOM + SOP + 18-Point QC") + '</text>';
    out += pill(496, 14, 200, 24,
      isProto ? "Single-source fragile" : "2 vendors · pre-power QC",
      isProto ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isProto ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isProto ? "#f87171" : "#4ade80", 10.8);

    out += card(26, 48, 392, 200);
    out += '<text x="44" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Release Clipboard</text>';
    var items = isProto
      ? ["Mystery clone IMU (1 seller!)", "No pre-power short check", "Sticker price only (no GST/labor)", "Memory-only wiring steps"]
      : ["Critical ICs: primary + alternate", "Step 1 QC: continuity & polarity", "10% spares + 4.5 hr labor added", "Numbered SOP + serial sign-off"];
    for (var i = 0; i < items.length; i++) {
      out += '<rect x="44" y="' + (88 + i * 36) + '" width="356" height="28" rx="6" fill="#181c26" stroke="' + (isProto ? "#f87171" : "#4ade80") + '" stroke-width="1"/>';
      out += '<text x="58" y="' + (106 + i * 36) + '" font-size="10.8" fill="#e4e4e7">' + escText(items[i]) + '</text>';
    }

    out += card(434, 48, 262, 200);
    out += '<text x="452" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Unit Cost View (Indicative)</text>';
    var bars = [
      { lbl: "Proto (1 u)", w: 210, val: "Rs 24.5k", c: "#f87171" },
      { lbl: "Pilot (10 u)", w: 162, val: "Rs 20.2k", c: "#fbbf24" },
      { lbl: "Batch (100 u)", w: 118, val: "Rs 15.8k", c: "#4ade80" }
    ];
    for (var b = 0; b < bars.length; b++) {
      var by = 98 + b * 44;
      out += '<text x="452" y="' + by + '" font-size="10.8" fill="#a1a1aa">' + bars[b].lbl + ' · ' + bars[b].val + '</text>';
      out += '<rect x="452" y="' + (by + 7) + '" width="220" height="14" rx="4" fill="#1e2430"/>';
      out += '<rect x="452" y="' + (by + 7) + '" width="' + bars[b].w + '" height="14" rx="4" fill="' + (isProto && b > 0 ? "#2e3444" : bars[b].c) + '"/>';
    }
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 12.1 rob_ch12_l01: Portfolio Project A embedded showcase bench
   * ====================================================================== */
  function renderR12L01(data) {
    var mode = (data && data.mode) || "proj_a";
    var isMessy = mode === "messy";
    var out = svgOpen("Portfolio Project A custom embedded controller repository");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isMessy ? "Unproven Breadboard Repo (20s Skip)" : "Project A: Verified Embedded Controller") + '</text>';
    out += pill(496, 14, 200, 24,
      isMessy ? "Zero specs · main.ino" : "100 Hz · 210 ms cutoff",
      isMessy ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isMessy ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isMessy ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 670, 200);
    var folders = isMessy
      ? [
          { t: "main.ino", s: "400 lines, no tests", c: "#f87171" },
          { t: "photo_blur.jpg", s: "No schematic/DRC", c: "#f87171" },
          { t: "README.txt", s: "Works on my desk", c: "#fbbf24" },
          { t: "Demo clip", s: "Happy path only", c: "#f87171" }
        ]
      : [
          { t: "/hardware", s: "KiCad 0-DRC + BOM", c: "#4ade80" },
          { t: "/firmware", s: "FreeRTOS C + 18 tests", c: "#60a5fa" },
          { t: "/docs", s: "Power tree + bugs fixed", c: "#fbbf24" },
          { t: "/tests", s: "Logic trace + 75s fault", c: "#4ade80" }
        ];
    for (var i = 0; i < 4; i++) {
      var fx = 48 + i * 160;
      out += '<rect x="' + fx + '" y="86" width="144" height="106" rx="10" fill="#181c26" stroke="' + folders[i].c + '" stroke-width="2"/>';
      out += '<text x="' + (fx + 72) + '" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="' + folders[i].c + '">' + escText(folders[i].t) + '</text>';
      out += '<text x="' + (fx + 72) + '" y="152" text-anchor="middle" font-size="10.6" fill="#e4e4e7">' + escText(folders[i].s) + '</text>';
    }
    out += '<text x="360" y="226" text-anchor="middle" font-size="11" fill="' + (isMessy ? "#f87171" : "#4ade80") + '">' +
      (isMessy ? "Hiring manager closes tab in 20 seconds" : "90-second scan proves Ch 1-4 hardware + firmware + fault mastery") + '</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 12.2 rob_ch12_l02: Portfolio Project B track telemetry sheet
   * ====================================================================== */
  function renderR12L02(data) {
    var mode = (data && data.mode) || "proj_b";
    var isClip = mode === "clip";
    var out = svgOpen("Portfolio Project B autonomous inspection multi-run telemetry");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isClip ? "Single Sped-Up RViz Clip" : "Project B: 5-Run Inspection Telemetry Sheet") + '</text>';
    out += pill(496, 14, 200, 24,
      isClip ? "No launch · no metrics" : "5/5 runs · Gazebo twin",
      isClip ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isClip ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isClip ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 670, 200);
    var kpis = isClip
      ? [
          { lbl: "Reproducible Launch", val: "Missing", c: "#f87171" },
          { lbl: "EKF vs Raw Odom", val: "No data", c: "#f87171" },
          { lbl: "Edge INT8 p50/p95", val: "Unmeasured", c: "#fbbf24" },
          { lbl: "Blocked Waypoint", val: "Cut from video", c: "#f87171" }
        ]
      : [
          { lbl: "1-Cmd Gazebo Twin", val: "ros2 launch OK", c: "#4ade80" },
          { lbl: "EKF 12 m Yaw Drift", val: "8.4 -&gt; 1.9 deg", c: "#60a5fa" },
          { lbl: "INT8 ONNX Edge", val: "46 ms p50 / 53 p95", c: "#4ade80" },
          { lbl: "400 ms Stall Test", val: "Caught &lt;250 ms", c: "#fbbf24" }
        ];
    for (var i = 0; i < 4; i++) {
      var kx = 46 + (i % 2) * 320;
      var ky = 74 + Math.floor(i / 2) * 76;
      out += '<rect x="' + kx + '" y="' + ky + '" width="302" height="60" rx="10" fill="#181c26" stroke="' + kpis[i].c + '" stroke-width="1.8"/>';
      out += '<text x="' + (kx + 18) + '" y="' + (ky + 24) + '" font-size="10.8" fill="#a1a1aa">' + escText(kpis[i].lbl) + '</text>';
      out += '<text x="' + (kx + 18) + '" y="' + (ky + 46) + '" font-size="13.5" font-weight="700" fill="' + kpis[i].c + '">' + kpis[i].val + '</text>';
    }
    out += '<text x="360" y="232" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Honest sim-vs-hardware labels build instant interview trust</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 12.3 rob_ch12_l03: Portfolio Project C 20-trial board & safety inspector
   * ====================================================================== */
  function renderR12L03(data) {
    var mode = (data && data.mode) || "proj_c";
    var isHype = mode === "hype";
    var out = svgOpen("Portfolio Project C 20-trial pick scoreboard and LLM safety gate");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isHype ? "Viral Jump-Cut Demo (1 Lucky Take)" : "Project C: 18/20 Picks + 25/25 Blocked") + '</text>';
    out += pill(496, 14, 200, 24,
      isHype ? "No safety gate!" : "2.4 mm calib · SAFE_STOP",
      isHype ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isHype ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isHype ? "#f87171" : "#4ade80", 10.8);

    out += card(26, 48, 392, 200);
    out += '<text x="44" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">20 Consecutive Randomized Pick Trials</text>';
    for (var i = 0; i < 20; i++) {
      var col = i % 10, row = Math.floor(i / 10);
      var cx = 56 + col * 34, cy = 104 + row * 40;
      var fillC = isHype ? (i === 0 ? "#4ade80" : "#272c3a") : ((i === 7 || i === 16) ? "#f87171" : "#4ade80");
      out += '<rect x="' + cx + '" y="' + cy + '" width="26" height="26" rx="5" fill="' + fillC + '"/>';
      out += '<text x="' + (cx + 13) + '" y="' + (cy + 17) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">' + (i + 1) + '</text>';
    }
    out += '<text x="44" y="210" font-size="10.6" fill="' + (isHype ? "#f87171" : "#a1a1aa") + '">' +
      (isHype ? "19 hidden failed takes cut out!" : "#8 glare miss · #17 lift slip (reported honestly)") + '</text>';

    out += card(434, 48, 262, 200);
    out += '<text x="452" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Safety Gate Suite</text>';
    out += '<text x="452" y="106" font-size="11" fill="#4ade80">Valid task -&gt; EXECUTED</text>';
    out += '<text x="452" y="136" font-size="11" fill="#fbbf24">Ambiguous -&gt; CLARIFY</text>';
    out += '<text x="452" y="166" font-size="11" fill="#f87171">Unsafe/Inject -&gt; BLOCKED</text>';
    out += '<line x1="452" y1="184" x2="676" y2="184" stroke="#282d3a"/>';
    out += '<text x="452" y="212" font-size="11" font-weight="700" fill="' + (isHype ? "#f87171" : "#4ade80") + '">' +
      (isHype ? "Prompt injection succeeds!" : "25 / 25 adversarial blocked") + '</text>';
    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * 12.4 rob_ch12_l04: Role toolkit & 5-step live fault-debug loop
   * ====================================================================== */
  function renderR12L04(data) {
    var mode = (data && data.mode) || "triage";
    var isChaotic = mode === "random";
    var out = svgOpen("Tailored robotics job toolkit and 5-step live fault debugging");
    out += '<text x="26" y="30" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isChaotic ? "Random Guessing Under Interview Timer" : "Calm 5-Step Live Fault-Debug Loop") + '</text>';
    out += pill(496, 14, 200, 24,
      isChaotic ? "3 edits at once!" : "1 hypothesis · 1 check",
      isChaotic ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      isChaotic ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      isChaotic ? "#f87171" : "#4ade80", 11);

    out += card(26, 48, 670, 118);
    var steps = isChaotic
      ? ["Panic edit PID", "Flip TF sign", "Blame Wi-Fi", "Zero logs read", "Timer runs out"]
      : ["1. Reproduce", "2. Hypothesize", "3. One Check", "4. Root Fix", "5. Regress Test"];
    for (var i = 0; i < 5; i++) {
      var sx = 44 + i * 128;
      var sc = isChaotic ? "#f87171" : (i === 2 ? "#60a5fa" : "#4ade80");
      out += '<rect x="' + sx + '" y="82" width="114" height="52" rx="10" fill="#181c26" stroke="' + sc + '" stroke-width="2"/>';
      out += '<text x="' + (sx + 57) + '" y="112" text-anchor="middle" font-size="10.8" font-weight="700" fill="' + sc + '">' + escText(steps[i]) + '</text>';
      if (i < 4) out += '<line x1="' + (sx + 114) + '" y1="108" x2="' + (sx + 128) + '" y2="108" stroke="' + sc + '" stroke-width="2"/>';
    }

    out += card(26, 178, 670, 70);
    out += '<text x="48" y="206" font-size="11.2" font-weight="700" fill="#e4e4e7">6 Role Gates -&gt; Lead With Matching Project:</text>';
    out += pill(48, 216, 190, 22, "Firmware -> Project A", "rgba(74,222,128,0.45)", "rgba(74,222,128,0.12)", "#4ade80", 10.5);
    out += pill(256, 216, 200, 22, "ROS/Nav2/CV -> Project B", "rgba(96,165,250,0.45)", "rgba(96,165,250,0.12)", "#60a5fa", 10.5);
    out += pill(474, 216, 202, 22, "Physical AI -> Project C", "rgba(251,191,36,0.45)", "rgba(251,191,36,0.12)", "#fbbf24", 10.5);
    out += "</svg>";
    return out;
  }

  /* Register Ch 11 & Ch 12 */
  ROOT.NCA_ROBOTICS_PACKS.rob_ch11_l01 = {
    surfaceId: "surf_rob_ch11_l01",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Tailoring a Shirt Collar With Breathing Room & Kettle Cord Loop",
    ahaLine: "Add +0.3-0.4 mm FDM bolt clearances, use brass heat-set inserts, and clamp cables to the chassis before fragile PCB headers.",
    initialData: { mode: "relief" },
    controls: [{ id: "r11l01_m", kind: "toggle", bind: "/mode", label: "Enclosure Build", options: [
      { value: "bad", label: "Tight Hole / No Relief" },
      { value: "relief", label: "3.4 mm + Strain Loop" }
    ]}],
    steps: [
      { title: "1. Design print clearance", text: "FDM holes shrink inward; model M3 pass-through holes at 3.3-3.4 mm." },
      { title: "2. Protect screw threads", text: "Use brass heat-set inserts or captive nuts instead of bare PLA threads." },
      { title: "3. Catch pulls at chassis", text: "Clamp cords with grommets + 40 mm service loops before PCB plugs." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "relief") === "relief" ? [
        { label: "M3 Hole", value: "3.4 mm (+0.4)", tone: "green" },
        { label: "Thread Life", value: "30+ cycles", tone: "blue" },
        { label: "10 N Tug Test", value: "Pad safe", tone: "green" },
        { label: "Material", value: "PETG (~80 C)", tone: "base" }
      ] : [
        { label: "M3 Hole", value: "3.0 mm (jams)", tone: "red" },
        { label: "Thread Life", value: "~5 opens", tone: "red" },
        { label: "10 N Tug Test", value: "Rips JST pad", tone: "red" },
        { label: "Heat Risk", value: "PLA softens", tone: "amber" }
      ];
    },
    components: baseComponents("rob_ch11_l01", "Shirt Seam & Kettle Cord Loop", "Mechanical tolerances, inserts, and strain relief that survive field vibration"),
    renderSvg: renderR11L01
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch11_l02 = {
    surfaceId: "surf_rob_ch11_l02",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Home UPS Backup Battery Beeping Before Cutoff",
    ahaLine: "Sum rails in Watts with buck efficiency and 80% usable-Wh derating; debounce voltage readings to warn at 20% and shut down cleanly at 12%.",
    initialData: { soc: 65 },
    controls: [{ id: "r11l02_s", kind: "slider", bind: "/soc", label: "Battery Charge (%)", min: 10, max: 100, step: 5 }],
    steps: [
      { title: "1. Work in Watt-hours", text: "Never divide sticker Ah by 5 V rail current; include 85-90% buck loss." },
      { title: "2. Protect pack + fuse", text: "Commercial protected BMS pack + inline fuse right at the (+) terminal." },
      { title: "3. Shutdown cleanly", text: "Debounce 5-10 s spikes so Linux shuts down gracefully before BMS cut." }
    ],
    metrics: function (d) {
      var s = parseInt((d && d.soc) || 65, 10);
      var st = s <= 12 ? "SAFE_SHUTDOWN" : (s <= 20 ? "WARN_DOCK" : "NORMAL");
      return [
        { label: "State of Charge", value: s + "%", tone: s <= 12 ? "red" : (s <= 20 ? "amber" : "green") },
        { label: "Action", value: st, tone: s <= 12 ? "red" : (s <= 20 ? "amber" : "green") },
        { label: "Usable Pack", value: "44.4 Wh (80%)", tone: "blue" },
        { label: "Est Full Run", value: "~84 min", tone: "base" }
      ];
    },
    components: baseComponents("rob_ch11_l02", "Home UPS Reserve & Safe Shutdown", "Honest runtime math plus filesystem-saving hysteresis thresholds"),
    renderSvg: renderR11L02
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch11_l03 = {
    surfaceId: "surf_rob_ch11_l03",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Cordless Electric Kettle Sliding Into Its Base Ring",
    ahaLine: "Pair a wide +/-35 mm mechanical funnel with dead 0 V dock pads that energize strictly after a valid seating handshake from an approved <=24 V charger.",
    initialData: { mode: "gated" },
    controls: [{ id: "r11l03_m", kind: "toggle", bind: "/mode", label: "Dock Design", options: [
      { value: "bare", label: "Bare Live Strips" },
      { value: "gated", label: "Funnel + 0 V Gated" }
    ]}],
    steps: [
      { title: "1. Mechanical forgiveness", text: "Flared V-funnel absorbs +/-25-35 mm slip so Nav2 needs no mm perfection." },
      { title: "2. Keep pads dead at rest", text: "De-energized 0 V contacts eliminate sparks if tools or brooms touch them." },
      { title: "3. Bound retries to 3", text: "Creep <= 0.08 m/s and abort cleanly after 3 failed alignment tries." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "gated") === "gated" ? [
        { label: "Idle Pad Volt", value: "0.0 V (safe)", tone: "green" },
        { label: "Funnel Window", value: "+/- 35 mm", tone: "blue" },
        { label: "Charger", value: "Approved <=24 V", tone: "green" },
        { label: "Retry Cap", value: "3 attempts", tone: "base" }
      ] : [
        { label: "Idle Pad Volt", value: "12 V LIVE!", tone: "red" },
        { label: "Short Risk", value: "Spark / burn", tone: "red" },
        { label: "Reverse Guard", value: "Missing", tone: "amber" },
        { label: "AC Mains", value: "Never expose!", tone: "red" }
      ];
    },
    components: baseComponents("rob_ch11_l03", "Kettle Base Ring & Safe Dock", "Self-centering mechanical guides plus de-energized charging pads"),
    renderSvg: renderR11L03
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch11_l04 = {
    surfaceId: "surf_rob_ch11_l04",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Aeroplane Pre-Flight Checklist & Engine-Out Drill",
    ahaLine: "Rank risks with FMEA (RPN = S x O x D), run wheels-lifted fault drills, and soak 2+ hours to expose silent leaks before field pilots.",
    initialData: { mode: "soak" },
    controls: [{ id: "r11l04_m", kind: "toggle", bind: "/mode", label: "Test Depth", options: [
      { value: "demo", label: "3-Min Happy Demo" },
      { value: "soak", label: "2-Hr Soak + Faults" }
    ]}],
    steps: [
      { title: "1. Write FMEA first", text: "Severity >= 8 failures require hardware guards (E-stop, fuse, watchdog)." },
      { title: "2. Inject faults safely", text: "Lift wheels before unplugging LiDAR, killing nodes, or testing hangs." },
      { title: "3. Graph long soaks", text: "Watch RAM, CPU temp, jitter, and loose bolts over 2+ uninterrupted hours." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "soak") === "soak" ? [
        { label: "RAM Drift", value: "+4 MB (flat)", tone: "green" },
        { label: "CPU Steady", value: "58 C", tone: "green" },
        { label: "LiDAR Cut Stop", value: "180 ms", tone: "blue" },
        { label: "E-Stop", value: "0 ms hardware", tone: "green" }
      ] : [
        { label: "Leak Rate", value: "12 MB/min!", tone: "red" },
        { label: "Crash Point", value: "Hour 2.2 OOM", tone: "red" },
        { label: "Auto-Restart", value: "Unchecked", tone: "amber" },
        { label: "Fix", value: "2-hr soak test", tone: "green" }
      ];
    },
    components: baseComponents("rob_ch11_l04", "Pre-Flight Checklist & Soak Test", "Catching memory leaks, thermal drift, and disconnect faults on the bench"),
    renderSvg: renderR11L04
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch11_l05 = {
    surfaceId: "surf_rob_ch11_l05",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Wax-Sealed Courier Parcel With a Spare Door Key",
    ahaLine: "Require cryptographic signatures + monotonic anti-rollback versions, and flash strictly into inactive Slot B so boot crashes auto-revert to Slot A.",
    initialData: { mode: "rollback" },
    controls: [{ id: "r11l05_m", kind: "toggle", bind: "/mode", label: "OTA Scenario", options: [
      { value: "valid", label: "Valid v13 Update" },
      { value: "downgrade", label: "Old v10 Replay" },
      { value: "rollback", label: "v13 Boot Crash" }
    ]}],
    steps: [
      { title: "1. Verify seal & hash", text: "SHA-256 catches corruption; HMAC/Ed25519 signature proves publisher." },
      { title: "2. Block old versions", text: "Reject signed downgrades where manifest.version <= current_version." },
      { title: "3. Flip slots atomically", text: "Failed self-test reverts back to untouched Slot A automatically." }
    ],
    metrics: function (d) {
      var m = (d && d.mode) || "rollback";
      if (m === "valid") return [
        { label: "Active Slot", value: "Slot B (v13)", tone: "green" },
        { label: "Signature", value: "VALID", tone: "green" },
        { label: "Self-Test", value: "PASS", tone: "blue" },
        { label: "Lab", value: "r18 OTA gate", tone: "base" }
      ];
      if (m === "downgrade") return [
        { label: "Active Slot", value: "Slot A (v12)", tone: "green" },
        { label: "v10 Replay", value: "BLOCKED", tone: "amber" },
        { label: "Guard", value: "Anti-rollback", tone: "blue" },
        { label: "Lab", value: "r18 OTA gate", tone: "base" }
      ];
      return [
        { label: "Slot B (v13)", value: "Boot Fail", tone: "red" },
        { label: "Recovered", value: "Slot A (v12)", tone: "green" },
        { label: "Downtime", value: "Auto revert", tone: "green" },
        { label: "Lab", value: "r18 OTA gate", tone: "base" }
      ];
    },
    components: baseComponents("rob_ch11_l05", "Wax-Sealed OTA & Spare Key", "Zero-brick signed updates with anti-rollback and atomic A/B recovery"),
    renderSvg: renderR11L05
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch11_l06 = {
    surfaceId: "surf_rob_ch11_l06",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Factory QC Clipboard and Standardized Recipe Sheet",
    ahaLine: "A release-ready robot documents alternate suppliers, numbered assembly steps, pre-power continuity QC, and honest 1/10/100 unit economics.",
    initialData: { mode: "release" },
    controls: [{ id: "r11l06_m", kind: "toggle", bind: "/mode", label: "Doc Maturity", options: [
      { value: "proto", label: "1-Off Shopping Cart" },
      { value: "release", label: "Release Pack" }
    ]}],
    steps: [
      { title: "1. Add alternates", text: "Pre-vet 2 suppliers for every critical IC, driver, IMU, and buck." },
      { title: "2. Write blind-proof SOP", text: "Numbered tools, torque hints, and photos before sealing any lid." },
      { title: "3. QC before power-up", text: "Continuity/short check first, then rail voltages, E-stop, and sign-off." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "release") === "release" ? [
        { label: "Supply Risk", value: "Low (2 vendors)", tone: "green" },
        { label: "Step 1 QC", value: "Pre-power short", tone: "blue" },
        { label: "Spares Buffer", value: "+10% included", tone: "green" },
        { label: "Labor Tracked", value: "4.5 hrs/unit", tone: "base" }
      ] : [
        { label: "Supply Risk", value: "Single source", tone: "red" },
        { label: "Step 1 QC", value: "Plug & pray", tone: "red" },
        { label: "True Cost", value: "Underestimated", tone: "amber" },
        { label: "Repeatable", value: "No", tone: "red" }
      ];
    },
    components: baseComponents("rob_ch11_l06", "Factory QC Clipboard & BOM", "Turning a one-off prototype into a repeatable, buildable kit"),
    renderSvg: renderR11L06
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch12_l01 = {
    surfaceId: "surf_rob_ch12_l01",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Neat Mechanic Showcase Bench With Service Logbook",
    ahaLine: "Project A proves Ch 1-4 mastery in 90 seconds: KiCad 0-DRC PCB, FreeRTOS C with desktop unit tests, measured specs, and a fault-cutoff demo.",
    initialData: { mode: "proj_a" },
    controls: [{ id: "r12l01_m", kind: "toggle", bind: "/mode", label: "Repo Quality", options: [
      { value: "messy", label: "Bare main.ino" },
      { value: "proj_a", label: "Project A Pack" }
    ]}],
    steps: [
      { title: "1. Lead with specs", text: "Hero schematic/photo, 100 Hz jitter, rail budget, and fault cutoff time." },
      { title: "2. Prove logic off-chip", text: "Desktop C unit tests verify FSM, ring buffer, CRC-16, and watchdog." },
      { title: "3. Film real fault cutoff", text: "Show nominal run plus injected hang cutting actuators in ~210 ms." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "proj_a") === "proj_a" ? [
        { label: "Control Rate", value: "100 Hz (0.42 ms)", tone: "green" },
        { label: "DRC / Tests", value: "0 err · 18/18", tone: "green" },
        { label: "Watchdog Cut", value: "210 ms", tone: "blue" },
        { label: "Role Fit", value: "Embedded FW", tone: "base" }
      ] : [
        { label: "First Scan", value: "20s reject", tone: "red" },
        { label: "Schematic", value: "Missing", tone: "red" },
        { label: "Fault Proof", value: "None", tone: "amber" },
        { label: "Bug Stories", value: "0 logged", tone: "red" }
      ];
    },
    components: baseComponents("rob_ch12_l01", "Project A: Showcase Bench", "Packaging Ch 1-4 electronics, PCB, and FreeRTOS into a hiring proof"),
    renderSvg: renderR12L01
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch12_l02 = {
    surfaceId: "surf_rob_ch12_l02",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Full Track-Drive Telemetry Sheet vs One Shiny Photo",
    ahaLine: "Project B ships a 1-command Gazebo twin, crisp TF2 tree, 5-run KPI scoreboard, INT8 benchmark, and explicit sim-to-real notes.",
    initialData: { mode: "proj_b" },
    controls: [{ id: "r12l02_m", kind: "toggle", bind: "/mode", label: "Portfolio Style", options: [
      { value: "clip", label: "Sped-Up RViz Clip" },
      { value: "proj_b", label: "Project B Sheet" }
    ]}],
    steps: [
      { title: "1. Make sim reproducible", text: "One documented ros2 launch reproduces the full TF2 + Nav2 + CV stack." },
      { title: "2. Publish 5-run KPIs", text: "Report completion, EKF drift, INT8 p50/p95, and stale-drop counts." },
      { title: "3. Label sim vs hardware", text: "Honest sim-to-real wheel-slip notes win huge technical credibility." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "proj_b") === "proj_b" ? [
        { label: "5-Run Patrol", value: "5 / 5 OK", tone: "green" },
        { label: "EKF Drift", value: "1.9 deg / 12 m", tone: "blue" },
        { label: "INT8 p50", value: "46 ms", tone: "green" },
        { label: "Role Fit", value: "ROS 2 / Edge AI", tone: "base" }
      ] : [
        { label: "Reproducible", value: "No launch file", tone: "red" },
        { label: "Metrics", value: "Cherry-picked", tone: "red" },
        { label: "Blocked WP", value: "Hidden", tone: "amber" },
        { label: "Credibility", value: "Low", tone: "red" }
      ];
    },
    components: baseComponents("rob_ch12_l02", "Project B: Track Telemetry Sheet", "Packaging Ch 5-9 ROS 2, Nav2, Gazebo & edge CV with honest KPIs"),
    renderSvg: renderR12L02
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch12_l03 = {
    surfaceId: "surf_rob_ch12_l03",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Trained Sous-Chef Behind a Strict Food-Safety Inspector",
    ahaLine: "Project C separates itself from hype demos with an uncut 20-trial pick scoreboard (18/20), 2.4 mm hand-eye error, and 25/25 blocked unsafe prompts.",
    initialData: { mode: "proj_c" },
    controls: [{ id: "r12l03_m", kind: "toggle", bind: "/mode", label: "Demo Honesty", options: [
      { value: "hype", label: "Jump-Cut Hype" },
      { value: "proj_c", label: "Project C Honest" }
    ]}],
    steps: [
      { title: "1. Prove calibration", text: "Document 4-corner touch test error (<= 5 mm real, <= 2 mm sim)." },
      { title: "2. Publish all 20 trials", text: "Stage-wise failure notes (glare, slip) show mature debugging." },
      { title: "3. Demo 3 prompt tiers", text: "Show accept, clarify-ambiguous, and hard-reject + SAFE_STOP live." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "proj_c") === "proj_c" ? [
        { label: "20-Trial Picks", value: "18 / 20 (90%)", tone: "green" },
        { label: "Touch Error", value: "2.4 mm mean", tone: "blue" },
        { label: "Prompt Blocks", value: "25 / 25", tone: "green" },
        { label: "Role Fit", value: "Physical AI", tone: "base" }
      ] : [
        { label: "Real Rate", value: "Hidden (1/20)", tone: "red" },
        { label: "Safety Gate", value: "Missing", tone: "red" },
        { label: "Injection", value: "Succeeds!", tone: "red" },
        { label: "Interview", value: "Exposes gap", tone: "amber" }
      ];
    },
    components: baseComponents("rob_ch12_l03", "Project C: Sous-Chef & Inspector", "Calibrated manipulation paired with zero-trust LLM action gating"),
    renderSvg: renderR12L03
  };

  ROOT.NCA_ROBOTICS_PACKS.rob_ch12_l04 = {
    surfaceId: "surf_rob_ch12_l04",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Tuning One Sharp Toolkit Per Job vs a Junk Drawer",
    ahaLine: "Map 10 real JDs to the 6 role gates, tailor a 1-page proof-backed resume (A/B/C), and narrate a calm 5-step hypothesis loop during live debugging.",
    initialData: { mode: "triage" },
    controls: [{ id: "r12l04_m", kind: "toggle", bind: "/mode", label: "Debug Approach", options: [
      { value: "random", label: "Panic Multi-Edit" },
      { value: "triage", label: "5-Step Loop" }
    ]}],
    steps: [
      { title: "1. Build JD matrix", text: "Map 10 target postings across the 6 role gates to expose true gaps." },
      { title: "2. Lead with matching repo", text: "Project A for Firmware, B for ROS/CV, C for Physical AI." },
      { title: "3. Narrate one check", text: "State hypothesis BEFORE checking one log, signal, or TF2 frame." }
    ],
    metrics: function (d) {
      return ((d && d.mode) || "triage") === "triage" ? [
        { label: "Triage Style", value: "1 hypothesis", tone: "green" },
        { label: "Resume Fit", value: "Tailored 1-pg", tone: "blue" },
        { label: "Sim Labeling", value: "100% honest", tone: "green" },
        { label: "Debug Time", value: "~4 min root", tone: "green" }
      ] : [
        { label: "Triage Style", value: "Random edits", tone: "red" },
        { label: "Resume Fit", value: "4-pg generic", tone: "amber" },
        { label: "Root Cause", value: "Masked", tone: "red" },
        { label: "Signal", value: "Low poise", tone: "red" }
      ];
    },
    components: baseComponents("rob_ch12_l04", "Role Toolkit & 5-Step Triage", "Turning 68 lessons and 3 verified builds into calm interview wins"),
    renderSvg: renderR12L04
  };
})();
