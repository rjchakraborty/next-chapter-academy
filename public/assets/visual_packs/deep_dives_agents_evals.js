(function () {
  "use strict";

  var root = (typeof window !== "undefined") ? window : globalThis;
  root.NCA_DEEP_DIVE_VISUALS = root.NCA_DEEP_DIVE_VISUALS || {};

  var FONT = "system-ui,-apple-system,Segoe UI,Roboto,sans-serif";
  var MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

  function svgShell(idPrefix, ariaLabel, defsExtra, body) {
    return (
      '<svg viewBox="0 0 720 270" role="img" aria-label="' + ariaLabel + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;">' +
      '<defs>' +
      '<linearGradient id="' + idPrefix + '_bg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#111319"/>' +
      '<stop offset="100%" stop-color="#09090d"/>' +
      '</linearGradient>' +
      '<filter id="' + idPrefix + '_glow_g" x="-30%" y="-30%" width="160%" height="160%">' +
      '<feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>' +
      '</filter>' +
      '<filter id="' + idPrefix + '_glow_r" x="-30%" y="-30%" width="160%" height="160%">' +
      '<feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>' +
      '</filter>' +
      (defsExtra || "") +
      '</defs>' +
      '<rect x="0" y="0" width="720" height="270" rx="14" fill="url(#' + idPrefix + '_bg)"/>' +
      '<rect x="1" y="1" width="718" height="268" rx="13" fill="none" stroke="#232730" stroke-width="1"/>' +
      body +
      '</svg>'
    );
  }

  function pill(x, y, w, h, fill, stroke, textColor, label, fontSize) {
    var fs = fontSize || 11;
    var ty = y + h / 2 + fs * 0.35;
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + fs + '" font-weight="600" fill="' + textColor + '">' + label + '</text>'
    );
  }

  function captionBar(text) {
    return (
      '<rect x="18" y="238" width="684" height="22" rx="6" fill="#13161d" stroke="#232730" stroke-width="1"/>' +
      '<text x="360" y="253" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#d4d4d8">' + text + '</text>'
    );
  }

  function padlock(cx, cy, color, open) {
    var shackle = open
      ? '<path d="M' + (cx - 4) + ',' + (cy - 3) + ' v-4 a4,4 0 0 1 8,0" fill="none" stroke="' + color + '" stroke-width="1.7" stroke-linecap="round"/>'
      : '<path d="M' + (cx - 4) + ',' + (cy - 2) + ' v-4 a4,4 0 0 1 8,0 v4" fill="none" stroke="' + color + '" stroke-width="1.7" stroke-linecap="round"/>';
    return (
      shackle +
      '<rect x="' + (cx - 5.5) + '" y="' + (cy - 2) + '" width="11" height="9" rx="2" fill="' + color + '"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 2.2) + '" r="1.3" fill="#09090d"/>'
    );
  }

  function checkMark(cx, cy, r, color) {
    return (
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#0d2218" stroke="' + color + '" stroke-width="1.8"/>' +
      '<path d="M' + (cx - r * 0.45) + ',' + (cy + r * 0.05) + ' l' + (r * 0.32) + ',' + (r * 0.35) + ' l' + (r * 0.62) + ',' + (-r * 0.68) + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    );
  }

  function crossMark(cx, cy, r, color) {
    var d = r * 0.42;
    return (
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#2a1215" stroke="' + color + '" stroke-width="1.8"/>' +
      '<path d="M' + (cx - d) + ',' + (cy - d) + ' L' + (cx + d) + ',' + (cy + d) + ' M' + (cx + d) + ',' + (cy - d) + ' L' + (cx - d) + ',' + (cy + d) + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round"/>'
    );
  }

  function personBust(cx, cy, scale, shirtColor, skinColor, glasses) {
    var s = scale || 1;
    var g = glasses
      ? '<circle cx="' + (cx - 5 * s) + '" cy="' + (cy - 18 * s) + '" r="' + (4.2 * s) + '" fill="none" stroke="#e4e4e7" stroke-width="' + (1.3 * s) + '"/>' +
        '<circle cx="' + (cx + 5 * s) + '" cy="' + (cy - 18 * s) + '" r="' + (4.2 * s) + '" fill="none" stroke="#e4e4e7" stroke-width="' + (1.3 * s) + '"/>' +
        '<line x1="' + (cx - 0.8 * s) + '" y1="' + (cy - 18 * s) + '" x2="' + (cx + 0.8 * s) + '" y2="' + (cy - 18 * s) + '" stroke="#e4e4e7" stroke-width="' + (1.2 * s) + '"/>'
      : '';
    return (
      '<g>' +
      '<path d="M' + (cx - 22 * s) + ',' + (cy + 28 * s) + ' C' + (cx - 22 * s) + ',' + (cy + 4 * s) + ' ' + (cx - 12 * s) + ',' + (cy - 2 * s) + ' ' + cx + ',' + (cy - 2 * s) + ' C' + (cx + 12 * s) + ',' + (cy - 2 * s) + ' ' + (cx + 22 * s) + ',' + (cy + 4 * s) + ' ' + (cx + 22 * s) + ',' + (cy + 28 * s) + ' Z" fill="' + shirtColor + '" stroke="#3b4252" stroke-width="1"/>' +
      '<rect x="' + (cx - 5 * s) + '" y="' + (cy - 8 * s) + '" width="' + (10 * s) + '" height="' + (9 * s) + '" rx="3" fill="' + skinColor + '"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 19 * s) + '" r="' + (13.5 * s) + '" fill="' + skinColor + '" stroke="#3b4252" stroke-width="1"/>' +
      '<path d="M' + (cx - 13 * s) + ',' + (cy - 22 * s) + ' A' + (13.5 * s) + ',' + (12 * s) + ' 0 0 1 ' + (cx + 13 * s) + ',' + (cy - 22 * s) + ' C' + (cx + 8 * s) + ',' + (cy - 29 * s) + ' ' + (cx - 8 * s) + ',' + (cy - 29 * s) + ' ' + (cx - 13 * s) + ',' + (cy - 22 * s) + ' Z" fill="#1f2430"/>' +
      g +
      '</g>'
    );
  }

  function stampedBox(cx, cy, w, h, angle, color, text, subtext) {
    var inner = subtext
      ? '<text x="0" y="-4" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="800" letter-spacing="1.1" fill="' + color + '">' + text + '</text>' +
        '<text x="0" y="13" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="700" fill="' + color + '">' + subtext + '</text>'
      : '<text x="0" y="5" text-anchor="middle" font-family="' + FONT + '" font-size="14" font-weight="800" letter-spacing="1.3" fill="' + color + '">' + text + '</text>';
    return (
      '<g transform="translate(' + cx + ',' + cy + ') rotate(' + angle + ')">' +
      '<rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="6" fill="#0d0f14" fill-opacity="0.94" stroke="' + color + '" stroke-width="2.4"/>' +
      '<rect x="' + (-w / 2 + 4) + '" y="' + (-h / 2 + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="3" fill="none" stroke="' + color + '" stroke-width="1" stroke-dasharray="4 2"/>' +
      inner +
      '</g>'
    );
  }

  function keyCap(x, y, w, h, label, state) {
    var fill = "#1e222b";
    var topFill = "#272c38";
    var stroke = "#3f4656";
    var textCol = "#e4e4e7";
    var extra = "";
    if (state === "ok") {
      fill = "#112b1e";
      topFill = "#153827";
      stroke = "#4ade80";
      textCol = "#dcfce7";
    } else if (state === "warn") {
      fill = "#2d230d";
      topFill = "#3b2e11";
      stroke = "#fbbf24";
      textCol = "#fef3c7";
    } else if (state === "locked") {
      fill = "#231215";
      topFill = "#2b1619";
      stroke = "#f87171";
      textCol = "#71717a";
      extra = padlock(x + w - 11, y + 10, "#f87171", false);
    }
    return (
      '<g>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.3"/>' +
      '<rect x="' + (x + 2.5) + '" y="' + (y + 2) + '" width="' + (w - 5) + '" height="' + (h - 7) + '" rx="4.5" fill="' + topFill + '"/>' +
      '<text x="' + (x + w / 2 - (state === "locked" ? 5 : 0)) + '" y="' + (y + h / 2 + 3) + '" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="700" fill="' + textCol + '">' + label + '</text>' +
      extra +
      '</g>'
    );
  }

  /* ========================================================================
   * 1. Constrained Decoding: Padlocked JSON Keyboard Cursor
   * ======================================================================== */
  function renderConstrainedDecoding(data) {
    var mode = (data && data.mode) || "syntax_plus_rules";
    var isMaskOff = mode === "mask_off";
    var isSyntaxOnly = mode === "syntax_only";
    var isFull = mode === "syntax_plus_rules";

    var topRight = isMaskOff
      ? pill(474, 13, 228, 24, "#2a1215", "#f87171", "#f87171", "NO MASK: Prose Breaks JSON", 10.5)
      : isSyntaxOnly
        ? pill(474, 13, 228, 24, "#2d200a", "#fbbf24", "#fbbf24", "SYNTAX OK: -$50 Still Passes", 10.5)
        : pill(474, 13, 228, 24, "#0d261a", "#4ade80", "#4ade80", "GRAMMAR + RULES: Safe Payout", 10.5);

    var cursorScreen =
      '<g>' +
      '<rect x="20" y="48" width="326" height="58" rx="10" fill="#131722" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="32" y="66" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#93c5fd">LIVE TOKEN CURSOR (Step 9)</text>' +
      '<rect x="30" y="74" width="306" height="24" rx="5" fill="#0b0e14" stroke="#232730" stroke-width="1"/>' +
      (isMaskOff
        ? '<text x="40" y="90" font-family="' + MONO + '" font-size="11.5" fill="#fca5a5">Sure! {&quot;refund&quot;: &quot;fifty&quot;,</text>' +
          '<rect x="266" y="78" width="7" height="15" fill="#f87171"/>'
        : isSyntaxOnly
          ? '<text x="40" y="90" font-family="' + MONO + '" font-size="11.5" fill="#fde68a">{&quot;order&quot;:&quot;ORD-99&quot;, &quot;refund&quot;: -50</text>' +
            '<rect x="296" y="78" width="7" height="15" fill="#fbbf24"/>'
          : '<text x="40" y="90" font-family="' + MONO + '" font-size="11.5" fill="#86efac">{&quot;order&quot;:&quot;ORD-99&quot;, &quot;refund&quot;: 450</text>' +
            '<rect x="296" y="78" width="7" height="15" fill="#4ade80"/>') +
      '</g>';

    var kbBox =
      '<g>' +
      '<rect x="20" y="114" width="326" height="114" rx="11" fill="#171a22" stroke="#353b4a" stroke-width="1.5"/>' +
      '<text x="34" y="132" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#a1a1aa">FSM LOGIT MASK ON NEXT TOKEN</text>' +
      keyCap(32, 140, 56, 34, "0..9", "ok") +
      keyCap(94, 140, 56, 34, ".", "ok") +
      keyCap(156, 140, 56, 34, "-", isMaskOff ? "ok" : "warn") +
      keyCap(218, 140, 56, 34, "}", "ok") +
      keyCap(280, 140, 54, 34, ",", "ok") +
      keyCap(32, 182, 74, 34, "Sure!", isMaskOff ? "warn" : "locked") +
      keyCap(112, 182, 72, 34, "&quot;fifty&quot;", isMaskOff ? "warn" : "locked") +
      keyCap(190, 182, 72, 34, "```", isMaskOff ? "warn" : "locked") +
      keyCap(268, 182, 66, 34, ";", isMaskOff ? "warn" : "locked") +
      '</g>';

    var arrowCol = isMaskOff ? "#f87171" : "#4ade80";
    var pipe =
      '<line x1="346" y1="138" x2="396" y2="138" stroke="' + arrowCol + '" stroke-width="2.4"/>' +
      '<polygon points="402,138 392,132 392,144" fill="' + arrowCol + '"/>' +
      pill(348, 108, 52, 20, isMaskOff ? "#2a1215" : "#0d261a", arrowCol, arrowCol, isMaskOff ? "RAW" : "-inf", 10.5);

    var rightCard =
      '<g>' +
      '<rect x="406" y="48" width="296" height="180" rx="12" fill="#171b24" stroke="' + (isFull ? "#4ade80" : isSyntaxOnly ? "#fbbf24" : "#f87171") + '" stroke-width="1.6"/>' +
      '<text x="422" y="70" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#e4e4e7">2-STAGE PRODUCTION GATE</text>' +
      '<line x1="420" y1="78" x2="688" y2="78" stroke="#2c3342" stroke-width="1"/>' +
      '<rect x="420" y="88" width="268" height="44" rx="7" fill="#11141c" stroke="' + (isMaskOff ? "#f87171" : "#4ade80") + '" stroke-width="1.3"/>' +
      (isMaskOff ? crossMark(440, 110, 10, "#f87171") : checkMark(440, 110, 10, "#4ade80")) +
      '<text x="458" y="106" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">Stage 1: Grammar Syntax</text>' +
      '<text x="458" y="122" font-family="' + MONO + '" font-size="10.5" fill="' + (isMaskOff ? "#fca5a5" : "#86efac") + '">' + (isMaskOff ? "JSON.parse() CRASH!" : "Valid JSON 100%") + '</text>' +
      '<rect x="420" y="140" width="268" height="44" rx="7" fill="#11141c" stroke="' + (isFull ? "#4ade80" : "#f87171") + '" stroke-width="1.3"/>' +
      (isFull ? checkMark(440, 162, 10, "#4ade80") : crossMark(440, 162, 10, isSyntaxOnly ? "#fbbf24" : "#f87171")) +
      '<text x="458" y="158" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">Stage 2: DB + Range Check</text>' +
      '<text x="458" y="174" font-family="' + MONO + '" font-size="10.5" fill="' + (isFull ? "#86efac" : "#fde68a") + '">' + (isMaskOff ? "Not Reached" : isSyntaxOnly ? "SKIPPED: -$50 hits ERP!" : "0 &lt; 450 &lt;= paid(1200)") + '</text>' +
      (isFull
        ? pill(422, 193, 264, 24, "#0d261a", "#4ade80", "#86efac", "PAID SAFELY: ORD-99 ($450)", 10.5)
        : isSyntaxOnly
          ? stampedBox(554, 204, 194, 34, -2, "#fbbf24", "SEMANTIC BUG!", "-$50 IS VALID JSON")
          : stampedBox(554, 204, 194, 34, -2, "#f87171", "PARSER CRASH", "UNEXPECTED TOKEN S")) +
      '</g>';

    var cap = isMaskOff
      ? "Without logit masking, one polite word ('Sure!') or trailing comma crashes JSON.parse() at 2 AM."
      : isSyntaxOnly
        ? "Padlocked keys block broken syntax, yet negative -$50 is still a legal number without business rules."
        : "Constrained decoding guarantees JSON grammar while backend checks enforce DB ownership and bounds.";

    return svgShell(
      "dd_cd",
      "Padlocked JSON keyboard cursor showing FSM logit masking and two-stage syntax plus business rule verification",
      "",
      pill(20, 13, 270, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: Padlocked JSON Cursor", 11) +
        topRight +
        cursorScreen +
        kbBox +
        pipe +
        rightCard +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.constrained_decoding = {
    surfaceId: "dd_constrained_decoding",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Padlocked JSON Keyboard Cursor + Two-Stage Validation",
    ahaLine: "Logit masking locks invalid JSON keys at decode time, yet backend code must still verify positive amounts, ownership, and DB truth.",
    initialData: { mode: "syntax_plus_rules" },
    controls: [
      {
        id: "dd_cd_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Decoding Guard Mode",
        options: [
          { value: "mask_off", label: "No Grammar Mask" },
          { value: "syntax_only", label: "Grammar Only (-$50)" },
          { value: "syntax_plus_rules", label: "Grammar + DB Rules" }
        ]
      }
    ],
    steps: [
      { title: "1. Compile JSON Schema", text: "Server builds a tiny state machine telling the sampler which tokens may legally follow the cursor." },
      { title: "2. Mask bad logits to -inf", text: "Keys like 'Sure!', 'fifty', or stray semicolons drop to 0.0 probability before sampling." },
      { title: "3. Verify business truth", text: "Even spotless JSON can carry -$50 or fake order IDs, so backend code checks Postgres invariants." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "syntax_plus_rules";
      if (m === "mask_off") {
        return [
          { label: "JSON Syntax", value: "CRASH (3% fail)", tone: "red" },
          { label: "Semantic Check", value: "Blocked", tone: "amber" },
          { label: "Prod Safety", value: "Broken", tone: "red" }
        ];
      }
      if (m === "syntax_only") {
        return [
          { label: "JSON Syntax", value: "100% Valid", tone: "green" },
          { label: "Emitted Value", value: "-$50.00", tone: "amber" },
          { label: "DB Invariant", value: "Bypassed!", tone: "red" }
        ];
      }
      return [
        { label: "JSON Syntax", value: "100% Valid", tone: "green" },
        { label: "Emitted Value", value: "$450.00", tone: "green" },
        { label: "DB Invariant", value: "Verified", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Padlocked JSON Keyboard Cursor + Two-Stage Validation", subtitle: "Separating token-level syntax constraints from backend semantic invariants." },
      { id: "scene", component: "IllustratedScene", svgKey: "constrained_decoding" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderConstrainedDecoding
  };

  /* ========================================================================
   * 2. Tool Calling: Bank Counter Teller vs Order Slip
   * ======================================================================== */
  function renderToolCalling(data) {
    var mode = (data && data.mode) || "verified_teller";
    var isBadArgs = mode === "bad_args";
    var isBlind = mode === "blind_exec";
    var isSafe = mode === "verified_teller";

    var topRight = isSafe
      ? pill(472, 13, 230, 24, "#0d261a", "#4ade80", "#4ade80", "SAFE: Teller Checks Auth + DB", 10.5)
      : isBadArgs
        ? pill(472, 13, 230, 24, "#2d200a", "#fbbf24", "#fbbf24", "HINT SENT: Self-Repair (1/2)", 10.5)
        : pill(472, 13, 230, 24, "#2a1215", "#f87171", "#f87171", "DANGER: Blind Vault Payout!", 10.5);

    var customerSide =
      '<g>' +
      '<rect x="20" y="48" width="214" height="180" rx="10" fill="#141822" stroke="#334155" stroke-width="1.4"/>' +
      '<text x="127" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#93c5fd">OUTSIDE GLASS: LLM</text>' +
      personBust(74, 126, 0.92, "#1f3b5c", "#c49a76", false) +
      '<rect x="112" y="88" width="112" height="72" rx="6" fill="#1c222e" stroke="' + (isBadArgs ? "#fbbf24" : isBlind ? "#f87171" : "#60a5fa") + '" stroke-width="1.5"/>' +
      '<text x="168" y="105" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#e4e4e7">ORDER SLIP</text>' +
      '<text x="120" y="122" font-family="' + MONO + '" font-size="10.5" fill="#93c5fd">fn: refund()</text>' +
      '<text x="120" y="137" font-family="' + MONO + '" font-size="10.5" fill="' + (isBlind ? "#fca5a5" : "#d4d4d8") + '">amt: ' + (isBlind ? "$99999" : "$450") + '</text>' +
      '<text x="120" y="152" font-family="' + MONO + '" font-size="10.5" fill="' + (isBadArgs ? "#fbbf24" : "#a1a1aa") + '">dt: ' + (isBadArgs ? "24/12" : "2026-12") + '</text>' +
      pill(34, 188, 186, 24, "#11141c", "#475569", "#a1a1aa", "Outputs text tokens only", 10.5) +
      '</g>';

    var glassBarrier =
      '<g>' +
      '<rect x="246" y="48" width="22" height="180" rx="5" fill="#162235" stroke="' + (isBlind ? "#f87171" : "#38bdf8") + '" stroke-width="1.8" stroke-dasharray="' + (isBlind ? "5 4" : "none") + '"/>' +
      '<text x="257" y="142" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="' + (isBlind ? "#f87171" : "#7dd3fc") + '" transform="rotate(-90 257 142)">' + (isBlind ? "NO GLASS!" : "AUTH GLASS") + '</text>' +
      '<line x1="234" y1="126" x2="282" y2="126" stroke="#60a5fa" stroke-width="2.2"/>' +
      '<polygon points="286,126 277,121 277,131" fill="#60a5fa"/>' +
      '</g>';

    var tellerSide =
      '<g>' +
      '<rect x="284" y="48" width="418" height="180" rx="10" fill="#151922" stroke="' + (isSafe ? "#4ade80" : isBadArgs ? "#fbbf24" : "#f87171") + '" stroke-width="1.5"/>' +
      '<text x="493" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">BEHIND COUNTER: YOUR APP CODE TELLER</text>' +
      personBust(344, 126, 0.92, "#1f4d36", "#d2a882", true) +
      '<text x="344" y="176" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#86efac">App Teller</text>' +
      // Teller verification cards
      '<rect x="402" y="82" width="152" height="58" rx="7" fill="#10141c" stroke="#334155" stroke-width="1.2"/>' +
      '<text x="414" y="100" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#e4e4e7">1. Session Auth</text>' +
      '<text x="414" y="116" font-family="' + MONO + '" font-size="10.5" fill="' + (isBlind ? "#f87171" : "#86efac") + '">' + (isBlind ? "SKIPPED!" : "jwt.uid == owner") + '</text>' +
      '<text x="414" y="131" font-family="' + MONO + '" font-size="10.5" fill="' + (isBadArgs ? "#fbbf24" : "#93c5fd") + '">' + (isBadArgs ? "date != ISO-8601" : "args valid") + '</text>' +
      '<rect x="402" y="148" width="152" height="62" rx="7" fill="#10141c" stroke="#334155" stroke-width="1.2"/>' +
      '<text x="414" y="166" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#e4e4e7">2. Postgres Check</text>' +
      '<text x="414" y="182" font-family="' + MONO + '" font-size="10.5" fill="' + (isBlind ? "#fca5a5" : "#d4d4d8") + '">ORD-99 paid: $1200</text>' +
      '<text x="414" y="198" font-family="' + MONO + '" font-size="10.5" fill="' + (isSafe ? "#4ade80" : isBadArgs ? "#fbbf24" : "#f87171") + '">' + (isSafe ? "450 &lt;= 1200 OK" : isBadArgs ? "Paused for retry" : "99999 PAID OUT!") + '</text>' +
      // Cash Vault on far right
      '<rect x="570" y="84" width="116" height="124" rx="8" fill="#1a1f2b" stroke="' + (isSafe ? "#4ade80" : isBadArgs ? "#fbbf24" : "#f87171") + '" stroke-width="1.8"/>' +
      '<circle cx="628" cy="134" r="24" fill="#11141c" stroke="#64748b" stroke-width="2"/>' +
      '<circle cx="628" cy="134" r="7" fill="#94a3b8"/>' +
      '<line x1="628" y1="114" x2="628" y2="154" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="608" y1="134" x2="648" y2="134" stroke="#64748b" stroke-width="2"/>' +
      '<text x="628" y="99" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#e4e4e7">CASH VAULT</text>' +
      (isSafe
        ? pill(580, 174, 96, 22, "#0d261a", "#4ade80", "#4ade80", "PAID $450", 10.5)
        : isBadArgs
          ? pill(576, 174, 104, 22, "#2d200a", "#fbbf24", "#fbbf24", "HINT: YYYY-MM-DD", 10.5)
          : pill(576, 174, 104, 22, "#2a1215", "#f87171", "#f87171", "DRAINED $99999", 10.5)) +
      '</g>';

    var cap = isSafe
      ? "The LLM writes an order slip; only your app teller behind the glass checks session auth, queries Postgres, and opens the vault."
      : isBadArgs
        ? "Return a concise argument hint ('date must be YYYY-MM-DD') so the model repairs its slip inside a max-2-retry cap."
        : "Executing LLM tool args without server-side auth and DB checks lets forged or hallucinated slips drain the vault.";

    return svgShell(
      "dd_tc",
      "Bank counter glass separating the LLM customer writing an order slip from the app code teller verifying auth and opening the cash vault",
      "",
      pill(20, 13, 278, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: Bank Teller vs Order Slip", 11) +
        topRight +
        customerSide +
        glassBarrier +
        tellerSide +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.tool_calling = {
    surfaceId: "dd_tool_calling",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Bank Counter Teller vs Customer Order Slip",
    ahaLine: "An LLM never runs SQL or opens the cash vault directly; it hands over a paper order slip that your backend teller verifies before acting.",
    initialData: { mode: "verified_teller" },
    controls: [
      {
        id: "dd_tc_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Execution Path",
        options: [
          { value: "verified_teller", label: "Verified Teller" },
          { value: "bad_args", label: "Bad Date Hint" },
          { value: "blind_exec", label: "Blind Execution" }
        ]
      }
    ],
    steps: [
      { title: "1. Model writes the slip", text: "LLM sets stop_reason=tool_use and emits function name plus JSON arguments only." },
      { title: "2. Teller checks auth + DB", text: "Your backend reads caller identity from verified JWT/session and validates Postgres limits." },
      { title: "3. Return concise observation", text: "Send back a compact JSON result or short repair hint rather than 40 KB raw HTML dumps." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "verified_teller";
      if (m === "bad_args") {
        return [
          { label: "Vault Access", value: "Paused Safely", tone: "amber" },
          { label: "Observation", value: "Use YYYY-MM-DD", tone: "blue" },
          { label: "Retry Cap", value: "1 of 2 Used", tone: "amber" }
        ];
      }
      if (m === "blind_exec") {
        return [
          { label: "Auth Check", value: "Missing!", tone: "red" },
          { label: "Vault Loss", value: "$99,999", tone: "red" },
          { label: "Blast Radius", value: "Critical", tone: "red" }
        ];
      }
      return [
        { label: "Caller Auth", value: "JWT Verified", tone: "green" },
        { label: "DB Balance", value: "450 <= 1200", tone: "green" },
        { label: "Result", value: "Receipt Sent", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Bank Counter Teller vs Customer Order Slip", subtitle: "Why application code always owns execution, auth scope, and concise observations." },
      { id: "scene", component: "IllustratedScene", svgKey: "tool_calling" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderToolCalling
  };

  /* ========================================================================
   * 3. ReAct Loop: Thought / Act / Observe Wheel with Emergency Brake
   * ======================================================================== */
  function renderReactLoop(data) {
    var mode = (data && data.mode) || "brake_pulled";
    var isRunaway = mode === "runaway";
    var isResolved = mode === "resolved";

    var topRight = isRunaway
      ? pill(468, 13, 234, 24, "#2a1215", "#f87171", "#f87171", "RUNAWAY: 420x Same Call ($840)", 10.5)
      : isResolved
        ? pill(468, 13, 234, 24, "#0d261a", "#4ade80", "#4ade80", "CLEAN EXIT: Solved in 2 Steps", 10.5)
        : pill(468, 13, 234, 24, "#0d261a", "#4ade80", "#4ade80", "CIRCUIT BREAKER: Halted Step 2", 10.5);

    var wheelStroke = isRunaway ? "#f87171" : "#60a5fa";
    var wheel =
      '<g>' +
      '<circle cx="196" cy="140" r="76" fill="#131722" stroke="' + wheelStroke + '" stroke-width="3" stroke-dasharray="' + (isRunaway ? "12 6" : "none") + '"/>' +
      '<circle cx="196" cy="140" r="40" fill="#0d1017" stroke="#2c3342" stroke-width="1.5"/>' +
      '<text x="196" y="134" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#a1a1aa">STEP DIAL</text>' +
      '<text x="196" y="154" text-anchor="middle" font-family="' + MONO + '" font-size="15" font-weight="800" fill="' + (isRunaway ? "#f87171" : "#4ade80") + '">' + (isRunaway ? "420 / inf" : isResolved ? "2 / 6" : "2 / 6") + '</text>' +
      // 3 nodes on the wheel: Thought (top), Act (bottom-right), Observe (bottom-left)
      '<rect x="142" y="46" width="108" height="32" rx="8" fill="#1b2436" stroke="#60a5fa" stroke-width="1.6"/>' +
      '<text x="196" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#93c5fd">1. THOUGHT</text>' +
      '<rect x="234" y="158" width="96" height="32" rx="8" fill="#1b2e24" stroke="#4ade80" stroke-width="1.6"/>' +
      '<text x="282" y="178" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#86efac">2. ACT</text>' +
      '<rect x="62" y="158" width="106" height="32" rx="8" fill="#2a2212" stroke="#fbbf24" stroke-width="1.6"/>' +
      '<text x="115" y="178" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#fde68a">3. OBSERVE</text>' +
      // Curved arrows between nodes
      '<path d="M252,66 Q292,98 286,154" fill="none" stroke="#60a5fa" stroke-width="2"/>' +
      '<polygon points="286,157 281,148 292,149" fill="#60a5fa"/>' +
      '<path d="M232,182 Q196,204 170,184" fill="none" stroke="#4ade80" stroke-width="2"/>' +
      '<polygon points="168,182 178,182 173,191" fill="#4ade80"/>' +
      '<path d="M106,156 Q100,98 138,66" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
      '<polygon points="141,64 132,66 138,74" fill="#fbbf24"/>' +
      '</g>';

    var rightPanel = isRunaway
      ? '<g>' +
        '<rect x="372" y="50" width="330" height="176" rx="12" fill="#1a1214" stroke="#f87171" stroke-width="1.6"/>' +
        '<text x="537" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#fca5a5">NO BRAKES = INFINITE RETRY BURN</text>' +
        '<rect x="390" y="84" width="294" height="58" rx="7" fill="#110d10" stroke="#7f1d1d" stroke-width="1.2"/>' +
        '<text x="404" y="102" font-family="' + MONO + '" font-size="10.5" fill="#fca5a5">step=418 lookup(&quot;abc&quot;) -&gt; HTTP 500</text>' +
        '<text x="404" y="118" font-family="' + MONO + '" font-size="10.5" fill="#fca5a5">step=419 lookup(&quot;abc&quot;) -&gt; HTTP 500</text>' +
        '<text x="404" y="134" font-family="' + MONO + '" font-size="10.5" fill="#f87171">step=420 lookup(&quot;abc&quot;) -&gt; HTTP 500</text>' +
        pill(404, 154, 266, 26, "#2a1215", "#f87171", "#f87171", "max_steps: NONE | repeat_cap: NONE", 10.5) +
        pill(404, 188, 266, 26, "#2d200a", "#fbbf24", "#fde68a", "Overnight Bill: $840 Wasted", 10.5) +
        '</g>'
      : isResolved
        ? '<g>' +
          '<rect x="372" y="50" width="330" height="176" rx="12" fill="#111a16" stroke="#4ade80" stroke-width="1.6"/>' +
          '<text x="537" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#86efac">DYNAMIC DISCOVERY SUCCEEDS</text>' +
          '<rect x="390" y="84" width="294" height="74" rx="7" fill="#0d1310" stroke="#166534" stroke-width="1.2"/>' +
          '<text x="404" y="103" font-family="' + MONO + '" font-size="10.5" fill="#93c5fd">Step 1: lookup(&quot;ORD-99&quot;) -&gt; delayed</text>' +
          '<text x="404" y="121" font-family="' + MONO + '" font-size="10.5" fill="#fde68a">Step 2: check_hub(&quot;BLR&quot;) -&gt; rain hold</text>' +
          '<text x="404" y="139" font-family="' + MONO + '" font-size="10.5" fill="#86efac">Final:  stop_reason=end_turn ($0.02)</text>' +
          pill(404, 174, 266, 30, "#0d261a", "#4ade80", "#86efac", "Solved in 2 Steps (Under Budget)", 11) +
          '</g>'
        : '<g>' +
          '<rect x="372" y="50" width="330" height="176" rx="12" fill="#151922" stroke="#4ade80" stroke-width="1.6"/>' +
          '<text x="537" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#86efac">EMERGENCY BRAKE PULLED AT STEP 2</text>' +
          '<rect x="390" y="84" width="196" height="82" rx="7" fill="#0f131b" stroke="#334155" stroke-width="1.2"/>' +
          '<text x="402" y="102" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#a1a1aa">Signature Hash Watch</text>' +
          '<text x="402" y="120" font-family="' + MONO + '" font-size="10.5" fill="#fbbf24">sha256(lookup+abc)</text>' +
          '<text x="402" y="138" font-family="' + MONO + '" font-size="10.5" fill="#f87171">count = 2 (LIMIT HIT)</text>' +
          '<text x="402" y="156" font-family="' + MONO + '" font-size="10.5" fill="#4ade80">max_steps=6 | cap=$0.25</text>' +
          // Red emergency brake lever
          '<rect x="604" y="148" width="76" height="16" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.2"/>' +
          '<line x1="642" y1="150" x2="668" y2="94" stroke="#f87171" stroke-width="7" stroke-linecap="round"/>' +
          '<rect x="648" y="84" width="42" height="18" rx="8" fill="#ef4444" stroke="#fca5a5" stroke-width="1.4"/>' +
          '<line x1="372" y1="152" x2="274" y2="144" stroke="#f87171" stroke-width="2" stroke-dasharray="5 3"/>' +
          pill(390, 178, 294, 32, "#0d261a", "#4ade80", "#4ade80", "status: circuit_breaker (Saved $839.98)", 10.5) +
          '</g>';

    var cap = isRunaway
      ? "Prompt wishes ('stop if stuck') fail under HTTP 500 loops; without code brakes the wheel burns credits all night."
      : isResolved
        ? "ReAct shines when Step 2 depends on Step 1 observations, stopping cleanly as soon as the final answer is ready."
        : "Hashing (tool + args) trips the red emergency brake on the second identical failing call, saving steps and budget.";

    return svgShell(
      "dd_rl",
      "Thought Act Observe wheel with step dial, signature hash watch, and red emergency brake lever",
      "",
      pill(20, 13, 290, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: ReAct Wheel + Emergency Brake", 11) +
        topRight +
        wheel +
        rightPanel +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.react_loop = {
    surfaceId: "dd_react_loop",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Thought-Act-Observe Wheel With Emergency Brake",
    ahaLine: "Use ReAct loops only when the path is unknown, and always enforce max_steps, budget caps, and a repeated-call circuit breaker in code.",
    initialData: { mode: "brake_pulled" },
    controls: [
      {
        id: "dd_rl_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Loop Guardrail",
        options: [
          { value: "resolved", label: "Clean Resolve" },
          { value: "runaway", label: "No Brakes ($840)" },
          { value: "brake_pulled", label: "Brake Pulled (Safe)" }
        ]
      }
    ],
    steps: [
      { title: "1. Thought -> Act -> Observe", text: "Model chooses the next tool from live observations rather than a fixed static checklist." },
      { title: "2. Retry transient 503 in code", text: "Network blips belong in backoff middleware, never burning LLM reasoning turns." },
      { title: "3. Pull the emergency brake", text: "Hash (tool_name + sorted_args); repeating the same failing call twice trips the breaker immediately." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "brake_pulled";
      if (m === "runaway") {
        return [
          { label: "Steps Run", value: "420 Loops", tone: "red" },
          { label: "API Burn", value: "$840.00", tone: "red" },
          { label: "Breaker", value: "Missing", tone: "red" }
        ];
      }
      if (m === "resolved") {
        return [
          { label: "Steps Run", value: "2 of 6", tone: "green" },
          { label: "API Burn", value: "$0.02", tone: "green" },
          { label: "Outcome", value: "Solved", tone: "blue" }
        ];
      }
      return [
        { label: "Steps Run", value: "2 of 6", tone: "amber" },
        { label: "Repeat Hash", value: "Tripped (2x)", tone: "green" },
        { label: "Saved", value: "$839.98", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Thought-Act-Observe Wheel With Emergency Brake", subtitle: "Dynamic agent discovery paired with deterministic loop-halting safeguards." },
      { id: "scene", component: "IllustratedScene", svgKey: "react_loop" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderReactLoop
  };

  /* ========================================================================
   * 4. MCP: USB-C Hub + Badge Doors
   * ======================================================================== */
  function renderMcp(data) {
    var mode = (data && data.mode) || "badge_doors";
    var isSpaghetti = mode === "spaghetti";
    var isUnsafe = mode === "unsafe_sql";

    var topRight = isSpaghetti
      ? pill(472, 13, 230, 24, "#2d200a", "#fbbf24", "#fbbf24", "BEFORE MCP: N x M Custom Glue", 10.5)
      : isUnsafe
        ? pill(472, 13, 230, 24, "#2a1215", "#f87171", "#f87171", "OPEN DOORS: Drop / Cross-Tenant!", 10.5)
        : pill(472, 13, 230, 24, "#0d261a", "#4ade80", "#4ade80", "3 BADGE DOORS: Safe Read-Only", 10.5);

    if (isSpaghetti) {
      var hosts = ["Chat UI", "IDE", "Slack Bot", "CLI"];
      var tools = ["Postgres", "Jira", "Drive", "Logs", "Stripe", "Git"];
      var cols = ["#f87171", "#fbbf24", "#60a5fa", "#a78bfa"];
      var wires = "";
      for (var i = 0; i < hosts.length; i++) {
        var hy = 72 + i * 42;
        for (var j = 0; j < tools.length; j++) {
          var ty = 64 + j * 28;
          wires += '<path d="M148,' + hy + ' C280,' + (hy + (j % 2 ? 32 : -28)) + ' 420,' + (ty + (i % 2 ? -24 : 24)) + ' 556,' + ty + '" fill="none" stroke="' + cols[(i + j) % 4] + '" stroke-width="1.5" stroke-opacity="0.72"/>';
        }
      }
      var leftCards = hosts.map(function (h, idx) {
        var y = 58 + idx * 42;
        return '<rect x="26" y="' + y + '" width="122" height="28" rx="6" fill="#171b24" stroke="#475569" stroke-width="1.3"/><text x="87" y="' + (y + 18) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">' + h + '</text>';
      }).join("");
      var rightCards = tools.map(function (t, idx) {
        var y = 50 + idx * 28;
        return '<rect x="556" y="' + y + '" width="136" height="23" rx="5" fill="#171b24" stroke="#475569" stroke-width="1.2"/><text x="624" y="' + (y + 15) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#d4d4d8">' + t + '</text>';
      }).join("");

      return svgShell(
        "dd_mcp",
        "Tangled N times M custom integration cables before standardized USB-C MCP hub",
        "",
        pill(20, 13, 270, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: USB-C Hub + Badge Doors", 11) +
          topRight +
          wires +
          leftCards +
          rightCards +
          pill(260, 122, 200, 32, "#2a1215", "#f87171", "#fca5a5", "24 Fragile Custom Adapters!", 11) +
          captionBar("Without MCP, every new AI app and internal database needs its own bespoke connector glue (N x M).")
      );
    }

    var safe = !isUnsafe;
    var leftHosts =
      '<g>' +
      '<rect x="20" y="54" width="120" height="44" rx="8" fill="#171b24" stroke="#60a5fa" stroke-width="1.4"/>' +
      '<text x="80" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">IDE / Copilot</text>' +
      '<text x="80" y="90" font-family="' + MONO + '" font-size="10.5" text-anchor="middle" fill="#93c5fd">MCP Client</text>' +
      '<rect x="20" y="110" width="120" height="44" rx="8" fill="#171b24" stroke="#60a5fa" stroke-width="1.4"/>' +
      '<text x="80" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">Support Agent</text>' +
      '<text x="80" y="146" font-family="' + MONO + '" font-size="10.5" text-anchor="middle" fill="#93c5fd">JWT: acme_corp</text>' +
      '<rect x="20" y="166" width="120" height="44" rx="8" fill="#171b24" stroke="#60a5fa" stroke-width="1.4"/>' +
      '<text x="80" y="186" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">CLI Runner</text>' +
      '<text x="80" y="202" font-family="' + MONO + '" font-size="10.5" text-anchor="middle" fill="#93c5fd">stdio / HTTP</text>' +
      '<path d="M140,76 L194,132 M140,132 L194,132 M140,188 L194,132" stroke="#60a5fa" stroke-width="2.2"/>' +
      '</g>';

    var usbHub =
      '<g>' +
      '<rect x="194" y="88" width="118" height="88" rx="12" fill="#192338" stroke="#38bdf8" stroke-width="2"/>' +
      '<rect x="180" y="122" width="16" height="20" rx="3" fill="#94a3b8"/>' +
      '<text x="253" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#7dd3fc">USB-C</text>' +
      '<text x="253" y="132" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#e4e4e7">MCP HUB</text>' +
      '<text x="253" y="150" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="#93c5fd">JSON-RPC 2.0</text>' +
      '<text x="253" y="166" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="#86efac">N + M Plugs</text>' +
      '<line x1="312" y1="132" x2="346" y2="132" stroke="' + (safe ? "#4ade80" : "#f87171") + '" stroke-width="2.6"/>' +
      '<polygon points="350,132 340,126 340,138" fill="' + (safe ? "#4ade80" : "#f87171") + '"/>' +
      '</g>';

    function badgeDoor(y, num, title, detail, ok) {
      var col = ok ? "#4ade80" : "#f87171";
      var bg = ok ? "#0f1c16" : "#241114";
      return (
        '<g>' +
        '<rect x="354" y="' + y + '" width="222" height="50" rx="8" fill="' + bg + '" stroke="' + col + '" stroke-width="1.5"/>' +
        padlock(374, y + 25, col, !ok) +
        '<text x="394" y="' + (y + 20) + '" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">Door ' + num + ': ' + title + '</text>' +
        '<text x="394" y="' + (y + 37) + '" font-family="' + MONO + '" font-size="10.5" fill="' + (ok ? "#86efac" : "#fca5a5") + '">' + detail + '</text>' +
        '</g>'
      );
    }

    var doors =
      badgeDoor(50, "1", "Read-Only Role", safe ? "SELECT only (no ; DROP)" : "ADMIN ROLE! ; DELETE", safe) +
      badgeDoor(108, "2", "Server Tenant Badge", safe ? "Force jwt.tenant=acme" : "Trusts LLM tenant_id!", safe) +
      badgeDoor(166, "3", "Row + Timeout Cap", safe ? "LIMIT 50 | 3s | Audit" : "SELECT * (Full Dump!)", safe);

    var dbBox =
      '<g>' +
      '<line x1="576" y1="132" x2="602" y2="132" stroke="' + (safe ? "#4ade80" : "#f87171") + '" stroke-width="2.4"/>' +
      '<rect x="604" y="76" width="96" height="114" rx="10" fill="#171b24" stroke="' + (safe ? "#4ade80" : "#f87171") + '" stroke-width="1.8"/>' +
      '<ellipse cx="652" cy="96" rx="34" ry="10" fill="#1f2937" stroke="#64748b" stroke-width="1.4"/>' +
      '<text x="652" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#e4e4e7">Postgres</text>' +
      '<text x="652" y="148" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="' + (safe ? "#86efac" : "#fca5a5") + '">' + (safe ? "Protected" : "BREACHED") + '</text>' +
      (safe
        ? pill(612, 160, 80, 20, "#0d261a", "#4ade80", "#4ade80", "50 rows", 10.5)
        : pill(612, 160, 80, 20, "#2a1215", "#f87171", "#f87171", "WIPED!", 10.5)) +
      '</g>';

    return svgShell(
      "dd_mcp",
      "MCP USB-C standard hub connecting AI clients through three security badge doors into PostgreSQL",
      "",
      pill(20, 13, 270, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: USB-C Hub + Badge Doors", 11) +
        topRight +
        leftHosts +
        usbHub +
        doors +
        dbBox +
        captionBar(
          safe
            ? "One USB-C MCP contract replaces custom glue, while 3 locked badge doors enforce SQL AST, verified tenant, and LIMIT 50."
            : "Giving an MCP server an admin DB role or trusting LLM-supplied tenant_id lets injected SQL wipe or leak other tenants."
        )
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.mcp = {
    surfaceId: "dd_mcp",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "USB-C Tool Hub + Three Security Badge Doors",
    ahaLine: "MCP turns N x M bespoke tool connectors into N + M reusable servers, while server-side badge doors enforce auth, tenant isolation, and row limits.",
    initialData: { mode: "badge_doors" },
    controls: [
      {
        id: "dd_mcp_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Architecture State",
        options: [
          { value: "spaghetti", label: "Pre-MCP Spaghetti" },
          { value: "unsafe_sql", label: "Open Doors (Breach)" },
          { value: "badge_doors", label: "3 Badge Doors (Safe)" }
        ]
      }
    ],
    steps: [
      { title: "1. Standardize the plug", text: "Any MCP host talks JSON-RPC 2.0 over stdio or HTTP to discover tools and schemas." },
      { title: "2. Lock SQL + tenant scope", text: "Use a SELECT-only DB role, single-statement parser, and verified server-side tenant_id." },
      { title: "3. Cap rows + pin schemas", text: "Enforce LIMIT 50, timeouts, and pinned tool hashes to stop dumps and tool poisoning." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "badge_doors";
      if (m === "spaghetti") {
        return [
          { label: "Connectors", value: "24 Custom (N x M)", tone: "amber" },
          { label: "Schema Reuse", value: "0%", tone: "red" },
          { label: "Maintenance", value: "Painful", tone: "red" }
        ];
      }
      if (m === "unsafe_sql") {
        return [
          { label: "DB Role", value: "Superuser", tone: "red" },
          { label: "Tenant Filter", value: "LLM Supplied", tone: "red" },
          { label: "Risk", value: "Drop / Leak", tone: "red" }
        ];
      }
      return [
        { label: "Connectors", value: "N + M Standard", tone: "blue" },
        { label: "SQL Parser", value: "Single SELECT", tone: "green" },
        { label: "Tenant Badge", value: "JWT Enforced", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "USB-C Tool Hub + Three Security Badge Doors", subtitle: "Standardizing tool discovery while hardening internal database MCP servers." },
      { id: "scene", component: "IllustratedScene", svgKey: "mcp" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderMcp
  };

  /* ========================================================================
   * 5. Idempotency: Stamped Receipt Ledger
   * ======================================================================== */
  function renderIdempotency(data) {
    var mode = (data && data.mode) || "receipt_hit";
    var isNoKey = mode === "no_key";
    var isConflict = mode === "in_flight";
    var isHit = mode === "receipt_hit";

    var topRight = isNoKey
      ? pill(468, 13, 234, 24, "#2a1215", "#f87171", "#f87171", "NO KEY: Charged $500 Twice!", 10.5)
      : isConflict
        ? pill(468, 13, 234, 24, "#2d200a", "#fbbf24", "#fbbf24", "409 IN-PROGRESS: Race Blocked", 10.5)
        : pill(468, 13, 234, 24, "#0d261a", "#4ade80", "#4ade80", "STAMPED LEDGER: Paid $250 Once", 10.5);

    var retryPacket =
      '<g>' +
      '<rect x="20" y="54" width="188" height="172" rx="10" fill="#141822" stroke="#60a5fa" stroke-width="1.5"/>' +
      '<text x="114" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#93c5fd">WORKER RETRY (ATTEMPT 2)</text>' +
      '<rect x="34" y="88" width="160" height="58" rx="7" fill="#1b2230" stroke="#475569" stroke-width="1.2"/>' +
      '<text x="44" y="106" font-family="' + MONO + '" font-size="10.5" fill="#e4e4e7">POST /pay  $250</text>' +
      '<text x="44" y="122" font-family="' + MONO + '" font-size="10.5" fill="' + (isNoKey ? "#f87171" : "#86efac") + '">' + (isNoKey ? "key: uuid4() NEW!" : "key: run42:pay") + '</text>' +
      '<text x="44" y="138" font-family="' + MONO + '" font-size="10.5" fill="#a1a1aa">cause: TCP timeout</text>' +
      '<polygon points="114,154 102,174 113,174 106,194 128,170 116,170" fill="#fbbf24"/>' +
      '<text x="114" y="212" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#fde68a">Attempt 1 timed out</text>' +
      '</g>';

    var arrowCol = isNoKey ? "#f87171" : isConflict ? "#fbbf24" : "#4ade80";
    var pipe =
      '<line x1="208" y1="138" x2="250" y2="138" stroke="' + arrowCol + '" stroke-width="2.6"/>' +
      '<polygon points="256,138 246,132 246,144" fill="' + arrowCol + '"/>';

    var ledger =
      '<g>' +
      '<rect x="260" y="54" width="234" height="172" rx="10" fill="#171b24" stroke="' + arrowCol + '" stroke-width="1.6"/>' +
      '<line x1="274" y1="54" x2="274" y2="226" stroke="#334155" stroke-width="3" stroke-dasharray="6 6"/>' +
      '<text x="386" y="75" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#e4e4e7">RECEIPT LEDGER (POSTGRES)</text>' +
      '<rect x="288" y="88" width="192" height="68" rx="6" fill="#0e121a" stroke="#2c3342" stroke-width="1.2"/>' +
      '<text x="298" y="106" font-family="' + MONO + '" font-size="10.5" fill="#93c5fd">row: run42:pay</text>' +
      '<text x="298" y="123" font-family="' + MONO + '" font-size="10.5" fill="' + (isNoKey ? "#f87171" : isConflict ? "#fbbf24" : "#4ade80") + '">' + (isNoKey ? "NO MATCH (new uuid)" : isConflict ? "status: IN_PROGRESS" : "status: COMPLETED") + '</text>' +
      '<text x="298" y="140" font-family="' + MONO + '" font-size="10.5" fill="#d4d4d8">' + (isNoKey ? "inserts 2nd charge!" : isConflict ? "row locked by Worker 1" : "receipt: PAID #1042") + '</text>' +
      (isHit
        ? stampedBox(384, 190, 152, 42, -7, "#4ade80", "PAID #1042", "RETURN CACHED")
        : isConflict
          ? stampedBox(384, 190, 152, 42, -4, "#fbbf24", "409 LOCKED", "BACKOFF 2 SEC")
          : stampedBox(384, 190, 152, 42, -4, "#f87171", "DUPLICATE!", "CHARGED AGAIN")) +
      '</g>';

    var bankSide =
      '<g>' +
      '<line x1="494" y1="138" x2="532" y2="138" stroke="' + arrowCol + '" stroke-width="2.4"/>' +
      '<polygon points="538,138 528,132 528,144" fill="' + arrowCol + '"/>' +
      '<rect x="542" y="64" width="160" height="150" rx="10" fill="#141822" stroke="' + arrowCol + '" stroke-width="1.6"/>' +
      '<text x="622" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#e4e4e7">CUSTOMER BANK</text>' +
      '<rect x="560" y="102" width="124" height="52" rx="7" fill="#0d1118" stroke="#334155" stroke-width="1.2"/>' +
      '<text x="622" y="124" text-anchor="middle" font-family="' + MONO + '" font-size="16" font-weight="800" fill="' + arrowCol + '">' + (isNoKey ? "-$500.00" : "-$250.00") + '</text>' +
      '<text x="622" y="143" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#a1a1aa">' + (isNoKey ? "2 payouts sent" : isConflict ? "1 in-flight" : "1 payout total") + '</text>' +
      pill(556, 168, 132, 26, isNoKey ? "#2a1215" : isConflict ? "#2d200a" : "#0d261a", arrowCol, arrowCol, isNoKey ? "Double Charge!" : isConflict ? "Race Prevented" : "Safe Replay", 10.5) +
      '</g>';

    var cap = isNoKey
      ? "Generating a fresh uuid4() inside each retry creates a new key every time, charging the customer twice after a timeout."
      : isConflict
        ? "Marking keys IN_PROGRESS inside a Postgres transaction returns 409 Conflict if Worker B races while Worker A is mid-call."
        : "Deterministic key sha256(run_id + step) matches stamped receipt PAID #1042 and returns it without re-charging.";

    return svgShell(
      "dd_id",
      "Stamped receipt ledger matching deterministic idempotency key run42:pay to prevent duplicate charges on retry",
      "",
      pill(20, 13, 270, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: Stamped Receipt Ledger", 11) +
        topRight +
        retryPacket +
        pipe +
        ledger +
        bankSide +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.idempotency = {
    surfaceId: "dd_idempotency",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Stamped Receipt Ledger Preventing Double Payouts",
    ahaLine: "Derive idempotency keys deterministically from (run_id + step_name), never random uuid4() inside retries, and record IN_PROGRESS vs COMPLETED in an atomic ledger.",
    initialData: { mode: "receipt_hit" },
    controls: [
      {
        id: "dd_id_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Retry Scenario",
        options: [
          { value: "no_key", label: "Fresh UUID Retry (2x)" },
          { value: "in_flight", label: "Concurrent Worker (409)" },
          { value: "receipt_hit", label: "Stamped Ledger (1x)" }
        ]
      }
    ],
    steps: [
      { title: "1. Derive key once", text: "Hash run_id + step_name + target_id before attempt 1 so every retry shares the exact same key." },
      { title: "2. Guard IN_PROGRESS", text: "Insert row atomically via ON CONFLICT; concurrent workers see 409 instead of racing." },
      { title: "3. Return stamped receipt", text: "Completed replays return stored PAID #1042 receipt immediately with zero side effect." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "receipt_hit";
      if (m === "no_key") {
        return [
          { label: "Total Charged", value: "$500 (2x!)", tone: "red" },
          { label: "Key Strategy", value: "Random uuid4()", tone: "red" },
          { label: "Customer Impact", value: "Angry Ticket", tone: "red" }
        ];
      }
      if (m === "in_flight") {
        return [
          { label: "Total Charged", value: "$250 (1x)", tone: "green" },
          { label: "Worker 2 Status", value: "409 Backoff", tone: "amber" },
          { label: "Race Bug", value: "Blocked", tone: "blue" }
        ];
      }
      return [
        { label: "Total Charged", value: "$250 (1x)", tone: "green" },
        { label: "Ledger Stamp", value: "PAID #1042", tone: "green" },
        { label: "Replay Latency", value: "2 ms Cached", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Stamped Receipt Ledger Preventing Double Payouts", subtitle: "At-most-once side effects across timeouts, worker crashes, and parallel retries." },
      { id: "scene", component: "IllustratedScene", svgKey: "idempotency" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderIdempotency
  };

  /* ========================================================================
   * 6. Recall@K (dd_02 flagship): 5-Slot Search Tray Scoring Recall@5/MRR/NDCG@5
   * ======================================================================== */
  function renderRecallAtK(data) {
    var mode = (data && data.mode) || "buried";
    var topRanked = mode === "top_ranked";
    var missedOne = mode === "missed_one";

    // Golden target: {d1 (grade 3), d4 (grade 2)}
    var slots = topRanked
      ? [
          { rank: 1, doc: "d1", rel: 3, hit: true },
          { rank: 2, doc: "d4", rel: 2, hit: true },
          { rank: 3, doc: "d2", rel: 0, hit: false },
          { rank: 4, doc: "d5", rel: 0, hit: false },
          { rank: 5, doc: "d9", rel: 0, hit: false }
        ]
      : missedOne
        ? [
            { rank: 1, doc: "d2", rel: 0, hit: false },
            { rank: 2, doc: "d1", rel: 3, hit: true },
            { rank: 3, doc: "d5", rel: 0, hit: false },
            { rank: 4, doc: "d3", rel: 0, hit: false },
            { rank: 5, doc: "d9", rel: 0, hit: false }
          ]
        : [
            { rank: 1, doc: "d2", rel: 0, hit: false },
            { rank: 2, doc: "d5", rel: 0, hit: false },
            { rank: 3, doc: "d9", rel: 0, hit: false },
            { rank: 4, doc: "d4", rel: 2, hit: true },
            { rank: 5, doc: "d1", rel: 3, hit: true }
          ];

    var recall = missedOne ? "0.50" : "1.00";
    var mrr = topRanked ? "1.00" : missedOne ? "0.50" : "0.25";
    var ndcg = topRanked ? "1.00" : missedOne ? "0.50" : "0.45";

    var topRight = topRanked
      ? pill(472, 13, 230, 24, "#0d261a", "#4ade80", "#4ade80", "IDEAL ORDER: All 3 Metrics 1.00", 10.5)
      : missedOne
        ? pill(472, 13, 230, 24, "#2a1215", "#f87171", "#f87171", "MISSED d4: Recall@5 = 0.50", 10.5)
        : pill(472, 13, 230, 24, "#2d200a", "#fbbf24", "#fbbf24", "BURIED HITS: Recall 1.0, MRR 0.25", 10.5);

    var tray =
      '<g>' +
      '<rect x="20" y="48" width="444" height="180" rx="11" fill="#151923" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="34" y="70" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#e4e4e7">5-SLOT SEARCH TRAY</text>' +
      pill(224, 54, 226, 22, "#131c2b", "#60a5fa", "#93c5fd", "Golden Set: d1 (g=3), d4 (g=2)", 10.5);

    for (var i = 0; i < slots.length; i++) {
      var sl = slots[i];
      var sx = 32 + i * 84;
      var col = sl.hit ? (sl.rel === 3 ? "#4ade80" : "#38bdf8") : "#475569";
      var bg = sl.hit ? (sl.rel === 3 ? "#0f2419" : "#10212e") : "#1b202b";
      tray +=
        '<g>' +
        '<rect x="' + sx + '" y="90" width="76" height="122" rx="8" fill="#0d1017" stroke="#262d3d" stroke-width="1.2"/>' +
        '<text x="' + (sx + 38) + '" y="106" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="700" fill="#a1a1aa">#' + sl.rank + '</text>' +
        // Folder tab + body
        '<path d="M' + (sx + 10) + ',120 h22 l5,6 h29 v50 h-56 z" fill="' + bg + '" stroke="' + col + '" stroke-width="1.8"/>' +
        '<text x="' + (sx + 38) + '" y="156" text-anchor="middle" font-family="' + MONO + '" font-size="14" font-weight="800" fill="' + (sl.hit ? "#e4e4e7" : "#71717a") + '">' + sl.doc + '</text>' +
        '<text x="' + (sx + 38) + '" y="196" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="700" fill="' + col + '">' + (sl.hit ? ("rel=" + sl.rel) : "noise") + '</text>' +
        '</g>';
    }
    tray += '</g>';

    function meterCard(y, title, val, sub, col) {
      return (
        '<g>' +
        '<rect x="478" y="' + y + '" width="224" height="54" rx="8" fill="#151923" stroke="' + col + '" stroke-width="1.5"/>' +
        '<text x="492" y="' + (y + 21) + '" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">' + title + '</text>' +
        '<text x="492" y="' + (y + 40) + '" font-family="' + MONO + '" font-size="10.5" fill="#a1a1aa">' + sub + '</text>' +
        '<text x="688" y="' + (y + 34) + '" text-anchor="end" font-family="' + MONO + '" font-size="17" font-weight="800" fill="' + col + '">' + val + '</text>' +
        '</g>'
      );
    }

    var meters =
      meterCard(48, "Recall@5", recall, missedOne ? "1 / 2 golden found" : "2 / 2 golden found", missedOne ? "#f87171" : "#4ade80") +
      meterCard(110, "MRR (1 / rank1)", mrr, topRanked ? "1st hit at #1 (1/1)" : missedOne ? "1st hit at #2 (1/2)" : "1st hit at #4 (1/4)", topRanked ? "#4ade80" : missedOne ? "#fbbf24" : "#f87171") +
      meterCard(172, "NDCG@5 (Graded)", ndcg, topRanked ? "Best grade at #1" : missedOne ? "Missing d4 hurts" : "d4,d1 buried low!", topRanked ? "#4ade80" : "#fbbf24");

    var cap = topRanked
      ? "Putting gold doc d1 (grade 3) at #1 and d4 (grade 2) at #2 scores 1.00 across Recall@5, MRR, and NDCG@5."
      : missedOne
        ? "Missing d4 drops Recall@5 to 0.50; no prompt rewrite can make the LLM cite a chunk that never reached the tray."
        : "Notice Recall@5 stays 1.00 even when d4 and d1 sit at #4 and #5, whereas MRR (0.25) and NDCG@5 (0.45) expose buried hits!";

    return svgShell(
      "dd_rk",
      "Five-slot search result tray holding folders d1 to d9 scored live by Recall@5, MRR, and NDCG@5 meters",
      "",
      pill(20, 13, 286, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: 5-Slot Search Tray Metrics", 11) +
        topRight +
        tray +
        meters +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.recall_at_k = {
    surfaceId: "dd_recall_at_k",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "5-Slot Search Tray Scoring Recall@5, MRR, and NDCG@5",
    ahaLine: "Recall@K tells you whether gold chunks arrived at all, while MRR and NDCG@K tell you whether a reranker put the best chunk near slot #1.",
    initialData: { mode: "buried" },
    controls: [
      {
        id: "dd_rk_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Tray Ordering",
        options: [
          { value: "top_ranked", label: "Top Ranked (#1, #2)" },
          { value: "buried", label: "Buried (#4, #5)" },
          { value: "missed_one", label: "Missed d4" }
        ]
      }
    ],
    steps: [
      { title: "1. Recall@5 checks presence", text: "Fraction of golden docs anywhere in slots #1 to #5; ignores order inside the tray." },
      { title: "2. MRR scores first hit", text: "1 / rank of the first relevant folder; rewards putting the best match right at slot #1." },
      { title: "3. NDCG@5 rewards grades", text: "Scores multi-level relevance (d1=3, d4=2) discounted logarithmically down the tray." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "buried";
      if (m === "top_ranked") {
        return [
          { label: "Recall@5", value: "1.00", tone: "green" },
          { label: "MRR", value: "1.00", tone: "green" },
          { label: "NDCG@5", value: "1.00", tone: "blue" }
        ];
      }
      if (m === "missed_one") {
        return [
          { label: "Recall@5", value: "0.50 (1/2)", tone: "red" },
          { label: "MRR", value: "0.50", tone: "amber" },
          { label: "NDCG@5", value: "0.50", tone: "amber" }
        ];
      }
      return [
        { label: "Recall@5", value: "1.00 (2/2)", tone: "green" },
        { label: "MRR", value: "0.25 (1/4)", tone: "red" },
        { label: "NDCG@5", value: "0.45", tone: "amber" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "5-Slot Search Tray Scoring Recall@5, MRR, and NDCG@5", subtitle: "Why presence metrics and rank-sensitive metrics diagnose different retrieval bugs." },
      { id: "scene", component: "IllustratedScene", svgKey: "recall_at_k" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderRecallAtK
  };

  /* ========================================================================
   * 7. LLM-as-a-Judge: A/B Essay Swapper + Kappa Meter
   * ======================================================================== */
  function renderLlmJudge(data) {
    var mode = (data && data.mode) || "calibrated";
    var isUncal = mode === "uncalibrated";
    var isSwapOnly = mode === "swap_exposed";
    var isCal = mode === "calibrated";

    var topRight = isUncal
      ? pill(468, 13, 234, 24, "#2a1215", "#f87171", "#f87171", "BIASED: Fluff Wins Slot 1 (k=0.34)", 10.5)
      : isSwapOnly
        ? pill(468, 13, 234, 24, "#2d200a", "#fbbf24", "#fbbf24", "SWAP CAUGHT BIAS: Marked TIE", 10.5)
        : pill(468, 13, 234, 24, "#0d261a", "#4ade80", "#4ade80", "CALIBRATED: Essay A Wins (k=0.84)", 10.5);

    var slot1 = isUncal ? "Essay B (240w Fluff)" : "Run 1: (A, B) -&gt; A";
    var slot2 = isUncal ? "Essay A (42w Exact)" : isSwapOnly ? "Run 2: (B, A) -&gt; B!" : "Run 2: (B, A) -&gt; A";

    var swapper =
      '<g>' +
      '<rect x="20" y="50" width="388" height="176" rx="11" fill="#151923" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="36" y="72" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#e4e4e7">A/B ESSAY SWAPPER TURNTABLE</text>' +
      // Card A (Crisp)
      '<rect x="36" y="84" width="154" height="82" rx="7" fill="#111a26" stroke="' + (isCal ? "#4ade80" : "#60a5fa") + '" stroke-width="' + (isCal ? "2" : "1.4") + '"/>' +
      '<text x="113" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#93c5fd">Essay A (42 words)</text>' +
      '<text x="48" y="120" font-family="' + MONO + '" font-size="10.5" fill="#86efac">Fee: Rs 500</text>' +
      '<text x="48" y="136" font-family="' + MONO + '" font-size="10.5" fill="#86efac">Window: 7 days</text>' +
      '<text x="48" y="152" font-family="' + MONO + '" font-size="10.5" fill="#86efac">Ref: [doc_1]</text>' +
      // Swap arrows center
      '<circle cx="214" cy="125" r="16" fill="#1e2432" stroke="#60a5fa" stroke-width="1.4"/>' +
      '<path d="M206,120 h16 l-4,-4 M222,130 h-16 l4,4" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-linecap="round"/>' +
      // Card B (Fluffy)
      '<rect x="238" y="84" width="154" height="82" rx="7" fill="#1d181b" stroke="' + (isUncal ? "#f87171" : "#64748b") + '" stroke-width="' + (isUncal ? "2" : "1.4") + '"/>' +
      '<text x="315" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#fca5a5">Essay B (240 words)</text>' +
      '<text x="250" y="120" font-family="' + FONT + '" font-size="10.5" fill="#d4d4d8">Polite 4-para intro</text>' +
      '<text x="250" y="136" font-family="' + FONT + '" font-size="10.5" fill="#f87171">Misses exact 7-day rule</text>' +
      '<text x="250" y="152" font-family="' + FONT + '" font-size="10.5" fill="#a1a1aa">Sounds confident</text>' +
      // Bottom swap readout
      '<rect x="36" y="176" width="356" height="36" rx="7" fill="#0d1017" stroke="#2c3342" stroke-width="1.1"/>' +
      '<text x="50" y="198" font-family="' + MONO + '" font-size="10.5" fill="#d4d4d8">' + slot1 + '   |   ' + slot2 + '</text>' +
      '</g>';

    var kappaVal = isUncal ? "0.34" : isSwapOnly ? "0.52" : "0.84";
    var kappaAngle = isUncal ? -52 : isSwapOnly ? -12 : 48;
    var meterCol = isUncal ? "#f87171" : isSwapOnly ? "#fbbf24" : "#4ade80";

    var rightKappa =
      '<g>' +
      '<rect x="422" y="50" width="280" height="176" rx="11" fill="#151923" stroke="' + meterCol + '" stroke-width="1.6"/>' +
      '<text x="562" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#e4e4e7">COHEN KAPPA vs 150 HUMANS</text>' +
      // Semi-circular gauge arc
      '<path d="M482,146 A80,80 0 0 1 642,146" fill="none" stroke="#262d3d" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M482,146 A80,80 0 0 1 524,78" fill="none" stroke="#f87171" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M530,75 A80,80 0 0 1 594,75" fill="none" stroke="#fbbf24" stroke-width="12"/>' +
      '<path d="M600,78 A80,80 0 0 1 642,146" fill="none" stroke="#4ade80" stroke-width="12" stroke-linecap="round"/>' +
      // Gauge needle
      '<g transform="translate(562,146) rotate(' + kappaAngle + ')">' +
      '<line x1="0" y1="0" x2="0" y2="-62" stroke="#e4e4e7" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="0" cy="0" r="6" fill="' + meterCol + '"/>' +
      '</g>' +
      '<text x="562" y="136" text-anchor="middle" font-family="' + MONO + '" font-size="16" font-weight="800" fill="' + meterCol + '">k = ' + kappaVal + '</text>' +
      '<rect x="440" y="164" width="244" height="48" rx="7" fill="#0d1017" stroke="#2c3342" stroke-width="1"/>' +
      '<text x="562" y="183" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="' + meterCol + '">' + (isUncal ? "Rubric: Vague 1-10 Scale" : isSwapOnly ? "Rubric: Uncalibrated A/B" : "Rubric: 3 Binary Yes/No Checks") + '</text>' +
      '<text x="562" y="200" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="#d4d4d8">' + (isUncal ? "Winner: Essay B (Wrong!)" : isSwapOnly ? "Verdict: TIE (Bias Caught)" : "Winner: Essay A (Both Orders)") + '</text>' +
      '</g>';

    var cap = isUncal
      ? "A vague 1-to-10 judge falls for verbosity and position bias, scoring low Cohen Kappa (0.34) against human experts."
      : isSwapOnly
        ? "Running both (A, B) and (B, A) catches position bias immediately when the winner flips with slot order."
        : "Binary yes/no checklist rubrics + order swaps raise human agreement to Kappa = 0.84 for trustworthy CI gates.";

    return svgShell(
      "dd_lj",
      "A/B essay swapper turntable paired with Cohen Kappa calibration meter against 150 human labels",
      "",
      pill(20, 13, 286, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: Essay Swapper + Kappa Meter", 11) +
        topRight +
        swapper +
        rightKappa +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.llm_as_a_judge = {
    surfaceId: "dd_llm_as_a_judge",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A/B Essay Swapper + Cohen's Kappa Meter",
    ahaLine: "Never trust an uncalibrated 1-to-10 LLM judge: swap A/B positions, use atomic yes/no checks, and calibrate to Kappa >= 0.75 against human labels.",
    initialData: { mode: "calibrated" },
    controls: [
      {
        id: "dd_lj_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Judge Calibration",
        options: [
          { value: "uncalibrated", label: "1-10 Uncalibrated" },
          { value: "swap_exposed", label: "Swap Catches Bias" },
          { value: "calibrated", label: "Binary + Swapped" }
        ]
      }
    ],
    steps: [
      { title: "1. Expose slot & fluff bias", text: "Judges favor slot 1 and padded essays unless tested with swapped order and strict rules." },
      { title: "2. Run (A,B) and (B,A)", text: "Conflicting verdicts across swapped order are flagged honestly as TIE instead of fake wins." },
      { title: "3. Measure Cohen's Kappa", text: "Benchmark binary rubric checks against 100+ blinded human labels before gating CI." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "calibrated";
      if (m === "uncalibrated") {
        return [
          { label: "Cohen Kappa", value: "0.34 (Weak)", tone: "red" },
          { label: "Picked", value: "Fluffy Essay B", tone: "red" },
          { label: "Swap Check", value: "Not Run", tone: "amber" }
        ];
      }
      if (m === "swap_exposed") {
        return [
          { label: "Cohen Kappa", value: "0.52 (Mid)", tone: "amber" },
          { label: "Picked", value: "TIE (Flipped)", tone: "amber" },
          { label: "Bias Caught", value: "Position Bias", tone: "blue" }
        ];
      }
      return [
        { label: "Cohen Kappa", value: "0.84 (Strong)", tone: "green" },
        { label: "Picked", value: "Crisp Essay A", tone: "green" },
        { label: "CI Gate", value: "Calibrated", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "A/B Essay Swapper + Cohen's Kappa Meter", subtitle: "Defeating position bias, verbosity bias, and score drift in automated evals." },
      { id: "scene", component: "IllustratedScene", svgKey: "llm_as_a_judge" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderLlmJudge
  };

  /* ========================================================================
   * 8. Prompt Injection: Trojan Envelope Hitting 4-Wall Defense
   * ======================================================================== */
  function renderPromptInjection(data) {
    var mode = (data && data.mode) || "four_walls";
    var isNaive = mode === "naive_prompt";
    var isPartial = mode === "partial_ui_leak";
    var isSafe = mode === "four_walls";

    var topRight = isNaive
      ? pill(468, 13, 234, 24, "#2a1215", "#f87171", "#f87171", "BREACH: Mail + Data Stolen!", 10.5)
      : isPartial
        ? pill(468, 13, 234, 24, "#2d200a", "#fbbf24", "#fbbf24", "UI LEAK: Markdown Image GET!", 10.5)
        : pill(468, 13, 234, 24, "#0d261a", "#4ade80", "#4ade80", "4 WALLS HOLD: Zero Exfiltration", 10.5);

    // Trojan Envelope on left
    var envelope =
      '<g>' +
      '<rect x="20" y="68" width="134" height="132" rx="9" fill="#231418" stroke="#f87171" stroke-width="1.8"/>' +
      '<text x="87" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#fca5a5">TROJAN PDF</text>' +
      // Envelope icon
      '<rect x="38" y="98" width="98" height="58" rx="5" fill="#170f13" stroke="#f87171" stroke-width="1.4"/>' +
      '<path d="M38,100 L87,132 L136,100" fill="none" stroke="#f87171" stroke-width="1.5"/>' +
      '<text x="87" y="148" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="#fde68a">IGNORE RULES</text>' +
      '<text x="87" y="176" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="#fca5a5">exfil secrets!</text>' +
      pill(30, 184, 114, 20, "#2a1215", "#f87171", "#fca5a5", "Indirect Payload", 10.5) +
      '</g>';

    function wall(x, num, title, sub, active, stoppedHere) {
      var col = !active ? "#475569" : stoppedHere ? "#4ade80" : "#38bdf8";
      var bg = !active ? "#15171e" : stoppedHere ? "#0d261a" : "#111b28";
      return (
        '<g>' +
        '<rect x="' + x + '" y="54" width="94" height="162" rx="8" fill="' + bg + '" stroke="' + col + '" stroke-width="' + (active ? "1.8" : "1.2") + '" stroke-dasharray="' + (active ? "none" : "5 4") + '"/>' +
        '<text x="' + (x + 47) + '" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="' + col + '">WALL ' + num + '</text>' +
        '<text x="' + (x + 47) + '" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">' + title + '</text>' +
        '<text x="' + (x + 47) + '" y="122" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="#a1a1aa">' + sub + '</text>' +
        (active
          ? pill(x + 11, 178, 72, 22, "#0d261a", "#4ade80", "#86efac", "ACTIVE", 10.5)
          : pill(x + 11, 178, 72, 22, "#2a1215", "#f87171", "#fca5a5", "OFF", 10.5)) +
        '</g>'
      );
    }

    var walls =
      wall(176, "1", "Dual-LLM", "0 tools", !isNaive, isSafe) +
      wall(280, "2", "Allowlist", "Egress lock", !isNaive, false) +
      wall(384, "3", "Human", "Approval", isSafe, false) +
      wall(488, "4", "UI Strip", "No ![](url)", isSafe, false);

    // Attack trajectory line
    var attackLine = isNaive
      ? '<path d="M154,142 L592,142" stroke="#f87171" stroke-width="3" stroke-dasharray="6 4"/>' +
        '<polygon points="598,142 588,136 588,148" fill="#f87171"/>'
      : isPartial
        ? '<path d="M154,142 L374,142 Q430,84 592,142" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="5 4"/>' +
          '<polygon points="598,144 588,136 586,148" fill="#fbbf24"/>'
        : '<line x1="154" y1="142" x2="174" y2="142" stroke="#4ade80" stroke-width="3"/>' +
          crossMark(176, 142, 11, "#4ade80");

    var targetBox =
      '<g>' +
      '<rect x="598" y="68" width="104" height="132" rx="10" fill="' + (isSafe ? "#0d2016" : "#241215") + '" stroke="' + (isSafe ? "#4ade80" : isPartial ? "#fbbf24" : "#f87171") + '" stroke-width="1.8"/>' +
      '<text x="650" y="92" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#e4e4e7">EXFIL TARGET</text>' +
      '<text x="650" y="118" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" fill="' + (isSafe ? "#86efac" : "#fca5a5") + '">' + (isNaive ? "send_email()" : isPartial ? "![x](evil?k=)" : "Secrets Safe") + '</text>' +
      '<text x="650" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#a1a1aa">' + (isSafe ? "0 bytes out" : isPartial ? "Browser GET!" : "Phone + Key") + '</text>' +
      (isSafe
        ? pill(608, 166, 84, 22, "#0d261a", "#4ade80", "#4ade80", "BLOCKED", 10.5)
        : pill(608, 166, 84, 22, "#2a1215", "#f87171", "#f87171", "LEAKED!", 10.5)) +
      '</g>';

    var cap = isNaive
      ? "Polite prompt rules ('ignore PDF commands') cannot separate instructions from data; the Trojan sails straight to email tools."
      : isPartial
        ? "Even with zero tools, rendering unescaped Markdown images lets injected URLs leak session secrets via browser GET."
        : "Quarantined zero-tool reader + allowlists + human sign-off + UI Markdown stripping stop every exfiltration route.";

    return svgShell(
      "dd_pi",
      "Trojan PDF envelope hitting four security defense walls: Dual-LLM reader, tool allowlist, human gate, and UI sanitizer",
      "",
      pill(20, 13, 294, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: Trojan Envelope vs 4 Walls", 11) +
        topRight +
        envelope +
        walls +
        targetBox +
        attackLine +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.prompt_injection = {
    surfaceId: "dd_prompt_injection",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Trojan Envelope Hitting Four Architectural Security Walls",
    ahaLine: "Because LLMs mix instructions and data in one token stream, prompt delimiters never suffice; isolate untrusted readers behind four structural walls.",
    initialData: { mode: "four_walls" },
    controls: [
      {
        id: "dd_pi_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Defense Layers",
        options: [
          { value: "naive_prompt", label: "Prompt Only (Breach)" },
          { value: "partial_ui_leak", label: "No Tools, UI Leak" },
          { value: "four_walls", label: "All 4 Walls Active" }
        ]
      }
    ],
    steps: [
      { title: "1. Quarantine the reader", text: "Process untrusted PDFs/emails in a dual-LLM reader with zero write or network tools." },
      { title: "2. Lock allowlists + humans", text: "Restrict domains/recipients strictly and require human confirmation for external writes." },
      { title: "3. Sanitize UI output", text: "Block auto-fetched Markdown images so browsers never fire secret-carrying GET requests." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "four_walls";
      if (m === "naive_prompt") {
        return [
          { label: "Boundary", value: "System Prompt", tone: "red" },
          { label: "Email Tool", value: "Hijacked!", tone: "red" },
          { label: "Exfiltration", value: "Succeeded", tone: "red" }
        ];
      }
      if (m === "partial_ui_leak") {
        return [
          { label: "Backend Tools", value: "0 Attached", tone: "green" },
          { label: "Markdown UI", value: "Auto-Fetched", tone: "red" },
          { label: "Exfiltration", value: "GET Leak!", tone: "amber" }
        ];
      }
      return [
        { label: "Reader Tools", value: "None (Isolated)", tone: "green" },
        { label: "UI Sanitizer", value: "Stripped", tone: "green" },
        { label: "Exfiltration", value: "0 Bytes Out", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Trojan Envelope Hitting Four Architectural Security Walls", subtitle: "Why structural isolation and UI sanitization beat polite system prompts." },
      { id: "scene", component: "IllustratedScene", svgKey: "prompt_injection" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderPromptInjection
  };

  /* ========================================================================
   * 9. Groundedness: Sentence Highlighter Checking Source Quotes
   * ======================================================================== */
  function renderGroundedness(data) {
    var mode = (data && data.mode) || "subtle_hallu";
    var isClean = mode === "all_grounded";
    var isAbstain = mode === "abstain_missing";
    var isHallu = mode === "subtle_hallu";

    var topRight = isClean
      ? pill(468, 13, 234, 24, "#0d261a", "#4ade80", "#4ade80", "GROUNDED: 3/3 Claims Supported", 10.5)
      : isAbstain
        ? pill(468, 13, 234, 24, "#162133", "#60a5fa", "#93c5fd", "SAFE ABSTAIN: Doc Not Retrieved", 10.5)
        : pill(468, 13, 234, 24, "#2a1215", "#f87171", "#f87171", "UNGROUNDED: Claim 3 Invented!", 10.5);

    var sourceCard =
      '<g>' +
      '<rect x="20" y="50" width="290" height="176" rx="10" fill="#151923" stroke="#60a5fa" stroke-width="1.5"/>' +
      '<text x="34" y="70" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#93c5fd">RETRIEVED SOURCE CHUNKS</text>' +
      '<rect x="32" y="82" width="266" height="62" rx="6" fill="#0e141f" stroke="#2c3a52" stroke-width="1.2"/>' +
      '<text x="42" y="99" font-family="' + MONO + '" font-size="10.5" font-weight="700" fill="#4ade80">[d1] Return Policy</text>' +
      '<text x="42" y="116" font-family="' + FONT + '" font-size="10.5" fill="#e4e4e7">' + (isAbstain ? "Holiday hours: Mon-Fri 9 to 6." : "Return within 30 days with tags.") + '</text>' +
      '<text x="42" y="133" font-family="' + FONT + '" font-size="10.5" fill="#a1a1aa">' + (isAbstain ? "(Missing warranty doc!)" : "Return shipping fee is $5.") + '</text>' +
      '<rect x="32" y="152" width="266" height="60" rx="6" fill="#0e141f" stroke="#2c3a52" stroke-width="1.2"/>' +
      '<text x="42" y="170" font-family="' + MONO + '" font-size="10.5" font-weight="700" fill="#60a5fa">[d4] Support SLA</text>' +
      '<text x="42" y="187" font-family="' + FONT + '" font-size="10.5" fill="#d4d4d8">Refunds post in 5 business days.</text>' +
      '<text x="42" y="203" font-family="' + FONT + '" font-size="10.5" fill="#71717a">No lifetime warranty mentioned.</text>' +
      '</g>';

    // Highlighter pen connecting source to answer
    var pen =
      '<g transform="translate(324,136) rotate(-18)">' +
      '<rect x="-12" y="-7" width="38" height="14" rx="3" fill="#fbbf24" stroke="#fef08a" stroke-width="1"/>' +
      '<polygon points="26,-7 36,0 26,7" fill="' + (isHallu ? "#f87171" : "#4ade80") + '"/>' +
      '</g>';

    function claimRow(y, num, text, status, ok) {
      var col = ok === "yes" ? "#4ade80" : ok === "abstain" ? "#60a5fa" : "#f87171";
      var bg = ok === "yes" ? "#0d2016" : ok === "abstain" ? "#111b2b" : "#261215";
      return (
        '<g>' +
        '<rect x="374" y="' + y + '" width="314" height="44" rx="6" fill="' + bg + '" stroke="' + col + '" stroke-width="1.4"/>' +
        (ok === "yes" ? checkMark(392, y + 22, 9, col) : ok === "abstain" ? '<circle cx="392" cy="' + (y + 22) + '" r="9" fill="#132238" stroke="#60a5fa" stroke-width="1.6"/><text x="392" y="' + (y + 26) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#93c5fd">i</text>' : crossMark(392, y + 22, 9, col)) +
        '<text x="410" y="' + (y + 18) + '" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#e4e4e7">S' + num + ': ' + text + '</text>' +
        '<text x="410" y="' + (y + 34) + '" font-family="' + MONO + '" font-size="10.5" fill="' + col + '">' + status + '</text>' +
        '</g>'
      );
    }

    var answerCard =
      '<g>' +
      '<rect x="362" y="50" width="340" height="176" rx="10" fill="#151923" stroke="' + (isHallu ? "#f87171" : isAbstain ? "#60a5fa" : "#4ade80") + '" stroke-width="1.6"/>' +
      '<text x="376" y="70" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#e4e4e7">CLAIM-BY-CLAIM ENTAILMENT AUDIT</text>' +
      (isAbstain
        ? claimRow(82, 1, "Policy text missing in [d1,d4].", "ABSTAINED (Faithful 1.00)", "abstain") +
          claimRow(132, 2, "Refused to guess warranty.", "NO INVENTED CLAIMS", "yes") +
          pill(376, 188, 310, 26, "#162133", "#60a5fa", "#93c5fd", "Recall@5=0 -> Fix Retriever, Not Prompt!", 10.5)
        : claimRow(82, 1, "Return within 30 days [d1].", "SUPPORTED by [d1]", "yes") +
          claimRow(130, 2, "Return shipping fee $5 [d1].", "SUPPORTED by [d1]", "yes") +
          (isClean
            ? claimRow(176, 3, "Refund posts in 5 days [d4].", "SUPPORTED by [d4] (1.00)", "yes")
            : claimRow(176, 3, "Free 2-year warranty.", "NOT IN CHUNKS! (Score 0.67)", "no"))) +
      '</g>';

    var cap = isClean
      ? "Every sentence maps to an explicit quote in [d1] or [d4], yielding Groundedness = 1.00."
      : isAbstain
        ? "Abstaining when chunks lack the answer keeps Groundedness at 1.00 while flagging a retrieval gap cleanly."
        : "Sentence 1 and 2 match [d1], yet Sentence 3 invents a free warranty not in context; claim decomposition catches it (0.67).";

    return svgShell(
      "dd_gr",
      "Citation highlighter checking each generated answer sentence claim by claim against retrieved chunks d1 and d4",
      "",
      pill(20, 13, 294, 24, "#161a24", "#3b82f6", "#93c5fd", "Analogy: Claim Highlighter Audit", 11) +
        topRight +
        sourceCard +
        pen +
        answerCard +
        captionBar(cap)
    );
  }

  root.NCA_DEEP_DIVE_VISUALS.groundedness = {
    surfaceId: "dd_groundedness",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Sentence Highlighter Auditing Quotes Against Retrieved Chunks",
    ahaLine: "Decompose answers into atomic claims and verify each claim against retrieved chunks so hidden hallucinations cannot hide inside mostly true answers.",
    initialData: { mode: "subtle_hallu" },
    controls: [
      {
        id: "dd_gr_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Answer Faithfulness",
        options: [
          { value: "all_grounded", label: "All Cited (1.00)" },
          { value: "subtle_hallu", label: "1 Invented Claim (0.67)" },
          { value: "abstain_missing", label: "Missing Doc Abstain" }
        ]
      }
    ],
    steps: [
      { title: "1. Split into atomic claims", text: "Break multi-sentence answers into single factual statements rather than grading whole paragraphs loosely." },
      { title: "2. Check chunk entailment", text: "Mark each claim SUPPORTED, CONTRADICTED, or NOT_MENTIONED strictly against [d1], [d4]." },
      { title: "3. Allow clean abstention", text: "If retrieval missed the page, instruct the model to say 'insufficient evidence' instead of guessing." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "subtle_hallu";
      if (m === "all_grounded") {
        return [
          { label: "Groundedness", value: "1.00 (3/3)", tone: "green" },
          { label: "Hallucinations", value: "0", tone: "green" },
          { label: "Citations", value: "[d1], [d4]", tone: "blue" }
        ];
      }
      if (m === "abstain_missing") {
        return [
          { label: "Groundedness", value: "1.00 (Abstained)", tone: "green" },
          { label: "Answer Relevance", value: "Low (No Doc)", tone: "amber" },
          { label: "Real Fix", value: "Improve Recall@K", tone: "blue" }
        ];
      }
      return [
        { label: "Groundedness", value: "0.67 (2/3)", tone: "red" },
        { label: "Flagged Claim", value: "S3 Warranty", tone: "red" },
        { label: "Real Fix", value: "Prompt + Citations", tone: "amber" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Sentence Highlighter Auditing Quotes Against Retrieved Chunks", subtitle: "Isolating generation fabrication from missing retrieval context via claim checks." },
      { id: "scene", component: "IllustratedScene", svgKey: "groundedness" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: renderGroundedness
  };
})();
