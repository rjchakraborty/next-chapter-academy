/* Next Chapter A2UI Robotics Deep Dive Visual Pack 3: ROS 2, Simulation & Navigation (9 Flagship Visuals)
 * Dark obsidian illustrated SVG explainers keyed into window.NCA_ROBOTICS_DD_VISUALS.
 * Zero external URLs, zero em dashes, readable labels >= 10.5px.
 */
(function () {
  "use strict";

  var ROOT = typeof window !== "undefined" ? window : globalThis;
  ROOT.NCA_ROBOTICS_DD_VISUALS = ROOT.NCA_ROBOTICS_DD_VISUALS || {};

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
   * 1. ROS 2 DDS & QoS
   * ====================================================================== */
  function renderDdsQos(data) {
    var mode = (data && data.mode) || "mismatch";
    var out = svgOpen("ROS 2 DDS QoS matching diagram", "#09090d");

    var cfg = {
      sensor_ok: {
        pubRel: "BEST_EFFORT", pubDur: "VOLATILE", subRel: "BEST_EFFORT", subDur: "VOLATILE",
        status: "MATCHED: 30 FPS LIVE", tone: "#4ade80", bg: "rgba(74,222,128,0.14)",
        stroke: "rgba(74,222,128,0.5)", topic: "/camera/image_raw",
        msg: "Frame #2 drops over Wi-Fi -> skips straight to fresh Frame #3 (zero lag)."
      },
      mismatch: {
        pubRel: "BEST_EFFORT", pubDur: "VOLATILE", subRel: "RELIABLE", subDur: "VOLATILE",
        status: "NO MATCH: 0 MESSAGES", tone: "#f87171", bg: "rgba(248,113,113,0.14)",
        stroke: "rgba(248,113,113,0.5)", topic: "/scan (LiDAR 20 Hz)",
        msg: "RxO blocks Reliable sub from Best Effort pub silently. Check topic info -v."
      },
      map_late: {
        pubRel: "RELIABLE", pubDur: "TRANSIENT_LOCAL", subRel: "RELIABLE", subDur: "TRANSIENT_LOCAL",
        status: "MATCHED: LATE JOINER OK", tone: "#60a5fa", bg: "rgba(96,165,250,0.14)",
        stroke: "rgba(96,165,250,0.5)", topic: "/map (latched depth=1)",
        msg: "Nav2 joins 8 s late and instantly receives the cached building floorplan."
      }
    }[mode] || null;
    if (!cfg) cfg = {
      pubRel: "BEST_EFFORT", pubDur: "VOLATILE", subRel: "RELIABLE", subDur: "VOLATILE",
      status: "NO MATCH: 0 MESSAGES", tone: "#f87171", bg: "rgba(248,113,113,0.14)",
      stroke: "rgba(248,113,113,0.5)", topic: "/scan (LiDAR 20 Hz)",
      msg: "RxO blocks Reliable sub from Best Effort pub silently. Check topic info -v."
    };

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">DDS Live Radio vs Certified Mail (RxO Matching)</text>';
    out += pill(474, 13, 222, 24, cfg.status, cfg.stroke, cfg.bg, cfg.tone, 11);

    /* Publisher card */
    out += '<rect x="28" y="58" width="188" height="122" rx="10" fill="#13161d" stroke="#334155" stroke-width="1.2"/>';
    out += '<text x="44" y="80" font-size="10.8" font-weight="700" fill="#94a3b8">PUBLISHER NODE</text>';
    out += '<text x="44" y="99" font-size="12" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + escText(cfg.topic) + '</text>';
    out += pill(44, 112, 152, 24, "Rel: " + cfg.pubRel, "#475569", "#0d1017", "#60a5fa", 10.6);
    out += pill(44, 144, 152, 24, "Dur: " + cfg.pubDur, "#475569", "#0d1017", "#fbbf24", 10.6);

    /* DDS Wire Center */
    out += '<line x1="216" y1="119" x2="294" y2="119" stroke="' + cfg.tone + '" stroke-width="2.5" ' + (mode === "mismatch" ? 'stroke-dasharray="6,5"' : "") + '/>';
    out += '<line x1="426" y1="119" x2="504" y2="119" stroke="' + cfg.tone + '" stroke-width="2.5" ' + (mode === "mismatch" ? 'stroke-dasharray="6,5"' : "") + '/>';
    out += '<rect x="294" y="72" width="132" height="94" rx="12" fill="#0d1017" stroke="' + cfg.tone + '" stroke-width="1.6"/>';
    out += '<text x="360" y="96" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">DDS RxO GATE</text>';
    if (mode === "mismatch") {
      out += '<line x1="344" y1="110" x2="376" y2="142" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>';
      out += '<line x1="376" y1="110" x2="344" y2="142" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>';
      out += '<text x="360" y="158" text-anchor="middle" font-size="10.6" font-weight="700" fill="#f87171">SILENT DROP</text>';
    } else if (mode === "sensor_ok") {
      out += '<circle cx="326" cy="126" r="10" fill="#1e293b" stroke="#4ade80" stroke-width="1.5"/>';
      out += '<text x="326" y="130" text-anchor="middle" font-size="10.5" fill="#4ade80">1</text>';
      out += '<circle cx="360" cy="126" r="10" fill="#1e293b" stroke="#f87171" stroke-width="1.2" stroke-dasharray="3,2"/>';
      out += '<text x="360" y="130" text-anchor="middle" font-size="10.5" fill="#f87171">x</text>';
      out += '<circle cx="394" cy="126" r="10" fill="#1e293b" stroke="#4ade80" stroke-width="1.5"/>';
      out += '<text x="394" y="130" text-anchor="middle" font-size="10.5" fill="#4ade80">3</text>';
      out += '<text x="360" y="156" text-anchor="middle" font-size="10.6" font-weight="700" fill="#4ade80">SKIP STALE</text>';
    } else {
      out += '<rect x="322" y="108" width="76" height="28" rx="5" fill="#172554" stroke="#60a5fa" stroke-width="1.4"/>';
      out += '<text x="360" y="126" text-anchor="middle" font-size="10.6" font-weight="700" fill="#93c5fd">CACHE [1]</text>';
      out += '<text x="360" y="156" text-anchor="middle" font-size="10.6" font-weight="700" fill="#60a5fa">DELIVER +8s</text>';
    }

    /* Subscriber card */
    out += '<rect x="504" y="58" width="188" height="122" rx="10" fill="#13161d" stroke="#334155" stroke-width="1.2"/>';
    out += '<text x="520" y="80" font-size="10.8" font-weight="700" fill="#94a3b8">SUBSCRIBER NODE</text>';
    out += '<text x="520" y="99" font-size="12" font-weight="700" fill="#e4e4e7">' + (mode === "map_late" ? "Nav2 Costmap (+8s)" : "Consumer Callback") + '</text>';
    out += pill(520, 112, 152, 24, "Rel: " + cfg.subRel, "#475569", "#0d1017", mode === "mismatch" ? "#f87171" : "#60a5fa", 10.6);
    out += pill(520, 144, 152, 24, "Dur: " + cfg.subDur, "#475569", "#0d1017", "#fbbf24", 10.6);

    /* Bottom rule bar */
    out += '<rect x="28" y="198" width="664" height="52" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="44" y="219" font-size="11" font-weight="700" fill="' + cfg.tone + '">RESULT: ' + escText(cfg.msg) + '</text>';
    out += '<text x="44" y="238" font-size="10.6" fill="#a1a1aa">Rule: Subscriber cannot demand stronger Reliability or Durability than Publisher offers. Inspect with ros2 topic info -v.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_ros2_dds_qos = {
    surfaceId: "rob_dd_ros2_dds_qos",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Live Radio Broadcast vs Certified Mail",
    ahaLine: "A silent subscriber receiving zero ROS 2 messages is almost always a QoS mismatch: a Reliable listener refuses a Best Effort sensor stream without raising any exception.",
    initialData: { mode: "mismatch" },
    controls: [
      {
        id: "rob_qos_mode",
        kind: "toggle",
        bind: "/mode",
        label: "QoS Pairing",
        options: [
          { value: "mismatch", label: "Mismatch (Silent)" },
          { value: "sensor_ok", label: "SensorDataQoS" },
          { value: "map_late", label: "Latched /map" }
        ]
      }
    ],
    steps: [
      { title: "1. Peer discovery via DDS", text: "Nodes find each other directly over UDP multicast inside ROS_DOMAIN_ID with no central roscore." },
      { title: "2. RxO compatibility gate", text: "DDS blocks Reliable subscribers from Best Effort publishers silently with zero callback fires." },
      { title: "3. Pick by freshness vs memory", text: "Use Best Effort for fast sensors and Reliable + Transient Local for late-joiner maps." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "mismatch";
      if (mode === "sensor_ok") {
        return [
          { label: "Link", value: "Connected", tone: "green" },
          { label: "Wi-Fi Drop", value: "Skip stale", tone: "blue" },
          { label: "Latency", value: "Low (~12 ms)", tone: "green" },
          { label: "Use Case", value: "LiDAR / Cam", tone: "base" }
        ];
      }
      if (mode === "map_late") {
        return [
          { label: "Link", value: "Connected", tone: "green" },
          { label: "Durability", value: "Transient Local", tone: "blue" },
          { label: "Late Joiner", value: "Gets last map", tone: "green" },
          { label: "Use Case", value: "/map /tf_static", tone: "amber" }
        ];
      }
      return [
        { label: "Link", value: "0 msgs delivered", tone: "red" },
        { label: "Error Printed", value: "None (silent!)", tone: "red" },
        { label: "Cause", value: "Rel mismatch", tone: "amber" },
        { label: "Debug CLI", value: "topic info -v", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_ros2_dds_qos", "DDS Discovery & QoS Matching", "Reliability + Durability RxO compatibility across nodes"),
    renderSvg: renderDdsQos
  };

  /* ======================================================================
   * 2. TF2 Transform Tree
   * ====================================================================== */
  function renderTf2(data) {
    var mode = (data && data.mode) || "valid";
    var out = svgOpen("TF2 REP-105 coordinate frame tree", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">TF2 Transform Tree (REP-105 Single-Parent Chain)</text>';
    out += pill(490, 13, 206, 24,
      mode === "valid" ? "VALID TREE: 1 PARENT EACH" : "BROKEN: TWO PARENTS",
      mode === "valid" ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)",
      mode === "valid" ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
      mode === "valid" ? "#4ade80" : "#f87171", 11);

    /* Frames row */
    function node(x, y, w, title, sub, stroke, badge) {
      return (
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="64" rx="10" fill="#13161d" stroke="' + stroke + '" stroke-width="1.5"/>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#e4e4e7" font-family="' + MONO + '">' + escText(title) + '</text>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="10.5" fill="#94a3b8">' + escText(sub) + '</text>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + 56) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + stroke + '">' + escText(badge) + '</text>'
      );
    }

    out += node(30, 80, 128, "map", "Global fixed", "#60a5fa", "AMCL / SLAM");
    out += node(210, 80, 128, "odom", "Smooth drift", "#fbbf24", "50 Hz local");
    out += node(390, 80, 128, "base_link", "Robot center", "#4ade80", "X-fwd Z-up");
    out += node(568, 52, 126, "laser_frame", "+0.15 m fwd", "#a78bfa", "/tf_static");
    out += node(568, 128, 126, "cam_optical", "Z-fwd X-right", "#38bdf8", "/tf_static");

    /* Edges */
    out += '<line x1="158" y1="112" x2="206" y2="112" stroke="#60a5fa" stroke-width="2"/>';
    out += '<polygon points="204,107 212,112 204,117" fill="#60a5fa"/>';
    out += '<text x="184" y="102" text-anchor="middle" font-size="10.5" fill="#60a5fa">corr</text>';

    out += '<line x1="338" y1="112" x2="386" y2="112" stroke="#fbbf24" stroke-width="2"/>';
    out += '<polygon points="384,107 392,112 384,117" fill="#fbbf24"/>';
    out += '<text x="364" y="102" text-anchor="middle" font-size="10.5" fill="#fbbf24">50Hz</text>';

    out += '<path d="M518,104 L544,104 L544,84 L564,84" fill="none" stroke="#a78bfa" stroke-width="1.8"/>';
    out += '<path d="M518,122 L544,122 L544,160 L564,160" fill="none" stroke="#38bdf8" stroke-width="1.8"/>';

    if (mode === "broken") {
      out += '<path d="M94,80 C160,36 370,36 452,78" fill="none" stroke="#f87171" stroke-width="2.4" stroke-dasharray="6,4"/>';
      out += '<polygon points="447,73 456,79 445,82" fill="#f87171"/>';
      out += pill(186, 38, 178, 22, "CONFLICT: map -> base_link!", "#f87171", "#2b1114", "#f87171", 10.5);
    }

    /* Bottom transform math readout */
    out += '<rect x="30" y="198" width="664" height="54" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    if (mode === "valid") {
      out += '<text x="46" y="219" font-size="11" font-weight="700" fill="#4ade80">Wall hit at (2.00 m, 0.00 m) in laser_frame -&gt; (2.15 m, 0.00 m) base_link -&gt; (3.15 m, 3.00 m) map</text>';
      out += '<text x="46" y="238" font-size="10.6" fill="#a1a1aa">TF2 interpolates transforms over a 10 s ring buffer using SLERP rotation so multi-rate sensors align at exact timestamps.</text>';
    } else {
      out += '<text x="46" y="219" font-size="11" font-weight="700" fill="#f87171">JITTER &amp; FAILURE: base_link cannot have both map AND odom as parents in TF2!</text>';
      out += '<text x="46" y="238" font-size="10.6" fill="#a1a1aa">Fix: SLAM/AMCL publishes map -&gt; odom (global correction) while encoders/EKF publish odom -&gt; base_link (smooth).</text>';
    }
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_tf2_transform_tree = {
    surfaceId: "rob_dd_tf2_transform_tree",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Russian Nesting-Doll GPS From Fingertip to Building Map",
    ahaLine: "Keeping odom between map and base_link lets wheel encoders run smooth at 50 Hz while SLAM absorbs sudden global corrections with zero tree conflicts.",
    initialData: { mode: "valid" },
    controls: [
      {
        id: "rob_tf2_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Tree State",
        options: [
          { value: "valid", label: "Valid REP-105 Chain" },
          { value: "broken", label: "Dual-Parent Bug" }
        ]
      }
    ],
    steps: [
      { title: "1. Single parent invariant", text: "Every coordinate frame points to exactly one parent frame, forming a cycle-free directed tree." },
      { title: "2. Static vs dynamic streams", text: "Bolted mounts publish once on /tf_static; moving wheel/arm poses stream continuously on /tf." },
      { title: "3. Timestamp interpolation", text: "TF2 buffers 10 s of poses so a scan stamped 25 ms ago projects against where the chassis actually stood." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "valid";
      return mode === "valid"
        ? [
            { label: "Tree Health", value: "Single Parent OK", tone: "green" },
            { label: "Buffer", value: "10.0 s SLERP", tone: "blue" },
            { label: "Base -> Laser", value: "+0.15 m static", tone: "base" },
            { label: "Wall in map", value: "(3.15, 3.00) m", tone: "green" }
          ]
        : [
            { label: "Tree Health", value: "2 Parents Conflict", tone: "red" },
            { label: "Symptom", value: "Pose jumping", tone: "red" },
            { label: "Cause", value: "map->base_link", tone: "amber" },
            { label: "CLI Check", value: "view_frames", tone: "blue" }
          ];
    },
    components: ddComponents("rob_dd_tf2_transform_tree", "TF2 REP-105 Coordinate Chain", "map -> odom -> base_link -> sensor frames over time"),
    renderSvg: renderTf2
  };

  /* ======================================================================
   * 3. ros2_control Loop
   * ====================================================================== */
  function renderRos2Control(data) {
    var mode = (data && data.mode) || "healthy";
    var out = svgOpen("ros2_control deterministic read update write cycle", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">ros2_control Loop: 100 Hz Cycle (10.0 ms Budget)</text>';
    out += pill(474, 13, 222, 24,
      mode === "healthy" ? "DEADLINE MET: 6.6 ms SLACK" : "OVERRUN: 14.0 ms STALL",
      mode === "healthy" ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)",
      mode === "healthy" ? "rgba(74,222,128,0.14)" : "rgba(248,113,113,0.14)",
      mode === "healthy" ? "#4ade80" : "#f87171", 11);

    /* Three Loop Stages */
    function box(x, y, w, h, title, desc, color) {
      return (
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#13161d" stroke="' + color + '" stroke-width="1.5"/>' +
        '<text x="' + (x + 14) + '" y="' + (y + 24) + '" font-size="11.5" font-weight="700" fill="' + color + '" font-family="' + MONO + '">' + escText(title) + '</text>' +
        '<text x="' + (x + 14) + '" y="' + (y + 44) + '" font-size="10.6" fill="#e4e4e7">' + escText(desc) + '</text>'
      );
    }

    box(28, 56, 200, 62, "1. hardware.read()", mode === "healthy" ? "CAN/Sim state: 1.2 ms" : "Blocking serial! 14 ms", mode === "healthy" ? "#60a5fa" : "#f87171");
    box(260, 56, 200, 62, "2. controller.update()", "diff_drive math: 0.9 ms", "#fbbf24");
    box(492, 56, 200, 62, "3. hardware.write()", "Cmd vel/torque: 1.3 ms", "#4ade80");

    out += '<line x1="228" y1="87" x2="256" y2="87" stroke="#94a3b8" stroke-width="2"/>';
    out += '<polygon points="254,82 262,87 254,92" fill="#94a3b8"/>';
    out += '<line x1="460" y1="87" x2="488" y2="87" stroke="#94a3b8" stroke-width="2"/>';
    out += '<polygon points="486,82 494,87 486,92" fill="#94a3b8"/>';

    /* Timeline bar (0 to 16 ms scale) */
    out += '<rect x="28" y="138" width="664" height="58" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="44" y="156" font-size="10.6" font-weight="700" fill="#94a3b8">CYCLE TIMING BAR (0 ms to 15 ms)</text>';

    /* 10 ms deadline line */
    var dlX = 44 + (10 / 15) * 620;
    if (mode === "healthy") {
      out += '<rect x="44" y="164" width="50" height="20" rx="4" fill="#2563eb"/>';
      out += '<rect x="96" y="164" width="38" height="20" rx="4" fill="#d97706"/>';
      out += '<rect x="136" y="164" width="54" height="20" rx="4" fill="#16a34a"/>';
      out += '<rect x="192" y="164" width="265" height="20" rx="4" fill="#1e293b" stroke="#334155" stroke-width="1"/>';
      out += '<text x="324" y="178" text-anchor="middle" font-size="10.5" fill="#94a3b8">6.6 ms headroom</text>';
    } else {
      out += '<rect x="44" y="164" width="560" height="20" rx="4" fill="#dc2626"/>';
      out += '<text x="324" y="178" text-anchor="middle" font-size="10.6" font-weight="700" fill="#fef2f2">read() blocked 14.0 ms (MISSED 10 ms DEADLINE!)</text>';
    }
    out += '<line x1="' + dlX + '" y1="158" x2="' + dlX + '" y2="191" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3,2"/>';
    out += '<text x="' + dlX + '" y="153" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">10 ms tick</text>';

    /* Swap note */
    out += '<rect x="28" y="208" width="664" height="44" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="44" y="234" font-size="10.8" fill="#e4e4e7">Hardware abstraction: Swap <tspan fill="#60a5fa" font-family="' + MONO + '">gz_ros2_control</tspan> &lt;-&gt; <tspan fill="#4ade80" font-family="' + MONO + '">real_can_hardware</tspan> in URDF with ZERO controller code changes.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_ros2_control_loop = {
    surfaceId: "rob_dd_ros2_control_loop",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "One Driver Using the Same Pedals in a Sim Rig or Real Car",
    ahaLine: "Keeping controllers isolated behind state and command interfaces lets you run identical YAML and PID logic in Gazebo and on real motors without blocking real-time ticks.",
    initialData: { mode: "healthy" },
    controls: [
      {
        id: "rob_ctl_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Loop Health",
        options: [
          { value: "healthy", label: "Non-Blocking (3.4 ms)" },
          { value: "overrun", label: "Blocking I/O (14 ms)" }
        ]
      }
    ],
    steps: [
      { title: "1. Read state snapshot", text: "Pull encoder ticks, velocity, and effort into flat double arrays without heap allocation." },
      { title: "2. Update claimed controllers", text: "Resource Manager guarantees only one active controller writes each wheel command interface." },
      { title: "3. Write targets within deadline", text: "Push PWM/CAN targets before the 10 ms tick ends to avoid velocity spikes and jitter." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "healthy";
      return mode === "healthy"
        ? [
            { label: "Cycle Rate", value: "100 Hz (10 ms)", tone: "blue" },
            { label: "Active Work", value: "3.4 ms", tone: "green" },
            { label: "Headroom", value: "6.6 ms slack", tone: "green" },
            { label: "Swap Parity", value: "Sim = Real", tone: "base" }
          ]
        : [
            { label: "Cycle Rate", value: "Missed tick!", tone: "red" },
            { label: "Active Work", value: "14.0 ms block", tone: "red" },
            { label: "Risk", value: "PID spike / WDT", tone: "amber" },
            { label: "Fix", value: "Async bus thread", tone: "blue" }
          ];
    },
    components: ddComponents("rob_dd_ros2_control_loop", "ros2_control Real-Time Cycle", "Deterministic read() -> update() -> write() hardware loop"),
    renderSvg: renderRos2Control
  };

  /* ======================================================================
   * 4. SIL vs HIL
   * ====================================================================== */
  function renderSilHil(data) {
    var mode = (data && data.mode) || "sil";
    var out = svgOpen("Software-in-the-Loop vs Hardware-in-the-Loop comparison", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">SIL (Fast Cloud CI) vs HIL (Real Silicon &amp; Fault Rig)</text>';
    out += pill(474, 13, 222, 24,
      mode === "sil" ? "STAGE: SIL (VIRTUAL WORLD)" : "STAGE: HIL (REAL PCB)",
      mode === "sil" ? "rgba(96,165,250,0.5)" : "rgba(251,191,36,0.5)",
      mode === "sil" ? "rgba(96,165,250,0.14)" : "rgba(251,191,36,0.14)",
      mode === "sil" ? "#60a5fa" : "#fbbf24", 11);

    /* Left: System under test */
    var sColor = mode === "sil" ? "#60a5fa" : "#fbbf24";
    out += '<rect x="30" y="60" width="260" height="120" rx="12" fill="#13161d" stroke="' + sColor + '" stroke-width="1.8"/>';
    out += '<text x="48" y="84" font-size="10.8" font-weight="700" fill="' + sColor + '">' + (mode === "sil" ? "SYSTEM UNDER TEST (x86 DOCKER)" : "REAL TARGET PCB (ESP32 / STM32)") + '</text>';
    out += '<rect x="48" y="96" width="224" height="32" rx="6" fill="#0d1017" stroke="#334155" stroke-width="1"/>';
    out += '<text x="160" y="117" text-anchor="middle" font-size="11.2" font-weight="700" fill="#e4e4e7">' + (mode === "sil" ? "ROS 2 Stack + Controller Binary" : "Compiled FreeRTOS Firmware + Drivers") + '</text>';
    out += '<text x="48" y="150" font-size="10.6" fill="#a1a1aa">' + (mode === "sil" ? "Speed: 20 scenarios parallel in 6 min" : "Speed: 1x real time on production silicon") + '</text>';
    out += '<text x="48" y="167" font-size="10.6" fill="#4ade80">' + (mode === "sil" ? "Catches: logic, sign flips, NaNs, Nav2" : "Catches: IRQ jitter, CAN, brownouts, WDT") + '</text>';

    /* Middle wires */
    out += '<line x1="290" y1="100" x2="430" y2="100" stroke="#4ade80" stroke-width="2"/>';
    out += '<polygon points="426,95 434,100 426,105" fill="#4ade80"/>';
    out += '<text x="360" y="92" text-anchor="middle" font-size="10.5" fill="#4ade80">' + (mode === "sil" ? "/cmd_vel topic" : "PWM / CAN TX") + '</text>';
    out += '<line x1="430" y1="142" x2="290" y2="142" stroke="' + sColor + '" stroke-width="2"/>';
    out += '<polygon points="294,137 286,142 294,147" fill="' + sColor + '"/>';
    out += '<text x="360" y="160" text-anchor="middle" font-size="10.5" fill="' + sColor + '">' + (mode === "sil" ? "/scan + /odom" : "Pulses / Voltage Sag") + '</text>';

    /* Right: Environment rig */
    out += '<rect x="434" y="60" width="256" height="120" rx="12" fill="#13161d" stroke="#334155" stroke-width="1.4"/>';
    out += '<text x="452" y="84" font-size="10.8" font-weight="700" fill="#94a3b8">' + (mode === "sil" ? "HEADLESS GAZEBO SIMULATOR" : "REAL-TIME FAULT INJECTOR RIG") + '</text>';
    out += '<text x="452" y="108" font-size="10.8" fill="#e4e4e7">' + (mode === "sil" ? "Virtual walls, moving walkers, seeded" : "Injects open encoder wire, 9.2 V battery") + '</text>';
    out += '<text x="452" y="126" font-size="10.8" fill="#e4e4e7">' + (mode === "sil" ? "noise models, 0 hardware wear." : "sag, dropped CAN ACKs, stuck relays.") + '</text>';
    out += '<text x="452" y="156" font-size="10.6" font-weight="700" fill="#f87171">' + (mode === "sil" ? "Blind spot: RAM/DMA/bus/power bugs!" : "Tradeoff: 1x clock, higher rig cost") + '</text>';

    /* Bottom pyramid bar */
    out += '<rect x="30" y="198" width="660" height="52" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="48" y="220" font-size="11" font-weight="700" fill="#e4e4e7">Validation Pyramid:</text>';
    out += pill(178, 206, 98, 24, "1. Unit Tests", "#475569", "#0d1017", "#a1a1aa", 10.5);
    out += pill(288, 206, 108, 24, "2. SIL (PR CI)", mode === "sil" ? "#60a5fa" : "#475569", mode === "sil" ? "#172554" : "#0d1017", mode === "sil" ? "#93c5fd" : "#a1a1aa", 10.5);
    out += pill(408, 206, 118, 24, "3. HIL (PCB Rig)", mode === "hil" ? "#fbbf24" : "#475569", mode === "hil" ? "#451a03" : "#0d1017", mode === "hil" ? "#fcd34d" : "#a1a1aa", 10.5);
    out += pill(538, 206, 134, 24, "4. Tethered Field", "#475569", "#0d1017", "#4ade80", 10.5);
    out += '<text x="48" y="242" font-size="10.5" fill="#94a3b8">Never ship hardware code directly from SIL without verifying timing, stack margin, and brownout recovery on real silicon.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_sil_vs_hil = {
    surfaceId: "rob_dd_sil_vs_hil",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Flight Simulator Rules vs Real Cockpit Shaker Rig",
    ahaLine: "SIL catches logic bugs cheaply across dozens of cloud PRs in parallel, while HIL proves your real PCB survives electrical faults, bus jitter, and voltage sag.",
    initialData: { mode: "sil" },
    controls: [
      {
        id: "rob_sil_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Test Layer",
        options: [
          { value: "sil", label: "SIL (Cloud Gazebo)" },
          { value: "hil", label: "HIL (Real PCB Rig)" }
        ]
      }
    ],
    steps: [
      { title: "1. Fast SIL in CI", text: "Run seeded headless scenarios on every PR to catch navigation, math, and state bugs fast." },
      { title: "2. Spot hardware blind spots", text: "Desktop CPUs hide DMA overruns, I2C lockups, ADC noise, and voltage sag during stall." },
      { title: "3. Inject faults on HIL", text: "Test real firmware against unplugged wires, brownouts, and watchdog resets safely on a bench." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "sil";
      return mode === "sil"
        ? [
            { label: "Target", value: "Virtual x86", tone: "blue" },
            { label: "Parallelism", value: "20+ PRs fast", tone: "green" },
            { label: "Hardware Cost", value: "$0 / run", tone: "green" },
            { label: "Misses", value: "IRQ / Power sag", tone: "red" }
          ]
        : [
            { label: "Target", value: "Real ESP32/STM32", tone: "amber" },
            { label: "Speed", value: "1x real time", tone: "base" },
            { label: "Catches", value: "CAN / WDT / Brownout", tone: "green" },
            { label: "Safe Stop", value: "<= 25 ms verified", tone: "green" }
          ];
    },
    components: ddComponents("rob_dd_sil_vs_hil", "SIL vs HIL Validation Pyramid", "Cloud simulation CI paired with real-silicon fault injection"),
    renderSvg: renderSilHil
  };

  /* ======================================================================
   * 5. Extended Kalman Filter
   * ====================================================================== */
  function renderEkf(data) {
    var mode = (data && data.mode) || "balanced";
    var out = svgOpen("Extended Kalman Filter 1D heading fusion", "#09090d");

    var cfg = {
      balanced: { k: 0.80, odomSig: 4.0, imuSig: 2.0, fused: 33.2, fSig: 1.79, note: "Fused uncertainty (1.79 deg) beats BOTH wheels (4.0) and IMU (2.0)!" },
      slip: { k: 0.94, odomSig: 8.0, imuSig: 2.0, fused: 33.8, fSig: 1.94, note: "Wheel slip inflates P -> Kalman Gain K jumps to 0.94 and trusts IMU heavily." },
      zero_cov: { k: 1.00, odomSig: 4.0, imuSig: 0.0, fused: 34.0, fSig: 0.0, note: "BUG: R = 0 tells EKF the noisy sensor is infinitely perfect (ignores wheels!)." }
    }[mode];
    if (!cfg) cfg = { k: 0.80, odomSig: 4.0, imuSig: 2.0, fused: 33.2, fSig: 1.79, note: "Fused uncertainty beats both sensors alone." };

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">EKF Heading Fusion: Weighting by Inverse Variance</text>';
    out += pill(490, 13, 206, 24,
      mode === "zero_cov" ? "BUG: ZERO COVARIANCE" : "KALMAN GAIN K = " + cfg.k.toFixed(2),
      mode === "zero_cov" ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      mode === "zero_cov" ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      mode === "zero_cov" ? "#f87171" : "#4ade80", 11);

    /* Plot axis 22 deg to 40 deg */
    out += '<rect x="30" y="54" width="660" height="136" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    out += '<line x1="60" y1="164" x2="660" y2="164" stroke="#475569" stroke-width="1.2"/>';
    var ticks = [24, 27, 30, 33, 36, 39];
    for (var i = 0; i < ticks.length; i++) {
      var tx = 60 + ((ticks[i] - 22) / 18) * 600;
      out += '<line x1="' + tx + '" y1="164" x2="' + tx + '" y2="170" stroke="#475569" stroke-width="1"/>';
      out += '<text x="' + tx + '" y="183" text-anchor="middle" font-size="10.5" fill="#94a3b8">' + ticks[i] + ' deg</text>';
    }

    function gauss(mean, sig, height) {
      var d = "";
      var s = Math.max(sig, 0.35);
      for (var deg = 22; deg <= 40; deg += 0.3) {
        var gx = 60 + ((deg - 22) / 18) * 600;
        var gy = 164 - height * Math.exp(-0.5 * Math.pow((deg - mean) / s, 2));
        d += (d === "" ? "M" : "L") + gx.toFixed(1) + "," + gy.toFixed(1) + " ";
      }
      return d;
    }

    out += '<path d="' + gauss(30.0, cfg.odomSig, 58) + '" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="2"/>';
    out += '<path d="' + gauss(34.0, cfg.imuSig, 78) + '" fill="rgba(96,165,250,0.14)" stroke="#60a5fa" stroke-width="2"/>';
    out += '<path d="' + gauss(cfg.fused, cfg.fSig, 96) + '" fill="rgba(74,222,128,0.18)" stroke="' + (mode === "zero_cov" ? "#f87171" : "#4ade80") + '" stroke-width="2.4"/>';

    /* Legend */
    out += pill(50, 66, 178, 22, "Wheels: 30.0 +/- " + cfg.odomSig.toFixed(1) + " deg", "#fbbf24", "#13161d", "#fbbf24", 10.5);
    out += pill(238, 66, 166, 22, "IMU: 34.0 +/- " + cfg.imuSig.toFixed(1) + " deg", "#60a5fa", "#13161d", "#60a5fa", 10.5);
    out += pill(414, 66, 250, 22, "Fused: " + cfg.fused.toFixed(1) + " +/- " + cfg.fSig.toFixed(2) + " deg", mode === "zero_cov" ? "#f87171" : "#4ade80", "#13161d", mode === "zero_cov" ? "#f87171" : "#4ade80", 10.5);

    /* Formula & Insight bar */
    out += '<rect x="30" y="202" width="660" height="50" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="222" font-size="11" font-weight="700" fill="' + (mode === "zero_cov" ? "#f87171" : "#4ade80") + '">' + escText(cfg.note) + '</text>';
    out += '<text x="46" y="241" font-size="10.6" fill="#a1a1aa" font-family="' + MONO + '">K = P / (P + R)   |   x_new = x_pred + K * (z - x_pred)   |   P_new = (1 - K) * P</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_extended_kalman_filter = {
    surfaceId: "rob_dd_extended_kalman_filter",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Blending Two Teammates' Guesses by Trusting the Sharper Eyes More",
    ahaLine: "A properly tuned EKF produces an estimate tighter than either sensor alone, while a zero covariance bug tricks it into blindly swallowing noise.",
    initialData: { mode: "balanced" },
    controls: [
      {
        id: "rob_ekf_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Noise Case",
        options: [
          { value: "balanced", label: "Normal Fusion" },
          { value: "slip", label: "Wheel Slip (P up)" },
          { value: "zero_cov", label: "Zero Cov Bug" }
        ]
      }
    ],
    steps: [
      { title: "1. Predict widens uncertainty", text: "Integrate motion using Jacobian F; floor slip grows covariance P each step." },
      { title: "2. Kalman gain weights trust", text: "K = P / (P + R) shifts close to 1 when prediction is noisy or measurement is sharp." },
      { title: "3. Update sharpens estimate", text: "Both mean pose and variance shrink tighter than either single sensor alone." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "balanced";
      if (mode === "slip") {
        return [
          { label: "Kalman Gain K", value: "0.94 (IMU)", tone: "blue" },
          { label: "Fused Yaw", value: "33.8 deg", tone: "green" },
          { label: "New Sigma", value: "1.94 deg", tone: "green" },
          { label: "Odom Trust", value: "6% only", tone: "amber" }
        ];
      }
      if (mode === "zero_cov") {
        return [
          { label: "Kalman Gain K", value: "1.00 (BLIND)", tone: "red" },
          { label: "Fused Yaw", value: "34.0 deg", tone: "red" },
          { label: "New Sigma", value: "0.00 (fake!)", tone: "red" },
          { label: "Fix", value: "Non-zero R", tone: "blue" }
        ];
      }
      return [
        { label: "Kalman Gain K", value: "0.80", tone: "blue" },
        { label: "Fused Yaw", value: "33.2 deg", tone: "green" },
        { label: "New Sigma", value: "1.79 deg", tone: "green" },
        { label: "Gain vs Best", value: "-10% error", tone: "base" }
      ];
    },
    components: ddComponents("rob_dd_extended_kalman_filter", "Extended Kalman Filter Update", "Inverse-variance fusion of wheel prediction and IMU reading"),
    renderSvg: renderEkf
  };

  /* ======================================================================
   * 6. Occupancy Grid
   * ====================================================================== */
  function renderOccupancyGrid(data) {
    var mode = (data && data.mode) || "res5";
    var out = svgOpen("Occupancy Grid ray casting and resolution scaling", "#09090d");

    var cells = mode === "res2" ? 16 : 8;
    var gx = 36, gy = 60, gw = 240, gh = 160;
    var cw = gw / cells, ch = gh / cells;

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Occupancy Grid: Log-Odds Ray Casting &amp; Cell Scaling</text>';
    out += pill(474, 13, 222, 24,
      mode === "res2" ? "2.5 cm: 4x MEMORY &amp; CPU" : "5.0 cm: BALANCED GRID",
      mode === "res2" ? "rgba(251,191,36,0.5)" : "rgba(74,222,128,0.5)",
      mode === "res2" ? "rgba(251,191,36,0.14)" : "rgba(74,222,128,0.14)",
      mode === "res2" ? "#fbbf24" : "#4ade80", 11);

    /* Grid canvas */
    for (var r = 0; r < cells; r++) {
      for (var c = 0; c < cells; c++) {
        var fill = "#1e293b"; /* unknown -1 */
        var fracC = c / cells, fracR = r / cells;
        if (fracC >= 0.72 && fracC < 0.85 && fracR >= 0.15 && fracR <= 0.85) {
          fill = "#e4e4e7"; /* wall 100 */
        } else if (fracC >= 0.12 && fracC < 0.72 && fracR >= 0.25 && fracR <= 0.75) {
          fill = "#0d1017"; /* free 0 */
        }
        out += '<rect x="' + (gx + c * cw) + '" y="' + (gy + r * ch) + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#282d3a" stroke-width="0.6"/>';
      }
    }
    /* Robot + LiDAR rays */
    out += '<circle cx="80" cy="140" r="10" fill="#2563eb" stroke="#93c5fd" stroke-width="1.5"/>';
    out += '<line x1="88" y1="136" x2="210" y2="100" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4,2"/>';
    out += '<line x1="88" y1="140" x2="210" y2="140" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4,2"/>';
    out += '<line x1="88" y1="144" x2="210" y2="180" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4,2"/>';
    out += '<circle cx="210" cy="100" r="3.5" fill="#f87171"/>';
    out += '<circle cx="210" cy="140" r="3.5" fill="#f87171"/>';
    out += '<circle cx="210" cy="180" r="3.5" fill="#f87171"/>';

    /* Right panel: encoding + log-odds bars */
    out += '<rect x="304" y="60" width="388" height="160" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="322" y="84" font-size="11" font-weight="700" fill="#e4e4e7">CELL VALUES &amp; CLAMPED LOG-ODDS</text>';
    out += '<rect x="322" y="96" width="16" height="16" rx="3" fill="#0d1017" stroke="#4ade80" stroke-width="1"/>';
    out += '<text x="346" y="109" font-size="10.8" fill="#e4e4e7">0 = Free (ray passed through, -0.40)</text>';
    out += '<rect x="322" y="122" width="16" height="16" rx="3" fill="#e4e4e7" stroke="#94a3b8" stroke-width="1"/>';
    out += '<text x="346" y="135" font-size="10.8" fill="#e4e4e7">100 = Occupied (beam stopped, +0.85)</text>';
    out += '<rect x="322" y="148" width="16" height="16" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1"/>';
    out += '<text x="346" y="161" font-size="10.8" fill="#e4e4e7">-1 = Unknown (occluded behind wall)</text>';
    out += '<line x1="322" y1="176" x2="672" y2="176" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="322" y="196" font-size="10.6" font-weight="700" fill="#fbbf24">' + (mode === "res2" ? "40x30 m @ 2.5 cm = 1,920,000 cells (1.92 MB int8)" : "40x30 m @ 5.0 cm = 480,000 cells (480 KB int8)") + '</text>';
    out += '<text x="322" y="211" font-size="10.5" fill="#94a3b8">Clamp log-odds to [-4, +4] so moved chairs clear quickly.</text>';

    out += '<text x="36" y="242" font-size="10.6" fill="#a1a1aa">Halving cell size multiplies total cells, RAM, and A* search work by 4x on 2D floorplans.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_occupancy_grid = {
    surfaceId: "rob_dd_occupancy_grid",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Coloring Graph Paper With a Flashlight Beam",
    ahaLine: "Log-odds turns noisy LiDAR probability updates into cheap addition and subtraction, and clamping prevents a moved door from staying frozen as a ghost wall.",
    initialData: { mode: "res5" },
    controls: [
      {
        id: "rob_grid_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Cell Size",
        options: [
          { value: "res5", label: "5.0 cm Grid (480 KB)" },
          { value: "res2", label: "2.5 cm Grid (4x Size)" }
        ]
      }
    ],
    steps: [
      { title: "1. Carve free rays", text: "Every cell crossed between robot and LiDAR endpoint gets -0.40 log-odds toward free (0)." },
      { title: "2. Mark hit endpoints", text: "The endpoint cell gains +0.85 log-odds toward occupied (100); occluded space stays -1." },
      { title: "3. Clamp & size carefully", text: "Clamp [-4, +4] for dynamic doors and avoid wasting 4x RAM on needlessly tiny cells." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "res5";
      return mode === "res2"
        ? [
            { label: "Resolution", value: "2.5 cm / cell", tone: "amber" },
            { label: "40x30 m Cells", value: "1.92M cells", tone: "red" },
            { label: "Raw RAM", value: "1.92 MB (4x)", tone: "red" },
            { label: "Clamp Rule", value: "[-4.0, +4.0]", tone: "blue" }
          ]
        : [
            { label: "Resolution", value: "5.0 cm / cell", tone: "green" },
            { label: "40x30 m Cells", value: "480K cells", tone: "green" },
            { label: "Raw RAM", value: "480 KB", tone: "blue" },
            { label: "Clamp Rule", value: "[-4.0, +4.0]", tone: "blue" }
          ];
    },
    components: ddComponents("rob_dd_occupancy_grid", "Occupancy Grid & Log-Odds", "2D ray carving with clamped probability memory"),
    renderSvg: renderOccupancyGrid
  };

  /* ======================================================================
   * 7. SLAM Loop Closure
   * ====================================================================== */
  function renderLoopClosure(data) {
    var mode = (data && data.mode) || "open";
    var out = svgOpen("SLAM pose graph before and after loop closure", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">SLAM Loop Closure: Elastic Pose-Graph Relaxation</text>';
    out += pill(474, 13, 222, 24,
      mode === "open" ? "DRIFTED: 2.2 m DOUBLE WALL" : "CLOSED: 0.04 m RESIDUAL",
      mode === "open" ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      mode === "open" ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      mode === "open" ? "#f87171" : "#4ade80", 11);

    out += '<rect x="30" y="54" width="380" height="194" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    if (mode === "open") {
      /* Drifted spiral loop */
      out += '<polyline points="90,196 320,196 334,90 120,82 108,168" fill="none" stroke="#f87171" stroke-width="3"/>';
      out += '<circle cx="90" cy="196" r="8" fill="#60a5fa"/>';
      out += '<circle cx="108" cy="168" r="8" fill="#f87171"/>';
      out += '<line x1="90" y1="196" x2="108" y2="168" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4,3"/>';
      out += '<text x="122" y="185" font-size="10.8" font-weight="700" fill="#fbbf24">2.2 m gap!</text>';
      out += '<text x="80" y="218" font-size="10.5" fill="#60a5fa">Pose #1 (start)</text>';
      out += '<text x="122" y="160" font-size="10.5" fill="#f87171">Pose #240 (end)</text>';
    } else {
      /* Snapped closed rectangle */
      out += '<rect x="92" y="88" width="246" height="110" rx="4" fill="none" stroke="#4ade80" stroke-width="3"/>';
      out += '<circle cx="92" cy="198" r="8" fill="#4ade80"/>';
      out += '<circle cx="338" cy="198" r="5" fill="#93c5fd"/>';
      out += '<circle cx="338" cy="88" r="5" fill="#93c5fd"/>';
      out += '<circle cx="92" cy="88" r="5" fill="#93c5fd"/>';
      out += '<text x="108" y="186" font-size="10.8" font-weight="700" fill="#4ade80">Spring locked (0.04 m)</text>';
      out += '<text x="80" y="220" font-size="10.5" fill="#4ade80">Pose #1 = #240 aligned</text>';
    }

    /* Right panel */
    out += '<rect x="430" y="54" width="260" height="194" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="448" y="80" font-size="11" font-weight="700" fill="#e4e4e7">HOW THE GRAPH RELAXES</text>';
    out += '<text x="448" y="106" font-size="10.6" fill="#a1a1aa">1. Drive 120 m corridor loop</text>';
    out += '<text x="448" y="124" font-size="10.6" fill="#a1a1aa">   (+0.6 deg drift per corner)</text>';
    out += '<text x="448" y="150" font-size="10.6" fill="#e4e4e7">2. Recognize doorway keyframe</text>';
    out += '<text x="448" y="168" font-size="10.6" fill="#4ade80">   Match score: 0.89 &gt; threshold</text>';
    out += '<text x="448" y="194" font-size="10.6" fill="#e4e4e7">3. Ceres/g2o distributes error</text>';
    out += '<text x="448" y="212" font-size="10.6" fill="#60a5fa">   ~1-3 cm shift per pose node</text>';
    out += '<text x="448" y="236" font-size="10.5" font-weight="700" fill="#f87171">1 false loop bends the whole map!</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_slam_loop_closure = {
    surfaceId: "rob_dd_slam_loop_closure",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Straightening a Sketched Map Once You Pass Your Starting Cafe",
    ahaLine: "Loop closure never just teleports the newest pose; it pulls every pose like elastic springs so corridors stay smooth and doubled walls fuse cleanly.",
    initialData: { mode: "open" },
    controls: [
      {
        id: "rob_loop_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Graph State",
        options: [
          { value: "open", label: "Before Closure (Drift)" },
          { value: "closed", label: "After Closure (Snapped)" }
        ]
      }
    ],
    steps: [
      { title: "1. Tiny yaw drift accumulates", text: "0.6 deg per corner adds up to a 2.2 m gap after driving a 120 m loop." },
      { title: "2. Strict geometric verification", text: "Confirm candidate matches tightly so identical hallways never insert a false loop." },
      { title: "3. Global pose-graph optimize", text: "Spread the residual error smoothly across all 240 pose nodes and rebuild the grid." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "open";
      return mode === "open"
        ? [
            { label: "Loop Error", value: "2.20 m open", tone: "red" },
            { label: "Map Artifact", value: "Double wall", tone: "red" },
            { label: "Corner Drift", value: "0.6 deg/turn", tone: "amber" },
            { label: "False-Loop Risk", value: "Set high bar", tone: "blue" }
          ]
        : [
            { label: "Loop Error", value: "0.04 m closed", tone: "green" },
            { label: "Map Artifact", value: "Single crisp wall", tone: "green" },
            { label: "Per-Pose Shift", value: "1 to 3 cm", tone: "blue" },
            { label: "Match Score", value: "0.89 verified", tone: "green" }
          ];
    },
    components: ddComponents("rob_dd_slam_loop_closure", "SLAM Loop Closure Graph", "Elastic least-squares relaxation snapping drifted loops shut"),
    renderSvg: renderLoopClosure
  };

  /* ======================================================================
   * 8. Nav2 Costmap
   * ====================================================================== */
  function renderCostmap(data) {
    var mode = (data && data.mode) || "tight";
    var out = svgOpen("Nav2 costmap doorway inflation zones", "#09090d");

    var infR = mode === "tight" ? 72 : 38;
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Nav2 Costmap: Footprint &amp; Doorway Inflation Halos</text>';
    out += pill(474, 13, 222, 24,
      mode === "tight" ? "BLOCKED: HALOS MERGE" : "PASSABLE: CLEAN CORRIDOR",
      mode === "tight" ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      mode === "tight" ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      mode === "tight" ? "#f87171" : "#4ade80", 11);

    /* Doorway canvas */
    out += '<rect x="30" y="54" width="380" height="156" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    /* Top and bottom walls leaving 90px doorway gap scaled */
    out += '<rect x="190" y="55" width="60" height="30" fill="#e4e4e7"/>';
    out += '<rect x="190" y="179" width="60" height="30" fill="#e4e4e7"/>';
    /* Inflation halos */
    out += '<rect x="' + (190 - infR * 0.45) + '" y="85" width="' + (60 + infR * 0.9) + '" height="' + (infR * 0.65) + '" rx="8" fill="rgba(248,113,113,0.30)" stroke="#f87171" stroke-width="1" stroke-dasharray="3,2"/>';
    out += '<rect x="' + (190 - infR * 0.45) + '" y="' + (179 - infR * 0.65) + '" width="' + (60 + infR * 0.9) + '" height="' + (infR * 0.65) + '" rx="8" fill="rgba(248,113,113,0.30)" stroke="#f87171" stroke-width="1" stroke-dasharray="3,2"/>';

    /* Robot + path */
    out += '<circle cx="96" cy="132" r="22" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.6"/>';
    out += '<text x="96" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">0.50m</text>';
    if (mode === "tuned") {
      out += '<line x1="120" y1="132" x2="365" y2="132" stroke="#4ade80" stroke-width="2.5"/>';
      out += '<polygon points="362,127 372,132 362,137" fill="#4ade80"/>';
      out += '<text x="295" y="122" font-size="10.6" font-weight="700" fill="#4ade80">Valid A* path</text>';
    } else {
      out += '<line x1="120" y1="132" x2="156" y2="132" stroke="#f87171" stroke-width="2.5"/>';
      out += '<text x="220" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">NO PATH!</text>';
    }

    /* Legend panel */
    out += '<rect x="430" y="54" width="260" height="156" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="448" y="78" font-size="11" font-weight="700" fill="#e4e4e7">NAV2 COST BYTE SCALE</text>';
    out += pill(448, 90, 224, 22, "254 = Lethal Obstacle Wall", "#e4e4e7", "#1e293b", "#e4e4e7", 10.5);
    out += pill(448, 118, 224, 22, "253 = Inscribed Radius (0.25m)", "#f87171", "#2b1114", "#f87171", 10.5);
    out += pill(448, 146, 224, 22, "1..252 = Inflation Cost Halo", "#fbbf24", "#2a1f0a", "#fbbf24", 10.5);
    out += pill(448, 174, 224, 22, "0 = Free Space   |   255 = Unk", "#4ade80", "#0b2416", "#4ade80", 10.5);

    out += '<rect x="30" y="220" width="660" height="34" rx="8" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="241" font-size="10.6" fill="#a1a1aa">0.90 m doorway minus 2x 0.25 m inscribed radius leaves 0.40 m center corridor. High inflation seals the gap artificially.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_nav2_costmap = {
    surfaceId: "rob_dd_nav2_costmap",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Glowing Safety Buffer Border Around Furniture",
    ahaLine: "Costmaps protect the whole robot footprint by expanding lethal walls into 253/halo zones, so over-inflating silently closes legal doorways.",
    initialData: { mode: "tight" },
    controls: [
      {
        id: "rob_cost_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Inflation Halo",
        options: [
          { value: "tight", label: "Over-Inflated (0.65 m)" },
          { value: "tuned", label: "Tuned (0.45 m + steep)" }
        ]
      }
    ],
    steps: [
      { title: "1. Stack 3 layers", text: "Static floorplan + live obstacle marking/clearing + smooth exponential inflation layer." },
      { title: "2. Know 253 vs 254", text: "254 is the actual obstacle; 253 marks the robot center no-go zone inside inscribed radius." },
      { title: "3. Tune for narrowest door", text: "Keep inflation slightly above circumscribed radius and scale cost sharply so doors stay open." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "tight";
      return mode === "tight"
        ? [
            { label: "Doorway", value: "0.90 m wide", tone: "base" },
            { label: "Inflation R", value: "0.65 m (high)", tone: "red" },
            { label: "Center Gap", value: "Sealed by halo", tone: "red" },
            { label: "Planner", value: "No valid path", tone: "amber" }
          ]
        : [
            { label: "Doorway", value: "0.90 m wide", tone: "base" },
            { label: "Inflation R", value: "0.45 m tuned", tone: "green" },
            { label: "Center Gap", value: "0.40 m clear", tone: "green" },
            { label: "Planner", value: "Centered route", tone: "green" }
          ];
    },
    components: ddComponents("rob_dd_nav2_costmap", "Nav2 Layered Costmap", "Cost bytes 0-254 keeping robot footprint clear of walls"),
    renderSvg: renderCostmap
  };

  /* ======================================================================
   * 9. A* vs DWB Planner
   * ====================================================================== */
  function renderAstarDwb(data) {
    var mode = (data && data.mode) || "both";
    var out = svgOpen("A* global planner vs DWB local velocity arcs", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">A* Global Route vs DWB Local Velocity Arcs</text>';
    out += pill(474, 13, 222, 24,
      mode === "astar" ? "GLOBAL: 0.5 Hz GEOMETRIC" : mode === "dwb" ? "LOCAL: 20 Hz KINEMATIC" : "BOTH: LAYERED NAV2",
      "rgba(96,165,250,0.5)", "rgba(96,165,250,0.14)", "#60a5fa", 11);

    out += '<rect x="30" y="54" width="660" height="148" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    /* Static wall + moving cart */
    out += '<rect x="310" y="55" width="38" height="62" fill="#334155"/>';
    out += '<rect x="260" y="138" width="44" height="34" rx="4" fill="#7c2d12" stroke="#f87171" stroke-width="1.4"/>';
    out += '<text x="282" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fca5a5">Cart</text>';

    /* Robot start & Goal */
    out += '<circle cx="88" cy="148" r="14" fill="#2563eb" stroke="#93c5fd" stroke-width="1.5"/>';
    out += '<text x="88" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">R</text>';
    out += '<circle cx="628" cy="96" r="12" fill="rgba(74,222,128,0.2)" stroke="#4ade80" stroke-width="2"/>';
    out += '<text x="628" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">G</text>';

    /* A* path */
    if (mode === "astar" || mode === "both") {
      out += '<path d="M102,148 L220,148 L360,136 L470,96 L614,96" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-dasharray="7,4"/>';
      out += '<text x="458" y="84" font-size="10.8" font-weight="700" fill="#60a5fa">A* global path (ignores cart &amp; accel)</text>';
    }

    /* DWB arcs */
    if (mode === "dwb" || mode === "both") {
      out += '<path d="M102,148 Q190,150 258,154" fill="none" stroke="#f87171" stroke-width="1.6"/>';
      out += '<path d="M102,148 Q186,120 250,104" fill="none" stroke="#4ade80" stroke-width="2.8"/>';
      out += '<path d="M102,148 Q170,180 232,188" fill="none" stroke="#64748b" stroke-width="1.4"/>';
      out += '<path d="M102,148 Q176,92 228,74" fill="none" stroke="#64748b" stroke-width="1.4"/>';
      out += '<text x="150" y="96" font-size="10.6" font-weight="700" fill="#4ade80">Best arc (0.45 m/s)</text>';
    }

    /* Bottom info */
    out += '<rect x="30" y="212" width="660" height="42" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="237" font-size="10.8" fill="#e4e4e7">A* computes <tspan fill="#60a5fa" font-family="' + MONO + '">f(n) = g(n) + h(n)</tspan> over the building; DWB samples 400 feasible <tspan fill="#4ade80" font-family="' + MONO + '">(vx, wz)</tspan> arcs 20 times/sec.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_astar_vs_dwb = {
    surfaceId: "rob_dd_astar_vs_dwb",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Google Maps Highway Route vs Steering Around a Pothole Right Now",
    ahaLine: "Splitting navigation into slow global A* and fast local DWB gives optimal room-to-room routing plus smooth 20 Hz obstacle dodging within real motor limits.",
    initialData: { mode: "both" },
    controls: [
      {
        id: "rob_plan_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Planner View",
        options: [
          { value: "both", label: "Combined Nav2" },
          { value: "astar", label: "A* Global Only" },
          { value: "dwb", label: "DWB Arcs Only" }
        ]
      }
    ],
    steps: [
      { title: "1. A* plots global waypoints", text: "Runs at ~0.5 to 1 Hz on global costmap minimizing cost + heuristic distance." },
      { title: "2. DWB samples reachable arcs", text: "Checks acceleration-bounded (vx, wz) arcs 1.5 s ahead and drops colliding ones." },
      { title: "3. Pick top critic score", text: "Balances PathAlign, GoalAlign, and obstacle clearance at 20 Hz onto /cmd_vel." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "both";
      if (mode === "astar") {
        return [
          { label: "Rate", value: "0.5 to 1 Hz", tone: "blue" },
          { label: "Formula", value: "f = g + h", tone: "base" },
          { label: "Dynamic Limit", value: "Ignored", tone: "amber" },
          { label: "Global Optimal", value: "Yes (admissible)", tone: "green" }
        ];
      }
      if (mode === "dwb") {
        return [
          { label: "Rate", value: "20 Hz (50 ms)", tone: "green" },
          { label: "Arcs Sampled", value: "400 / tick", tone: "blue" },
          { label: "Dynamic Limit", value: "Obeys max accel", tone: "green" },
          { label: "Weakness", value: "Local minima", tone: "amber" }
        ];
      }
      return [
        { label: "Global Rate", value: "0.5 Hz (A*)", tone: "blue" },
        { label: "Local Rate", value: "20 Hz (DWB)", tone: "green" },
        { label: "Chosen Arc", value: "0.45 m/s", tone: "green" },
        { label: "Dead-End Fix", value: "BT Replan", tone: "base" }
      ];
    },
    components: ddComponents("rob_dd_astar_vs_dwb", "A* Global vs DWB Local Planner", "Two-speed architecture balancing optimality and real reflexes"),
    renderSvg: renderAstarDwb
  };
})();
