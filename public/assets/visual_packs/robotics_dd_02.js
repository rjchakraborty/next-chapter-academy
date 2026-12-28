/* Next Chapter A2UI Deep Dive Visual Pack: Robotics RTOS, PCB & Control (9 Flagship Visuals)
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

  function toneColors(tone) {
    if (tone === "red") return { stroke: "rgba(248,113,113,0.55)", fill: "rgba(248,113,113,0.14)", text: "#f87171" };
    if (tone === "amber") return { stroke: "rgba(251,191,36,0.55)", fill: "rgba(251,191,36,0.14)", text: "#fbbf24" };
    if (tone === "green") return { stroke: "rgba(74,222,128,0.55)", fill: "rgba(74,222,128,0.14)", text: "#4ade80" };
    return { stroke: "rgba(96,165,250,0.55)", fill: "rgba(96,165,250,0.14)", text: "#60a5fa" };
  }

  /* ======================================================================
   * 1. FREERTOS SCHEDULING: Fixed-Priority Preemption vs Starvation
   * ====================================================================== */
  function renderRtosSched(data) {
    var mode = (data && data.mode) || "healthy";
    var starved = mode === "starved";
    var tc = toneColors(starved ? "red" : "green");

    var out = svgOpen("FreeRTOS preemptive priority timeline showing healthy blocking vs starvation", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">FreeRTOS Scheduling: Highest-Priority Ready Task Always Wins CPU</text>';
    out += pill(490, 13, 206, 24, starved ? "Bug: IDLE Starved -> WDT!" : "Healthy: 100 Hz Deterministic", tc.stroke, tc.fill, tc.text, 10.6);

    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">SINGLE-CORE 10 ms FRAME TIMELINE (0 ms -&gt; 10 ms -&gt; 12 ms)</text>';

    var tracks = [
      { label: "P6: Control", y: 90, color: "#4ade80" },
      { label: "P4: Comms", y: 128, color: "#60a5fa" },
      { label: "P2: Telemetry", y: 166, color: "#fbbf24" },
      { label: "P0: IDLE/WDT", y: 204, color: "#94a3b8" }
    ];
    for (var i = 0; i < tracks.length; i++) {
      var tr = tracks[i];
      out += '<text x="40" y="' + (tr.y + 18) + '" font-size="10.6" font-weight="700" fill="' + tr.color + '">' + escText(tr.label) + '</text>';
      out += '<rect x="142" y="' + tr.y + '" width="530" height="26" rx="5" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    }

    if (starved) {
      out += '<rect x="143" y="91" width="528" height="24" rx="4" fill="#f87171"/>';
      out += '<text x="407" y="107" text-anchor="middle" font-size="10.6" font-weight="700" fill="#09090d">while(1) busy-wait (forgot vTaskDelayUntil!)</text>';
      out += '<text x="407" y="145" text-anchor="middle" font-size="10.5" fill="#f87171">STARVED (0% CPU)</text>';
      out += '<text x="407" y="183" text-anchor="middle" font-size="10.5" fill="#f87171">STARVED (0% CPU)</text>';
      out += '<text x="407" y="221" text-anchor="middle" font-size="10.5" fill="#f87171">IDLE never runs -&gt; Watchdog resets chip!</text>';
    } else {
      /* P6 runs 0-1.5ms and 10-11.5ms */
      out += '<rect x="143" y="91" width="66" height="24" rx="4" fill="#4ade80"/>';
      out += '<text x="176" y="107" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">PID</text>';
      out += '<rect x="582" y="91" width="66" height="24" rx="4" fill="#4ade80"/>';
      out += '<text x="615" y="107" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">PID</text>';
      /* P4 runs 1.5-3.3ms */
      out += '<rect x="210" y="129" width="82" height="24" rx="4" fill="#60a5fa"/>';
      out += '<text x="251" y="145" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">CAN RX</text>';
      /* P2 runs 3.3-8.0ms */
      out += '<rect x="293" y="167" width="210" height="24" rx="4" fill="#fbbf24"/>';
      out += '<text x="398" y="183" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">JSON log (preempted at 10ms)</text>';
      /* P0 runs 8.0-10.0ms */
      out += '<rect x="504" y="205" width="77" height="24" rx="4" fill="#94a3b8"/>';
      out += '<text x="542" y="221" text-anchor="middle" font-size="10.5" font-weight="700" fill="#09090d">IDLE</text>';
      out += '<line x1="582" y1="84" x2="582" y2="236" stroke="#4ade80" stroke-width="1.4" stroke-dasharray="3 2"/>';
      out += '<text x="582" y="244" text-anchor="middle" font-size="10.5" fill="#4ade80">t=10 ms exact</text>';
    }

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_freertos_scheduling = {
    surfaceId: "rob_dd_freertos_scheduling",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "An ER Triage Board Where Urgent Patients Preempt Routine Paperwork",
    ahaLine: "FreeRTOS always runs the highest-priority Ready task; every high-priority task MUST block on vTaskDelayUntil or a queue so lower tasks and IDLE still run.",
    initialData: { mode: "healthy" },
    controls: [
      {
        id: "rob_rtos_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Task Behavior",
        options: [
          { value: "healthy", label: "vTaskDelayUntil (Safe)" },
          { value: "starved", label: "Unblocked while(1) (Bug)" }
        ]
      }
    ],
    steps: [
      { title: "1. Control gets highest priority", text: "PID/motor tasks preempt Wi-Fi JSON logging cleanly at exact 10 ms period boundaries." },
      { title: "2. Always block when idle", text: "Call vTaskDelayUntil(&last, 10 ms) to yield CPU with zero drift instead of busy-waiting." },
      { title: "3. Watch IDLE & stack headroom", text: "If IDLE starves, the watchdog fires; inspect uxTaskGetStackHighWaterMark to catch stack leaks." }
    ],
    metrics: function (data) {
      var starved = ((data && data.mode) || "healthy") === "starved";
      if (starved) {
        return [
          { label: "P6 Control", value: "100% CPU lock", tone: "red" },
          { label: "IDLE Task", value: "0% (Starved)", tone: "red" },
          { label: "Outcome", value: "WDT Reset!", tone: "red" },
          { label: "Fix", value: "Block on timer", tone: "amber" }
        ];
      }
      return [
        { label: "PID Period", value: "10.0 ms exact", tone: "green" },
        { label: "API", value: "vTaskDelayUntil", tone: "blue" },
        { label: "Jitter", value: "Minimal", tone: "green" },
        { label: "IDLE Health", value: "Running OK", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_freertos_scheduling", "ER Triage Priority Scheduler", "Fixed-priority preemption and blocking discipline in FreeRTOS"),
    renderSvg: renderRtosSched
  };

  /* ======================================================================
   * 2. MUTEX vs QUEUE: Bathroom Key vs Bounded Data Mailbox
   * ====================================================================== */
  function renderMutexQueue(data) {
    var mode = (data && data.mode) || "queue";
    var isMutex = mode === "mutex";
    var tc = toneColors(isMutex ? "amber" : "blue");

    var out = svgOpen("Mutex shared-resource lock vs FreeRTOS queue message passing", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">' + (isMutex ? "Mutex: Bathroom Key Guarding One Shared Peripheral" : "Queue: Bounded Mailbox Copying Samples Safely") + '</text>';
    out += pill(488, 13, 208, 24, isMutex ? "Task-Only | Priority Inherit" : "ISR-Safe | Copy by Value", tc.stroke, tc.fill, tc.text, 10.6);

    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';

    if (isMutex) {
      out += '<rect x="46" y="88" width="150" height="52" rx="8" fill="#0d1017" stroke="#4ade80" stroke-width="1.5"/>';
      out += '<text x="121" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">IMU Task (Holds Key)</text>';
      out += '<text x="121" y="128" text-anchor="middle" font-size="10.5" fill="#e4e4e7">reading 0x68</text>';

      out += '<rect x="46" y="166" width="150" height="52" rx="8" fill="#0d1017" stroke="#fbbf24" stroke-width="1.5"/>';
      out += '<text x="121" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">OLED Task (Waiting)</text>';
      out += '<text x="121" y="206" text-anchor="middle" font-size="10.5" fill="#a1a1aa">blocked (20 ms max)</text>';

      out += '<line x1="196" y1="114" x2="294" y2="148" stroke="#4ade80" stroke-width="2.2"/>';
      out += '<line x1="196" y1="192" x2="294" y2="160" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3"/>';

      out += '<rect x="294" y="116" width="142" height="76" rx="10" fill="#0d1017" stroke="#fbbf24" stroke-width="2"/>';
      out += '<text x="365" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#fbbf24">i2c_mtx</text>';
      out += '<text x="365" y="162" text-anchor="middle" font-size="10.5" fill="#e4e4e7">1 Owner at a time</text>';
      out += '<text x="365" y="179" text-anchor="middle" font-size="10.5" fill="#4ade80">Priority Inheritance</text>';

      out += '<line x1="436" y1="154" x2="492" y2="154" stroke="#4ade80" stroke-width="2.4"/>';
      out += '<rect x="492" y="122" width="176" height="64" rx="8" fill="#0d1017" stroke="#60a5fa" stroke-width="1.5"/>';
      out += '<text x="580" y="149" text-anchor="middle" font-size="11.5" font-weight="700" fill="#60a5fa">Shared I2C0 Bus</text>';
      out += '<text x="580" y="168" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Zero interleaved bytes</text>';
      out += '<text x="46" y="236" font-size="10.5" fill="#f87171" font-weight="600">Rule: NEVER take a mutex inside an ISR! Always pass a finite timeout.</text>';
    } else {
      out += '<rect x="46" y="114" width="144" height="72" rx="8" fill="#0d1017" stroke="#4ade80" stroke-width="1.5"/>';
      out += '<text x="118" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#4ade80">Producer / ISR</text>';
      out += '<text x="118" y="161" text-anchor="middle" font-size="10.5" fill="#e4e4e7">xQueueSendFromISR</text>';
      out += '<text x="118" y="176" text-anchor="middle" font-size="10.5" fill="#a1a1aa">(copies 8 B struct)</text>';

      out += '<line x1="190" y1="150" x2="238" y2="150" stroke="#60a5fa" stroke-width="2.4"/>';
      out += '<polygon points="238,145 246,150 238,155" fill="#60a5fa"/>';

      out += '<rect x="248" y="110" width="224" height="80" rx="10" fill="#0d1017" stroke="#60a5fa" stroke-width="1.8"/>';
      out += '<text x="360" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">BOUNDED FIFO QUEUE (4 SLOTS)</text>';
      var slots = ["#1", "#2", "#3", "empty"];
      for (var s = 0; s < 4; s++) {
        var sx = 264 + s * 49;
        var filled = s < 3;
        out += '<rect x="' + sx + '" y="140" width="44" height="36" rx="5" fill="' + (filled ? "rgba(96,165,250,0.22)" : "#13161d") + '" stroke="' + (filled ? "#60a5fa" : "#334155") + '" stroke-width="1.2"/>';
        out += '<text x="' + (sx + 22) + '" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + (filled ? "#e4e4e7" : "#64748b") + '">' + slots[s] + '</text>';
      }

      out += '<line x1="472" y1="150" x2="520" y2="150" stroke="#60a5fa" stroke-width="2.4"/>';
      out += '<polygon points="520,145 528,150 520,155" fill="#60a5fa"/>';

      out += '<rect x="530" y="114" width="142" height="72" rx="8" fill="#0d1017" stroke="#a78bfa" stroke-width="1.5"/>';
      out += '<text x="601" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#a78bfa">Control Task</text>';
      out += '<text x="601" y="161" text-anchor="middle" font-size="10.5" fill="#e4e4e7">xQueueReceive</text>';
      out += '<text x="601" y="176" text-anchor="middle" font-size="10.5" fill="#a1a1aa">(no shared globals!)</text>';
      out += '<text x="46" y="236" font-size="10.5" fill="#4ade80" font-weight="600">Tip: Prefer length-1 xQueueOverwrite for latest motor setpoints so stale commands never queue up.</text>';
    }

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_mutex_vs_queue = {
    surfaceId: "rob_dd_mutex_vs_queue",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Bathroom Key (Mutex) vs Bounded Mail Slot (Queue)",
    ahaLine: "Lock shared hardware buses with a mutex (tasks only, finite timeout), and move data between tasks or ISRs by copy through a bounded queue.",
    initialData: { mode: "queue" },
    controls: [
      {
        id: "rob_mq_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Primitive",
        options: [
          { value: "queue", label: "Queue (Pass Data)" },
          { value: "mutex", label: "Mutex (Lock Bus)" }
        ]
      }
    ],
    steps: [
      { title: "1. Queue decouples producers", text: "Copies structs safely out of ISRs into fixed RAM slots so consumers wake cleanly with zero races." },
      { title: "2. Mutex serializes shared buses", text: "Prevents interleaved I2C/SPI bytes and adds priority inheritance to block priority inversion." },
      { title: "3. Respect strict limits", text: "Never take mutexes in ISRs, check return values for timeouts/drops, and avoid unbounded waits." }
    ],
    metrics: function (data) {
      var isMutex = ((data && data.mode) || "queue") === "mutex";
      if (isMutex) {
        return [
          { label: "Best For", value: "Shared I2C/SPI", tone: "amber" },
          { label: "ISR Safe?", value: "No (tasks only)", tone: "red" },
          { label: "Priority Inherit", value: "Yes (built-in)", tone: "green" },
          { label: "Timeout", value: "Always finite", tone: "blue" }
        ];
      }
      return [
        { label: "Best For", value: "Data handoff", tone: "blue" },
        { label: "ISR Safe?", value: "Yes (FromISR)", tone: "green" },
        { label: "Safety Model", value: "Copy by value", tone: "green" },
        { label: "Latest Setpoint", value: "xQueueOverwrite", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_mutex_vs_queue", "Mutex Key vs Queue Mailbox", "Pick the right RTOS synchronization primitive every time"),
    renderSvg: renderMutexQueue
  };

  /* ======================================================================
   * 3. WATCHDOG TIMER: Task Health Aggregator vs Blind Timer Kick
   * ====================================================================== */
  function renderWatchdog(data) {
    var mode = (data && data.mode) || "healthy";
    var deadlock = mode === "deadlock";
    var badKick = mode === "blind_kick";
    var tc = toneColors(badKick ? "red" : (deadlock ? "amber" : "green"));

    var out = svgOpen("Watchdog timer task health aggregator vs blind timer interrupt kick", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Watchdog Timer: Reset &amp; Cut Motors When Real Tasks Stop Checking In</text>';
    out += pill(484, 13, 212, 24, badKick ? "Blind Kick Hides Deadlock!" : (deadlock ? "No Feed -> Safe Reset!" : "All 3 Bits OK -> Fed"), tc.stroke, tc.fill, tc.text, 10.6);

    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';

    /* 3 Task health badges */
    var tasks = [
      { name: "ControlTask", ok: true },
      { name: "IMU Task", ok: mode === "healthy" },
      { name: "CommsTask", ok: true }
    ];
    for (var i = 0; i < tasks.length; i++) {
      var ty = 78 + i * 50;
      var col = tasks[i].ok ? "#4ade80" : "#f87171";
      out += '<rect x="44" y="' + ty + '" width="166" height="36" rx="7" fill="#0d1017" stroke="' + col + '" stroke-width="1.5"/>';
      out += '<text x="127" y="' + (ty + 22) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + col + '">' + escText(tasks[i].name) + (tasks[i].ok ? " [OK]" : " [STUCK]") + '</text>';
      out += '<line x1="210" y1="' + (ty + 18) + '" x2="264" y2="146" stroke="' + col + '" stroke-width="1.8"/>';
    }

    /* Aggregator box */
    out += '<rect x="266" y="106" width="166" height="80" rx="10" fill="#0d1017" stroke="' + tc.text + '" stroke-width="1.8"/>';
    out += '<text x="349" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="' + tc.text + '">' + (badKick ? "100 ms Timer ISR" : "AND Health Gate") + '</text>';
    out += '<text x="349" y="151" text-anchor="middle" font-size="10.5" fill="#e4e4e7">' + (badKick ? "blindly kicks WDT!" : (deadlock ? "mask != ALL (block)" : "mask == ALL (kick!)")) + '</text>';
    out += '<text x="349" y="170" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Timeout: 500 ms</text>';

    out += '<line x1="432" y1="146" x2="486" y2="146" stroke="' + tc.text + '" stroke-width="2.2"/>';

    /* Hardware WDT + Motor EN */
    out += '<rect x="488" y="88" width="184" height="116" rx="10" fill="#0d1017" stroke="' + tc.text + '" stroke-width="1.8"/>';
    out += '<text x="580" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e4e4e7">Hardware WDT</text>';
    out += '<text x="580" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="' + tc.text + '" font-family="' + MONO + '">' + (deadlock ? "COUNT -&gt; 0 ms" : (badKick ? "RESET TO 500 ms" : "FED -> 500 ms")) + '</text>';
    out += '<rect x="506" y="154" width="148" height="34" rx="6" fill="' + (deadlock ? "rgba(74,222,128,0.16)" : (badKick ? "rgba(248,113,113,0.18)" : "rgba(96,165,250,0.16)")) + '" stroke="' + (deadlock ? "#4ade80" : (badKick ? "#f87171" : "#60a5fa")) + '" stroke-width="1.2"/>';
    out += '<text x="580" y="175" text-anchor="middle" font-size="10.6" font-weight="700" fill="' + (deadlock ? "#4ade80" : (badKick ? "#f87171" : "#60a5fa")) + '">' + (deadlock ? "Motor EN = LOW (Safe)" : (badKick ? "Runaway Robot!" : "Actuators Enabled")) + '</text>';

    out += '<text x="44" y="234" font-size="10.5" fill="#a1a1aa">Pull-downs on motor driver EN pins force wheels safe during the ~200 ms MCU reboot window.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_watchdog_timer = {
    surfaceId: "rob_dd_watchdog_timer",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A Dead-Man's Pedal That Only Stays Pressed When Every Crew Member Checks In",
    ahaLine: "Never kick a watchdog blindly from a timer ISR; aggregate alive bits from every critical task and let hardware pull-downs disable motors immediately on reset.",
    initialData: { mode: "healthy" },
    controls: [
      {
        id: "rob_wdt_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Fault Scenario",
        options: [
          { value: "healthy", label: "All Tasks Alive" },
          { value: "deadlock", label: "IMU Stuck (Safe Reset)" },
          { value: "blind_kick", label: "Blind ISR Kick (Bug)" }
        ]
      }
    ],
    steps: [
      { title: "1. Independent countdown", text: "Hardware WDT ticks down even if your main loop deadlocks on a bus or mutex." },
      { title: "2. Require all task bits", text: "Feed the WDT only after Control, IMU, and Comms all post progress for the cycle." },
      { title: "3. Hardware safe cutoff", text: "External pull-downs on EN pins kill motor torque instantly while the MCU reboots." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "healthy";
      if (mode === "deadlock") {
        return [
          { label: "IMU Bit", value: "0 (Missing)", tone: "red" },
          { label: "WDT Action", value: "Reset @ 500ms", tone: "amber" },
          { label: "Motor EN", value: "Pulled LOW", tone: "green" },
          { label: "Boot Log", value: "ESP_RST_WDT", tone: "blue" }
        ];
      }
      if (mode === "blind_kick") {
        return [
          { label: "IMU Bit", value: "Ignored!", tone: "red" },
          { label: "WDT Action", value: "Never resets", tone: "red" },
          { label: "Hazard", value: "Stuck motion", tone: "red" },
          { label: "Fix", value: "Task health gate", tone: "amber" }
        ];
      }
      return [
        { label: "Health Mask", value: "3 / 3 OK", tone: "green" },
        { label: "Timeout", value: "500 ms", tone: "blue" },
        { label: "Feed Rate", value: "100 Hz", tone: "green" },
        { label: "Motor EN", value: "Safe Armed", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_watchdog_timer", "Dead-Man Watchdog Gate", "Task-aggregated watchdog feeding and hardware actuator cutoff"),
    renderSvg: renderWatchdog
  };

  /* ======================================================================
   * 4. CAN BUS ARBITRATION: Dominant 0 Wins Over Recessive 1
   * ====================================================================== */
  function renderCanArb(data) {
    var mode = (data && data.mode) || "arb_win";
    var termErr = mode === "bad_term";
    var tc = toneColors(termErr ? "red" : "green");

    var out = svgOpen("CAN differential twisted pair CAN_H CAN_L with dominant recessive bit arbitration waveforms and terminator check");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">CAN Arbitration: Dominant 0 Beats Recessive 1 (Lowest ID Always Wins)</text>';
    out += pill(488, 13, 208, 24, termErr ? "120 ohm: Missing End Term!" : "60 ohm OK | 0x050 Wins", tc.stroke, tc.fill, tc.text, 10.6);

    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';

    if (termErr) {
      out += '<text x="44" y="76" font-size="10.8" font-weight="700" fill="#f87171">TWISTED-PAIR REFLECTION FAULT (POWER-OFF OHMMETER TEST)</text>';
      /* Real zigzag 120 ohm terminator on left */
      out += '<polyline fill="none" stroke="#4ade80" stroke-width="2.2" points="78,108 78,118 68,123 88,129 68,135 88,141 68,147 78,152 78,162"/>';
      out += '<text x="56" y="138" text-anchor="end" font-size="10.5" font-weight="700" fill="#4ade80">120</text>';
      /* Twisted pair CAN_H / CAN_L sine waves */
      out += '<path d="M 78 108 Q 124 108 170 135 T 262 135 T 354 135 T 446 135 T 538 135 L 614 108" fill="none" stroke="#f87171" stroke-width="2.4"/>';
      out += '<path d="M 78 162 Q 124 162 170 135 T 262 135 T 354 135 T 446 135 T 538 135 L 614 162" fill="none" stroke="#fbbf24" stroke-width="2.4"/>';
      /* Left node tap + ohmmeter probe symbol */
      out += '<circle cx="170" cy="135" r="3.5" fill="#e4e4e7"/>';
      out += '<circle cx="290" cy="100" r="13" fill="#0d1017" stroke="#60a5fa" stroke-width="1.6"/>';
      out += '<text x="290" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">ohm</text>';
      out += '<line x1="278" y1="106" x2="262" y2="122" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="2 2"/>';
      out += '<line x1="302" y1="106" x2="318" y2="122" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="2 2"/>';
      /* Open termination sparks on right */
      out += '<circle cx="626" cy="108" r="4" fill="#09090d" stroke="#f87171" stroke-width="2"/>';
      out += '<circle cx="626" cy="162" r="4" fill="#09090d" stroke="#f87171" stroke-width="2"/>';
      out += '<path d="M 636 116 L 650 128 L 638 134 L 652 150" fill="none" stroke="#f87171" stroke-width="2"/>';
      out += '<line x1="628" y1="100" x2="640" y2="92" stroke="#fbbf24" stroke-width="1.5"/>';
      out += '<line x1="628" y1="170" x2="640" y2="178" stroke="#fbbf24" stroke-width="1.5"/>';
      out += '<text x="660" y="138" font-size="10.5" font-weight="700" fill="#f87171">OPEN!</text>';
      /* Reflection bounce echo wave below */
      out += '<line x1="88" y1="204" x2="626" y2="204" stroke="#334155" stroke-width="1" stroke-dasharray="3 3"/>';
      out += '<polyline fill="none" stroke="#f87171" stroke-width="2.2" points="614,204 590,180 568,220 546,184 522,216 496,192 468,210 436,200 398,204 120,204"/>';
      out += '<polygon points="128,199 116,204 128,209" fill="#f87171"/>';
      out += '<text x="360" y="236" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Echoes corrupt edges above 250 kbps. Healthy bus: 120 || 120 = 60 ohm.</text>';
    } else {
      /* Top twisted-pair CAN_H / CAN_L header strip */
      out += '<text x="44" y="72" font-size="10.5" font-weight="700" fill="#94a3b8">CAN_H / CAN_L DIFFERENTIAL TWISTED PAIR (BIT 5 ARBITRATION)</text>';
      out += '<path d="M 164 90 Q 214 78 264 90 T 364 90 T 464 90 T 564 90 T 664 90" fill="none" stroke="#4ade80" stroke-width="2"/>';
      out += '<path d="M 164 90 Q 214 102 264 90 T 364 90 T 464 90 T 564 90 T 664 90" fill="none" stroke="#60a5fa" stroke-width="2"/>';
      out += '<circle cx="164" cy="90" r="3.5" fill="#4ade80"/>';
      out += '<circle cx="664" cy="90" r="3.5" fill="#60a5fa"/>';

      /* Node A 0x050 waveform (bits: 00001010000) */
      out += '<text x="44" y="130" font-size="10.6" font-weight="700" fill="#4ade80">0x050 E-Stop</text>';
      out += '<polyline fill="none" stroke="#4ade80" stroke-width="2.4" points="164,132 344,132 344,114 388,114 388,132 432,132 432,114 476,114 476,132 648,132"/>';

      /* Node B 0x060 waveform (bits: 00001100000 -> backs off at bit 5) */
      out += '<text x="44" y="170" font-size="10.6" font-weight="700" fill="#fbbf24">0x060 Temp</text>';
      out += '<polyline fill="none" stroke="#fbbf24" stroke-width="2.4" points="164,172 344,172 344,154 432,154"/>';
      out += '<line x1="432" y1="154" x2="648" y2="154" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>';
      out += '<text x="536" y="168" text-anchor="middle" font-size="10.5" fill="#94a3b8">Passive RX (backs off)</text>';

      /* Wired-AND differential bus waveform */
      out += '<text x="44" y="210" font-size="10.6" font-weight="700" fill="#60a5fa">Bus Vdiff</text>';
      out += '<polyline fill="none" stroke="#60a5fa" stroke-width="2.8" points="164,212 344,212 344,194 388,194 388,212 432,212 432,194 476,194 476,212 648,212"/>';

      /* Vertical arbitration crossover line at bit 5 */
      out += '<line x1="410" y1="106" x2="410" y2="220" stroke="#f87171" stroke-width="1.6" stroke-dasharray="3 2"/>';
      out += '<circle cx="410" cy="132" r="4" fill="#4ade80"/>';
      out += '<circle cx="410" cy="154" r="4" fill="#f87171"/>';
      out += '<circle cx="410" cy="212" r="4.5" fill="#60a5fa"/>';
      out += '<text x="410" y="229" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">Bit 5</text>';
      out += '<text x="44" y="242" font-size="10.5" fill="#4ade80" font-weight="600">Dominant 0 (2V diff) overrides recessive 1 (0V) with ZERO lost bits.</text>';
    }

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_can_arbitration = {
    surfaceId: "rob_dd_can_arbitration",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Two People Starting Together Where the Lower Badge Number Keeps Talking",
    ahaLine: "CAN wired-AND logic lets dominant 0 beat recessive 1 bit-by-bit, guaranteeing the lowest ID (safety) finishes uninterrupted; check 60 ohm termination first.",
    initialData: { mode: "arb_win" },
    controls: [
      {
        id: "rob_can_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Bus Check",
        options: [
          { value: "arb_win", label: "ID Arbitration (0x050 vs 0x060)" },
          { value: "bad_term", label: "Missing 120 ohm Terminator" }
        ]
      }
    ],
    steps: [
      { title: "1. Lowest ID = highest priority", text: "Assign small hex IDs (0x010-0x050) to E-stop and torque limits, larger IDs to telemetry." },
      { title: "2. Non-destructive backoff", text: "The losing node detects mismatch immediately and switches to RX while the winner keeps talking." },
      { title: "3. Measure 60 ohm powered off", text: "Two 120 ohm end resistors measure 60 ohm across CAN_H and CAN_L; 120 ohm means one is missing." }
    ],
    metrics: function (data) {
      var termErr = ((data && data.mode) || "arb_win") === "bad_term";
      if (termErr) {
        return [
          { label: "CAN_H - CAN_L", value: "120 ohm (fault)", tone: "red" },
          { label: "Effect", value: "Bit reflections", tone: "red" },
          { label: "Target Ohms", value: "60 ohm", tone: "green" },
          { label: "Fix", value: "Terminate both ends", tone: "amber" }
        ];
      }
      return [
        { label: "Winner ID", value: "0x050 (dominant 0)", tone: "green" },
        { label: "Collision Loss", value: "0 wasted bits", tone: "green" },
        { label: "Termination", value: "60 ohm (120 || 120)", tone: "blue" },
        { label: "Signaling", value: "Differential 2 V", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_can_arbitration", "CAN Wired-AND Priority Arbiter", "Dominant-zero ID arbitration and 60 ohm termination check"),
    renderSvg: renderCanArb
  };

  /* ======================================================================
   * 5. GROUND RETURN PATH: Daisy-Chain Bounce vs Star / Solid Plane
   * ====================================================================== */
  function renderGroundReturn(data) {
    var mode = (data && data.mode) || "star";
    var bad = mode === "daisy";
    var tc = toneColors(bad ? "red" : "green");

    var out = svgOpen("PCB ground plane cross-section showing noisy motor high-current return loop vs clean star-grounded MCU analog return");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Ground Return Path: Separate Heavy Motor Loops From Sensor Ground</text>';
    out += pill(488, 13, 208, 24, bad ? "MCU GND Bounce: +480 mV!" : "Clean MCU Ref: ~8 mV", tc.stroke, tc.fill, tc.text, 10.6);

    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="44" y="72" font-size="10.6" font-weight="700" fill="#94a3b8">PCB CROSS-SECTION: COPPER GROUND PLANE + RETURN CURRENTS</text>';

    /* Solid copper ground plane bar with hatch lines */
    out += '<line x1="60" y1="184" x2="660" y2="184" stroke="#64748b" stroke-width="3"/>';
    out += '<line x1="60" y1="196" x2="660" y2="196" stroke="#475569" stroke-width="1.5"/>';
    for (var hx = 74; hx < 650; hx += 28) {
      out += '<line x1="' + hx + '" y1="184" x2="' + (hx - 10) + '" y2="196" stroke="#334155" stroke-width="1.2"/>';
    }
    /* Battery (-) star reference node & chassis earth symbol */
    out += '<circle cx="110" cy="184" r="6" fill="#60a5fa"/>';
    out += '<line x1="110" y1="196" x2="110" y2="210" stroke="#60a5fa" stroke-width="2"/>';
    out += '<line x1="94" y1="210" x2="126" y2="210" stroke="#60a5fa" stroke-width="2.2"/>';
    out += '<line x1="100" y1="216" x2="120" y2="216" stroke="#60a5fa" stroke-width="1.8"/>';
    out += '<line x1="105" y1="222" x2="115" y2="222" stroke="#60a5fa" stroke-width="1.4"/>';
    out += '<text x="110" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#60a5fa">Star 0.00V</text>';

    /* Components sitting above PCB plane */
    /* MCU + ADC */
    out += '<path d="M 278 134 L 278 96 L 392 96 L 392 134 Z" fill="#0d1017" stroke="' + tc.text + '" stroke-width="1.6"/>';
    out += '<text x="335" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="' + tc.text + '">MCU &amp; ADC</text>';
    out += '<text x="335" y="128" text-anchor="middle" font-size="10.5" fill="#e4e4e7">' + (bad ? "Ref +480 mV!" : "Ref ~8 mV") + '</text>';
    /* Motor driver */
    out += '<path d="M 526 134 L 526 96 L 640 96 L 640 134 Z" fill="#0d1017" stroke="#fbbf24" stroke-width="1.6"/>';
    out += '<text x="583" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">Motor 6 A</text>';
    out += '<text x="583" y="128" text-anchor="middle" font-size="10.5" fill="#e4e4e7">PWM dI/dt</text>';

    if (bad) {
      /* Shared parasitic impedance zigzag on copper plane */
      out += '<polyline fill="none" stroke="#f87171" stroke-width="2.6" points="168,184 176,174 186,194 196,174 206,194 216,174 226,184"/>';
      out += '<text x="197" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f87171">0.08 ohm</text>';
      /* Noisy high-current loop passing right under MCU */
      out += '<path d="M 583 134 L 583 176 Q 460 156 335 176 Q 220 158 110 184" fill="none" stroke="#f87171" stroke-width="3"/>';
      out += '<polygon points="452,163 442,168 452,173" fill="#f87171"/>';
      out += '<polygon points="246,166 236,171 246,176" fill="#f87171"/>';
      /* Bounce waveform spike next to MCU */
      out += '<polyline fill="none" stroke="#f87171" stroke-width="2" points="335,134 335,184"/>';
      out += '<polyline fill="none" stroke="#fbbf24" stroke-width="1.8" points="408,128 420,128 426,96 432,134 440,108 448,128 486,128"/>';
      out += '<text x="448" y="90" text-anchor="middle" font-size="10.5" fill="#fbbf24">Bounce</text>';
      out += '<text x="404" y="238" text-anchor="middle" font-size="10.5" font-weight="600" fill="#f87171">6A motor return crosses MCU ground -&gt; noisy ADC &amp; USB drops!</text>';
    } else {
      /* Clean low-current analog return curve straight from MCU to Star 0.00V */
      out += '<path d="M 335 134 L 335 152 Q 222 146 116 178" fill="none" stroke="#4ade80" stroke-width="2.4"/>';
      out += '<polygon points="222,147 212,152 222,157" fill="#4ade80"/>';
      out += '<text x="230" y="138" text-anchor="middle" font-size="10.5" fill="#4ade80">0.1A clean return</text>';
      /* Isolated thick motor return curve straight back to Star 0.00V below plane */
      out += '<path d="M 583 134 L 583 206 Q 350 232 118 190" fill="none" stroke="#fbbf24" stroke-width="3.6"/>';
      out += '<polygon points="354,211 344,216 354,221" fill="#fbbf24"/>';
      out += '<text x="354" y="209" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">6.0A isolated 14 AWG</text>';
      out += '<text x="424" y="238" text-anchor="middle" font-size="10.5" font-weight="600" fill="#4ade80">Star ground isolates heavy PWM loops from sensitive MCU analog ref.</text>';
    }

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_ground_return_path = {
    surfaceId: "rob_dd_ground_return_path",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Separate Storm Drain From Clean Drinking Water Return",
    ahaLine: "Ground is a real conductor with resistance and inductance; keep high-current motor returns off sensor/MCU ground paths or bounce ruins ADCs and USB.",
    initialData: { mode: "star" },
    controls: [
      {
        id: "rob_gnd_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Return Wiring",
        options: [
          { value: "star", label: "Star Ground (Clean)" },
          { value: "daisy", label: "Daisy-Chain (Bounce!)" }
        ]
      }
    ],
    steps: [
      { title: "1. Heavy current lifts GND", text: "6 A flowing through 0.08 ohm raises local ground by +480 mV above the true battery terminal." },
      { title: "2. Star-wire off-board harnesses", text: "Run thick motor driver ground straight back to battery negative, never through the MCU board." },
      { title: "3. Keep PCB ground planes solid", text: "Fast SPI/PWM return currents hug directly beneath their trace; avoid careless ground splits." }
    ],
    metrics: function (data) {
      var bad = ((data && data.mode) || "star") === "daisy";
      if (bad) {
        return [
          { label: "MCU GND Shift", value: "+480 mV", tone: "red" },
          { label: "ADC Readings", value: "Corrupted", tone: "red" },
          { label: "USB / UART", value: "Drops on spin", tone: "red" },
          { label: "Fix", value: "Star return", tone: "amber" }
        ];
      }
      return [
        { label: "MCU GND Shift", value: "~8 mV", tone: "green" },
        { label: "Motor Loop", value: "Isolated 14 AWG", tone: "blue" },
        { label: "PCB Plane", value: "Solid Layer 2", tone: "green" },
        { label: "EMI Risk", value: "Minimized", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_ground_return_path", "Star Return vs Ground Bounce", "Why motor return currents never share MCU/sensor ground"),
    renderSvg: renderGroundReturn
  };

  /* ======================================================================
   * 6. H-BRIDGE: Forward, Reverse, Brake & Shoot-Through Hazard
   * ====================================================================== */
  var HB_MODES = {
    forward: { label: "Forward (Q1 + Q4 ON)", pill: "Forward: +12 V", tone: "green", q: [1, 0, 0, 1], desc: "Current flows LEFT -> RIGHT through motor windings." },
    reverse: { label: "Reverse (Q2 + Q3 ON)", pill: "Reverse: -12 V", tone: "blue", q: [0, 1, 1, 0], desc: "Current flows RIGHT -> LEFT through motor windings." },
    brake: { label: "Brake (Q3 + Q4 ON)", pill: "Active Brake (Short)", tone: "amber", q: [0, 0, 1, 1], desc: "Low-side switches short spinning back-EMF to stop quickly." },
    shoot: { label: "Shoot-Through! (Q1 + Q3 ON)", pill: "SHORT! VMOT -> GND", tone: "red", q: [1, 0, 1, 0], desc: "ILLEGAL overlap! Dead-time prevents this catastrophic leg short." }
  };

  function renderHBridge(data) {
    var mode = (data && data.mode) || "forward";
    var m = HB_MODES[mode] || HB_MODES.forward;
    var tc = toneColors(m.tone);

    var out = svgOpen("H-bridge 4-switch motor driver states including forward, reverse, brake, and shoot-through", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">H-Bridge: ' + escText(m.label) + '</text>';
    out += pill(496, 13, 200, 24, m.pill, tc.stroke, tc.fill, tc.text, 10.8);

    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    /* Rails */
    out += '<line x1="160" y1="78" x2="560" y2="78" stroke="#60a5fa" stroke-width="2.5"/>';
    out += '<text x="360" y="72" text-anchor="middle" font-size="10.8" font-weight="700" fill="#60a5fa">+VMOT (12 V + Bulk Cap)</text>';
    out += '<line x1="160" y1="216" x2="560" y2="216" stroke="#94a3b8" stroke-width="2.5"/>';
    out += '<text x="360" y="232" text-anchor="middle" font-size="10.8" font-weight="700" fill="#94a3b8">GND Return</text>';

    /* Legs */
    out += '<line x1="220" y1="78" x2="220" y2="216" stroke="' + (mode === "shoot" ? "#f87171" : "#475569") + '" stroke-width="' + (mode === "shoot" ? "4.5" : "2.2") + '"/>';
    out += '<line x1="500" y1="78" x2="500" y2="216" stroke="#475569" stroke-width="2.2"/>';
    /* Bridge bar + motor */
    out += '<line x1="220" y1="147" x2="500" y2="147" stroke="' + tc.text + '" stroke-width="2.5"/>';
    out += '<circle cx="360" cy="147" r="30" fill="#0d1017" stroke="' + tc.text + '" stroke-width="2"/>';
    out += '<text x="360" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#e4e4e7">M</text>';
    out += '<text x="360" y="161" text-anchor="middle" font-size="10.5" fill="' + tc.text + '">' + (mode === "forward" ? "--&gt;" : (mode === "reverse" ? "&lt;--" : (mode === "brake" ? "BRAKE" : "OPEN"))) + '</text>';

    var swPos = [
      { name: "Q1 (HS)", x: 184, y: 92, on: m.q[0] },
      { name: "Q2 (HS)", x: 464, y: 92, on: m.q[1] },
      { name: "Q3 (LS)", x: 184, y: 168, on: m.q[2] },
      { name: "Q4 (LS)", x: 464, y: 168, on: m.q[3] }
    ];
    for (var i = 0; i < swPos.length; i++) {
      var s = swPos[i];
      var sc = s.on ? (mode === "shoot" ? "#f87171" : "#4ade80") : "#475569";
      out += '<rect x="' + s.x + '" y="' + s.y + '" width="72" height="34" rx="6" fill="' + (s.on ? (mode === "shoot" ? "rgba(248,113,113,0.28)" : "rgba(74,222,128,0.22)") : "#0d1017") + '" stroke="' + sc + '" stroke-width="1.6"/>';
      out += '<text x="' + (s.x + 36) + '" y="' + (s.y + 15) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + sc + '">' + s.name + '</text>';
      out += '<text x="' + (s.x + 36) + '" y="' + (s.y + 28) + '" text-anchor="middle" font-size="10.5" fill="' + (s.on ? "#e4e4e7" : "#64748b") + '">' + (s.on ? "ON" : "OFF") + '</text>';
    }

    out += '<text x="360" y="244" text-anchor="middle" font-size="10.5" fill="' + tc.text + '" font-weight="600">' + escText(m.desc) + '</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_h_bridge = {
    surfaceId: "rob_dd_h_bridge",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Four-Gate Lock Routing Current Forward, Backward, or Short-Braking",
    ahaLine: "Opposite diagonals spin the motor both ways, both low-sides brake it, and dead-time keeps the same vertical leg from ever shorting VMOT to GND.",
    initialData: { mode: "forward" },
    controls: [
      {
        id: "rob_hb_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Bridge State",
        options: [
          { value: "forward", label: "Forward" },
          { value: "reverse", label: "Reverse" },
          { value: "brake", label: "Brake" },
          { value: "shoot", label: "Shoot-Through" }
        ]
      }
    ],
    steps: [
      { title: "1. Diagonal pairs steer direction", text: "Q1+Q4 drive current left-to-right (+VMOT); Q2+Q3 flip polarity for reverse (-VMOT)." },
      { title: "2. Brake vs Coast", text: "All open = Coast; Q3+Q4 closed = electromagnetic Brake absorbing spinning back-EMF." },
      { title: "3. Dead-time saves the driver", text: "Never overlap high-side and low-side switches on the same leg; size drivers above stall current." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "forward";
      if (mode === "shoot") {
        return [
          { label: "Active Pair", value: "Q1 + Q3 (BAD)", tone: "red" },
          { label: "Current Path", value: "VMOT -> GND", tone: "red" },
          { label: "Protection", value: "100ns-1us dead", tone: "amber" },
          { label: "Driver Risk", value: "Immediate fail", tone: "red" }
        ];
      }
      if (mode === "brake") {
        return [
          { label: "Active Pair", value: "Q3 + Q4", tone: "amber" },
          { label: "Motor Leads", value: "Shorted low", tone: "amber" },
          { label: "Stopping", value: "Fast dynamic", tone: "green" },
          { label: "Bulk Cap", value: "Absorbs regen", tone: "blue" }
        ];
      }
      if (mode === "reverse") {
        return [
          { label: "Active Pair", value: "Q2 + Q3", tone: "blue" },
          { label: "Polarity", value: "-VMOT", tone: "blue" },
          { label: "Body Diodes", value: "Clamp spikes", tone: "green" },
          { label: "Sizing Rule", value: ">= Stall current", tone: "amber" }
        ];
      }
      return [
        { label: "Active Pair", value: "Q1 + Q4", tone: "green" },
        { label: "Polarity", value: "+VMOT", tone: "green" },
        { label: "Dead-Time", value: "HW enforced", tone: "blue" },
        { label: "Bulk Cap", value: "100-470 uF", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_h_bridge", "4-Switch H-Bridge Router", "Diagonal direction pairs, braking, and shoot-through protection"),
    renderSvg: renderHBridge
  };

  /* ======================================================================
   * 7. QUADRATURE ENCODER: 90 deg Phase Shift A/B Gray Code (4x Resolution)
   * ====================================================================== */
  function renderEncoder(data) {
    var mode = (data && data.mode) || "fwd";
    var rev = mode === "rev";
    var tc = toneColors(rev ? "amber" : "green");

    var out = svgOpen("Quadrature encoder A and B phase-shifted square waves showing direction", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Quadrature Encoder: 90 deg Phase Offset Gives Direction + 4x Steps</text>';
    out += pill(488, 13, 208, 24, rev ? "Reverse: B Leads A (-1/edge)" : "Forward: A Leads B (+1/edge)", tc.stroke, tc.fill, tc.text, 10.6);

    out += '<rect x="24" y="52" width="672" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">TWO-CHANNEL 90 deg WAVEFORMS (4 EDGES PER CYCLE = 4x RESOLUTION)</text>';

    /* Ch A */
    out += '<text x="40" y="112" font-size="11" font-weight="700" fill="#60a5fa">Ch A</text>';
    var ptsA = "100,122 160,122 160,88 280,88 280,122 400,122 400,88 520,88 520,122 640,122";
    out += '<polyline fill="none" stroke="#60a5fa" stroke-width="3" points="' + ptsA + '"/>';

    /* Ch B (shifted +60 forward, -60 reverse) */
    out += '<text x="40" y="168" font-size="11" font-weight="700" fill="' + tc.text + '">Ch B</text>';
    var ptsB = rev
      ? "100,178 100,144 220,144 220,178 340,178 340,144 460,144 460,178 580,178 580,144 640,144"
      : "100,178 220,178 220,144 340,144 340,178 460,178 460,144 580,144 580,178 640,178";
    out += '<polyline fill="none" stroke="' + tc.text + '" stroke-width="3" points="' + ptsB + '"/>';

    /* State labels every 60px */
    var states = rev ? ["01", "11", "10", "00", "01", "11", "10", "00"] : ["00", "10", "11", "01", "00", "10", "11", "01"];
    for (var i = 0; i < 8; i++) {
      var sx = 100 + i * 60;
      out += '<line x1="' + sx + '" y1="84" x2="' + sx + '" y2="188" stroke="#334155" stroke-width="1" stroke-dasharray="3 3"/>';
      out += '<rect x="' + (sx + 10) + '" y="194" width="40" height="22" rx="4" fill="#0d1017" stroke="' + tc.stroke + '" stroke-width="1"/>';
      out += '<text x="' + (sx + 30) + '" y="209" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + tc.text + '" font-family="' + MONO + '">' + states[i] + '</text>';
    }
    out += '<text x="40" y="238" font-size="10.5" fill="#a1a1aa">11 PPR * 30:1 gear * 4x = 1,320 counts/rev (0.155 mm/count on 65 mm wheel). Prefer hardware PCNT!</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_quadrature_encoder = {
    surfaceId: "rob_dd_quadrature_encoder",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Two Staggered Light Gates Telling Which Way a Turnstile Spins",
    ahaLine: "Only one channel flips at every edge (Gray code), so comparing Ch A and Ch B tells both exact direction and 4x shaft resolution with zero ambiguity.",
    initialData: { mode: "fwd" },
    controls: [
      {
        id: "rob_enc_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Shaft Spin",
        options: [
          { value: "fwd", label: "Forward (A Leads B)" },
          { value: "rev", label: "Reverse (B Leads A)" }
        ]
      }
    ],
    steps: [
      { title: "1. 90 deg offset breaks symmetry", text: "One square wave gives speed only; adding Ch B a quarter cycle apart reveals CW vs CCW." },
      { title: "2. 4x Gray-code decoding", text: "Counting rising and falling edges on both A and B gives 4 counts per physical cycle." },
      { title: "3. Offload to hardware PCNT", text: "ESP32 PCNT / STM32 timer encoder modes count tens of kHz in silicon with glitch filters." }
    ],
    metrics: function (data) {
      var rev = ((data && data.mode) || "fwd") === "rev";
      return [
        { label: "Direction", value: rev ? "Reverse (-)" : "Forward (+)", tone: rev ? "amber" : "green" },
        { label: "Phase Offset", value: rev ? "B leads 90 deg" : "A leads 90 deg", tone: "blue" },
        { label: "4x CPR (ex)", value: "1,320 / rev", tone: "blue" },
        { label: "Decoder", value: "HW PCNT ideal", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_quadrature_encoder", "Staggered Light-Gate Encoder", "90 deg Gray code direction decoding and 4x edge counting"),
    renderSvg: renderEncoder
  };

  /* ======================================================================
   * 8. PID CONTROL: Step Response (Good vs Overshoot vs Anti-Windup)
   * ====================================================================== */
  function renderPid(data) {
    var mode = (data && data.mode) || "tuned";
    var under = mode === "ringing";
    var windup = mode === "windup";
    var tc = toneColors(windup ? "red" : (under ? "amber" : "green"));

    var out = svgOpen("PID wheel velocity step response curves for tuned, ringing, and windup", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">PID Control: Balance Push (P), Offset Removal (I), and Damping (D)</text>';
    out += pill(488, 13, 208, 24, windup ? "Windup Slingshot!" : (under ? "High Kp: Oscillating" : "Well-Damped + Anti-Windup"), tc.stroke, tc.fill, tc.text, 10.6);

    out += '<rect x="24" y="52" width="468" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">STEP RESPONSE: WHEEL SPEED (0.0 -&gt; 1.0 m/s @ t = 0.2 s)</text>';
    /* Axes */
    var x0 = 54, y0 = 216, gw = 414, gh = 122;
    out += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + gw) + '" y2="' + y0 + '" stroke="#475569" stroke-width="1.5"/>';
    out += '<line x1="' + x0 + '" y1="' + (y0 - gh) + '" x2="' + x0 + '" y2="' + y0 + '" stroke="#475569" stroke-width="1.5"/>';

    /* Setpoint line */
    var spY = y0 - 76;
    out += '<polyline fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 3" points="' + x0 + ',' + y0 + ' ' + (x0 + 48) + ',' + y0 + ' ' + (x0 + 48) + ',' + spY + ' ' + (x0 + gw) + ',' + spY + '"/>';
    out += '<text x="' + (x0 + gw - 4) + '" y="' + (spY - 6) + '" text-anchor="end" font-size="10.5" fill="#60a5fa">Setpoint 1.0 m/s</text>';

    /* Response polyline */
    var pts;
    if (under) {
      pts = "54,216 102,216 126,162 152,102 184,162 216,120 250,152 288,131 330,145 380,138 468,140";
    } else if (windup) {
      pts = "54,216 196,216 218,170 242,96 290,94 334,118 380,146 426,142 468,140";
      out += '<rect x="102" y="182" width="94" height="34" rx="4" fill="#f87171" fill-opacity="0.18" stroke="#f87171" stroke-width="1" stroke-dasharray="3 2"/>';
      out += '<text x="149" y="198" text-anchor="middle" font-size="10.5" fill="#f87171">Stalled!</text>';
      out += '<text x="149" y="211" text-anchor="middle" font-size="10.5" fill="#f87171">I winds up</text>';
    } else {
      pts = "54,216 102,216 128,176 160,144 196,138 232,140 468,140";
    }
    out += '<polyline fill="none" stroke="' + tc.text + '" stroke-width="3" points="' + pts + '"/>';
    out += '<text x="54" y="238" font-size="10.5" fill="#a1a1aa">Time (dt = 10 ms fixed loop)</text>';

    /* Right formula/safeguards card */
    out += '<rect x="506" y="52" width="190" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="520" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">PRODUCTION PID</text>';
    out += '<text x="520" y="98" font-size="10.8" font-weight="700" fill="#4ade80">P: spring push</text>';
    out += '<text x="520" y="118" font-size="10.8" font-weight="700" fill="#60a5fa">I: kills droop</text>';
    out += '<text x="520" y="138" font-size="10.8" font-weight="700" fill="#fbbf24">D: shock absorber</text>';
    out += '<line x1="520" y1="150" x2="682" y2="150" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="520" y="170" font-size="10.5" font-weight="700" fill="#e4e4e7">3 Mandatory Guards:</text>';
    out += '<text x="520" y="188" font-size="10.5" fill="#a1a1aa">1. Output clamp</text>';
    out += '<text x="520" y="205" font-size="10.5" fill="#a1a1aa">2. Anti-windup</text>';
    out += '<text x="520" y="222" font-size="10.5" fill="#a1a1aa">3. D on measurement</text>';
    out += '<text x="520" y="238" font-size="10.5" fill="#a1a1aa">   (zero step kick!)</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_pid_control = {
    surfaceId: "rob_dd_pid_control",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Cruise Control Plus Shock Absorber on a Hill",
    ahaLine: "P reacts to current error, I cancels lingering load droop, D damps rapid change, and anti-windup + output clamp + D-on-measurement make PID floor-safe.",
    initialData: { mode: "tuned" },
    controls: [
      {
        id: "rob_pid_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Tuning / Fault",
        options: [
          { value: "tuned", label: "Well-Tuned" },
          { value: "ringing", label: "Too Much Kp" },
          { value: "windup", label: "No Anti-Windup" }
        ]
      }
    ],
    steps: [
      { title: "1. Tune P, then D, then I", text: "Start Ki=Kd=0 to find crisp P, add small D to stop overshoot, then gentle I for steady load." },
      { title: "2. Guard against windup", text: "Pause integral growth when output is saturated so stalled wheels never slingshot once freed." },
      { title: "3. Derivative on measurement", text: "Compute -Kd * (y - y_prev) / dt so instant setpoint jumps never slam the gearbox." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "tuned";
      if (mode === "ringing") {
        return [
          { label: "Overshoot", value: "~50% peak", tone: "amber" },
          { label: "Cause", value: "Kp too high", tone: "amber" },
          { label: "Fix", value: "Lower Kp / add D", tone: "blue" },
          { label: "Steady Error", value: "Oscillating", tone: "red" }
        ];
      }
      if (mode === "windup") {
        return [
          { label: "Overshoot", value: "+60% launch!", tone: "red" },
          { label: "Cause", value: "Stalled I backlog", tone: "red" },
          { label: "Fix", value: "Clamp integrator", tone: "green" },
          { label: "Safety", value: "Un-safe on floor", tone: "red" }
        ];
      }
      return [
        { label: "Overshoot", value: "< 3%", tone: "green" },
        { label: "Steady Error", value: "0.0 m/s", tone: "green" },
        { label: "Loop Rate", value: "100 Hz (10 ms)", tone: "blue" },
        { label: "Anti-Windup", value: "Enabled", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_pid_control", "Cruise Control PID Loop", "Step response, overshoot damping, and anti-windup safety"),
    renderSvg: renderPid
  };

  /* ======================================================================
   * 9. DIFFERENTIAL-DRIVE KINEMATICS: (v, w) <-> (vL, vR)
   * ====================================================================== */
  var DD_CASES = {
    straight: { label: "Straight: v = 0.40, w = 0.0", vL: "0.40 m/s", vR: "0.40 m/s", arrow: "straight", tone: "green", desc: "Both wheels equal speed -> straight line along +x." },
    turn_left: { label: "Arc Left: v = 0.40, w = +1.0", vL: "0.25 m/s", vR: "0.55 m/s", arrow: "left", tone: "blue", desc: "Right wheel faster than left -> CCW left arc (+omega)." },
    spin: { label: "Spin in Place: v = 0.0, w = +2.0", vL: "-0.30 m/s", vR: "+0.30 m/s", arrow: "spin", tone: "amber", desc: "Equal and opposite wheel speeds pivot cleanly around center." }
  };

  function renderDiffDrive(data) {
    var mode = (data && data.mode) || "turn_left";
    var c = DD_CASES[mode] || DD_CASES.turn_left;
    var tc = toneColors(c.tone);

    var out = svgOpen("Top-down differential drive robot chassis with wheel velocity vectors vL vR, track width L, heading theta, and ICC turning arc");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Differential Drive: ' + escText(c.label) + '</text>';
    out += pill(492, 13, 204, 24, "L = 0.30 m | r = 0.05 m", tc.stroke, tc.fill, tc.text, 10.6);

    /* Left top-down robot canvas */
    out += '<rect x="24" y="52" width="356" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="40" y="72" font-size="10.6" font-weight="700" fill="#94a3b8">TOP-DOWN CHASSIS (REP-103: +X UP, +Y LEFT)</text>';

    /* Chassis body outline path with rounded nose */
    out += '<path d="M 168 196 L 168 122 Q 214 96 260 122 L 260 196 Z" fill="#0d1017" stroke="#60a5fa" stroke-width="1.8"/>';
    /* Front caster wheel */
    out += '<circle cx="214" cy="119" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>';
    /* Robot center point */
    out += '<circle cx="214" cy="160" r="4" fill="#fbbf24"/>';

    /* Left & right wheels with tire tread lines */
    out += '<rect x="150" y="138" width="16" height="44" rx="3" fill="#0e2a1b" stroke="#4ade80" stroke-width="1.4"/>';
    out += '<rect x="262" y="138" width="16" height="44" rx="3" fill="#0e2a1b" stroke="#4ade80" stroke-width="1.4"/>';
    for (var tr = 146; tr <= 174; tr += 9) {
      out += '<line x1="152" y1="' + tr + '" x2="164" y2="' + tr + '" stroke="#4ade80" stroke-width="1.2"/>';
      out += '<line x1="264" y1="' + tr + '" x2="276" y2="' + tr + '" stroke="#4ade80" stroke-width="1.2"/>';
    }

    /* Wheel velocity arrows vL and vR */
    if (c.arrow === "straight") {
      out += '<line x1="158" y1="138" x2="158" y2="96" stroke="#4ade80" stroke-width="2.6"/>';
      out += '<polygon points="153,102 158,91 163,102" fill="#4ade80"/>';
      out += '<line x1="270" y1="138" x2="270" y2="96" stroke="#4ade80" stroke-width="2.6"/>';
      out += '<polygon points="265,102 270,91 275,102" fill="#4ade80"/>';
      /* Heading vector */
      out += '<line x1="214" y1="160" x2="214" y2="86" stroke="#60a5fa" stroke-width="2.2"/>';
      out += '<polygon points="209,92 214,81 219,92" fill="#60a5fa"/>';
      out += '<text x="224" y="92" font-size="10.5" fill="#60a5fa">v</text>';
    } else if (c.arrow === "left") {
      out += '<line x1="158" y1="138" x2="158" y2="112" stroke="#60a5fa" stroke-width="2.6"/>';
      out += '<polygon points="153,118 158,107 163,118" fill="#60a5fa"/>';
      out += '<line x1="270" y1="138" x2="270" y2="86" stroke="#4ade80" stroke-width="2.6"/>';
      out += '<polygon points="265,92 270,81 275,92" fill="#4ade80"/>';
      /* ICC turning center & dashed spokes + arc */
      out += '<circle cx="84" cy="160" r="5" fill="#f87171"/>';
      out += '<text x="72" y="164" text-anchor="end" font-size="10.5" font-weight="700" fill="#f87171">ICC</text>';
      out += '<line x1="84" y1="160" x2="214" y2="160" stroke="#f87171" stroke-width="1.3" stroke-dasharray="4 3"/>';
      out += '<path d="M 214 160 A 130 130 0 0 0 182 84" fill="none" stroke="#60a5fa" stroke-width="2.4"/>';
      out += '<polygon points="178,90 179,79 189,85" fill="#60a5fa"/>';
      /* Heading theta angle arc */
      out += '<line x1="214" y1="160" x2="214" y2="108" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>';
      out += '<path d="M 214 132 A 28 28 0 0 0 198 136" fill="none" stroke="#fbbf24" stroke-width="1.8"/>';
      out += '<text x="200" y="128" font-size="10.5" font-weight="700" fill="#fbbf24">th</text>';
    } else {
      out += '<line x1="158" y1="182" x2="158" y2="212" stroke="#f87171" stroke-width="2.6"/>';
      out += '<polygon points="153,206 158,217 163,206" fill="#f87171"/>';
      out += '<line x1="270" y1="138" x2="270" y2="100" stroke="#4ade80" stroke-width="2.6"/>';
      out += '<polygon points="265,106 270,95 275,106" fill="#4ade80"/>';
      /* Spin CCW arc around center ICC */
      out += '<circle cx="214" cy="160" r="32" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3"/>';
      out += '<path d="M 234 134 A 32 32 0 0 0 192 136" fill="none" stroke="#fbbf24" stroke-width="2.6"/>';
      out += '<polygon points="188,129 189,141 200,136" fill="#fbbf24"/>';
      out += '<text x="214" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbbf24">ICC</text>';
    }

    /* Wheel speed labels */
    out += '<text x="142" y="156" text-anchor="end" font-size="10.5" font-weight="700" fill="#e4e4e7">vL</text>';
    out += '<text x="142" y="171" text-anchor="end" font-size="10.5" fill="' + tc.text + '" font-family="' + MONO + '">' + escText(c.vL) + '</text>';
    out += '<text x="286" y="156" font-size="10.5" font-weight="700" fill="#e4e4e7">vR</text>';
    out += '<text x="286" y="171" font-size="10.5" fill="' + tc.text + '" font-family="' + MONO + '">' + escText(c.vR) + '</text>';

    /* Track width L dimension line */
    out += '<line x1="158" y1="214" x2="270" y2="214" stroke="#a1a1aa" stroke-width="1.4"/>';
    out += '<polygon points="164,210 156,214 164,218" fill="#a1a1aa"/>';
    out += '<polygon points="264,210 272,214 264,218" fill="#a1a1aa"/>';
    out += '<text x="214" y="232" text-anchor="middle" font-size="10.5" fill="#a1a1aa">Track width L = 0.30 m</text>';

    /* Right equations card */
    out += '<rect x="396" y="52" width="300" height="198" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="414" y="72" font-size="10.8" font-weight="700" fill="#94a3b8">EXACT KINEMATICS + ODOMETRY</text>';
    out += '<text x="414" y="100" font-size="10.6" font-weight="700" fill="#60a5fa">Inverse (cmd -&gt; wheels):</text>';
    out += '<text x="414" y="119" font-size="10.6" fill="#e4e4e7" font-family="' + MONO + '">vL = v - omega * L / 2</text>';
    out += '<text x="414" y="137" font-size="10.6" fill="#e4e4e7" font-family="' + MONO + '">vR = v + omega * L / 2</text>';

    out += '<text x="414" y="166" font-size="10.6" font-weight="700" fill="#4ade80">Forward (encoders -&gt; pose):</text>';
    out += '<text x="414" y="185" font-size="10.6" fill="#e4e4e7" font-family="' + MONO + '">ds = (dR + dL) / 2</text>';
    out += '<text x="414" y="203" font-size="10.6" fill="#e4e4e7" font-family="' + MONO + '">dth = (dR - dL) / L</text>';
    out += '<text x="414" y="232" font-size="10.5" fill="' + tc.text + '" font-weight="600">' + escText(c.desc) + '</text>';

    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_diff_drive_kinematics = {
    surfaceId: "rob_dd_diff_drive_kinematics",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Shopping Cart / Tank Tracks Steering by Left-Right Speed Difference",
    ahaLine: "Average wheel speed drives forward (v), wheel speed difference divided by wheelbase L steers yaw (omega), and midpoint integration keeps curve odometry accurate.",
    initialData: { mode: "turn_left" },
    controls: [
      {
        id: "rob_dd_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Chassis Command",
        options: [
          { value: "straight", label: "Straight" },
          { value: "turn_left", label: "Arc Left (+w)" },
          { value: "spin", label: "Spin in Place" }
        ]
      }
    ],
    steps: [
      { title: "1. Inverse splits (v, w)", text: "vL = v - w*L/2 and vR = v + w*L/2; scale both proportionally if one hits motor max speed." },
      { title: "2. Forward integrates midpoint", text: "Evaluate cos/sin at theta + d_theta/2 to stay accurate along tight curves." },
      { title: "3. Calibrate L empirically", text: "Soft tires shift true contact width; run a 5-turn spin test and keep theta wrapped to [-pi, pi]." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "turn_left";
      if (mode === "straight") {
        return [
          { label: "vL / vR", value: "0.40 / 0.40 m/s", tone: "green" },
          { label: "v (linear)", value: "0.40 m/s", tone: "green" },
          { label: "omega (yaw)", value: "0.0 rad/s", tone: "base" },
          { label: "Path", value: "Straight line", tone: "blue" }
        ];
      }
      if (mode === "spin") {
        return [
          { label: "vL / vR", value: "-0.30 / +0.30", tone: "amber" },
          { label: "v (linear)", value: "0.00 m/s", tone: "base" },
          { label: "omega (yaw)", value: "+2.0 rad/s", tone: "amber" },
          { label: "Path", value: "Pivot in place", tone: "amber" }
        ];
      }
      return [
        { label: "vL / vR", value: "0.25 / 0.55 m/s", tone: "blue" },
        { label: "v (linear)", value: "0.40 m/s", tone: "green" },
        { label: "omega (yaw)", value: "+1.0 rad/s", tone: "blue" },
        { label: "Path", value: "CCW left arc", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_diff_drive_kinematics", "Tank-Steer Kinematics", "Converting (v, omega) to wheel speeds and midpoint odometry"),
    renderSvg: renderDiffDrive
  };
})();
