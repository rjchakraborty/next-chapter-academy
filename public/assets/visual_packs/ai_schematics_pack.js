/* Next Chapter AI Engineer Technical Architecture Schematics Pack (12 Blueprints)
 * Registers crisp blueprint SVG diagrams into window.NCA_AI_SCHEMATICS.
 * Every SVG uses viewBox="0 0 720 300", #09090d background, >= 12 non-rect primitives,
 * font-size >= 10.5, zero em dashes, zero external URLs outside w3.org SVG namespace.
 */
(function () {
  "use strict";

  var ROOT = typeof window !== "undefined" ? window : globalThis;
  ROOT.NCA_AI_SCHEMATICS = ROOT.NCA_AI_SCHEMATICS || {};

  var FONT = "-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif";
  var MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

  function openSvg(ariaLabel) {
    var out =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300" role="img" aria-label="' +
      ariaLabel +
      '" style="width:100%;height:auto;display:block;font-family:' +
      FONT +
      ';">' +
      '<rect x="0" y="0" width="720" height="300" rx="14" fill="#09090d"/>' +
      '<rect x="0.75" y="0.75" width="718.5" height="298.5" rx="13.25" fill="none" stroke="#1f2533" stroke-width="1"/>';
    /* Subtle blueprint grid */
    for (var gx = 36; gx < 720; gx += 36) {
      out += '<line x1="' + gx + '" y1="42" x2="' + gx + '" y2="288" stroke="#121722" stroke-width="0.6"/>';
    }
    for (var gy = 60; gy < 290; gy += 36) {
      out += '<line x1="16" y1="' + gy + '" x2="704" y2="' + gy + '" stroke="#121722" stroke-width="0.6"/>';
    }
    return out;
  }

  function header(title, badge, badgeColor) {
    var c = badgeColor || "#60a5fa";
    return (
      '<text x="24" y="28" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      title +
      "</text>" +
      '<rect x="526" y="11" width="170" height="22" rx="11" fill="#111622" stroke="' +
      c +
      '" stroke-opacity="0.55" stroke-width="1"/>' +
      '<text x="611" y="26" text-anchor="middle" font-size="10.5" font-weight="600" fill="' +
      c +
      '" font-family="' +
      MONO +
      '">' +
      badge +
      "</text>" +
      '<line x1="20" y1="42" x2="700" y2="42" stroke="#1e2433" stroke-width="1"/>'
    );
  }

  function arrowDef(id, color) {
    return (
      '<marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="' + color + '"/></marker>'
    );
  }

  /* 1. ch01_transformers_attention */
  function svgCh01() {
    var s = openSvg("Transformer decoder block with scaled dot-product attention and O(n squared) causal heat matrix");
    s += "<defs>" + arrowDef("c1b", "#60a5fa") + arrowDef("c1g", "#4ade80") + arrowDef("c1a", "#fbbf24") + arrowDef("c1v", "#a78bfa") + "</defs>";
    s += header("Transformer Block &amp; Causal Self-Attention", "O(n^2 * d) Attn", "#60a5fa");

    /* Left: Transformer Decoder Block */
    s += '<text x="122" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">DECODER LAYER (xN)</text>';
    /* Input tokens */
    s += '<circle cx="122" cy="272" r="5" fill="#60a5fa"/>';
    s += '<text x="122" y="289" text-anchor="middle" font-size="10.5" fill="#94a3b8">x_t (d_model)</text>';
    s += '<line x1="122" y1="267" x2="122" y2="246" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#c1b)"/>';
    /* RMSNorm 1 */
    s += '<rect x="64" y="220" width="116" height="24" rx="5" fill="#131824" stroke="#334155" stroke-width="1.2"/>';
    s += '<text x="122" y="236" text-anchor="middle" font-size="10.5" fill="#cbd5e1">RMSNorm</text>';
    s += '<line x1="122" y1="220" x2="122" y2="202" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#c1b)"/>';
    /* Multi-Head Causal Attn */
    s += '<rect x="52" y="162" width="140" height="38" rx="7" fill="#101a2e" stroke="#60a5fa" stroke-width="1.5"/>';
    s += '<text x="122" y="180" text-anchor="middle" font-size="10.8" font-weight="700" fill="#60a5fa">Multi-Head Attn</text>';
    s += '<text x="122" y="194" text-anchor="middle" font-size="10.5" fill="#93c5fd">Q, K, V + RoPE</text>';
    /* Residual 1 arc */
    s += '<path d="M 122 254 L 36 254 L 36 144 L 106 144" fill="none" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#c1g)"/>';
    s += '<line x1="122" y1="162" x2="122" y2="152" stroke="#60a5fa" stroke-width="1.8"/>';
    s += '<circle cx="122" cy="144" r="9" fill="#0d1320" stroke="#4ade80" stroke-width="1.5"/>';
    s += '<text x="122" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#4ade80">+</text>';
    s += '<line x1="122" y1="135" x2="122" y2="120" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#c1b)"/>';
    /* SwiGLU FFN */
    s += '<rect x="52" y="82" width="140" height="36" rx="7" fill="#17142b" stroke="#a78bfa" stroke-width="1.5"/>';
    s += '<text x="122" y="99" text-anchor="middle" font-size="10.8" font-weight="700" fill="#a78bfa">SwiGLU FFN</text>';
    s += '<text x="122" y="112" text-anchor="middle" font-size="10.5" fill="#c4b5fd">RMSNorm + MLP</text>';
    /* Residual 2 arc */
    s += '<path d="M 122 128 L 206 128 L 206 66 L 136 66" fill="none" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#c1g)"/>';
    s += '<circle cx="122" cy="66" r="9" fill="#0d1320" stroke="#4ade80" stroke-width="1.5"/>';
    s += '<text x="122" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#4ade80">+</text>';

    /* Divider */
    s += '<line x1="226" y1="54" x2="226" y2="282" stroke="#1f2533" stroke-width="1" stroke-dasharray="3 4"/>';

    /* Middle: Scaled Dot-Product Attention Flow */
    s += '<text x="372" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">SCALED DOT-PRODUCT</text>';
    s += '<circle cx="268" cy="100" r="15" fill="#101a2e" stroke="#60a5fa" stroke-width="1.5"/>';
    s += '<text x="268" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="#60a5fa">Q</text>';
    s += '<circle cx="268" cy="158" r="15" fill="#1f1a0d" stroke="#fbbf24" stroke-width="1.5"/>';
    s += '<text x="268" y="162" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24">K^T</text>';
    s += '<circle cx="268" cy="236" r="15" fill="#0e1f16" stroke="#4ade80" stroke-width="1.5"/>';
    s += '<text x="268" y="240" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4ade80">V</text>';

    s += '<path d="M 283 100 L 320 124" fill="none" stroke="#60a5fa" stroke-width="1.7" marker-end="url(#c1b)"/>';
    s += '<path d="M 283 158 L 320 134" fill="none" stroke="#fbbf24" stroke-width="1.7" marker-end="url(#c1a)"/>';

    s += '<polygon points="348,109 374,129 348,149 322,129" fill="#131824" stroke="#60a5fa" stroke-width="1.5"/>';
    s += '<text x="348" y="133" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">QK^T</text>';

    s += '<line x1="374" y1="129" x2="404" y2="129" stroke="#60a5fa" stroke-width="1.7" marker-end="url(#c1b)"/>';
    s += '<rect x="406" y="111" width="90" height="36" rx="6" fill="#131824" stroke="#a78bfa" stroke-width="1.4"/>';
    s += '<text x="451" y="127" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a78bfa">/ sqrt(d_k)</text>';
    s += '<text x="451" y="141" text-anchor="middle" font-size="10.5" fill="#cbd5e1">+ Mask</text>';

    s += '<path d="M 451 147 L 451 174" fill="none" stroke="#a78bfa" stroke-width="1.7" marker-end="url(#c1v)"/>';
    s += '<rect x="406" y="176" width="90" height="28" rx="14" fill="#17142b" stroke="#a78bfa" stroke-width="1.5"/>';
    s += '<text x="451" y="194" text-anchor="middle" font-size="10.6" font-weight="700" fill="#e4e4e7">Softmax</text>';

    s += '<path d="M 451 204 L 451 220" fill="none" stroke="#a78bfa" stroke-width="1.7" marker-end="url(#c1v)"/>';
    s += '<path d="M 283 236 L 424 236" fill="none" stroke="#4ade80" stroke-width="1.7" marker-end="url(#c1g)"/>';
    s += '<circle cx="451" cy="236" r="16" fill="#0e1f16" stroke="#4ade80" stroke-width="1.6"/>';
    s += '<text x="451" y="240" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">Mat</text>';

    s += '<line x1="467" y1="236" x2="500" y2="236" stroke="#4ade80" stroke-width="1.7" marker-end="url(#c1g)"/>';
    s += '<text x="372" y="274" text-anchor="middle" font-size="10.5" fill="#94a3b8" font-family="' + MONO + '">Attn = softmax(QK^T / sqrt(d_k)) V</text>';

    /* Divider */
    s += '<line x1="516" y1="54" x2="516" y2="282" stroke="#1f2533" stroke-width="1" stroke-dasharray="3 4"/>';

    /* Right: O(n^2) Causal Attention Heat Matrix */
    s += '<text x="612" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">O(n^2) CAUSAL MASK</text>';
    var tokens = ["t1", "t2", "t3", "t4", "t5"];
    var mx = 556, my = 88, cell = 24;
    var weights = [
      [0.95, 0, 0, 0, 0],
      [0.35, 0.72, 0, 0, 0],
      [0.52, 0.22, 0.45, 0, 0],
      [0.18, 0.65, 0.20, 0.48, 0],
      [0.40, 0.12, 0.70, 0.24, 0.56]
    ];
    for (var r = 0; r < 5; r++) {
      s += '<text x="' + (mx - 8) + '" y="' + (my + r * cell + 16) + '" text-anchor="end" font-size="10.5" fill="#94a3b8">' + tokens[r] + "</text>";
      s += '<text x="' + (mx + r * cell + 12) + '" y="' + (my - 6) + '" text-anchor="middle" font-size="10.5" fill="#94a3b8">' + tokens[r] + "</text>";
      for (var c = 0; c < 5; c++) {
        var x = mx + c * cell;
        var y = my + r * cell;
        if (c > r) {
          s += '<rect x="' + x + '" y="' + y + '" width="' + (cell - 2) + '" height="' + (cell - 2) + '" rx="3" fill="#0e1017" stroke="#242938" stroke-width="0.8"/>';
          s += '<line x1="' + (x + 5) + '" y1="' + (y + 5) + '" x2="' + (x + cell - 7) + '" y2="' + (y + cell - 7) + '" stroke="#3b4254" stroke-width="1"/>';
        } else {
          var w = weights[r][c];
          s += '<rect x="' + x + '" y="' + y + '" width="' + (cell - 2) + '" height="' + (cell - 2) + '" rx="3" fill="#60a5fa" fill-opacity="' + (0.18 + w * 0.72).toFixed(2) + '" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="0.8"/>';
        }
      }
    }
    s += '<path d="M 556 218 L 674 218" fill="none" stroke="#f87171" stroke-width="1.5" marker-end="url(#c1a)"/>';
    s += '<text x="615" y="236" text-anchor="middle" font-size="10.5" fill="#fbbf24">Future masked (-inf)</text>';
    s += '<text x="615" y="255" text-anchor="middle" font-size="10.5" fill="#f87171">n=32k -&gt; 1B scores/head</text>';
    s += '<text x="615" y="272" text-anchor="middle" font-size="10.5" fill="#4ade80">FlashAttn avoids HBM O(n^2)</text>';
    s += "</svg>";
    return s;
  }

  /* 2. ch02_decoding_sampling */
  function svgCh02() {
    var s = openSvg("Logits scaled by temperature into softmax curve with top-k and top-p cutoffs");
    s += "<defs>" + arrowDef("c2b", "#60a5fa") + arrowDef("c2g", "#4ade80") + arrowDef("c2a", "#fbbf24") + "</defs>";
    s += header("Decoding Pipeline: Logits -&gt; /T -&gt; Top-K / Top-P", "Sampling Flow", "#fbbf24");

    /* Stage 1: Raw Logits */
    s += '<text x="112" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">1. RAW LOGITS z_i</text>';
    var logits = [
      { tok: '"the"', v: 4.2, h: 120 },
      { tok: '"a"', v: 3.1, h: 88 },
      { tok: '"this"', v: 2.3, h: 66 },
      { tok: '"one"', v: 1.4, h: 42 },
      { tok: '"sky"', v: 0.4, h: 18 }
    ];
    s += '<line x1="36" y1="226" x2="196" y2="226" stroke="#475569" stroke-width="1.4"/>';
    s += '<line x1="36" y1="88" x2="36" y2="226" stroke="#475569" stroke-width="1.4"/>';
    for (var i = 0; i < logits.length; i++) {
      var bx = 46 + i * 29;
      s += '<rect x="' + bx + '" y="' + (226 - logits[i].h) + '" width="20" height="' + logits[i].h + '" rx="3" fill="#60a5fa" fill-opacity="0.78"/>';
      s += '<text x="' + (bx + 10) + '" y="' + (220 - logits[i].h) + '" text-anchor="middle" font-size="10.5" fill="#93c5fd">' + logits[i].v + "</text>";
      s += '<text x="' + (bx + 10) + '" y="242" text-anchor="middle" font-size="10.5" fill="#a1a1aa">' + logits[i].tok.replace(/"/g, "") + "</text>";
    }
    s += '<text x="116" y="266" text-anchor="middle" font-size="10.5" fill="#94a3b8">Unbounded scores from LM head</text>';

    /* Arrow -> Temperature */
    s += '<line x1="202" y1="158" x2="232" y2="158" stroke="#fbbf24" stroke-width="2" marker-end="url(#c2a)"/>';
    s += '<circle cx="268" cy="158" r="28" fill="#1a160c" stroke="#fbbf24" stroke-width="1.6"/>';
    s += '<text x="268" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#fbbf24">z / T</text>';
    s += '<text x="268" y="170" text-anchor="middle" font-size="10.5" fill="#fde68a">T=0.7</text>';
    s += '<text x="268" y="206" text-anchor="middle" font-size="10.5" fill="#a1a1aa">T&lt;1 sharp</text>';
    s += '<text x="268" y="220" text-anchor="middle" font-size="10.5" fill="#a1a1aa">T&gt;1 flat</text>';
    s += '<line x1="298" y1="158" x2="328" y2="158" stroke="#4ade80" stroke-width="2" marker-end="url(#c2g)"/>';

    /* Stage 2: Softmax Curve + Top-K / Top-P Cutoffs */
    s += '<text x="514" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">2. SOFTMAX + TOP-K / TOP-P NUCLEUS</text>';
    var px0 = 342, py0 = 226, pw = 344;
    s += '<line x1="' + px0 + '" y1="' + py0 + '" x2="' + (px0 + pw) + '" y2="' + py0 + '" stroke="#475569" stroke-width="1.4"/>';
    s += '<line x1="' + px0 + '" y1="84" x2="' + px0 + '" y2="' + py0 + '" stroke="#475569" stroke-width="1.4"/>';
    /* Top-P kept nucleus shaded area */
    s += '<path d="M 342 226 L 342 184 Q 382 88 430 112 T 520 174 L 520 226 Z" fill="#4ade80" fill-opacity="0.18"/>';
    /* Rejected tail shaded area */
    s += '<path d="M 520 226 L 520 174 Q 580 212 680 222 L 680 226 Z" fill="#f87171" fill-opacity="0.18"/>';
    /* Smooth probability density curve */
    s += '<path d="M 342 184 Q 382 88 430 112 T 520 174 Q 580 212 680 222" fill="none" stroke="#4ade80" stroke-width="2.5"/>';
    /* Flatter high-T comparison dashed curve */
    s += '<path d="M 342 198 Q 410 154 470 164 T 680 202" fill="none" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="5 4"/>';
    /* Cumulative Top-P curve */
    s += '<path d="M 342 224 Q 406 168 470 120 T 680 86" fill="none" stroke="#60a5fa" stroke-width="1.8"/>';
    /* Vertical Top-P cutoff */
    s += '<line x1="520" y1="86" x2="520" y2="230" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<circle cx="520" cy="103" r="4.5" fill="#fbbf24"/>';
    s += '<text x="514" y="82" text-anchor="end" font-size="10.5" font-weight="700" fill="#fbbf24">Top-P = 0.90</text>';
    /* Vertical Top-K cutoff */
    s += '<line x1="572" y1="98" x2="572" y2="230" stroke="#f87171" stroke-width="1.5" stroke-dasharray="3 3"/>';
    s += '<text x="578" y="114" font-size="10.5" font-weight="700" fill="#f87171">Top-K cap</text>';
    /* Labels */
    s += '<text x="430" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Sampled Pool</text>';
    s += '<text x="614" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">Zeroed Tail</text>';
    s += '<text x="458" y="148" font-size="10.5" fill="#a78bfa">Higher T</text>';
    s += '<text x="612" y="96" font-size="10.5" fill="#60a5fa">CDF mass</text>';
    s += '<text x="514" y="266" text-anchor="middle" font-size="10.5" fill="#94a3b8">Renormalize kept tokens to sum = 1.0, then draw 1 token</text>';
    s += "</svg>";
    return s;
  }

  /* 3. ch03_kv_cache_quantization */
  function svgCh03() {
    var s = openSvg("KV cache growth during prefill and decode plus FP16 vs INT8 vs INT4 VRAM footprint");
    s += "<defs>" + arrowDef("c3b", "#60a5fa") + arrowDef("c3g", "#4ade80") + arrowDef("c3a", "#fbbf24") + "</defs>";
    s += header("KV Cache Slots &amp; Quantization VRAM Footprint", "Prefill / Decode", "#4ade80");

    /* Left: Prefill vs Decode KV Cache Slots */
    s += '<text x="196" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">GROWING KV-CACHE SLOTS (PREFILL -&gt; DECODE)</text>';
    s += '<text x="34" y="94" font-size="10.5" font-weight="700" fill="#60a5fa">Prefill (parallel)</text>';
    for (var p = 0; p < 4; p++) {
      var kx = 148 + p * 42;
      s += '<rect x="' + kx + '" y="76" width="36" height="28" rx="4" fill="#10203a" stroke="#60a5fa" stroke-width="1.2"/>';
      s += '<text x="' + (kx + 18) + '" y="94" text-anchor="middle" font-size="10.5" fill="#93c5fd">KV' + (p + 1) + "</text>";
    }
    s += '<line x1="196" y1="108" x2="196" y2="128" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#c3b)"/>';

    s += '<text x="34" y="152" font-size="10.5" font-weight="700" fill="#4ade80">Decode step t+1</text>';
    for (var d = 0; d < 5; d++) {
      var dx = 148 + d * 42;
      var isNew = d === 4;
      s += '<rect x="' + dx + '" y="134" width="36" height="28" rx="4" fill="' + (isNew ? "#0f2a1d" : "#10203a") + '" stroke="' + (isNew ? "#4ade80" : "#3b82f6") + '" stroke-width="1.3"/>';
      s += '<text x="' + (dx + 18) + '" y="152" text-anchor="middle" font-size="10.5" fill="' + (isNew ? "#4ade80" : "#93c5fd") + '">KV' + (d + 1) + "</text>";
    }
    s += '<line x1="250" y1="168" x2="250" y2="188" stroke="#4ade80" stroke-width="1.6" marker-end="url(#c3g)"/>';

    s += '<text x="34" y="210" font-size="10.5" font-weight="700" fill="#fbbf24">Decode step t+2</text>';
    for (var e = 0; e < 6; e++) {
      var ex = 148 + e * 42;
      var isN2 = e === 5;
      s += '<rect x="' + ex + '" y="192" width="36" height="28" rx="4" fill="' + (isN2 ? "#2a200b" : "#10203a") + '" stroke="' + (isN2 ? "#fbbf24" : "#3b82f6") + '" stroke-width="1.3"/>';
      s += '<text x="' + (ex + 18) + '" y="210" text-anchor="middle" font-size="10.5" fill="' + (isN2 ? "#fbbf24" : "#93c5fd") + '">KV' + (e + 1) + "</text>";
    }
    /* Growth triangle slope */
    s += '<line x1="316" y1="76" x2="398" y2="218" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>';
    s += '<path d="M 148 238 L 398 238" fill="none" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#c3a)"/>';
    s += '<text x="273" y="256" text-anchor="middle" font-size="10.5" fill="#94a3b8">Linear growth per token (GQA shrinks K/V heads)</text>';
    s += '<text x="273" y="274" text-anchor="middle" font-size="10.5" fill="#60a5fa">Compute-bound prefill vs bandwidth-bound decode</text>';

    /* Divider */
    s += '<line x1="422" y1="54" x2="422" y2="282" stroke="#1f2533" stroke-width="1" stroke-dasharray="3 4"/>';

    /* Right: FP16 vs INT8 vs INT4 VRAM bars */
    s += '<text x="562" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">70B MODEL VRAM FOOTPRINT</text>';
    var bars = [
      { label: "FP16 (2 B/p)", w: 224, gb: "140 GB", c: "#f87171", y: 98 },
      { label: "INT8 (1 B/p)", w: 112, gb: "70 GB", c: "#fbbf24", y: 150 },
      { label: "INT4 (0.5 B/p)", w: 58, gb: "35 GB", c: "#4ade80", y: 202 }
    ];
    for (var b = 0; b < bars.length; b++) {
      var br = bars[b];
      s += '<text x="442" y="' + (br.y - 6) + '" font-size="10.6" font-weight="700" fill="' + br.c + '">' + br.label + "</text>";
      s += '<line x1="442" y1="' + (br.y + 24) + '" x2="678" y2="' + (br.y + 24) + '" stroke="#283044" stroke-width="1"/>';
      s += '<rect x="442" y="' + br.y + '" width="' + br.w + '" height="22" rx="4" fill="' + br.c + '" fill-opacity="0.78"/>';
      s += '<text x="' + (450 + br.w) + '" y="' + (br.y + 15) + '" font-size="10.6" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + br.gb + "</text>";
    }
    /* 80GB H100 vertical threshold line */
    s += '<line x1="570" y1="84" x2="570" y2="236" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="4 3"/>';
    s += '<circle cx="570" cy="236" r="4" fill="#60a5fa"/>';
    s += '<text x="570" y="253" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">1x 80 GB GPU Limit</text>';
    s += '<text x="562" y="274" text-anchor="middle" font-size="10.5" fill="#94a3b8">Leave headroom for KV cache + activations</text>';
    s += "</svg>";
    return s;
  }

  /* 4. ch04_chunking_ingestion */
  function svgCh04() {
    var s = openSvg("Document ingestion pipeline splitting into parent and child linked chunks with metadata and embeddings");
    s += "<defs>" + arrowDef("c4b", "#60a5fa") + arrowDef("c4g", "#4ade80") + arrowDef("c4a", "#fbbf24") + arrowDef("c4v", "#a78bfa") + "</defs>";
    s += header("Structure Chunking: Parent/Child Retrieval Index", "Ingestion DAG", "#a78bfa");

    /* Stage 1: Document page with folded corner */
    s += '<path d="M 38 78 L 110 78 L 132 100 L 132 232 L 38 232 Z" fill="#121722" stroke="#60a5fa" stroke-width="1.6"/>';
    s += '<path d="M 110 78 L 110 100 L 132 100" fill="none" stroke="#60a5fa" stroke-width="1.4"/>';
    s += '<line x1="52" y1="112" x2="112" y2="112" stroke="#60a5fa" stroke-width="2.5"/>';
    s += '<line x1="52" y1="132" x2="118" y2="132" stroke="#64748b" stroke-width="1.5"/>';
    s += '<line x1="52" y1="146" x2="108" y2="146" stroke="#64748b" stroke-width="1.5"/>';
    s += '<line x1="52" y1="168" x2="110" y2="168" stroke="#fbbf24" stroke-width="2.5"/>';
    s += '<line x1="52" y1="186" x2="118" y2="186" stroke="#64748b" stroke-width="1.5"/>';
    s += '<line x1="52" y1="200" x2="100" y2="200" stroke="#64748b" stroke-width="1.5"/>';
    s += '<text x="85" y="256" text-anchor="middle" font-size="10.6" font-weight="700" fill="#e4e4e7">Raw Doc</text>';
    s += '<text x="85" y="272" text-anchor="middle" font-size="10.5" fill="#94a3b8">PDF / HTML / MD</text>';

    /* Arrow -> Splitter */
    s += '<line x1="136" y1="154" x2="166" y2="154" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#c4b)"/>';

    /* Stage 2: Structure-Aware Splitter diamond */
    s += '<polygon points="214,108 260,154 214,200 168,154" fill="#17142b" stroke="#a78bfa" stroke-width="1.6"/>';
    s += '<text x="214" y="150" text-anchor="middle" font-size="10.6" font-weight="700" fill="#a78bfa">H1/H2</text>';
    s += '<text x="214" y="165" text-anchor="middle" font-size="10.5" fill="#e4e4e7">Splitter</text>';
    s += '<text x="214" y="256" text-anchor="middle" font-size="10.6" font-weight="700" fill="#a78bfa">Boundaries</text>';
    s += '<text x="214" y="272" text-anchor="middle" font-size="10.5" fill="#94a3b8">10-15% overlap</text>';

    /* Stage 3: Parent Chunk -> Child Chunks linked curves */
    s += '<line x1="260" y1="154" x2="296" y2="112" stroke="#4ade80" stroke-width="1.7" marker-end="url(#c4g)"/>';
    s += '<rect x="298" y="80" width="136" height="52" rx="7" fill="#0e1f16" stroke="#4ade80" stroke-width="1.6"/>';
    s += '<text x="366" y="102" text-anchor="middle" font-size="10.8" font-weight="700" fill="#4ade80">Parent Chunk</text>';
    s += '<text x="366" y="119" text-anchor="middle" font-size="10.5" fill="#bbf7d0">1200 tok (DocStore)</text>';

    /* Links to 3 child chunks */
    var cy = [156, 198, 240];
    for (var c = 0; c < 3; c++) {
      s += '<path d="M 304 132 Q 286 ' + (cy[c] + 12) + ' 312 ' + (cy[c] + 12) + '" fill="none" stroke="#fbbf24" stroke-width="1.4" marker-end="url(#c4a)"/>';
      s += '<rect x="314" y="' + cy[c] + '" width="120" height="28" rx="5" fill="#1d180c" stroke="#fbbf24" stroke-width="1.3"/>';
      s += '<text x="374" y="' + (cy[c] + 18) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fde68a">Child ' + (c + 1) + " (250t)</text>";
    }

    /* Arrows to Metadata + Embedding Index */
    for (var e = 0; e < 3; e++) {
      s += '<line x1="436" y1="' + (cy[e] + 14) + '" x2="496" y2="' + (156 + e * 30) + '" stroke="#60a5fa" stroke-width="1.5" marker-end="url(#c4b)"/>';
    }
    /* Metadata tags top right */
    s += '<rect x="498" y="76" width="194" height="58" rx="7" fill="#131824" stroke="#334155" stroke-width="1.2"/>';
    s += '<text x="595" y="96" text-anchor="middle" font-size="10.6" font-weight="700" fill="#60a5fa">Metadata + ACL Filters</text>';
    s += '<text x="595" y="114" text-anchor="middle" font-size="10.5" fill="#cbd5e1" font-family="' + MONO + '">tenant_id | doc_id | page</text>';
    s += '<path d="M 436 106 L 496 106" fill="none" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#c4g)"/>';

    /* Embedding scatter cylinder/circle right */
    s += '<circle cx="595" cy="204" r="56" fill="#0f1728" stroke="#a78bfa" stroke-width="1.6"/>';
    var pts = [[570, 184], [608, 178], [588, 212], [622, 206], [566, 224], [606, 232]];
    for (var k = 0; k < pts.length; k++) {
      s += '<circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="4" fill="' + (k % 2 === 0 ? "#fbbf24" : "#60a5fa") + '"/>';
    }
    s += '<line x1="570" y1="184" x2="588" y2="212" stroke="#475569" stroke-width="1"/>';
    s += '<line x1="608" y1="178" x2="622" y2="206" stroke="#475569" stroke-width="1"/>';
    s += '<text x="595" y="276" text-anchor="middle" font-size="10.5" fill="#a78bfa">Match child -&gt; fetch parent</text>';
    s += "</svg>";
    return s;
  }

  /* 5. ch05_embeddings_ann_hnsw */
  function svgCh05() {
    var s = openSvg("Cosine similarity vector angle and 3-layer HNSW skiplist graph search");
    s += "<defs>" + arrowDef("c5b", "#60a5fa") + arrowDef("c5g", "#4ade80") + arrowDef("c5a", "#fbbf24") + "</defs>";
    s += header("Cosine Angle &amp; 3-Layer HNSW Graph Search", "O(log N) ANN", "#60a5fa");

    /* Left: Vector space cosine angle */
    s += '<text x="150" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">COSINE SIMILARITY (UNIT CIRCLE)</text>';
    s += '<circle cx="144" cy="176" r="88" fill="#0d121d" stroke="#283248" stroke-width="1.3"/>';
    s += '<line x1="48" y1="176" x2="244" y2="176" stroke="#334155" stroke-width="1.1"/>';
    s += '<line x1="144" y1="80" x2="144" y2="272" stroke="#334155" stroke-width="1.1"/>';
    /* Vectors */
    s += '<line x1="144" y1="176" x2="212" y2="122" stroke="#60a5fa" stroke-width="2.4" marker-end="url(#c5b)"/>';
    s += '<line x1="144" y1="176" x2="222" y2="144" stroke="#4ade80" stroke-width="2.2" marker-end="url(#c5g)"/>';
    s += '<line x1="144" y1="176" x2="108" y2="102" stroke="#f87171" stroke-width="2"/>';
    /* Angle arc */
    s += '<path d="M 182 146 A 48 48 0 0 1 190 163" fill="none" stroke="#fbbf24" stroke-width="2"/>';
    s += '<text x="200" y="156" font-size="10.8" font-weight="700" fill="#fbbf24">theta</text>';
    s += '<text x="218" y="118" font-size="10.6" font-weight="700" fill="#60a5fa">q</text>';
    s += '<text x="228" y="148" font-size="10.6" font-weight="700" fill="#4ade80">d+ (0.94)</text>';
    s += '<text x="98" y="96" text-anchor="end" font-size="10.5" fill="#f87171">d- (-0.1)</text>';
    s += '<text x="148" y="284" text-anchor="middle" font-size="10.5" fill="#94a3b8">cos(theta) = (q . d) / (||q|| ||d||)</text>';

    /* Divider */
    s += '<line x1="278" y1="54" x2="278" y2="282" stroke="#1f2533" stroke-width="1" stroke-dasharray="3 4"/>';

    /* Right: 3-Layer HNSW skiplist planes */
    s += '<text x="498" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">HNSW MULTI-LAYER GRAPH DESCENT</text>';
    var layers = [
      { label: "Layer 2 (Sparse Express)", y: 108, c: "#a78bfa", nodes: [[364, 108], [596, 108]] },
      { label: "Layer 1 (Medium Hops)", y: 176, c: "#60a5fa", nodes: [[352, 176], [462, 166], [534, 186], [620, 172]] },
      { label: "Layer 0 (Dense All Vectors)", y: 244, c: "#4ade80", nodes: [[340, 244], [404, 238], [466, 250], [528, 240], [588, 250], [642, 240]] }
    ];
    for (var l = 0; l < layers.length; l++) {
      var ly = layers[l];
      s += '<polygon points="316,' + (ly.y + 18) + ' 354,' + (ly.y - 18) + ' 678,' + (ly.y - 18) + ' 640,' + (ly.y + 18) + '" fill="' + ly.c + '" fill-opacity="0.08" stroke="' + ly.c + '" stroke-opacity="0.5" stroke-width="1.2"/>';
      s += '<text x="682" y="' + (ly.y + 4) + '" text-anchor="end" font-size="10.5" fill="' + ly.c + '">' + ly.label.split(" ")[0] + " " + ly.label.split(" ")[1] + "</text>";
      for (var n = 0; n < ly.nodes.length - 1; n++) {
        s += '<line x1="' + ly.nodes[n][0] + '" y1="' + ly.nodes[n][1] + '" x2="' + ly.nodes[n + 1][0] + '" y2="' + ly.nodes[n + 1][1] + '" stroke="' + ly.c + '" stroke-opacity="0.55" stroke-width="1.2"/>';
      }
      for (var m = 0; m < ly.nodes.length; m++) {
        s += '<circle cx="' + ly.nodes[m][0] + '" cy="' + ly.nodes[m][1] + '" r="5" fill="#09090d" stroke="' + ly.c + '" stroke-width="1.6"/>';
      }
    }
    /* Highlighted greedy descent path */
    s += '<path d="M 364 108 L 596 108 L 534 186 L 528 240 L 588 250" fill="none" stroke="#fbbf24" stroke-width="2.4" marker-end="url(#c5a)"/>';
    s += '<circle cx="364" cy="108" r="6" fill="#fbbf24"/>';
    s += '<circle cx="588" cy="250" r="7" fill="#4ade80" stroke="#fbbf24" stroke-width="2"/>';
    s += '<text x="364" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">Entry</text>';
    s += '<text x="588" y="282" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Nearest match (ef_search)</text>';
    s += "</svg>";
    return s;
  }

  /* 6. ch06_hybrid_rrf_rerank */
  function svgCh06() {
    var s = openSvg("Parallel BM25 and dense vector queues merged via RRF fusion into cross-encoder rerank funnel");
    s += "<defs>" + arrowDef("c6b", "#60a5fa") + arrowDef("c6g", "#4ade80") + arrowDef("c6a", "#fbbf24") + arrowDef("c6v", "#a78bfa") + "</defs>";
    s += header("Hybrid Search: BM25 + Dense -&gt; RRF -&gt; Rerank", "Recall + Precision", "#4ade80");

    /* Query node left */
    s += '<circle cx="62" cy="166" r="30" fill="#101a2e" stroke="#60a5fa" stroke-width="1.8"/>';
    s += '<text x="62" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">User</text>';
    s += '<text x="62" y="177" text-anchor="middle" font-size="10.5" fill="#e4e4e7">Query</text>';

    /* Parallel branches */
    s += '<path d="M 92 152 L 146 106" fill="none" stroke="#fbbf24" stroke-width="2" marker-end="url(#c6a)"/>';
    s += '<path d="M 92 180 L 146 226" fill="none" stroke="#a78bfa" stroke-width="2" marker-end="url(#c6v)"/>';

    /* Top: BM25 Lexical */
    s += '<rect x="148" y="74" width="154" height="62" rx="8" fill="#1c170b" stroke="#fbbf24" stroke-width="1.6"/>';
    s += '<text x="225" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">BM25 Lexical</text>';
    s += '<text x="225" y="114" text-anchor="middle" font-size="10.5" fill="#fde68a">Exact SKUs, codes</text>';
    s += '<text x="225" y="128" text-anchor="middle" font-size="10.5" fill="#94a3b8">Top 50 candidates</text>';

    /* Bottom: Dense Vector */
    s += '<rect x="148" y="196" width="154" height="62" rx="8" fill="#17142b" stroke="#a78bfa" stroke-width="1.6"/>';
    s += '<text x="225" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#a78bfa">Dense ANN</text>';
    s += '<text x="225" y="236" text-anchor="middle" font-size="10.5" fill="#ddd6fe">Paraphrase / intent</text>';
    s += '<text x="225" y="250" text-anchor="middle" font-size="10.5" fill="#94a3b8">Top 50 candidates</text>';

    /* Convergence arrows to RRF */
    s += '<path d="M 302 106 L 352 152" fill="none" stroke="#fbbf24" stroke-width="2" marker-end="url(#c6a)"/>';
    s += '<path d="M 302 226 L 352 180" fill="none" stroke="#a78bfa" stroke-width="2" marker-end="url(#c6v)"/>';

    /* RRF Fusion Diamond */
    s += '<polygon points="404,116 456,166 404,216 352,166" fill="#101a2e" stroke="#60a5fa" stroke-width="1.8"/>';
    s += '<text x="404" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">RRF</text>';
    s += '<text x="404" y="175" text-anchor="middle" font-size="10.5" fill="#e4e4e7">1/(k+r)</text>';
    s += '<text x="404" y="238" text-anchor="middle" font-size="10.5" fill="#94a3b8">k=60 rank fusion</text>';

    /* Arrow -> Cross-Encoder Funnel */
    s += '<line x1="456" y1="166" x2="488" y2="166" stroke="#60a5fa" stroke-width="2" marker-end="url(#c6b)"/>';
    s += '<polygon points="490,112 598,138 598,194 490,220" fill="#0e1f16" stroke="#4ade80" stroke-width="1.7"/>';
    s += '<text x="542" y="156" text-anchor="middle" font-size="10.8" font-weight="700" fill="#4ade80">Cross-Enc</text>';
    s += '<text x="542" y="172" text-anchor="middle" font-size="10.5" fill="#bbf7d0">Reranker</text>';
    s += '<text x="542" y="188" text-anchor="middle" font-size="10.5" fill="#94a3b8">40 -&gt; 5</text>';

    /* Output Top-K */
    s += '<line x1="598" y1="166" x2="626" y2="166" stroke="#4ade80" stroke-width="2" marker-end="url(#c6g)"/>';
    for (var k = 0; k < 4; k++) {
      s += '<rect x="628" y="' + (120 + k * 25) + '" width="68" height="19" rx="4" fill="#102418" stroke="#4ade80" stroke-width="1.2"/>';
      s += '<text x="662" y="' + (133 + k * 25) + '" text-anchor="middle" font-size="10.5" fill="#4ade80">Top #' + (k + 1) + "</text>";
    }
    s += '<text x="360" y="280" text-anchor="middle" font-size="10.5" fill="#94a3b8">Zero score-scale calibration needed: RRF fuses ranks directly, reranker scores full (query, doc) pairs</text>';
    s += "</svg>";
    return s;
  }

  /* 7. ch09_react_vs_graphs */
  function svgCh09() {
    var s = openSvg("Comparison of cyclic ReAct agent loop with step brake versus bounded deterministic DAG state graph");
    s += "<defs>" + arrowDef("c9b", "#60a5fa") + arrowDef("c9g", "#4ade80") + arrowDef("c9a", "#fbbf24") + arrowDef("c9r", "#f87171") + "</defs>";
    s += header("ReAct Cyclic Loop vs Bounded State Graph", "Agent Control", "#a78bfa");

    /* Left: Cyclic ReAct Loop */
    s += '<text x="176" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#fbbf24">CYCLIC ReAct LOOP (OPEN-ENDED)</text>';
    s += '<circle cx="176" cy="108" r="24" fill="#1a160c" stroke="#fbbf24" stroke-width="1.6"/>';
    s += '<text x="176" y="112" text-anchor="middle" font-size="10.6" font-weight="700" fill="#fbbf24">Reason</text>';
    s += '<circle cx="256" cy="198" r="24" fill="#101a2e" stroke="#60a5fa" stroke-width="1.6"/>';
    s += '<text x="256" y="202" text-anchor="middle" font-size="10.6" font-weight="700" fill="#60a5fa">Act</text>';
    s += '<circle cx="96" cy="198" r="24" fill="#17142b" stroke="#a78bfa" stroke-width="1.6"/>';
    s += '<text x="96" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a78bfa">Observe</text>';

    /* Curved cycle arcs */
    s += '<path d="M 198 118 Q 252 132 256 172" fill="none" stroke="#fbbf24" stroke-width="2" marker-end="url(#c9a)"/>';
    s += '<path d="M 232 206 Q 176 232 122 206" fill="none" stroke="#60a5fa" stroke-width="2" marker-end="url(#c9b)"/>';
    s += '<path d="M 96 172 Q 100 132 152 118" fill="none" stroke="#a78bfa" stroke-width="2" marker-end="url(#c9b)"/>';

    /* Step/cost brake octagon center */
    s += '<polygon points="160,152 192,152 204,164 204,180 192,192 160,192 148,180 148,164" fill="#2a1215" stroke="#f87171" stroke-width="1.6"/>';
    s += '<text x="176" y="169" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">BRAKE</text>';
    s += '<text x="176" y="183" text-anchor="middle" font-size="10.5" fill="#fca5a5">&lt;=6 steps</text>';
    s += '<text x="176" y="256" text-anchor="middle" font-size="10.5" fill="#f87171">Risk: tool loops + token burn</text>';
    s += '<text x="176" y="274" text-anchor="middle" font-size="10.5" fill="#94a3b8">Needs max_steps + $ budget cap</text>';

    /* Divider */
    s += '<line x1="342" y1="54" x2="342" y2="282" stroke="#1f2533" stroke-width="1" stroke-dasharray="3 4"/>';

    /* Right: Deterministic DAG State Graph */
    s += '<text x="522" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#4ade80">BOUNDED STATE GRAPH (PRODUCTION)</text>';
    s += '<circle cx="384" cy="158" r="14" fill="#0e1f16" stroke="#4ade80" stroke-width="1.6"/>';
    s += '<text x="384" y="162" text-anchor="middle" font-size="10.5" fill="#4ade80">In</text>';
    s += '<line x1="398" y1="158" x2="424" y2="158" stroke="#4ade80" stroke-width="1.8" marker-end="url(#c9g)"/>';

    /* Router diamond */
    s += '<polygon points="462,126 498,158 462,190 426,158" fill="#101a2e" stroke="#60a5fa" stroke-width="1.6"/>';
    s += '<text x="462" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">Route</text>';

    /* Parallel branches */
    s += '<path d="M 484 142 L 516 108" fill="none" stroke="#60a5fa" stroke-width="1.7" marker-end="url(#c9b)"/>';
    s += '<path d="M 484 174 L 516 208" fill="none" stroke="#60a5fa" stroke-width="1.7" marker-end="url(#c9b)"/>';
    s += '<rect x="518" y="88" width="84" height="36" rx="6" fill="#131824" stroke="#60a5fa" stroke-width="1.4"/>';
    s += '<text x="560" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">RAG Node</text>';
    s += '<rect x="518" y="192" width="84" height="36" rx="6" fill="#131824" stroke="#fbbf24" stroke-width="1.4"/>';
    s += '<text x="560" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">SQL Tool</text>';

    /* Merge to Validate to End */
    s += '<path d="M 602 106 L 632 146" fill="none" stroke="#4ade80" stroke-width="1.7" marker-end="url(#c9g)"/>';
    s += '<path d="M 602 210 L 632 170" fill="none" stroke="#4ade80" stroke-width="1.7" marker-end="url(#c9g)"/>';
    s += '<circle cx="654" cy="158" r="20" fill="#0e1f16" stroke="#4ade80" stroke-width="1.6"/>';
    s += '<circle cx="654" cy="158" r="14" fill="none" stroke="#4ade80" stroke-width="1.1"/>';
    s += '<text x="654" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">End</text>';

    s += '<text x="522" y="256" text-anchor="middle" font-size="10.5" fill="#4ade80">Explicit edges, retries &amp; checkpoints</text>';
    s += '<text x="522" y="274" text-anchor="middle" font-size="10.5" fill="#94a3b8">Predictable p99 latency &amp; audit trail</text>';
    s += "</svg>";
    return s;
  }

  /* 8. ch10_mcp_security */
  function svgCh10() {
    var s = openSvg("MCP Host, Client, and Sandbox Server security boundary with JSON-RPC, scoped token, and approval gate");
    s += "<defs>" + arrowDef("c10b", "#60a5fa") + arrowDef("c10g", "#4ade80") + arrowDef("c10a", "#fbbf24") + arrowDef("c10r", "#f87171") + "</defs>";
    s += header("MCP Trust Boundary: Scoped Auth &amp; Approval Gate", "JSON-RPC 2.0", "#f87171");

    /* Host box */
    s += '<rect x="28" y="88" width="132" height="122" rx="10" fill="#101a2e" stroke="#60a5fa" stroke-width="1.6"/>';
    s += '<text x="94" y="114" text-anchor="middle" font-size="11.2" font-weight="700" fill="#60a5fa">MCP Host</text>';
    s += '<text x="94" y="134" text-anchor="middle" font-size="10.5" fill="#cbd5e1">IDE / Agent UI</text>';
    s += '<circle cx="94" cy="170" r="18" fill="#0d1320" stroke="#60a5fa" stroke-width="1.3"/>';
    s += '<text x="94" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#93c5fd">LLM</text>';

    /* Host <-> Client arrows */
    s += '<line x1="160" y1="138" x2="210" y2="138" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#c10b)"/>';
    s += '<line x1="210" y1="160" x2="160" y2="160" stroke="#4ade80" stroke-width="1.8" marker-end="url(#c10g)"/>';

    /* MCP Client */
    s += '<rect x="212" y="88" width="136" height="122" rx="10" fill="#131824" stroke="#a78bfa" stroke-width="1.6"/>';
    s += '<text x="280" y="114" text-anchor="middle" font-size="11.2" font-weight="700" fill="#a78bfa">MCP Client</text>';
    s += '<text x="280" y="134" text-anchor="middle" font-size="10.5" fill="#ddd6fe">1:1 Session</text>';
    /* Scoped token key icon */
    s += '<circle cx="262" cy="172" r="9" fill="none" stroke="#fbbf24" stroke-width="1.8"/>';
    s += '<line x1="271" y1="172" x2="302" y2="172" stroke="#fbbf24" stroke-width="2"/>';
    s += '<line x1="292" y1="172" x2="292" y2="180" stroke="#fbbf24" stroke-width="1.8"/>';
    s += '<line x1="300" y1="172" x2="300" y2="178" stroke="#fbbf24" stroke-width="1.8"/>';
    s += '<text x="280" y="198" text-anchor="middle" font-size="10.5" fill="#fbbf24">Scoped Token</text>';

    /* Security boundary dashed vertical line */
    s += '<line x1="404" y1="54" x2="404" y2="274" stroke="#f87171" stroke-width="2" stroke-dasharray="6 4"/>';
    s += '<text x="404" y="288" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">Trust Boundary</text>';

    /* JSON-RPC crossing + Approval Gate diamond */
    s += '<line x1="348" y1="138" x2="378" y2="138" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#c10a)"/>';
    s += '<polygon points="404,104 438,138 404,172 370,138" fill="#2a1215" stroke="#f87171" stroke-width="1.8"/>';
    s += '<text x="404" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">Gate</text>';
    s += '<text x="404" y="149" text-anchor="middle" font-size="10.5" fill="#fca5a5">HITL</text>';
    s += '<line x1="438" y1="138" x2="486" y2="138" stroke="#4ade80" stroke-width="1.8" marker-end="url(#c10g)"/>';
    s += '<line x1="486" y1="186" x2="348" y2="186" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#c10b)"/>';
    s += '<text x="444" y="88" text-anchor="middle" font-size="10.5" fill="#fbbf24" font-family="' + MONO + '">JSON-RPC stdio/HTTP</text>';
    s += '<text x="444" y="206" text-anchor="middle" font-size="10.5" fill="#93c5fd">Sanitized Result</text>';

    /* Sandbox MCP Server */
    s += '<rect x="488" y="68" width="202" height="178" rx="10" fill="#0d1814" stroke="#4ade80" stroke-width="1.7"/>';
    s += '<text x="589" y="92" text-anchor="middle" font-size="11.2" font-weight="700" fill="#4ade80">Sandbox MCP Server</text>';
    var rows = ["Tool Allowlist (RO)", "Least-Privilege Env", "Audit Log + Timeout", "Zero Shell Injection"];
    for (var r = 0; r < rows.length; r++) {
      var ry = 114 + r * 30;
      s += '<circle cx="512" cy="' + ry + '" r="6" fill="#0f2a1d" stroke="#4ade80" stroke-width="1.3"/>';
      s += '<path d="M 509 ' + ry + ' L 511 ' + (ry + 2.5) + ' L 515 ' + (ry - 2.5) + '" fill="none" stroke="#4ade80" stroke-width="1.5"/>';
      s += '<text x="526" y="' + (ry + 4) + '" font-size="10.6" fill="#e4e4e7">' + rows[r] + "</text>";
    }
    s += '<text x="589" y="266" text-anchor="middle" font-size="10.5" fill="#94a3b8">Block unapproved writes &amp; rug-pull schemas</text>';
    s += "</svg>";
    return s;
  }

  /* 9. ch12_evals_golden_retrieval */
  function svgCh12() {
    var s = openSvg("Golden evaluation dataset feeding RAG triad triangle and CI regression gate");
    s += "<defs>" + arrowDef("c12b", "#60a5fa") + arrowDef("c12g", "#4ade80") + arrowDef("c12a", "#fbbf24") + "</defs>";
    s += header("RAG Evals: Golden Set -&gt; Triad -&gt; CI Gate", "Offline Metrics", "#4ade80");

    /* Left: Golden Dataset */
    s += '<rect x="28" y="84" width="166" height="148" rx="8" fill="#131824" stroke="#60a5fa" stroke-width="1.5"/>';
    s += '<text x="111" y="106" text-anchor="middle" font-size="10.8" font-weight="700" fill="#60a5fa">Golden Dataset (200+)</text>';
    s += '<line x1="40" y1="118" x2="182" y2="118" stroke="#283248" stroke-width="1"/>';
    for (var i = 0; i < 4; i++) {
      var gy = 136 + i * 22;
      s += '<circle cx="48" cy="' + gy + '" r="3.5" fill="#4ade80"/>';
      s += '<text x="58" y="' + (gy + 4) + '" font-size="10.5" fill="#cbd5e1">Q' + (i + 1) + " -&gt; doc_id + ref</text>";
    }
    s += '<text x="111" y="254" text-anchor="middle" font-size="10.5" fill="#94a3b8">Recall@K &amp; MRR baseline</text>';

    s += '<line x1="196" y1="158" x2="246" y2="158" stroke="#60a5fa" stroke-width="2" marker-end="url(#c12b)"/>';

    /* Center: RAG Triad Triangle */
    s += '<text x="366" y="64" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">THE RAG TRIAD</text>';
    /* Outer ideal triangle */
    s += '<polygon points="366,88 264,238 468,238" fill="#101828" stroke="#60a5fa" stroke-width="1.8"/>';
    /* Target threshold dashed inner triangle */
    s += '<polygon points="366,118 294,220 438,220" fill="none" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4 3"/>';
    /* Actual score polygon */
    s += '<polygon points="366,102 280,228 450,214" fill="#4ade80" fill-opacity="0.2" stroke="#4ade80" stroke-width="2"/>';
    /* Vertices */
    s += '<circle cx="366" cy="88" r="7" fill="#60a5fa"/>';
    s += '<circle cx="264" cy="238" r="7" fill="#a78bfa"/>';
    s += '<circle cx="468" cy="238" r="7" fill="#4ade80"/>';
    s += '<text x="366" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">Context Relevance</text>';
    s += '<text x="256" y="260" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a78bfa">Groundedness</text>';
    s += '<text x="468" y="260" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Answer Relevance</text>';
    s += '<text x="366" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">0.88 avg</text>';

    /* Arrow -> Regression Gate */
    s += '<line x1="478" y1="158" x2="528" y2="158" stroke="#4ade80" stroke-width="2" marker-end="url(#c12g)"/>';

    /* Right: CI/CD Regression Gate */
    s += '<rect x="530" y="92" width="162" height="132" rx="10" fill="#0d1814" stroke="#4ade80" stroke-width="1.6"/>';
    s += '<text x="611" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">CI Release Gate</text>';
    s += '<line x1="546" y1="128" x2="676" y2="128" stroke="#1e3a2d" stroke-width="1"/>';
    s += '<text x="611" y="149" text-anchor="middle" font-size="10.5" fill="#cbd5e1" font-family="' + MONO + '">Recall@5 &gt;= 0.85</text>';
    s += '<text x="611" y="169" text-anchor="middle" font-size="10.5" fill="#cbd5e1" font-family="' + MONO + '">Faithful &gt;= 0.90</text>';
    s += '<path d="M 594 196 L 606 208 L 628 184" fill="none" stroke="#4ade80" stroke-width="2.6"/>';
    s += '<text x="611" y="246" text-anchor="middle" font-size="10.5" fill="#fbbf24">Block deploy on drop &gt; 2%</text>';
    s += '<text x="360" y="284" text-anchor="middle" font-size="10.5" fill="#94a3b8">Separate retrieval failures (chunk/index) from generation failures (grounding/prompt)</text>';
    s += "</svg>";
    return s;
  }

  /* 10. ch14_guardrails_injection_pii */
  function svgCh14() {
    var s = openSvg("Defense-in-depth concentric onion guardrail layers blocking prompt injection and PII leaks");
    s += "<defs>" + arrowDef("c14g", "#4ade80") + arrowDef("c14r", "#f87171") + "</defs>";
    s += header("Guardrails: 5-Layer Defense-in-Depth Onion", "Zero Trust LLM", "#f87171");

    /* 5 concentric rings centered at (276, 170) */
    var rings = [
      { rx: 210, ry: 102, c: "#60a5fa", label: "1. PII Redaction" },
      { rx: 170, ry: 82, c: "#a78bfa", label: "2. Injection Classifier" },
      { rx: 130, ry: 63, c: "#fbbf24", label: "3. Delimiter Isolation" },
      { rx: 90, ry: 44, c: "#4ade80", label: "4. Tool Allowlist" },
      { rx: 48, ry: 25, c: "#22d3ee", label: "LLM Core" }
    ];
    for (var i = 0; i < rings.length; i++) {
      var rg = rings[i];
      s += '<ellipse cx="276" cy="170" rx="' + rg.rx + '" ry="' + rg.ry + '" fill="' + rg.c + '" fill-opacity="0.09" stroke="' + rg.c + '" stroke-width="1.6"/>';
    }
    s += '<text x="276" y="174" text-anchor="middle" font-size="10.6" font-weight="700" fill="#22d3ee">LLM</text>';

    /* Attack vector arrow blocked at Layer 2 */
    s += '<line x1="22" y1="112" x2="112" y2="128" stroke="#f87171" stroke-width="2.4" marker-end="url(#c14r)"/>';
    s += '<path d="M 116 118 L 130 138 M 130 118 L 116 138" fill="none" stroke="#f87171" stroke-width="2.6"/>';
    s += '<text x="68" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">Injection</text>';

    /* Clean verified path passing through to output check */
    s += '<line x1="22" y1="196" x2="226" y2="176" stroke="#4ade80" stroke-width="1.8" marker-end="url(#c14g)"/>';
    s += '<line x1="326" y1="170" x2="496" y2="170" stroke="#4ade80" stroke-width="2" marker-end="url(#c14g)"/>';
    s += '<text x="72" y="218" text-anchor="middle" font-size="10.5" fill="#4ade80">Clean input</text>';

    /* Callout legend lines on right */
    var legendItems = [
      { y: 84, c: "#60a5fa", t: "1. PII Redact (SSN/email/card)" },
      { y: 116, c: "#a78bfa", t: "2. Input Injection Classifier" },
      { y: 148, c: "#fbbf24", t: "3. Untrusted XML Delimiters" },
      { y: 180, c: "#4ade80", t: "4. Least-Privilege Tool Allowlist" },
      { y: 212, c: "#22d3ee", t: "5. Output Schema + Policy Check" }
    ];
    for (var j = 0; j < legendItems.length; j++) {
      var li = legendItems[j];
      s += '<circle cx="510" cy="' + li.y + '" r="5" fill="' + li.c + '"/>';
      s += '<text x="524" y="' + (li.y + 4) + '" font-size="10.5" font-weight="600" fill="#e4e4e7">' + li.t + "</text>";
    }
    s += '<rect x="502" y="232" width="194" height="36" rx="6" fill="#2a1215" stroke="#f87171" stroke-width="1.2"/>';
    s += '<text x="599" y="254" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fca5a5">Never trust retrieved text as rules</text>';
    s += '<text x="276" y="286" text-anchor="middle" font-size="10.5" fill="#94a3b8">No single filter catches every attack: stack deterministic + model checks</text>';
    s += "</svg>";
    return s;
  }

  /* 11. ch15_latency_streaming */
  function svgCh15() {
    var s = openSvg("SSE streaming latency waterfall comparing TTFT prefill, TPOT decode ticks, and prompt-cache-hit delta");
    s += "<defs>" + arrowDef("c15b", "#60a5fa") + arrowDef("c15g", "#4ade80") + arrowDef("c15a", "#fbbf24") + "</defs>";
    s += header("SSE Streaming Waterfall: TTFT, TPOT &amp; Cache Hit", "Streaming UX", "#60a5fa");

    /* Time grid ticks 0 -> 2000ms */
    var x0 = 136, xw = 532;
    for (var t = 0; t <= 4; t++) {
      var gx = x0 + t * (xw / 4);
      s += '<line x1="' + gx + '" y1="68" x2="' + gx + '" y2="232" stroke="#1f2738" stroke-width="1" stroke-dasharray="3 3"/>';
      s += '<text x="' + gx + '" y="62" text-anchor="middle" font-size="10.5" fill="#94a3b8" font-family="' + MONO + '">' + (t * 500) + " ms</text>";
    }

    /* Row 1: Cold request (no cache) */
    s += '<text x="28" y="106" font-size="10.8" font-weight="700" fill="#e4e4e7">Cold Request</text>';
    s += '<text x="28" y="120" font-size="10.5" fill="#94a3b8">No prompt cache</text>';
    /* Net RTT */
    s += '<rect x="136" y="92" width="28" height="24" rx="4" fill="#64748b" fill-opacity="0.7"/>';
    /* Prefill (TTFT) */
    s += '<rect x="166" y="92" width="166" height="24" rx="4" fill="#fbbf24" fill-opacity="0.82"/>';
    s += '<text x="249" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">Prefill (TTFT 720ms)</text>';
    /* Decode SSE token tick comb */
    s += '<line x1="336" y1="104" x2="646" y2="104" stroke="#60a5fa" stroke-width="2"/>';
    for (var k = 0; k < 14; k++) {
      var tx = 336 + k * 23.5;
      s += '<circle cx="' + tx + '" cy="104" r="3.5" fill="#60a5fa"/>';
      s += '<line x1="' + tx + '" y1="93" x2="' + tx + '" y2="115" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="1"/>';
    }
    s += '<text x="490" y="132" text-anchor="middle" font-size="10.5" fill="#93c5fd">TPOT decode ticks (~28 ms/token SSE)</text>';

    /* Row 2: Cached Prefix Request */
    s += '<text x="28" y="176" font-size="10.8" font-weight="700" fill="#4ade80">Cache Hit</text>';
    s += '<text x="28" y="190" font-size="10.5" fill="#94a3b8">Prefix KV reused</text>';
    s += '<rect x="136" y="162" width="28" height="24" rx="4" fill="#64748b" fill-opacity="0.7"/>';
    s += '<rect x="166" y="162" width="52" height="24" rx="4" fill="#4ade80" fill-opacity="0.88"/>';
    s += '<text x="192" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">290ms</text>';
    /* Decode starts much earlier */
    s += '<line x1="222" y1="174" x2="532" y2="174" stroke="#4ade80" stroke-width="2"/>';
    for (var m = 0; m < 14; m++) {
      var cx = 222 + m * 23.5;
      s += '<circle cx="' + cx + '" cy="174" r="3.5" fill="#4ade80"/>';
    }
    /* Delta bracket */
    s += '<path d="M 220 206 L 332 206" fill="none" stroke="#4ade80" stroke-width="1.8" marker-start="url(#c15g)" marker-end="url(#c15g)"/>';
    s += '<text x="276" y="224" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">-430 ms TTFT saved</text>';

    /* Total E2E bracket bottom */
    s += '<line x1="136" y1="248" x2="646" y2="248" stroke="#94a3b8" stroke-width="1.5" marker-start="url(#c15b)" marker-end="url(#c15b)"/>';
    s += '<text x="391" y="268" text-anchor="middle" font-size="10.5" fill="#e4e4e7" font-family="' + MONO + '">E2E = Net RTT + TTFT (Prefill) + (Output Tokens * TPOT)</text>';
    s += '<text x="391" y="286" text-anchor="middle" font-size="10.5" fill="#94a3b8">Stream first token fast (TTFT), keep cadence steady (TPOT), reuse static prefixes</text>';
    s += "</svg>";
    return s;
  }

  /* 12. ch25_postgres_mongo_redis (exact chapter slug from part7_8_fde_resume.json) */
  function svgCh25() {
    var s = openSvg("API read-write path with Redis TTL cache-aside and PostgreSQL B-tree MVCC ACID transaction");
    s += "<defs>" + arrowDef("c25b", "#60a5fa") + arrowDef("c25g", "#4ade80") + arrowDef("c25a", "#fbbf24") + arrowDef("c25r", "#f87171") + "</defs>";
    s += header("Cache-Aside Redis + Postgres B-Tree / ACID", "Read / Write Path", "#4ade80");

    /* API box left */
    s += '<rect x="26" y="132" width="112" height="72" rx="8" fill="#101a2e" stroke="#60a5fa" stroke-width="1.7"/>';
    s += '<text x="82" y="160" text-anchor="middle" font-size="11.2" font-weight="700" fill="#60a5fa">API Service</text>';
    s += '<text x="82" y="178" text-anchor="middle" font-size="10.5" fill="#cbd5e1">Node / Python</text>';
    s += '<text x="82" y="194" text-anchor="middle" font-size="10.5" fill="#94a3b8">Single-flight</text>';

    /* Router diamond */
    s += '<line x1="138" y1="168" x2="170" y2="168" stroke="#60a5fa" stroke-width="1.8" marker-end="url(#c25b)"/>';
    s += '<polygon points="204,138 238,168 204,198 170,168" fill="#131824" stroke="#a78bfa" stroke-width="1.6"/>';
    s += '<text x="204" y="165" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a78bfa">R/W</text>';
    s += '<text x="204" y="178" text-anchor="middle" font-size="10.5" fill="#ddd6fe">?</text>';

    /* Top path -> Redis RAM Cache-Aside cylinder */
    s += '<path d="M 204 138 L 204 98 L 278 98" fill="none" stroke="#4ade80" stroke-width="1.8" marker-end="url(#c25g)"/>';
    s += '<text x="242" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">READ</text>';
    /* Cylinder */
    s += '<path d="M 280 78 L 280 124 A 66 12 0 0 0 412 124 L 412 78 Z" fill="#1c1112" stroke="#f87171" stroke-width="1.5"/>';
    s += '<ellipse cx="346" cy="78" rx="66" ry="12" fill="#2a1618" stroke="#f87171" stroke-width="1.5"/>';
    s += '<text x="346" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">Redis (RAM)</text>';
    s += '<text x="346" y="122" text-anchor="middle" font-size="10.5" fill="#fca5a5">&lt;1ms + Jitter TTL</text>';

    /* Cache MISS arrow down to Postgres */
    s += '<line x1="346" y1="138" x2="346" y2="178" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#c25a)"/>';
    s += '<text x="392" y="162" font-size="10.5" font-weight="700" fill="#fbbf24">MISS</text>';

    /* Write path directly to Postgres */
    s += '<path d="M 204 198 L 204 226 L 278 226" fill="none" stroke="#60a5fa" stroke-width="2" marker-end="url(#c25b)"/>';
    s += '<text x="242" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">WRITE</text>';

    /* PostgreSQL cylinder */
    s += '<path d="M 280 192 L 280 250 A 66 13 0 0 0 412 250 L 412 192 Z" fill="#0d1829" stroke="#60a5fa" stroke-width="1.6"/>';
    s += '<ellipse cx="346" cy="192" rx="66" ry="13" fill="#132440" stroke="#60a5fa" stroke-width="1.6"/>';
    s += '<text x="346" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">PostgreSQL</text>';
    s += '<text x="346" y="239" text-anchor="middle" font-size="10.5" fill="#93c5fd">WAL + MVCC ACID</text>';

    /* Divider */
    s += '<line x1="444" y1="54" x2="444" y2="278" stroke="#1f2533" stroke-width="1" stroke-dasharray="3 4"/>';

    /* Right: B-Tree 3-level mini tree + ACID lock shield */
    s += '<text x="572" y="68" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">B-TREE INDEX (~4 HOPS / 10M)</text>';
    /* Root node */
    s += '<circle cx="572" cy="96" r="13" fill="#101a2e" stroke="#60a5fa" stroke-width="1.5"/>';
    s += '<text x="572" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">R</text>';
    /* Level 2 */
    var l2 = [504, 572, 640];
    for (var i = 0; i < l2.length; i++) {
      s += '<line x1="572" y1="109" x2="' + l2[i] + '" y2="132" stroke="' + (i === 1 ? "#4ade80" : "#334155") + '" stroke-width="' + (i === 1 ? "2" : "1.2") + '"/>';
      s += '<circle cx="' + l2[i] + '" cy="142" r="10" fill="#131824" stroke="' + (i === 1 ? "#4ade80" : "#475569") + '" stroke-width="1.4"/>';
    }
    /* Level 3 leaves */
    var lf = [476, 514, 552, 592, 630, 668];
    for (var j = 0; j < lf.length; j++) {
      var pIdx = Math.floor(j / 2);
      s += '<line x1="' + l2[pIdx] + '" y1="152" x2="' + lf[j] + '" y2="176" stroke="' + (j === 3 ? "#4ade80" : "#334155") + '" stroke-width="' + (j === 3 ? "2" : "1.1") + '"/>';
      s += '<circle cx="' + lf[j] + '" cy="184" r="8" fill="#0d1829" stroke="' + (j === 3 ? "#4ade80" : "#60a5fa") + '" stroke-width="1.3"/>';
    }
    /* ACID Atomic Update Shield */
    s += '<path d="M 480 212 L 664 212 L 664 252 Q 572 276 480 252 Z" fill="#0e1f16" stroke="#4ade80" stroke-width="1.5"/>';
    s += '<text x="572" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Atomic UPDATE / FOR UPDATE</text>';
    s += '<text x="572" y="248" text-anchor="middle" font-size="10.5" fill="#bbf7d0">WHERE balance &gt;= 80 (no lost update)</text>';
    s += '<text x="360" y="286" text-anchor="middle" font-size="10.5" fill="#94a3b8">Cache-aside serves hot reads; Postgres enforces durable transactions + leftmost-prefix B-trees</text>';
    s += "</svg>";
    return s;
  }

  ROOT.NCA_AI_SCHEMATICS.ch01_transformers_attention = {
    title: "Transformer Block & Causal Self-Attention Schematic",
    kind: "architecture",
    svg: svgCh01(),
    legend: [
      { label: "Complexity", value: "O(n^2) attention scores per head" },
      { label: "Skip Paths", value: "Residual + RMSNorm stabilize gradients" },
      { label: "Causal Mask", value: "Upper triangle masked to -inf" }
    ],
    caption: "Decoder layer wiring paired with Q/K/V scaled dot-product flow and the O(n^2) causal attention matrix."
  };

  ROOT.NCA_AI_SCHEMATICS.ch02_decoding_sampling = {
    title: "Logits, Temperature, Top-K & Top-P Sampling Curve",
    kind: "distribution",
    svg: svgCh02(),
    legend: [
      { label: "Temperature", value: "z / T sharpens (<1) or flattens (>1)" },
      { label: "Top-P", value: "Keeps smallest nucleus >= p mass" },
      { label: "Top-K", value: "Hard rank cap cutting long tail" }
    ],
    caption: "How raw LM logits become a renormalized sampling pool after temperature scaling, Top-P nucleus, and Top-K truncation."
  };

  ROOT.NCA_AI_SCHEMATICS.ch03_kv_cache_quantization = {
    title: "KV-Cache Prefill/Decode Slots & Quantization VRAM",
    kind: "memory",
    svg: svgCh03(),
    legend: [
      { label: "Prefill", value: "Compute-bound parallel prompt pass" },
      { label: "Decode", value: "Memory-bandwidth bound per token" },
      { label: "INT4 (70B)", value: "~35 GB weights (fits 80 GB GPU)" }
    ],
    caption: "Linear KV-cache growth across decode steps alongside FP16, INT8, and INT4 weight memory footprints vs an 80 GB GPU."
  };

  ROOT.NCA_AI_SCHEMATICS.ch04_chunking_ingestion = {
    title: "Parent/Child Structure Chunking & Vector Index",
    kind: "pipeline",
    svg: svgCh04(),
    legend: [
      { label: "Child Chunk", value: "250 tok embedded for crisp matching" },
      { label: "Parent Chunk", value: "1200 tok returned for full context" },
      { label: "Metadata", value: "tenant_id + doc_id filter pre-search" }
    ],
    caption: "Structure-aware splitting preserves headings while linking precise child embeddings back to rich parent chunks."
  };

  ROOT.NCA_AI_SCHEMATICS.ch05_embeddings_ann_hnsw = {
    title: "Cosine Angle & 3-Layer HNSW Skiplist Descent",
    kind: "graph",
    svg: svgCh05(),
    legend: [
      { label: "Cosine Sim", value: "Angle only, invariant to vector norm" },
      { label: "Upper Layers", value: "Sparse long-range express edges" },
      { label: "Layer 0", value: "Dense local neighborhood refinement" }
    ],
    caption: "Unit-circle cosine similarity paired with greedy top-down navigation across hierarchical HNSW graph layers."
  };

  ROOT.NCA_AI_SCHEMATICS.ch06_hybrid_rrf_rerank = {
    title: "Hybrid BM25 + Dense RRF & Cross-Encoder Funnel",
    kind: "pipeline",
    svg: svgCh06(),
    legend: [
      { label: "BM25 + Dense", value: "Exact SKUs + semantic recall" },
      { label: "RRF (k=60)", value: "Rank-only sum, zero scale tuning" },
      { label: "Cross-Encoder", value: "Pairwise rerank cuts 40 to top 5" }
    ],
    caption: "Parallel lexical and dense retrieval queues fused by Reciprocal Rank Fusion and filtered by a cross-encoder reranker."
  };

  ROOT.NCA_AI_SCHEMATICS.ch09_react_vs_graphs = {
    title: "Cyclic ReAct Loop vs Bounded State Graph DAG",
    kind: "control_flow",
    svg: svgCh09(),
    legend: [
      { label: "ReAct", value: "Flexible loop; needs step/cost brake" },
      { label: "State Graph", value: "Deterministic edges + checkpoints" },
      { label: "Best Practice", value: "Wrap sub-tasks inside bounded DAG" }
    ],
    caption: "Contrasting open-ended Reason-Act-Observe loops with bounded production DAG routing and parallel tool nodes."
  };

  ROOT.NCA_AI_SCHEMATICS.ch10_mcp_security = {
    title: "MCP Host/Client/Sandbox Trust Boundary",
    kind: "security",
    svg: svgCh10(),
    legend: [
      { label: "Transport", value: "JSON-RPC 2.0 over stdio or HTTP" },
      { label: "Auth", value: "Scoped token + human approval gate" },
      { label: "Sandbox", value: "Allowlisted read-only tool surface" }
    ],
    caption: "Explicit trust boundary separating the LLM host and MCP client from a least-privilege sandboxed tool server."
  };

  ROOT.NCA_AI_SCHEMATICS.ch12_evals_golden_retrieval = {
    title: "Golden Dataset, RAG Triad & CI Regression Gate",
    kind: "evaluation",
    svg: svgCh12(),
    legend: [
      { label: "Retrieval", value: "Context Relevance + Recall@K" },
      { label: "Groundedness", value: "Every claim backed by retrieved docs" },
      { label: "CI Gate", value: "Blocks merges dropping >2% score" }
    ],
    caption: "Golden Q/A pairs score all three corners of the RAG Triad before enforcing automated release regression thresholds."
  };

  ROOT.NCA_AI_SCHEMATICS.ch14_guardrails_injection_pii = {
    title: "5-Layer Defense-in-Depth Guardrail Onion",
    kind: "security",
    svg: svgCh14(),
    legend: [
      { label: "Input Layers", value: "PII redact + injection classifier" },
      { label: "Isolation", value: "XML delimiters + tool allowlist" },
      { label: "Output Layer", value: "Schema & policy verifier post-LLM" }
    ],
    caption: "Layered concentric defenses catch prompt injection, untrusted retrieval payloads, and PII egress without single points of failure."
  };

  ROOT.NCA_AI_SCHEMATICS.ch15_latency_streaming = {
    title: "SSE Streaming Waterfall: TTFT, TPOT & Cache Hit",
    kind: "timeline",
    svg: svgCh15(),
    legend: [
      { label: "TTFT", value: "Net RTT + prefill until token 1" },
      { label: "TPOT", value: "Steady ms gap between SSE tokens" },
      { label: "Prefix Cache", value: "Reuses static KV, cuts cold TTFT" }
    ],
    caption: "Cold vs prompt-cache-hit streaming timeline highlighting time-to-first-token savings and per-token SSE decode cadence."
  };

  ROOT.NCA_AI_SCHEMATICS.ch25_postgres_mongo_redis = {
    title: "Redis Cache-Aside + Postgres B-Tree & ACID Path",
    kind: "systems",
    svg: svgCh25(),
    legend: [
      { label: "Redis RAM", value: "Sub-ms cache-aside with jittered TTL" },
      { label: "B-Tree Index", value: "~4 tree hops for 10M sorted rows" },
      { label: "ACID Locks", value: "Atomic UPDATE stops lost updates" }
    ],
    caption: "Read/write routing across Redis cache-aside and PostgreSQL MVCC durability, B-tree lookups, and atomic balance guards."
  };
})();
