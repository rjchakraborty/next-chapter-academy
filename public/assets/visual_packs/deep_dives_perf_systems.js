/* Next Chapter Deep Dive A2UI Visual Pack: Performance & Systems (9 Flagship Visuals)
 * Registers into window.NCA_DEEP_DIVE_VISUALS keyed by deep-dive slug.
 * Pure inline SVG, dark obsidian #09090d palette, >= 10.5px text, zero external URLs, zero em dashes.
 */
(function () {
  "use strict";

  window.NCA_DEEP_DIVE_VISUALS = window.NCA_DEEP_DIVE_VISUALS || {};

  var FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif";
  var BG = "#09090d";
  var PANEL = "#12151c";
  var SLATE = "#1a1d24";
  var SLATE2 = "#232833";
  var BORDER = "#2c3340";
  var TXT = "#e4e4e7";
  var MUTED = "#a1a1aa";
  var BLUE = "#60a5fa";
  var GREEN = "#4ade80";
  var AMBER = "#fbbf24";
  var RED = "#f87171";

  function svgShell(label, body) {
    return (
      '<svg viewBox="0 0 720 270" role="img" aria-label="' +
      label +
      '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;font-family:' +
      FONT +
      ';">' +
      '<rect width="720" height="270" rx="12" fill="' +
      BG +
      '"/>' +
      '<rect x="1" y="1" width="718" height="268" rx="11" fill="none" stroke="#1f2430" stroke-width="1"/>' +
      body +
      "</svg>"
    );
  }

  function pill(x, y, w, h, fill, stroke, text, textColor, fs) {
    var fontSize = fs || 11;
    var ty = Math.round(y + h / 2 + fontSize * 0.35);
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.round(h / 2) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + ty + '" text-anchor="middle" font-size="' + fontSize +
      '" font-weight="600" fill="' + textColor + '">' + text + "</text>"
    );
  }

  function topBar(leftText, badgeText, badgeFill, badgeStroke, badgeColor, badgeW) {
    var bw = badgeW || 184;
    return (
      '<text x="20" y="25" font-size="11.5" font-weight="600" fill="' + MUTED + '">' + leftText + "</text>" +
      pill(700 - bw, 10, bw, 22, badgeFill, badgeStroke, badgeText, badgeColor, 11)
    );
  }

  function footerPill(text, color) {
    return (
      '<rect x="18" y="236" width="684" height="24" rx="7" fill="#12151c" stroke="#252b36" stroke-width="1"/>' +
      '<text x="360" y="252" text-anchor="middle" font-size="11" font-weight="600" fill="' + (color || MUTED) + '">' + text + "</text>"
    );
  }

  /* ------------------------------------------------------------------ */
  /* 1. TTFT (Streaming Starter Timeline)                               */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.ttft = {
    surfaceId: "dd_ttft",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "The Starter Bread Clock: Parallel Prep + Instant SSE vs Sequential Waterfall",
    ahaLine: "TTFT covers everything before token 1 hits the screen; parallelize RAG I/O and stream right away so users never stare at an empty table.",
    initialData: { mode: "parallel_sse" },
    controls: [
      {
        id: "dd_ttft_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Pipeline Schedule",
        options: [
          { value: "parallel_sse", label: "Parallel + Prompt Cache (0.8s)" },
          { value: "waterfall", label: "Sequential Waterfall (5.0s)" }
        ]
      }
    ],
    steps: [
      {
        title: "Measure spans before guessing",
        text: "Split TTFT into embed, vector + BM25 search, rerank, and prefill so the true bottleneck shows up in logs."
      },
      {
        title: "Kill sequential I/O waterfalls",
        text: "Run dense search, BM25, and ACL checks concurrently with asyncio.gather instead of awaiting one by one."
      },
      {
        title: "Shrink prefill & flush SSE fast",
        text: "Send top-5 reranked chunks with a cached prefix and flush SSE headers immediately without proxy buffering."
      }
    ],
    metrics: function (data) {
      var fast = data.mode !== "waterfall";
      return fast
        ? [
            { label: "p95 TTFT", value: "820 ms", tone: "green" },
            { label: "RAG + ACL", value: "190 ms (parallel)", tone: "blue" },
            { label: "Prefill", value: "380 ms (cached)", tone: "green" },
            { label: "Diner Wait", value: "Starter arrives", tone: "base" }
          ]
        : [
            { label: "p95 TTFT", value: "4,950 ms", tone: "red" },
            { label: "RAG + ACL", value: "1,550 ms (serial)", tone: "amber" },
            { label: "Prefill", value: "2,500 ms (cold)", tone: "red" },
            { label: "Diner Wait", value: "Empty plate", tone: "red" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "The Starter Bread Clock: Parallel Prep + Instant SSE vs Sequential Waterfall", subtitle: "See how parallel retrieval and cached prefill collapse 5.0s dead air down to 0.8s TTFT." },
      { id: "scene", component: "IllustratedScene", svgKey: "ttft" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var fast = data.mode !== "waterfall";
      var hdr = topBar(
        "Streaming Starter Timeline (t = 0s to 5s)",
        fast ? "TTFT: 0.82s (Snappy)" : "TTFT: 4.95s (Dead Air)",
        fast ? "#0f2319" : "#271417",
        fast ? GREEN : RED,
        fast ? GREEN : RED,
        166
      );

      /* Left scene: Cafe table with warm starter vs empty plate */
      var leftCard =
        '<rect x="18" y="42" width="212" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + TXT + '">Table Experience</text>' +
        /* Table */
        '<rect x="52" y="152" width="144" height="10" rx="4" fill="#d4d4d8"/>' +
        '<line x1="124" y1="162" x2="124" y2="196" stroke="#64748b" stroke-width="5"/>' +
        '<line x1="92" y1="196" x2="156" y2="196" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';

      var dish;
      if (fast) {
        dish =
          /* Warm bread basket + steam */
          '<ellipse cx="124" cy="147" rx="30" ry="7" fill="#92400e" stroke="#f59e0b" stroke-width="1.2"/>' +
          '<ellipse cx="116" cy="141" rx="10" ry="6" fill="#fbbf24"/>' +
          '<ellipse cx="132" cy="142" rx="10" ry="6" fill="#f59e0b"/>' +
          '<path d="M114 130 Q109 120 116 112 M130 130 Q125 119 132 110" fill="none" stroke="' + GREEN + '" stroke-width="1.8" stroke-linecap="round"/>' +
          pill(48, 202, 152, 20, "#0f2319", GREEN, "Token 1 at 0.82s!", GREEN, 10.5);
      } else {
        dish =
          /* Empty plate + clock waiting */
          '<ellipse cx="124" cy="148" rx="30" ry="6" fill="#1e2430" stroke="#94a3b8" stroke-width="1.4"/>' +
          '<ellipse cx="124" cy="148" rx="18" ry="3.2" fill="none" stroke="#64748b" stroke-width="1"/>' +
          '<text x="124" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="' + RED + '">Still waiting...</text>' +
          pill(44, 202, 160, 20, "#271417", RED, "4.95s Blank Spinner", RED, 10.5);
      }

      /* Right panel: Span waterfall timeline */
      var rightCard =
        '<rect x="244" y="42" width="458" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="260" y="63" font-size="11.5" font-weight="700" fill="' + TXT + '">Backend Span Timeline</text>' +
        /* Time axis ticks */
        '<line x1="330" y1="196" x2="684" y2="196" stroke="#334155" stroke-width="1.2"/>' +
        '<text x="330" y="212" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">0s</text>' +
        '<text x="401" y="212" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">1s</text>' +
        '<text x="472" y="212" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">2s</text>' +
        '<text x="543" y="212" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">3s</text>' +
        '<text x="614" y="212" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">4s</text>' +
        '<text x="684" y="212" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">5s</text>';

      var bars;
      if (fast) {
        /* 70.8 px per sec from x=330 */
        bars =
          '<text x="260" y="92" font-size="11" fill="' + MUTED + '">RAG + ACL</text>' +
          '<rect x="330" y="79" width="16" height="16" rx="4" fill="#172554" stroke="' + BLUE + '"/>' +
          '<text x="354" y="92" font-size="10.5" font-weight="600" fill="' + BLUE + '">190ms (asyncio.gather)</text>' +
          '<text x="260" y="122" font-size="11" fill="' + MUTED + '">Rerank (5)</text>' +
          '<rect x="346" y="109" width="18" height="16" rx="4" fill="#2a210e" stroke="' + AMBER + '"/>' +
          '<text x="372" y="122" font-size="10.5" font-weight="600" fill="' + AMBER + '">250ms (trimmed)</text>' +
          '<text x="260" y="152" font-size="11" fill="' + MUTED + '">Prefill</text>' +
          '<rect x="364" y="139" width="27" height="16" rx="4" fill="#0f2319" stroke="' + GREEN + '"/>' +
          '<text x="398" y="152" font-size="10.5" font-weight="600" fill="' + GREEN + '">380ms (prefix cached)</text>' +
          '<line x1="391" y1="74" x2="391" y2="196" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="4 3"/>' +
          pill(402, 166, 174, 22, "#0f2319", GREEN, "First SSE Token @ 0.82s", GREEN, 10.5);
      } else {
        bars =
          '<text x="260" y="92" font-size="11" fill="' + MUTED + '">Rewrite</text>' +
          '<rect x="330" y="79" width="78" height="15" rx="4" fill="#2a210e" stroke="' + AMBER + '"/>' +
          '<text x="416" y="91" font-size="10.5" fill="' + AMBER + '">1.10s</text>' +
          '<text x="260" y="118" font-size="11" fill="' + MUTED + '">Vector+BM25</text>' +
          '<rect x="408" y="105" width="32" height="15" rx="4" fill="#172554" stroke="' + BLUE + '"/>' +
          '<text x="448" y="117" font-size="10.5" fill="' + BLUE + '">0.45s serial</text>' +
          '<text x="260" y="144" font-size="11" fill="' + MUTED + '">Rerank (30)</text>' +
          '<rect x="440" y="131" width="64" height="15" rx="4" fill="#2a210e" stroke="' + AMBER + '"/>' +
          '<text x="512" y="143" font-size="10.5" fill="' + AMBER + '">0.90s</text>' +
          '<text x="260" y="170" font-size="11" fill="' + MUTED + '">Cold Prefill</text>' +
          '<rect x="504" y="157" width="177" height="15" rx="4" fill="#271417" stroke="' + RED + '"/>' +
          '<text x="592" y="169" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + RED + '">2.50s (12k tokens)</text>' +
          '<line x1="681" y1="74" x2="681" y2="196" stroke="' + RED + '" stroke-width="2" stroke-dasharray="4 3"/>';
      }

      var foot = footerPill(
        fast
          ? "Token 1 lands in 0.82s, then TPOT keeps words flowing smoothly over SSE."
          : "Waterfall waits add linearly: 1.1s + 0.45s + 0.9s + 2.5s = 4.95s before word 1.",
        fast ? GREEN : RED
      );

      return svgShell("TTFT parallel timeline vs waterfall", hdr + leftCard + dish + rightCard + bars + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 2. PROMPT CACHING (Line-1 Timestamp Bust vs 90% Hit)               */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.prompt_caching = {
    surfaceId: "dd_prompt_caching",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Photocopying the Shared Textbook: Line-1 Timestamp Bust vs Tail Placement",
    ahaLine: "Prefix caching matches strictly from token 0; one dynamic timestamp on line 1 forces the GPU to recompute all 6,500 static tokens.",
    initialData: { layout: "tail_ts" },
    controls: [
      {
        id: "dd_pc_layout",
        kind: "toggle",
        bind: "/layout",
        label: "Timestamp Placement",
        options: [
          { value: "tail_ts", label: "Static Prefix First (90% Cache Hit)" },
          { value: "line1_ts", label: "UTC Timestamp on Line 1 (0% Hit)" }
        ]
      }
    ],
    steps: [
      {
        title: "Causal attention depends left-to-right",
        text: "Token N's KV tensors depend on every token before it (0 to N-1), so caches only match continuous prefixes."
      },
      {
        title: "Put dynamic fields at the very end",
        text: "Keep system rules, sorted tool JSON, and shared docs first; put timestamps, request IDs, and user queries last."
      },
      {
        title: "Verify cache_read_input_tokens",
        text: "Check provider usage logs in production; zero cache reads means a hidden dynamic string leaked into the prefix."
      }
    ],
    metrics: function (data) {
      var good = data.layout !== "line1_ts";
      return good
        ? [
            { label: "Prefix Hit", value: "6,500 / 8,000 tok", tone: "green" },
            { label: "Cache Discount", value: "90% on prefix", tone: "green" },
            { label: "Monthly Bill (1M)", value: "$6,450", tone: "blue" },
            { label: "Prefill Load", value: "Tail only", tone: "base" }
          ]
        : [
            { label: "Prefix Hit", value: "0 / 8,000 tok", tone: "red" },
            { label: "Cache Discount", value: "0% (busted!)", tone: "red" },
            { label: "Monthly Bill (1M)", value: "$24,000", tone: "red" },
            { label: "Prefill Load", value: "Full 8k cold", tone: "amber" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Photocopying the Shared Textbook: Line-1 Timestamp Bust vs Tail Placement", subtitle: "Compare putting a changing UTC clock at token 0 versus moving it after static rules and tool schemas." },
      { id: "scene", component: "IllustratedScene", svgKey: "prompt_caching" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var good = data.layout !== "line1_ts";
      var hdr = topBar(
        "Token-0 Prefix Cache Inspector (8,000 input tokens)",
        good ? "KV Cache Hit: 81% of prompt" : "Cache Busted at Token 0!",
        good ? "#0f2319" : "#271417",
        good ? GREEN : RED,
        good ? GREEN : RED,
        196
      );

      /* Prompt strip blocks */
      var frame =
        '<rect x="18" y="42" width="684" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="34" y="64" font-size="11.5" font-weight="700" fill="' + TXT + '">Prompt Token Order (Left to Right)</text>';

      var blocks;
      if (good) {
        blocks =
          /* Block 1: System rules (green cached) */
          '<rect x="34" y="78" width="168" height="72" rx="8" fill="#0f2319" stroke="' + GREEN + '" stroke-width="1.5"/>' +
          '<text x="118" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + GREEN + '">1. System Rules</text>' +
          '<text x="118" y="120" text-anchor="middle" font-size="10.5" fill="' + TXT + '">2,500 tokens</text>' +
          '<text x="118" y="138" text-anchor="middle" font-size="10.5" fill="' + GREEN + '">KV HIT ($0.30/M)</text>' +
          /* Block 2: Tools (green cached) */
          '<rect x="212" y="78" width="168" height="72" rx="8" fill="#0f2319" stroke="' + GREEN + '" stroke-width="1.5"/>' +
          '<text x="296" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + GREEN + '">2. Sorted Tools</text>' +
          '<text x="296" y="120" text-anchor="middle" font-size="10.5" fill="' + TXT + '">2,000 tokens</text>' +
          '<text x="296" y="138" text-anchor="middle" font-size="10.5" fill="' + GREEN + '">KV HIT ($0.30/M)</text>' +
          /* Block 3: Docs (green cached) */
          '<rect x="390" y="78" width="152" height="72" rx="8" fill="#0f2319" stroke="' + GREEN + '" stroke-width="1.5"/>' +
          '<text x="466" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + GREEN + '">3. Shared Docs</text>' +
          '<text x="466" y="120" text-anchor="middle" font-size="10.5" fill="' + TXT + '">2,000 tokens</text>' +
          '<text x="466" y="138" text-anchor="middle" font-size="10.5" fill="' + GREEN + '">KV HIT ($0.30/M)</text>' +
          /* Block 4: Dynamic tail (blue fresh) */
          '<rect x="552" y="78" width="134" height="72" rx="8" fill="#172554" stroke="' + BLUE + '" stroke-width="1.5"/>' +
          '<text x="619" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + BLUE + '">4. UTC + Query</text>' +
          '<text x="619" y="120" text-anchor="middle" font-size="10.5" fill="' + TXT + '">1,500 tokens</text>' +
          '<text x="619" y="138" text-anchor="middle" font-size="10.5" fill="' + BLUE + '">FRESH ($3.00/M)</text>' +
          /* Bracket under cached prefix */
          '<path d="M34 162 L34 170 L542 170 L542 162" fill="none" stroke="' + GREEN + '" stroke-width="1.6"/>' +
          pill(174, 178, 228, 24, "#0f2319", GREEN, "Shared Prefix Reused Across All Users", GREEN, 10.5) +
          pill(552, 178, 134, 24, "#172554", BLUE, "$6,450 / mo", BLUE, 11);
      } else {
        blocks =
          /* Block 1: Dynamic UTC on line 1 (amber/red trigger) */
          '<rect x="34" y="78" width="128" height="72" rx="8" fill="#271417" stroke="' + RED + '" stroke-width="1.8"/>' +
          '<text x="98" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="' + RED + '">1. UTC Timestamp</text>' +
          '<text x="98" y="118" text-anchor="middle" font-size="10.5" fill="' + AMBER + '">12:01:04.219Z</text>' +
          '<text x="98" y="138" text-anchor="middle" font-size="10.5" fill="' + RED + '">1-BYTE MISMATCH</text>' +
          /* Downstream blocks all invalidated red */
          '<rect x="172" y="78" width="164" height="72" rx="8" fill="#271417" stroke="' + RED + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<text x="254" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + RED + '">2. System Rules</text>' +
          '<text x="254" y="120" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">2,500 tokens</text>' +
          '<text x="254" y="138" text-anchor="middle" font-size="10.5" fill="' + RED + '">MISS ($3.00/M)</text>' +
          '<rect x="346" y="78" width="164" height="72" rx="8" fill="#271417" stroke="' + RED + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<text x="428" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + RED + '">3. Sorted Tools</text>' +
          '<text x="428" y="120" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">2,000 tokens</text>' +
          '<text x="428" y="138" text-anchor="middle" font-size="10.5" fill="' + RED + '">MISS ($3.00/M)</text>' +
          '<rect x="520" y="78" width="166" height="72" rx="8" fill="#271417" stroke="' + RED + '" stroke-width="1.2" stroke-dasharray="4 3"/>' +
          '<text x="603" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + RED + '">4. Docs + Query</text>' +
          '<text x="603" y="120" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">3,500 tokens</text>' +
          '<text x="603" y="138" text-anchor="middle" font-size="10.5" fill="' + RED + '">MISS ($3.00/M)</text>' +
          '<path d="M98 154 L98 170 L686 170 L686 162" fill="none" stroke="' + RED + '" stroke-width="1.6"/>' +
          pill(110, 178, 390, 24, "#271417", RED, "Line-1 Change Invalidates Every Downstream Token!", RED, 10.5) +
          pill(530, 178, 156, 24, "#271417", RED, "$24,000 / mo", RED, 11);
      }

      var foot = footerPill(
        good
          ? "Moving UTC timestamp to the user tail preserves 6,500 cached prefix tokens and saves $17,550/mo."
          : "Even 1 changing character at line 1 alters all downstream causal KV tensors -> 0% cache hit.",
        good ? GREEN : RED
      );

      return svgShell("Prompt caching line 1 timestamp vs tail", hdr + frame + blocks + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 3. SSE (Split TCP Packet Stitching Buffer)                         */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.sse = {
    surfaceId: "dd_sse",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Stitching Split Postcards in a Mail Tray Before Reading",
    ahaLine: "TCP delivers an unframed byte stream, not clean SSE lines; always buffer chunks and split on blank lines (\\n\\n) before JSON.parse.",
    initialData: { parser: "buffered" },
    controls: [
      {
        id: "dd_sse_parser",
        kind: "toggle",
        bind: "/parser",
        label: "Client Reader",
        options: [
          { value: "buffered", label: "Stateful \\n\\n Buffer (Clean)" },
          { value: "naive", label: "Naive JSON.parse(chunk) (Crash)" }
        ]
      }
    ],
    steps: [
      {
        title: "TCP ignores JSON boundaries",
        text: "One SSE frame can arrive split across two reader.read() calls, or three events can arrive glued inside one packet."
      },
      {
        title: "Accumulate and keep the tail",
        text: "Append decoded UTF-8 (with stream: true) into a buffer, split on \\n\\n, and store frames.pop() back as the partial tail."
      },
      {
        title: "Handle heartbeats and [DONE]",
        text: "Ignore ': keepalive' comments sent for proxy idle timeouts and stop cleanly on 'data: [DONE]' or 'event: error'."
      }
    ],
    metrics: function (data) {
      var safe = data.parser !== "naive";
      return safe
        ? [
            { label: "Packet 1 Tail", value: "Held in buffer", tone: "amber" },
            { label: "After Packet 2", value: "2 clean JSONs", tone: "green" },
            { label: "UTF-8 Split", value: "stream: true OK", tone: "blue" },
            { label: "Parse Errors", value: "0", tone: "green" }
          ]
        : [
            { label: "Packet 1 Parse", value: "SyntaxError!", tone: "red" },
            { label: "Partial Fragment", value: "data: {\"del", tone: "red" },
            { label: "Stream Fate", value: "Aborted mid-reply", tone: "red" },
            { label: "Parse Errors", value: "Crashes on MTU split", tone: "red" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Stitching Split Postcards in a Mail Tray Before Reading", subtitle: "See why splitting TCP packets on \\n\\n boundaries prevents mid-stream JSON crashes." },
      { id: "scene", component: "IllustratedScene", svgKey: "sse" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var safe = data.parser !== "naive";
      var hdr = topBar(
        "TCP Byte Stream -> SSE Frame Stitching",
        safe ? "Buffer Stitched Cleanly" : "Unterminated JSON Crash!",
        safe ? "#0f2319" : "#271417",
        safe ? GREEN : RED,
        safe ? GREEN : RED,
        178
      );

      /* Left: Incoming TCP Packets */
      var pkts =
        '<rect x="18" y="42" width="234" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="34" y="63" font-size="11.5" font-weight="700" fill="' + TXT + '">Incoming TCP Packets</text>' +
        /* Packet 1 */
        '<rect x="30" y="76" width="210" height="62" rx="8" fill="' + SLATE + '" stroke="' + AMBER + '" stroke-width="1.3"/>' +
        '<text x="42" y="95" font-size="10.5" font-weight="700" fill="' + AMBER + '">TCP Chunk #1 (split mid-word!)</text>' +
        '<text x="42" y="114" font-size="10.5" fill="' + TXT + '">data: {"t":"Hi"}\\n\\n</text>' +
        '<text x="42" y="130" font-size="10.5" fill="' + RED + '">data: {"del   &lt;-- incomplete!</text>' +
        /* Packet 2 */
        '<rect x="30" y="150" width="210" height="62" rx="8" fill="' + SLATE + '" stroke="' + BLUE + '" stroke-width="1.3"/>' +
        '<text x="42" y="169" font-size="10.5" font-weight="700" fill="' + BLUE + '">TCP Chunk #2 (finishes frame)</text>' +
        '<text x="42" y="188" font-size="10.5" fill="' + GREEN + '">ta":" world"}\\n\\n</text>' +
        '<text x="42" y="204" font-size="10.5" fill="' + MUTED + '">data: [DONE]\\n\\n</text>';

      /* Arrows to middle */
      var arrows =
        '<line x1="252" y1="107" x2="274" y2="107" stroke="' + AMBER + '" stroke-width="2"/>' +
        '<line x1="252" y1="181" x2="274" y2="181" stroke="' + BLUE + '" stroke-width="2"/>';

      /* Middle + Right: Buffer Tray vs Naive Crash */
      var right;
      if (safe) {
        right =
          '<rect x="276" y="42" width="218" height="184" rx="10" fill="' + PANEL + '" stroke="' + GREEN + '" stroke-width="1.3"/>' +
          '<text x="385" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + GREEN + '">Stitching Mail Tray</text>' +
          '<rect x="290" y="78" width="190" height="54" rx="7" fill="' + SLATE2 + '" stroke="' + BORDER + '"/>' +
          '<text x="300" y="97" font-size="10.5" font-weight="600" fill="' + AMBER + '">Step 1: Hold tail in buffer</text>' +
          '<text x="300" y="116" font-size="10.5" fill="' + TXT + '">buffer = \'data: {"del\'</text>' +
          '<rect x="290" y="144" width="190" height="68" rx="7" fill="#0f2319" stroke="' + GREEN + '"/>' +
          '<text x="300" y="164" font-size="10.5" font-weight="600" fill="' + GREEN + '">Step 2: Chunk #2 arrives</text>' +
          '<text x="300" y="182" font-size="10.5" fill="' + TXT + '">data: {"delta":" world"}</text>' +
          '<text x="300" y="199" font-size="10.5" fill="' + GREEN + '">Split on \\n\\n -&gt; Valid!</text>' +
          /* Output tokens */
          '<line x1="494" y1="134" x2="514" y2="134" stroke="' + GREEN + '" stroke-width="2"/>' +
          '<rect x="516" y="42" width="186" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
          '<text x="609" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + TXT + '">Rendered UI</text>' +
          pill(534, 86, 150, 28, "#0f2319", GREEN, "Token 1: \"Hi\"", GREEN, 11) +
          pill(534, 126, 150, 28, "#0f2319", GREEN, "Token 2: \" world\"", GREEN, 11) +
          pill(534, 166, 150, 28, "#172554", BLUE, "[DONE] Clean Close", BLUE, 11);
      } else {
        right =
          '<rect x="276" y="42" width="426" height="184" rx="10" fill="' + PANEL + '" stroke="' + RED + '" stroke-width="1.4"/>' +
          '<text x="489" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="' + RED + '">Naive JSON.parse(chunk) Fails Immediately</text>' +
          '<rect x="298" y="84" width="382" height="58" rx="8" fill="#271417" stroke="' + RED + '"/>' +
          '<text x="314" y="106" font-size="11" font-weight="600" fill="' + TXT + '">JSON.parse(\'{"del\')  // from Chunk #1 tail</text>' +
          '<text x="314" y="128" font-size="11" font-weight="700" fill="' + RED + '">SyntaxError: Unterminated string in JSON at position 5</text>' +
          pill(334, 164, 310, 32, "#271417", RED, "Stream Crashes Halfway Through Answer!", RED, 11);
      }

      var foot = footerPill(
        safe
          ? "buffer.split(/\\r?\\n\\r?\\n/) + buffer = frames.pop() handles arbitrary TCP splits and merges."
          : "Works in localhost where 1 line = 1 packet, then blows up in production when MTU splits JSON.",
        safe ? GREEN : RED
      );

      return svgShell("SSE TCP packet stitching buffer", hdr + pkts + arrows + right + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 4. TOKEN BUCKET (Lazy Clock-Math Water Tank)                       */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.token_bucket = {
    surfaceId: "dd_token_bucket",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "The Lazy Water Tank: Clock-Diff Refills Without Background Timers",
    ahaLine: "A token bucket needs zero background timers: store just (tokens, last_ts) and compute elapsed x rate whenever a request arrives.",
    initialData: { step: "burst" },
    controls: [
      {
        id: "dd_tb_step",
        kind: "toggle",
        bind: "/step",
        label: "Traffic Arrival",
        options: [
          { value: "burst", label: "t=0.0s: 15-Req Burst (Allowed)" },
          { value: "throttle", label: "t=0.2s: 10 More Reqs (8th Waits)" }
        ]
      }
    ],
    steps: [
      {
        title: "Refill lazily using clock diff",
        text: "On arrival, add (now - last_ts) x refill_rate capped at max capacity. Use time.monotonic() so NTP jumps never go negative."
      },
      {
        title: "Absorb bursts safely",
        text: "A full 20-token tank lets 15 simultaneous requests pass immediately without smoothing away healthy short bursts."
      },
      {
        title: "Compute exact wait time",
        text: "When tokens fall below cost, sleep (cost - tokens) / rate outside any lock, or return 429 with Retry-After."
      }
    ],
    metrics: function (data) {
      var burst = data.step !== "throttle";
      return burst
        ? [
            { label: "Bucket Tank", value: "20 -> 5 tokens", tone: "green" },
            { label: "Refill Rate", value: "10 tok / sec", tone: "blue" },
            { label: "Burst Result", value: "15 / 15 Allowed", tone: "green" },
            { label: "Background Threads", value: "0 (Lazy math)", tone: "base" }
          ]
        : [
            { label: "Lazy Refill (+0.2s)", value: "5 + 2 = 7 tok", tone: "blue" },
            { label: "10 Reqs Arrive", value: "7 pass, 3 queued", tone: "amber" },
            { label: "Deficit Wait", value: "0.10s to 0.30s", tone: "amber" },
            { label: "Clock Source", value: "time.monotonic()", tone: "base" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "The Lazy Water Tank: Clock-Diff Refills Without Background Timers", subtitle: "Capacity = 20 tokens, steady refill = 10/sec. Watch lazy timestamp arithmetic handle bursts and throttling." },
      { id: "scene", component: "IllustratedScene", svgKey: "token_bucket" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var burst = data.step !== "throttle";
      var hdr = topBar(
        "Token Bucket (cap = 20, rate = 10/sec)",
        burst ? "t=0.0s: 15 Allowed, 5 Left" : "t=0.2s: +2 Refilled, 3 Throttled",
        burst ? "#0f2319" : "#2a210e",
        burst ? GREEN : AMBER,
        burst ? GREEN : AMBER,
        214
      );

      /* Left: Glass Water Tank */
      var waterH = burst ? 36 : 50; /* out of 140 max */
      var waterY = 206 - waterH;
      var tank =
        '<rect x="24" y="42" width="214" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="131" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + TXT + '">Token Tank (max 20)</text>' +
        /* Glass container x=76..186, y=68..208 (h=140) */
        '<rect x="76" y="68" width="110" height="140" rx="8" fill="#0d121b" stroke="#64748b" stroke-width="2"/>' +
        '<rect x="78" y="' + waterY + '" width="106" height="' + waterH + '" rx="6" fill="' + (burst ? "#1e3a8a" : "#14532d") + '" opacity="0.85"/>' +
        '<line x1="76" y1="' + waterY + '" x2="186" y2="' + waterY + '" stroke="' + (burst ? BLUE : GREEN) + '" stroke-width="2"/>' +
        /* Tick marks */
        '<text x="68" y="75" text-anchor="end" font-size="10.5" fill="' + MUTED + '">20</text>' +
        '<text x="68" y="140" text-anchor="end" font-size="10.5" fill="' + MUTED + '">10</text>' +
        '<text x="68" y="206" text-anchor="end" font-size="10.5" fill="' + MUTED + '">0</text>' +
        '<text x="131" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="' + TXT + '">' +
        (burst ? "5.0 left" : "7.0 -> 0") + "</text>";

      /* Right: Clock Math & Request Gate */
      var math =
        '<rect x="252" y="42" width="450" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="270" y="64" font-size="11.5" font-weight="700" fill="' + TXT + '">Lazy Clock Arithmetic (No Background Timer)</text>';

      if (burst) {
        math +=
          '<rect x="270" y="78" width="414" height="54" rx="8" fill="' + SLATE + '" stroke="' + BLUE + '"/>' +
          '<text x="284" y="99" font-size="11" font-weight="600" fill="' + BLUE + '">1. elapsed = now - last_ts = 0.0s -&gt; tokens = 20.0</text>' +
          '<text x="284" y="119" font-size="11" fill="' + TXT + '">2. 15 requests arrive -&gt; 20.0 - 15.0 = 5.0 tokens left</text>' +
          pill(270, 148, 200, 32, "#0f2319", GREEN, "15 Requests Pass Immediately", GREEN, 11) +
          pill(484, 148, 200, 32, SLATE2, BORDER, "last_ts = 0.0s saved", MUTED, 11) +
          '<text x="270" y="206" font-size="11" fill="' + MUTED + '">Burst absorbs traffic spikes cleanly without rejecting healthy bursts.</text>';
      } else {
        math +=
          '<rect x="270" y="76" width="414" height="62" rx="8" fill="' + SLATE + '" stroke="' + AMBER + '"/>' +
          '<text x="284" y="96" font-size="11" font-weight="600" fill="' + GREEN + '">1. +0.2s elapsed: refill = 0.2 x 10 = +2.0 -&gt; 7.0 tokens</text>' +
          '<text x="284" y="115" font-size="11" fill="' + TXT + '">2. 10 requests arrive: first 7 drain tank to 0.0</text>' +
          '<text x="284" y="131" font-size="11" font-weight="600" fill="' + AMBER + '">3. 8th sees deficit 1.0 -&gt; wait = 1.0 / 10 = 0.10s</text>' +
          pill(270, 150, 196, 30, "#0f2319", GREEN, "7 Pass Now", GREEN, 11) +
          pill(480, 150, 204, 30, "#271417", RED, "3 Wait / Retry-After 0.1s", RED, 11) +
          '<text x="270" y="206" font-size="11" fill="' + MUTED + '">In Redis multi-pod clusters, run refill+deduct inside an atomic Lua script.</text>';
      }

      var foot = footerPill(
        burst
          ? "Two floats (tokens, last_ts) replace thousands of per-user timer threads."
          : "Release asyncio.Lock BEFORE calling await asyncio.sleep(wait_s) so peers are not starved.",
        burst ? GREEN : AMBER
      );

      return svgShell("Token bucket lazy clock math tank", hdr + tank + math + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 5. EVENT LOOP (Single Bartender vs Blocking Loop)                  */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.event_loop = {
    surfaceId: "dd_event_loop",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "One Fast Bartender vs Grinding Coffee Beans in the Middle of Rush Hour",
    ahaLine: "One Event Loop thread serves thousands of open sockets by handing I/O waits to the OS kernel, unless sync CPU work freezes the bartender.",
    initialData: { handler: "async_nonblock" },
    controls: [
      {
        id: "dd_el_mode",
        kind: "toggle",
        bind: "/handler",
        label: "Handler Behavior",
        options: [
          { value: "async_nonblock", label: "Async I/O + Worker Pool (<10ms Lag)" },
          { value: "sync_block", label: "250ms Sync CPU Block (Frozen!)" }
        ]
      }
    ],
    steps: [
      {
        title: "OS kernel handles socket waiting",
        text: "epoll (Linux) and kqueue (macOS) watch thousands of open sockets while the single JS or asyncio thread only runs quick callbacks."
      },
      {
        title: "Microtasks drain before next I/O tick",
        text: "In Node.js, process.nextTick and Promise.then() drain completely after each turn; recursive Promises can starve timers and I/O."
      },
      {
        title: "Offload heavy CPU off the loop",
        text: "Move bcrypt, multi-MB JSON.parse, PDF parsing, or sync crypto into Worker Threads or ProcessPoolExecutor."
      }
    ],
    metrics: function (data) {
      var healthy = data.handler !== "sync_block";
      return healthy
        ? [
            { label: "Event Loop Lag", value: "4 ms (p99)", tone: "green" },
            { label: "Open Connections", value: "4,500 sockets", tone: "blue" },
            { label: "/healthz Probe", value: "2 ms OK", tone: "green" },
            { label: "Throughput", value: "High (I/O overlap)", tone: "base" }
          ]
        : [
            { label: "Event Loop Lag", value: "260 ms+ (Stalled)", tone: "red" },
            { label: "Max Throughput", value: "4 req/sec cap!", tone: "red" },
            { label: "/healthz Probe", value: "Times out!", tone: "red" },
            { label: "Other 7 CPU Cores", value: "Idle (0%)", tone: "amber" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "One Fast Bartender vs Grinding Coffee Beans in the Middle of Rush Hour", subtitle: "Watch how one sync CPU function freezes every unrelated SSE stream and /healthz check." },
      { id: "scene", component: "IllustratedScene", svgKey: "event_loop" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var healthy = data.handler !== "sync_block";
      var hdr = topBar(
        "Single-Thread Event Loop (epoll / libuv)",
        healthy ? "Loop Lag: 4ms (Flowing)" : "Loop Blocked 250ms!",
        healthy ? "#0f2319" : "#271417",
        healthy ? GREEN : RED,
        healthy ? GREEN : RED,
        172
      );

      /* Left: Bartender / Loop Thread */
      var bart =
        '<rect x="18" y="42" width="232" height="184" rx="10" fill="' + PANEL + '" stroke="' + (healthy ? GREEN : RED) + '" stroke-width="1.3"/>' +
        '<text x="134" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + TXT + '">1 Event Loop Thread</text>' +
        /* Bartender avatar */
        '<circle cx="134" cy="100" r="18" fill="#d6c2a8"/>' +
        '<circle cx="128" cy="98" r="2" fill="#111827"/>' +
        '<circle cx="140" cy="98" r="2" fill="#111827"/>' +
        (healthy
          ? '<path d="M127 107 Q134 113 141 107" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>'
          : '<path d="M127 110 Q134 105 141 110" fill="none" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>') +
        '<path d="M104 152 C104 126 118 122 134 122 C150 122 164 126 164 152 Z" fill="' + (healthy ? "#1e3a8a" : "#7f1d1d") + '" stroke="#475569"/>' +
        /* Counter */
        '<rect x="34" y="152" width="200" height="12" rx="4" fill="#334155"/>' +
        pill(
          38,
          178,
          192,
          30,
          healthy ? "#0f2319" : "#271417",
          healthy ? GREEN : RED,
          healthy ? "Takes Orders in 1ms!" : "Grinding Beans (250ms!)",
          healthy ? GREEN : RED,
          11
        );

      /* Right: Waiting Guests / Sockets & Kernel/Worker Offload */
      var guests =
        '<rect x="264" y="42" width="438" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="282" y="63" font-size="11.5" font-weight="700" fill="' + TXT + '">Concurrent Connections &amp; Background Offload</text>';

      var rows = [
        { y: 80, name: "SSE Stream #1", ok: "Flushing tokens", bad: "FROZEN 250ms" },
        { y: 118, name: "GET /healthz", ok: "2ms 200 OK", bad: "Probe Timeout!" },
        { y: 156, name: "POST /login", ok: "Worker Thread bcrypt", bad: "Blocking Main Thread" }
      ];
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var col = healthy ? (i === 2 ? BLUE : GREEN) : RED;
        var bg = healthy ? (i === 2 ? "#172554" : "#0f2319") : "#271417";
        guests +=
          '<rect x="282" y="' + r.y + '" width="160" height="28" rx="6" fill="' + SLATE + '" stroke="' + BORDER + '"/>' +
          '<text x="362" y="' + (r.y + 18) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + TXT + '">' + r.name + "</text>" +
          '<line x1="442" y1="' + (r.y + 14) + '" x2="472" y2="' + (r.y + 14) + '" stroke="' + col + '" stroke-width="1.8"/>' +
          pill(474, r.y, 208, 28, bg, col, healthy ? r.ok : r.bad, col, 11);
      }

      var foot = footerPill(
        healthy
          ? "Async I/O + Worker Threads keep p99 event loop lag under 10ms across thousands of sockets."
          : "1000ms / 250ms = 4 req/sec max! Every route stalls behind one sync call.",
        healthy ? GREEN : RED
      );

      return svgShell("Event loop bartender vs blocking CPU", hdr + bart + guests + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 6. GIL (Kitchen Megaphone)                                         */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.gil = {
    surfaceId: "dd_gil",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Four Chefs Sharing One Kitchen Megaphone (The Python GIL)",
    ahaLine: "Only one thread speaks Python bytecode at a time using the GIL megaphone; drop it during network waits or spawn separate kitchens (processes) for CPU.",
    initialData: { workload: "cpu_threads" },
    controls: [
      {
        id: "dd_gil_mode",
        kind: "toggle",
        bind: "/workload",
        label: "Execution Strategy",
        options: [
          { value: "cpu_threads", label: "4 Threads on Python CPU (Serialized)" },
          { value: "io_or_proc", label: "I/O Release OR 4 Processes (Scaled)" }
        ]
      }
    ],
    steps: [
      {
        title: "One megaphone per Python process",
        text: "CPython protects ob_refcnt reference counting with one Global Interpreter Lock so single-thread code stays fast."
      },
      {
        title: "I/O and C extensions drop the lock",
        text: "socket.recv(), time.sleep(), NumPy, and PyTorch release the GIL before waiting or running C kernels."
      },
      {
        title: "Scale CPU with processes carefully",
        text: "Use ProcessPoolExecutor or uvicorn --workers N for CPU, watching RSS memory so duplicate models never OOMKill."
      }
    ],
    metrics: function (data) {
      var scaled = data.workload === "io_or_proc";
      return scaled
        ? [
            { label: "Active Cores", value: "4 / 4 Cores Busy", tone: "green" },
            { label: "4x200ms Batch", value: "~210 ms total", tone: "green" },
            { label: "GIL Contention", value: "Zero (4 processes)", tone: "blue" },
            { label: "Memory Trade-off", value: "Separate RSS each", tone: "amber" }
          ]
        : [
            { label: "Active Cores", value: "1 / 4 Cores Busy", tone: "red" },
            { label: "4x200ms Batch", value: "~840 ms (serialized)", tone: "red" },
            { label: "GIL Contention", value: "5ms switch thrash", tone: "red" },
            { label: "Thread Speedup", value: "0x for pure Python", tone: "amber" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Four Chefs Sharing One Kitchen Megaphone (The Python GIL)", subtitle: "See why 4 pure-Python CPU threads queue behind 1 GIL while I/O waits or separate processes run truly in parallel." },
      { id: "scene", component: "IllustratedScene", svgKey: "gil" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var scaled = data.workload === "io_or_proc";
      var hdr = topBar(
        "CPython Interpreter &amp; CPU Core Utilization",
        scaled ? "4 Independent Megaphones (4x Speed)" : "1 Megaphone Shared by 4 Threads!",
        scaled ? "#0f2319" : "#271417",
        scaled ? GREEN : RED,
        scaled ? GREEN : RED,
        228
      );

      function megaphone(x, y, col) {
        return (
          '<g transform="translate(' + x + ',' + y + ')">' +
          '<rect x="-10" y="-4" width="6" height="8" rx="1.5" fill="#475569"/>' +
          '<polygon points="-4,-4 16,-10 16,10 -4,4" fill="' + col + '"/>' +
          '<ellipse cx="16" cy="0" rx="2.5" ry="10" fill="#181c24" stroke="' + col + '" stroke-width="1.2"/>' +
          "</g>"
        );
      }

      var body = "";
      if (!scaled) {
        /* 1 shared kitchen with 4 threads fighting over 1 megaphone */
        body +=
          '<rect x="18" y="42" width="684" height="184" rx="10" fill="' + PANEL + '" stroke="' + RED + '" stroke-width="1.2"/>' +
          '<text x="360" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="' + TXT + '">1 Python Process = 1 GIL Megaphone (Pure-Python CPU)</text>';

        for (var i = 0; i < 4; i++) {
          var cx = 104 + i * 168;
          var active = i === 0;
          var stColor = active ? GREEN : RED;
          body +=
            '<rect x="' + (cx - 66) + '" y="78" width="132" height="132" rx="8" fill="' + SLATE + '" stroke="' + stColor + '"/>' +
            '<circle cx="' + cx + '" cy="108" r="14" fill="#d6c2a8"/>' +
            '<text x="' + cx + '" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="' + TXT + '">Thread ' + (i + 1) + "</text>" +
            (active
              ? megaphone(cx, 158, AMBER) +
                pill(cx - 54, 178, 108, 22, "#0f2319", GREEN, "Holds GIL (Core 1)", GREEN, 10.5)
              : pill(cx - 56, 152, 112, 22, "#271417", RED, "Blocked on GIL", RED, 10.5) +
                '<text x="' + cx + '" y="196" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">Waiting 5ms turn</text>');
        }
      } else {
        /* 4 separate processes / kitchens each with their own megaphone */
        body +=
          '<rect x="18" y="42" width="684" height="184" rx="10" fill="' + PANEL + '" stroke="' + GREEN + '" stroke-width="1.2"/>' +
          '<text x="360" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="' + TXT + '">ProcessPoolExecutor / 4 Workers = 4 Kitchens, 4 Megaphones</text>';

        for (var j = 0; j < 4; j++) {
          var px = 104 + j * 168;
          body +=
            '<rect x="' + (px - 68) + '" y="78" width="136" height="132" rx="8" fill="#0f2319" stroke="' + GREEN + '"/>' +
            '<text x="' + px + '" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + BLUE + '">Process ' + (j + 1) + " (Core " + (j + 1) + ")</text>" +
            '<circle cx="' + px + '" cy="122" r="13" fill="#d6c2a8"/>' +
            megaphone(px, 152, AMBER) +
            pill(px - 56, 178, 112, 22, "#122c1f", GREEN, "Own GIL Running!", GREEN, 10.5);
        }
      }

      var foot = footerPill(
        scaled
          ? "Each process gets its own GIL across 4 CPU cores (or use threads/asyncio when waiting on I/O sockets)."
          : "Adding more threads to pure-Python CPU loops adds lock contention and slows throughput.",
        scaled ? GREEN : RED
      );

      return svgShell("Python GIL kitchen megaphone", hdr + body + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 7. EXPONENTIAL BACKOFF + JITTER (Thundering Herd vs Jittered)      */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.exponential_backoff_jitter = {
    surfaceId: "dd_exponential_backoff_jitter",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Stopping the Synchronized Stampede at the Recovering Shop Door",
    ahaLine: "Exponential backoff without jitter keeps 500 crashed clients marching in lockstep; random Full Jitter spreads retries smoothly across time.",
    initialData: { strategy: "full_jitter" },
    controls: [
      {
        id: "dd_ebj_strat",
        kind: "toggle",
        bind: "/strategy",
        label: "Retry Timing",
        options: [
          { value: "full_jitter", label: "Exponential + Full Jitter (Smooth)" },
          { value: "no_jitter", label: "Backoff Without Jitter (Herd!)" }
        ]
      }
    ],
    steps: [
      {
        title: "Lockstep retries crush recovering servers",
        text: "If 500 clients fail at t=0 and all sleep exactly 1s, 2s, 4s, they hit the server together in giant spikes."
      },
      {
        title: "Use Full Jitter: random(0, min(cap, base x 2^n))",
        text: "Randomizing across the whole exponential window flattens retry traffic so the recovering database catches its breath."
      },
      {
        title: "Honor Retry-After & Idempotency-Key",
        text: "Never retry 400/401 client bugs, cap max attempts, and attach Idempotency-Key to every retried POST mutation."
      }
    ],
    metrics: function (data) {
      var jitter = data.strategy !== "no_jitter";
      return jitter
        ? [
            { label: "Peak Retry Spike", value: "~45 req/s (flat)", tone: "green" },
            { label: "Formula", value: "rand(0, cap_delay)", tone: "blue" },
            { label: "Server Recovery", value: "99% success in 2s", tone: "green" },
            { label: "Non-Idempotent POST", value: "Needs Idempotency-Key", tone: "base" }
          ]
        : [
            { label: "Peak Retry Spike", value: "500 req/s @ t=1,3,7", tone: "red" },
            { label: "Formula", value: "base x 2^attempt", tone: "amber" },
            { label: "Server Recovery", value: "Re-crashes 3 times!", tone: "red" },
            { label: "Thundering Herd", value: "Synchronized wave", tone: "red" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Stopping the Synchronized Stampede at the Recovering Shop Door", subtitle: "Compare 500 clients slamming the door in lockstep at t=1s, 3s, 7s against randomized Full Jitter." },
      { id: "scene", component: "IllustratedScene", svgKey: "exponential_backoff_jitter" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var jitter = data.strategy !== "no_jitter";
      var hdr = topBar(
        "500 Clients Retrying After 2s Outage",
        jitter ? "Smooth Spread (Server Recovers)" : "Thundering Herd Spike!",
        jitter ? "#0f2319" : "#271417",
        jitter ? GREEN : RED,
        jitter ? GREEN : RED,
        196
      );

      /* Timeline chart area x=46..684, y=68..196 */
      var chart =
        '<rect x="18" y="42" width="684" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>' +
        '<text x="36" y="63" font-size="11.5" font-weight="700" fill="' + TXT + '">Incoming Retry Load Over Time (t = 0s to 8s)</text>' +
        '<line x1="56" y1="192" x2="684" y2="192" stroke="#334155" stroke-width="1.4"/>' +
        '<line x1="56" y1="84" x2="684" y2="84" stroke="' + AMBER + '" stroke-width="1" stroke-dasharray="5 4"/>' +
        '<text x="678" y="79" text-anchor="end" font-size="10.5" font-weight="600" fill="' + AMBER + '">Server Capacity Ceiling (120 req/s)</text>' +
        /* X labels */
        '<text x="66" y="210" font-size="10.5" fill="' + MUTED + '">t=0s (Blip)</text>' +
        '<text x="190" y="210" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">t=1s</text>' +
        '<text x="360" y="210" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">t=3s</text>' +
        '<text x="580" y="210" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">t=7s</text>';

      var bars = "";
      if (!jitter) {
        /* Massive lockstep spikes at t=1s (x=190), t=3s (x=360), t=7s (x=580) */
        var spikes = [
          { x: 174, h: 118, lbl: "500 hits!" },
          { x: 344, h: 118, lbl: "500 hits!" },
          { x: 564, h: 118, lbl: "500 hits!" }
        ];
        for (var i = 0; i < spikes.length; i++) {
          var sp = spikes[i];
          bars +=
            '<rect x="' + sp.x + '" y="' + (192 - sp.h) + '" width="32" height="' + sp.h + '" rx="4" fill="' + RED + '" opacity="0.88"/>' +
            '<text x="' + (sp.x + 16) + '" y="' + (186 - sp.h) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + RED + '">' + sp.lbl + "</text>";
        }
        bars += pill(430, 114, 120, 26, "#271417", RED, "Zero load between!", RED, 10.5);
      } else {
        /* Smooth distributed bars well below capacity line y=84 */
        var heights = [38, 44, 52, 46, 48, 40, 34, 30, 28, 24, 22, 18, 16, 14, 12, 10, 8, 6];
        for (var k = 0; k < heights.length; k++) {
          var bx = 98 + k * 31;
          var bh = heights[k];
          bars += '<rect x="' + bx + '" y="' + (192 - bh) + '" width="22" height="' + bh + '" rx="4" fill="' + GREEN + '" opacity="0.82"/>';
        }
        bars += pill(430, 106, 232, 26, "#0f2319", GREEN, "All Retries Stay Under Capacity Line", GREEN, 10.5);
      }

      var foot = footerPill(
        jitter
          ? "Full Jitter spreads 500 retries across 0..2^attempt windows so the server recovers cleanly."
          : "Without jitter, doubling the sleep just moves the exact same 500-client crash to t=1s, 3s, 7s.",
        jitter ? GREEN : RED
      );

      return svgShell("Exponential backoff with and without jitter", hdr + chart + bars + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 8. B-TREE INDEX (Textbook Root->Branch->Leaf + Write Cost)         */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.b_tree_index = {
    surfaceId: "dd_b_tree_index",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Textbook Sorted Index Tabs: 3-Hop Reads vs Write Maintenance Cost",
    ahaLine: "A B+Tree finds 1 row in 10 million in just 3 page hops and walks sorted leaves for ranges, but every INSERT must update every index on the table.",
    initialData: { op: "read_seek" },
    controls: [
      {
        id: "dd_bt_op",
        kind: "toggle",
        bind: "/op",
        label: "Workload View",
        options: [
          { value: "read_seek", label: "SELECT Seek (3 Hops, 0.4ms)" },
          { value: "write_amp", label: "INSERT Cost (Write Amplification)" }
        ]
      }
    ],
    steps: [
      {
        title: "Root -> Branch -> Linked Leaf pages",
        text: "B+Trees stay balanced and shallow (depth 3 to 4 for millions of rows), with doubly-linked leaves for fast ORDER BY and BETWEEN."
      },
      {
        title: "Respect the leftmost prefix rule",
        text: "Index (tenant_id, created_at) serves tenant_id alone or both columns together, NOT created_at alone."
      },
      {
        title: "Audit write cost & partial indexes",
        text: "Never index every column blindly; use partial indexes (WHERE status = 'failed') and drop zero-scan dead indexes."
      }
    ],
    metrics: function (data) {
      var readMode = data.op !== "write_amp";
      return readMode
        ? [
            { label: "10M Row Lookup", value: "3 page hops", tone: "green" },
            { label: "Query Latency", value: "0.4 ms (vs 640ms)", tone: "green" },
            { label: "Range Scans", value: "Leaf sibling links", tone: "blue" },
            { label: "Prod Creation", value: "CONCURRENTLY", tone: "base" }
          ]
        : [
            { label: "1 INSERT Updates", value: "Heap + 5 B-Trees", tone: "amber" },
            { label: "HOT Updates", value: "Blocked on indexed col", tone: "red" },
            { label: "WAL & RAM Cost", value: "Page splits + buffers", tone: "amber" },
            { label: "Smart Fix", value: "Partial Index (-94%)", tone: "green" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Textbook Sorted Index Tabs: 3-Hop Reads vs Write Maintenance Cost", subtitle: "Trace a 3-hop B+Tree lookup on 10M rows and see why over-indexing slows down INSERT and UPDATE." },
      { id: "scene", component: "IllustratedScene", svgKey: "b_tree_index" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var readMode = data.op !== "write_amp";
      var hdr = topBar(
        "PostgreSQL B+Tree (10,000,000 rows in 8KB pages)",
        readMode ? "Index Scan: 3 Hops (0.4ms)" : "Write Amplification: 5x Trees!",
        readMode ? "#0f2319" : "#2a210e",
        readMode ? GREEN : AMBER,
        readMode ? GREEN : AMBER,
        196
      );

      var body = '<rect x="18" y="42" width="684" height="184" rx="10" fill="' + PANEL + '" stroke="' + BORDER + '"/>';

      if (readMode) {
        /* Root node */
        body +=
          '<rect x="275" y="54" width="170" height="30" rx="7" fill="#172554" stroke="' + BLUE + '" stroke-width="1.6"/>' +
          '<text x="360" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="' + BLUE + '">Root: [ &lt;42 | 42..80 | &gt;80 ]</text>' +
          /* Lines to 3 branch nodes */
          '<line x1="315" y1="84" x2="150" y2="108" stroke="#475569" stroke-width="1.5"/>' +
          '<line x1="360" y1="84" x2="360" y2="108" stroke="' + GREEN + '" stroke-width="2.2"/>' +
          '<line x1="405" y1="84" x2="570" y2="108" stroke="#475569" stroke-width="1.5"/>' +
          /* Branch nodes */
          '<rect x="74" y="108" width="152" height="28" rx="6" fill="' + SLATE + '" stroke="' + BORDER + '"/>' +
          '<text x="150" y="126" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">Branch: 1..41</text>' +
          '<rect x="276" y="108" width="168" height="28" rx="6" fill="#0f2319" stroke="' + GREEN + '" stroke-width="1.6"/>' +
          '<text x="360" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="' + GREEN + '">Branch: 42..80 (Match)</text>' +
          '<rect x="494" y="108" width="152" height="28" rx="6" fill="' + SLATE + '" stroke="' + BORDER + '"/>' +
          '<text x="570" y="126" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">Branch: 81..120</text>' +
          /* Line down to target leaf */
          '<line x1="360" y1="136" x2="360" y2="160" stroke="' + GREEN + '" stroke-width="2.2"/>' +
          /* Linked leaf row */
          '<rect x="64" y="160" width="144" height="44" rx="7" fill="' + SLATE + '" stroke="' + BORDER + '"/>' +
          '<text x="136" y="180" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">Leaf: (41, ts)</text>' +
          '<text x="136" y="196" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">-&gt; heap ctid</text>' +
          '<line x1="208" y1="182" x2="254" y2="182" stroke="' + BLUE + '" stroke-width="1.6"/>' +
          '<rect x="254" y="160" width="212" height="44" rx="7" fill="#0f2319" stroke="' + GREEN + '" stroke-width="1.8"/>' +
          '<text x="360" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="' + GREEN + '">Leaf: (42, 2026-12-24)</text>' +
          '<text x="360" y="196" text-anchor="middle" font-size="10.5" fill="' + TXT + '">Range scan walks -&gt;</text>' +
          '<line x1="466" y1="182" x2="512" y2="182" stroke="' + GREEN + '" stroke-width="2"/>' +
          '<rect x="512" y="160" width="144" height="44" rx="7" fill="' + SLATE + '" stroke="' + BLUE + '"/>' +
          '<text x="584" y="180" text-anchor="middle" font-size="10.5" fill="' + BLUE + '">Leaf: (42, next)</text>' +
          '<text x="584" y="196" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">No re-descent!</text>';
      } else {
        /* Write cost: 1 INSERT fans out to Heap + 5 B-Trees + WAL */
        body +=
          '<text x="36" y="64" font-size="11.5" font-weight="700" fill="' + TXT + '">What Happens on One Single INSERT / Indexed UPDATE</text>' +
          '<rect x="36" y="106" width="136" height="58" rx="8" fill="#172554" stroke="' + BLUE + '" stroke-width="1.5"/>' +
          '<text x="104" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + BLUE + '">1 INSERT Row</text>' +
          '<text x="104" y="149" text-anchor="middle" font-size="10.5" fill="' + TXT + '">+ Write WAL</text>';

        var targets = [
          { y: 74, label: "Table Heap Page (write row)", col: BLUE, bg: SLATE },
          { y: 104, label: "B-Tree #1 (primary key id)", col: AMBER, bg: "#2a210e" },
          { y: 134, label: "B-Tree #2 (tenant_id, created_at)", col: AMBER, bg: "#2a210e" },
          { y: 164, label: "B-Tree #3, #4, #5 (extra indexes!)", col: RED, bg: "#271417" },
          { y: 194, label: "8KB Page Splits + Extra Vacuum", col: RED, bg: "#271417" }
        ];
        for (var j = 0; j < targets.length; j++) {
          var t = targets[j];
          body +=
            '<line x1="172" y1="135" x2="236" y2="' + (t.y + 11) + '" stroke="' + t.col + '" stroke-width="1.6"/>' +
            '<rect x="238" y="' + t.y + '" width="268" height="23" rx="6" fill="' + t.bg + '" stroke="' + t.col + '"/>' +
            '<text x="372" y="' + (t.y + 15) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + t.col + '">' + t.label + "</text>";
        }

        body +=
          '<rect x="524" y="84" width="160" height="122" rx="8" fill="#0f2319" stroke="' + GREEN + '"/>' +
          '<text x="604" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="' + GREEN + '">Partial Index Tip</text>' +
          '<text x="604" y="130" text-anchor="middle" font-size="10.5" fill="' + TXT + '">WHERE status</text>' +
          '<text x="604" y="146" text-anchor="middle" font-size="10.5" fill="' + TXT + '">= \'failed\'</text>' +
          '<text x="604" y="170" text-anchor="middle" font-size="10.5" fill="' + GREEN + '">Skips 98% of</text>' +
          '<text x="604" y="186" text-anchor="middle" font-size="10.5" fill="' + GREEN + '">INSERT index writes</text>';
      }

      var foot = footerPill(
        readMode
          ? "Check EXPLAIN (ANALYZE, BUFFERS) to confirm Index Scan instead of Seq Scan."
          : "Every unused index slows writes and wastes shared_buffers RAM; audit pg_stat_user_indexes.",
        readMode ? GREEN : AMBER
      );

      return svgShell("B-Tree index root branch leaf and write cost", hdr + body + foot);
    }
  };

  /* ------------------------------------------------------------------ */
  /* 9. ACID TRANSACTION (Two Hands Grabbing Rs 80 from Rs 100 Wallet)  */
  /* ------------------------------------------------------------------ */
  window.NCA_DEEP_DIVE_VISUALS.acid_transaction = {
    surfaceId: "dd_acid_transaction",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Two Hands Reaching Into One Rs 100 Wallet at the Exact Same Millisecond",
    ahaLine: "Without FOR UPDATE or an atomic balance >= 80 predicate, two READ COMMITTED transactions both read Rs 100 and let Rs 160 walk out the door.",
    initialData: { isolation: "for_update" },
    controls: [
      {
        id: "dd_acid_lock",
        kind: "toggle",
        bind: "/isolation",
        label: "Concurrency Control",
        options: [
          { value: "for_update", label: "SELECT ... FOR UPDATE (Safe Lock)" },
          { value: "race", label: "No Lock (Read-Modify-Write Race)" }
        ]
      }
    ],
    steps: [
      {
        title: "READ COMMITTED allows read races",
        text: "Wrapping plain SELECT then UPDATE in BEGIN..COMMIT does NOT lock the row; two threads read 100 at once."
      },
      {
        title: "Serialize with FOR UPDATE or atomic WHERE",
        text: "Use SELECT ... FOR UPDATE or UPDATE wallets SET balance = balance - 80 WHERE id=$1 AND balance >= 80."
      },
      {
        title: "Never hold DB locks across HTTP calls",
        text: "Keep transactions short and lock rows in deterministic ID order so transfers never deadlock (40P01)."
      }
    ],
    metrics: function (data) {
      var safe = data.isolation !== "race";
      return safe
        ? [
            { label: "Starting Wallet", value: "Rs 100", tone: "base" },
            { label: "Hand A (Rs 80)", value: "COMMITTED (Rs 20 left)", tone: "green" },
            { label: "Hand B (Rs 80)", value: "BLOCKED -> Insufficient", tone: "blue" },
            { label: "Total Dispensed", value: "Rs 80 (Invariant OK)", tone: "green" }
          ]
        : [
            { label: "Starting Wallet", value: "Rs 100", tone: "base" },
            { label: "Hand A & Hand B", value: "Both read Rs 100!", tone: "red" },
            { label: "Final DB Balance", value: "Rs 20 (Overwritten!)", tone: "red" },
            { label: "Total Dispensed", value: "Rs 160 (Rs 80 Lost!)", tone: "red" }
          ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Two Hands Reaching Into One Rs 100 Wallet at the Exact Same Millisecond", subtitle: "See why an unlocked Read-Modify-Write double-spends Rs 160 from a Rs 100 wallet, and how FOR UPDATE stops Hand B." },
      { id: "scene", component: "IllustratedScene", svgKey: "acid_transaction" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var safe = data.isolation !== "race";
      var hdr = topBar(
        "Wallet Balance = Rs 100 | Concurrent Rs 80 Debits",
        safe ? "Row Locked: Rs 80 Dispensed" : "Double-Spend Bug: Rs 160 Out!",
        safe ? "#0f2319" : "#271417",
        safe ? GREEN : RED,
        safe ? GREEN : RED,
        204
      );

      /* Center Wallet */
      var wallet =
        '<rect x="278" y="64" width="164" height="128" rx="14" fill="#3f2a1d" stroke="#d97706" stroke-width="2"/>' +
        '<rect x="290" y="76" width="140" height="104" rx="9" fill="#1c1410" stroke="#78350f"/>' +
        '<text x="360" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + AMBER + '">WALLET #101</text>' +
        '<text x="360" y="132" text-anchor="middle" font-size="22" font-weight="800" fill="' + TXT + '">' +
        (safe ? "Rs 20" : "Rs 20?") + "</text>" +
        '<text x="360" y="154" text-anchor="middle" font-size="10.5" fill="' + MUTED + '">(Started at Rs 100)</text>';

      /* Padlock badge on wallet when safe */
      if (safe) {
        wallet +=
          '<rect x="338" y="164" width="44" height="22" rx="6" fill="#0f2319" stroke="' + GREEN + '" stroke-width="1.5"/>' +
          '<text x="360" y="179" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + GREEN + '">LOCK</text>';
      }

      /* Left Hand A */
      var handA =
        '<rect x="18" y="54" width="234" height="162" rx="10" fill="' + PANEL + '" stroke="' + GREEN + '" stroke-width="1.3"/>' +
        '<text x="135" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + GREEN + '">Hand A (Txn 1: Debit Rs 80)</text>' +
        '<text x="34" y="100" font-size="10.5" fill="' + TXT + '">1. Read balance = 100</text>' +
        '<text x="34" y="120" font-size="10.5" fill="' + TXT + '">' +
        (safe ? "2. Holds FOR UPDATE lock" : "2. No row lock acquired") + "</text>" +
        '<text x="34" y="140" font-size="10.5" fill="' + GREEN + '">3. Writes balance = 20</text>' +
        /* Reaching arm/hand */
        '<line x1="252" y1="128" x2="278" y2="128" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
        pill(40, 174, 190, 26, "#0f2319", GREEN, "Gets Rs 80 -> COMMIT", GREEN, 11);

      /* Right Hand B */
      var handB =
        '<rect x="468" y="54" width="234" height="162" rx="10" fill="' + PANEL + '" stroke="' + (safe ? BLUE : RED) + '" stroke-width="1.3"/>' +
        '<text x="585" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (safe ? BLUE : RED) + '">Hand B (Txn 2: Debit Rs 80)</text>';

      if (safe) {
        handB +=
          '<text x="484" y="100" font-size="10.5" fill="' + AMBER + '">1. Waits at FOR UPDATE</text>' +
          '<text x="484" y="120" font-size="10.5" fill="' + TXT + '">2. Reads fresh balance = 20</text>' +
          '<text x="484" y="140" font-size="10.5" fill="' + BLUE + '">3. Sees 20 &lt; 80 -&gt; ROLLBACK</text>' +
          '<line x1="444" y1="128" x2="468" y2="128" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 3"/>' +
          pill(490, 174, 190, 26, "#172554", BLUE, "Safely Rejected (0 Lost)", BLUE, 11);
      } else {
        handB +=
          '<text x="484" y="100" font-size="10.5" fill="' + RED + '">1. ALSO reads balance = 100!</text>' +
          '<text x="484" y="120" font-size="10.5" fill="' + RED + '">2. Sees 100 &gt;= 80 -&gt; passes!</text>' +
          '<text x="484" y="140" font-size="10.5" fill="' + RED + '">3. Overwrites balance = 20</text>' +
          '<line x1="442" y1="128" x2="468" y2="128" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' +
          pill(490, 174, 190, 26, "#271417", RED, "ALSO Gets Rs 80! (Lost!)", RED, 11);
      }

      var foot = footerPill(
        safe
          ? "FOR UPDATE (or UPDATE ... WHERE balance >= 80) guarantees Atomicity and Isolation under concurrency."
          : "Lost update: two concurrent transactions each think Rs 100 is still in the wallet.",
        safe ? GREEN : RED
      );

      return svgShell("ACID transaction two hands grabbing Rs 80 from Rs 100 wallet", hdr + wallet + handA + handB + foot);
    }
  };
})();
