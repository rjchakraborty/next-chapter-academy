/* Next Chapter A2UI Visual Explainer Pack: Chapters 22-28
 * Anchored directly to Everyday Analogies in data/curriculum.json.
 * Pure inline SVG, obsidian palette, zero external URLs, zero em dashes.
 */
(function () {
  window.NCA_A2UI_PACKS = window.NCA_A2UI_PACKS || {};

  var SVG_OPEN = function (ariaLabel) {
    return (
      '<svg viewBox="0 0 720 270" role="img" aria-label="' +
      ariaLabel +
      '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;">'
    );
  };

  var FONT = "system-ui,-apple-system,Segoe UI,Roboto,sans-serif";

  function bgBase() {
    return (
      '<rect width="720" height="270" rx="14" fill="#09090d"/>' +
      '<rect x="1" y="1" width="718" height="268" rx="13" fill="none" stroke="#22252e" stroke-width="1"/>'
    );
  }

  function pill(x, y, w, h, fill, stroke, text, textColor, fontSize) {
    var fs = fontSize || 11;
    var ty = Math.round(y + h / 2 + fs * 0.35);
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.round(h / 2) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="' + ty + '" text-anchor="middle" font-family="' + FONT +
      '" font-size="' + fs + '" font-weight="600" fill="' + textColor + '">' + text + '</text>'
    );
  }

  function footerBar(text, color) {
    var c = color || "#a1a1aa";
    return (
      '<rect x="18" y="236" width="684" height="24" rx="7" fill="#13161c" stroke="#252a34" stroke-width="1"/>' +
      '<text x="360" y="252" text-anchor="middle" font-family="' + FONT +
      '" font-size="11" font-weight="600" fill="' + c + '">' + text + '</text>'
    );
  }

  function drawChef(cx, cy, opts) {
    var o = opts || {};
    var hatFill = o.hatFill || "#e4e4e7";
    var bodyFill = o.bodyFill || "#272b36";
    var stroke = o.stroke || "#3f4654";
    var skin = o.skin || "#d6c2ae";
    var s = o.scale || 1;
    var face = o.mood === "active"
      ? '<circle cx="-4" cy="2" r="1.3" fill="#1a1d24"/><circle cx="4" cy="2" r="1.3" fill="#1a1d24"/><ellipse cx="0" cy="7" rx="3" ry="2" fill="#1a1d24"/>'
      : o.mood === "stress"
      ? '<circle cx="-4" cy="2" r="1.3" fill="#1a1d24"/><circle cx="4" cy="2" r="1.3" fill="#1a1d24"/><path d="M-4 8 Q0 5 4 8" fill="none" stroke="#1a1d24" stroke-width="1.4" stroke-linecap="round"/>'
      : '<circle cx="-4" cy="2" r="1.2" fill="#1a1d24"/><circle cx="4" cy="2" r="1.2" fill="#1a1d24"/><line x1="-3" y1="7" x2="3" y2="7" stroke="#1a1d24" stroke-width="1.3" stroke-linecap="round"/>';
    var apron = o.apron || "#3b4252";
    return (
      '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' +
      // Puffy chef hat
      '<circle cx="-8" cy="-22" r="8" fill="' + hatFill + '"/>' +
      '<circle cx="0" cy="-25" r="9.5" fill="' + hatFill + '"/>' +
      '<circle cx="8" cy="-22" r="8" fill="' + hatFill + '"/>' +
      '<rect x="-12" y="-17" width="24" height="8" rx="2" fill="' + hatFill + '" stroke="#b4b8c2" stroke-width="0.6"/>' +
      // Head
      '<circle cx="0" cy="3" r="12" fill="' + skin + '" stroke="' + stroke + '" stroke-width="0.9"/>' +
      face +
      // Torso + apron
      '<path d="M-19 38 C-19 20 -12 16 0 16 C12 16 19 20 19 38 Z" fill="' + bodyFill + '" stroke="' + stroke + '" stroke-width="1"/>' +
      '<path d="M-10 19 L10 19 L13 38 L-13 38 Z" fill="' + apron + '" stroke="' + stroke + '" stroke-width="0.8"/>' +
      '<line x1="-7" y1="19" x2="-4" y2="27" stroke="#e4e4e7" stroke-width="1.1" opacity="0.5"/>' +
      '<line x1="7" y1="19" x2="4" y2="27" stroke="#e4e4e7" stroke-width="1.1" opacity="0.5"/>' +
      '</g>'
    );
  }

  function drawMegaphone(x, y, opts) {
    var o = opts || {};
    var angle = o.angle || 0;
    var color = o.color || "#fbbf24";
    var waves = o.waves
      ? '<path d="M28 -7 Q35 0 28 7" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M35 -12 Q45 0 35 12" fill="none" stroke="' + color + '" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>'
      : "";
    var s = o.scale || 1;
    return (
      '<g transform="translate(' + x + ',' + y + ') rotate(' + angle + ') scale(' + s + ')">' +
      '<rect x="-14" y="-5" width="7" height="10" rx="2" fill="#3f4654"/>' +
      '<rect x="-10" y="4" width="5" height="12" rx="2" fill="#525a6b" transform="rotate(-14 -8 4)"/>' +
      '<polygon points="-7,-5 22,-13 22,13 -7,5" fill="' + color + '" stroke="#09090d" stroke-width="1.1"/>' +
      '<ellipse cx="22" cy="0" rx="3.5" ry="13" fill="#1a1d24" stroke="' + color + '" stroke-width="1.4"/>' +
      waves +
      '</g>'
    );
  }

  function drawPersonHead(cx, cy, color, mood, hasGlass) {
    var eye = mood === "angry"
      ? '<path d="M-5 -2 L-1 0 M5 -2 L1 0" stroke="#09090d" stroke-width="1.4" stroke-linecap="round"/>' +
        '<circle cx="-3" cy="1.5" r="1" fill="#09090d"/><circle cx="3" cy="1.5" r="1" fill="#09090d"/>' +
        '<path d="M-4 7 Q0 3.5 4 7" fill="none" stroke="#09090d" stroke-width="1.4" stroke-linecap="round"/>'
      : '<circle cx="-3.5" cy="0" r="1.2" fill="#09090d"/><circle cx="3.5" cy="0" r="1.2" fill="#09090d"/>' +
        '<path d="M-4 4.5 Q0 8 4 4.5" fill="none" stroke="#09090d" stroke-width="1.4" stroke-linecap="round"/>';
    var glass = hasGlass
      ? '<path d="M12 10 L21 10 L19 19 L14 19 Z" fill="#60a5fa" opacity="0.85" stroke="#e4e4e7" stroke-width="1"/>' +
        '<line x1="16.5" y1="19" x2="16.5" y2="25" stroke="#e4e4e7" stroke-width="1.2"/>' +
        '<line x1="13" y1="25" x2="20" y2="25" stroke="#e4e4e7" stroke-width="1.2"/>' +
        '<line x1="19" y1="10" x2="22" y2="5" stroke="#4ade80" stroke-width="1.4"/>'
      : "";
    return (
      '<g transform="translate(' + cx + ',' + cy + ')">' +
      '<circle cx="0" cy="1" r="10.5" fill="' + color + '" stroke="#09090d" stroke-width="1"/>' +
      eye +
      '<path d="M-13 28 C-13 15 -7 12 0 12 C7 12 13 15 13 28 Z" fill="#1f2430" stroke="' + color + '" stroke-width="1.2"/>' +
      glass +
      '</g>'
    );
  }

  function drawPadlock(cx, cy, locked, s) {
    var sc = s || 1;
    var shackle = locked
      ? '<path d="M-11 -4 V-16 A11 11 0 0 1 11 -16 V-4" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/>'
      : '<path d="M-11 -4 V-18 A11 11 0 0 1 11 -18 V-13" fill="none" stroke="#f87171" stroke-width="5" stroke-linecap="round"/>';
    var bodyFill = locked ? "#163022" : "#3a1618";
    var stroke = locked ? "#4ade80" : "#f87171";
    return (
      '<g transform="translate(' + cx + ',' + cy + ') scale(' + sc + ')">' +
      shackle +
      '<rect x="-18" y="-5" width="36" height="28" rx="6" fill="' + bodyFill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<circle cx="0" cy="7" r="4" fill="' + stroke + '"/>' +
      '<rect x="-2" y="9" width="4" height="8" rx="1" fill="' + stroke + '"/>' +
      '</g>'
    );
  }

  function drawBanknote(x, y, label, color) {
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
      '<rect x="0" y="0" width="76" height="32" rx="4" fill="#14291e" stroke="' + color + '" stroke-width="1.6"/>' +
      '<rect x="5" y="4" width="66" height="24" rx="2" fill="none" stroke="' + color + '" stroke-width="0.8" stroke-dasharray="3,2"/>' +
      '<text x="38" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + color + '">' + label + '</text>' +
      '</g>'
    );
  }

  // =========================================================================
  // CHAPTER 22: Python Internals (GIL = One Megaphone in a Kitchen)
  // =========================================================================
  window.NCA_A2UI_PACKS["ch22_python_internals"] = {
    surfaceId: "surf_ch22",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "One Megaphone in a Kitchen Full of Cooks",
    ahaLine: "Standard CPython gives 4 threads just 1 shared megaphone (GIL): great while dropping it for oven timers (I/O), useless for chopping onions faster (CPU).",
    initialData: { mode: "cpu_gil" },
    controls: [
      {
        id: "gil_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Workload Mode",
        options: [
          { value: "cpu_gil", label: "CPU Bound (1 GIL)" },
          { value: "io_async", label: "I/O Wait (Drop Lock)" },
          { value: "multiproc", label: "4 Processes (4 GILs)" }
        ]
      }
    ],
    steps: [
      { title: "1. Shared Megaphone", text: "One cook speaks Python bytecode at a time while other CPU threads wait beside the counter." },
      { title: "2. Drop on Oven Timer", text: "When waiting for an API, DB, or disk reply, CPython releases the GIL so another cook steps up." },
      { title: "3. Build Mini-Kitchens", text: "For heavy math or parsing, multiprocessing spawns separate processes, each with its own GIL." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "cpu_gil";
      if (m === "io_async") {
        return [
          { label: "Active Cooks", value: "4 overlapping", tone: "green" },
          { label: "GIL Wait", value: "Released on I/O", tone: "blue" },
          { label: "Throughput", value: "High (async)", tone: "green" }
        ];
      }
      if (m === "multiproc") {
        return [
          { label: "Processes", value: "4 mini-kitchens", tone: "blue" },
          { label: "Megaphones", value: "4 independent", tone: "green" },
          { label: "CPU Speedup", value: "~4x parallel", tone: "green" }
        ];
      }
      return [
        { label: "Active Cooks", value: "1 of 4 chopping", tone: "red" },
        { label: "Idle Cooks", value: "3 waiting GIL", tone: "amber" },
        { label: "CPU Speedup", value: "1x (blocked)", tone: "red" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "One Megaphone in a Kitchen Full of Cooks", subtitle: "Why CPython threads help I/O waits but not onion-chopping CPU loops" },
      { id: "scene", component: "IllustratedScene", svgKey: "ch22_python_internals" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var m = (data && data.mode) || "cpu_gil";
      if (m === "multiproc") {
        var stalls = "";
        var xs = [20, 194, 368, 542];
        for (var i = 0; i < 4; i++) {
          var sx = xs[i];
          stalls +=
            '<rect x="' + sx + '" y="46" width="158" height="178" rx="10" fill="#13161e" stroke="#2f5741" stroke-width="1.3"/>' +
            pill(sx + 20, 56, 118, 22, "#14291e", "#4ade80", "Kitchen " + (i + 1) + " (PID)", "#4ade80", 11) +
            // Counter & cutting board
            '<rect x="' + (sx + 10) + '" y="160" width="138" height="36" rx="4" fill="#232833" stroke="#3c4352" stroke-width="1"/>' +
            '<rect x="' + (sx + 24) + '" y="152" width="44" height="8" rx="2" fill="#8b6f4e"/>' +
            '<circle cx="' + (sx + 46) + '" cy="148" r="5" fill="#e4e4e7" opacity="0.9"/>' +
            // Chef + own megaphone
            drawChef(sx + 56, 122, { mood: "active", scale: 0.92, apron: "#1f4230" }) +
            drawMegaphone(sx + 102, 118, { color: "#4ade80", waves: true, scale: 0.85, angle: -6 }) +
            '<text x="' + (sx + 79) + '" y="182" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="600" fill="#e4e4e7">Own GIL + RAM</text>' +
            pill(sx + 26, 196, 106, 20, "#0f1e17", "#4ade80", "CPU Core " + (i + 1), "#86efac", 10.5);
        }
        return (
          SVG_OPEN("Four separate mini-kitchens, each with a chef and independent megaphone representing multiprocessing") +
          bgBase() +
          '<text x="360" y="29" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">multiprocessing: 4 Separate Kitchens = 4 Megaphones</text>' +
          stalls +
          footerBar("True parallel CPU execution: each process has its own Python interpreter, memory, and GIL", "#4ade80") +
          '</svg>'
        );
      }

      if (m === "io_async") {
        return (
          SVG_OPEN("Kitchen where one cook waits on a glowing oven timer and drops the GIL megaphone for another cook") +
          bgBase() +
          // Kitchen tile backsplash
          '<rect x="20" y="42" width="680" height="148" rx="10" fill="#12151c" stroke="#282e3b" stroke-width="1"/>' +
          // Hanging shelf & pots
          '<line x1="55" y1="74" x2="290" y2="74" stroke="#3f4654" stroke-width="3" stroke-linecap="round"/>' +
          '<rect x="85" y="74" width="2" height="14" fill="#525a6b"/><circle cx="86" cy="96" r="10" fill="#3b332b" stroke="#606778" stroke-width="1.2"/>' +
          '<rect x="135" y="74" width="2" height="10" fill="#525a6b"/><rect x="122" y="84" width="26" height="14" rx="4" fill="#3b332b" stroke="#606778" stroke-width="1.2"/>' +
          '<text x="360" y="28" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">I/O Wait (asyncio / Threads): Drop Megaphone at the Oven</text>' +
          // Glowing oven on right
          '<rect x="524" y="82" width="154" height="124" rx="8" fill="#1f232c" stroke="#4ade80" stroke-width="1.6"/>' +
          '<rect x="542" y="114" width="118" height="72" rx="5" fill="#2d1f11" stroke="#fbbf24" stroke-width="1.4"/>' +
          '<rect x="562" y="152" width="78" height="16" rx="4" fill="#fbbf24" opacity="0.85"/>' +
          '<text x="601" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#fbbf24">API / DB WAIT</text>' +
          pill(548, 89, 106, 20, "#14291e", "#4ade80", "Timer: 120ms", "#4ade80", 10.5) +
          // Kitchen counter
          '<rect x="28" y="172" width="480" height="44" rx="6" fill="#232833" stroke="#3c4352" stroke-width="1.2"/>' +
          // Cook 1 putting pan toward oven, hands free of megaphone
          drawChef(430, 134, { mood: "idle", apron: "#1f4230" }) +
          pill(372, 62, 116, 22, "#14291e", "#4ade80", "Dropped GIL!", "#4ade80", 11) +
          '<path d="M454 140 L520 140" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4,3"/>' +
          // Megaphone resting on stand and handed to Cook 2
          '<path d="M368 128 Q318 92 262 116" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="5,4"/>' +
          '<polygon points="262,116 271,110 269,120" fill="#4ade80"/>' +
          // Cook 2 actively using megaphone
          drawChef(210, 134, { mood: "active", apron: "#1f354f" }) +
          drawMegaphone(254, 132, { color: "#4ade80", waves: true, scale: 0.9, angle: -4 }) +
          pill(156, 62, 114, 22, "#13263d", "#60a5fa", "Cook 2 Running", "#60a5fa", 11) +
          // Cook 3 & 4 queued cleanly waiting on own ovens
          drawChef(90, 134, { mood: "idle", apron: "#2d3240" }) +
          pill(42, 62, 96, 22, "#1a1d24", "#3f4654", "Next in Queue", "#e4e4e7", 10.5) +
          '<text x="268" y="199" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="600" fill="#e4e4e7">Kitchen Counter = Python Event Loop / Thread Pool</text>' +
          '<text x="601" y="222" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#fbbf24">External I/O runs concurrently</text>' +
          footerBar("While Cook 1 waits on the oven timer (network/API), Cook 2 grabs the megaphone immediately", "#4ade80") +
          '</svg>'
        );
      }

      // Default: cpu_gil
      return (
        SVG_OPEN("Kitchen with 4 cooks around one shared megaphone representing CPython GIL blocking CPU work") +
        bgBase() +
        '<text x="360" y="28" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">CPU-Bound Python Threads: 4 Cooks, Only 1 Shared Megaphone (GIL)</text>' +
        // Kitchen backsplash
        '<rect x="20" y="42" width="680" height="148" rx="10" fill="#12151c" stroke="#282e3b" stroke-width="1"/>' +
        // Counter
        '<rect x="30" y="172" width="660" height="44" rx="6" fill="#232833" stroke="#3c4352" stroke-width="1.2"/>' +
        // Cutting boards and onions
        '<rect x="92" y="164" width="64" height="8" rx="2" fill="#8b6f4e"/>' +
        '<circle cx="112" cy="159" r="6" fill="#e4e4e7"/><circle cx="132" cy="159" r="6" fill="#e4e4e7"/>' +
        '<rect x="300" y="164" width="64" height="8" rx="2" fill="#8b6f4e"/>' +
        '<circle cx="322" cy="159" r="6" fill="#e4e4e7" opacity="0.5"/>' +
        '<rect x="442" y="164" width="64" height="8" rx="2" fill="#8b6f4e"/>' +
        '<circle cx="466" cy="159" r="6" fill="#e4e4e7" opacity="0.5"/>' +
        '<rect x="576" y="164" width="64" height="8" rx="2" fill="#8b6f4e"/>' +
        '<circle cx="600" cy="159" r="6" fill="#e4e4e7" opacity="0.5"/>' +
        // Active Cook 1 shouting into GIL megaphone
        '<rect x="52" y="48" width="168" height="122" rx="10" fill="#2e1f0d" opacity="0.45" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,3"/>' +
        pill(72, 56, 128, 22, "#2f220d", "#fbbf24", "Holds GIL Lock", "#fbbf24", 11) +
        drawChef(118, 134, { mood: "active", apron: "#5c4213" }) +
        drawMegaphone(166, 130, { color: "#fbbf24", waves: true, scale: 0.95, angle: -5 }) +
        // Idle Cooks 2, 3, 4 standing blocked
        drawChef(330, 134, { mood: "idle", hatFill: "#b5b8c2", apron: "#2a2d36" }) +
        drawChef(472, 134, { mood: "idle", hatFill: "#b5b8c2", apron: "#2a2d36" }) +
        drawChef(606, 134, { mood: "idle", hatFill: "#b5b8c2", apron: "#2a2d36" }) +
        pill(282, 56, 96, 22, "#2b1416", "#f87171", "Idle: Wait", "#f87171", 11) +
        pill(424, 56, 96, 22, "#2b1416", "#f87171", "Idle: Wait", "#f87171", 11) +
        pill(558, 56, 96, 22, "#2b1416", "#f87171", "Idle: Wait", "#f87171", 11) +
        '<text x="330" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#a1a1aa">zZz</text>' +
        '<text x="472" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#a1a1aa">zZz</text>' +
        '<text x="606" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#a1a1aa">zZz</text>' +
        '<text x="360" y="199" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="600" fill="#e4e4e7">Only 1 Cook Reads Python Instructions Aloud = Adding More CPU Threads Does Not Speed Up Chops</text>' +
        footerBar("Lesson: use asyncio/threads for API waits, use multiprocessing or C/Rust libs for heavy CPU work", "#fbbf24") +
        '</svg>'
      );
    }
  };

  // =========================================================================
  // CHAPTER 23: Node.js Event Loop (One Fast Bartender)
  // =========================================================================
  window.NCA_A2UI_PACKS["ch23_node_event_loop"] = {
    surfaceId: "surf_ch23",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "One Fast Bartender Sliding Orders to the Kitchen",
    ahaLine: "Node.js flies with 1 fast bartender sliding I/O tickets to the kitchen window, until 1 giant sync ice block freezes the whole bar.",
    initialData: { mode: "non_blocking" },
    controls: [
      {
        id: "loop_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Event Loop State",
        options: [
          { value: "non_blocking", label: "Non-Blocking Bar" },
          { value: "blocked_regex", label: "Giant Ice Block (Regex)" }
        ]
      }
    ],
    steps: [
      { title: "1. Fast Order Taking", text: "The single JS thread takes a request and hands off slow network/DB work to OS sockets and libuv." },
      { title: "2. Kitchen Works in Parallel", text: "While the kitchen prepares 4 orders at once, the bartender already serves the next 46 guests." },
      { title: "3. Never Crush Ice Sync", text: "A bad regex or tight CPU loop freezes the single bartender, dropping health checks across every route." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "non_blocking";
      if (m === "blocked_regex") {
        return [
          { label: "Event Loop Lag", value: "2,000 ms", tone: "red" },
          { label: "Health Checks", value: "504 Timeout", tone: "red" },
          { label: "Kitchen Staff", value: "Idle (no slips)", tone: "amber" }
        ];
      }
      return [
        { label: "Event Loop Lag", value: "< 3 ms", tone: "green" },
        { label: "Guests Served", value: "50 smooth", tone: "blue" },
        { label: "Kitchen Staff", value: "libuv parallel", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "One Fast Bartender Sliding Orders to the Kitchen", subtitle: "Why non-blocking I/O scales effortlessly until a single sync loop stalls every route" },
      { id: "scene", component: "IllustratedScene", svgKey: "ch23_node_event_loop" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var m = (data && data.mode) || "non_blocking";
      if (m === "blocked_regex") {
        return (
          SVG_OPEN("Blocked bartender crushing a giant ice block by hand while angry red guests pile up") +
          bgBase() +
          pill(200, 12, 320, 24, "#331417", "#f87171", "EVENT LOOP FROZEN: 100% CPU (2.0s Sync)", "#f87171", 11.5) +
          // Angry guest queue on left
          '<rect x="18" y="48" width="214" height="176" rx="10" fill="#1d1113" stroke="#7f2b32" stroke-width="1.3"/>' +
          '<text x="125" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#f87171">Angry Queue Backing Up</text>' +
          drawPersonHead(56, 134, "#f87171", "angry", false) +
          drawPersonHead(98, 134, "#fb7185", "angry", false) +
          drawPersonHead(140, 134, "#f87171", "angry", false) +
          drawPersonHead(182, 134, "#fca5a5", "angry", false) +
          pill(42, 82, 68, 20, "#3a1618", "#f87171", "504!", "#fca5a5", 10.5) +
          pill(122, 82, 92, 20, "#3a1618", "#f87171", "/healthz!", "#fca5a5", 10.5) +
          // Bar counter front
          '<rect x="24" y="166" width="202" height="22" rx="4" fill="#3a2326" stroke="#7f2b32" stroke-width="1.2"/>' +
          '<text x="125" y="208" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#fca5a5">All other routes stalled</text>' +
          // Center Bartender crushing GIANT ice block
          '<rect x="244" y="48" width="268" height="176" rx="10" fill="#181214" stroke="#f87171" stroke-width="1.5"/>' +
          '<text x="378" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#fbbf24">Catastrophic Regex / Sync Loop</text>' +
          // Bartender sweating
          drawChef(308, 132, { mood: "stress", hatFill: "#272b36", bodyFill: "#1a1d24", apron: "#3f4654", stroke: "#f87171" }) +
          // Mallet swing
          '<line x1="330" y1="126" x2="368" y2="96" stroke="#8b6f4e" stroke-width="5" stroke-linecap="round"/>' +
          '<rect x="358" y="80" width="26" height="18" rx="3" fill="#a1a1aa" stroke="#09090d" stroke-width="1" transform="rotate(-38 371 89)"/>' +
          // Giant Ice Block
          '<polygon points="366,112 420,94 484,104 500,158 430,174 362,162" fill="#2d4c68" stroke="#93c5fd" stroke-width="2"/>' +
          '<polygon points="384,114 424,102 470,110 456,142 390,140" fill="#60a5fa" opacity="0.3"/>' +
          '<line x1="382" y1="118" x2="374" y2="152" stroke="#e0f2fe" stroke-width="1.3" opacity="0.8"/>' +
          '<line x1="480" y1="116" x2="488" y2="150" stroke="#e0f2fe" stroke-width="1.2" opacity="0.8"/>' +
          '<text x="431" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#e0f2fe">ICE BLOCK</text>' +
          '<text x="431" y="156" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="600" fill="#bfdbfe">O(2^n) backtrack</text>' +
          // Counter under ice
          '<rect x="256" y="172" width="244" height="18" rx="4" fill="#2a2d36" stroke="#3f4654" stroke-width="1"/>' +
          '<text x="378" y="210" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#f87171">1 stuck bartender = whole bar down</text>' +
          // Right dark idle kitchen window
          '<rect x="524" y="48" width="178" height="176" rx="10" fill="#101218" stroke="#282d38" stroke-width="1.2"/>' +
          '<rect x="540" y="76" width="146" height="96" rx="6" fill="#090a0f" stroke="#323846" stroke-width="1.5" stroke-dasharray="4,3"/>' +
          '<text x="613" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="700" fill="#6b7280">libuv Kitchen</text>' +
          '<text x="613" y="134" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#525866">Idle - 0 tickets</text>' +
          '<text x="613" y="152" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#525866">coming in!</text>' +
          '<text x="613" y="206" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#a1a1aa">Workers starved</text>' +
          footerBar("Fix: bound regexes (RE2), stream JSON, move CPU work to Worker Threads, use Promise.allSettled", "#f87171") +
          '</svg>'
        );
      }

      // Default: non_blocking
      return (
        SVG_OPEN("Happy bar guests served by one fast bartender sliding order slips through the libuv kitchen window") +
        bgBase() +
        '<text x="360" y="27" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">Non-Blocking Event Loop: 1 Fast Bartender + Parallel Kitchen (libuv)</text>' +
        // Left happy guests area
        '<rect x="18" y="42" width="232" height="184" rx="10" fill="#12161f" stroke="#263142" stroke-width="1.2"/>' +
        '<text x="134" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#4ade80">50 Happy Guests Served</text>' +
        drawPersonHead(56, 130, "#4ade80", "happy", true) +
        drawPersonHead(116, 130, "#60a5fa", "happy", true) +
        drawPersonHead(178, 130, "#fbbf24", "happy", true) +
        // Bar counter
        '<rect x="28" y="162" width="212" height="22" rx="4" fill="#2c3342" stroke="#475569" stroke-width="1.2"/>' +
        pill(52, 194, 164, 22, "#14291e", "#4ade80", "Next guest instant (&lt;3ms)", "#86efac", 10.5) +
        // Center Bartender sliding tickets
        '<rect x="262" y="42" width="174" height="184" rx="10" fill="#141821" stroke="#334155" stroke-width="1.2"/>' +
        pill(282, 52, 134, 22, "#13263d", "#60a5fa", "JS Main Thread", "#60a5fa", 11) +
        drawChef(334, 126, { mood: "active", hatFill: "#1a1d24", bodyFill: "#1e293b", apron: "#3b82f6", stroke: "#60a5fa" }) +
        // Order slips flying right into kitchen window
        '<rect x="372" y="102" width="38" height="20" rx="3" fill="#fef3c7" stroke="#fbbf24" stroke-width="1" transform="rotate(-8 391 112)"/>' +
        '<text x="391" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#1f2937">REQ</text>' +
        '<path d="M368 134 L452 134" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="4,3"/>' +
        '<polygon points="452,134 443,129 443,139" fill="#60a5fa"/>' +
        '<rect x="274" y="162" width="150" height="22" rx="4" fill="#2c3342" stroke="#60a5fa" stroke-width="1.2"/>' +
        '<text x="349" y="200" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#e4e4e7">Slides slips &amp; moves on</text>' +
        // Right Kitchen Pass-Through Window (libuv)
        '<rect x="448" y="42" width="254" height="184" rx="10" fill="#121821" stroke="#2f5741" stroke-width="1.4"/>' +
        '<text x="575" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#60a5fa">Kitchen Window (OS / libuv)</text>' +
        // Parallel tickets inside kitchen
        '<rect x="466" y="78" width="218" height="32" rx="6" fill="#162332" stroke="#60a5fa" stroke-width="1"/>' +
        '<text x="480" y="99" font-family="' + FONT + '" font-size="11" font-weight="600" fill="#e4e4e7">DB Query Ticket</text>' +
        pill(604, 83, 68, 22, "#14291e", "#4ade80", "12 ms", "#4ade80", 10.5) +
        '<rect x="466" y="118" width="218" height="32" rx="6" fill="#1f2316" stroke="#fbbf24" stroke-width="1"/>' +
        '<text x="480" y="139" font-family="' + FONT + '" font-size="11" font-weight="600" fill="#e4e4e7">LLM HTTP Stream</text>' +
        pill(604, 123, 68, 22, "#2f220d", "#fbbf24", "40 ms", "#fbbf24", 10.5) +
        '<rect x="466" y="158" width="218" height="32" rx="6" fill="#162920" stroke="#4ade80" stroke-width="1"/>' +
        '<text x="480" y="179" font-family="' + FONT + '" font-size="11" font-weight="600" fill="#e4e4e7">File Read (Pool)</text>' +
        pill(604, 163, 68, 22, "#14291e", "#4ade80", "5 ms", "#4ade80", 10.5) +
        '<path d="M466 216 L254 216" fill="none" stroke="#4ade80" stroke-width="1.6" stroke-dasharray="4,4" opacity="0.75"/>' +
        '<polygon points="254,216 262,212 262,220" fill="#4ade80" opacity="0.8"/>' +
        '<text x="575" y="204" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#86efac">Callbacks return ready drinks</text>' +
        footerBar("Promise.allSettled keeps 4 succeeded LLM calls even if #3 hits a 429 rate limit", "#4ade80") +
        '</svg>'
      );
    }
  };

  // =========================================================================
  // CHAPTER 24: REST, Idempotency Keys, Cursor Pagination
  // =========================================================================
  window.NCA_A2UI_PACKS["ch24_rest_http_auth"] = {
    surfaceId: "surf_ch24",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Elevator Buttons, ATM Cash, and Book Bookmarks",
    ahaLine: "Idempotency keys turn scary ATM retries into safe elevator button presses; cursor bookmarks beat re-counting from page 1.",
    initialData: { mode: "safe" },
    controls: [
      {
        id: "rest_mode",
        kind: "toggle",
        bind: "/mode",
        label: "API Pattern",
        options: [
          { value: "safe", label: "Stamped Key + Bookmark" },
          { value: "buggy", label: "Double Cash + Page Flip" }
        ]
      }
    ],
    steps: [
      { title: "1. Elevator = Idempotent", text: "Pressing Floor 5 three times stops at Floor 5 once. Safe retries need no extra side effects." },
      { title: "2. Stamp the ATM Ticket", text: "POST /charge requires an Idempotency-Key so a network retry never dispenses Rs 500 twice." },
      { title: "3. Keep a Bookmark", text: "Cursor pagination passes (created_at, id) to jump directly in O(log N) instead of slow OFFSET scans." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "safe";
      if (m === "buggy") {
        return [
          { label: "ATM Dispensed", value: "Rs 1,000 (2x!)", tone: "red" },
          { label: "Pagination", value: "OFFSET 4.2s", tone: "red" },
          { label: "Feed Quality", value: "Duplicate rows", tone: "amber" }
        ];
      }
      return [
        { label: "ATM Dispensed", value: "Rs 500 (once)", tone: "green" },
        { label: "Pagination", value: "Cursor 3 ms", tone: "blue" },
        { label: "Feed Quality", value: "Zero duplicates", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Elevator Buttons, ATM Cash, and Book Bookmarks", subtitle: "Why idempotency keys stop double charges and cursor bookmarks kill slow OFFSET pages" },
      { id: "scene", component: "IllustratedScene", svgKey: "ch24_rest_http_auth" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var m = (data && data.mode) || "safe";
      var isSafe = m !== "buggy";

      // Elevator panel (safe in both modes for contrast)
      var elevPanel =
        '<rect x="28" y="46" width="102" height="170" rx="8" fill="#181c25" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="79" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">Elevator</text>' +
        '<circle cx="58" cy="92" r="13" fill="#232833" stroke="#475569" stroke-width="1"/>' +
        '<text x="58" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#a1a1aa">6</text>' +
        '<circle cx="100" cy="92" r="13" fill="#14291e" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="100" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#4ade80">5</text>' +
        '<circle cx="58" cy="126" r="13" fill="#232833" stroke="#475569" stroke-width="1"/>' +
        '<text x="58" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#a1a1aa">4</text>' +
        '<circle cx="100" cy="126" r="13" fill="#232833" stroke="#475569" stroke-width="1"/>' +
        '<text x="100" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="11" fill="#a1a1aa">3</text>' +
        '<text x="79" y="160" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#86efac">Pressed 3x</text>' +
        '<text x="79" y="176" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#4ade80">Stops ONCE</text>' +
        pill(38, 188, 82, 20, "#14291e", "#4ade80", "Idempotent", "#4ade80", 10.5);

      // ATM Panel
      var atmStroke = isSafe ? "#4ade80" : "#f87171";
      var atmPanel =
        '<rect x="142" y="46" width="204" height="170" rx="8" fill="#151922" stroke="' + atmStroke + '" stroke-width="1.5"/>' +
        '<text x="244" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#e4e4e7">ATM Cash Slot</text>' +
        // ATM screen
        '<rect x="160" y="74" width="168" height="46" rx="5" fill="#0d131a" stroke="' + atmStroke + '" stroke-width="1.2"/>' +
        '<text x="244" y="94" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="' + atmStroke + '">' +
        (isSafe ? "Stamp: key_88a OK" : "NO KEY! RETRY x2") + '</text>' +
        '<text x="244" y="111" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#e4e4e7">' +
        (isSafe ? "Paid once: Rs 500" : "Double paid: Rs 1,000!") + '</text>' +
        // Stamp badge or missing X
        (isSafe
          ? pill(174, 126, 140, 22, "#14291e", "#4ade80", "Idempotency-Key", "#4ade80", 10.5)
          : pill(174, 126, 140, 22, "#3a1618", "#f87171", "Unstamped Retry!", "#fca5a5", 10.5)) +
        // Cash slot & notes
        '<rect x="178" y="156" width="132" height="10" rx="3" fill="#09090d" stroke="#475569" stroke-width="1"/>' +
        (isSafe
          ? drawBanknote(206, 169, "Rs 500", "#4ade80")
          : drawBanknote(162, 169, "Rs 500", "#f87171") + drawBanknote(246, 169, "Rs 500", "#f87171"));

      // Right Panel: Open Book (Cursor bookmark vs OFFSET flip)
      var bookStroke = isSafe ? "#60a5fa" : "#fbbf24";
      var bookContent =
        '<rect x="372" y="46" width="330" height="170" rx="10" fill="#131720" stroke="' + bookStroke + '" stroke-width="1.4"/>' +
        '<text x="537" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + bookStroke + '">' +
        (isSafe ? "Cursor Bookmark: Instant Jump" : "OFFSET Scan: Flipping From Page 1") + '</text>' +
        // Open Book silhouette
        '<path d="M412 104 Q474 92 537 104 L537 188 Q474 176 412 188 Z" fill="#1e2430" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M537 104 Q600 92 662 104 L662 188 Q600 176 537 188 Z" fill="#232a38" stroke="#64748b" stroke-width="1.2"/>' +
        // Page text lines
        '<line x1="428" y1="120" x2="520" y2="120" stroke="#475569" stroke-width="2"/>' +
        '<line x1="428" y1="134" x2="512" y2="134" stroke="#475569" stroke-width="2"/>' +
        '<line x1="428" y1="148" x2="520" y2="148" stroke="#475569" stroke-width="2"/>' +
        '<line x1="428" y1="162" x2="496" y2="162" stroke="#475569" stroke-width="2"/>' +
        '<line x1="554" y1="120" x2="646" y2="120" stroke="#475569" stroke-width="2"/>' +
        '<line x1="554" y1="134" x2="636" y2="134" stroke="#475569" stroke-width="2"/>' +
        '<line x1="554" y1="148" x2="646" y2="148" stroke="#475569" stroke-width="2"/>' +
        '<line x1="554" y1="162" x2="622" y2="162" stroke="#475569" stroke-width="2"/>' +
        (isSafe
          ? // Vivid Red Silk Bookmark Ribbon + Instant blue arrow
            '<path d="M582 94 L598 94 L598 198 L590 189 L582 198 Z" fill="#f87171" stroke="#09090d" stroke-width="0.9"/>' +
            '<path d="M402 86 Q495 62 586 90" fill="none" stroke="#60a5fa" stroke-width="2.2"/>' +
            '<polygon points="586,90 577,83 579,93" fill="#60a5fa"/>' +
            pill(426, 192, 222, 20, "#13263d", "#60a5fa", "Jump (ts, id=9480) · O(log N)", "#93c5fd", 10.5)
          : // Slow flipping arcs + warning
            '<path d="M428 103 Q462 86 496 103" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3,2"/>' +
            '<path d="M482 103 Q518 84 554 103" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="3,2"/>' +
            '<path d="M536 103 Q574 84 612 103" fill="none" stroke="#f87171" stroke-width="2.2"/>' +
            '<polygon points="612,103 604,95 603,105" fill="#f87171"/>' +
            '<text x="462" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#fbbf24">p.1</text>' +
            '<text x="520" y="83" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#f87171">p.50k</text>' +
            '<text x="586" y="83" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#f87171">p.100k!</text>' +
            pill(422, 192, 230, 20, "#3a1618", "#f87171", "Stalls 4.2s + Duplicate Posts!", "#fca5a5", 10.5));

      return (
        SVG_OPEN(isSafe
          ? "Safe API showing elevator button, stamped ATM paying Rs 500 once, and book jumping straight to red bookmark"
          : "Buggy API showing unstamped ATM paying Rs 1000 twice and slow page flipping with OFFSET pagination") +
        bgBase() +
        '<text x="360" y="29" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (isSafe ? "Safe REST: Stamped ATM Ticket + Instant Cursor Bookmark" : "Buggy REST: Double-Charge Retry + Slow OFFSET Page Flip") + '</text>' +
        elevPanel +
        atmPanel +
        '<line x1="359" y1="48" x2="359" y2="216" stroke="#252b36" stroke-width="1" stroke-dasharray="4,4"/>' +
        bookContent +
        footerBar(
          isSafe
            ? "Composite index (created_at DESC, id DESC) jumps straight to row 9480 regardless of table depth"
            : "Fresh inserts at top push rows down under OFFSET, so users scroll past duplicate items",
          isSafe ? "#4ade80" : "#f87171"
        ) +
        '</svg>'
      );
    }
  };

  // =========================================================================
  // CHAPTER 25: PostgreSQL B-Trees, ACID Locks, Redis Patterns
  // =========================================================================
  window.NCA_A2UI_PACKS["ch25_postgres_mongo_redis"] = {
    surfaceId: "surf_ch25",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Textbook Index, Locked Fridge, and Hot Kitchen Counter",
    ahaLine: "Jump via the textbook index (B-tree), lock the fridge before debiting Rs 100 (ACID), and serve hot repeats from the RAM counter (Redis).",
    initialData: { mode: "protected" },
    controls: [
      {
        id: "db_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Safety Mode",
        options: [
          { value: "protected", label: "Index + Lock + Cache" },
          { value: "race_bug", label: "No Lock (Race Bug)" }
        ]
      }
    ],
    steps: [
      { title: "1. Textbook A-Z Index", text: "A B-tree finds 1 row out of 10 million in ~20 steps, though every extra index slows writes." },
      { title: "2. Padlock the Fridge", text: "Optimistic version checks (WHERE version = 1) or row locks stop two double-taps draining Rs 160 from Rs 100." },
      { title: "3. Hot RAM Counter", text: "Redis holds fast hot responses beside the durable Postgres vault ledger with TTL safety." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "protected";
      if (m === "race_bug") {
        return [
          { label: "Wallet Balance", value: "-Rs 60 (lost!)", tone: "red" },
          { label: "Double-Tap", value: "Rs 160 drained", tone: "red" },
          { label: "Cache Miss", value: "DB Stampede", tone: "amber" }
        ];
      }
      return [
        { label: "B-Tree Lookup", value: "~20 steps / 10M", tone: "blue" },
        { label: "Wallet Safety", value: "Version lock OK", tone: "green" },
        { label: "Redis Hit", value: "< 1 ms RAM", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Textbook Index, Locked Fridge, and Hot Kitchen Counter", subtitle: "Exact B-tree jumps, lost-update protection, and fast TTL caching" },
      { id: "scene", component: "IllustratedScene", svgKey: "ch25_postgres_mongo_redis" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var m = (data && data.mode) || "protected";
      var ok = m !== "race_bug";

      // Col 1: Textbook Index (B-Tree)
      var col1 =
        '<rect x="18" y="44" width="218" height="180" rx="10" fill="#131720" stroke="' + (ok ? "#60a5fa" : "#fbbf24") + '" stroke-width="1.4"/>' +
        '<text x="127" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + (ok ? "#60a5fa" : "#fbbf24") + '">1. Textbook A-Z Index</text>' +
        // Open textbook back index
        '<rect x="40" y="82" width="166" height="90" rx="5" fill="#1e2430" stroke="#64748b" stroke-width="1.2"/>' +
        '<line x1="123" y1="82" x2="123" y2="172" stroke="#475569" stroke-width="1.2"/>' +
        // A-Z side tabs
        '<rect x="206" y="90" width="16" height="16" rx="2" fill="#334155"/><text x="214" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#e4e4e7">A</text>' +
        '<rect x="206" y="114" width="16" height="16" rx="2" fill="' + (ok ? "#1d4ed8" : "#7f2b32") + '"/><text x="214" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#fff">M</text>' +
        '<rect x="206" y="138" width="16" height="16" rx="2" fill="#334155"/><text x="214" y="150" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#e4e4e7">Z</text>' +
        (ok
          ? '<text x="81" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#a1a1aa">Index: M</text>' +
            '<text x="81" y="134" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#60a5fa">-&gt; p.412</text>' +
            '<path d="M98 104 Q142 84 168 122" fill="none" stroke="#60a5fa" stroke-width="2"/>' +
            '<polygon points="168,122 159,117 166,112" fill="#60a5fa"/>' +
            '<rect x="136" y="124" width="58" height="18" rx="3" fill="#13263d" stroke="#60a5fa" stroke-width="1"/>' +
            '<text x="165" y="137" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#93c5fd">Row OK</text>' +
            pill(36, 186, 182, 24, "#13263d", "#60a5fa", "B-Tree: ~20 steps / 10M", "#93c5fd", 10.5)
          : '<line x1="50" y1="100" x2="196" y2="100" stroke="#fbbf24" stroke-width="2"/>' +
            '<line x1="50" y1="118" x2="196" y2="118" stroke="#f87171" stroke-width="2"/>' +
            '<line x1="50" y1="136" x2="196" y2="136" stroke="#f87171" stroke-width="2"/>' +
            '<line x1="50" y1="154" x2="196" y2="154" stroke="#f87171" stroke-width="2"/>' +
            pill(36, 186, 182, 24, "#3a1618", "#f87171", "No Index: Full Table Scan", "#fca5a5", 10.5));

      // Col 2: Padlocked Fridge (ACID Row Lock)
      var col2 =
        '<rect x="250" y="44" width="220" height="180" rx="10" fill="#131720" stroke="' + (ok ? "#4ade80" : "#f87171") + '" stroke-width="1.5"/>' +
        '<text x="360" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + (ok ? "#4ade80" : "#f87171") + '">2. Fridge Wallet Lock</text>' +
        // Fridge silhouette
        '<rect x="316" y="78" width="88" height="100" rx="8" fill="' + (ok ? "#242c38" : "#2e191b") + '" stroke="' + (ok ? "#64748b" : "#f87171") + '" stroke-width="1.6"/>' +
        '<line x1="316" y1="110" x2="404" y2="110" stroke="#475569" stroke-width="1.5"/>' +
        // Wallet magnet
        '<rect x="328" y="86" width="64" height="18" rx="3" fill="' + (ok ? "#14291e" : "#3a1618") + '" stroke="' + (ok ? "#4ade80" : "#f87171") + '" stroke-width="1"/>' +
        '<text x="360" y="99" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="' + (ok ? "#4ade80" : "#fca5a5") + '">' +
        (ok ? "Rs 100" : "-Rs 60!") + '</text>' +
        // Padlock
        drawPadlock(360, 144, ok, 0.78) +
        // Two reaching hands / taps
        '<path d="M262 128 L312 128" stroke="#60a5fa" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="312" cy="128" r="6" fill="#d6c2ae"/>' +
        '<text x="284" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#60a5fa">Tap A -80</text>' +
        '<path d="M458 148 L408 148" stroke="' + (ok ? "#fbbf24" : "#f87171") + '" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="408" cy="148" r="6" fill="#d6c2ae"/>' +
        '<text x="435" y="135" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="' + (ok ? "#fbbf24" : "#f87171") + '">Tap B -80</text>' +
        pill(266, 186, 188, 24, ok ? "#14291e" : "#3a1618", ok ? "#4ade80" : "#f87171",
          ok ? "v=1->2 OK, B Rejected!" : "Race! Both grabbed Rs 160", ok ? "#86efac" : "#fca5a5", 10.5);

      // Col 3: Hot Kitchen Counter (Redis TTL)
      var col3 =
        '<rect x="484" y="44" width="218" height="180" rx="10" fill="#131720" stroke="' + (ok ? "#fbbf24" : "#f87171") + '" stroke-width="1.4"/>' +
        '<text x="593" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + (ok ? "#fbbf24" : "#f87171") + '">3. Hot Kitchen Counter</text>' +
        // Heat lamps overhead
        '<line x1="556" y1="78" x2="556" y2="90" stroke="#94a3b8" stroke-width="2"/>' +
        '<path d="M540 100 Q556 84 572 100 Z" fill="' + (ok ? "#fbbf24" : "#3f4654") + '"/>' +
        '<line x1="630" y1="78" x2="630" y2="90" stroke="#94a3b8" stroke-width="2"/>' +
        '<path d="M614 100 Q630 84 646 100 Z" fill="' + (ok ? "#fbbf24" : "#3f4654") + '"/>' +
        (ok
          ? // Warm glow + steaming plate
            '<polygon points="544,102 568,102 586,154 526,154" fill="#fbbf24" opacity="0.14"/>' +
            '<polygon points="618,102 642,102 660,154 600,154" fill="#fbbf24" opacity="0.14"/>' +
            '<ellipse cx="593" cy="149" rx="44" ry="8" fill="#e4e4e7"/>' +
            '<path d="M562 146 Q593 118 624 146 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1"/>' +
            '<path d="M582 126 Q577 116 584 108" fill="none" stroke="#e4e4e7" stroke-width="1.5" stroke-linecap="round"/>' +
            '<path d="M600 124 Q595 114 602 106" fill="none" stroke="#e4e4e7" stroke-width="1.5" stroke-linecap="round"/>'
          : // Empty cold counter + stampede arrow
            '<text x="593" y="132" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#f87171">CACHE MISS!</text>' +
            '<text x="593" y="148" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#fca5a5">200 queries hit DB</text>') +
        // Stainless steel counter
        '<rect x="504" y="156" width="178" height="20" rx="4" fill="#334155" stroke="#64748b" stroke-width="1"/>' +
        pill(504, 186, 178, 24, ok ? "#2f220d" : "#3a1618", ok ? "#fbbf24" : "#f87171",
          ok ? "Redis TTL: 60s (&lt;1ms)" : "DB Stampede Overload!", ok ? "#fde68a" : "#fca5a5", 10.5);

      return (
        SVG_OPEN(ok
          ? "Textbook A-Z index, padlocked fridge preventing double spend, and warm steaming Redis kitchen counter"
          : "Full table scan, broken fridge lock causing double spend race bug, and cold cache stampede") +
        bgBase() +
        '<text x="360" y="29" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (ok ? "Storage Trifecta: Fast Index, Locked Wallet, Hot RAM Counter" : "Unprotected DB: Slow Scan, Lost-Update Race, Cache Stampede") + '</text>' +
        col1 + col2 + col3 +
        footerBar(
          ok
            ? "Postgres is the durable vault ledger; optimistic version checks prevent double-tap overdrafts"
            : "Checking balance >= amount in Node.js before UPDATE lets two 3ms double-taps drain Rs 160 from Rs 100",
          ok ? "#4ade80" : "#f87171"
        ) +
        '</svg>'
      );
    }
  };

  // =========================================================================
  // CHAPTER 26: Next.js & Flutter (Chefs vs Waiters + Leaky Tap)
  // =========================================================================
  window.NCA_A2UI_PACKS["ch26_web_flutter_mobile"] = {
    surfaceId: "surf_ch26",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Kitchen Chefs vs Dining Room Waiters + Leaky Tap",
    ahaLine: "Keep APIs and business logic with the chefs (BLoC / RSC), keep UI waiters thin, and shut every camera or IAP stream tap.",
    initialData: { mode: "clean" },
    controls: [
      {
        id: "arch_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Architecture",
        options: [
          { value: "clean", label: "Clean Split + Tap Shut" },
          { value: "leaky", label: "Logic in UI + Leaky Tap" }
        ]
      }
    ],
    steps: [
      { title: "1. Chefs Cook Logic", text: "BLoC and Server Components handle API fetches, retries, and receipt verification inside the kitchen." },
      { title: "2. Waiters Render Plates", text: "Flutter widgets and client UI stay thin, simply displaying typed state handed through the window." },
      { title: "3. Close Every Stream Tap", text: "Always dispose camera and purchase listeners, and acknowledge Android IAPs before the 72h refund." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "clean";
      if (m === "leaky") {
        return [
          { label: "Phone Battery", value: "14% (draining)", tone: "red" },
          { label: "Camera / IAP", value: "Unclosed leak", tone: "red" },
          { label: "IAP Status", value: "72h auto-refund", tone: "amber" }
        ];
      }
      return [
        { label: "Phone Battery", value: "96% cool", tone: "green" },
        { label: "Layer Split", value: "BLoC -> Widget", tone: "blue" },
        { label: "IAP Stream", value: "Disposed + ACK", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Kitchen Chefs vs Dining Room Waiters + Leaky Tap", subtitle: "Clean BLoC/RSC separation and shutting camera or purchase streams cleanly" },
      { id: "scene", component: "IllustratedScene", svgKey: "ch26_web_flutter_mobile" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var m = (data && data.mode) || "clean";
      var clean = m !== "leaky";

      // Restaurant Kitchen vs Dining Room
      var restaurant =
        '<rect x="18" y="44" width="484" height="180" rx="10" fill="#12161e" stroke="' + (clean ? "#2f5741" : "#7f2b32") + '" stroke-width="1.4"/>' +
        // Dividing wall with pass-through window
        '<rect x="252" y="44" width="12" height="180" fill="#232833"/>' +
        '<rect x="246" y="106" width="24" height="60" rx="4" fill="#09090d" stroke="' + (clean ? "#60a5fa" : "#f87171") + '" stroke-width="1.8"/>' +
        '<text x="135" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#60a5fa">Kitchen (BLoC / Server Comp)</text>' +
        '<text x="383" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + (clean ? "#4ade80" : "#f87171") + '">Dining Room (Widgets / UI)</text>' +
        (clean
          ? // Chefs cooking cleanly inside kitchen
            drawChef(92, 130, { mood: "active", apron: "#1f354f" }) +
            drawChef(186, 130, { mood: "active", apron: "#1f4230" }) +
            '<rect x="44" y="168" width="194" height="16" rx="4" fill="#2c3342" stroke="#475569" stroke-width="1"/>' +
            pill(60, 192, 162, 22, "#13263d", "#60a5fa", "API + Auth + Ack IAP", "#93c5fd", 10.5) +
            // Clean plate passed through window
            '<ellipse cx="258" cy="156" rx="18" ry="5" fill="#e4e4e7"/>' +
            '<circle cx="258" cy="148" r="7" fill="#4ade80"/>' +
            '<text x="258" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#60a5fa">Typed State</text>' +
            // Waiter calmly holding tray
            drawChef(346, 130, { mood: "idle", hatFill: "#1a1d24", bodyFill: "#1e293b", apron: "#4ade80", stroke: "#4ade80" }) +
            '<line x1="378" y1="138" x2="432" y2="138" stroke="#e4e4e7" stroke-width="3" stroke-linecap="round"/>' +
            '<ellipse cx="405" cy="133" rx="18" ry="5" fill="#4ade80"/>' +
            '<rect x="294" y="168" width="182" height="16" rx="4" fill="#2c3342" stroke="#475569" stroke-width="1"/>' +
            pill(310, 192, 152, 22, "#14291e", "#4ade80", "Thin UI: Render Only", "#86efac", 10.5)
          : // Messy spaghetti API logic dumped onto UI waiter!
            '<text x="135" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#64748b">Empty Kitchen</text>' +
            '<text x="135" y="150" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#64748b">(Logic leaked out!)</text>' +
            pill(60, 192, 162, 22, "#1a1d24", "#475569", "No BLoC boundary", "#a1a1aa", 10.5) +
            // Overloaded waiter juggling pans + HTTP fetch notes
            drawChef(378, 136, { mood: "stress", hatFill: "#2a191b", bodyFill: "#1e293b", apron: "#f87171", stroke: "#f87171" }) +
            pill(270, 82, 92, 22, "#3a1618", "#f87171", "fetch() in UI", "#fca5a5", 10.5) +
            pill(396, 82, 96, 22, "#3a1618", "#f87171", "setState mess", "#fca5a5", 10.5) +
            pill(296, 188, 178, 24, "#3a1618", "#f87171", "Client IAP: 72h Refund!", "#fca5a5", 10.5));

      // Right Panel: Kitchen Faucet + Phone Battery
      var faucetColor = clean ? "#4ade80" : "#f87171";
      var drops = clean
        ? ''
        : '<path d="M598 110 C592 122 598 128 598 128 C598 128 604 122 598 110 Z" fill="#60a5fa"/>' +
          '<path d="M598 134 C592 146 598 152 598 152 C598 152 604 146 598 134 Z" fill="#60a5fa"/>';

      var batteryFillH = clean ? 54 : 10;
      var batteryY = clean ? 156 + (56 - batteryFillH) : 156 + (56 - batteryFillH);
      var faucetPanel =
        '<rect x="516" y="44" width="186" height="180" rx="10" fill="#131720" stroke="' + faucetColor + '" stroke-width="1.5"/>' +
        '<text x="609" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + faucetColor + '">' +
        (clean ? "Stream Tap SHUT" : "Leaky Stream Tap!") + '</text>' +
        // Faucet pipe
        '<path d="M642 78 L642 96 Q642 106 626 106 L598 106 L598 112" fill="none" stroke="#94a3b8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="628" y="72" width="28" height="8" rx="3" fill="' + faucetColor + '"/>' +
        drops +
        // Phone battery upright
        '<rect x="582" y="148" width="32" height="6" rx="2" fill="#94a3b8"/>' +
        '<rect x="568" y="154" width="60" height="60" rx="6" fill="#0d1118" stroke="' + faucetColor + '" stroke-width="2"/>' +
        '<rect x="573" y="' + batteryY + '" width="50" height="' + batteryFillH + '" rx="3" fill="' + faucetColor + '"/>' +
        '<text x="598" y="188" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="800" fill="' + (clean ? "#09090d" : "#fca5a5") + '">' +
        (clean ? "96%" : "14%") + '</text>' +
        '<text x="658" y="180" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="' + faucetColor + '">' +
        (clean ? "RAM" : "Leak!") + '</text>' +
        '<text x="658" y="195" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#e4e4e7">' +
        (clean ? "Cool" : "Hot") + '</text>';

      return (
        SVG_OPEN(clean
          ? "Chefs behind kitchen window handle APIs while waiters serve plates and faucet shut keeps battery at 96 percent"
          : "API logic dumped into UI waiter and leaking kitchen faucet draining phone battery to 14 percent") +
        bgBase() +
        '<text x="360" y="29" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (clean ? "Clean Full-Stack / Mobile: Thin UI + Closed Streams" : "Leaky App: Logic Tangled in UI + Unclosed Camera/IAP Streams") + '</text>' +
        restaurant +
        faucetPanel +
        footerBar(
          clean
            ? "Release camera preview off-screen, compress off UI isolate, and acknowledge IAPs inside the global listener"
            : "Unclosed camera/purchase streams leak RAM, overheat the phone, and trigger silent Google Play refunds",
          clean ? "#4ade80" : "#f87171"
        ) +
        '</svg>'
      );
    }
  };

  // =========================================================================
  // CHAPTER 27: Docker Containers, K8s Probes (Houses vs Apartments + ECG/Sign)
  // =========================================================================
  window.NCA_A2UI_PACKS["ch27_docker_k8s_cloud"] = {
    surfaceId: "surf_ch27",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Separate Houses vs Apartments + Probes",
    ahaLine: "VMs are separate houses with full plumbing; containers share one apartment foundation. Flip CLOSED (Readiness) on a DB blip instead of demolishing live units (Liveness).",
    initialData: { mode: "healthy_probes" },
    controls: [
      {
        id: "k8s_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Probe Design",
        options: [
          { value: "healthy_probes", label: "Healthy Probes (DB Blip)" },
          { value: "bad_liveness", label: "DB Inside Liveness!" }
        ]
      }
    ],
    steps: [
      { title: "1. Houses vs Apartments", text: "Each VM carries its own OS kernel; Docker containers share the host kernel with isolated namespaces and cgroups." },
      { title: "2. ECG = Liveness Probe", text: "Checks only the local process event loop so Kubernetes restarts solely if an app truly deadlocks." },
      { title: "3. Shop Sign = Readiness", text: "Flips CLOSED during a 12s DB failover to pause traffic cleanly without killing healthy pods." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "healthy_probes";
      if (m === "bad_liveness") {
        return [
          { label: "Pods Killed", value: "20 / 20 crashed", tone: "red" },
          { label: "Outage Time", value: "15 minutes", tone: "red" },
          { label: "Root Cause", value: "DB in Liveness", tone: "amber" }
        ];
      }
      return [
        { label: "Pods Killed", value: "0 restarts", tone: "green" },
        { label: "Shop Sign", value: "CLOSED (12s)", tone: "amber" },
        { label: "Recovery", value: "Instant OPEN", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Separate Houses vs Apartments + Probes", subtitle: "Container isolation and why checking Postgres inside Liveness causes cascading outages" },
      { id: "scene", component: "IllustratedScene", svgKey: "ch27_docker_k8s_cloud" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var m = (data && data.mode) || "healthy_probes";
      var healthy = m !== "bad_liveness";

      // Left: 3 Standalone Houses (VMs) vs 1 Apartment Building (Docker Containers)
      var houses = "";
      for (var i = 0; i < 3; i++) {
        var hx = 32 + i * 54;
        houses +=
          '<polygon points="' + hx + ',96 ' + (hx + 22) + ',76 ' + (hx + 44) + ',96" fill="#475569"/>' +
          '<rect x="' + (hx + 4) + '" y="96" width="36" height="30" fill="#232833" stroke="#64748b" stroke-width="1"/>' +
          // Bulky separate water/OS tower beside roof
          '<rect x="' + (hx + 6) + '" y="128" width="32" height="16" rx="2" fill="#3a2916" stroke="#fbbf24" stroke-width="1"/>' +
          '<text x="' + (hx + 22) + '" y="140" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="600" fill="#fbbf24">OS</text>';
      }

      var aptWindows = "";
      for (var r = 0; r < 2; r++) {
        for (var c = 0; c < 3; c++) {
          var wx = 228 + c * 42;
          var wy = 88 + r * 36;
          var wf = healthy ? "#14291e" : "#3a1618";
          var ws = healthy ? "#4ade80" : "#f87171";
          aptWindows +=
            '<rect x="' + wx + '" y="' + wy + '" width="30" height="24" rx="3" fill="' + wf + '" stroke="' + ws + '" stroke-width="1.3"/>' +
            '<text x="' + (wx + 15) + '" y="' + (wy + 16) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="' + ws + '">' +
            (healthy ? "App" : "X") + '</text>';
        }
      }

      var wrecker = healthy
        ? ''
        : '<line x1="378" y1="44" x2="352" y2="108" stroke="#f87171" stroke-width="2.5"/>' +
          '<circle cx="348" cy="122" r="17" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/>' +
          '<text x="348" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#fff">KILL</text>';

      var leftZone =
        '<rect x="18" y="44" width="366" height="180" rx="10" fill="#12161f" stroke="#283142" stroke-width="1.3"/>' +
        '<text x="110" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#fbbf24">VMs: Separate Houses</text>' +
        houses +
        '<text x="110" y="170" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#a1a1aa">Each carries full</text>' +
        '<text x="110" y="185" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#fbbf24">OS + plumbing</text>' +
        '<line x1="200" y1="54" x2="200" y2="212" stroke="#262c38" stroke-width="1" stroke-dasharray="4,3"/>' +
        '<text x="284" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="' + (healthy ? "#4ade80" : "#f87171") + '">Containers: Apartments</text>' +
        '<rect x="216" y="76" width="144" height="84" rx="6" fill="#1d2430" stroke="' + (healthy ? "#4ade80" : "#f87171") + '" stroke-width="1.4"/>' +
        aptWindows +
        '<rect x="212" y="160" width="152" height="22" rx="4" fill="#13263d" stroke="#60a5fa" stroke-width="1.2"/>' +
        '<text x="288" y="175" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#93c5fd">1 Shared Host Kernel</text>' +
        '<text x="290" y="206" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="' + (healthy ? "#86efac" : "#fca5a5") + '">' +
        (healthy ? "Namespaces + cgroups" : "20/20 healthy pods killed!") + '</text>' +
        wrecker;

      // Right: ECG Heartbeat Monitor (Liveness) + Shop OPEN/CLOSED Sign (Readiness)
      var rightZone =
        '<rect x="398" y="44" width="304" height="180" rx="10" fill="#12161f" stroke="' + (healthy ? "#4ade80" : "#f87171") + '" stroke-width="1.4"/>' +
        // ECG Monitor
        '<rect x="416" y="58" width="268" height="68" rx="8" fill="#090d12" stroke="' + (healthy ? "#4ade80" : "#f87171") + '" stroke-width="1.5"/>' +
        '<text x="430" y="76" font-family="' + FONT + '" font-size="11" font-weight="700" fill="' + (healthy ? "#4ade80" : "#f87171") + '">' + (healthy ? "Liveness (ECG Heartbeat)" : "Liveness (ECG)") + '</text>' +
        (healthy
          ? '<path d="M430 104 L490 104 L500 84 L512 118 L524 94 L534 104 L604 104 L614 84 L626 118 L638 94 L648 104 L670 104" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linejoin="round"/>'
          : '<path d="M430 104 L670 104" fill="none" stroke="#f87171" stroke-width="3"/>' +
            pill(566, 62, 106, 20, "#3a1618", "#f87171", "FALSE DEAD!", "#fca5a5", 10.5)) +
        // Shop OPEN/CLOSED hanging sign (Readiness)
        '<line x1="484" y1="138" x2="458" y2="158" stroke="#94a3b8" stroke-width="1.8"/>' +
        '<line x1="484" y1="138" x2="510" y2="158" stroke="#94a3b8" stroke-width="1.8"/>' +
        '<circle cx="484" cy="138" r="3" fill="#e4e4e7"/>' +
        '<rect x="424" y="158" width="120" height="46" rx="7" fill="' + (healthy ? "#2f220d" : "#3a1618") + '" stroke="' + (healthy ? "#fbbf24" : "#f87171") + '" stroke-width="2"/>' +
        '<text x="484" y="186" text-anchor="middle" font-family="' + FONT + '" font-size="14" font-weight="800" fill="' + (healthy ? "#fbbf24" : "#f87171") + '">' +
        (healthy ? "CLOSED" : "CRASHED") + '</text>' +
        '<text x="618" y="164" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#e4e4e7">Readiness Sign</text>' +
        '<text x="618" y="182" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="' + (healthy ? "#fde68a" : "#fca5a5") + '">' +
        (healthy ? "DB blip: 12s pause" : "DB ping in Liveness") + '</text>' +
        '<text x="618" y="198" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="' + (healthy ? "#86efac" : "#f87171") + '">' +
        (healthy ? "0 pods restarted" : "15-min outage!") + '</text>';

      return (
        SVG_OPEN(healthy
          ? "Standalone VM houses vs shared-kernel Docker apartments with green ECG liveness and CLOSED readiness sign"
          : "Wrecking ball crashing apartment containers because a DB ping failed inside Kubernetes Liveness probe") +
        bgBase() +
        '<text x="360" y="29" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (healthy ? "Docker Isolation + Clean Probes: Pause Traffic, Never Wreck Pods" : "Probe Bug: Checking DB in Liveness Wrecks All 20 Healthy Pods") + '</text>' +
        leftZone +
        rightZone +
        footerBar(
          healthy
            ? "Readiness checks app warmed + DB reachable; Liveness checks only the lightweight local process loop"
            : "During a 12s DB failover, Liveness restarts trigger a CrashLoopBackOff storm across every pod",
          healthy ? "#4ade80" : "#f87171"
        ) +
        '</svg>'
      );
    }
  };

  // =========================================================================
  // CHAPTER 28: Flagship Project Defense (Clear Proof Beats Big Claims)
  // =========================================================================
  window.NCA_A2UI_PACKS["ch28_project_stories_star"] = {
    surfaceId: "surf_ch28",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Clear Proof Beats Big Claims",
    ahaLine: "A hot-air balloon claiming 98.4% AI magic pops on the first follow-up question; one stamped real bug-to-fix receipt tips the scale decisively.",
    initialData: { mode: "honest_proof" },
    controls: [
      {
        id: "star_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Story Style",
        options: [
          { value: "honest_proof", label: "Honest Proof Wins" },
          { value: "overclaim", label: "Pin Pops Overclaim" }
        ]
      }
    ],
    steps: [
      { title: "1. Real Production Bug", text: "Name the exact messy issue (e.g. noisy mobile face-crop inputs or unacknowledged Play Store receipts)." },
      { title: "2. Pragmatic Tool Fix", text: "Explain the concrete engineering tradeoff instead of wrapping it in buzzwords." },
      { title: "3. Verifiable Receipt", text: "State honestly what you shipped, what you measured, and what you would test next." }
    ],
    metrics: function (data) {
      var m = (data && data.mode) || "honest_proof";
      if (m === "overclaim") {
        return [
          { label: "Interviewer Trust", value: "Collapsed", tone: "red" },
          { label: "Follow-Up Pin", value: "Cannot defend", tone: "red" },
          { label: "Claim Weight", value: "Hot air (0g)", tone: "amber" }
        ];
      }
      return [
        { label: "Interviewer Trust", value: "High (Staff)", tone: "green" },
        { label: "Proof Type", value: "Bug -> Fix -> Test", tone: "blue" },
        { label: "Claim Weight", value: "Solid trophy", tone: "green" }
      ];
    },
    components: [
      { id: "root", component: "Surface", children: ["hdr", "scene", "ctrl", "metrics", "stepper", "aha"] },
      { id: "hdr", component: "StoryHeader", title: "Clear Proof Beats Big Claims", subtitle: "Defending production AI, mobile, and systems projects honestly" },
      { id: "scene", component: "IllustratedScene", svgKey: "ch28_project_stories_star" },
      { id: "ctrl", component: "ControlBar", source: "controls" },
      { id: "metrics", component: "MetricRow", source: "metrics" },
      { id: "stepper", component: "StepWalkthrough", source: "steps" },
      { id: "aha", component: "AhaCallout", bindText: "ahaLine" }
    ],
    renderSvg: function (data) {
      var m = (data && data.mode) || "honest_proof";
      var honest = m !== "overclaim";

      // Balance scale beam tilts RIGHT decisively
      // Fulcrum at (360, 120)
      var leftX = 186;
      var leftY = 88;
      var rightX = 534;
      var rightY = 148;

      var balloonSvg = honest
        ? // Floating intact hollow hot-air balloon lifting left pan up
          '<line x1="168" y1="128" x2="178" y2="160" stroke="#94a3b8" stroke-width="1.2"/>' +
          '<line x1="204" y1="128" x2="194" y2="160" stroke="#94a3b8" stroke-width="1.2"/>' +
          '<path d="M186 126 C116 122 104 70 134 46 C158 28 214 28 238 46 C268 70 256 122 186 126 Z" fill="#2e181b" stroke="#f87171" stroke-width="1.8" stroke-dasharray="5,3"/>' +
          '<text x="186" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#fca5a5">98.4% AI Magic</text>' +
          '<text x="186" y="90" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" fill="#f87171">(unverified claim)</text>'
        : // Balloon POPPED by sharp follow-up pin!
          '<polygon points="186,44 202,68 232,62 210,84 228,110 198,98 186,126 172,98 142,108 162,84 140,62 170,68" fill="#3a1618" stroke="#f87171" stroke-width="2"/>' +
          '<text x="186" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="15" font-weight="800" fill="#fbbf24">POP!</text>' +
          // Metallic pin poking right in
          '<line x1="78" y1="54" x2="146" y2="82" stroke="#e4e4e7" stroke-width="2.5"/>' +
          '<circle cx="76" cy="53" r="6" fill="#f87171" stroke="#e4e4e7" stroke-width="1"/>' +
          pill(24, 104, 110, 22, "#3a1618", "#f87171", "How measured?", "#fca5a5", 10.5);

      // Trophy & Stamped Receipt resting solidly on RIGHT lower pan
      var rightObjects =
        // Golden Trophy Cup
        '<g transform="translate(490,152)">' +
        '<path d="M-18 -26 H18 V-8 C18 6 10 14 0 14 C-10 14 -18 6 -18 -8 Z" fill="#fbbf24" stroke="#92400e" stroke-width="1.3"/>' +
        '<path d="M-18 -20 C-28 -20 -28 -4 -16 -2" fill="none" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<path d="M18 -20 C28 -20 28 -4 16 -2" fill="none" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<rect x="-4" y="14" width="8" height="10" fill="#fbbf24"/>' +
        '<rect x="-14" y="24" width="28" height="7" rx="2" fill="#d97706"/>' +
        '</g>' +
        // Stamped Receipt Card
        '<g transform="translate(524,116)">' +
        '<rect x="0" y="0" width="94" height="68" rx="5" fill="#162920" stroke="#4ade80" stroke-width="1.8"/>' +
        '<line x1="10" y1="16" x2="64" y2="16" stroke="#86efac" stroke-width="2"/>' +
        '<line x1="10" y1="28" x2="80" y2="28" stroke="#86efac" stroke-width="2"/>' +
        '<line x1="10" y1="40" x2="58" y2="40" stroke="#86efac" stroke-width="2"/>' +
        '<circle cx="70" cy="48" r="14" fill="#14291e" stroke="#4ade80" stroke-width="2"/>' +
        '<path d="M64 48 L68 52 L76 44" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>';

      return (
        SVG_OPEN(honest
          ? "Giant balance scale where a solid trophy and stamped proof receipt outweigh a floating unverified hot-air balloon"
          : "Follow-up question pin popping the inflated 98.4 percent AI magic balloon while the stamped proof trophy holds firm") +
        bgBase() +
        '<text x="360" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="700" fill="#e4e4e7">' +
        (honest ? "Balance Scale: Real Stamped Proof Outweighs Buzzword Hype" : "Follow-Up Pin Pops Inflated Metrics in 10 Seconds") + '</text>' +
        // Scale pedestal
        '<rect x="292" y="214" width="136" height="14" rx="5" fill="#2c3342" stroke="#64748b" stroke-width="1.2"/>' +
        '<polygon points="348,214 372,214 366,118 354,118" fill="#334155" stroke="#64748b" stroke-width="1.2"/>' +
        '<circle cx="360" cy="118" r="9" fill="#94a3b8" stroke="#09090d" stroke-width="1.5"/>' +
        // Tilted crossbar beam
        '<line x1="' + leftX + '" y1="' + leftY + '" x2="' + rightX + '" y2="' + rightY + '" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>' +
        // Left pan chains & plate
        '<line x1="' + leftX + '" y1="' + leftY + '" x2="' + (leftX - 42) + '" y2="164" stroke="#64748b" stroke-width="1.5"/>' +
        '<line x1="' + leftX + '" y1="' + leftY + '" x2="' + (leftX + 42) + '" y2="164" stroke="#64748b" stroke-width="1.5"/>' +
        '<path d="M132 164 Q186 178 240 164 Z" fill="#232833" stroke="#f87171" stroke-width="1.5"/>' +
        // Right pan chains & plate
        '<line x1="' + rightX + '" y1="' + rightY + '" x2="' + (rightX - 68) + '" y2="190" stroke="#64748b" stroke-width="1.5"/>' +
        '<line x1="' + rightX + '" y1="' + rightY + '" x2="' + (rightX + 82) + '" y2="190" stroke="#64748b" stroke-width="1.5"/>' +
        '<path d="M448 190 Q536 206 632 190 Z" fill="#14291e" stroke="#4ade80" stroke-width="2"/>' +
        // Balloon / Popped balloon
        balloonSvg +
        // Right trophy & receipt
        rightObjects +
        // Bridge label under right pan
        pill(436, 206, 208, 22, "#14291e", "#4ade80", "Real Bug -&gt; Tool Fix -&gt; Metric", "#86efac", 10.5) +
        pill(98, 198, 176, 22, honest ? "#2b1416" : "#3a1618", "#f87171",
          honest ? "Weightless Hype" : "Round 2 Trust Collapse!", "#fca5a5", 10.5) +
        footerBar(
          honest
            ? "Staff interviewers trust one honest production AI / backend tradeoff story over 10 vague AI claims"
            : "Always admit AI-assisted scaffolding honestly (e.g. an AI-assisted SwiftUI prototype) and defend the system you own",
          honest ? "#4ade80" : "#fbbf24"
        ) +
        '</svg>'
      );
    }
  };
})();
