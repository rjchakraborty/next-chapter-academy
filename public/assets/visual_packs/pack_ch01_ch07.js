/* Next Chapter A2UI Visual Explainer Pack: Chapters 01-07
 * Dark obsidian illustrated SVG explainers anchored to each chapter's everyday analogy.
 * Zero external URLs, zero em dashes, readable labels >= 10.5px.
 */
(function () {
  "use strict";

  var ROOT = typeof window !== "undefined" ? window : globalThis;
  ROOT.NCA_A2UI_PACKS = ROOT.NCA_A2UI_PACKS || {};

  var FONT = "-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif";
  var MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

  function svgOpen(ariaLabel, bg) {
    var canvas = bg || "#09090d";
    return (
      '<svg viewBox="0 0 720 270" role="img" aria-label="' +
      escAttr(ariaLabel) +
      '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;font-family:' +
      FONT +
      ';">' +
      '<rect x="0" y="0" width="720" height="270" rx="14" fill="' +
      canvas +
      '"/>' +
      '<rect x="0.75" y="0.75" width="718.5" height="268.5" rx="13.25" fill="none" stroke="#222630" stroke-width="1"/>'
    );
  }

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

  /* Simple top-view human head + shoulders bust rotated toward center */
  function personBust(cx, cy, angleDeg, fillBody, fillHead, stroke, scale) {
    var s = scale || 1;
    return (
      '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + angleDeg.toFixed(1) + ') scale(' + s + ')">' +
      '<path d="M-11,5 C-11,-3 -5,-6 0,-6 C5,-6 11,-3 11,5 C11,8 7,9 0,9 C-7,9 -11,8 -11,5 Z" fill="' + fillBody + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '<circle cx="0" cy="-2" r="5.5" fill="' + fillHead + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '</g>'
    );
  }

  /* Front-view standing person silhouette */
  function standingPerson(x, y, color, stroke, scale) {
    var s = scale || 1;
    return (
      '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<circle cx="0" cy="-28" r="7" fill="' + color + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<path d="M-10,-8 C-10,-16 -5,-19 0,-19 C5,-19 10,-16 10,-8 L10,4 L6,4 L6,18 L1.5,18 L1.5,4 L-1.5,4 L-1.5,18 L-6,18 L-6,4 L-10,4 Z" fill="' + color + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>' +
      '</g>'
    );
  }

  /* Silver scissors icon centered at (x,y), rotated by deg */
  function scissorsIcon(x, y, deg, accentColor, scale) {
    var s = scale || 1;
    var acc = accentColor || "#e4e4e7";
    return (
      '<g transform="translate(' + x + ',' + y + ') rotate(' + deg + ') scale(' + s + ')">' +
      '<line x1="-10" y1="-5" x2="18" y2="3" stroke="' + acc + '" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-10" y1="5" x2="18" y2="-3" stroke="#a1a1aa" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="-13" cy="-7" r="5.5" fill="none" stroke="' + acc + '" stroke-width="2.4"/>' +
      '<circle cx="-13" cy="7" r="5.5" fill="none" stroke="#a1a1aa" stroke-width="2.4"/>' +
      '<circle cx="2" cy="0" r="2" fill="#09090d" stroke="' + acc + '" stroke-width="1.2"/>' +
      '</g>'
    );
  }

  /* ======================================================================
   * CHAPTER 01: Transformers, Self-Attention, and Tokenization
   * Analogy: A Crowded Meeting Room Where Everyone Checks Everyone
   * ====================================================================== */
  function renderCh01(data) {
    var mode = (data && data.mode) || "room10";
    var out = svgOpen("Meeting room self-attention and lost in the middle analogy", "#09090d");

    if (mode === "pdfs40") {
      out += '<defs>';
      out += '<linearGradient id="ch01-spot-l" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#fbbf24" stop-opacity="0.34"/>' +
        '<stop offset="100%" stop-color="#fbbf24" stop-opacity="0.02"/>' +
        '</linearGradient>';
      out += '<linearGradient id="ch01-spot-r" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#60a5fa" stop-opacity="0.32"/>' +
        '<stop offset="100%" stop-color="#60a5fa" stop-opacity="0.02"/>' +
        '</linearGradient>';
      out += '<linearGradient id="ch01-mid-shade" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#09090d" stop-opacity="0"/>' +
        '<stop offset="28%" stop-color="#09090d" stop-opacity="0.78"/>' +
        '<stop offset="72%" stop-color="#09090d" stop-opacity="0.78"/>' +
        '<stop offset="100%" stop-color="#09090d" stop-opacity="0"/>' +
        '</linearGradient>';
      out += '</defs>';

      /* Header */
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">40 Policy PDFs Stuffed Into One Prompt</text>';
      out += pill(502, 13, 194, 24, "Lost in the Middle", "rgba(248,113,113,0.5)", "rgba(248,113,113,0.14)", "#f87171", 11);

      /* Two ceiling lamp fixtures + spotlight cones */
      out += '<polygon points="88,46 168,214 26,214" fill="url(#ch01-spot-l)"/>';
      out += '<polygon points="392,46 446,214 316,214" fill="url(#ch01-spot-r)"/>';
      out += '<rect x="68" y="42" width="40" height="8" rx="4" fill="#2a2f3c" stroke="#fbbf24" stroke-width="1"/>';
      out += '<circle cx="88" cy="50" r="4" fill="#fbbf24"/>';
      out += '<rect x="372" y="42" width="40" height="8" rx="4" fill="#2a2f3c" stroke="#60a5fa" stroke-width="1"/>';
      out += '<circle cx="392" cy="50" r="4" fill="#60a5fa"/>';

      /* Shelf base */
      out += '<rect x="28" y="210" width="420" height="10" rx="3" fill="#222630" stroke="#333948" stroke-width="1"/>';

      /* 40 policy PDF spines standing upright */
      for (var i = 0; i < 40; i++) {
        var px = 38 + i * 9.9;
        var ph = 78 + ((i * 7) % 10);
        var py = 210 - ph;
        var fill = "#1e222b";
        var stroke = "#323846";
        if (i === 0 || i === 1) {
          fill = "#2d2a1f";
          stroke = "#fbbf24";
          py -= 10;
          ph += 10;
        } else if (i === 38 || i === 39) {
          fill = "#1b2838";
          stroke = "#60a5fa";
          py -= 10;
          ph += 10;
        } else if (i === 19) {
          fill = "#26171b";
          stroke = "#f87171";
          py -= 18;
          ph += 18;
        }
        out += '<rect x="' + px.toFixed(1) + '" y="' + py + '" width="8.2" height="' + ph + '" rx="1.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (i === 19 ? 1.5 : 0.8) + '"/>';
      }

      /* Shadow shroud across middle PDFs */
      out += '<rect x="92" y="106" width="292" height="104" fill="url(#ch01-mid-shade)"/>';

      /* Popped-up PDF #20 callout */
      out += '<rect x="166" y="74" width="144" height="44" rx="8" fill="#181216" stroke="#f87171" stroke-width="1.3" stroke-dasharray="4 3"/>';
      out += '<text x="238" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">PDF #20 (Shadow)</text>';
      out += '<text x="238" y="108" text-anchor="middle" font-size="10.8" fill="#e4e4e7">"Refund = 30 days"</text>';
      out += '<line x1="230" y1="118" x2="230" y2="128" stroke="#f87171" stroke-width="1.2" stroke-dasharray="2 2"/>';

      /* Bright labels for PDF #1 and PDF #40 */
      out += '<text x="58" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">PDF #1</text>';
      out += '<text x="58" y="253" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Bright</text>';
      out += '<text x="238" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">Middle PDFs (#10-#30)</text>';
      out += '<text x="238" y="253" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Dim &amp; missed</text>';
      out += '<text x="415" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">PDF #40</text>';
      out += '<text x="415" y="253" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Bright</text>';

      /* Right side explanation card */
      out += '<rect x="466" y="48" width="230" height="202" rx="12" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="484" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Why dumping 40 PDFs fails</text>';
      out += '<text x="484" y="96" font-size="11" fill="#f87171" font-weight="600">90,000 tokens per question</text>';
      out += '<text x="484" y="114" font-size="10.8" fill="#a1a1aa">Latency jumps past 9 sec</text>';
      out += '<text x="484" y="131" font-size="10.8" fill="#a1a1aa">Monthly bill climbs 8x</text>';
      out += '<line x1="484" y1="146" x2="678" y2="146" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="484" y="166" font-size="10.8" fill="#fbbf24" font-weight="600">Spotlight = Strong Attention</text>';
      out += '<text x="484" y="185" font-size="10.8" fill="#f87171" font-weight="600">Shadow = Lost Middle Fact</text>';
      out += '<line x1="484" y1="200" x2="678" y2="200" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="484" y="220" font-size="10.8" fill="#4ade80" font-weight="600">Fix: Retrieve top 5 chunks</text>';
      out += '<text x="484" y="237" font-size="10.5" fill="#a1a1aa">Not the entire folder stack.</text>';
    } else {
      var is20 = mode === "room20";
      var count = is20 ? 20 : 10;
      var cx = 232;
      var cy = 148;
      var tableR = 68;
      var seatR = 92;

      out += '<defs>';
      out += '<radialGradient id="ch01-glow-' + mode + '" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="' + (is20 ? "#f87171" : "#60a5fa") + '" stop-opacity="' + (is20 ? "0.26" : "0.14") + '"/>' +
        '<stop offset="100%" stop-color="#09090d" stop-opacity="0"/>' +
        '</radialGradient>';
      out += '</defs>';

      /* Title & top pill */
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (is20 ? "20 Engineers at One Table: Chaos!" : "10 Engineers at One Table: Clear") +
        '</text>';
      out += pill(
        488, 13, 208, 24,
        is20 ? "20 x 20 = 400 checks" : "10 x 10 = 100 checks",
        is20 ? "rgba(248,113,113,0.5)" : "rgba(96,165,250,0.45)",
        is20 ? "rgba(248,113,113,0.14)" : "rgba(96,165,250,0.14)",
        is20 ? "#f87171" : "#60a5fa",
        11
      );

      /* Ambient center glow */
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="118" fill="url(#ch01-glow-' + mode + ')"/>';

      /* Conference table */
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (tableR + 4) + '" fill="#151821" stroke="#2f3545" stroke-width="2"/>';
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (tableR - 3) + '" fill="#1b202b" stroke="#272c3a" stroke-width="1"/>';

      /* Seat coordinates */
      var pts = [];
      for (var p = 0; p < count; p++) {
        var ang = (p / count) * Math.PI * 2 - Math.PI / 2;
        pts.push({
          tx: cx + Math.cos(ang) * (tableR - 10),
          ty: cy + Math.sin(ang) * (tableR - 10),
          sx: cx + Math.cos(ang) * seatR,
          sy: cy + Math.sin(ang) * seatR,
          deg: (ang * 180) / Math.PI - 90
        });
      }

      /* Eye-contact lines inside the table */
      var lineColor = is20 ? "#f87171" : "#60a5fa";
      var lineOp = is20 ? "0.28" : "0.34";
      var lineW = is20 ? "0.8" : "1.05";
      out += '<g stroke="' + lineColor + '" stroke-opacity="' + lineOp + '" stroke-width="' + lineW + '">';
      for (var a = 0; a < count; a++) {
        for (var b = a + 1; b < count; b++) {
          out += '<line x1="' + pts[a].tx.toFixed(1) + '" y1="' + pts[a].ty.toFixed(1) +
            '" x2="' + pts[b].tx.toFixed(1) + '" y2="' + pts[b].ty.toFixed(1) + '"/>';
        }
      }
      out += '</g>';

      /* Draw one bright highlight ray fan from Engineer #1 to show "checking everyone" */
      if (!is20) {
        out += '<g stroke="#4ade80" stroke-opacity="0.72" stroke-width="1.3">';
        for (var k = 1; k < count; k++) {
          out += '<line x1="' + pts[0].tx.toFixed(1) + '" y1="' + pts[0].ty.toFixed(1) +
            '" x2="' + pts[k].tx.toFixed(1) + '" y2="' + pts[k].ty.toFixed(1) + '"/>';
        }
        out += '</g>';
      }

      /* People seated around table */
      for (var s = 0; s < count; s++) {
        var isSpeaker = s === 0;
        var bFill = isSpeaker ? "#1d4ed8" : (is20 ? "#31242b" : "#282e3d");
        var hFill = isSpeaker ? "#60a5fa" : (is20 ? "#f87171" : "#94a3b8");
        var st = isSpeaker ? "#93c5fd" : (is20 ? "#7f1d1d" : "#475569");
        out += personBust(pts[s].sx, pts[s].sy, pts[s].deg, bFill, hFill, st, is20 ? 0.8 : 1.0);
      }

      /* Center table badge */
      out += '<rect x="' + (cx - 38) + '" y="' + (cy - 14) + '" width="76" height="28" rx="8" fill="#09090d" fill-opacity="0.88" stroke="' + (is20 ? "#f87171" : "#60a5fa") + '" stroke-width="1.2"/>';
      out += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (is20 ? "#f87171" : "#e4e4e7") + '">' + (is20 ? "400 lines" : "100 lines") + '</text>';

      /* Bridge label beneath table */
      out += '<text x="' + cx + '" y="256" text-anchor="middle" font-size="11" fill="#a1a1aa">Each person = 1 Token · Eye-contact = Self-Attention</text>';

      /* Right explanation card */
      out += '<rect x="448" y="48" width="248" height="202" rx="12" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="466" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">2x people = 4x eye-contact work</text>';

      /* Bar comparison */
      out += '<text x="466" y="99" font-size="10.8" fill="#a1a1aa">10 engineers (100)</text>';
      out += '<rect x="466" y="106" width="52" height="14" rx="4" fill="#60a5fa"/>';
      out += '<text x="526" y="117" font-size="10.8" font-weight="600" fill="#60a5fa">1x baseline</text>';

      out += '<text x="466" y="140" font-size="10.8" fill="#a1a1aa">20 engineers (400)</text>';
      out += '<rect x="466" y="147" width="206" height="14" rx="4" fill="' + (is20 ? "#f87171" : "#3b2c31") + '"/>';
      out += '<text x="466" y="177" font-size="11" font-weight="700" fill="' + (is20 ? "#f87171" : "#fbbf24") + '">' + (is20 ? "4x slower! (n squared)" : "4x jump when doubled") + '</text>';

      out += '<line x1="466" y1="190" x2="678" y2="190" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="466" y="210" font-size="10.8" fill="#e4e4e7">1k tokens  -&gt;   1M pairs</text>';
      out += '<text x="466" y="229" font-size="10.8" fill="#f87171" font-weight="600">10k tokens -&gt; 100M pairs</text>';
    }

    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * CHAPTER 02: Decoding, Temperature, Top-P, and Sampling
   * Analogy: Shaping Slices on a Spinner Wheel
   * ====================================================================== */
  var CH02_WORDS = ["New", "Delhi", "Mumbai", "city", "banana"];
  var CH02_LOGITS = [4.0, 2.5, 1.8, 0.6, -0.5];
  var CH02_COLORS = ["#4ade80", "#60a5fa", "#fbbf24", "#94a3b8", "#f87171"];

  function computeDecoding(data) {
    var tStr = (data && String(data.temp)) || "0.7";
    var temp = parseFloat(tStr);
    if (isNaN(temp)) temp = 0.7;
    var topPStr = (data && String(data.topP)) || "0.90";
    var topP = parseFloat(topPStr);
    if (isNaN(topP)) topP = 0.9;

    var probs = [];
    if (temp <= 0.01) {
      probs = [1.0, 0.0, 0.0, 0.0, 0.0];
    } else {
      var scaled = CH02_LOGITS.map(function (l) { return l / temp; });
      var maxL = Math.max.apply(null, scaled);
      var exps = scaled.map(function (v) { return Math.exp(v - maxL); });
      var sum = exps.reduce(function (a, b) { return a + b; }, 0);
      probs = exps.map(function (v) { return v / sum; });
    }

    var kept = [];
    var cum = 0;
    for (var i = 0; i < probs.length; i++) {
      if (i === 0 || cum < topP - 0.0001) {
        kept.push(probs[i] > 0.0005 || i === 0);
      } else {
        kept.push(false);
      }
      cum += probs[i];
    }
    /* Renormalize kept probabilities for display of active wheel slices */
    var keptSum = 0;
    for (var j = 0; j < probs.length; j++) {
      if (kept[j]) keptSum += probs[j];
    }
    return { temp: temp, tStr: tStr, topP: topP, topPStr: topPStr, probs: probs, kept: kept, keptSum: keptSum };
  }

  function arcPath(cx, cy, r, startRad, endRad) {
    var span = endRad - startRad;
    if (span >= Math.PI * 2 - 0.001) {
      return (
        "M " + cx + " " + (cy - r) +
        " A " + r + " " + r + " 0 1 1 " + cx + " " + (cy + r) +
        " A " + r + " " + r + " 0 1 1 " + cx + " " + (cy - r) + " Z"
      );
    }
    var x1 = cx + r * Math.cos(startRad);
    var y1 = cy + r * Math.sin(startRad);
    var x2 = cx + r * Math.cos(endRad);
    var y2 = cy + r * Math.sin(endRad);
    var large = span > Math.PI ? 1 : 0;
    return (
      "M " + cx + " " + cy +
      " L " + x1.toFixed(2) + " " + y1.toFixed(2) +
      " A " + r + " " + r + " 0 " + large + " 1 " + x2.toFixed(2) + " " + y2.toFixed(2) + " Z"
    );
  }

  function renderCh02(data) {
    var d = computeDecoding(data);
    var out = svgOpen("Spinner wheel showing temperature reshaping slices and top-P scissors cutting tail words", "#09090d");

    /* Prompt header pill */
    out += '<text x="24" y="29" font-size="12.5" font-weight="700" fill="#e4e4e7">Next word after: <tspan fill="#60a5fa">"Capital of India is ___"</tspan></text>';
    out += pill(
      494, 13, 202, 24,
      d.temp <= 0.01 ? "Greedy Winner Takes All" : (d.temp >= 1.2 ? "Wild Flat Spinner" : "Balanced Spinner"),
      d.temp <= 0.01 ? "rgba(96,165,250,0.5)" : (d.temp >= 1.2 ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)"),
      d.temp <= 0.01 ? "rgba(96,165,250,0.14)" : (d.temp >= 1.2 ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)"),
      d.temp <= 0.01 ? "#60a5fa" : (d.temp >= 1.2 ? "#f87171" : "#4ade80"),
      11
    );

    /* Wheel stand base */
    var wcx = 190;
    var wcy = 148;
    var wr = 82;
    out += '<path d="M150,242 L176,216 L204,216 L230,242 Z" fill="#1e222b" stroke="#323846" stroke-width="1.2"/>';
    out += '<rect x="136" y="238" width="108" height="8" rx="4" fill="#282d3a" stroke="#3c4355" stroke-width="1"/>';

    /* Outer wheel rim */
    out += '<circle cx="' + wcx + '" cy="' + wcy + '" r="' + (wr + 5) + '" fill="#151821" stroke="#333948" stroke-width="2"/>';

    /* Pie slices */
    var cur = -Math.PI / 2;
    var cutAngle = null;
    for (var i = 0; i < CH02_WORDS.length; i++) {
      var p = d.probs[i];
      if (p <= 0.002) continue;
      var span = p * Math.PI * 2;
      var end = cur + span;
      var isKept = d.kept[i];
      if (!isKept && cutAngle === null) cutAngle = cur;
      out += '<path d="' + arcPath(wcx, wcy, wr, cur, end) +
        '" fill="' + CH02_COLORS[i] +
        '" fill-opacity="' + (isKept ? "0.86" : "0.18") +
        '" stroke="' + (isKept ? "#09090d" : "#f87171") +
        '" stroke-width="' + (isKept ? "1.8" : "1.2") + '"' +
        (isKept ? "" : ' stroke-dasharray="4 3"') + '/>';

      /* Put word inside big slice */
      if (p >= 0.11) {
        var mid = cur + span / 2;
        var lr = p > 0.7 ? wr * 0.44 : wr * 0.60;
        var lx = wcx + Math.cos(mid) * lr;
        var ly = wcy + Math.sin(mid) * lr;
        if (p > 0.9) { lx = wcx; ly = wcy - 34; }
        var wfs = CH02_WORDS[i].length >= 6 ? 10.5 : 11.5;
        if (p < 0.18) {
          var deg = (mid * 180) / Math.PI;
          if (deg > 90 || deg < -90) deg += 180;
          out += '<text transform="translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ') rotate(' + deg.toFixed(1) + ')" y="3.5" text-anchor="middle" font-size="' + wfs + '" font-weight="800" fill="#09090d">' +
            escText(CH02_WORDS[i]) + '</text>';
        } else {
          out += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) +
            '" text-anchor="middle" font-size="' + wfs + '" font-weight="800" fill="#09090d">' +
            escText(CH02_WORDS[i]) + '</text>';
        }
      }
      cur = end;
    }

    /* Hub rivet */
    out += '<circle cx="' + wcx + '" cy="' + wcy + '" r="10" fill="#09090d" stroke="#e4e4e7" stroke-width="2"/>';
    out += '<circle cx="' + wcx + '" cy="' + wcy + '" r="3.5" fill="#fbbf24"/>';

    /* Top pointer arrow */
    out += '<polygon points="' + wcx + ',' + (wcy - wr + 4) + ' ' + (wcx - 10) + ',' + (wcy - wr - 16) + ' ' + (wcx + 10) + ',' + (wcy - wr - 16) + '" fill="#fbbf24" stroke="#09090d" stroke-width="1.5"/>';

    /* Scissors icon snipping tail when Top-P trims at least one slice */
    var anyCut = d.kept.some(function (k, idx) { return !k && d.probs[idx] > 0.002; });
    if (anyCut) {
      out += scissorsIcon(60, 82, -26, "#f87171", 1.0);
      out += '<line x1="80" y1="80" x2="124" y2="90" stroke="#f87171" stroke-width="1.3" stroke-dasharray="3 2"/>';
      out += '<text x="60" y="114" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">Top-P cuts tail</text>';
    } else if (d.topP >= 0.99 && d.probs[4] > 0.01) {
      out += '<rect x="18" y="84" width="84" height="32" rx="7" fill="rgba(248,113,113,0.14)" stroke="#f87171" stroke-width="1"/>';
      out += '<text x="60" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">"banana" left</text>';
      out += '<text x="60" y="112" text-anchor="middle" font-size="10.5" fill="#fca5a5">on the wheel!</text>';
    }

    /* Thermometer dial in middle */
    var thx = 352;
    out += '<rect x="' + (thx - 28) + '" y="48" width="56" height="200" rx="12" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="' + thx + '" y="68" text-anchor="middle" font-size="10.8" font-weight="700" fill="#e4e4e7">Temp</text>';
    /* Tube */
    out += '<rect x="' + (thx - 7) + '" y="82" width="14" height="106" rx="7" fill="#09090d" stroke="#475569" stroke-width="1.4"/>';
    var fillH = d.temp <= 0.01 ? 14 : (d.temp >= 1.2 ? 96 : 56);
    var tCol = d.temp <= 0.01 ? "#60a5fa" : (d.temp >= 1.2 ? "#f87171" : "#fbbf24");
    out += '<rect x="' + (thx - 4) + '" y="' + (188 - fillH) + '" width="8" height="' + fillH + '" rx="4" fill="' + tCol + '"/>';
    out += '<circle cx="' + thx + '" cy="196" r="14" fill="#09090d" stroke="#475569" stroke-width="1.4"/>';
    out += '<circle cx="' + thx + '" cy="196" r="10" fill="' + tCol + '"/>';
    /* Ticks */
    out += '<line x1="' + (thx + 10) + '" y1="92" x2="' + (thx + 16) + '" y2="92" stroke="#71717a" stroke-width="1.2"/>';
    out += '<line x1="' + (thx + 10) + '" y1="132" x2="' + (thx + 16) + '" y2="132" stroke="#71717a" stroke-width="1.2"/>';
    out += '<line x1="' + (thx + 10) + '" y1="172" x2="' + (thx + 16) + '" y2="172" stroke="#71717a" stroke-width="1.2"/>';
    out += '<text x="' + thx + '" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="' + tCol + '">' + d.tStr + '</text>';
    out += '<text x="' + thx + '" y="242" text-anchor="middle" font-size="10.5" fill="#a1a1aa">' + (d.temp <= 0.01 ? "Cool" : (d.temp >= 1.2 ? "Hot" : "Warm")) + '</text>';

    /* Right panel: probability bars */
    out += '<rect x="400" y="48" width="296" height="200" rx="12" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="418" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">Spinner Slice Sizes (Top-P = ' + d.topPStr + ')</text>';

    for (var b = 0; b < CH02_WORDS.length; b++) {
      var by = 88 + b * 27;
      var pct = Math.round(d.probs[b] * 100);
      var barMax = 152;
      var barW = Math.max(d.probs[b] > 0.002 ? 3 : 0, Math.round(d.probs[b] * barMax));
      var ok = d.kept[b];

      out += '<text x="418" y="' + (by + 12) + '" font-size="11.5" font-weight="600" fill="' + (ok ? "#e4e4e7" : "#71717a") + '">' + escText(CH02_WORDS[b]) + '</text>';
      out += '<rect x="478" y="' + (by + 2) + '" width="' + barMax + '" height="13" rx="4" fill="#1f232e"/>';
      if (barW > 0) {
        out += '<rect x="478" y="' + (by + 2) + '" width="' + barW + '" height="13" rx="4" fill="' + CH02_COLORS[b] + '" fill-opacity="' + (ok ? "0.92" : "0.24") + '"/>';
      }
      if (!ok && d.probs[b] > 0.002) {
        out += '<text x="640" y="' + (by + 12) + '" font-size="10.5" font-weight="700" fill="#f87171">CUT</text>';
      } else {
        out += '<text x="640" y="' + (by + 12) + '" font-size="11" font-weight="600" fill="' + (ok ? "#e4e4e7" : "#71717a") + '">' + pct + '%</text>';
      }
    }

    out += '<line x1="418" y1="224" x2="678" y2="224" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="418" y="239" font-size="10.5" fill="#a1a1aa">Wheel = Softmax · Scissors = Top-P</text>';

    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * CHAPTER 03: KV Cache, Prefill vs Decode, and Quantization
   * Analogy: Reading the Recipe Once vs Flipping Through Sticky Notes
   * ====================================================================== */
  function stickyNote(x, y, deg, line1, line2, muted) {
    var bg = muted ? "#181b22" : "#fbbf24";
    var fg = muted ? "#71717a" : "#18181b";
    var bd = muted ? "#3f3f46" : "#d97706";
    var dash = muted ? ' stroke-dasharray="4 3"' : "";
    return (
      '<g transform="translate(' + x + ',' + y + ') rotate(' + deg + ')">' +
      '<rect x="-36" y="-22" width="72" height="44" rx="4" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.2"' + dash + '/>' +
      (muted ? "" : '<circle cx="0" cy="-16" r="3" fill="#dc2626"/>') +
      '<text x="0" y="-1" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + fg + '">' + escText(line1) + '</text>' +
      '<text x="0" y="13" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + fg + '">' + escText(line2) + '</text>' +
      '</g>'
    );
  }

  function cookingPot(cx, cy, steamColor) {
    var out = "";
    /* Burner flame */
    out += '<rect x="' + (cx - 46) + '" y="' + (cy + 34) + '" width="92" height="8" rx="4" fill="#2a2f3c"/>';
    out += '<ellipse cx="' + (cx - 22) + '" cy="' + (cy + 32) + '" rx="8" ry="5" fill="#f97316" fill-opacity="0.8"/>';
    out += '<ellipse cx="' + cx + '" cy="' + (cy + 32) + '" rx="10" ry="6" fill="#fbbf24" fill-opacity="0.85"/>';
    out += '<ellipse cx="' + (cx + 22) + '" cy="' + (cy + 32) + '" rx="8" ry="5" fill="#f97316" fill-opacity="0.8"/>';
    /* Handles */
    out += '<rect x="' + (cx - 56) + '" y="' + (cy - 4) + '" width="14" height="8" rx="4" fill="none" stroke="#a1a1aa" stroke-width="2.6"/>';
    out += '<rect x="' + (cx + 42) + '" y="' + (cy - 4) + '" width="14" height="8" rx="4" fill="none" stroke="#a1a1aa" stroke-width="2.6"/>';
    /* Pot body */
    out += '<path d="M' + (cx - 44) + ',' + (cy - 10) + ' L' + (cx + 44) + ',' + (cy - 10) + ' L' + (cx + 38) + ',' + (cy + 28) + ' Q' + cx + ',' + (cy + 34) + ' ' + (cx - 38) + ',' + (cy + 28) + ' Z" fill="#2d3444" stroke="#94a3b8" stroke-width="1.5"/>';
    /* Rim + broth */
    out += '<ellipse cx="' + cx + '" cy="' + (cy - 10) + '" rx="44" ry="8" fill="#475569" stroke="#cbd5e1" stroke-width="1.2"/>';
    out += '<ellipse cx="' + cx + '" cy="' + (cy - 9) + '" rx="38" ry="5.5" fill="#d97706" fill-opacity="0.72"/>';
    /* Wooden spoon */
    out += '<line x1="' + (cx + 12) + '" y1="' + (cy - 6) + '" x2="' + (cx + 34) + '" y2="' + (cy - 34) + '" stroke="#d4a373" stroke-width="4" stroke-linecap="round"/>';
    /* Steam wisps */
    out += '<path d="M' + (cx - 20) + ',' + (cy - 22) + ' Q' + (cx - 28) + ',' + (cy - 34) + ' ' + (cx - 18) + ',' + (cy - 44) + '" fill="none" stroke="' + steamColor + '" stroke-width="2" stroke-linecap="round" opacity="0.65"/>';
    out += '<path d="M' + (cx - 2) + ',' + (cy - 24) + ' Q' + (cx - 10) + ',' + (cy - 38) + ' ' + (cx + 2) + ',' + (cy - 48) + '" fill="none" stroke="' + steamColor + '" stroke-width="2" stroke-linecap="round" opacity="0.7"/>';
    return out;
  }

  function recipeBook(x, y, highlight, label) {
    var out = "";
    var bd = highlight ? "#f87171" : "#60a5fa";
    out += '<g transform="translate(' + x + ',' + y + ')">';
    /* Book cover */
    out += '<rect x="0" y="0" width="144" height="98" rx="6" fill="#2a2f3c" stroke="' + bd + '" stroke-width="1.6"/>';
    /* Left & right open pages */
    out += '<path d="M8,8 Q38,2 72,10 L72,88 Q38,80 8,88 Z" fill="#e4e4e7"/>';
    out += '<path d="M136,8 Q106,2 72,10 L72,88 Q106,80 136,88 Z" fill="#d4d4d8"/>';
    /* Spine crease */
    out += '<line x1="72" y1="10" x2="72" y2="88" stroke="#71717a" stroke-width="1.5"/>';
    /* Page text lines */
    out += '<text x="40" y="27" text-anchor="middle" font-size="10.5" font-weight="700" fill="#18181b">Page 1</text>';
    for (var l = 0; l < 4; l++) {
      out += '<line x1="18" y1="' + (38 + l * 10) + '" x2="62" y2="' + (38 + l * 10) + '" stroke="#71717a" stroke-width="2" stroke-linecap="round"/>';
      out += '<line x1="82" y1="' + (30 + l * 10) + '" x2="124" y2="' + (30 + l * 10) + '" stroke="#71717a" stroke-width="2" stroke-linecap="round"/>';
    }
    out += '<text x="72" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="' + bd + '">' + escText(label) + '</text>';
    out += '</g>';
    return out;
  }

  function renderCh03(data) {
    var mode = (data && data.mode) || "sticky";
    var out = svgOpen("Recipe book with sticky notes as KV cache and FP16 versus INT4 GPU shelf", "#09090d");

    if (mode === "quant") {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">70B Model on One 80 GB GPU Shelf</text>';
      out += pill(498, 13, 198, 24, "INT4 = 4x smaller weights", "rgba(74,222,128,0.5)", "rgba(74,222,128,0.14)", "#4ade80", 11);

      /* Shelf 1: FP16 overflowing */
      out += '<text x="34" y="64" font-size="12" font-weight="700" fill="#f87171">FP16 (2 bytes/param) -> 140 GB</text>';
      /* Metal shelf representing 80 GB */
      out += '<rect x="34" y="120" width="380" height="10" rx="3" fill="#2a2f3c" stroke="#475569" stroke-width="1"/>';
      out += '<text x="224" y="144" text-anchor="middle" font-size="10.5" fill="#a1a1aa">80 GB GPU VRAM Shelf Limit</text>';
      out += '<line x1="414" y1="68" x2="414" y2="128" stroke="#f87171" stroke-width="2" stroke-dasharray="4 3"/>';

      /* 4 giant heavy bricks totaling 140 GB (each ~35GB) */
      for (var i = 0; i < 4; i++) {
        var bx = 38 + i * 144;
        var falling = i >= 2;
        var rot = i === 3 ? ' transform="rotate(10 ' + (bx + 65) + ' 118)"' : "";
        out += '<g' + rot + '><rect x="' + bx + '" y="' + (falling ? (i === 3 ? 88 : 78) : 74) + '" width="136" height="45" rx="6" fill="' + (falling ? "#3b1c22" : "#2b2f3c") + '" stroke="' + (falling ? "#f87171" : "#64748b") + '" stroke-width="1.5"/>';
        out += '<text x="' + (bx + 68) + '" y="' + (falling ? (i === 3 ? 115 : 105) : 101) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (falling ? "#fca5a5" : "#e4e4e7") + '">' + (i < 2 ? "35 GB Brick" : "OVERFLOW") + '</text></g>';
      }
      out += pill(592, 50, 102, 24, "OOM CRASH!", "rgba(248,113,113,0.6)", "rgba(248,113,113,0.2)", "#f87171", 10.5);

      /* Shelf 2: INT4 fits cleanly */
      out += '<text x="34" y="176" font-size="12" font-weight="700" fill="#4ade80">INT4 (0.5 bytes/param) -> 35 GB</text>';
      out += '<rect x="34" y="232" width="380" height="10" rx="3" fill="#2a2f3c" stroke="#4ade80" stroke-width="1.2"/>';
      /* Compact INT4 block */
      out += '<rect x="38" y="186" width="166" height="45" rx="6" fill="#172c22" stroke="#4ade80" stroke-width="1.6"/>';
      out += '<text x="121" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#4ade80">70B INT4 = 35 GB</text>';
      out += '<text x="121" y="222" text-anchor="middle" font-size="10.5" fill="#a7f3d0">Fits easily!</text>';

      /* Free room on shelf filled with yellow sticky notes (KV Cache) */
      out += '<rect x="212" y="186" width="198" height="45" rx="6" fill="rgba(251,191,36,0.1)" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 3"/>';
      for (var n = 0; n < 4; n++) {
        out += '<rect x="' + (222 + n * 28) + '" y="196" width="22" height="24" rx="3" fill="#fbbf24" transform="rotate(' + ((n % 2 === 0 ? -4 : 4)) + ' ' + (233 + n * 28) + ' 208)"/>';
      }
      out += '<text x="366" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">+45 GB</text>';
      out += '<text x="366" y="220" text-anchor="middle" font-size="10.5" fill="#fde68a">KV Notes</text>';

      /* Summary badge right side */
      out += '<rect x="448" y="176" width="248" height="72" rx="12" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="466" y="199" font-size="11.5" font-weight="700" fill="#4ade80">Room for 20+ long chats</text>';
      out += '<text x="466" y="218" font-size="10.8" fill="#a1a1aa">FP16: 140 GB  ·  INT8: 70 GB</text>';
      out += '<text x="466" y="236" font-size="10.8" fill="#e4e4e7">INT4:  35 GB  (weights only)</text>';
    } else {
      var isSticky = mode === "sticky";
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (isSticky ? "Cooking With Sticky Notes (KV Cache ON)" : "No Sticky Notes: Re-Reading Page 1 Every Pinch") +
        '</text>';
      out += pill(
        488, 13, 208, 24,
        isSticky ? "Fast Decode: Quick Glance" : "Slow Decode: Re-Read All",
        isSticky ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)",
        isSticky ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
        isSticky ? "#4ade80" : "#f87171",
        11
      );

      /* Left: Open recipe book */
      out += recipeBook(28, 118, !isSticky, isSticky ? "Read ONCE (Prefill)" : "Re-Read Every Word!");

      /* Top-center: Corkboard with sticky notes */
      out += '<rect x="210" y="48" width="270" height="74" rx="10" fill="#171922" stroke="' + (isSticky ? "#d97706" : "#3f3f46") + '" stroke-width="1.4"/>';
      out += stickyNote(260, 84, -4, "Salt: 1 tsp", "KV Cache", !isSticky);
      out += stickyNote(345, 82, 3, "Heat: Med", "KV Cache", !isSticky);
      out += stickyNote(430, 85, -2, "Sim: 12 min", "KV Cache", !isSticky);

      /* Cooking pot on stove */
      out += cookingPot(345, 198, isSticky ? "#e4e4e7" : "#f87171");

      /* Action arrows */
      if (isSticky) {
        /* Green arrow from book -> sticky notes once */
        out += '<path d="M126,114 Q158,76 204,78" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="5 3"/>';
        out += '<polygon points="208,78 199,73 199,83" fill="#4ade80"/>';
        out += '<text x="150" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Jot once</text>';
        /* Quick glance arrow from pot -> sticky notes */
        out += '<line x1="345" y1="158" x2="345" y2="128" stroke="#fbbf24" stroke-width="2.2"/>';
        out += '<polygon points="345,123 339,132 351,132" fill="#fbbf24"/>';
        out += '<text x="415" y="146" font-size="10.8" font-weight="700" fill="#fbbf24">Quick glance!</text>';
      } else {
        /* Red looped arrows from pot all the way back to Page 1 */
        out += '<path d="M294,188 Q232,190 176,166" fill="none" stroke="#f87171" stroke-width="2.4"/>';
        out += '<polygon points="172,164 182,162 178,172" fill="#f87171"/>';
        out += '<path d="M294,210 Q232,226 176,192" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="5 3"/>';
        out += '<text x="234" y="160" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">Re-read ch.1</text>';
        out += '<text x="234" y="230" text-anchor="middle" font-size="10.5" fill="#fca5a5">every pinch of salt!</text>';
      }

      /* Right side cook + card */
      out += '<rect x="506" y="48" width="190" height="202" rx="12" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
      /* Chef silhouette with toque hat */
      out += standingPerson(552, 130, isSticky ? "#334155" : "#3f1f26", isSticky ? "#60a5fa" : "#f87171", 0.95);
      out += '<path d="M542,96 C540,86 548,80 552,85 C556,80 564,86 562,96 Z" fill="#e4e4e7"/>';
      out += '<text x="582" y="102" font-size="11.5" font-weight="700" fill="' + (isSticky ? "#4ade80" : "#f87171") + '">' + (isSticky ? "Calm Chef" : "Overwhelmed") + '</text>';
      out += '<text x="582" y="119" font-size="10.5" fill="#a1a1aa">' + (isSticky ? "Saves minutes" : "Wastes GPU") + '</text>';

      out += '<line x1="522" y1="162" x2="680" y2="162" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="522" y="182" font-size="10.8" font-weight="700" fill="#fbbf24">Sticky Notes = KV Cache</text>';
      out += '<text x="522" y="201" font-size="10.5" fill="#e4e4e7">Prefill: read prompt once</text>';
      out += '<text x="522" y="218" font-size="10.5" fill="#e4e4e7">Decode: add 1 token/step</text>';
      out += '<text x="522" y="236" font-size="10.5" fill="#a1a1aa">' + (isSticky ? "Switch to Quant for VRAM" : "Without cache: slow!") + '</text>';
    }

    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * CHAPTER 04: Chunking, PDF Parsing, and Ingestion Pipelines
   * Analogy: Shredding a Restaurant Menu Into Random Strips
   * ====================================================================== */
  function renderCh04(data) {
    var mode = (data && data.mode) || "shred";
    var out = svgOpen("Restaurant menu shredded into useless strips versus parent-child index card link", "#09090d");

    if (mode === "parent_child") {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Parent-Child Chunking: Search Small, Send Full Menu</text>';
      out += pill(504, 13, 192, 24, "Meaning Survives!", "rgba(74,222,128,0.5)", "rgba(74,222,128,0.14)", "#4ade80", 11);

      /* Left: small crisp index card (Child Chunk) */
      out += '<g transform="translate(36,74)">';
      out += '<rect x="0" y="0" width="218" height="122" rx="10" fill="#18211d" stroke="#4ade80" stroke-width="1.6"/>';
      out += '<rect x="0" y="0" width="218" height="28" rx="10" fill="rgba(74,222,128,0.18)"/>';
      out += '<text x="109" y="19" text-anchor="middle" font-size="10.8" font-weight="700" fill="#4ade80">INDEX CARD (CHILD CHUNK)</text>';
      out += '<text x="18" y="54" font-size="13" font-weight="700" fill="#e4e4e7">Paneer Butter Masala</text>';
      out += '<text x="18" y="75" font-size="10.8" fill="#a1a1aa">Rich tomato gravy · Veg main</text>';
      out += '<rect x="18" y="88" width="144" height="22" rx="11" fill="rgba(96,165,250,0.16)" stroke="#60a5fa" stroke-width="1"/>';
      out += '<text x="90" y="103" text-anchor="middle" font-size="10.5" font-weight="600" fill="#60a5fa">Used for crisp search</text>';
      out += '<circle cx="218" cy="61" r="6" fill="#09090d" stroke="#fbbf24" stroke-width="2.4"/>';
      out += '</g>';

      /* Dotted golden thread connecting Child Card -> Parent Menu */
      out += '<path d="M260,135 C304,135 316,170 364,142" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="6 4"/>';
      out += '<rect x="272" y="106" width="84" height="24" rx="12" fill="#231d10" stroke="#fbbf24" stroke-width="1"/>';
      out += '<text x="314" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">Parent Thread</text>';

      /* Right: Full intact Restaurant Menu Card (Parent Chunk) */
      out += '<g transform="translate(366,54)">';
      out += '<circle cx="0" cy="88" r="6" fill="#09090d" stroke="#fbbf24" stroke-width="2.4"/>';
      out += '<rect x="4" y="0" width="320" height="176" rx="10" fill="#181b22" stroke="#4ade80" stroke-width="1.8"/>';
      out += '<rect x="14" y="10" width="300" height="156" rx="6" fill="none" stroke="#334155" stroke-width="1"/>';
      out += '<text x="164" y="34" text-anchor="middle" font-size="12.5" font-weight="800" letter-spacing="1.2" fill="#fbbf24">SPICE HOUSE MENU</text>';
      out += '<line x1="64" y1="42" x2="264" y2="42" stroke="#475569" stroke-width="1"/>';
      out += '<text x="28" y="64" font-size="10.8" font-weight="700" fill="#60a5fa">MAIN COURSE (FULL ROW INTACT)</text>';
      out += '<rect x="24" y="72" width="280" height="44" rx="6" fill="rgba(74,222,128,0.1)" stroke="rgba(74,222,128,0.45)" stroke-width="1"/>';
      out += '<text x="34" y="92" font-size="11.5" font-weight="700" fill="#e4e4e7">Paneer Butter Masala . . . . . Rs 320</text>';
      out += '<text x="34" y="108" font-size="10.5" fill="#4ade80">(contains dairy · mild spice)</text>';
      out += '<text x="34" y="138" font-size="11" fill="#a1a1aa">Dal Tadka . . . . . . . . . . . . . Rs 220</text>';
      out += '<text x="34" y="156" font-size="10.5" fill="#71717a">(vegan · tempered garlic)</text>';
      out += '</g>';

      /* Bottom customer answer bar */
      out += pill(120, 238, 480, 24, "Answer: \"Paneer Butter Masala is Rs 320 and contains dairy.\"", "rgba(74,222,128,0.45)", "rgba(74,222,128,0.12)", "#4ade80", 11);
    } else {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Blind 50-Char Cut Tears Dish Name From Price</text>';
      out += pill(504, 13, 192, 24, "Broken Context!", "rgba(248,113,113,0.5)", "rgba(248,113,113,0.14)", "#f87171", 11);

      /* Left: Intact original menu with vertical red cut line */
      out += '<g transform="translate(26,64)">';
      out += '<rect x="0" y="0" width="234" height="154" rx="10" fill="#181b22" stroke="#3f4758" stroke-width="1.4"/>';
      out += '<text x="117" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#fbbf24">SPICE HOUSE MENU</text>';
      out += '<line x1="28" y1="36" x2="206" y2="36" stroke="#475569" stroke-width="1"/>';
      out += '<text x="18" y="60" font-size="10.5" font-weight="700" fill="#a1a1aa">MAINS</text>';
      out += '<text x="16" y="88" font-size="11" font-weight="700" fill="#e4e4e7">Paneer Butter</text>';
      out += '<text x="142" y="88" font-size="11" font-weight="700" fill="#e4e4e7">.. Rs 320</text>';
      out += '<text x="16" y="106" font-size="10.5" fill="#cbd5e1">Masala</text>';
      out += '<text x="142" y="106" font-size="10.5" fill="#cbd5e1">(dairy)</text>';
      out += '<text x="16" y="134" font-size="10.8" fill="#71717a">Dal Tadka</text>';
      out += '<text x="142" y="134" font-size="10.8" fill="#71717a">.. Rs 220</text>';
      /* Vertical red slice cut */
      out += '<line x1="128" y1="42" x2="128" y2="152" stroke="#f87171" stroke-width="2.4" stroke-dasharray="6 4"/>';
      out += '</g>';

      /* Scissors right at top edge of cut line (clear of header text) */
      out += scissorsIcon(154, 54, 90, "#f87171", 0.96);

      /* Arrow pointing from cut menu to torn strips */
      out += '<line x1="268" y1="136" x2="300" y2="136" stroke="#f87171" stroke-width="2"/>';
      out += '<polygon points="306,136 297,130 297,142" fill="#f87171"/>';

      /* Two drifting torn strips with jagged inner edges */
      out += '<g transform="translate(314,66) rotate(-5)">';
      out += '<path d="M0,0 L166,0 L158,20 L168,40 L158,60 L166,80 L0,80 Z" fill="#23191d" stroke="#f87171" stroke-width="1.5"/>';
      out += '<text x="14" y="24" font-size="10.5" font-weight="700" fill="#f87171">STRIP A (Chunk 1)</text>';
      out += '<text x="14" y="45" font-size="11.5" font-weight="700" fill="#e4e4e7">Paneer Butter Masala</text>';
      out += '<text x="14" y="66" font-size="10.5" fill="#fca5a5">No price! No allergen!</text>';
      out += '</g>';

      out += '<g transform="translate(506,92) rotate(6)">';
      out += '<path d="M10,0 L182,0 L182,80 L10,80 L0,60 L10,40 L0,20 Z" fill="#23191d" stroke="#fbbf24" stroke-width="1.5"/>';
      out += '<text x="20" y="24" font-size="10.5" font-weight="700" fill="#fbbf24">STRIP B (Chunk 2)</text>';
      out += '<text x="20" y="45" font-size="11.5" font-weight="700" fill="#e4e4e7">... Rs 320 (dairy)</text>';
      out += '<text x="20" y="66" font-size="10.5" fill="#fde68a">Which dish is Rs 320?</text>';
      out += '</g>';

      /* Confused customer bottom */
      out += standingPerson(364, 232, "#334155", "#94a3b8", 0.72);
      out += '<rect x="386" y="198" width="286" height="38" rx="10" fill="#181b22" stroke="#f87171" stroke-width="1.2"/>';
      out += '<text x="529" y="216" text-anchor="middle" font-size="10.8" font-weight="700" fill="#e4e4e7">Customer: "How much is Paneer?"</text>';
      out += '<text x="529" y="230" text-anchor="middle" font-size="10.5" fill="#f87171">Bot guesses wrong or says "not found".</text>';

      out += '<text x="142" y="248" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Same bug breaks HR leave rules &amp; PDF tables</text>';
    }

    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * CHAPTER 05: Embeddings, Cosine Similarity, and HNSW vs IVF
   * Analogy: Airport, Highway, Local Street Instead of Checking Every House
   * ====================================================================== */
  function airplaneIcon(x, y, scale) {
    var s = scale || 1;
    return (
      '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M-18,2 L12,2 C18,2 21,-1 21,-3 C21,-5 18,-6 12,-6 L3,-6 L-6,-15 L-11,-15 L-4,-6 L-14,-6 L-19,-11 L-22,-11 L-18,-2 Z" fill="#60a5fa" stroke="#e0f2fe" stroke-width="0.9"/>' +
      '</g>'
    );
  }

  function carIcon(x, y, scale) {
    var s = scale || 1;
    return (
      '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M-16,2 L-14,-5 L-6,-10 L8,-10 L14,-4 L18,-2 L18,4 L-16,4 Z" fill="#fbbf24" stroke="#09090d" stroke-width="1"/>' +
      '<rect x="-6" y="-8" width="11" height="5" rx="1" fill="#09090d" opacity="0.72"/>' +
      '<circle cx="-10" cy="5" r="3.5" fill="#18181b" stroke="#e4e4e7" stroke-width="1.2"/>' +
      '<circle cx="11" cy="5" r="3.5" fill="#18181b" stroke="#e4e4e7" stroke-width="1.2"/>' +
      '</g>'
    );
  }

  function cafeIcon(x, y) {
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
      /* Awning + cafe box */
      '<rect x="-24" y="-8" width="48" height="30" rx="3" fill="#1f2924" stroke="#4ade80" stroke-width="1.4"/>' +
      '<path d="M-27,-8 L27,-8 L24,-18 L-24,-18 Z" fill="#4ade80" fill-opacity="0.85"/>' +
      /* Coffee cup inside */
      '<rect x="-8" y="1" width="15" height="12" rx="2" fill="#e4e4e7"/>' +
      '<path d="M7,3 C11,3 11,10 7,10" fill="none" stroke="#e4e4e7" stroke-width="1.8"/>' +
      '<path d="M-4,-3 Q-6,-7 -3,-10" fill="none" stroke="#fbbf24" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M2,-3 Q0,-7 3,-10" fill="none" stroke="#fbbf24" stroke-width="1.4" stroke-linecap="round"/>' +
      '<text x="0" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Cafe!</text>' +
      '</g>'
    );
  }

  function houseIcon(x, y, label, checkedBad) {
    var bd = checkedBad ? "#f87171" : "#3f4758";
    var bg = checkedBad ? "#26171b" : "#1a1d24";
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
      '<polygon points="-17,0 0,-13 17,0" fill="#2a2f3c" stroke="' + bd + '" stroke-width="1"/>' +
      '<rect x="-14" y="0" width="28" height="22" rx="1" fill="' + bg + '" stroke="' + bd + '" stroke-width="1"/>' +
      '<rect x="-5" y="8" width="10" height="14" rx="1" fill="#09090d" stroke="' + bd + '" stroke-width="1"/>' +
      (checkedBad ? '<text x="14" y="-6" font-size="11" font-weight="800" fill="#f87171">X</text>' : "") +
      '<text x="0" y="35" text-anchor="middle" font-size="10.5" fill="#a1a1aa">' + escText(label) + '</text>' +
      '</g>'
    );
  }

  function renderCh05(data) {
    var mode = (data && data.mode) || "hnsw";
    var out = svgOpen("HNSW airport highway local street layers versus brute force knocking on ten million doors", "#09090d");

    if (mode === "brute") {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Brute Force Scan: Knock on All 10,000,000 Doors</text>';
      out += pill(504, 13, 192, 24, "10M checks = Slow!", "rgba(248,113,113,0.5)", "rgba(248,113,113,0.14)", "#f87171", 11);

      /* Street strip */
      out += '<rect x="26" y="138" width="668" height="32" rx="4" fill="#171922" stroke="#282d3a" stroke-width="1"/>';
      out += '<line x1="36" y1="154" x2="684" y2="154" stroke="#475569" stroke-width="1.5" stroke-dasharray="10 8"/>';

      /* Row of houses being knocked on */
      out += houseIcon(58, 92, "#1", true);
      out += houseIcon(118, 92, "#2", true);
      out += houseIcon(178, 92, "#3", true);
      out += houseIcon(238, 92, "#4", true);
      out += houseIcon(298, 92, "#5", false);

      /* Huge ellipsis representing millions of doors */
      out += '<rect x="342" y="72" width="146" height="44" rx="10" fill="#1c1518" stroke="#f87171" stroke-width="1.2" stroke-dasharray="4 3"/>';
      out += '<text x="415" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f87171">... 9,999,992 ...</text>';
      out += '<text x="415" y="108" text-anchor="middle" font-size="10.5" fill="#fca5a5">more doors</text>';

      out += houseIcon(536, 92, "#9.99M", false);
      out += cafeIcon(634, 96);

      /* Exhausted person knocking on door #4 */
      out += standingPerson(238, 204, "#3b232a", "#f87171", 0.92);
      out += '<rect x="44" y="182" width="166" height="40" rx="10" fill="#181216" stroke="#f87171" stroke-width="1.2"/>';
      out += '<text x="127" y="199" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">"Not this door..."</text>';
      out += '<text x="127" y="214" text-anchor="middle" font-size="10.5" fill="#e4e4e7">9,999,996 left to check</text>';

      /* Red exhaustive trail */
      out += '<path d="M58,154 L238,154 L536,154 L634,154" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="5 4"/>';
      out += '<polygon points="642,154 632,148 632,160" fill="#f87171"/>';

      out += pill(296, 206, 386, 30, "Same as comparing cosine similarity against every single vector.", "rgba(248,113,113,0.4)", "rgba(248,113,113,0.1)", "#fca5a5", 10.8);
    } else {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">HNSW Search: Airport -&gt; Highway -&gt; Local Street</text>';
      out += pill(504, 13, 192, 24, "~6 Hops Out of 10M!", "rgba(74,222,128,0.5)", "rgba(74,222,128,0.14)", "#4ade80", 11);

      /* Layer 2: Sky & Airports */
      out += '<rect x="26" y="48" width="668" height="60" rx="10" fill="#101829" stroke="#1e3a5f" stroke-width="1"/>';
      out += pill(38, 65, 136, 26, "Layer 2 · Airports", "rgba(96,165,250,0.45)", "rgba(96,165,250,0.14)", "#60a5fa", 10.8);
      /* Clouds */
      out += '<path d="M292,70 Q299,60 310,66 Q320,58 330,68 Q336,74 328,78 L292,78 Z" fill="#1e293b"/>';
      out += '<path d="M472,68 Q480,58 492,64 Q502,58 510,68 Q514,74 506,76 L472,76 Z" fill="#1e293b"/>';
      /* Airport hubs + flight arc */
      out += '<circle cx="222" cy="84" r="9" fill="#09090d" stroke="#60a5fa" stroke-width="2.4"/>';
      out += '<text x="222" y="103" text-anchor="middle" font-size="10.5" fill="#93c5fd">Hub A</text>';
      out += '<circle cx="442" cy="84" r="9" fill="#09090d" stroke="#60a5fa" stroke-width="2.4"/>';
      out += '<text x="442" y="103" text-anchor="middle" font-size="10.5" fill="#93c5fd">Hub B</text>';
      out += '<path d="M232,80 Q332,48 432,80" fill="none" stroke="#60a5fa" stroke-width="2.2" stroke-dasharray="6 4"/>';
      out += airplaneIcon(334, 62, 1.0);
      out += pill(556, 65, 122, 24, "Hop 1: Big jump", "rgba(96,165,250,0.35)", "rgba(96,165,250,0.1)", "#93c5fd", 10.5);

      /* Drop connector 2 -> 1 */
      out += '<line x1="442" y1="95" x2="442" y2="128" stroke="#60a5fa" stroke-width="2" stroke-dasharray="3 2"/>';
      out += '<polygon points="442,134 437,125 447,125" fill="#60a5fa"/>';

      /* Layer 1: Highway */
      out += '<rect x="26" y="116" width="668" height="60" rx="10" fill="#18181f" stroke="#3f3f46" stroke-width="1"/>';
      out += pill(38, 133, 136, 26, "Layer 1 · Highway", "rgba(251,191,36,0.45)", "rgba(251,191,36,0.14)", "#fbbf24", 10.8);
      /* Highway asphalt */
      out += '<rect x="196" y="138" width="352" height="22" rx="4" fill="#27272a"/>';
      out += '<line x1="204" y1="149" x2="540" y2="149" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="10 8"/>';
      out += carIcon(490, 146, 1.0);
      out += '<circle cx="442" cy="149" r="6" fill="#fbbf24"/>';
      out += '<circle cx="536" cy="149" r="6" fill="#fbbf24"/>';
      out += pill(556, 134, 122, 24, "Hop 2: City exit", "rgba(251,191,36,0.35)", "rgba(251,191,36,0.1)", "#fde68a", 10.5);

      /* Drop connector 1 -> 0 */
      out += '<line x1="536" y1="156" x2="536" y2="196" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 2"/>';
      out += '<polygon points="536,202 531,193 541,193" fill="#fbbf24"/>';

      /* Layer 0: Local Street */
      out += '<rect x="26" y="184" width="668" height="70" rx="10" fill="#101b16" stroke="#1e4231" stroke-width="1"/>';
      out += pill(38, 206, 136, 26, "Layer 0 · Street", "rgba(74,222,128,0.45)", "rgba(74,222,128,0.14)", "#4ade80", 10.8);
      /* Houses skipped */
      out += '<rect x="218" y="210" width="24" height="18" rx="2" fill="#1a1d24" stroke="#334155" stroke-width="1"/>';
      out += '<rect x="268" y="210" width="24" height="18" rx="2" fill="#1a1d24" stroke="#334155" stroke-width="1"/>';
      out += '<rect x="318" y="210" width="24" height="18" rx="2" fill="#1a1d24" stroke="#334155" stroke-width="1"/>';
      out += '<rect x="368" y="210" width="24" height="18" rx="2" fill="#1a1d24" stroke="#334155" stroke-width="1"/>';
      out += '<text x="305" y="244" text-anchor="middle" font-size="10.5" fill="#71717a">Millions of houses skipped!</text>';
      /* Walking pin -> Cafe */
      out += '<circle cx="536" cy="216" r="6" fill="#4ade80"/>';
      out += '<line x1="544" y1="216" x2="588" y2="216" stroke="#4ade80" stroke-width="2.4"/>';
      out += '<polygon points="594,216 585,211 585,221" fill="#4ade80"/>';
      out += cafeIcon(628, 212);
    }

    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * CHAPTER 06: Hybrid Search (BM25 + Dense), RRF, and Reranking
   * Analogy: Combining Medal Ranks Instead of Apples and Oranges
   * ====================================================================== */
  function librarianIcon(x, y, dimmed) {
    var op = dimmed ? ' opacity="0.4"' : "";
    return (
      '<g transform="translate(' + x + ',' + y + ')"' + op + '>' +
      /* Thought cloud */
      '<ellipse cx="0" cy="-64" rx="58" ry="18" fill="#152236" stroke="#60a5fa" stroke-width="1.2"/>' +
      '<circle cx="-10" cy="-42" r="4" fill="#152236" stroke="#60a5fa" stroke-width="1"/>' +
      '<text x="0" y="-60" text-anchor="middle" font-size="10.8" font-weight="600" fill="#93c5fd">"broken login"</text>' +
      /* Hair bun + head */
      '<circle cx="0" cy="-26" r="5" fill="#64748b"/>' +
      '<circle cx="0" cy="-16" r="10" fill="#334155" stroke="#60a5fa" stroke-width="1.4"/>' +
      /* Round glasses */
      '<circle cx="-4" cy="-16" r="3.2" fill="none" stroke="#e4e4e7" stroke-width="1.2"/>' +
      '<circle cx="4" cy="-16" r="3.2" fill="none" stroke="#e4e4e7" stroke-width="1.2"/>' +
      '<line x1="-0.8" y1="-16" x2="0.8" y2="-16" stroke="#e4e4e7" stroke-width="1"/>' +
      /* Body + book */
      '<path d="M-16,14 C-16,-2 -8,-6 0,-6 C8,-6 16,-2 16,14 Z" fill="#1e3a5f" stroke="#60a5fa" stroke-width="1.3"/>' +
      '<rect x="-10" y="2" width="20" height="14" rx="2" fill="#60a5fa" stroke="#e0f2fe" stroke-width="0.9"/>' +
      '<text x="0" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">Dense (Librarian)</text>' +
      '</g>'
    );
  }

  function detectiveIcon(x, y, dimmed) {
    var op = dimmed ? ' opacity="0.32"' : "";
    return (
      '<g transform="translate(' + x + ',' + y + ')"' + op + '>' +
      /* Exact code badge */
      '<rect x="-54" y="-80" width="108" height="28" rx="6" fill="#231d10" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<text x="0" y="-62" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fbbf24" font-family="' + MONO + '">AUTH-1003</text>' +
      /* Hat + Head */
      '<path d="M-16,-22 L16,-22 L10,-34 L-10,-34 Z" fill="#44403c" stroke="#fbbf24" stroke-width="1.2"/>' +
      '<line x1="-19" y1="-22" x2="19" y2="-22" stroke="#fbbf24" stroke-width="2"/>' +
      '<circle cx="0" cy="-13" r="9.5" fill="#334155" stroke="#fbbf24" stroke-width="1.2"/>' +
      /* Shoulders + magnifying glass */
      '<path d="M-16,14 C-16,-1 -8,-5 0,-5 C8,-5 16,-1 16,14 Z" fill="#292524" stroke="#fbbf24" stroke-width="1.3"/>' +
      '<circle cx="-18" cy="-2" r="9" fill="#09090d" fill-opacity="0.6" stroke="#e4e4e7" stroke-width="2.2"/>' +
      '<line x1="-24" y1="5" x2="-31" y2="14" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>' +
      '<text x="0" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">BM25 (Detective)</text>' +
      '</g>'
    );
  }

  function renderCh06(data) {
    var mode = (data && data.mode) || "hybrid";
    var out = svgOpen("Librarian and detective combining Olympic medal ranks instead of apples and oranges", "#09090d");

    if (mode === "raw_bug") {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Raw Score Bug: Adding Apples (0-1) + Oranges (18.7)</text>';
      out += pill(504, 13, 192, 24, "Broken Balance!", "rgba(248,113,113,0.5)", "rgba(248,113,113,0.14)", "#f87171", 11);

      /* Tilted balance scale */
      var pivotX = 360;
      var pivotY = 148;
      /* Base stand */
      out += '<polygon points="360,148 336,214 384,214" fill="#222630" stroke="#64748b" stroke-width="1.5"/>';
      out += '<rect x="312" y="212" width="96" height="10" rx="4" fill="#2a2f3c" stroke="#64748b" stroke-width="1.2"/>';

      /* Heavily tipped beam (tilted +16 deg right side down!) */
      out += '<line x1="210" y1="104" x2="510" y2="190" stroke="#e4e4e7" stroke-width="5" stroke-linecap="round"/>';
      out += '<circle cx="' + pivotX + '" cy="' + pivotY + '" r="8" fill="#f87171" stroke="#09090d" stroke-width="2"/>';

      /* Left pan (floating way up) with tiny Apple */
      out += '<line x1="210" y1="104" x2="188" y2="132" stroke="#94a3b8" stroke-width="1.3"/>';
      out += '<line x1="210" y1="104" x2="232" y2="132" stroke="#94a3b8" stroke-width="1.3"/>';
      out += '<path d="M174,132 L246,132 L238,140 L182,140 Z" fill="#334155" stroke="#60a5fa" stroke-width="1.2"/>';
      /* Small apple */
      out += '<circle cx="210" cy="121" r="10" fill="#4ade80" stroke="#166534" stroke-width="1.2"/>';
      out += '<line x1="210" y1="111" x2="213" y2="106" stroke="#78350f" stroke-width="2"/>';
      out += '<text x="210" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4ade80">Dense: 0.84</text>';

      /* Right pan (slammed down) with huge Orange */
      out += '<line x1="510" y1="190" x2="482" y2="210" stroke="#94a3b8" stroke-width="1.3"/>';
      out += '<line x1="510" y1="190" x2="538" y2="210" stroke="#94a3b8" stroke-width="1.3"/>';
      out += '<path d="M466,210 L554,210 L546,218 L474,218 Z" fill="#334155" stroke="#fbbf24" stroke-width="1.2"/>';
      /* Giant orange */
      out += '<circle cx="510" cy="180" r="28" fill="#f97316" stroke="#7c2d12" stroke-width="1.6"/>';
      out += '<text x="510" y="185" text-anchor="middle" font-size="12" font-weight="800" fill="#09090d">18.7</text>';
      out += '<text x="510" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24">BM25: 18.7</text>';

      /* Characters shocked */
      out += librarianIcon(92, 166, false);
      out += detectiveIcon(630, 166, false);

      /* Garbage equation pill */
      out += pill(170, 236, 380, 24, "0.84 + 18.7 = 19.54 (BM25 drowns out Dense!)", "rgba(248,113,113,0.5)", "rgba(248,113,113,0.14)", "#f87171", 10.8);
    } else {
      var isHybrid = mode === "hybrid";
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (isHybrid ? "Hybrid Search + RRF: Combine Medal Ranks Fairly" : "Dense Only Misses Exact Error Code AUTH-1003") +
        '</text>';
      out += pill(
        494, 13, 202, 24,
        isHybrid ? "Both Judges Agree!" : "Exact Code Missed!",
        isHybrid ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)",
        isHybrid ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
        isHybrid ? "#4ade80" : "#f87171",
        11
      );

      /* Left: Librarian */
      out += librarianIcon(106, 136, false);
      out += '<text x="106" y="186" text-anchor="middle" font-size="10.5" fill="#a1a1aa">#1 Doc A · #2 Doc C</text>';

      /* Right: Detective */
      out += detectiveIcon(614, 136, !isHybrid);
      out += '<text x="614" y="186" text-anchor="middle" font-size="10.5" fill="' + (isHybrid ? "#a1a1aa" : "#f87171") + '">' + (isHybrid ? "#1 Doc B · #2 Doc A" : "TURNED OFF!") + '</text>';

      /* Feeder arrows to podium */
      out += '<path d="M168,142 Q204,136 244,148" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 3"/>';
      out += '<polygon points="248,150 238,142 238,153" fill="#60a5fa"/>';
      if (isHybrid) {
        out += '<path d="M552,142 Q516,136 476,148" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3"/>';
        out += '<polygon points="472,150 482,142 482,153" fill="#fbbf24"/>';
      } else {
        out += '<line x1="546" y1="128" x2="482" y2="162" stroke="#f87171" stroke-width="2" stroke-dasharray="3 3"/>';
        out += '<rect x="546" y="198" width="136" height="32" rx="7" fill="#231417" stroke="#f87171" stroke-width="1.2"/>';
        out += '<text x="614" y="218" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">AUTH-1003 Lost!</text>';
      }

      /* Center Olympic Medal Podium */
      /* 2nd place (left silver) */
      out += '<rect x="256" y="160" width="66" height="60" rx="5" fill="#252936" stroke="#94a3b8" stroke-width="1.4"/>';
      out += '<text x="289" y="185" text-anchor="middle" font-size="14" font-weight="800" fill="#e4e4e7">2nd</text>';
      out += '<text x="289" y="204" text-anchor="middle" font-size="10.8" font-weight="600" fill="#a1a1aa">' + (isHybrid ? "Doc B" : "Doc A") + '</text>';

      /* 1st place (center gold) */
      out += '<rect x="326" y="128" width="70" height="92" rx="5" fill="' + (isHybrid ? "#2b2412" : "#251c20") + '" stroke="' + (isHybrid ? "#fbbf24" : "#f87171") + '" stroke-width="1.8"/>';
      out += '<text x="361" y="158" text-anchor="middle" font-size="16" font-weight="800" fill="' + (isHybrid ? "#fbbf24" : "#f87171") + '">1st</text>';
      out += '<text x="361" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#e4e4e7">' + (isHybrid ? "Doc A" : "Doc C") + '</text>';
      out += '<text x="361" y="198" text-anchor="middle" font-size="10.5" fill="' + (isHybrid ? "#4ade80" : "#fca5a5") + '">' + (isHybrid ? "0.0325" : "Wrong!") + '</text>';

      /* Medal ribbon hovering above 1st */
      if (isHybrid) {
        out += '<path d="M351,98 L361,116 L371,98" fill="none" stroke="#60a5fa" stroke-width="3"/>';
        out += '<circle cx="361" cy="116" r="11" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>';
        out += '<text x="361" y="120" text-anchor="middle" font-size="10.5" font-weight="900" fill="#18181b">1</text>';
      }

      /* 3rd place (right bronze) */
      out += '<rect x="400" y="176" width="66" height="44" rx="5" fill="#1f1d1d" stroke="#71717a" stroke-width="1.3"/>';
      out += '<text x="433" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="#a1a1aa">3rd</text>';
      out += '<text x="433" y="213" text-anchor="middle" font-size="10.5" fill="#71717a">' + (isHybrid ? "Doc C" : "Doc D") + '</text>';

      /* Bottom bridge formula */
      out += pill(146, 236, 428, 24, isHybrid ? "RRF = 1/(60 + rank_dense) + 1/(60 + rank_bm25)" : "Vibes alone fail on SKUs, invoice IDs, and error codes.", "rgba(96,165,250,0.35)", "rgba(96,165,250,0.08)", "#cbd5e1", 10.5);
    }

    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * CHAPTER 07: Multi-Tenant ACL Filtering and Query Rewriting
   * Analogy: Picking From Your Own Wing vs Turned Away at Exit
   * ====================================================================== */
  function securityGuard(x, y) {
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
      /* Peaked cap */
      '<path d="M-11,-34 L11,-34 L13,-28 L-13,-28 Z" fill="#1e293b" stroke="#f87171" stroke-width="1.2"/>' +
      '<circle cx="0" cy="-22" r="7.5" fill="#334155" stroke="#e4e4e7" stroke-width="1.2"/>' +
      /* Uniform body */
      '<path d="M-11,-2 C-11,-11 -6,-14 0,-14 C6,-14 11,-11 11,-2 L11,10 L6,10 L6,22 L1.5,22 L1.5,10 L-1.5,10 L-1.5,22 L-6,22 L-6,10 L-11,10 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>' +
      /* Shield badge */
      '<path d="M2,-9 L6,-9 L6,-4 L4,-2 L2,-4 Z" fill="#fbbf24"/>' +
      /* Raised stop hand */
      '<line x1="-11" y1="-6" x2="-22" y2="-14" stroke="#e4e4e7" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="-24" cy="-16" r="4.5" fill="#f87171"/>' +
      '</g>'
    );
  }

  function bookStack(x, y, colors) {
    var out = '<g transform="translate(' + x + ',' + y + ')">';
    for (var i = 0; i < colors.length; i++) {
      out += '<rect x="0" y="' + (-i * 6.5) + '" width="22" height="5.5" rx="1.5" fill="' + colors[i] + '" stroke="#09090d" stroke-width="0.7"/>';
    }
    out += '</g>';
    return out;
  }

  function renderCh07(data) {
    var mode = (data && data.mode) || "post_filter";
    var out = svgOpen("Library wing badge pre-filter versus exit security guard post-filter", "#09090d");

    if (mode === "pre_filter") {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Pre-Filtering: ID Badge Unlocks ONLY Company A Wing</text>';
      out += pill(504, 13, 192, 24, "10/10 Valid · 0 Leaked", "rgba(74,222,128,0.5)", "rgba(74,222,128,0.14)", "#4ade80", 11);

      /* Company A Wing (top, unlocked green) */
      out += '<rect x="130" y="50" width="440" height="86" rx="10" fill="#101c16" stroke="#4ade80" stroke-width="1.6"/>';
      out += '<text x="148" y="72" font-size="11.5" font-weight="700" fill="#4ade80">COMPANY A WING (tenant_id = "A")</text>';
      /* Shelf with 10 green/blue Co A books */
      for (var a = 0; a < 10; a++) {
        out += '<rect x="' + (152 + a * 18) + '" y="84" width="13" height="36" rx="2" fill="' + (a % 2 === 0 ? "#4ade80" : "#60a5fa") + '" stroke="#09090d" stroke-width="1"/>';
      }
      /* Happy person carrying 10 valid books toward Exit */
      out += standingPerson(432, 110, "#1d4ed8", "#60a5fa", 0.85);
      out += bookStack(444, 102, ["#4ade80", "#60a5fa", "#4ade80", "#60a5fa", "#4ade80", "#60a5fa"]);
      out += '<text x="518" y="102" text-anchor="middle" font-size="10.8" font-weight="700" fill="#4ade80">All 10</text>';
      out += '<text x="518" y="116" text-anchor="middle" font-size="10.5" fill="#a7f3d0">valid!</text>';

      /* ID Badge Scanner at left door */
      out += '<rect x="28" y="56" width="84" height="72" rx="10" fill="#13161d" stroke="#4ade80" stroke-width="1.4"/>';
      out += '<rect x="44" y="68" width="52" height="32" rx="5" fill="#1e3a5f" stroke="#60a5fa" stroke-width="1.3"/>';
      out += '<text x="70" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">ID: A</text>';
      out += '<text x="70" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Badge OK</text>';
      out += '<line x1="112" y1="92" x2="128" y2="92" stroke="#4ade80" stroke-width="2.4"/>';

      /* Exit door on right */
      out += '<rect x="588" y="56" width="106" height="72" rx="10" fill="#101c16" stroke="#4ade80" stroke-width="1.5"/>';
      out += '<text x="641" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4ade80">EXIT</text>';
      out += '<text x="641" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#e4e4e7">10 / 10</text>';
      out += '<text x="641" y="118" text-anchor="middle" font-size="10.5" fill="#a7f3d0">Co. A docs</text>';

      /* Thick firewall wall separating wings */
      out += '<line x1="130" y1="146" x2="570" y2="146" stroke="#fbbf24" stroke-width="3" stroke-dasharray="10 6"/>';
      out += pill(274, 136, 156, 20, "DB Firewall Wall", "rgba(251,191,36,0.5)", "#09090d", "#fbbf24", 10.5);

      /* Company B Wing (bottom, locked dark red) */
      out += '<rect x="130" y="158" width="440" height="72" rx="10" fill="#181216" stroke="#7f1d1d" stroke-width="1.5"/>';
      out += '<text x="148" y="182" font-size="11.5" font-weight="700" fill="#f87171">COMPANY B WING (LOCKED)</text>';
      for (var b = 0; b < 9; b++) {
        out += '<rect x="' + (152 + b * 18) + '" y="192" width="13" height="28" rx="2" fill="#7f1d1d" opacity="0.55" stroke="#09090d" stroke-width="1"/>';
      }
      /* Padlock icon on locked wing */
      out += '<rect x="466" y="188" width="24" height="20" rx="4" fill="#f87171"/>';
      out += '<path d="M472,188 L472,181 C472,176 484,176 484,181 L484,188" fill="none" stroke="#f87171" stroke-width="3"/>';
      out += '<text x="526" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">0 Leaked</text>';

      out += '<text x="360" y="254" text-anchor="middle" font-size="10.8" fill="#a1a1aa">Never rely on prompt instructions alone: filter tenant_id inside the DB before search.</text>';
    } else {
      out += '<text x="26" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Post-Filtering: Grab 10 Anywhere, Guard Stops 9 at Exit</text>';
      out += pill(496, 13, 200, 24, "Only 1/10 Book Left!", "rgba(248,113,113,0.5)", "rgba(248,113,113,0.14)", "#f87171", 11);

      /* Wide-open unseparated library hall */
      out += '<rect x="28" y="48" width="466" height="176" rx="10" fill="#171419" stroke="#f87171" stroke-width="1.4" stroke-dasharray="6 4"/>';
      out += '<text x="46" y="72" font-size="11.5" font-weight="700" fill="#e4e4e7">ONE MIXED LIBRARY HALL (No Wing Lock!)</text>';

      /* Bookshelf mixing 9 red Co.B books + 1 blue Co.A book */
      out += '<rect x="48" y="84" width="218" height="48" rx="6" fill="#1f1b24" stroke="#3f3f46" stroke-width="1"/>';
      for (var k = 0; k < 10; k++) {
        var isA = k === 6;
        out += '<rect x="' + (58 + k * 20) + '" y="92" width="15" height="32" rx="2" fill="' + (isA ? "#60a5fa" : "#ef4444") + '" stroke="#09090d" stroke-width="1"/>';
      }
      out += '<text x="157" y="150" text-anchor="middle" font-size="10.5" fill="#fca5a5">9 red = Co. B  ·  1 blue = Co. A</text>';

      /* Person carrying huge mixed stack toward exit guard */
      out += standingPerson(330, 174, "#334155", "#94a3b8", 0.92);
      out += bookStack(344, 168, ["#ef4444", "#ef4444", "#ef4444", "#ef4444", "#60a5fa", "#ef4444", "#ef4444", "#ef4444", "#ef4444", "#ef4444"]);
      out += '<text x="330" y="212" text-anchor="middle" font-size="10.5" fill="#e4e4e7">Grabs top K=10</text>';

      /* Arrow toward guard */
      out += '<line x1="378" y1="148" x2="410" y2="148" stroke="#f87171" stroke-width="2"/>';
      out += '<polygon points="416,148 406,142 406,154" fill="#f87171"/>';

      /* Security guard inside exit gate */
      out += securityGuard(452, 152);
      out += '<text x="452" y="198" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">EXIT GUARD</text>';

      /* Right side: Confiscated pile + lonely 1 valid book */
      out += '<rect x="526" y="54" width="166" height="82" rx="10" fill="#241317" stroke="#f87171" stroke-width="1.4"/>';
      out += '<text x="609" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">CONFISCATED (9)</text>';
      out += bookStack(598, 112, ["#ef4444", "#ef4444", "#ef4444", "#ef4444", "#ef4444", "#ef4444"]);
      out += '<text x="609" y="129" text-anchor="middle" font-size="10.5" fill="#fca5a5">Belong to Co. B!</text>';

      out += '<rect x="526" y="148" width="166" height="76" rx="10" fill="#131922" stroke="#60a5fa" stroke-width="1.4"/>';
      out += '<text x="609" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">DELIVERED (1 / 10)</text>';
      out += '<rect x="580" y="182" width="58" height="10" rx="2" fill="#60a5fa"/>';
      out += '<text x="609" y="210" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Small tenant starved</text>';

      out += '<text x="360" y="254" text-anchor="middle" font-size="10.8" fill="#a1a1aa">When Company B owns 90% of docs, post-filtering often leaves Company A with 0 results.</text>';
    }

    out += "</svg>";
    return out;
  }

  /* ======================================================================
   * PACK REGISTRATION (Chapters 01 - 07)
   * ====================================================================== */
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

  ROOT.NCA_A2UI_PACKS.ch01_transformers_attention = {
    surfaceId: "surf_ch01",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A Crowded Meeting Room Where Everyone Checks Everyone",
    ahaLine: "Self-attention is eye-contact across the table: double the room and checks quadruple, while stuffing 40 PDFs hides the middle fact in shadow.",
    initialData: { mode: "room10" },
    controls: [
      {
        id: "ch01_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Scene View",
        options: [
          { value: "room10", label: "10 People (100)" },
          { value: "room20", label: "20 People (400)" },
          { value: "pdfs40", label: "40 PDFs (Shadow)" }
        ]
      }
    ],
    steps: [
      { title: "1. Text becomes tokens", text: "A tokenizer splits sentences, JSON keys, and SKUs into small pieces before the model reads them." },
      { title: "2. Everyone checks everyone", text: "Naive self-attention compares every token with every other token, growing as n squared." },
      { title: "3. Edges shine, middle fades", text: "Dumping 40 policy PDFs pushes costs up 8x while facts in the middle get missed." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "room10";
      if (mode === "room20") {
        return [
          { label: "Room Size", value: "20 tokens", tone: "amber" },
          { label: "Attention Pairs", value: "400 (4x)", tone: "red" },
          { label: "Cost Curve", value: "O(n squared)", tone: "red" },
          { label: "Production Tip", value: "Rerank top 5", tone: "green" }
        ];
      }
      if (mode === "pdfs40") {
        return [
          { label: "Prompt Size", value: "~90k tokens", tone: "red" },
          { label: "Latency", value: "9s+ (8x bill)", tone: "red" },
          { label: "PDF #20 Recall", value: "Shadow / Miss", tone: "amber" },
          { label: "Better Pattern", value: "RAG top 5", tone: "green" }
        ];
      }
      return [
        { label: "Room Size", value: "10 tokens", tone: "blue" },
        { label: "Attention Pairs", value: "100 (1x)", tone: "green" },
        { label: "Cost Curve", value: "O(n squared)", tone: "base" },
        { label: "Key Risk", value: "Lost in Middle", tone: "amber" }
      ];
    },
    components: baseComponents(
      "ch01_transformers_attention",
      "A Crowded Meeting Room",
      "Each person = 1 token · Eye-contact lines = Self-Attention"
    ),
    renderSvg: renderCh01
  };

  ROOT.NCA_A2UI_PACKS.ch02_decoding_sampling = {
    surfaceId: "surf_ch02",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Shaping Slices on a Spinner Wheel",
    ahaLine: "Temperature reshapes the spinner wheel slices before you spin, and Top-P acts like scissors snipping off weird tail words like \"banana\".",
    initialData: { temp: "0.7", topP: "0.90" },
    controls: [
      {
        id: "ch02_temp",
        kind: "toggle",
        bind: "/temp",
        label: "Temperature",
        options: [
          { value: "0.0", label: "0.0 Greedy" },
          { value: "0.7", label: "0.7 Balanced" },
          { value: "1.4", label: "1.4 Wild" }
        ]
      },
      {
        id: "ch02_top_p",
        kind: "toggle",
        bind: "/topP",
        label: "Top-P Scissors",
        options: [
          { value: "0.90", label: "0.90 Trim Tail" },
          { value: "1.00", label: "1.00 Keep All" }
        ]
      }
    ],
    steps: [
      { title: "1. Raw scores to slices", text: "Softmax turns raw model logits into wheel slices that add up to 100%." },
      { title: "2. Thermometer sets focus", text: "Low temperature shrinks runner-up slices; high temperature flattens the wheel so surprises win." },
      { title: "3. Scissors trim the tail", text: "Top-P cuts away unlikely tail words once the top slices cover your target probability mass." }
    ],
    metrics: function (data) {
      var d = computeDecoding(data);
      var keptCount = d.kept.filter(Boolean).length;
      var winPct = Math.round(d.probs[0] * 100) + "%";
      var bananaRisk = d.kept[4] && d.probs[4] > 0.01;
      return [
        { label: "Top Slice (New)", value: winPct, tone: d.temp <= 0.01 ? "blue" : (d.temp >= 1.2 ? "amber" : "green") },
        { label: "Active Slices", value: keptCount + " / 5", tone: keptCount <= 2 ? "green" : "amber" },
        { label: "Tail \"banana\"", value: bananaRisk ? Math.round(d.probs[4] * 100) + "% LIVE" : "SNIPPED", tone: bananaRisk ? "red" : "green" },
        { label: "JSON Parsing", value: d.temp <= 0.01 ? "Best setting" : "Use temp 0.0", tone: d.temp <= 0.01 ? "green" : "base" }
      ];
    },
    components: baseComponents(
      "ch02_decoding_sampling",
      "Spinner Wheel & Scissors",
      "Softmax sizes the wheel · Temperature dials spread · Top-P cuts the tail"
    ),
    renderSvg: renderCh02
  };

  ROOT.NCA_A2UI_PACKS.ch03_kv_cache_quantization = {
    surfaceId: "surf_ch03",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Reading the Recipe Once vs Flipping Through Sticky Notes",
    ahaLine: "KV Cache is your row of kitchen sticky notes so you never re-read Page 1 per word, and quantization shrinks heavy bricks so 20+ chats fit on one GPU shelf.",
    initialData: { mode: "sticky" },
    controls: [
      {
        id: "ch03_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Scene View",
        options: [
          { value: "sticky", label: "Sticky Notes (KV)" },
          { value: "reread", label: "Re-Read (No KV)" },
          { value: "quant", label: "FP16 vs INT4 Shelf" }
        ]
      }
    ],
    steps: [
      { title: "1. Prefill reads once", text: "The model reads your prompt once and pins key measurements onto sticky notes (KV Cache)." },
      { title: "2. Decode glances back", text: "Each new word reuses those notes instead of re-reading chapter one before every pinch of salt." },
      { title: "3. Quantization saves VRAM", text: "Shrinking a 70B model from FP16 (140 GB) to INT4 (35 GB) frees shelf room for concurrent sticky notes." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "sticky";
      if (mode === "reread") {
        return [
          { label: "Prefill Work", value: "Repeats!", tone: "red" },
          { label: "Decode Speed", value: "Very slow", tone: "red" },
          { label: "GPU Compute", value: "Wasted", tone: "amber" },
          { label: "Fix", value: "Enable KV Cache", tone: "green" }
        ];
      }
      if (mode === "quant") {
        return [
          { label: "70B FP16", value: "140 GB (OOM)", tone: "red" },
          { label: "70B INT8", value: "70 GB", tone: "amber" },
          { label: "70B INT4", value: "35 GB", tone: "green" },
          { label: "80 GB Shelf", value: "+45 GB for KV", tone: "blue" }
        ];
      }
      return [
        { label: "Prefill", value: "Read ONCE", tone: "green" },
        { label: "Decode", value: "Quick glance", tone: "blue" },
        { label: "VRAM Bottleneck", value: "KV Cache grows", tone: "amber" },
        { label: "Next Step", value: "Check FP16/INT4", tone: "base" }
      ];
    },
    components: baseComponents(
      "ch03_kv_cache_quantization",
      "Recipe Book & Sticky Notes",
      "Sticky notes = KV Cache · Heavy bricks = FP16 vs compact INT4"
    ),
    renderSvg: renderCh03
  };

  ROOT.NCA_A2UI_PACKS.ch04_chunking_ingestion = {
    surfaceId: "surf_ch04",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Shredding a Restaurant Menu Into Random Strips",
    ahaLine: "Blind character cuts tear dish names away from their prices; parent-child indexing searches a tiny index card and hands the LLM the full intact menu row.",
    initialData: { mode: "shred" },
    controls: [
      {
        id: "ch04_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Chunking Strategy",
        options: [
          { value: "shred", label: "Shred Menu (Blind)" },
          { value: "parent_child", label: "Parent-Child Link" }
        ]
      }
    ],
    steps: [
      { title: "1. Blind cuts lose links", text: "Slicing every 50 characters splits \"Paneer Butter Masala\" from \"Rs 320, contains dairy\"." },
      { title: "2. Index a tiny card", text: "Parent-child retrieval matches your question against a crisp small summary/heading card." },
      { title: "3. Return the intact parent", text: "A link pulls back the complete menu row and heading so the LLM never guesses missing details." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "shred";
      if (mode === "parent_child") {
        return [
          { label: "Search Precision", value: "Crisp card", tone: "green" },
          { label: "LLM Context", value: "Full row", tone: "green" },
          { label: "Allergen Check", value: "Intact (dairy)", tone: "blue" },
          { label: "Loop Guard", value: "overlap < size", tone: "base" }
        ];
      }
      return [
        { label: "Strip A", value: "No price", tone: "red" },
        { label: "Strip B", value: "No dish name", tone: "red" },
        { label: "Answer Quality", value: "Broken", tone: "amber" },
        { label: "Real-World Bug", value: "Split HR rules", tone: "base" }
      ];
    },
    components: baseComponents(
      "ch04_chunking_ingestion",
      "Shredding a Restaurant Menu",
      "Index card = Child Chunk · Full menu = Parent Chunk"
    ),
    renderSvg: renderCh04
  };

  ROOT.NCA_A2UI_PACKS.ch05_embeddings_ann_hnsw = {
    surfaceId: "surf_ch05",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Airport, Highway, Local Street Instead of Checking Every House",
    ahaLine: "HNSW navigates by layers (airport -> highway -> street) to reach the nearest cafe in ~6 hops instead of knocking on 10,000,000 doors.",
    initialData: { mode: "hnsw" },
    controls: [
      {
        id: "ch05_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Search Method",
        options: [
          { value: "hnsw", label: "HNSW (3 Layers)" },
          { value: "brute", label: "Brute Force (10M)" }
        ]
      }
    ],
    steps: [
      { title: "1. Hop between airports", text: "Top layer edges span huge distances across the embedding map to narrow the region fast." },
      { title: "2. Switch to highways", text: "Middle layers take medium jumps down to the right neighborhood cluster." },
      { title: "3. Walk the local street", text: "Layer 0 checks a handful of neighbors and lands right at the matching cafe." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "hnsw";
      if (mode === "brute") {
        return [
          { label: "Doors Checked", value: "10,000,000", tone: "red" },
          { label: "Search Speed", value: "Too slow", tone: "red" },
          { label: "RAM (Raw f32)", value: "~61.4 GB", tone: "amber" },
          { label: "Better Way", value: "HNSW / IVF", tone: "green" }
        ];
      }
      return [
        { label: "Approx Hops", value: "~6 hops", tone: "green" },
        { label: "Layers", value: "Air · Hwy · St", tone: "blue" },
        { label: "RAM (Raw f32)", value: "~61.4 GB", tone: "amber" },
        { label: "Gotcha", value: "Same embed model", tone: "base" }
      ];
    },
    components: baseComponents(
      "ch05_embeddings_ann_hnsw",
      "Airport, Highway, Local Street",
      "Fast multi-layer travel vs knocking on 10M doors"
    ),
    renderSvg: renderCh05
  };

  ROOT.NCA_A2UI_PACKS.ch06_hybrid_rrf_rerank = {
    surfaceId: "surf_ch06",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Combining Medal Ranks Instead of Apples and Oranges",
    ahaLine: "Dense search gets vibes while BM25 catches exact codes; RRF fuses their medal ranks cleanly instead of blindly adding 0.84 + 18.7.",
    initialData: { mode: "hybrid" },
    controls: [
      {
        id: "ch06_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Fusion Mode",
        options: [
          { value: "hybrid", label: "Hybrid + RRF" },
          { value: "dense_only", label: "Dense Only" },
          { value: "raw_bug", label: "Raw Score Bug" }
        ]
      }
    ],
    steps: [
      { title: "1. Two different specialists", text: "The Librarian (Dense) understands meaning; the Detective (BM25) spots exact SKU/error codes." },
      { title: "2. Do not add raw scores", text: "Adding cosine (0.84) to BM25 (18.7) mixes incompatible scales so BM25 always dominates." },
      { title: "3. Fuse medal ranks via RRF", text: "Using 1/(60+rank) rewards documents that both judges rank near the top." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "hybrid";
      if (mode === "dense_only") {
        return [
          { label: "Vibe Queries", value: "Good", tone: "green" },
          { label: "AUTH-1003 Code", value: "MISSED!", tone: "red" },
          { label: "BM25 Detective", value: "OFF", tone: "amber" },
          { label: "Fix", value: "Add BM25 + RRF", tone: "blue" }
        ];
      }
      if (mode === "raw_bug") {
        return [
          { label: "Dense Scale", value: "0 to 1 (0.84)", tone: "blue" },
          { label: "BM25 Scale", value: "Unbounded (18.7)", tone: "amber" },
          { label: "Sum Result", value: "19.54 (Skewed)", tone: "red" },
          { label: "Fix", value: "Fuse ranks (k=60)", tone: "green" }
        ];
      }
      return [
        { label: "1st Place", value: "Doc A (0.0325)", tone: "green" },
        { label: "2nd Place", value: "Doc B (0.0164)", tone: "blue" },
        { label: "3rd Place", value: "Doc C (0.0161)", tone: "base" },
        { label: "AUTH-1003", value: "Caught!", tone: "green" }
      ];
    },
    components: baseComponents(
      "ch06_hybrid_rrf_rerank",
      "Librarian, Detective & Podium",
      "Combine medal ranks fairly instead of apples and oranges"
    ),
    renderSvg: renderCh06
  };

  ROOT.NCA_A2UI_PACKS.ch07_multitenant_acl_rewriting = {
    surfaceId: "surf_ch07",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Picking From Your Own Wing vs Getting Turned Away at the Exit",
    ahaLine: "Post-filtering lets the guard confiscate 9 of 10 books at the exit; pre-filtering unlocks only your company's wing so you walk out with 10/10 valid docs.",
    initialData: { mode: "post_filter" },
    controls: [
      {
        id: "ch07_mode",
        kind: "toggle",
        bind: "/mode",
        label: "ACL Mode",
        options: [
          { value: "post_filter", label: "Post-Filter (Exit Guard)" },
          { value: "pre_filter", label: "Pre-Filter (Badge Door)" }
        ]
      }
    ],
    steps: [
      { title: "1. Post-filtering wastes top-K", text: "Searching the whole library first lets one huge tenant fill 9 of 10 slots before the guard drops them." },
      { title: "2. Prompts cannot enforce ACLs", text: "Never ask the LLM to \"only use Tenant A docs\". Enforce access control in the database." },
      { title: "3. Pre-filter by tenant_id", text: "Your ID badge locks search inside your own wing so all 10 returned docs are valid and safe." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "post_filter";
      if (mode === "pre_filter") {
        return [
          { label: "Returned Docs", value: "10 / 10 valid", tone: "green" },
          { label: "Blocked Leaks", value: "0 leaked", tone: "green" },
          { label: "Enforcement", value: "DB pre-filter", tone: "blue" },
          { label: "Small Tenants", value: "Never starved", tone: "green" }
        ];
      }
      return [
        { label: "Confiscated", value: "9 / 10 books", tone: "red" },
        { label: "Returned Docs", value: "1 / 10 left", tone: "amber" },
        { label: "Small Tenants", value: "Often get 0!", tone: "red" },
        { label: "Fix", value: "Pre-filter wing", tone: "green" }
      ];
    },
    components: baseComponents(
      "ch07_multitenant_acl_rewriting",
      "Library Wing vs Exit Guard",
      "Badge unlocks your own wing = DB metadata pre-filter"
    ),
    renderSvg: renderCh07
  };
})();
