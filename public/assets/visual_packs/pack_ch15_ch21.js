(function () {
  "use strict";

  window.NCA_A2UI_PACKS = window.NCA_A2UI_PACKS || {};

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
      body +
      "</svg>"
    );
  }

  function pill(x, y, w, h, fill, stroke, text, textColor, fs) {
    var fontSize = fs || 11;
    var tx = x + w / 2;
    var ty = y + h / 2 + fontSize * 0.35;
    return (
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" rx="' +
      h / 2 +
      '" fill="' +
      fill +
      '" stroke="' +
      stroke +
      '" stroke-width="1.2"/>' +
      '<text x="' +
      tx +
      '" y="' +
      ty +
      '" text-anchor="middle" font-size="' +
      fontSize +
      '" font-weight="600" fill="' +
      textColor +
      '">' +
      text +
      "</text>"
    );
  }

  function topBar(leftText, badgeText, badgeFill, badgeStroke, badgeColor, badgeW) {
    var bw = badgeW || 176;
    return (
      '<text x="20" y="24" font-size="11.5" font-weight="600" fill="' +
      MUTED +
      '">' +
      leftText +
      "</text>" +
      pill(700 - bw, 9, bw, 22, badgeFill, badgeStroke, badgeText, badgeColor, 11)
    );
  }

  /* ------------------------------------------------------------------ */
  /* CH 15: TTFT vs TPOT & Streaming SSE                                */
  /* ------------------------------------------------------------------ */
  window.NCA_A2UI_PACKS.ch15_latency_streaming = {
    surfaceId: "surf_ch15",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "How Soon the Starter Arrives vs How Fast Dinner Follows",
    ahaLine:
      "Users judge speed by the first warm starter bread (TTFT), not just how fast the kitchen cooks once it begins (TPOT).",
    initialData: { mode: "sse_stream" },
    controls: [
      {
        id: "ch15_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Service Mode",
        options: [
          { value: "sse_stream", label: "Stream SSE (0.7s TTFT)" },
          { value: "no_stream", label: "No Stream (7.0s wait)" }
        ]
      }
    ],
    steps: [
      {
        title: "First starter = TTFT",
        text: "Time To First Token covers routing, search, reranking, and prompt prefill before word one appears."
      },
      {
        title: "Smooth courses = TPOT",
        text: "Time Per Output Token measures the steady beat between each next word flowing over SSE."
      },
      {
        title: "Kill dead air first",
        text: "Run retrieval steps in parallel and stream tokens immediately so nobody stares at an empty plate."
      }
    ],
    metrics: function (data) {
      var streaming = data.mode !== "no_stream";
      if (streaming) {
        return [
          { label: "TTFT (Starter)", value: "0.7s", tone: "green" },
          { label: "TPOT (Pace)", value: "50ms / tok", tone: "blue" },
          { label: "User Mood", value: "Engaged", tone: "green" },
          { label: "Transport", value: "SSE Stream", tone: "base" }
        ];
      }
      return [
        { label: "TTFT (Dead Air)", value: "7.0s", tone: "red" },
        { label: "TPOT (Pace)", value: "Hidden", tone: "amber" },
        { label: "User Mood", value: "Bounces", tone: "red" },
        { label: "Transport", value: "Wait & Dump", tone: "base" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "How Soon the Starter Arrives vs How Fast Dinner Follows", subtitle: "Compare 7.0s empty-table dead air against instant 0.7s SSE streaming." },
      { id: "scene", component: "IllustratedScene", svgKey: "ch15_latency_streaming" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var streaming = data.mode !== "no_stream";
      var defs =
        "<defs>" +
        '<radialGradient id="ch15_lamp" cx="50%" cy="20%" r="65%">' +
        '<stop offset="0%" stop-color="' +
        (streaming ? "#4ade80" : "#f87171") +
        '" stop-opacity="0.16"/>' +
        '<stop offset="100%" stop-color="#09090d" stop-opacity="0"/>' +
        "</radialGradient>" +
        '<linearGradient id="ch15_wall" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#141821"/>' +
        '<stop offset="100%" stop-color="#0d1016"/>' +
        "</linearGradient>" +
        "</defs>";

      var bg =
        '<rect x="14" y="36" width="692" height="176" rx="10" fill="url(#ch15_wall)" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<line x1="14" y1="168" x2="706" y2="168" stroke="#1f2530" stroke-width="1"/>' +
        '<rect x="14" y="168" width="692" height="44" rx="0" fill="#101319"/>' +
        '<ellipse cx="145" cy="140" rx="115" ry="70" fill="url(#ch15_lamp)"/>';

      var lamp =
        '<line x1="145" y1="36" x2="145" y2="56" stroke="#4b5563" stroke-width="2"/>' +
        '<path d="M124 68 Q145 50 166 68 Z" fill="#232833" stroke="#4b5563" stroke-width="1.2"/>' +
        '<circle cx="145" cy="69" r="3.5" fill="' +
        (streaming ? "#fde68a" : "#fca5a5") +
        '"/>';

      var diner =
        /* Chair back & legs */
        '<path d="M44 106 L44 196 M44 166 L80 166 L80 196" stroke="#64748b" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        /* Diner torso & head */
        '<path d="M52 162 Q54 128 74 124 Q94 126 98 156 L62 166 Z" fill="#2b3446" stroke="#475569" stroke-width="1.2"/>' +
        '<circle cx="78" cy="107" r="14" fill="#d6c2a8"/>' +
        '<path d="M64 104 Q72 88 91 98 Q87 95 79 97 Q70 98 64 104 Z" fill="#1f2937"/>' +
        (streaming
          ? /* Happy face + reaching arm */
            '<circle cx="83" cy="106" r="1.5" fill="#111827"/>' +
            '<path d="M78 113 Q84 117 89 112" stroke="#111827" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
            '<path d="M84 134 L122 142" stroke="#2b3446" stroke-width="8" stroke-linecap="round"/>' +
            '<circle cx="124" cy="142" r="4.5" fill="#d6c2a8"/>'
          : /* Impatient face + slumped chin-in-hand */
            '<circle cx="83" cy="107" r="1.5" fill="#111827"/>' +
            '<path d="M78 102 L87 104" stroke="#111827" stroke-width="1.4" fill="none"/>' +
            '<path d="M79 115 Q84 112 88 115" stroke="#111827" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
            '<path d="M88 134 L108 144 L92 117" stroke="#2b3446" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
            '<circle cx="91" cy="116" r="4" fill="#d6c2a8"/>' +
            '<text x="58" y="88" font-size="13" font-weight="700" fill="' +
            RED +
            '">!</text>' +
            '<text x="98" y="86" font-size="12" font-weight="700" fill="' +
            RED +
            '">?</text>');

      /* Bistro table */
      var table =
        '<rect x="108" y="146" width="106" height="10" rx="3" fill="#e4e4e7"/>' +
        '<path d="M112 156 L112 174 L122 164 L132 172 L144 162 L156 173 L170 163 L184 173 L196 164 L210 174 L210 156 Z" fill="#cbd5e1" opacity="0.22"/>' +
        '<line x1="161" y1="156" x2="161" y2="176" stroke="#64748b" stroke-width="5"/>' +
        '<line x1="136" y1="176" x2="186" y2="176" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';

      /* Table contents */
      var plate;
      if (streaming) {
        plate =
          /* Bread basket + warm rolls + steam */
          '<ellipse cx="152" cy="144" rx="22" ry="6" fill="#92400e" stroke="#d97706" stroke-width="1"/>' +
          '<path d="M132 142 L138 148 L166 148 L172 142" fill="#78350f"/>' +
          '<ellipse cx="146" cy="138" rx="8" ry="5" fill="#fbbf24"/>' +
          '<ellipse cx="158" cy="139" rx="8" ry="5" fill="#f59e0b"/>' +
          '<path d="M144 130 Q140 123 145 117 M156 130 Q152 122 157 115" stroke="' +
          GREEN +
          '" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.8"/>' +
          '<rect x="114" y="185" width="110" height="22" rx="6" fill="#0f2319" stroke="' +
          GREEN +
          '" stroke-width="1"/>' +
          '<text x="169" y="200" text-anchor="middle" font-size="11" font-weight="600" fill="' +
          GREEN +
          '">Starter: 0.7s TTFT</text>';
      } else {
        plate =
          /* Empty plate */
          '<ellipse cx="158" cy="145" rx="23" ry="5" fill="#232833" stroke="#94a3b8" stroke-width="1.3"/>' +
          '<ellipse cx="158" cy="145" rx="14" ry="2.8" fill="none" stroke="#64748b" stroke-width="1"/>' +
          '<rect x="108" y="185" width="122" height="22" rx="6" fill="#271417" stroke="' +
          RED +
          '" stroke-width="1"/>' +
          '<text x="169" y="200" text-anchor="middle" font-size="11" font-weight="600" fill="' +
          RED +
          '">Empty plate! 7.0s</text>';
      }

      /* Wall Clock above center-left */
      var clockColor = streaming ? GREEN : RED;
      var clock =
        '<circle cx="282" cy="82" r="28" fill="#181c24" stroke="' +
        clockColor +
        '" stroke-width="2.5"/>' +
        '<circle cx="282" cy="82" r="23" fill="none" stroke="#2c3340" stroke-width="1"/>' +
        (streaming
          ? '<path d="M282 59 A23 23 0 0 1 299 67 L282 82 Z" fill="' +
            GREEN +
            '" opacity="0.28"/>' +
            '<line x1="282" y1="82" x2="282" y2="63" stroke="' +
            TXT +
            '" stroke-width="2" stroke-linecap="round"/>' +
            '<line x1="282" y1="82" x2="296" y2="70" stroke="' +
            GREEN +
            '" stroke-width="2.2" stroke-linecap="round"/>'
          : '<circle cx="282" cy="82" r="20" fill="' +
            RED +
            '" opacity="0.20"/>' +
            '<path d="M248 68 Q244 82 248 96 M316 68 Q320 82 316 96" stroke="' +
            RED +
            '" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
            '<line x1="282" y1="82" x2="282" y2="63" stroke="' +
            TXT +
            '" stroke-width="2" stroke-linecap="round"/>' +
            '<line x1="282" y1="82" x2="269" y2="96" stroke="' +
            RED +
            '" stroke-width="2.4" stroke-linecap="round"/>') +
        '<circle cx="282" cy="82" r="2.8" fill="' +
        clockColor +
        '"/>' +
        '<text x="282" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
        clockColor +
        '">' +
        (streaming ? "0.7s TTFT" : "7.0s WAIT") +
        "</text>";

      /* Center: Waiter gliding OR Red closed curtain */
      var middle;
      if (streaming) {
        middle =
          /* Dashed glide lane */
          '<path d="M510 156 Q410 144 236 146" stroke="' +
          BLUE +
          '" stroke-width="2" stroke-dasharray="5,5" fill="none" opacity="0.7"/>' +
          '<polygon points="242,141 232,146 242,151" fill="' +
          BLUE +
          '"/>' +
          /* Waiter silhouette walking left */
          '<circle cx="422" cy="112" r="11" fill="#d6c2a8"/>' +
          '<path d="M412 108 Q422 97 432 108 Z" fill="#111827"/>' +
          '<path d="M410 126 L434 126 L436 164 L408 164 Z" fill="#f4f4f5"/>' +
          '<polygon points="417,128 422,131 427,128 427,133 422,130 417,133" fill="#111827"/>' +
          '<path d="M410 164 L434 164 L438 192 L406 192 Z" fill="#1e293b"/>' +
          '<path d="M412 192 L403 200 M430 192 L438 200" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>' +
          /* Raised tray arm */
          '<path d="M410 132 L386 132" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>' +
          '<rect x="348" y="124" width="66" height="5" rx="2.5" fill="#94a3b8"/>' +
          /* Pasta bowl */
          '<path d="M352 124 Q366 135 380 124 Z" fill="' +
          BLUE +
          '"/>' +
          '<ellipse cx="366" cy="122" rx="12" ry="4" fill="#fbbf24"/>' +
          /* Dessert cup */
          '<path d="M390 124 L394 114 L406 114 L410 124 Z" fill="#f472b6"/>' +
          '<circle cx="400" cy="112" r="3" fill="#fef08a"/>' +
          /* Course labels */
          pill(318, 168, 86, 20, "rgba(96,165,250,0.14)", BLUE, "Pasta 1.2s", BLUE, 10.5) +
          pill(410, 168, 92, 20, "rgba(74,222,128,0.14)", GREEN, "Dessert 1.8s", GREEN, 10.5) +
          '<text x="415" y="90" text-anchor="middle" font-size="11" font-weight="600" fill="' +
          BLUE +
          '">TPOT: steady 50ms</text>';
      } else {
        middle =
          '<rect x="336" y="64" width="166" height="128" rx="8" fill="rgba(248,113,113,0.10)" stroke="' +
          RED +
          '" stroke-width="1.6" stroke-dasharray="6,4"/>' +
          /* Hourglass icon */
          '<path d="M402 88 L436 88 L422 112 L436 136 L402 136 L416 112 Z" fill="rgba(248,113,113,0.22)" stroke="' +
          RED +
          '" stroke-width="1.8"/>' +
          '<path d="M408 94 L430 94 L419 109 Z" fill="' +
          AMBER +
          '"/>' +
          '<path d="M412 132 L426 132 L419 124 Z" fill="' +
          AMBER +
          '"/>' +
          '<text x="419" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
          RED +
          '">BLOCKED CURTAIN</text>' +
          '<text x="419" y="173" text-anchor="middle" font-size="10.5" fill="' +
          MUTED +
          '">Cooking entire reply...</text>' +
          '<text x="419" y="186" text-anchor="middle" font-size="10.5" fill="' +
          MUTED +
          '">0 tokens sent yet</text>';
      }

      /* Right: Kitchen Pass-Through Window & Chef */
      var kitchen =
        '<rect x="530" y="54" width="160" height="142" rx="8" fill="#171b24" stroke="#3b4354" stroke-width="1.5"/>' +
        '<rect x="542" y="66" width="136" height="82" rx="5" fill="#1f1712" stroke="#475569" stroke-width="1"/>' +
        /* Chef hat & silhouette */
        '<circle cx="610" cy="106" r="11" fill="#d6c2a8"/>' +
        '<path d="M598 96 Q595 82 606 83 Q610 74 617 83 Q626 82 622 96 Z" fill="#f4f4f5"/>' +
        '<path d="M592 148 Q594 118 610 118 Q626 118 628 148 Z" fill="#e4e4e7"/>' +
        /* Pot + flame */
        '<rect x="560" y="128" width="32" height="20" rx="4" fill="#64748b"/>' +
        '<ellipse cx="576" cy="128" rx="16" ry="3.5" fill="#94a3b8"/>' +
        '<path d="M565 148 Q570 142 575 148 Q581 142 586 148" stroke="#fb923c" stroke-width="2" fill="none"/>' +
        /* Copper hanging pan */
        '<line x1="654" y1="66" x2="654" y2="90" stroke="#78716c" stroke-width="2"/>' +
        '<circle cx="654" cy="99" r="9" fill="#b45309" stroke="#f59e0b" stroke-width="1"/>' +
        /* Pass counter shelf */
        '<rect x="530" y="148" width="160" height="8" rx="2" fill="#475569"/>' +
        '<text x="610" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
        TXT +
        '">Kitchen Pass</text>' +
        '<text x="610" y="187" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">LLM Prefill &amp; Decode</text>';

      /* Bottom Timeline Ruler */
      var timeline =
        '<rect x="20" y="220" width="680" height="38" rx="8" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<text x="34" y="243" font-size="10.5" font-weight="600" fill="' +
        MUTED +
        '">0s</text>' +
        '<text x="676" y="243" text-anchor="end" font-size="10.5" font-weight="600" fill="' +
        MUTED +
        '">7.0s</text>' +
        (streaming
          ? '<rect x="58" y="229" width="62" height="20" rx="5" fill="rgba(74,222,128,0.22)" stroke="' +
            GREEN +
            '" stroke-width="1.2"/>' +
            '<text x="89" y="243" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
            GREEN +
            '">0.7s</text>' +
            '<rect x="130" y="232" width="44" height="14" rx="4" fill="' +
            BLUE +
            '" opacity="0.8"/>' +
            '<rect x="180" y="232" width="44" height="14" rx="4" fill="' +
            BLUE +
            '" opacity="0.7"/>' +
            '<rect x="230" y="232" width="44" height="14" rx="4" fill="' +
            BLUE +
            '" opacity="0.6"/>' +
            '<rect x="280" y="232" width="44" height="14" rx="4" fill="' +
            BLUE +
            '" opacity="0.55"/>' +
            '<rect x="330" y="232" width="44" height="14" rx="4" fill="' +
            BLUE +
            '" opacity="0.5"/>' +
            '<rect x="380" y="232" width="44" height="14" rx="4" fill="' +
            BLUE +
            '" opacity="0.45"/>' +
            '<text x="542" y="243" text-anchor="middle" font-size="11" font-weight="600" fill="' +
            GREEN +
            '">Steady SSE tokens flow out!</text>'
          : '<rect x="58" y="229" width="516" height="20" rx="5" fill="rgba(248,113,113,0.18)" stroke="' +
            RED +
            '" stroke-width="1.2"/>' +
            '<text x="316" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="' +
            RED +
            '">DEAD AIR: 6.8 seconds staring at blank screen</text>' +
            '<rect x="580" y="229" width="66" height="20" rx="5" fill="#475569"/>' +
            '<text x="613" y="243" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
            TXT +
            '">DUMP</text>');

      return svgShell(
        "Restaurant starter bread analogy explaining TTFT vs TPOT and SSE streaming",
        defs +
          topBar(
            "Restaurant Table -> AI Chat Streaming",
            streaming ? "TTFT 0.7s · SSE ON" : "WAIT 7.0s · NO STREAM",
            streaming ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
            streaming ? GREEN : RED,
            streaming ? GREEN : RED,
            174
          ) +
          bg +
          lamp +
          diner +
          table +
          plate +
          clock +
          middle +
          kitchen +
          timeline
      );
    }
  };

  /* ------------------------------------------------------------------ */
  /* CH 16: Prompt Caching, Routing & Cost                              */
  /* ------------------------------------------------------------------ */
  window.NCA_A2UI_PACKS.ch16_caching_routing_cost = {
    surfaceId: "surf_ch16",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Clinic Triage Desk vs Neurosurgeon",
    ahaLine:
      "Send routine fevers to the affordable nurse desk and repeated FAQs to the cache stamp so the neurosurgeon handles only hard cases.",
    initialData: { mode: "smart_route", small_pct: 75 },
    controls: [
      {
        id: "ch16_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Routing Strategy",
        options: [
          { value: "smart_route", label: "Smart Triage ($7.2k/mo)" },
          { value: "all_surgeon", label: "All Neurosurgeon ($30k/mo)" }
        ]
      },
      {
        id: "ch16_small_pct",
        kind: "slider",
        bind: "/small_pct",
        label: "Nurse Desk / Small Model %",
        min: 0,
        max: 90,
        step: 5,
        unit: "%"
      }
    ],
    steps: [
      {
        title: "Cache desk first ($0)",
        text: "Repeated system prefixes and exact FAQs hit cache at near-zero cost. Keep timestamps at the end of prompts."
      },
      {
        title: "Nurse desk handles routine",
        text: "Send simple extraction, tagging, and mild queries to a fast small model costing $0.002 instead of $0.030."
      },
      {
        title: "Escalate complex cases",
        text: "Reserve the expensive frontier neurosurgeon only for hard reasoning verified by your golden eval set."
      }
    ],
    metrics: function (data) {
      var smart = data.mode !== "all_surgeon";
      var sp = Math.max(0, Math.min(90, Number(data.small_pct == null ? 75 : data.small_pct)));
      if (!smart) {
        return [
          { label: "Monthly Bill", value: "$30.0k", tone: "red" },
          { label: "Cache Hit", value: "0%", tone: "red" },
          { label: "Nurse / Small", value: "0%", tone: "amber" },
          { label: "Surgeon Load", value: "100%", tone: "red" }
        ];
      }
      var remaining = 800000;
      var smallCalls = (remaining * sp) / 100;
      var bigCalls = remaining - smallCalls;
      var cost = smallCalls * 0.002 + bigCalls * 0.03;
      var savedPct = Math.round(((30000 - cost) / 30000) * 100);
      return [
        { label: "Monthly Bill", value: "$" + (cost / 1000).toFixed(1) + "k", tone: cost <= 10000 ? "green" : "amber" },
        { label: "Saved vs $30k", value: savedPct + "%", tone: savedPct >= 60 ? "green" : "blue" },
        { label: "Nurse / Small", value: sp + "%", tone: "blue" },
        { label: "Surgeon Load", value: 100 - sp + "%", tone: "base" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Clinic Triage Desk vs Neurosurgeon", subtitle: "Route 1M monthly calls across Cache ($0), Nurse ($0.002), and Surgeon ($0.030)." },
      { id: "scene", component: "IllustratedScene", svgKey: "ch16_caching_routing_cost" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var smart = data.mode !== "all_surgeon";
      var sp = Math.max(0, Math.min(90, Number(data.small_pct == null ? 75 : data.small_pct)));
      var bp = 100 - sp;
      var bill = smart ? 800000 * ((sp / 100) * 0.002 + (bp / 100) * 0.03) : 30000;
      var billK = (bill / 1000).toFixed(1);
      var savedPct = Math.round(((30000 - bill) / 30000) * 100);
      var barMaxH = 140;
      var barH = Math.max(14, Math.round((bill / 30000) * barMaxH));
      var barY = 210 - barH;
      var billColor = smart ? (bill <= 10000 ? GREEN : AMBER) : RED;

      /* Patient queue silhouettes */
      function patient(px, py, color) {
        return (
          '<circle cx="' +
          px +
          '" cy="' +
          (py - 28) +
          '" r="7" fill="' +
          color +
          '"/>' +
          '<path d="M' +
          (px - 9) +
          " " +
          py +
          " Q" +
          (px - 8) +
          " " +
          (py - 19) +
          " " +
          px +
          " " +
          (py - 19) +
          " Q" +
          (px + 8) +
          " " +
          (py - 19) +
          " " +
          (px + 9) +
          " " +
          py +
          ' Z" fill="' +
          color +
          '" opacity="0.85"/>'
        );
      }

      var patients =
        '<rect x="16" y="42" width="118" height="208" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<text x="75" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        TXT +
        '">1M Calls / mo</text>' +
        '<text x="75" y="80" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">Clinic Queue</text>' +
        patient(44, 146, "#94a3b8") +
        patient(74, 146, "#cbd5e1") +
        patient(104, 146, "#94a3b8") +
        patient(58, 200, "#cbd5e1") +
        patient(92, 200, smart ? AMBER : RED) +
        '<text x="75" y="226" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">Headaches +</text>' +
        '<text x="75" y="239" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">complex cases</text>';

      /* Reception Desk */
      var reception =
        '<rect x="148" y="102" width="76" height="92" rx="8" fill="' +
        SLATE +
        '" stroke="' +
        (smart ? BLUE : RED) +
        '" stroke-width="1.5"/>' +
        /* Cross emblem */
        '<rect x="182" y="114" width="8" height="22" rx="2" fill="' +
        (smart ? BLUE : RED) +
        '"/>' +
        '<rect x="175" y="121" width="22" height="8" rx="2" fill="' +
        (smart ? BLUE : RED) +
        '"/>' +
        '<text x="186" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        TXT +
        '">Triage</text>' +
        '<text x="186" y="170" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">Router</text>' +
        '<text x="186" y="185" text-anchor="middle" font-size="10.5" font-weight="600" fill="' +
        (smart ? GREEN : RED) +
        '">' +
        (smart ? "ACTIVE" : "BYPASS") +
        "</text>" +
        '<line x1="134" y1="148" x2="148" y2="148" stroke="#64748b" stroke-width="2"/>';

      /* Curved routing paths */
      var paths =
        '<path d="M224 128 C242 128, 240 73, 258 73" fill="none" stroke="' +
        (smart ? GREEN : "#2c3340") +
        '" stroke-width="' +
        (smart ? "2.4" : "1.2") +
        '" stroke-dasharray="' +
        (smart ? "0" : "4,4") +
        '"/>' +
        '<path d="M224 148 L258 148" fill="none" stroke="' +
        (smart ? BLUE : "#2c3340") +
        '" stroke-width="' +
        (smart ? "2.6" : "1.2") +
        '" stroke-dasharray="' +
        (smart ? "0" : "4,4") +
        '"/>' +
        '<path d="M224 168 C242 168, 240 218, 258 218" fill="none" stroke="' +
        (smart ? AMBER : RED) +
        '" stroke-width="' +
        (smart ? "2" : "3.5") +
        '"/>';

      /* Desk 1: Cache Desk */
      var cacheDesk =
        '<rect x="258" y="42" width="262" height="62" rx="9" fill="' +
        SLATE +
        '" stroke="' +
        (smart ? GREEN : BORDER) +
        '" stroke-width="1.4" opacity="' +
        (smart ? "1" : "0.45") +
        '"/>' +
        /* Rubber stamp icon */
        '<rect x="275" y="69" width="28" height="10" rx="2" fill="' +
        (smart ? GREEN : "#64748b") +
        '"/>' +
        '<rect x="285" y="57" width="8" height="12" rx="2" fill="#94a3b8"/>' +
        '<circle cx="289" cy="54" r="5" fill="#cbd5e1"/>' +
        '<rect x="272" y="82" width="34" height="4" rx="1" fill="#475569"/>' +
        '<text x="316" y="67" font-size="12" font-weight="700" fill="' +
        TXT +
        '">Cache Desk</text>' +
        '<text x="316" y="85" font-size="10.5" fill="' +
        MUTED +
        '">$0 · FAQ hit</text>' +
        pill(
          422,
          59,
          86,
          26,
          smart ? "rgba(74,222,128,0.16)" : "rgba(100,116,139,0.14)",
          smart ? GREEN : "#475569",
          smart ? "20% HIT" : "0% HIT",
          smart ? GREEN : MUTED,
          10.5
        );

      /* Desk 2: Nurse Desk */
      var nurseDesk =
        '<rect x="258" y="114" width="262" height="64" rx="9" fill="' +
        SLATE +
        '" stroke="' +
        (smart ? BLUE : BORDER) +
        '" stroke-width="1.4" opacity="' +
        (smart ? "1" : "0.45") +
        '"/>' +
        /* Nurse cap + head + stethoscope */
        '<circle cx="289" cy="140" r="8" fill="#d6c2a8"/>' +
        '<path d="M279 132 L283 124 L295 124 L299 132 Z" fill="#f4f4f5"/>' +
        '<line x1="289" y1="126" x2="289" y2="130" stroke="#ef4444" stroke-width="1.8"/>' +
        '<line x1="287" y1="128" x2="291" y2="128" stroke="#ef4444" stroke-width="1.8"/>' +
        '<path d="M276 164 Q277 150 289 150 Q301 150 302 164 Z" fill="#60a5fa"/>' +
        '<path d="M284 151 Q289 161 294 151" fill="none" stroke="#111827" stroke-width="1.6"/>' +
        '<text x="316" y="140" font-size="12" font-weight="700" fill="' +
        TXT +
        '">Nurse Desk</text>' +
        '<text x="316" y="158" font-size="10.5" fill="' +
        MUTED +
        '">$0.002 · Small</text>' +
        pill(
          422,
          133,
          86,
          26,
          smart ? "rgba(96,165,250,0.16)" : "rgba(100,116,139,0.14)",
          smart ? BLUE : "#475569",
          smart ? sp + "% route" : "IDLE",
          smart ? BLUE : MUTED,
          10.5
        );

      /* Desk 3: Neurosurgeon Door */
      var surgeonDesk =
        '<rect x="258" y="188" width="262" height="62" rx="9" fill="' +
        SLATE +
        '" stroke="' +
        (smart ? AMBER : RED) +
        '" stroke-width="' +
        (smart ? "1.4" : "2.2") +
        '"/>' +
        /* Surgical double door icon + surgeon silhouette */
        '<rect x="274" y="199" width="30" height="40" rx="3" fill="#232833" stroke="' +
        (smart ? AMBER : RED) +
        '" stroke-width="1.2"/>' +
        '<line x1="289" y1="199" x2="289" y2="239" stroke="#475569" stroke-width="1.2"/>' +
        '<circle cx="284" cy="212" r="4" fill="#d6c2a8"/>' +
        '<rect x="280" y="217" width="8" height="12" rx="2" fill="#2dd4bf"/>' +
        '<circle cx="298" cy="206" r="2.5" fill="' +
        (smart ? AMBER : RED) +
        '"/>' +
        '<text x="316" y="213" font-size="12" font-weight="700" fill="' +
        TXT +
        '">Neurosurgeon</text>' +
        '<text x="316" y="231" font-size="10.5" fill="' +
        MUTED +
        '">$0.030 · Frontier</text>' +
        pill(
          422,
          206,
          86,
          26,
          smart ? "rgba(251,191,36,0.16)" : "rgba(248,113,113,0.20)",
          smart ? AMBER : RED,
          smart ? bp + "% hard" : "100% ALL!",
          smart ? AMBER : RED,
          10.5
        );

      /* Right panel: Monthly Bill Bar */
      var meterMaxH = 118;
      var meterBarH = Math.max(14, Math.round((bill / 30000) * meterMaxH));
      var meterBarY = 210 - meterBarH;
      var meter =
        '<rect x="536" y="42" width="166" height="208" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<text x="619" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
        TXT +
        '">Monthly Bill</text>' +
        /* $30k Baseline outline */
        '<rect x="562" y="92" width="44" height="118" rx="5" fill="rgba(248,113,113,0.14)" stroke="' +
        RED +
        '" stroke-width="1.2" stroke-dasharray="3,3"/>' +
        '<text x="584" y="84" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">$30k</text>' +
        '<text x="584" y="226" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">Base</text>' +
        /* Active bill bar */
        '<rect x="626" y="' +
        meterBarY +
        '" width="46" height="' +
        meterBarH +
        '" rx="5" fill="' +
        billColor +
        '" opacity="0.88"/>' +
        '<text x="649" y="' +
        (meterBarY - 8) +
        '" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        billColor +
        '">$' +
        billK +
        "k</text>" +
        '<text x="649" y="226" text-anchor="middle" font-size="10.5" fill="' +
        TXT +
        '">Now</text>' +
        '<text x="619" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        (smart ? GREEN : RED) +
        '">' +
        (smart ? "Saved " + savedPct + "%" : "No Savings!") +
        "</text>";

      return svgShell(
        "Clinic triage desk with cache stamp, nurse desk, and neurosurgeon door comparing LLM spend",
        topBar(
          "Clinic Triage -> Caching &amp; Model Routing",
          smart ? "$" + billK + "k/mo (" + savedPct + "% OFF)" : "$30.0k/mo BURN",
          smart ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
          smart ? GREEN : RED,
          smart ? GREEN : RED,
          176
        ) +
          patients +
          reception +
          paths +
          cacheDesk +
          nurseDesk +
          surgeonDesk +
          meter
      );
    }
  };

  /* ------------------------------------------------------------------ */
  /* CH 17: Asyncio Chai Waiter + Dripping Water Tank Token Bucket      */
  /* ------------------------------------------------------------------ */
  window.NCA_A2UI_PACKS.ch17_asyncio_token_bucket = {
    surfaceId: "surf_ch17",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Chai Stall Waiter and a Dripping Water Tank",
    ahaLine:
      "One fast waiter serves three tables while kettles boil (asyncio); a dripping water tank caps burst rushes smoothly without double-slamming (Token Bucket).",
    initialData: { mode: "full_smooth", refill: 2 },
    controls: [
      {
        id: "ch17_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Tank & Stall State",
        options: [
          { value: "full_smooth", label: "Full Tank (5 drops)" },
          { value: "burst_used", label: "Burst Used (2 left)" },
          { value: "empty_429", label: "Empty Dry (429)" }
        ]
      },
      {
        id: "ch17_refill",
        kind: "slider",
        bind: "/refill",
        label: "Faucet Drip Rate (/s)",
        min: 1,
        max: 5,
        step: 1,
        unit: "/s"
      }
    ],
    steps: [
      {
        title: "Waiter never stares at kettles",
        text: "While Kettle 1 boils (network I/O wait), the event loop waiter takes orders for Tables 2 and 3 right away."
      },
      {
        title: "Drip tank holds burst tokens",
        text: "Capacity 5 lets short bursts pass immediately while the steady faucet refills tokens smoothly per second."
      },
      {
        title: "Empty tank returns 429 cleanly",
        text: "Zero tokens left pauses excess callers with HTTP 429 until the next drop lands, protecting downstream APIs."
      }
    ],
    metrics: function (data) {
      var mode = data.mode || "full_smooth";
      var refill = Math.max(1, Math.min(5, Number(data.refill || 2)));
      var drops = mode === "empty_429" ? 0 : mode === "burst_used" ? 2 : 5;
      var waitSec = (1 / refill).toFixed(2) + "s";
      return [
        { label: "Tokens Left", value: drops + " / 5", tone: drops === 0 ? "red" : drops <= 2 ? "amber" : "blue" },
        { label: "Refill Drip", value: "+" + refill + "/s", tone: "blue" },
        { label: "Outlet Status", value: drops === 0 ? "429 DRY" : "200 OK", tone: drops === 0 ? "red" : "green" },
        { label: drops === 0 ? "Retry After" : "Active Kettles", value: drops === 0 ? waitSec : "3 async", tone: drops === 0 ? "amber" : "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Chai Stall Waiter and a Dripping Water Tank", subtitle: "Asyncio keeps 3 kettles boiling while the Token Bucket tank smooths bursts." },
      { id: "scene", component: "IllustratedScene", svgKey: "ch17_asyncio_token_bucket" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var mode = data.mode || "full_smooth";
      var refill = Math.max(1, Math.min(5, Number(data.refill || 2)));
      var drops = mode === "empty_429" ? 0 : mode === "burst_used" ? 2 : 5;
      var retryWait = (1 / refill).toFixed(2);
      var statusColor = drops === 0 ? RED : drops <= 2 ? AMBER : GREEN;

      var defs =
        "<defs>" +
        '<linearGradient id="ch17_water" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#60a5fa" stop-opacity="0.72"/>' +
        '<stop offset="100%" stop-color="#2563eb" stop-opacity="0.82"/>' +
        "</linearGradient>" +
        "</defs>";

      /* Left side: Chai stall */
      var chaiAwning =
        '<rect x="18" y="40" width="336" height="214" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<path d="M28 50 L344 50 L344 68 Q331 76 318 68 Q305 76 292 68 Q279 76 266 68 Q253 76 240 68 Q227 76 214 68 Q201 76 188 68 Q175 76 162 68 Q149 76 136 68 Q123 76 110 68 Q97 76 84 68 Q71 76 58 68 Q45 76 28 68 Z" fill="#293142" stroke="#475569" stroke-width="1"/>' +
        '<text x="186" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        AMBER +
        '">CHAI STALL · asyncio Event Loop</text>';

      /* 3 boiling kettles on stove */
      function kettle(kx, label) {
        return (
          '<rect x="' +
          kx +
          '" y="148" width="34" height="6" rx="2" fill="#334155"/>' +
          '<path d="M' +
          (kx + 6) +
          ' 148 Q' +
          (kx + 11) +
          ' 141 ' +
          (kx + 17) +
          ' 148 Q' +
          (kx + 22) +
          ' 141 ' +
          (kx + 28) +
          ' 148" stroke="#fb923c" stroke-width="1.8" fill="none"/>' +
          '<ellipse cx="' +
          (kx + 17) +
          '" cy="135" rx="13" ry="11" fill="#64748b" stroke="#94a3b8" stroke-width="1"/>' +
          '<path d="M' +
          (kx + 28) +
          " 133 L" +
          (kx + 37) +
          ' 125" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M' +
          (kx + 9) +
          " 126 Q" +
          (kx + 17) +
          " 115 " +
          (kx + 25) +
          ' 126" stroke="#cbd5e1" stroke-width="2" fill="none"/>' +
          '<path d="M' +
          (kx + 12) +
          " 117 Q" +
          (kx + 9) +
          " 107 " +
          (kx + 14) +
          ' 100 M' +
          (kx + 21) +
          " 116 Q" +
          (kx + 18) +
          " 106 " +
          (kx + 23) +
          ' 99" stroke="#e2e8f0" stroke-width="1.4" fill="none" opacity="0.72"/>' +
          '<text x="' +
          (kx + 17) +
          '" y="170" text-anchor="middle" font-size="10.5" fill="' +
          MUTED +
          '">' +
          label +
          "</text>"
        );
      }

      var stove =
        '<rect x="30" y="154" width="142" height="58" rx="6" fill="#1e2430" stroke="#3b4354" stroke-width="1.2"/>' +
        kettle(36, "K1") +
        kettle(82, "K2") +
        kettle(128, "K3") +
        '<text x="101" y="196" text-anchor="middle" font-size="10.5" font-weight="600" fill="' +
        GREEN +
        '">3 kettles boiling</text>';

      /* Waiter serving tables */
      var waiterColor = drops === 0 ? RED : GREEN;
      var waiter =
        '<circle cx="206" cy="128" r="10" fill="#d6c2a8"/>' +
        '<path d="M196 142 L216 142 L219 178 L193 178 Z" fill="' +
        (drops === 0 ? "#475569" : "#2563eb") +
        '"/>' +
        '<path d="M198 178 L194 206 M214 178 L218 206" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
        /* Tray with chai glass */
        '<path d="M214 148 L238 144" stroke="#d6c2a8" stroke-width="3.5" stroke-linecap="round"/>' +
        '<rect x="224" y="138" width="26" height="4" rx="2" fill="#cbd5e1"/>' +
        (drops === 0
          ? '<text x="237" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="' +
            RED +
            '">WAIT</text>'
          : '<rect x="230" y="128" width="8" height="10" rx="1" fill="#fbbf24" opacity="0.88"/>' +
            '<rect x="240" y="128" width="8" height="10" rx="1" fill="#fbbf24" opacity="0.88"/>');

      /* 3 Tables on right of left half */
      function tableRow(ty, label, served) {
        return (
          '<rect x="262" y="' +
          ty +
          '" width="76" height="28" rx="6" fill="' +
          SLATE2 +
          '" stroke="' +
          (served ? GREEN : RED) +
          '" stroke-width="1"/>' +
          '<rect x="271" y="' +
          (ty + 8) +
          '" width="8" height="12" rx="1.5" fill="' +
          (served ? AMBER : "#475569") +
          '"/>' +
          '<text x="307" y="' +
          (ty + 18) +
          '" text-anchor="middle" font-size="10.5" font-weight="600" fill="' +
          (served ? TXT : RED) +
          '">' +
          label +
          "</text>"
        );
      }

      var tables =
        tableRow(96, "Table 1", true) +
        tableRow(136, "Table 2", drops > 0) +
        tableRow(176, "Table 3", drops === 5) +
        pill(52, 222, 268, 22, "rgba(96,165,250,0.12)", BLUE, "1 waiter + 3 kettles = asyncio.gather()", BLUE, 10.5);

      /* Right side: Dripping Water Tank (Token Bucket) */
      var rightPanel =
        '<rect x="368" y="40" width="334" height="214" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<text x="535" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        BLUE +
        '">DRIPPING WATER TANK · Token Bucket (cap=5)</text>';

      /* Overhead pipe + dripping faucet */
      var dropStream = "";
      for (var d = 0; d < Math.min(3, refill); d++) {
        dropStream +=
          '<circle cx="486" cy="' +
          (88 + d * 11) +
          '" r="' +
          (2.2 + refill * 0.4) +
          '" fill="' +
          BLUE +
          '"/>';
      }
      var faucet =
        '<path d="M388 76 L486 76 L486 84" stroke="#64748b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '<rect x="478" y="70" width="16" height="5" rx="2" fill="#94a3b8"/>' +
        dropStream +
        pill(384, 88, 76, 22, "rgba(96,165,250,0.15)", BLUE, "+" + refill + "/s drip", BLUE, 10.5);

      /* Clear cylindrical tank */
      var tankX = 434;
      var tankY = 116;
      var tankW = 104;
      var tankH = 92;
      var fillH = Math.round((drops / 5) * (tankH - 12));
      var fillY = tankY + tankH - 4 - fillH;

      var tankDrops = "";
      var dropCoords = [
        [462, 190],
        [510, 190],
        [486, 174],
        [464, 152],
        [508, 152]
      ];
      for (var i = 0; i < 5; i++) {
        var cx = dropCoords[i][0];
        var cy = dropCoords[i][1];
        if (i < drops) {
          tankDrops +=
            '<path d="M' +
            cx +
            " " +
            (cy - 10) +
            " Q" +
            (cx + 8) +
            " " +
            (cy + 1) +
            " " +
            cx +
            " " +
            (cy + 6) +
            " Q" +
            (cx - 8) +
            " " +
            (cy + 1) +
            " " +
            cx +
            " " +
            (cy - 10) +
            ' Z" fill="#93c5fd" stroke="#e0f2fe" stroke-width="0.9"/>';
        } else {
          tankDrops +=
            '<circle cx="' +
            cx +
            '" cy="' +
            cy +
            '" r="5.5" fill="none" stroke="#334155" stroke-width="1.2" stroke-dasharray="2,2"/>';
        }
      }

      var tank =
        '<rect x="' +
        tankX +
        '" y="' +
        tankY +
        '" width="' +
        tankW +
        '" height="' +
        tankH +
        '" rx="12" fill="#0d1320" stroke="#64748b" stroke-width="2"/>' +
        (fillH > 0
          ? '<rect x="' +
            (tankX + 3) +
            '" y="' +
            fillY +
            '" width="' +
            (tankW - 6) +
            '" height="' +
            fillH +
            '" rx="9" fill="url(#ch17_water)" opacity="0.55"/>'
          : "") +
        tankDrops +
        /* Glass highlight */
        '<line x1="' +
        (tankX + 9) +
        '" y1="' +
        (tankY + 12) +
        '" x2="' +
        (tankX + 9) +
        '" y2="' +
        (tankY + tankH - 12) +
        '" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" opacity="0.22"/>' +
        '<text x="415" y="128" text-anchor="end" font-size="10.5" fill="' +
        MUTED +
        '">5</text>' +
        '<text x="415" y="166" text-anchor="end" font-size="10.5" fill="' +
        MUTED +
        '">3</text>' +
        '<text x="415" y="204" text-anchor="end" font-size="10.5" fill="' +
        MUTED +
        '">0</text>' +
        '<text x="486" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        statusColor +
        '">' +
        drops +
        " / 5 drops</text>";

      /* Outlet pipe + tap */
      var outlet =
        '<line x1="538" y1="184" x2="588" y2="184" stroke="#64748b" stroke-width="7"/>' +
        '<rect x="556" y="170" width="12" height="22" rx="2" fill="' +
        statusColor +
        '"/>' +
        (drops === 0
          ? '<path d="M594 176 L610 192 M610 176 L594 192" stroke="' +
            RED +
            '" stroke-width="3" stroke-linecap="round"/>'
          : '<path d="M588 184 Q606 184 612 204" stroke="' +
            BLUE +
            '" stroke-width="4" stroke-linecap="round" fill="none"/>' +
            '<circle cx="614" cy="210" r="3" fill="' +
            BLUE +
            '"/>') +
        pill(
          574,
          126,
          114,
          30,
          drops === 0 ? "rgba(248,113,113,0.16)" : drops <= 2 ? "rgba(251,191,36,0.16)" : "rgba(74,222,128,0.16)",
          statusColor,
          drops === 0 ? "429 DRY!" : drops <= 2 ? "200 OK (Burst)" : "200 OK",
          statusColor,
          11
        ) +
        '<text x="631" y="238" text-anchor="middle" font-size="10.5" fill="' +
        (drops === 0 ? RED : MUTED) +
        '">' +
        (drops === 0 ? "Wait " + retryWait + "s" : "Smooth flow") +
        "</text>";

      return svgShell(
        "Chai stall waiter with three boiling kettles next to a dripping water tank token bucket",
        defs +
          topBar(
            "Chai Stall + Water Tank -> Asyncio &amp; Token Bucket",
            drops === 0 ? "429 EMPTY · WAIT " + retryWait + "s" : drops + "/5 TOKENS · 200 OK",
            drops === 0 ? "rgba(248,113,113,0.14)" : drops <= 2 ? "rgba(251,191,36,0.14)" : "rgba(74,222,128,0.14)",
            statusColor,
            statusColor,
            188
          ) +
          chaiAwning +
          stove +
          waiter +
          tables +
          rightPanel +
          faucet +
          tank +
          outlet
      );
    }
  };

  /* ------------------------------------------------------------------ */
  /* CH 18: Cooking Dinner in Parallel Waves (DAG & Toposort)           */
  /* ------------------------------------------------------------------ */
  window.NCA_A2UI_PACKS.ch18_dag_toposort_hand = {
    surfaceId: "surf_ch18",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Cooking Dinner in Parallel Waves",
    ahaLine:
      "Chop veggies and boil water together in Wave 1. And always check for impossible recipe loops before turning on the stove.",
    initialData: { mode: "parallel_dag" },
    controls: [
      {
        id: "ch18_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Schedule Mode",
        options: [
          { value: "parallel_dag", label: "Parallel Waves (12m)" },
          { value: "sequential", label: "Sequential (22m)" },
          { value: "cycle_bug", label: "Cycle Bug (Deadlock)" }
        ]
      }
    ],
    steps: [
      {
        title: "Wave 1 runs side-by-side",
        text: "Tasks with zero prerequisites (in-degree 0) like chopping veggies and boiling water run concurrently."
      },
      {
        title: "Wave 2 unlocks cleanly",
        text: "Cooking pasta waits only until both Wave 1 prerequisites finish, cutting total time from 22m to 12m."
      },
      {
        title: "Catch cycles upfront",
        text: "If Chop waits for Boil and Boil waits for Chop, scheduled count never equals task count so reject before running."
      }
    ],
    metrics: function (data) {
      if (data.mode === "cycle_bug") {
        return [
          { label: "Total Time", value: "HUNG ∞", tone: "red" },
          { label: "Scheduled", value: "0 / 4", tone: "red" },
          { label: "Valid DAG?", value: "NO (Loop)", tone: "red" },
          { label: "Wave Count", value: "Deadlock", tone: "amber" }
        ];
      }
      if (data.mode === "sequential") {
        return [
          { label: "Total Time", value: "22 mins", tone: "amber" },
          { label: "Wasted Wait", value: "10 mins", tone: "red" },
          { label: "Scheduled", value: "4 / 4", tone: "blue" },
          { label: "Valid DAG?", value: "Slow Line", tone: "amber" }
        ];
      }
      return [
        { label: "Total Time", value: "12 mins", tone: "green" },
        { label: "Time Saved", value: "10 mins", tone: "green" },
        { label: "Scheduled", value: "4 / 4", tone: "blue" },
        { label: "Valid DAG?", value: "YES (3 waves)", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Cooking Dinner in Parallel Waves", subtitle: "Topological sort runs independent kitchen steps in parallel and flags deadlocks." },
      { id: "scene", component: "IllustratedScene", svgKey: "ch18_dag_toposort_hand" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var mode = data.mode || "parallel_dag";

      function choppingBoard(x, y, border, subTag, subColor, compact) {
        var h = compact ? 64 : 72;
        var tag = subTag || "in-deg 0";
        var col = subColor || GREEN;
        var dy = compact ? -4 : 0;
        return (
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="150" height="' +
          h +
          '" rx="9" fill="' +
          SLATE +
          '" stroke="' +
          border +
          '" stroke-width="1.5"/>' +
          /* Wooden board */
          '<rect x="' +
          (x + 12) +
          '" y="' +
          (y + 18 + dy) +
          '" width="54" height="36" rx="5" fill="#78350f" stroke="#b45309" stroke-width="1"/>' +
          '<circle cx="' +
          (x + 28) +
          '" cy="' +
          (y + 34 + dy) +
          '" r="6" fill="#ef4444"/>' +
          '<circle cx="' +
          (x + 44) +
          '" cy="' +
          (y + 38 + dy) +
          '" r="5" fill="#22c55e"/>' +
          /* Knife */
          '<line x1="' +
          (x + 22) +
          '" y1="' +
          (y + 24 + dy) +
          '" x2="' +
          (x + 56) +
          '" y2="' +
          (y + 24 + dy) +
          '" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>' +
          '<text x="' +
          (x + 76) +
          '" y="' +
          (y + 28 + (compact ? -2 : 4)) +
          '" font-size="11.5" font-weight="700" fill="' +
          TXT +
          '">A: Chop</text>' +
          '<text x="' +
          (x + 76) +
          '" y="' +
          (y + 44 + (compact ? -3 : 4)) +
          '" font-size="10.5" fill="' +
          MUTED +
          '">10 mins</text>' +
          '<text x="' +
          (x + 76) +
          '" y="' +
          (y + 57 + (compact ? -3 : 5)) +
          '" font-size="10.5" fill="' +
          col +
          '">' +
          tag +
          "</text>"
        );
      }

      function boilingPot(x, y, border, active, compact) {
        var h = compact ? 64 : 72;
        var dy = compact ? -5 : 0;
        return (
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="150" height="' +
          h +
          '" rx="9" fill="' +
          SLATE +
          '" stroke="' +
          border +
          '" stroke-width="1.5"/>' +
          /* Pot + lid + flame */
          '<rect x="' +
          (x + 18) +
          '" y="' +
          (y + 28 + dy) +
          '" width="40" height="24" rx="4" fill="#64748b"/>' +
          '<ellipse cx="' +
          (x + 38) +
          '" cy="' +
          (y + 28 + dy) +
          '" rx="20" ry="4" fill="' +
          (active ? "#93c5fd" : "#94a3b8") +
          '"/>' +
          (active
            ? '<path d="M' +
              (x + 28) +
              " " +
              (y + 22 + dy) +
              " Q" +
              (x + 25) +
              " " +
              (y + 13 + dy) +
              " " +
              (x + 31) +
              " " +
              (y + 10 + dy) +
              " M" +
              (x + 42) +
              " " +
              (y + 22 + dy) +
              " Q" +
              (x + 39) +
              " " +
              (y + 13 + dy) +
              " " +
              (x + 45) +
              " " +
              (y + 10 + dy) +
              '" stroke="#e2e8f0" stroke-width="1.4" fill="none" opacity="0.75"/>' +
              '<path d="M' +
              (x + 24) +
              " " +
              (y + 54 + dy) +
              " Q" +
              (x + 31) +
              " " +
              (y + 49 + dy) +
              " " +
              (x + 38) +
              " " +
              (y + 54 + dy) +
              " Q" +
              (x + 45) +
              " " +
              (y + 49 + dy) +
              " " +
              (x + 52) +
              " " +
              (y + 54 + dy) +
              '" stroke="#60a5fa" stroke-width="2" fill="none"/>'
            : "") +
          '<text x="' +
          (x + 76) +
          '" y="' +
          (y + 28 + (compact ? -2 : 4)) +
          '" font-size="11.5" font-weight="700" fill="' +
          TXT +
          '">B: Boil</text>' +
          '<text x="' +
          (x + 76) +
          '" y="' +
          (y + 44 + (compact ? -3 : 4)) +
          '" font-size="10.5" fill="' +
          MUTED +
          '">10 mins</text>' +
          '<text x="' +
          (x + 76) +
          '" y="' +
          (y + 57 + (compact ? -3 : 5)) +
          '" font-size="10.5" fill="' +
          (active ? GREEN : RED) +
          '">' +
          (active ? "in-deg 0" : "stuck") +
          "</text>"
        );
      }

      function pastaPan(x, y, border, dim) {
        return (
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="156" height="84" rx="9" fill="' +
          SLATE +
          '" stroke="' +
          border +
          '" stroke-width="1.5" opacity="' +
          (dim ? "0.4" : "1") +
          '"/>' +
          /* Pan + handle + pasta */
          '<ellipse cx="' +
          (x + 46) +
          '" cy="' +
          (y + 46) +
          '" rx="28" ry="12" fill="#334155" stroke="#94a3b8" stroke-width="1.4"/>' +
          '<ellipse cx="' +
          (x + 46) +
          '" cy="' +
          (y + 44) +
          '" rx="20" ry="7" fill="#fbbf24"/>' +
          '<circle cx="' +
          (x + 42) +
          '" cy="' +
          (y + 42) +
          '" r="3" fill="#ef4444"/>' +
          '<circle cx="' +
          (x + 52) +
          '" cy="' +
          (y + 45) +
          '" r="2.8" fill="#22c55e"/>' +
          '<line x1="' +
          (x + 72) +
          '" y1="' +
          (y + 44) +
          '" x2="' +
          (x + 88) +
          '" y2="' +
          (y + 38) +
          '" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="' +
          (x + 96) +
          '" y="' +
          (y + 38) +
          '" font-size="11.5" font-weight="700" fill="' +
          TXT +
          '">C: Cook</text>' +
          '<text x="' +
          (x + 96) +
          '" y="' +
          (y + 54) +
          '" font-size="10.5" fill="' +
          MUTED +
          '">1 min</text>' +
          '<text x="' +
          (x + 96) +
          '" y="' +
          (y + 70) +
          '" font-size="10.5" fill="' +
          BLUE +
          '">A + B done</text>'
        );
      }

      function dinnerPlate(x, y, border, dim) {
        return (
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="136" height="84" rx="9" fill="' +
          SLATE +
          '" stroke="' +
          border +
          '" stroke-width="1.5" opacity="' +
          (dim ? "0.4" : "1") +
          '"/>' +
          '<ellipse cx="' +
          (x + 46) +
          '" cy="' +
          (y + 50) +
          '" rx="28" ry="12" fill="#e4e4e7"/>' +
          '<ellipse cx="' +
          (x + 46) +
          '" cy="' +
          (y + 47) +
          '" rx="17" ry="7" fill="#f59e0b"/>' +
          '<circle cx="' +
          (x + 46) +
          '" cy="' +
          (y + 42) +
          '" r="3" fill="#22c55e"/>' +
          '<text x="' +
          (x + 98) +
          '" y="' +
          (y + 38) +
          '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
          TXT +
          '">D: Serve</text>' +
          '<text x="' +
          (x + 98) +
          '" y="' +
          (y + 54) +
          '" text-anchor="middle" font-size="10.5" fill="' +
          MUTED +
          '">1 min</text>' +
          '<text x="' +
          (x + 98) +
          '" y="' +
          (y + 70) +
          '" text-anchor="middle" font-size="10.5" fill="' +
          GREEN +
          '">Hot meal!</text>'
        );
      }

      var frame =
        '<rect x="18" y="38" width="684" height="176" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>';

      if (mode === "cycle_bug") {
        var cycle =
          '<text x="360" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
          RED +
          '">IMPOSSIBLE RECIPE: Circular Dependency Detected!</text>' +
          choppingBoard(84, 96, RED, "stuck", RED, false) +
          boilingPot(406, 96, RED, false, false) +
          /* Tangled red cycle arrows cleanly clear of label pills */
          '<path d="M234 108 Q320 76 400 108" stroke="' +
          RED +
          '" stroke-width="2.6" fill="none"/>' +
          '<polygon points="396,100 406,109 393,112" fill="' +
          RED +
          '"/>' +
          '<path d="M406 156 Q320 186 240 156" stroke="' +
          RED +
          '" stroke-width="2.6" fill="none"/>' +
          '<polygon points="244,164 234,155 247,152" fill="' +
          RED +
          '"/>' +
          pill(260, 64, 120, 20, "rgba(248,113,113,0.18)", RED, "Chop waits Boil", RED, 10.5) +
          pill(260, 182, 120, 20, "rgba(248,113,113,0.18)", RED, "Boil waits Chop", RED, 10.5) +
          /* Warning triangle in middle */
          '<polygon points="320,114 337,144 303,144" fill="rgba(248,113,113,0.25)" stroke="' +
          RED +
          '" stroke-width="2"/>' +
          '<text x="320" y="139" text-anchor="middle" font-size="14" font-weight="800" fill="' +
          RED +
          '">!</text>' +
          /* Unreached pasta */
          '<rect x="576" y="100" width="106" height="64" rx="8" fill="#181b22" stroke="#334155" stroke-dasharray="4,4"/>' +
          '<text x="629" y="128" text-anchor="middle" font-size="11" font-weight="600" fill="' +
          MUTED +
          '">C + D Dinner</text>' +
          '<text x="629" y="146" text-anchor="middle" font-size="10.5" fill="' +
          RED +
          '">NEVER REACHED</text>';

        var barRed =
          '<rect x="20" y="222" width="680" height="36" rx="8" fill="rgba(248,113,113,0.12)" stroke="' +
          RED +
          '" stroke-width="1"/>' +
          '<text x="360" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
          RED +
          '">DEADLOCK: Scheduled 0 / 4 tasks · Catch cycle BEFORE starting stove</text>';

        return svgShell(
          "Impossible kitchen cycle where chopping waits for boiling and boiling waits for chopping",
          topBar(
            "Kitchen Recipe -> Cycle Deadlock Bug",
            "HUNG FOREVER · 0/4",
            "rgba(248,113,113,0.14)",
            RED,
            RED,
            168
          ) +
            frame +
            cycle +
            barRed
        );
      }

      if (mode === "sequential") {
        var seq =
          '<text x="360" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
          AMBER +
          '">Slow Single Line: Wait for boiling water BEFORE picking up the knife!</text>' +
          boilingPot(34, 96, AMBER, true, false) +
          '<path d="M184 132 L206 132" stroke="' +
          AMBER +
          '" stroke-width="2.2"/>' +
          '<polygon points="200,127 210,132 200,137" fill="' +
          AMBER +
          '"/>' +
          choppingBoard(212, 96, AMBER, "waits B!", AMBER, false) +
          '<path d="M362 132 L384 132" stroke="' +
          AMBER +
          '" stroke-width="2.2"/>' +
          '<polygon points="378,127 388,132 378,137" fill="' +
          AMBER +
          '"/>' +
          pastaPan(390, 90, BORDER, false) +
          '<path d="M546 132 L556 132" stroke="' +
          AMBER +
          '" stroke-width="2.2"/>' +
          dinnerPlate(556, 90, BORDER, false) +
          '<text x="195" y="192" text-anchor="middle" font-size="11" font-weight="600" fill="' +
          RED +
          '">10m idle</text>' +
          '<text x="373" y="192" text-anchor="middle" font-size="11" font-weight="600" fill="' +
          AMBER +
          '">10 + 10 + 1 + 1</text>';

        var barSlow =
          '<rect x="20" y="222" width="680" height="36" rx="8" fill="' +
          PANEL +
          '" stroke="' +
          BORDER +
          '" stroke-width="1"/>' +
          '<rect x="34" y="232" width="270" height="16" rx="4" fill="' +
          AMBER +
          '" opacity="0.72"/>' +
          '<text x="169" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">Boil 10m</text>' +
          '<rect x="308" y="232" width="270" height="16" rx="4" fill="' +
          RED +
          '" opacity="0.72"/>' +
          '<text x="443" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">Chop 10m (wasted!)</text>' +
          '<rect x="582" y="232" width="44" height="16" rx="4" fill="' +
          BLUE +
          '"/>' +
          '<rect x="630" y="232" width="54" height="16" rx="4" fill="' +
          GREEN +
          '"/>' +
          '<text x="657" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">22m</text>';

        return svgShell(
          "Slow sequential cooking waiting for boiling water before chopping vegetables",
          topBar(
            "Kitchen Recipe -> Sequential Execution",
            "22 MINS · SLOW",
            "rgba(251,191,36,0.14)",
            AMBER,
            AMBER,
            152
          ) +
            frame +
            seq +
            barSlow
        );
      }

      /* parallel_dag */
      var par =
        '<text x="120" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
        GREEN +
        '">WAVE 1 · PARALLEL (10m)</text>' +
        '<text x="364" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
        BLUE +
        '">WAVE 2 · COMBINE (1m)</text>' +
        '<text x="606" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
        GREEN +
        '">WAVE 3 · SERVE (1m)</text>' +
        '<rect x="34" y="62" width="170" height="146" rx="10" fill="rgba(74,222,128,0.06)" stroke="' +
        GREEN +
        '" stroke-width="1" stroke-dasharray="4,4"/>' +
        choppingBoard(44, 68, GREEN, "in-deg 0", GREEN, true) +
        boilingPot(44, 138, GREEN, true, true) +
        /* Arrows from Wave 1 to Wave 2 */
        '<path d="M194 100 C236 100, 240 128, 282 128" fill="none" stroke="' +
        GREEN +
        '" stroke-width="2.2"/>' +
        '<path d="M194 170 C236 170, 240 144, 282 144" fill="none" stroke="' +
        GREEN +
        '" stroke-width="2.2"/>' +
        '<polygon points="278,123 288,128 278,133" fill="' +
        GREEN +
        '"/>' +
        '<polygon points="278,139 288,144 278,149" fill="' +
        GREEN +
        '"/>' +
        pastaPan(288, 96, BLUE, false) +
        /* Arrow Wave 2 to Wave 3 */
        '<path d="M444 138 L528 138" fill="none" stroke="' +
        BLUE +
        '" stroke-width="2.4"/>' +
        '<polygon points="524,133 534,138 524,143" fill="' +
        BLUE +
        '"/>' +
        dinnerPlate(536, 96, GREEN, false);

      var barFast =
        '<rect x="20" y="222" width="680" height="36" rx="8" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<rect x="34" y="232" width="270" height="16" rx="4" fill="' +
        GREEN +
        '" opacity="0.82"/>' +
        '<text x="169" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">Chop + Boil together (10m)</text>' +
        '<rect x="308" y="232" width="44" height="16" rx="4" fill="' +
        BLUE +
        '"/>' +
        '<rect x="356" y="232" width="44" height="16" rx="4" fill="' +
        GREEN +
        '"/>' +
        '<text x="546" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        GREEN +
        '">12m total (10 mins saved!)</text>';

      return svgShell(
        "Parallel kitchen waves chopping veggies and boiling water together in 12 minutes",
        topBar(
          "Cooking Dinner -> DAG Topological Sort",
          "12 MINS · 3 WAVES",
          "rgba(74,222,128,0.14)",
          GREEN,
          GREEN,
          158
        ) +
          frame +
          par +
          barFast
      );
    }
  };

  /* ------------------------------------------------------------------ */
  /* CH 19: ER Doctor Checking Vitals Before Hospital Blueprints        */
  /* ------------------------------------------------------------------ */
  window.NCA_A2UI_PACKS.ch19_fde_decomposition = {
    surfaceId: "surf_ch19",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "ER Doctor Checking Vitals Before Hospital Blueprints",
    ahaLine:
      "Measure the real bottleneck before drawing architecture. In freight delays, the stuck warehouse dock beat any flashy GPS AI map.",
    initialData: { mode: "diagnose_first" },
    controls: [
      {
        id: "ch19_mode",
        kind: "toggle",
        bind: "/mode",
        label: "FDE Approach",
        options: [
          { value: "diagnose_first", label: "Check Vitals (2 wk MVP)" },
          { value: "build_blind", label: "Build Blind (4 mo wasted)" }
        ]
      }
    ],
    steps: [
      {
        title: "Diagnose root cause first",
        text: "Ask where late deliveries actually happen. Data showed 70% delay at the loading dock, not highway traffic."
      },
      {
        title: "Skip shiny distractions",
        text: "A 4-month GPS route optimizer looks impressive in slides but moves zero stuck boxes off the ramp."
      },
      {
        title: "Ship a 2-week wedge",
        text: "Build a focused dispatcher dock-alert dashboard on read-only ERP data to prove measurable value fast."
      }
    ],
    metrics: function (data) {
      if (data.mode === "build_blind") {
        return [
          { label: "Time Spent", value: "4 months", tone: "red" },
          { label: "Bottleneck Hit", value: "0% fixed", tone: "red" },
          { label: "Late Deliveries", value: "Still 70%", tone: "red" },
          { label: "Client Trust", value: "Burned", tone: "amber" }
        ];
      }
      return [
        { label: "MVP Delivery", value: "2 weeks", tone: "green" },
        { label: "Real Cause", value: "Dock (70%)", tone: "amber" },
        { label: "Pilot Goal", value: "-15% late", tone: "green" },
        { label: "Access", value: "Read-only", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "ER Doctor Checking Vitals Before Hospital Blueprints", subtitle: "Find the stuck loading dock causing 70% of delays before building GPS AI." },
      { id: "scene", component: "IllustratedScene", svgKey: "ch19_fde_decomposition" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var diag = data.mode !== "build_blind";

      var dockBg =
        '<rect x="18" y="40" width="460" height="214" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<text x="34" y="62" font-size="11.5" font-weight="700" fill="' +
        TXT +
        '">Warehouse Loading Dock</text>' +
        /* Warehouse bay door */
        '<rect x="36" y="76" width="128" height="122" rx="4" fill="#171b24" stroke="#475569" stroke-width="1.5"/>' +
        '<line x1="36" y1="96" x2="164" y2="96" stroke="#2c3340" stroke-width="1"/>' +
        '<line x1="36" y1="116" x2="164" y2="116" stroke="#2c3340" stroke-width="1"/>' +
        '<line x1="36" y1="136" x2="164" y2="136" stroke="#2c3340" stroke-width="1"/>' +
        /* Ground line */
        '<line x1="28" y1="198" x2="466" y2="198" stroke="#475569" stroke-width="2"/>' +
        /* Stuck tilted ramp */
        '<polygon points="164,198 256,198 256,174 164,162" fill="#334155" stroke="' +
        (diag ? AMBER : RED) +
        '" stroke-width="1.8"/>' +
        '<text x="210" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
        (diag ? AMBER : RED) +
        '">STUCK</text>' +
        /* Piled freight boxes */
        '<rect x="116" y="164" width="32" height="32" rx="3" fill="#92400e" stroke="#d97706" stroke-width="1"/>' +
        '<rect x="148" y="164" width="32" height="32" rx="3" fill="#b45309" stroke="#f59e0b" stroke-width="1"/>' +
        '<rect x="132" y="132" width="32" height="32" rx="3" fill="#78350f" stroke="#d97706" stroke-width="1"/>' +
        '<rect x="166" y="132" width="28" height="28" rx="3" fill="#92400e" stroke="#f59e0b" stroke-width="1"/>' +
        (diag
          ? '<circle cx="176" cy="128" r="46" fill="' +
            GREEN +
            '" opacity="0.10" stroke="' +
            GREEN +
            '" stroke-width="1.6" stroke-dasharray="5,4"/>' +
            pill(82, 212, 198, 26, "rgba(74,222,128,0.14)", GREEN, "70% delay found here!", GREEN, 11)
          : '<rect x="180" y="102" width="28" height="28" rx="3" fill="#991b1b" stroke="' +
            RED +
            '" stroke-width="1"/>' +
            '<rect x="196" y="136" width="28" height="28" rx="3" fill="#7f1d1d" stroke="' +
            RED +
            '" stroke-width="1"/>' +
            pill(76, 212, 212, 26, "rgba(248,113,113,0.16)", RED, "Boxes piling up · STILL 70%!", RED, 11));

      /* Delivery truck rear */
      var truck =
        '<rect x="268" y="128" width="94" height="58" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>' +
        '<rect x="362" y="144" width="24" height="42" rx="4" fill="#94a3b8"/>' +
        '<circle cx="292" cy="190" r="9" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
        '<circle cx="348" cy="190" r="9" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
        '<text x="315" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">TRUCK</text>';

      /* ER Doctor OR Blind Builder */
      var person = diag
        ? /* ER Doctor with white coat, stethoscope & clipboard */
          '<circle cx="420" cy="112" r="11" fill="#d6c2a8"/>' +
          '<path d="M404 128 Q420 122 436 128 L438 178 L402 178 Z" fill="#f4f4f5" stroke="#cbd5e1" stroke-width="1"/>' +
          /* Stethoscope around neck */
          '<path d="M413 125 Q420 143 427 125" fill="none" stroke="#1e293b" stroke-width="2.2"/>' +
          '<circle cx="420" cy="144" r="3.5" fill="' +
          GREEN +
          '"/>' +
          /* Clipboard */
          '<rect x="388" y="140" width="20" height="26" rx="2" fill="#92400e" stroke="#e4e4e7" stroke-width="1"/>' +
          '<line x1="392" y1="149" x2="404" y2="149" stroke="' +
          GREEN +
          '" stroke-width="1.6"/>' +
          '<line x1="392" y1="155" x2="402" y2="155" stroke="#e4e4e7" stroke-width="1.4"/>' +
          '<text x="420" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
          GREEN +
          '">ER Doctor</text>' +
          pill(302, 212, 160, 26, "rgba(96,165,250,0.14)", BLUE, "Ship 2-wk dock alert", BLUE, 10.5)
        : /* Builder facing right toward flashy GPS screen */
          '<circle cx="420" cy="114" r="11" fill="#d6c2a8"/>' +
          '<path d="M408 106 Q420 96 432 106 Z" fill="' +
          AMBER +
          '"/>' +
          '<path d="M404 128 L436 128 L438 178 L402 178 Z" fill="#334155"/>' +
          '<path d="M434 138 L466 126" stroke="#d6c2a8" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="420" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
          RED +
          '">Blind Dev</text>' +
          pill(310, 212, 152, 26, "rgba(248,113,113,0.14)", RED, "Ignored dock!", RED, 10.5);

      /* Right panel: Flashy GPS AI Route Map */
      var gpsOpacity = diag ? "0.42" : "1";
      var gpsStroke = diag ? "#334155" : RED;
      var gps =
        '<rect x="494" y="40" width="208" height="214" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        gpsStroke +
        '" stroke-width="' +
        (diag ? "1" : "2") +
        '" opacity="' +
        gpsOpacity +
        '"/>' +
        '<text x="598" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
        (diag ? MUTED : AMBER) +
        '">GPS AI Route Map</text>' +
        /* Mini map screen */
        '<rect x="514" y="80" width="168" height="106" rx="8" fill="#0d1320" stroke="#3b4354" stroke-width="1"/>' +
        '<path d="M528 164 Q568 100 606 140 T670 98" fill="none" stroke="' +
        BLUE +
        '" stroke-width="2.6" stroke-dasharray="5,4"/>' +
        '<circle cx="528" cy="164" r="5" fill="' +
        GREEN +
        '"/>' +
        '<circle cx="670" cy="98" r="5" fill="' +
        RED +
        '"/>' +
        '<text x="598" y="206" text-anchor="middle" font-size="10.5" fill="' +
        MUTED +
        '">(Road traffic optimizer)</text>' +
        pill(
          526,
          216,
          144,
          24,
          diag ? "rgba(100,116,139,0.16)" : "rgba(248,113,113,0.18)",
          diag ? "#475569" : RED,
          diag ? "UNUSED · Skip now" : "4 MONTHS · $0 IMPACT",
          diag ? MUTED : RED,
          10.5
        );

      return svgShell(
        "ER doctor with stethoscope inspecting stuck warehouse loading dock versus unused GPS AI map",
        topBar(
          "ER Vitals Check -> FDE Decomposition",
          diag ? "2-WK MVP · ROOT CAUSE" : "4 MO WASTED · BLIND",
          diag ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
          diag ? GREEN : RED,
          diag ? GREEN : RED,
          176
        ) +
          dockBg +
          truck +
          person +
          gps
      );
    }
  };

  /* ------------------------------------------------------------------ */
  /* CH 20: Two Postmen Ringing With the Same Bill #123                 */
  /* ------------------------------------------------------------------ */
  window.NCA_A2UI_PACKS.ch20_fde_live_debugging = {
    surfaceId: "surf_ch20",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Two Postmen Ringing With the Same Bill #123",
    ahaLine:
      "When two retries ring your bell at the exact same millisecond, only an in-flight lock plus a unique ledger slot stops double payment.",
    initialData: { mode: "with_lock" },
    controls: [
      {
        id: "ch20_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Webhook Guard",
        options: [
          { value: "with_lock", label: "In-Flight Lock + Ledger" },
          { value: "no_lock", label: "No Lock (Paid Twice!)" }
        ]
      }
    ],
    steps: [
      {
        title: "Retries hit simultaneously",
        text: "Slow webhooks time out around 5 seconds, so providers resend Bill #123 while Postman 1 is still on your porch."
      },
      {
        title: "Lock + unique DB slot",
        text: "Bolt the door during flight and stamp #123 SEEN permanently so Postman 2 gets a polite 200 Already Processed."
      },
      {
        title: "Bound your memory cache",
        text: "Keep a fixed LRU cache limit (e.g. max 3) so old sticky notes never pile up and crash the process with OOM."
      }
    ],
    metrics: function (data) {
      if (data.mode === "no_lock") {
        return [
          { label: "Total Paid", value: "Rs 1,000 (2x!)", tone: "red" },
          { label: "Postman 2", value: "Paid Again", tone: "red" },
          { label: "Door Bolt", value: "Unlocked", tone: "red" },
          { label: "Cache Memory", value: "Unbounded OOM", tone: "amber" }
        ];
      }
      return [
        { label: "Total Paid", value: "Rs 500 (1x)", tone: "green" },
        { label: "Postman 2", value: "200 Seen", tone: "blue" },
        { label: "Door Bolt", value: "Locked", tone: "green" },
        { label: "LRU Cache", value: "Capped 3 / 3", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Two Postmen Ringing With the Same Bill #123", subtitle: "Prevent duplicate webhook payouts and unbounded cache leaks under concurrency." },
      { id: "scene", component: "IllustratedScene", svgKey: "ch20_fde_live_debugging" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var locked = data.mode !== "no_lock";

      function postman(px, py, label, outcome, outColor, envelopeFill) {
        return (
          /* Cap & head */
          '<circle cx="' +
          px +
          '" cy="' +
          py +
          '" r="11" fill="#d6c2a8"/>' +
          '<path d="M' +
          (px - 12) +
          " " +
          (py - 4) +
          " L" +
          (px + 14) +
          " " +
          (py - 4) +
          " L" +
          (px + 10) +
          " " +
          (py - 12) +
          " L" +
          (px - 10) +
          " " +
          (py - 12) +
          ' Z" fill="#1e3a8a"/>' +
          '<rect x="' +
          (px + 8) +
          '" y="' +
          (py - 5) +
          '" width="8" height="3" rx="1" fill="#172554"/>' +
          /* Uniform torso */
          '<path d="M' +
          (px - 13) +
          " " +
          (py + 14) +
          " L" +
          (px + 13) +
          " " +
          (py + 14) +
          " L" +
          (px + 15) +
          " " +
          (py + 52) +
          " L" +
          (px - 15) +
          " " +
          (py + 52) +
          ' Z" fill="#2563eb"/>' +
          /* Mail satchel strap */
          '<line x1="' +
          (px - 11) +
          '" y1="' +
          (py + 15) +
          '" x2="' +
          (px + 12) +
          '" y2="' +
          (py + 44) +
          '" stroke="#92400e" stroke-width="4"/>' +
          /* Envelope clearly labeled Bill #123 */
          '<rect x="' +
          (px + 20) +
          '" y="' +
          (py + 10) +
          '" width="86" height="34" rx="4" fill="' +
          envelopeFill +
          '" stroke="#64748b" stroke-width="1.2"/>' +
          '<path d="M' +
          (px + 20) +
          " " +
          (py + 10) +
          " L" +
          (px + 63) +
          " " +
          (py + 28) +
          " L" +
          (px + 106) +
          " " +
          (py + 10) +
          '" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
          '<text x="' +
          (px + 63) +
          '" y="' +
          (py + 35) +
          '" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Bill #123</text>' +
          '<text x="' +
          (px + 16) +
          '" y="' +
          (py + 68) +
          '" font-size="10.5" font-weight="600" fill="' +
          MUTED +
          '">' +
          label +
          "</text>" +
          pill(px + 114, py + 15, 118, 24, "rgba(18,21,28,0.9)", outColor, outcome, outColor, 10.5)
        );
      }

      var leftPorch =
        '<rect x="18" y="40" width="332" height="214" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<text x="34" y="61" font-size="11.5" font-weight="700" fill="' +
        TXT +
        '">Both Arrive at t = 0.001s</text>' +
        postman(56, 88, "Postman 1 (Webhook #1)", locked ? "PAID Rs 500" : "PAID Rs 500!", locked ? GREEN : RED, "#fef3c7") +
        '<line x1="34" y1="164" x2="334" y2="164" stroke="#262d3a" stroke-width="1" stroke-dasharray="4,4"/>' +
        postman(
          56,
          178,
          "Postman 2 (Retry #2)",
          locked ? "200 Already Seen" : "PAID Rs 500 AGAIN",
          locked ? BLUE : RED,
          locked ? "#e0f2fe" : "#fee2e2"
        );

      /* Center: Front Door + Doorbell + Lock Bolt */
      var door =
        '<rect x="366" y="40" width="128" height="214" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        (locked ? GREEN : RED) +
        '" stroke-width="1.6"/>' +
        /* Door panel */
        '<rect x="386" y="66" width="88" height="162" rx="6" fill="#2c241d" stroke="#574a3e" stroke-width="1.5"/>' +
        '<rect x="398" y="80" width="64" height="50" rx="3" fill="#3a3027"/>' +
        '<rect x="398" y="144" width="64" height="66" rx="3" fill="#3a3027"/>' +
        /* Brass knob */
        '<circle cx="462" cy="152" r="5" fill="#fbbf24"/>' +
        /* Doorbell + ring waves */
        '<rect x="372" y="128" width="9" height="16" rx="3" fill="#cbd5e1"/>' +
        '<circle cx="376.5" cy="136" r="2.5" fill="' +
        AMBER +
        '"/>' +
        '<path d="M368 124 Q362 136 368 148" stroke="' +
        AMBER +
        '" stroke-width="1.6" fill="none"/>' +
        '<text x="430" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="' +
        TXT +
        '">FRONT DOOR</text>' +
        /* Sliding Bolt / Padlock */
        (locked
          ? '<rect x="398" y="100" width="64" height="16" rx="4" fill="' +
            GREEN +
            '"/>' +
            '<text x="430" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#09090d">LOCKED</text>' +
            '<text x="430" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
            GREEN +
            '">In-Flight Bolt</text>'
          : '<rect x="398" y="100" width="64" height="16" rx="4" fill="' +
            RED +
            '" opacity="0.25" stroke="' +
            RED +
            '" stroke-width="1.5" stroke-dasharray="3,2"/>' +
            '<text x="430" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="' +
            RED +
            '">OPEN!</text>' +
            '<text x="430" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
            RED +
            '">Race Window!</text>');

      /* Right side: Ledger Book + Cash / LRU cache */
      var rightDesk =
        '<rect x="510" y="40" width="192" height="214" rx="10" fill="' +
        PANEL +
        '" stroke="' +
        BORDER +
        '" stroke-width="1"/>' +
        '<text x="606" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
        TXT +
        '">Ledger &amp; LRU Desk</text>' +
        /* Ledger book */
        '<rect x="526" y="72" width="160" height="72" rx="6" fill="#1b202b" stroke="' +
        (locked ? GREEN : RED) +
        '" stroke-width="1.3"/>' +
        '<text x="538" y="92" font-size="10.5" font-weight="700" fill="' +
        MUTED +
        '">UNIQUE KEY LOG</text>' +
        (locked
          ? '<rect x="536" y="100" width="140" height="28" rx="4" fill="rgba(74,222,128,0.16)" stroke="' +
            GREEN +
            '" stroke-width="1"/>' +
            '<text x="606" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="' +
            GREEN +
            '">#123 SEEN STAMP</text>'
          : '<text x="606" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="' +
            RED +
            '">#123 paid TWICE!</text>' +
            '<text x="606" y="132" text-anchor="middle" font-size="10.5" fill="' +
            RED +
            '">Total: Rs 1,000</text>') +
        /* LRU rack */
        '<text x="606" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
        (locked ? BLUE : RED) +
        '">' +
        (locked ? "Sticky-Note LRU Cap (3)" : "Sticky Notes Unbounded!") +
        "</text>" +
        (locked
          ? '<rect x="530" y="176" width="44" height="32" rx="4" fill="rgba(96,165,250,0.16)" stroke="' +
            BLUE +
            '" stroke-width="1"/>' +
            '<text x="552" y="196" text-anchor="middle" font-size="10.5" fill="' +
            BLUE +
            '">#121</text>' +
            '<rect x="584" y="176" width="44" height="32" rx="4" fill="rgba(96,165,250,0.16)" stroke="' +
            BLUE +
            '" stroke-width="1"/>' +
            '<text x="606" y="196" text-anchor="middle" font-size="10.5" fill="' +
            BLUE +
            '">#122</text>' +
            '<rect x="638" y="176" width="44" height="32" rx="4" fill="rgba(74,222,128,0.18)" stroke="' +
            GREEN +
            '" stroke-width="1.2"/>' +
            '<text x="660" y="196" text-anchor="middle" font-size="10.5" fill="' +
            GREEN +
            '">#123</text>' +
            '<text x="606" y="232" text-anchor="middle" font-size="10.5" fill="' +
            GREEN +
            '">Evicts oldest cleanly</text>'
          : '<rect x="528" y="176" width="38" height="24" rx="3" fill="#991b1b" opacity="0.7" transform="rotate(-8 547 188)"/>' +
            '<rect x="562" y="182" width="38" height="24" rx="3" fill="#b45309" opacity="0.75" transform="rotate(9 581 194)"/>' +
            '<rect x="602" y="176" width="40" height="24" rx="3" fill="#991b1b" opacity="0.8" transform="rotate(-6 622 188)"/>' +
            '<rect x="640" y="184" width="42" height="24" rx="3" fill="#7f1d1d" opacity="0.9" transform="rotate(7 661 196)"/>' +
            '<text x="606" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="' +
            RED +
            '">Desk buried -> OOM!</text>');

      return svgShell(
        "Two postmen ringing the same doorbell with Bill #123 demonstrating idempotency locks",
        topBar(
          "Two Postmen -> Webhook Idempotency Lock",
          locked ? "LOCKED · Rs 500 ONCE" : "RACE BUG · Rs 1,000!",
          locked ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
          locked ? GREEN : RED,
          locked ? GREEN : RED,
          172
        ) +
          leftPorch +
          door +
          rightDesk
      );
    }
  };

  /* ------------------------------------------------------------------ */
  /* CH 21: Safe Fast Lane vs 'No, Policy' Roadblock                    */
  /* ------------------------------------------------------------------ */
  window.NCA_A2UI_PACKS.ch21_fde_stakeholders = {
    surfaceId: "surf_ch21",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Safe Fast Lane vs 'No, Policy' Roadblock",
    ahaLine:
      "Replace flat policy refusals with a guardrail express lane and a backup exit ramp so executives trust your judgment.",
    initialData: { mode: "fast_lane" },
    controls: [
      {
        id: "ch21_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Stakeholder Response",
        options: [
          { value: "fast_lane", label: "Safe Fast Lane" },
          { value: "block", label: "'No, Policy' Roadblock" }
        ]
      }
    ],
    steps: [
      {
        title: "Acknowledge Friday urgency",
        text: "Never act like a blocker. Validate the business goal first, then name the exact financial risk plainly."
      },
      {
        title: "Offer a guardrail express lane",
        text: "Ship drafts with 1-click approval Friday, then unlock full auto-send once verified accuracy hits 98%."
      },
      {
        title: "Keep a backup demo ramp",
        text: "Always have a clearly labeled rollback or backup recording ready instead of rewriting auth before a CEO call."
      }
    ],
    metrics: function (data) {
      if (data.mode === "block") {
        return [
          { label: "Demo Status", value: "Stalled", tone: "red" },
          { label: "Exec Trust", value: "Roadblock", tone: "red" },
          { label: "Wrong Payout", value: "Unaddressed", tone: "amber" },
          { label: "Rollback Plan", value: "None", tone: "red" }
        ];
      }
      return [
        { label: "Friday Demo", value: "Ships Safe", tone: "green" },
        { label: "Guardrail", value: "1-Click Approve", tone: "blue" },
        { label: "Auto Gate", value: ">= 98% match", tone: "green" },
        { label: "Backup Ramp", value: "Ready", tone: "blue" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Safe Fast Lane vs 'No, Policy' Roadblock", subtitle: "Guide executives onto a safe guardrail demo lane with a rollback parachute." },
      { id: "scene", component: "IllustratedScene", svgKey: "ch21_fde_stakeholders" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var fast = data.mode !== "block";

      /* Highway canvas */
      var bg =
        '<rect x="16" y="38" width="688" height="214" rx="10" fill="#0d1118" stroke="' +
        BORDER +
        '" stroke-width="1"/>';

      /* Upper road: RED BLOCKED ROAD */
      var upperRoad =
        '<path d="M18 148 L220 148 C276 148, 290 88, 360 88 L702 88" fill="none" stroke="' +
        (fast ? "#1d222c" : "#2e1a1e") +
        '" stroke-width="46" stroke-linecap="butt"/>' +
        '<path d="M220 148 C276 148, 290 88, 360 88 L698 88" fill="none" stroke="' +
        (fast ? "#334155" : RED) +
        '" stroke-width="2" stroke-dasharray="10,8" opacity="' +
        (fast ? "0.45" : "0.75") +
        '"/>';

      /* Lower road: GREEN EXPRESS LANE */
      var lowerRoad =
        '<path d="M220 148 C276 148, 290 192, 360 192 L702 192" fill="none" stroke="' +
        (fast ? "#132920" : "#181b22") +
        '" stroke-width="50" stroke-linecap="butt"/>' +
        /* Safety green guardrail */
        '<path d="M280 218 L698 218" fill="none" stroke="' +
        (fast ? GREEN : "#334155") +
        '" stroke-width="4" stroke-linecap="round" opacity="' +
        (fast ? "0.9" : "0.35") +
        '"/>' +
        '<path d="M220 148 C276 148, 290 192, 360 192 L698 192" fill="none" stroke="' +
        (fast ? GREEN : "#475569") +
        '" stroke-width="2" stroke-dasharray="10,8" opacity="' +
        (fast ? "0.85" : "0.4") +
        '"/>';

      /* Main entry road left */
      var entryRoad =
        '<rect x="18" y="123" width="210" height="50" fill="#1a1f29"/>' +
        '<line x1="22" y1="148" x2="218" y2="148" stroke="#64748b" stroke-width="2" stroke-dasharray="10,8"/>';

      /* Traffic cones + barricade on upper left branch */
      function cone(cx, cy) {
        return (
          '<polygon points="' +
          cx +
          "," +
          (cy - 18) +
          " " +
          (cx + 9) +
          "," +
          (cy + 4) +
          " " +
          (cx - 9) +
          "," +
          (cy + 4) +
          '" fill="#ef4444" stroke="#fca5a5" stroke-width="0.8"/>' +
          '<rect x="' +
          (cx - 5) +
          '" y="' +
          (cy - 8) +
          '" width="10" height="4" fill="#f8fafc"/>'
        );
      }

      var barricade =
        '<g opacity="' +
        (fast ? "0.52" : "1") +
        '">' +
        cone(404, 88) +
        cone(404, 108) +
        cone(424, 98) +
        '<rect x="442" y="64" width="124" height="42" rx="6" fill="rgba(127,29,29,0.9)" stroke="' +
        RED +
        '" stroke-width="2"/>' +
        '<text x="504" y="83" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fecaca">NO, POLICY!</text>' +
        '<text x="504" y="98" text-anchor="middle" font-size="10.5" fill="#fca5a5">Flat refusal</text>' +
        "</g>";

      /* Express Lane overhead sign + Backup parachute exit */
      var expressSign =
        '<g opacity="' +
        (fast ? "1" : "0.42") +
        '">' +
        pill(348, 152, 206, 26, "rgba(19,41,32,0.96)", GREEN, "Safe Friday Demo + Guardrail", GREEN, 10.5) +
        /* Exit ramp / Backup Demo parachute */
        '<path d="M566 196 Q604 196 620 144" fill="none" stroke="' +
        BLUE +
        '" stroke-width="2.6" stroke-dasharray="5,4"/>' +
        '<path d="M604 134 Q620 112 636 134 Z" fill="rgba(96,165,250,0.28)" stroke="' +
        BLUE +
        '" stroke-width="1.5"/>' +
        '<line x1="607" y1="134" x2="620" y2="146" stroke="' +
        BLUE +
        '" stroke-width="1.2"/>' +
        '<line x1="633" y1="134" x2="620" y2="146" stroke="' +
        BLUE +
        '" stroke-width="1.2"/>' +
        pill(572, 148, 118, 22, "rgba(96,165,250,0.16)", BLUE, "Backup Demo", BLUE, 10.5) +
        "</g>";

      /* Executive Sedan Car */
      var carX = fast ? 268 : 272;
      var carY = fast ? 158 : 100;
      var carRot = fast ? "15" : "-22";
      var car =
        '<g transform="translate(' +
        carX +
        "," +
        carY +
        ") rotate(" +
        carRot +
        ')">' +
        /* Headlight cone */
        (fast
          ? '<polygon points="48,14 104,-2 104,34" fill="' +
            GREEN +
            '" opacity="0.14"/>'
          : '<circle cx="-4" cy="10" r="5" fill="' +
            RED +
            '" opacity="0.8"/>' +
            '<circle cx="-4" cy="22" r="5" fill="' +
            RED +
            '" opacity="0.8"/>') +
        /* Sedan body */
        '<rect x="0" y="6" width="60" height="24" rx="7" fill="#e4e4e7" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M12 6 L20 -6 L42 -6 L50 6 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>' +
        /* Exec silhouette head in windshield */
        '<circle cx="36" cy="0" r="4" fill="#1e293b"/>' +
        '<circle cx="14" cy="30" r="6" fill="#0f172a" stroke="#64748b" stroke-width="2"/>' +
        '<circle cx="46" cy="30" r="6" fill="#0f172a" stroke="#64748b" stroke-width="2"/>' +
        "</g>";

      /* Status callout near car */
      var carNote = fast
        ? '<text x="120" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
          GREEN +
          '">VIP Exec Cruises Safe</text>' +
          '<text x="120" y="117" text-anchor="middle" font-size="10.5" fill="' +
          MUTED +
          '">1-click approve -> 98% gate</text>'
        : '<text x="120" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="' +
          RED +
          '">Stalled at Cones!</text>' +
          '<text x="120" y="117" text-anchor="middle" font-size="10.5" fill="' +
          MUTED +
          '">Exec sees a blocker</text>';

      var bottomLegend =
        pill(
          28,
          224,
          664,
          20,
          fast ? "rgba(74,222,128,0.10)" : "rgba(248,113,113,0.10)",
          fast ? GREEN : RED,
          fast
            ? "Draft + 1-click Friday -> Track 10 days -> Flip auto-send at 98% verified accuracy"
            : "Flat 'No, policy' stalls the demo instead of offering a safe supervised path",
          fast ? GREEN : RED,
          10.5
        );

      return svgShell(
        "Highway fork contrasting a red blocked No Policy cone barricade with a green safe express lane",
        topBar(
          "Highway Fork -> Stakeholder Tradeoffs",
          fast ? "FAST LANE · SAFE DEMO" : "BLOCKED · NO POLICY",
          fast ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
          fast ? GREEN : RED,
          fast ? GREEN : RED,
          174
        ) +
          bg +
          upperRoad +
          lowerRoad +
          entryRoad +
          barricade +
          expressSign +
          car +
          carNote +
          bottomLegend
      );
    }
  };
})();
