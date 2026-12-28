/* Next Chapter A2UI Deep Dive Visual Pack: LLM Core (9 Flagship Visuals)
 * Dark obsidian illustrated SVG explainers keyed into window.NCA_DEEP_DIVE_VISUALS.
 * Zero external URLs, zero em dashes, readable labels >= 10.5px.
 */
(function () {
  "use strict";

  var ROOT = typeof window !== "undefined" ? window : globalThis;
  ROOT.NCA_DEEP_DIVE_VISUALS = ROOT.NCA_DEEP_DIVE_VISUALS || {};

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

  /* ======================================================================
   * 1. TOKENIZER: Dictionary Clerk & Text -> Piece -> Vocab ID Lookup
   * ====================================================================== */
  var TOKENIZER_DATA = {
    strawberry: {
      raw: '"strawberry"',
      pillText: "3 tokens (10 chars)",
      pillTone: "amber",
      utf8: "10 ASCII bytes",
      regexRule: "1 word chunk",
      pieces: [
        { txt: '"str"', id: "691", bytes: "3B", color: "#60a5fa" },
        { txt: '"aw"', id: "893", bytes: "2B", color: "#fbbf24" },
        { txt: '"berry"', id: "19772", bytes: "5B", color: "#4ade80" }
      ],
      noteTitle: "Why LLMs miscount 'r' in strawberry",
      noteLine1: "The model receives IDs [691, 893, 19772],",
      noteLine2: "never raw letters s-t-r-a-w-b-e-r-r-y."
    },
    auth_code: {
      raw: '"AUTH-1003"',
      pillText: "4 tokens (9 chars)",
      pillTone: "blue",
      utf8: "9 ASCII bytes",
      regexRule: "Letters + '-' + <=3 digits",
      pieces: [
        { txt: '"AUTH"', id: "30912", bytes: "4B", color: "#60a5fa" },
        { txt: '"-"', id: "12", bytes: "1B", color: "#94a3b8" },
        { txt: '"100"', id: "1041", bytes: "3B", color: "#fbbf24" },
        { txt: '"3"', id: "18", bytes: "1B", color: "#f87171" }
      ],
      noteTitle: "Why SKUs & numbers split unexpectedly",
      noteLine1: "Regex slices digits into <=3 digit groups:",
      noteLine2: "1003 becomes '100' + '3' (4 billable IDs)."
    },
    namaste: {
      raw: '"नमस्ते"',
      pillText: "6 tokens (18 UTF-8 bytes)",
      pillTone: "red",
      utf8: "18 UTF-8 bytes (3B/char)",
      regexRule: "Rare merges -> byte pieces",
      pieces: [
        { txt: "न", id: "2981", bytes: "3B", color: "#f87171" },
        { txt: "म", id: "412", bytes: "3B", color: "#fbbf24" },
        { txt: "स", id: "3309", bytes: "3B", color: "#60a5fa" },
        { txt: "्", id: "188", bytes: "3B", color: "#a78bfa" },
        { txt: "त", id: "912", bytes: "3B", color: "#4ade80" },
        { txt: "े", id: "645", bytes: "3B", color: "#38bdf8" }
      ],
      noteTitle: "Why Devanagari costs more tokens",
      noteLine1: "Each letter takes 3 UTF-8 bytes with fewer",
      noteLine2: "BPE merges, multiplying token count & bill."
    }
  };

  function renderTokenizer(data) {
    var mode = (data && data.mode) || "strawberry";
    var info = TOKENIZER_DATA[mode] || TOKENIZER_DATA.strawberry;
    var out = svgOpen("Tokenizer dictionary clerk converting text to pieces and integer IDs", "#09090d");

    var pStroke = info.pillTone === "red" ? "rgba(248,113,113,0.5)" : (info.pillTone === "blue" ? "rgba(96,165,250,0.5)" : "rgba(251,191,36,0.5)");
    var pFill = info.pillTone === "red" ? "rgba(248,113,113,0.14)" : (info.pillTone === "blue" ? "rgba(96,165,250,0.14)" : "rgba(251,191,36,0.14)");
    var pText = info.pillTone === "red" ? "#f87171" : (info.pillTone === "blue" ? "#60a5fa" : "#fbbf24");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Dictionary Clerk: Text -&gt; BPE Pieces -&gt; Vocab IDs</text>';
    out += pill(496, 13, 200, 24, info.pillText, pStroke, pFill, pText, 11);

    /* Stage 1: Raw Input Card */
    out += '<rect x="24" y="52" width="164" height="96" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="36" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">1. RAW INPUT + UTF-8</text>';
    out += '<rect x="36" y="81" width="140" height="30" rx="6" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    out += '<text x="106" y="101" text-anchor="middle" font-size="13.5" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + escText(info.raw) + '</text>';
    out += '<text x="36" y="127" font-size="10.5" fill="#60a5fa">' + escText(info.utf8) + '</text>';
    out += '<text x="36" y="141" font-size="10.5" fill="#a1a1aa">' + escText(info.regexRule) + '</text>';

    /* Arrow 1 -> 2 */
    out += '<line x1="192" y1="100" x2="216" y2="100" stroke="#475569" stroke-width="1.8"/>';
    out += '<polygon points="216,95 224,100 216,105" fill="#60a5fa"/>';

    /* Stage 2: Dictionary Clerk Desk */
    out += '<rect x="226" y="52" width="204" height="96" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="238" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">2. CLERK &amp; BPE MERGE STAMP</text>';
    /* Clerk character behind counter */
    out += '<circle cx="256" cy="96" r="8" fill="#60a5fa" stroke="#93c5fd" stroke-width="1"/>';
    out += '<path d="M242,118 C242,108 249,105 256,105 C263,105 270,108 270,118 Z" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1"/>';
    out += '<rect x="236" y="117" width="42" height="18" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1"/>';
    out += '<text x="257" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">CLERK</text>';
    /* Rule lines beside clerk */
    out += '<text x="286" y="96" font-size="10.6" fill="#e4e4e7">Applies merge table</text>';
    out += '<text x="286" y="113" font-size="10.6" fill="#a1a1aa">in rank order, then</text>';
    out += '<text x="286" y="130" font-size="10.6" fill="#4ade80" font-weight="600">stamps integer IDs.</text>';

    /* Arrow 2 -> 3 */
    out += '<line x1="434" y1="100" x2="458" y2="100" stroke="#475569" stroke-width="1.8"/>';
    out += '<polygon points="458,95 466,100 458,105" fill="#4ade80"/>';

    /* Stage 3: Right Lookup Table */
    out += '<rect x="468" y="52" width="228" height="202" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="482" y="72" font-size="10.8" font-weight="700" fill="#e4e4e7">3. VOCAB LOOKUP TABLE</text>';
    out += '<text x="482" y="88" font-size="10.5" fill="#94a3b8">Piece</text>';
    out += '<text x="580" y="88" font-size="10.5" fill="#94a3b8">Bytes</text>';
    out += '<text x="684" y="88" text-anchor="end" font-size="10.5" fill="#94a3b8">Vocab ID</text>';
    out += '<line x1="482" y1="93" x2="684" y2="93" stroke="#282d3a" stroke-width="1"/>';

    var count = info.pieces.length;
    var rowStep = count > 4 ? 25 : 34;
    for (var i = 0; i < count; i++) {
      var pc = info.pieces[i];
      var ry = 100 + i * rowStep;
      var rh = count > 4 ? 21 : 28;
      out += '<rect x="482" y="' + ry + '" width="202" height="' + rh + '" rx="5" fill="#0d1017" stroke="' + pc.color + '" stroke-opacity="0.45" stroke-width="1"/>';
      out += '<text x="492" y="' + (ry + rh / 2 + 4) + '" font-size="11" font-weight="700" fill="' + pc.color + '" font-family="' + MONO + '">' + escText(pc.txt) + '</text>';
      out += '<text x="582" y="' + (ry + rh / 2 + 4) + '" font-size="10.5" fill="#a1a1aa">' + escText(pc.bytes) + '</text>';
      out += '<text x="676" y="' + (ry + rh / 2 + 4) + '" text-anchor="end" font-size="11" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + escText(pc.id) + '</text>';
    }

    /* Bottom Left: Emitted Token Tiles & Insight */
    out += '<rect x="24" y="160" width="428" height="94" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="179" font-size="10.8" font-weight="700" fill="#94a3b8">EMITTED TOKEN TILES (WHAT THE TRANSFORMER ACTUALLY SEES)</text>';

    var tileX = 38;
    var tileW = count > 4 ? 62 : (count === 4 ? 94 : 124);
    var tileGap = count > 4 ? 7 : 10;
    for (var j = 0; j < count; j++) {
      var tk = info.pieces[j];
      var tx = tileX + j * (tileW + tileGap);
      out += '<rect x="' + tx + '" y="187" width="' + tileW + '" height="34" rx="6" fill="#0d1017" stroke="' + tk.color + '" stroke-width="1.2"/>';
      out += '<text x="' + (tx + tileW / 2) + '" y="201" text-anchor="middle" font-size="11" font-weight="700" fill="' + tk.color + '" font-family="' + MONO + '">' + escText(tk.txt) + '</text>';
      out += '<text x="' + (tx + tileW / 2) + '" y="216" text-anchor="middle" font-size="10.5" fill="#e4e4e7" font-family="' + MONO + '">#' + escText(tk.id) + '</text>';
    }

    out += '<text x="38" y="236" font-size="10.8" font-weight="700" fill="' + pText + '">' + escText(info.noteTitle) + ': </text>';
    out += '<text x="38" y="249" font-size="10.5" fill="#a1a1aa">' + escText(info.noteLine1 + " " + info.noteLine2) + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.tokenizer = {
    surfaceId: "dd_tokenizer",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A Dictionary Clerk Stamping Subword Tiles With Serial Numbers",
    ahaLine: "A language model never reads individual letters; it reads integer IDs from a BPE lookup table, which explains why 'strawberry' hides its 'r's and why non-English scripts burn more tokens.",
    initialData: { mode: "strawberry" },
    controls: [
      {
        id: "dd_tok_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Sample Input",
        options: [
          { value: "strawberry", label: '"strawberry"' },
          { value: "auth_code", label: '"AUTH-1003"' },
          { value: "namaste", label: '"नमस्ते"' }
        ]
      }
    ],
    steps: [
      { title: "1. UTF-8 bytes & regex slice", text: "Text becomes UTF-8 bytes and gets sliced at spaces, punctuation, and 1-3 digit groups before merging." },
      { title: "2. BPE merges & vocab IDs", text: "Ranked merge rules fuse common chunks into subwords and look up each piece's integer ID." },
      { title: "3. Billing & letter blind spots", text: "API limits count integer IDs, and fused subwords like 'berry' conceal raw letter counts from the model." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "strawberry";
      if (mode === "auth_code") {
        return [
          { label: "Raw Chars", value: "9 chars", tone: "base" },
          { label: "Tokens", value: "4 IDs", tone: "blue" },
          { label: "Digit Split", value: "100 + 3", tone: "amber" },
          { label: "Letter Blind", value: "Regex sliced", tone: "green" }
        ];
      }
      if (mode === "namaste") {
        return [
          { label: "UTF-8 Bytes", value: "18 bytes", tone: "amber" },
          { label: "Tokens", value: "6 IDs", tone: "red" },
          { label: "Cost vs ASCII", value: "~2x-3x higher", tone: "red" },
          { label: "Fix", value: "128k+ vocab", tone: "green" }
        ];
      }
      return [
        { label: "Raw Chars", value: "10 chars (3 r's)", tone: "base" },
        { label: "Tokens", value: "3 IDs", tone: "blue" },
        { label: "Subwords", value: "str | aw | berry", tone: "amber" },
        { label: "Count 'r' Risk", value: "Hidden in IDs", tone: "red" }
      ];
    },
    components: ddComponents(
      "tokenizer",
      "Dictionary Clerk & Vocab Lookup",
      "UTF-8 bytes -> pre-tokenization regex -> BPE piece IDs"
    ),
    renderSvg: renderTokenizer
  };

  /* ======================================================================
   * 2. BPE: Iterative Pair Counting & Merge Stamp
   * ====================================================================== */
  function renderBpe(data) {
    var mode = (data && data.mode) || "round0";
    var out = svgOpen("Byte-Pair Encoding iterative pair merge workshop", "#09090d");

    var isR0 = mode === "round0";
    var isR2 = mode === "round2";
    var isR3 = mode === "round3";

    var tokens = isR0
      ? ["l", "o", "w", "|", "l", "o", "w", "e", "s", "t", "|", "n", "e", "w", "e", "r"]
      : (isR2
        ? ["lo", "w", "|", "lo", "w", "e", "s", "t", "|", "n", "e", "w", "er"]
        : ["low", "|", "low", "e", "s", "t", "|", "n", "e", "w", "er"]);
    var tokCount = isR0 ? "14 byte tokens" : (isR2 ? "11 tokens (-3)" : "9 tokens (-5)");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">BPE Workshop: Count Top Pair -&gt; Stamp New Token</text>';
    out += pill(516, 13, 180, 24, tokCount, isR3 ? "rgba(74,222,128,0.5)" : "rgba(96,165,250,0.5)", isR3 ? "rgba(74,222,128,0.14)" : "rgba(96,165,250,0.14)", isR3 ? "#4ade80" : "#60a5fa", 11);

    /* Top Workspace: Corpus Sequence Tiles */
    out += '<rect x="24" y="50" width="448" height="102" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="70" font-size="10.8" font-weight="700" fill="#94a3b8">TRAINING CORPUS: "low (x5)  lowest (x2)  newer (x6)"</text>';

    var xPos = 38;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (t === "|") {
        out += '<line x1="' + (xPos + 4) + '" y1="84" x2="' + (xPos + 4) + '" y2="118" stroke="#334155" stroke-width="1.5" stroke-dasharray="3 3"/>';
        xPos += 12;
        continue;
      }
      var isMerged = t.length > 1;
      var w = t.length === 3 ? 38 : (t.length === 2 ? 30 : 21);
      var stroke = isMerged ? "#4ade80" : ((isR0 && (t === "l" || t === "o" || t === "e" || t === "r")) ? "#fbbf24" : "#334155");
      var fill = isMerged ? "rgba(74,222,128,0.14)" : "#0d1017";
      var tc = isMerged ? "#4ade80" : "#e4e4e7";
      out += '<rect x="' + xPos + '" y="84" width="' + w + '" height="32" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.1"/>';
      out += '<text x="' + (xPos + w / 2) + '" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + tc + '" font-family="' + MONO + '">' + escText(t) + '</text>';
      xPos += w + 4;
    }

    out += '<text x="38" y="138" font-size="10.8" fill="' + (isR0 ? "#fbbf24" : "#4ade80") + '" font-weight="600">' +
      (isR0 ? "Next top pair: ('l','o') x7 and ('e','r') x6" : (isR2 ? "Stamped 'lo' (x7) &amp; 'er' (x6) -&gt; Next winner: ('lo','w') x7" : "Stamped 'low' (#258)! Sequence shrank 36% with zero loss.")) +
      '</text>';

    /* Bottom Left: Merge Stamp Graphic & Reverse Map */
    out += '<rect x="24" y="164" width="448" height="90" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="184" font-size="10.8" font-weight="700" fill="#94a3b8">MERGE STAMP &amp; REVERSE DECODE DICTIONARY</text>';
    /* Stamp icon */
    out += '<rect x="44" y="196" width="54" height="14" rx="4" fill="#1e293b" stroke="#60a5fa" stroke-width="1.2"/>';
    out += '<rect x="65" y="210" width="12" height="16" fill="#334155"/>';
    out += '<rect x="38" y="226" width="66" height="12" rx="3" fill="#4ade80" fill-opacity="0.25" stroke="#4ade80" stroke-width="1.2"/>';
    out += '<text x="71" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#93c5fd">STAMP</text>';

    out += '<text x="122" y="208" font-size="11" fill="#e4e4e7" font-weight="600">Encode: replay merges in exact rank order (0 -&gt; 50k..128k)</text>';
    out += '<text x="122" y="227" font-size="11" fill="#a1a1aa">Decode: id_to_bytes[258] = b"low" (100% lossless round-trip)</text>';
    out += '<text x="122" y="244" font-size="10.5" fill="#60a5fa">Starts at 256 raw UTF-8 bytes -&gt; zero &lt;unk&gt; failures ever.</text>';

    /* Right Panel: Ordered Merge Table */
    out += '<rect x="486" y="50" width="210" height="204" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="500" y="72" font-size="11" font-weight="700" fill="#e4e4e7">ORDERED MERGE TABLE</text>';
    out += '<text x="500" y="90" font-size="10.5" fill="#94a3b8">Rank  Pair -&gt; New ID</text>';
    out += '<line x1="500" y1="96" x2="682" y2="96" stroke="#282d3a" stroke-width="1"/>';

    var rules = [
      { r: "#0", pair: "0..255 raw bytes", id: "Base", active: true },
      { r: "#1", pair: "'l' + 'o' -> 'lo'", id: "256", active: !isR0 },
      { r: "#2", pair: "'e' + 'r' -> 'er'", id: "257", active: !isR0 },
      { r: "#3", pair: "'lo' + 'w' -> 'low'", id: "258", active: isR3 }
    ];
    for (var k = 0; k < rules.length; k++) {
      var rl = rules[k];
      var ry = 104 + k * 34;
      var act = rl.active;
      out += '<rect x="500" y="' + ry + '" width="182" height="28" rx="6" fill="' + (act ? "#0d1613" : "#0d1017") + '" stroke="' + (act ? "#4ade80" : "#272c3a") + '" stroke-width="1"/>';
      out += '<text x="508" y="' + (ry + 18) + '" font-size="10.5" font-weight="700" fill="' + (act ? "#4ade80" : "#64748b") + '" font-family="' + MONO + '">' + escText(rl.r + " " + rl.pair) + '</text>';
      out += '<text x="676" y="' + (ry + 18) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="' + (act ? "#e4e4e7" : "#475569") + '" font-family="' + MONO + '">' + escText(rl.id) + '</text>';
    }

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.bpe = {
    surfaceId: "dd_bpe",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Abbreviating Your Most Repeated Phrase Into One Stamp",
    ahaLine: "BPE builds a 50k-128k subword dictionary by repeatedly stamping the most frequent adjacent pair into a new token ID, starting from 256 UTF-8 bytes so nothing ever hits <unk>.",
    initialData: { mode: "round0" },
    controls: [
      {
        id: "dd_bpe_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Merge Iteration",
        options: [
          { value: "round0", label: "0: Raw Bytes" },
          { value: "round2", label: "2: Merge 'lo' & 'er'" },
          { value: "round3", label: "3: Merge 'low'" }
        ]
      }
    ],
    steps: [
      { title: "1. Begin at 256 UTF-8 bytes", text: "Every possible script, symbol, or emoji decomposes cleanly into bytes 0-255 with zero out-of-vocab drops." },
      { title: "2. Count & fuse top pairs", text: "Repeat 50k-128k times: find the single most common adjacent pair and stamp it into a brand-new vocabulary ID." },
      { title: "3. Rank-ordered encode, O(1) decode", text: "Encoding applies merge rules in rank order; decoding simply maps each ID back through the reverse byte table." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "round0";
      if (mode === "round2") {
        return [
          { label: "Tokens Left", value: "11 tokens", tone: "blue" },
          { label: "Vocab Size", value: "258 IDs", tone: "blue" },
          { label: "Merges Run", value: "2 rounds", tone: "amber" },
          { label: "<unk> Rate", value: "0%", tone: "green" }
        ];
      }
      if (mode === "round3") {
        return [
          { label: "Tokens Left", value: "9 tokens (-36%)", tone: "green" },
          { label: "Vocab Size", value: "259 IDs", tone: "green" },
          { label: "Top Subword", value: "'low' (#258)", tone: "blue" },
          { label: "Decode Map", value: "Lossless", tone: "green" }
        ];
      }
      return [
        { label: "Tokens Left", value: "14 tokens", tone: "amber" },
        { label: "Base Alphabet", value: "256 bytes", tone: "base" },
        { label: "Top Pair", value: "('l','o') x7", tone: "blue" },
        { label: "<unk> Rate", value: "0%", tone: "green" }
      ];
    },
    components: ddComponents(
      "bpe",
      "BPE Merge Stamp Workshop",
      "Iterative pair counting -> rank-ordered merge table -> decode map"
    ),
    renderSvg: renderBpe
  };

  /* ======================================================================
   * 3. SELF-ATTENTION: Q/K/V Spotlight Sentence & Compatibility Matrix
   * ====================================================================== */
  function renderSelfAttention(data) {
    var mode = (data && data.mode) || "river";
    var isRiver = mode === "river";
    var out = svgOpen("Self-attention spotlight sentence showing Q, K, V projections and n by n matrix", "#09090d");

    var words = isRiver
      ? ["The", "bank", "near", "the", "river", "flooded"]
      : ["The", "bank", "approved", "the", "wire", "loan"];
    var weights = isRiver
      ? [0.03, 0.08, 0.06, 0.03, 0.58, 0.22]
      : [0.03, 0.08, 0.28, 0.03, 0.14, 0.44];

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Spotlight on "bank": ' + (isRiver ? "River Mud Bank" : "Financial Bank") + '</text>';
    out += pill(496, 13, 200, 24, "Cost: O(n^2) token pairs", "rgba(251,191,36,0.5)", "rgba(251,191,36,0.14)", "#fbbf24", 11);

    /* Left Top: Spotlight Sentence Cards & Arcs */
    out += '<rect x="24" y="50" width="430" height="138" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="70" font-size="10.8" font-weight="700" fill="#94a3b8">QUERY TOKEN "bank" SHINES SPOTLIGHT ON KEYS (SOFTMAX WEIGHTS)</text>';

    var cardW = 60;
    var gap = 8;
    var startX = 36;
    var qCx = startX + 1 * (cardW + gap) + cardW / 2;

    for (var i = 0; i < words.length; i++) {
      var wx = startX + i * (cardW + gap);
      var wCx = wx + cardW / 2;
      var wVal = weights[i];
      if (i !== 1) {
        var arcH = 18 + i * 7;
        var sw = (0.8 + wVal * 5.2).toFixed(1);
        var col = wVal >= 0.4 ? "#4ade80" : (wVal >= 0.2 ? "#60a5fa" : "#475569");
        var op = wVal >= 0.2 ? "0.9" : "0.4";
        out += '<path d="M' + qCx + ',124 Q' + ((qCx + wCx) / 2) + ',' + (124 - arcH) + ' ' + wCx + ',124" fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-opacity="' + op + '"/>';
      }
    }

    for (var j = 0; j < words.length; j++) {
      var cx = startX + j * (cardW + gap);
      var isQ = j === 1;
      var wt = weights[j];
      var border = isQ ? "#fbbf24" : (wt >= 0.4 ? "#4ade80" : (wt >= 0.2 ? "#60a5fa" : "#334155"));
      var bg = isQ ? "rgba(251,191,36,0.14)" : (wt >= 0.4 ? "rgba(74,222,128,0.12)" : "#0d1017");
      out += '<rect x="' + cx + '" y="126" width="' + cardW + '" height="34" rx="6" fill="' + bg + '" stroke="' + border + '" stroke-width="1.3"/>';
      out += '<text x="' + (cx + cardW / 2) + '" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#e4e4e7">' + escText(words[j]) + '</text>';
      out += '<text x="' + (cx + cardW / 2) + '" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (isQ ? "#fbbf24" : border) + '">' + (isQ ? "Q" : wt.toFixed(2)) + '</text>';
    }

    /* Bottom Left: Q / K / V Formula Strip */
    out += '<rect x="24" y="198" width="430" height="56" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="219" font-size="11" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">Attention(Q,K,V) = softmax(Q @ K^T / sqrt(d_k)) @ V</text>';
    out += '<text x="38" y="239" font-size="10.6" fill="#a1a1aa">1/sqrt(d_k) keeps dot-product variance ~1 so softmax stays sharp, not saturated.</text>';

    /* Right Panel: 6x6 Causal Attention Matrix */
    out += '<rect x="468" y="50" width="228" height="204" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="482" y="70" font-size="10.8" font-weight="700" fill="#e4e4e7">6x6 CAUSAL MATRIX (O(n^2))</text>';

    var cell = 24;
    var gx = 524;
    var gy = 84;
    for (var r = 0; r < 6; r++) {
      out += '<text x="' + (gx - 6) + '" y="' + (gy + r * cell + 16) + '" text-anchor="end" font-size="10.5" fill="' + (r === 5 ? "#4ade80" : "#94a3b8") + '">' + escText(words[r].slice(0, 5)) + '</text>';
      for (var c = 0; c < 6; c++) {
        var rx = gx + c * cell;
        var cyCell = gy + r * cell;
        if (c > r) {
          out += '<rect x="' + rx + '" y="' + cyCell + '" width="21" height="21" rx="3" fill="#09090d" stroke="#1e222d" stroke-width="0.8"/>';
          out += '<text x="' + (rx + 10.5) + '" y="' + (cyCell + 14) + '" text-anchor="middle" font-size="10.5" fill="#334155">x</text>';
        } else {
          var hi = (r === 1 && c === 1) || (r >= 4 && c === 1) || (r === 5 && c >= 4);
          var opCell = hi ? "0.65" : "0.18";
          var colCell = (r === 5 && c >= 4) ? "#4ade80" : "#60a5fa";
          out += '<rect x="' + rx + '" y="' + cyCell + '" width="21" height="21" rx="3" fill="' + colCell + '" fill-opacity="' + opCell + '" stroke="#282d3a" stroke-width="0.8"/>';
        }
      }
    }
    out += '<text x="582" y="244" text-anchor="middle" font-size="10.5" fill="#fbbf24">10k tokens -&gt; 100M cells!</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.self_attention = {
    surfaceId: "dd_self_attention",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A Spotlight Sentence Updating Every Word's Meaning",
    ahaLine: "Every token projects Q, K, and V vectors, scales QK^T by 1/sqrt(d_k), and mixes weighted Values, letting 'bank' become muddy or financial in O(n^2) pairs.",
    initialData: { mode: "river" },
    controls: [
      {
        id: "dd_sa_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Sentence Context",
        options: [
          { value: "river", label: '"...river flooded"' },
          { value: "vault", label: '"...wire loan"' }
        ]
      }
    ],
    steps: [
      { title: "1. Project into Q, K, and V", text: "Each token emits a Query (what it seeks), Key (what it advertises), and Value (its content)." },
      { title: "2. Score & scale by sqrt(d_k)", text: "Q @ K^T scores every pair; dividing by sqrt(d_k) stops large dot products from killing softmax gradients." },
      { title: "3. Mask future & mix V", text: "Causal masking sets future scores to -inf, softmax turns rows into weights, and weights @ V blends context." }
    ],
    metrics: function (data) {
      var isRiver = ((data && data.mode) || "river") === "river";
      return [
        { label: "Top Key Match", value: isRiver ? "river (0.58)" : "loan (0.44)", tone: "green" },
        { label: "2nd Match", value: isRiver ? "flooded (0.22)" : "approved (0.28)", tone: "blue" },
        { label: "Scale Factor", value: "1 / sqrt(d_k)", tone: "base" },
        { label: "Complexity", value: "O(n^2) pairs", tone: "amber" }
      ];
    },
    components: ddComponents(
      "self_attention",
      "Spotlight Sentence & Q-K-V Matrix",
      "Q @ K^T / sqrt(d_k) -> causal mask -> softmax @ V"
    ),
    renderSvg: renderSelfAttention
  };

  /* ======================================================================
   * 4. FLASHATTENTION: Fast Desk Pad (SRAM) vs Basement Filing Cabinet (HBM)
   * ====================================================================== */
  function renderFlashAttention(data) {
    var mode = (data && data.mode) || "flash";
    var isFlash = mode === "flash";
    var out = svgOpen("FlashAttention GPU SRAM desk pad vs slow HBM filing cabinet", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isFlash ? "FlashAttention: Work on Desk Pad (SRAM), Skip Cabinet!" : "Standard Attention: Walking to Basement Cabinet (HBM)") +
      '</text>';
    out += pill(504, 13, 192, 24, isFlash ? "HBM Extra: 4 MB (O(n))" : "HBM Matrix: 64 GB (O(n^2))", isFlash ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)", isFlash ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)", isFlash ? "#4ade80" : "#f87171", 11);

    /* Left: Fast SRAM Desk Pad */
    out += '<rect x="24" y="52" width="308" height="198" rx="12" fill="#13161d" stroke="' + (isFlash ? "#4ade80" : "#282d3a") + '" stroke-width="' + (isFlash ? "1.6" : "1") + '"/>';
    out += '<text x="40" y="74" font-size="11.5" font-weight="700" fill="#4ade80">DESK PAD = GPU SRAM (~20 MB, 19 TB/s)</text>';
    out += '<rect x="40" y="88" width="276" height="96" rx="8" fill="#0d1017" stroke="#334155" stroke-width="1"/>';

    if (isFlash) {
      out += '<rect x="52" y="100" width="66" height="32" rx="5" fill="rgba(96,165,250,0.18)" stroke="#60a5fa" stroke-width="1.2"/>';
      out += '<text x="85" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">Q_tile</text>';
      out += '<rect x="128" y="100" width="66" height="32" rx="5" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.2"/>';
      out += '<text x="161" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">K,V_tile</text>';
      out += '<rect x="204" y="100" width="100" height="32" rx="5" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="1.2"/>';
      out += '<text x="254" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">Online (m, l)</text>';
      out += '<text x="178" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">Fused kernel: QK^T -&gt; rescale -&gt; V</text>';
      out += '<text x="178" y="173" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Exact math! No n x n matrix ever leaves SRAM.</text>';
    } else {
      out += '<text x="178" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f87171">3 Separate Slow Trips!</text>';
      out += '<text x="178" y="142" text-anchor="middle" font-size="10.8" fill="#a1a1aa">1. Write giant S = QK^T to HBM</text>';
      out += '<text x="178" y="160" text-anchor="middle" font-size="10.8" fill="#a1a1aa">2. Read S, write P = softmax(S) to HBM</text>';
      out += '<text x="178" y="177" text-anchor="middle" font-size="10.8" fill="#a1a1aa">3. Read P again to multiply V</text>';
    }

    out += '<text x="40" y="212" font-size="11" font-weight="700" fill="#e4e4e7">Math Result: ' + (isFlash ? "100% Exact (0% drift)" : "100% Exact") + '</text>';
    out += '<text x="40" y="232" font-size="10.8" fill="' + (isFlash ? "#4ade80" : "#f87171") + '">' + (isFlash ? "2x-4x faster wall-clock time" : "Stalled waiting on slow HBM trips") + '</text>';

    /* Center Traffic Arrows */
    if (isFlash) {
      out += '<line x1="338" y1="126" x2="392" y2="126" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<polygon points="338,121 330,126 338,131" fill="#4ade80"/>';
      out += '<text x="365" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Load tiles</text>';
      out += '<line x1="332" y1="176" x2="386" y2="176" stroke="#60a5fa" stroke-width="2.2"/>';
      out += '<polygon points="386,171 394,176 386,181" fill="#60a5fa"/>';
      out += '<text x="362" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">Write O only</text>';
    } else {
      for (var a = 0; a < 3; a++) {
        var ay = 104 + a * 34;
        out += '<line x1="334" y1="' + ay + '" x2="390" y2="' + ay + '" stroke="#f87171" stroke-width="2.2"/>';
        out += '<polygon points="390,' + (ay - 4) + ' 396,' + ay + ' 390,' + (ay + 4) + '" fill="#f87171"/>';
        out += '<polygon points="336,' + (ay - 4) + ' 330,' + ay + ' 336,' + (ay + 4) + '" fill="#f87171"/>';
      }
      out += '<text x="363" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">O(n^2) traffic</text>';
    }

    /* Right: Slow HBM Filing Cabinet */
    out += '<rect x="398" y="52" width="298" height="198" rx="12" fill="#13161d" stroke="' + (isFlash ? "#282d3a" : "#f87171") + '" stroke-width="' + (isFlash ? "1" : "1.6") + '"/>';
    out += '<text x="414" y="74" font-size="11.5" font-weight="700" fill="#fbbf24">FILING CABINET = HBM VRAM (80 GB, ~2.5 TB/s)</text>';
    /* 3 Drawer shapes */
    var drawerColors = isFlash ? ["#1e293b", "#1e293b", "#122119"] : ["#2e1518", "#2e1518", "#2e1518"];
    var drawerStrokes = isFlash ? ["#334155", "#334155", "#4ade80"] : ["#f87171", "#f87171", "#f87171"];
    var drawerLabels = isFlash
      ? ["Q, K, V Inputs (read in tiles)", "No S/P n x n Matrix Saved!", "Final Output O (O(n) write)"]
      : ["Drawer 1: 64 GB S = QK^T Matrix", "Drawer 2: 64 GB P = Softmax(S)", "Drawer 3: Final Output O"];
    for (var d = 0; d < 3; d++) {
      var dy = 90 + d * 48;
      out += '<rect x="414" y="' + dy + '" width="266" height="38" rx="6" fill="' + drawerColors[d] + '" stroke="' + drawerStrokes[d] + '" stroke-width="1.2"/>';
      out += '<rect x="525" y="' + (dy + 6) + '" width="44" height="5" rx="2" fill="#64748b"/>';
      out += '<text x="547" y="' + (dy + 27) + '" text-anchor="middle" font-size="10.8" font-weight="600" fill="#e4e4e7">' + escText(drawerLabels[d]) + '</text>';
    }
    out += '<text x="414" y="241" font-size="10.5" fill="#a1a1aa">32k seq, 32 heads: 64 GB -&gt; 4 MB intermediate HBM!</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.flashattention = {
    surfaceId: "dd_flashattention",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Doing Scratch Math on Your Desk Pad Instead of Walking to the Filing Cabinet",
    ahaLine: "FlashAttention is mathematically exact: it tiles Q, K, and V inside ultra-fast on-chip SRAM using online softmax so the giant n x n matrix never touches slow HBM VRAM.",
    initialData: { mode: "flash" },
    controls: [
      {
        id: "dd_fa_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Execution Path",
        options: [
          { value: "flash", label: "FlashAttention (Tiled SRAM)" },
          { value: "standard", label: "Standard (HBM Heavy)" }
        ]
      }
    ],
    steps: [
      { title: "1. SRAM is 10x faster than HBM", text: "GPU on-chip SRAM is tiny (~20 MB) but runs ~19 TB/s, whereas HBM VRAM (~80 GB) is ~2-3 TB/s." },
      { title: "2. Tile Q, K, V in blocks", text: "FlashAttention streams small Q/K/V tiles into SRAM and computes QK^T -> softmax -> V in one fused kernel." },
      { title: "3. Online softmax keeps it exact", text: "Running max m and sum l rescale prior blocks cleanly, cutting HBM traffic from O(n^2) to O(n)." }
    ],
    metrics: function (data) {
      var isFlash = ((data && data.mode) || "flash") === "flash";
      if (isFlash) {
        return [
          { label: "Intermediate HBM", value: "4 MB (O(n))", tone: "green" },
          { label: "Accuracy", value: "100% Exact", tone: "green" },
          { label: "Speedup", value: "2x-4x faster", tone: "blue" },
          { label: "Max Context", value: "128k+ feasible", tone: "green" }
        ];
      }
      return [
        { label: "Intermediate HBM", value: "64 GB (O(n^2))", tone: "red" },
        { label: "HBM Round-Trips", value: "Read/Write S & P", tone: "red" },
        { label: "Compute Units", value: "Idle waiting", tone: "amber" },
        { label: "Fix", value: "Enable FlashAttn", tone: "blue" }
      ];
    },
    components: ddComponents(
      "flashattention",
      "Desk Pad (SRAM) vs Filing Cabinet (HBM)",
      "Exact attention via SRAM tiling and online softmax"
    ),
    renderSvg: renderFlashAttention
  };

  /* ======================================================================
   * 5. SOFTMAX: Raw Contest Scores -> Temperature -> Probability Slices
   * ====================================================================== */
  function renderSoftmax(data) {
    var mode = (data && data.mode) || "t10";
    var temp = mode === "t02" ? 0.2 : (mode === "t25" ? 2.5 : 1.0);
    var raw = [4.0, 2.5, 1.0];
    var words = ["New", "Delhi", "city"];
    var cols = ["#4ade80", "#60a5fa", "#fbbf24"];

    var scaled = raw.map(function (z) { return z / temp; });
    var maxS = Math.max.apply(null, scaled);
    var exps = scaled.map(function (v) { return Math.exp(v - maxS); });
    var sumE = exps.reduce(function (a, b) { return a + b; }, 0);
    var probs = exps.map(function (e) { return e / sumE; });

    var out = svgOpen("Softmax converting raw logits into normalized probability slices under temperature", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Softmax: Logits -&gt; Subtract Max -&gt; exp(z / T) / sum</text>';
    out += pill(504, 13, 192, 24, "Temperature T = " + temp.toFixed(1), temp < 0.5 ? "rgba(74,222,128,0.5)" : (temp > 1.5 ? "rgba(248,113,113,0.5)" : "rgba(96,165,250,0.5)"), temp < 0.5 ? "rgba(74,222,128,0.14)" : (temp > 1.5 ? "rgba(248,113,113,0.14)" : "rgba(96,165,250,0.14)"), temp < 0.5 ? "#4ade80" : (temp > 1.5 ? "#f87171" : "#60a5fa"), 11);

    /* Left: Raw Logits & Stability Shift */
    out += '<rect x="24" y="50" width="248" height="202" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="72" font-size="11" font-weight="700" fill="#e4e4e7">1. LOGITS &amp; STABILITY SHIFT</text>';
    for (var i = 0; i < 3; i++) {
      var ry = 88 + i * 38;
      out += '<rect x="38" y="' + ry + '" width="220" height="30" rx="6" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="48" y="' + (ry + 19) + '" font-size="11" font-weight="700" fill="' + cols[i] + '">' + words[i] + '</text>';
      out += '<text x="116" y="' + (ry + 19) + '" font-size="10.8" fill="#a1a1aa" font-family="' + MONO + '">z=' + raw[i].toFixed(1) + '</text>';
      out += '<text x="248" y="' + (ry + 19) + '" text-anchor="end" font-size="10.8" fill="#e4e4e7" font-family="' + MONO + '">z/T-m=' + (scaled[i] - maxS).toFixed(1) + '</text>';
    }
    out += '<rect x="38" y="206" width="220" height="34" rx="6" fill="rgba(96,165,250,0.1)" stroke="rgba(96,165,250,0.4)" stroke-width="1"/>';
    out += '<text x="148" y="227" text-anchor="middle" font-size="10.5" font-weight="600" fill="#93c5fd">Subtract max(z/T) -&gt; zero NaN overflow</text>';

    /* Center: Pizza Slice Pie */
    var cx = 368;
    var cy = 148;
    var r = 68;
    out += '<rect x="284" y="50" width="168" height="202" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="368" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#e4e4e7">2. PIZZA SLICES</text>';
    var ang = -Math.PI / 2;
    for (var s = 0; s < 3; s++) {
      var span = probs[s] * Math.PI * 2;
      if (span >= Math.PI * 2 - 0.002) {
        out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + cols[s] + '" fill-opacity="0.82" stroke="#09090d" stroke-width="2"/>';
      } else if (span > 0.01) {
        var x1 = cx + r * Math.cos(ang);
        var y1 = cy + r * Math.sin(ang);
        var x2 = cx + r * Math.cos(ang + span);
        var y2 = cy + r * Math.sin(ang + span);
        var lg = span > Math.PI ? 1 : 0;
        out += '<path d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) +
          ' A' + r + ',' + r + ' 0 ' + lg + ' 1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + cols[s] + '" fill-opacity="0.82" stroke="#09090d" stroke-width="2"/>';
      }
      ang += span;
    }
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="#09090d" stroke="#282d3a" stroke-width="1.2"/>';
    out += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="10.8" font-weight="700" fill="#e4e4e7">sum=1</text>';
    out += '<text x="368" y="238" text-anchor="middle" font-size="10.5" fill="#a1a1aa">All positive, sum = 100%</text>';

    /* Right: Probability Bars */
    out += '<rect x="464" y="50" width="232" height="202" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="480" y="72" font-size="11" font-weight="700" fill="#e4e4e7">3. FINAL PROBABILITIES</text>';
    for (var b = 0; b < 3; b++) {
      var by = 92 + b * 44;
      var pct = (probs[b] * 100).toFixed(1) + "%";
      var barW = Math.max(4, Math.round(probs[b] * 188));
      out += '<text x="480" y="' + by + '" font-size="11" font-weight="700" fill="' + cols[b] + '">' + words[b] + '</text>';
      out += '<text x="680" y="' + by + '" text-anchor="end" font-size="11" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + pct + '</text>';
      out += '<rect x="480" y="' + (by + 7) + '" width="200" height="14" rx="4" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
      out += '<rect x="480" y="' + (by + 7) + '" width="' + barW + '" height="14" rx="4" fill="' + cols[b] + '"/>';
    }
    out += '<text x="480" y="236" font-size="10.6" fill="' + (temp < 0.5 ? "#4ade80" : (temp > 1.5 ? "#f87171" : "#60a5fa")) + '" font-weight="600">' +
      (temp < 0.5 ? "Low T sharpens winner -> 99.9%" : (temp > 1.5 ? "High T flattens tail -> risky!" : "T=1.0 preserves raw exp odds")) +
      '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.softmax = {
    surfaceId: "dd_softmax",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Turning Contest Points Into Fair Pizza Slices",
    ahaLine: "Softmax subtracts max(z/T) for float stability, exponentiates temperature-scaled logits, and normalizes them into positive slices summing to 1.0.",
    initialData: { mode: "t10" },
    controls: [
      {
        id: "dd_sm_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Temperature",
        options: [
          { value: "t02", label: "T = 0.2 (Sharp)" },
          { value: "t10", label: "T = 1.0 (Neutral)" },
          { value: "t25", label: "T = 2.5 (Flat)" }
        ]
      }
    ],
    steps: [
      { title: "1. Scale logits by 1 / T", text: "Small T stretches gaps between logits; large T compresses gaps toward uniform slices." },
      { title: "2. Subtract max for stability", text: "Shifting every logit by max(z/T) keeps exponents <= 0 so float16 never overflows to inf/NaN." },
      { title: "3. Exponentiate & divide by sum", text: "exp() forces negative logits positive and turns differences into clean probabilities summing to 1.0." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "t10";
      if (mode === "t02") {
        return [
          { label: "Top ('New')", value: "99.9%", tone: "green" },
          { label: "Runner-up", value: "0.1%", tone: "blue" },
          { label: "Tail ('city')", value: "0.0%", tone: "base" },
          { label: "Best For", value: "JSON / SQL", tone: "green" }
        ];
      }
      if (mode === "t25") {
        return [
          { label: "Top ('New')", value: "54.6%", tone: "amber" },
          { label: "Runner-up", value: "30.0%", tone: "blue" },
          { label: "Tail ('city')", value: "15.4%", tone: "red" },
          { label: "Risk", value: "Off-topic drift", tone: "red" }
        ];
      }
      return [
        { label: "Top ('New')", value: "78.6%", tone: "green" },
        { label: "Runner-up", value: "17.5%", tone: "blue" },
        { label: "Tail ('city')", value: "3.9%", tone: "base" },
        { label: "Stability", value: "z - max(z)", tone: "green" }
      ];
    },
    components: ddComponents(
      "softmax",
      "Contest Scores to Pizza Slices",
      "exp((z_i - max) / T) / sum(exp)"
    ),
    renderSvg: renderSoftmax
  };

  /* ======================================================================
   * 6. KV CACHE: Sticky Notes Beside Recipe Book (No Cache vs KV Cache)
   * ====================================================================== */
  function renderKvCache(data) {
    var mode = (data && data.mode) || "cached";
    var isCached = mode === "cached";
    var out = svgOpen("KV cache sticky notes avoiding prompt recomputation per decoded token", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isCached ? "KV Cache ON: Sticky Notes Save Every Past K &amp; V" : "No KV Cache: Recomputing Tokens 1..49 Every Step!") +
      '</text>';
    out += pill(504, 13, 192, 24, isCached ? "Step #50: 1 token work" : "Step #50: 50x waste!", isCached ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)", isCached ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)", isCached ? "#4ade80" : "#f87171", 11);

    /* Left: Prompt Book & Sticky Notes */
    out += '<rect x="24" y="50" width="424" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="72" font-size="11" font-weight="700" fill="#e4e4e7">' + (isCached ? "PREFILL WRITES STICKY NOTES -> DECODE APPENDS 1" : "NO STICKY NOTES -> FULL RE-READ EACH WORD") + '</text>';

    /* Past Tokens Row */
    var pastCols = ["t1", "t2", "t3", "...", "t49"];
    for (var i = 0; i < pastCols.length; i++) {
      var px = 38 + i * 62;
      out += '<rect x="' + px + '" y="86" width="54" height="32" rx="6" fill="' + (isCached ? "#0d1613" : "#251417") + '" stroke="' + (isCached ? "#4ade80" : "#f87171") + '" stroke-width="1.1"/>';
      out += '<text x="' + (px + 27) + '" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#e4e4e7">' + pastCols[i] + '</text>';
      if (isCached) {
        out += '<rect x="' + (px + 4) + '" y="124" width="46" height="24" rx="4" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1"/>';
        out += '<text x="' + (px + 27) + '" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">K,V</text>';
      } else {
        out += '<text x="' + (px + 27) + '" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">Re-run!</text>';
      }
    }

    /* New Token t50 */
    var nx = 368;
    out += '<rect x="' + nx + '" y="86" width="64" height="32" rx="6" fill="rgba(96,165,250,0.18)" stroke="#60a5fa" stroke-width="1.5"/>';
    out += '<text x="' + (nx + 32) + '" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#60a5fa">t50 NEW</text>';
    out += '<rect x="' + (nx + 6) + '" y="124" width="52" height="24" rx="4" fill="rgba(96,165,250,0.18)" stroke="#60a5fa" stroke-width="1.2"/>';
    out += '<text x="' + (nx + 32) + '" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#93c5fd">+q,k,v</text>';

    /* Arrow from new token reading cached sticky notes */
    out += '<path d="M' + (nx + 6) + ',136 L342,136" stroke="' + (isCached ? "#4ade80" : "#f87171") + '" stroke-width="1.8"/>';
    out += '<rect x="38" y="164" width="394" height="70" rx="8" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="52" y="185" font-size="10.8" font-weight="700" fill="#fbbf24">VRAM Formula per request:</text>';
    out += '<text x="52" y="204" font-size="10.6" fill="#e4e4e7" font-family="' + MONO + '">2 * layers * kv_heads * head_dim * seq_len * 2B</text>';
    out += '<text x="52" y="222" font-size="10.5" fill="#4ade80">8B GQA (8 kv_heads) @ 16k ctx = 2.0 GB KV per user!</text>';

    /* Right: Prefix Caching & GQA Comparison */
    out += '<rect x="462" y="50" width="234" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="478" y="72" font-size="11" font-weight="700" fill="#e4e4e7">COST &amp; MEMORY LEVERS</text>';

    out += '<text x="478" y="98" font-size="10.8" fill="#a1a1aa">MHA (32 KV heads): 512 KB/tok</text>';
    out += '<rect x="478" y="106" width="198" height="12" rx="4" fill="#f87171" fill-opacity="0.7"/>';

    out += '<text x="478" y="140" font-size="10.8" fill="#4ade80" font-weight="600">GQA (8 KV heads): 128 KB/tok (4x less)</text>';
    out += '<rect x="478" y="148" width="50" height="12" rx="4" fill="#4ade80"/>';

    out += '<line x1="478" y1="176" x2="680" y2="176" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="478" y="196" font-size="10.8" font-weight="700" fill="#60a5fa">Prompt / Prefix Caching:</text>';
    out += '<text x="478" y="214" font-size="10.5" fill="#a1a1aa">Put static instructions first!</text>';
    out += '<text x="478" y="230" font-size="10.5" fill="#a1a1aa">Reuses KV blocks -&gt; 75-90% off.</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.kv_cache = {
    surfaceId: "dd_kv_cache",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Sticky Notes Beside a Recipe Book So You Never Re-Read Chapter 1",
    ahaLine: "KV Cache pins past Key and Value vectors in GPU VRAM so each new token computes only one projection instead of re-running the entire conversation, at a linear VRAM cost per token.",
    initialData: { mode: "cached" },
    controls: [
      {
        id: "dd_kv_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Cache State",
        options: [
          { value: "cached", label: "KV Cache ON" },
          { value: "nocache", label: "No Cache (Recompute)" }
        ]
      }
    ],
    steps: [
      { title: "1. Prefill populates K & V", text: "Reading the whole prompt in parallel fills every layer's K and V cache slots once." },
      { title: "2. Decode appends 1 token", text: "Each new word projects only (q_t, k_t, v_t), appends k_t/v_t, and reads cached history (no Q cache needed!)." },
      { title: "3. Size with GQA & prefixes", text: "VRAM = 2 * layers * kv_heads * dim * seq * 2B. Keep static prompt prefixes identical to hit 75-90% discounts." }
    ],
    metrics: function (data) {
      var isCached = ((data && data.mode) || "cached") === "cached";
      if (isCached) {
        return [
          { label: "Per-Step Work", value: "O(n) read", tone: "green" },
          { label: "Cached Tensors", value: "K and V only", tone: "blue" },
          { label: "8B GQA @ 16k", value: "2.0 GB / user", tone: "amber" },
          { label: "Prefix Reuse", value: "75-90% off", tone: "green" }
        ];
      }
      return [
        { label: "Per-Step Work", value: "O(n^2) recompute", tone: "red" },
        { label: "1000-tok Output", value: "500k projections!", tone: "red" },
        { label: "TPOT Latency", value: "Explodes fast", tone: "amber" },
        { label: "Fix", value: "Enable KV Cache", tone: "green" }
      ];
    },
    components: ddComponents(
      "kv_cache",
      "Sticky Notes (K,V) Beside Prompt Book",
      "Avoid recomputing past tokens while tracking linear VRAM growth"
    ),
    renderSvg: renderKvCache
  };

  /* ======================================================================
   * 7. PAGEDATTENTION: Hotel Room Blocks vs Empty 20-Room Suites
   * ====================================================================== */
  function renderPagedAttention(data) {
    var mode = (data && data.mode) || "paged";
    var isPaged = mode === "paged";
    var out = svgOpen("PagedAttention vLLM non-contiguous memory blocks vs wasted contiguous reservations", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isPaged ? "PagedAttention: Any Open 4-Token Room + Block Table" : "Contiguous Allocator: Huge Half-Empty Reserved Suites") +
      '</text>';
    out += pill(496, 13, 200, 24, isPaged ? "VRAM Waste: < 4%" : "VRAM Wasted: 78%!", isPaged ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)", isPaged ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)", isPaged ? "#4ade80" : "#f87171", 11);

    if (!isPaged) {
      /* Contiguous huge suites */
      out += '<rect x="24" y="52" width="446" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="38" y="72" font-size="10.8" font-weight="700" fill="#f87171">PRE-ALLOCATED MAX_LEN SUITES (8,192 TOKENS EACH)</text>';

      /* Suite A */
      out += '<text x="38" y="96" font-size="11" font-weight="700" fill="#60a5fa">Req A (used 320 / 8192)</text>';
      out += '<rect x="38" y="103" width="414" height="28" rx="5" fill="#1a1216" stroke="#f87171" stroke-dasharray="4 3" stroke-width="1.2"/>';
      out += '<rect x="38" y="103" width="42" height="28" rx="5" fill="#60a5fa"/>';
      out += '<text x="255" y="121" text-anchor="middle" font-size="10.5" fill="#f87171">96% EMPTY RESERVED VRAM (LOCKED!)</text>';

      /* Suite B */
      out += '<text x="38" y="154" font-size="11" font-weight="700" fill="#fbbf24">Req B (used 512 / 8192)</text>';
      out += '<rect x="38" y="161" width="414" height="28" rx="5" fill="#1a1216" stroke="#f87171" stroke-dasharray="4 3" stroke-width="1.2"/>';
      out += '<rect x="38" y="161" width="62" height="28" rx="5" fill="#fbbf24"/>';
      out += '<text x="268" y="179" text-anchor="middle" font-size="10.5" fill="#f87171">94% EMPTY RESERVED VRAM (LOCKED!)</text>';

      /* Req C blocked */
      out += '<rect x="38" y="206" width="414" height="32" rx="6" fill="rgba(248,113,113,0.12)" stroke="#f87171" stroke-width="1.2"/>';
      out += '<text x="245" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">Req C &amp; Req D BLOCKED IN QUEUE (OOM!)</text>';
    } else {
      /* Left: Block Tables */
      out += '<rect x="24" y="52" width="218" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
      out += '<text x="38" y="72" font-size="10.8" font-weight="700" fill="#e4e4e7">LOGICAL BLOCK TABLES</text>';

      out += '<rect x="38" y="84" width="190" height="46" rx="6" fill="#0d1017" stroke="#60a5fa" stroke-width="1"/>';
      out += '<text x="48" y="102" font-size="10.8" font-weight="700" fill="#60a5fa">Req A: [Sys#0] -&gt; [#2] -&gt; [#7]</text>';
      out += '<text x="48" y="120" font-size="10.5" fill="#a1a1aa">Shares Sys#0! Non-contiguous</text>';

      out += '<rect x="38" y="138" width="190" height="46" rx="6" fill="#0d1017" stroke="#fbbf24" stroke-width="1"/>';
      out += '<text x="48" y="156" font-size="10.8" font-weight="700" fill="#fbbf24">Req B: [Sys#0] -&gt; [#4] -&gt; [#9]</text>';
      out += '<text x="48" y="174" font-size="10.5" fill="#a1a1aa">Copy-on-Write on divergence</text>';

      out += '<rect x="38" y="192" width="190" height="46" rx="6" fill="#0d1017" stroke="#a78bfa" stroke-width="1"/>';
      out += '<text x="48" y="210" font-size="10.8" font-weight="700" fill="#a78bfa">Req C: [Sys#0] -&gt; [#5]</text>';
      out += '<text x="48" y="228" font-size="10.5" fill="#4ade80">Fits right in! 3x+ batch size</text>';

      /* Center: Physical Hotel Rooms Grid */
      out += '<rect x="254" y="52" width="216" height="198" rx="10" fill="#13161d" stroke="#4ade80" stroke-width="1.2"/>';
      out += '<text x="268" y="72" font-size="10.8" font-weight="700" fill="#4ade80">PHYSICAL VRAM ROOMS (16 tok)</text>';
      var rooms = [
        { id: "#0", owner: "SYS", col: "#4ade80" },
        { id: "#1", owner: "FREE", col: "#334155" },
        { id: "#2", owner: "ReqA", col: "#60a5fa" },
        { id: "#3", owner: "FREE", col: "#334155" },
        { id: "#4", owner: "ReqB", col: "#fbbf24" },
        { id: "#5", owner: "ReqC", col: "#a78bfa" },
        { id: "#6", owner: "FREE", col: "#334155" },
        { id: "#7", owner: "ReqA", col: "#60a5fa" },
        { id: "#8", owner: "FREE", col: "#334155" },
        { id: "#9", owner: "ReqB", col: "#fbbf24" },
        { id: "#10", owner: "FREE", col: "#334155" },
        { id: "#11", owner: "FREE", col: "#334155" }
      ];
      for (var r = 0; r < rooms.length; r++) {
        var colIdx = r % 3;
        var rowIdx = Math.floor(r / 3);
        var rx = 268 + colIdx * 64;
        var ry = 84 + rowIdx * 40;
        var rm = rooms[r];
        var isFree = rm.owner === "FREE";
        out += '<rect x="' + rx + '" y="' + ry + '" width="58" height="32" rx="5" fill="' + (isFree ? "#0d1017" : rm.col) + '" fill-opacity="' + (isFree ? "1" : "0.2") + '" stroke="' + rm.col + '" stroke-width="1.1"/>';
        out += '<text x="' + (rx + 29) + '" y="' + (ry + 14) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (isFree ? "#64748b" : rm.col) + '">' + rm.id + '</text>';
        out += '<text x="' + (rx + 29) + '" y="' + (ry + 27) + '" text-anchor="middle" font-size="10.5" fill="' + (isFree ? "#475569" : "#e4e4e7") + '">' + rm.owner + '</text>';
      }
    }

    /* Right Panel: Throughput Comparison */
    out += '<rect x="484" y="52" width="212" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="498" y="74" font-size="11" font-weight="700" fill="#e4e4e7">vLLM SERVING IMPACT</text>';
    out += '<text x="498" y="102" font-size="10.8" fill="#e4e4e7">1. Lazy room allocation</text>';
    out += '<text x="498" y="119" font-size="10.5" fill="#a1a1aa">Grab 1 block per 16 tokens only.</text>';
    out += '<text x="498" y="144" font-size="10.8" fill="#4ade80" font-weight="600">2. Prefix Copy-on-Write</text>';
    out += '<text x="498" y="161" font-size="10.5" fill="#a1a1aa">Shared system prompt = 1 copy.</text>';
    out += '<text x="498" y="186" font-size="10.8" fill="#60a5fa" font-weight="600">3. 2x-4x higher throughput</text>';
    out += '<text x="498" y="203" font-size="10.5" fill="#a1a1aa">Same GPU fits larger batches.</text>';
    out += '<text x="498" y="232" font-size="10.5" fill="#fbbf24">Watch KV usage % &lt; 95%!</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.pagedattention = {
    surfaceId: "dd_pagedattention",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Booking Open Single Hotel Rooms Instead of Holding Empty 20-Room Suites",
    ahaLine: "PagedAttention splits KV Cache into fixed 16-token pages mapped by a Block Table, slashing fragmentation below 4% and enabling prefix sharing across concurrent users.",
    initialData: { mode: "paged" },
    controls: [
      {
        id: "dd_pa_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Allocator",
        options: [
          { value: "paged", label: "PagedAttention (vLLM)" },
          { value: "contiguous", label: "Contiguous Suites" }
        ]
      }
    ],
    steps: [
      { title: "1. Kill max-length reservations", text: "Contiguous allocators reserve full max_seq_len per user, locking up 60-80% unused VRAM." },
      { title: "2. Map pages via Block Table", text: "Logical token blocks point to any free physical 16-token block in VRAM, allocated strictly on demand." },
      { title: "3. Share prefixes Copy-on-Write", text: "Requests sharing a system prompt point to the same physical blocks until their outputs diverge." }
    ],
    metrics: function (data) {
      var isPaged = ((data && data.mode) || "paged") === "paged";
      if (isPaged) {
        return [
          { label: "VRAM Waste", value: "< 4% (1 block)", tone: "green" },
          { label: "Shared Prefix", value: "1 physical copy", tone: "blue" },
          { label: "Throughput", value: "2x-4x higher", tone: "green" },
          { label: "Block Size", value: "16 tokens", tone: "base" }
        ];
      }
      return [
        { label: "VRAM Waste", value: "60-80% locked", tone: "red" },
        { label: "Shared Prefix", value: "Duplicated", tone: "amber" },
        { label: "Req C & D", value: "Queued / OOM", tone: "red" },
        { label: "Fix", value: "Use PagedAttention", tone: "green" }
      ];
    },
    components: ddComponents(
      "pagedattention",
      "Hotel Rooms vs Empty 20-Room Suites",
      "Non-contiguous KV pages + Block Table + Copy-on-Write"
    ),
    renderSvg: renderPagedAttention
  };

  /* ======================================================================
   * 8. QUANTIZATION: Precision Ruler (FP16 vs INT8 vs INT4)
   * ====================================================================== */
  function renderQuantization(data) {
    var mode = (data && data.mode) || "int4";
    var is16 = mode === "fp16";
    var is8 = mode === "int8";
    var is4 = mode === "int4";

    var out = svgOpen("Quantization precision ruler comparing FP16, INT8, and INT4 model size and decode speed", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Precision Ruler: ' +
      (is16 ? "FP16 (65,536 levels, 2B/wt)" : (is8 ? "INT8 (256 levels, 1B/wt)" : "INT4 AWQ (16 levels, 0.5B/wt)")) +
      '</text>';
    out += pill(500, 13, 196, 24, is16 ? "70B = 140 GB (2x 80G)" : (is8 ? "70B = 70 GB (1x 80G)" : "70B = 35 GB (1x 48G!)"), is16 ? "rgba(248,113,113,0.5)" : (is8 ? "rgba(96,165,250,0.5)" : "rgba(74,222,128,0.5)"), is16 ? "rgba(248,113,113,0.14)" : (is8 ? "rgba(96,165,250,0.14)" : "rgba(74,222,128,0.14)"), is16 ? "#f87171" : (is8 ? "#60a5fa" : "#4ade80"), 11);

    /* Top Left: Precision Ruler */
    out += '<rect x="24" y="52" width="424" height="104" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">NUMBER RULER GRID (ROUNDING STEPS PER GROUP-128 BLOCK)</text>';
    out += '<rect x="38" y="84" width="396" height="32" rx="4" fill="#0d1017" stroke="#475569" stroke-width="1"/>';

    var tickCount = is16 ? 48 : (is8 ? 24 : 8);
    var tickCol = is16 ? "#60a5fa" : (is8 ? "#fbbf24" : "#4ade80");
    for (var t = 0; t <= tickCount; t++) {
      var tx = 44 + (t / tickCount) * 384;
      var th = (t % 4 === 0) ? 18 : 10;
      out += '<line x1="' + tx.toFixed(1) + '" y1="84" x2="' + tx.toFixed(1) + '" y2="' + (84 + th) + '" stroke="' + tickCol + '" stroke-width="1.2"/>';
    }
    out += '<circle cx="246" cy="106" r="5" fill="#fbbf24"/>';
    out += '<text x="38" y="138" font-size="10.6" fill="#e4e4e7" font-family="' + MONO + '">q = round(w / scale) + zero_point   |   w_hat = (q - zp) * scale</text>';

    /* Bottom Left: Weight-Only Decode Bandwidth Explanation */
    out += '<rect x="24" y="168" width="424" height="86" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="38" y="189" font-size="11" font-weight="700" fill="#4ade80">WHY INT4 SPEEDS UP DECODE (~3x-4x)</text>';
    out += '<text x="38" y="209" font-size="10.6" fill="#e4e4e7">Decode must stream ALL weights from HBM VRAM once per output token.</text>';
    out += '<text x="38" y="227" font-size="10.6" fill="#a1a1aa">Moving 35 GB (INT4) vs 140 GB (FP16) cuts HBM wait 4x; AWQ protects 1% outliers.</text>';
    out += '<text x="38" y="244" font-size="10.5" fill="#fbbf24">Watch out: 7B models lose more accuracy at INT4 than 70B models.</text>';

    /* Right Panel: 70B VRAM Footprint Bars */
    out += '<rect x="462" y="52" width="234" height="202" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="478" y="74" font-size="11" font-weight="700" fill="#e4e4e7">70B MODEL WEIGHT FOOTPRINT</text>';

    var rows = [
      { lbl: "FP16 (140 GB)", w: 196, col: "#f87171", active: is16, note: "Needs 2x 80GB GPUs" },
      { lbl: "INT8 / FP8 (70 GB)", w: 98, col: "#60a5fa", active: is8, note: "Fits 1x 80GB (tight KV)" },
      { lbl: "INT4 AWQ (35 GB)", w: 49, col: "#4ade80", active: is4, note: "Fits 1x 48GB + fast KV!" }
    ];
    for (var r = 0; r < rows.length; r++) {
      var ry = 92 + r * 52;
      var rw = rows[r];
      out += '<text x="478" y="' + ry + '" font-size="10.8" font-weight="' + (rw.active ? "700" : "500") + '" fill="' + (rw.active ? rw.col : "#94a3b8") + '">' + rw.lbl + '</text>';
      out += '<rect x="478" y="' + (ry + 6) + '" width="198" height="14" rx="4" fill="#0d1017" stroke="' + (rw.active ? rw.col : "#282d3a") + '" stroke-width="1"/>';
      out += '<rect x="478" y="' + (ry + 6) + '" width="' + rw.w + '" height="14" rx="4" fill="' + rw.col + '" fill-opacity="' + (rw.active ? "0.95" : "0.3") + '"/>';
      out += '<text x="478" y="' + (ry + 33) + '" font-size="10.5" fill="#a1a1aa">' + rw.note + '</text>';
    }

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.quantization = {
    surfaceId: "dd_quantization",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Rounding 3.14159265 to 3.14 So Your Paint Notebook Stays Tiny and Fast",
    ahaLine: "Quantization compresses weights from 2 bytes (FP16) down to 1 byte (INT8/FP8) or 0.5 bytes (INT4), fitting 70B models onto 1 GPU and cutting decode memory-bandwidth stalls.",
    initialData: { mode: "int4" },
    controls: [
      {
        id: "dd_q_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Precision",
        options: [
          { value: "fp16", label: "FP16 (16-bit)" },
          { value: "int8", label: "INT8 / FP8 (8-bit)" },
          { value: "int4", label: "INT4 AWQ (4-bit)" }
        ]
      }
    ],
    steps: [
      { title: "1. Map floats to integer steps", text: "Affine mapping q = round(w / scale) + zero_point packs floats into 4-bit or 8-bit buckets per 128-weight group." },
      { title: "2. Protect outlier channels", text: "AWQ and GPTQ preserve ~1% salient weights using calibration data so accuracy barely budges on 70B models." },
      { title: "3. Slash decode HBM traffic", text: "Because decode streams all weights per token, 4x smaller weights cut HBM reads and boost tokens/sec." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "int4";
      if (mode === "fp16") {
        return [
          { label: "Bytes / Weight", value: "2.0 B", tone: "base" },
          { label: "70B Weights", value: "~140 GB", tone: "red" },
          { label: "GPUs Needed", value: "2x 80GB", tone: "amber" },
          { label: "Quality", value: "Baseline 100%", tone: "green" }
        ];
      }
      if (mode === "int8") {
        return [
          { label: "Bytes / Weight", value: "1.0 B", tone: "blue" },
          { label: "70B Weights", value: "~70 GB", tone: "blue" },
          { label: "GPUs Needed", value: "1x 80GB", tone: "green" },
          { label: "Quality", value: "~99.9% parity", tone: "green" }
        ];
      }
      return [
        { label: "Bytes / Weight", value: "0.5 B", tone: "green" },
        { label: "70B Weights", value: "~35 GB", tone: "green" },
        { label: "GPUs Needed", value: "1x 48GB L40S", tone: "green" },
        { label: "Decode Speed", value: "~3x faster HBM", tone: "blue" }
      ];
    },
    components: ddComponents(
      "quantization",
      "Precision Ruler: FP16 vs INT8 vs INT4",
      "Scale + zero-point mapping & decode memory-bandwidth economics"
    ),
    renderSvg: renderQuantization
  };

  /* ======================================================================
   * 9. FINE-TUNING VS RAG: Open Textbook vs Gym Muscle Memory
   * ====================================================================== */
  function renderFineTuningVsRag(data) {
    var mode = (data && data.mode) || "rag";
    var isRag = mode === "rag";
    var isFt = mode === "finetune";
    var isHyb = mode === "hybrid";

    var out = svgOpen("Fine-tuning vs RAG open book exam vs gym training decision visual", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
      (isRag ? "RAG: Open-Book Exam With Live Citations" : (isFt ? "Fine-Tuning (LoRA): Gym Practice for Format &amp; Tone" : "Hybrid: LoRA Form + Live RAG Textbook")) +
      '</text>';
    out += pill(498, 13, 198, 24, isRag ? "Fixes: Knowledge Gaps" : (isFt ? "Fixes: Behavior & Style" : "Fixes: Both + Small Model"), isRag ? "rgba(96,165,250,0.5)" : (isFt ? "rgba(251,191,36,0.5)" : "rgba(74,222,128,0.5)"), isRag ? "rgba(96,165,250,0.14)" : (isFt ? "rgba(251,191,36,0.14)" : "rgba(74,222,128,0.14)"), isRag ? "#60a5fa" : (isFt ? "#fbbf24" : "#4ade80"), 11);

    /* Left Card: Open Book (RAG) */
    out += '<rect x="24" y="52" width="212" height="198" rx="10" fill="#13161d" stroke="' + (isRag || isHyb ? "#60a5fa" : "#282d3a") + '" stroke-width="' + (isRag || isHyb ? "1.6" : "1") + '"/>';
    out += '<text x="130" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#60a5fa">OPEN BOOK (RAG)</text>';
    /* Open book icon */
    out += '<path d="M56,94 L126,102 L126,158 L56,150 Z" fill="#0d1017" stroke="#60a5fa" stroke-width="1.4"/>';
    out += '<path d="M204,94 L134,102 L134,158 L204,150 Z" fill="#0d1017" stroke="#60a5fa" stroke-width="1.4"/>';
    out += '<line x1="68" y1="112" x2="114" y2="117" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="68" y1="126" x2="114" y2="131" stroke="#4ade80" stroke-width="1.5"/>';
    out += '<line x1="146" y1="117" x2="192" y2="112" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="146" y1="131" x2="192" y2="126" stroke="#fbbf24" stroke-width="1.5"/>';
    out += '<text x="130" y="182" text-anchor="middle" font-size="10.8" font-weight="600" fill="#e4e4e7">Live changing facts</text>';
    out += '<text x="130" y="200" text-anchor="middle" font-size="10.5" fill="#4ade80">Exact [page 4] citations</text>';
    out += '<text x="130" y="218" text-anchor="middle" font-size="10.5" fill="#60a5fa">Tenant ACL pre-filtering</text>';
    out += '<text x="130" y="236" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Update docs in 2 sec</text>';

    /* Middle Card: Gym / LoRA Overlay (Fine-Tuning) */
    out += '<rect x="252" y="52" width="212" height="198" rx="10" fill="#13161d" stroke="' + (isFt || isHyb ? "#fbbf24" : "#282d3a") + '" stroke-width="' + (isFt || isHyb ? "1.6" : "1") + '"/>';
    out += '<text x="358" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24">GYM PRACTICE (LoRA)</text>';
    /* Dumbbell + LoRA overlay icon */
    out += '<rect x="302" y="114" width="112" height="10" rx="3" fill="#475569"/>';
    out += '<rect x="292" y="98" width="14" height="42" rx="4" fill="#fbbf24" fill-opacity="0.8"/>';
    out += '<rect x="308" y="104" width="10" height="30" rx="3" fill="#fbbf24" fill-opacity="0.5"/>';
    out += '<rect x="410" y="98" width="14" height="42" rx="4" fill="#fbbf24" fill-opacity="0.8"/>';
    out += '<rect x="398" y="104" width="10" height="30" rx="3" fill="#fbbf24" fill-opacity="0.5"/>';
    out += '<text x="358" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">W + (alpha/r) * B@A</text>';
    out += '<text x="358" y="182" text-anchor="middle" font-size="10.8" font-weight="600" fill="#e4e4e7">Consistent style &amp; JSON</text>';
    out += '<text x="358" y="200" text-anchor="middle" font-size="10.5" fill="#fbbf24">Replaces 3k-tok few-shots</text>';
    out += '<text x="358" y="218" text-anchor="middle" font-size="10.5" fill="#4ade80">8B acts like 70B on task</text>';
    out += '<text x="358" y="236" text-anchor="middle" font-size="10.5" fill="#f87171">Cannot enforce ACLs!</text>';

    /* Right Card: Decision Rule Matrix */
    out += '<rect x="480" y="52" width="216" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="496" y="74" font-size="11" font-weight="700" fill="#e4e4e7">WHEN TO PICK WHAT</text>';

    out += '<rect x="494" y="88" width="188" height="44" rx="6" fill="' + (isRag ? "rgba(96,165,250,0.14)" : "#0d1017") + '" stroke="' + (isRag ? "#60a5fa" : "#282d3a") + '" stroke-width="1"/>';
    out += '<text x="504" y="106" font-size="10.6" font-weight="700" fill="#60a5fa">Need fresh facts / ACLs?</text>';
    out += '<text x="504" y="123" font-size="10.5" fill="#a1a1aa">Pick RAG first (always).</text>';

    out += '<rect x="494" y="140" width="188" height="44" rx="6" fill="' + (isFt ? "rgba(251,191,36,0.14)" : "#0d1017") + '" stroke="' + (isFt ? "#fbbf24" : "#282d3a") + '" stroke-width="1"/>';
    out += '<text x="504" y="158" font-size="10.6" font-weight="700" fill="#fbbf24">Need format / small speed?</text>';
    out += '<text x="504" y="175" font-size="10.5" fill="#a1a1aa">Pick SFT / LoRA after evals.</text>';

    out += '<rect x="494" y="192" width="188" height="44" rx="6" fill="' + (isHyb ? "rgba(74,222,128,0.14)" : "#0d1017") + '" stroke="' + (isHyb ? "#4ade80" : "#282d3a") + '" stroke-width="1"/>';
    out += '<text x="504" y="210" font-size="10.6" font-weight="700" fill="#4ade80">Both format &amp; live truth?</text>';
    out += '<text x="504" y="227" font-size="10.5" fill="#a1a1aa">Hybrid: LoRA + RAG chunks.</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_DEEP_DIVE_VISUALS.fine_tuning_vs_rag = {
    surfaceId: "dd_fine_tuning_vs_rag",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "An Open Textbook (RAG) vs Months of Gym Form Practice (Fine-Tuning)",
    ahaLine: "Never fine-tune to memorize changing company facts or permissions: use RAG for fresh, cited, ACL-safe truth, and reserve LoRA fine-tuning for consistent behavior, format, or small-model speed.",
    initialData: { mode: "rag" },
    controls: [
      {
        id: "dd_ftrag_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Strategy",
        options: [
          { value: "rag", label: "RAG (Open Book)" },
          { value: "finetune", label: "Fine-Tune / LoRA" },
          { value: "hybrid", label: "Hybrid (Both)" }
        ]
      }
    ],
    steps: [
      { title: "1. Diagnose knowledge vs behavior", text: "Missing live prices, PDFs, or tenant docs = knowledge gap (RAG). Wrong tone, DSL, or schema = behavior gap (Fine-Tune)." },
      { title: "2. Why RAG stays mandatory for docs", text: "RAG enforces per-user ACLs via DB pre-filters, updates in seconds, and cites exact source pages." },
      { title: "3. Combine via Hybrid when scaling", text: "Distill long few-shot instructions into a fast 8B LoRA model, then feed live retrieved chunks at runtime." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "rag";
      if (mode === "finetune") {
        return [
          { label: "Best For", value: "Tone / JSON / DSL", tone: "amber" },
          { label: "Prompt Size", value: "Tiny (no few-shot)", tone: "green" },
          { label: "Live Facts", value: "Stale quickly!", tone: "red" },
          { label: "Tenant ACLs", value: "Not supported", tone: "red" }
        ];
      }
      if (mode === "hybrid") {
        return [
          { label: "Truth Source", value: "Pre-filtered RAG", tone: "blue" },
          { label: "Behavior", value: "LoRA weights", tone: "amber" },
          { label: "Citations", value: "Grounded", tone: "green" },
          { label: "Unit Cost", value: "8B-class speed", tone: "green" }
        ];
      }
      return [
        { label: "Best For", value: "Live docs & facts", tone: "blue" },
        { label: "Updates", value: "Instant re-index", tone: "green" },
        { label: "Tenant ACLs", value: "DB pre-filtered", tone: "green" },
        { label: "Citations", value: "Exact chunks", tone: "green" }
      ];
    },
    components: ddComponents(
      "fine_tuning_vs_rag",
      "Open Textbook (RAG) vs Gym Practice (LoRA)",
      "Separate live external knowledge from learned behavior"
    ),
    renderSvg: renderFineTuningVsRag
  };
})();
