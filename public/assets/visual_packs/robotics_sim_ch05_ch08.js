(function () {
  "use strict";

  window.NCA_ROBOTICS_SIMS = window.NCA_ROBOTICS_SIMS || {};
  var S = window.NCA_ROBOTICS_SIMS;

  function num(v, fallback) {
    var n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function hasAnyFault(f, ids) {
    for (var i = 0; i < ids.length; i++) {
      if (f[ids[i]]) return ids[i];
    }
    return null;
  }

  /* =====================================================================
     Part 5: Mechanics, Motors and Control (rob_ch05_l01 .. rob_ch05_l06)
     ===================================================================== */

  S.rob_ch05_l01 = {
    slug: "rob_ch05_l01",
    mode: "circuit",
    title: "Torque, Speed & Gear Ratio",
    subtitle: "Size gearbox ratio and voltage so a 2.0 kg rover climbs a 10 deg ramp with a 2x torque margin instead of stalling.",
    config: { topology: "h_bridge", label: "Torque, Speed & Gear Ratio" },
    controls: [
      { id: "v_sup", kind: "slider", label: "Supply Voltage", min: 5, max: 14, step: 0.5, unit: "V" },
      { id: "gear_ratio", kind: "slider", label: "Gear Ratio", min: 5, max: 60, step: 1, unit: ":1" },
      { id: "load_torque_mnm", kind: "slider", label: "Motor Load Torque", min: 1, max: 20, step: 0.5, unit: "mN-m" },
      { id: "duty_pct", kind: "slider", label: "PWM Duty", min: 0, max: 100, step: 5, unit: "%" },
      {
        id: "dir",
        kind: "select",
        label: "Drive Mode",
        options: [
          { value: "fwd", label: "Forward" },
          { value: "rev", label: "Reverse" },
          { value: "coast", label: "Coast" },
          { value: "brake", label: "Brake" }
        ]
      }
    ],
    faults: [
      { id: "motor_stall", label: "Motor Stall" },
      { id: "brownout", label: "Supply Brownout" }
    ],
    initialState: {
      v_sup: 12,
      gear_ratio: 10,
      load_torque_mnm: 6.5,
      duty_pct: 60,
      dir: "fwd",
      faults: { motor_stall: false, brownout: false }
    },
    challenge: {
      label: "Size >= 28:1 gearbox at 10-14 V forward drive (30-85% PWM) with load <= 8 mN-m and zero faults.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["motor_stall", "brownout"]);
        if (bad) return { passed: false, hint: "Clear active fault (" + bad + ") before testing ramp climb." };
        if (num(s.v_sup, 0) < 10) return { passed: false, hint: "Raise supply voltage to at least 10 V for rated gearbox torque." };
        if (num(s.gear_ratio, 0) < 28) return { passed: false, hint: "Increase gear ratio to at least 28:1 (30:1 gives ~6.3 mN-m shaft target for a 2x margin)." };
        if (num(s.load_torque_mnm, 99) > 8) return { passed: false, hint: "Motor shaft load exceeds 8 mN-m; reduce load torque or step up gear ratio." };
        if (s.dir !== "fwd") return { passed: false, hint: "Set Drive Mode to Forward to climb the ramp." };
        var duty = num(s.duty_pct, 0);
        if (duty < 30 || duty > 85) return { passed: false, hint: "Set PWM Duty between 30% and 85% for steady controlled climb." };
        return { passed: true, hint: "PASS: 2.0 kg rover climbs cleanly with >= 2x torque margin and no stall risk." };
      }
    }
  };

  S.rob_ch05_l02 = {
    slug: "rob_ch05_l02",
    mode: "circuit",
    title: "H-Bridge PWM & Safe Stop",
    subtitle: "Clear shoot-through, clamp peak stall current below 3.6 A, and verify safe 20 kHz PWM or active braking.",
    config: { topology: "h_bridge", label: "H-Bridge PWM & Safe Stop" },
    controls: [
      { id: "v_sup", kind: "slider", label: "Motor Rail VM", min: 5, max: 14, step: 0.5, unit: "V" },
      { id: "duty_pct", kind: "slider", label: "PWM Duty", min: 0, max: 100, step: 5, unit: "%" },
      {
        id: "dir",
        kind: "select",
        label: "Bridge State",
        options: [
          { value: "fwd", label: "Forward" },
          { value: "rev", label: "Reverse" },
          { value: "coast", label: "Coast (Safe Off)" },
          { value: "brake", label: "Active Brake" }
        ]
      },
      { id: "stall_limit_a", kind: "slider", label: "Current Limit", min: 1.0, max: 6.0, step: 0.2, unit: "A" }
    ],
    faults: [
      { id: "shoot_through", label: "Shoot-Through Short" },
      { id: "motor_stall", label: "Locked Rotor Stall" },
      { id: "brownout", label: "Rail Brownout" }
    ],
    initialState: {
      v_sup: 12,
      duty_pct: 80,
      dir: "fwd",
      stall_limit_a: 5.0,
      faults: { shoot_through: true, motor_stall: false, brownout: false }
    },
    challenge: {
      label: "Clear all bridge faults, limit current <= 3.6 A, keep VM 6-12.5 V, and run <= 60% PWM (or brake/coast at 0%).",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["shoot_through", "motor_stall", "brownout"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") to restore dead-time and rail protection." };
        var vm = num(s.v_sup, 0);
        if (vm < 6 || vm > 12.5) return { passed: false, hint: "Keep motor rail VM between 6 V and 12.5 V." };
        if (num(s.stall_limit_a, 99) > 3.6) return { passed: false, hint: "Clamp Current Limit to 3.6 A or lower to protect the H-bridge during stall." };
        var duty = num(s.duty_pct, 0);
        if (s.dir === "coast" || s.dir === "brake") {
          if (duty > 0) return { passed: false, hint: "Drop PWM Duty to 0% for clean safe-stop in " + s.dir + " mode." };
          return { passed: true, hint: "PASS: Safe-stop verified with clamped stall protection and zero shoot-through." };
        }
        if (duty < 25 || duty > 60) return { passed: false, hint: "Set PWM Duty between 25% and 60% for safe loaded bench operation." };
        return { passed: true, hint: "PASS: H-bridge driving safely inside 3.6 A limit and thermal budget." };
      }
    }
  };

  S.rob_ch05_l03 = {
    slug: "rob_ch05_l03",
    mode: "control_arena",
    title: "Quadrature Encoders & Wheel RPM",
    subtitle: "Decode x4 edges cleanly at 1320 ticks/rev and sample at <= 25 ms without missed ticks or direction inversion.",
    config: { submode: "pid_step", focus: "encoder" },
    controls: [
      { id: "encoder_cpr", kind: "slider", label: "Wheel Resolution", min: 64, max: 2048, step: 16, unit: "CPR" },
      { id: "target_rpm", kind: "slider", label: "Target Speed", min: 20, max: 240, step: 5, unit: "RPM" },
      { id: "kp", kind: "slider", label: "Kp", min: 0, max: 5, step: 0.1, unit: "" },
      { id: "ki", kind: "slider", label: "Ki", min: 0, max: 2, step: 0.05, unit: "" },
      { id: "kd", kind: "slider", label: "Kd", min: 0, max: 1, step: 0.02, unit: "" },
      { id: "dt_ms", kind: "slider", label: "Sample Period dt", min: 5, max: 100, step: 5, unit: "ms" }
    ],
    faults: [
      { id: "encoder_miss", label: "Dropped Ticks" },
      { id: "inverted_dir", label: "Inverted A/B Phase" }
    ],
    initialState: {
      encoder_cpr: 330,
      target_rpm: 120,
      kp: 1.4,
      ki: 0.25,
      kd: 0.15,
      dt_ms: 50,
      faults: { encoder_miss: true, inverted_dir: false }
    },
    challenge: {
      label: "Clear encoder faults, enable x4 resolution >= 1000 CPR, sample dt <= 25 ms, and keep Kp >= 0.8.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["encoder_miss", "inverted_dir"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so PCNT/ISR tracks all A/B edges with right sign." };
        if (num(s.encoder_cpr, 0) < 1000) return { passed: false, hint: "Enable x4 decoding (11 PPR * 4 * 30 = 1320 CPR); raise resolution to >= 1000 CPR." };
        if (num(s.dt_ms, 999) > 25) return { passed: false, hint: "Lower sample period dt to <= 25 ms (20 ms = 50 Hz standard)." };
        if (num(s.kp, 0) < 0.8) return { passed: false, hint: "Set Kp >= 0.8 so the wheel tracks target RPM reliably." };
        return { passed: true, hint: "PASS: Crisp x4 quadrature feedback with low quantization jitter at 50 Hz." };
      }
    }
  };

  S.rob_ch05_l04 = {
    slug: "rob_ch05_l04",
    mode: "control_arena",
    title: "Closed-Loop PID Wheel Control",
    subtitle: "Eliminate windup and high-gain bounce to hold wheel speed across carpet load steps with < 10% overshoot.",
    config: { submode: "pid_step", focus: "pid" },
    controls: [
      { id: "kp", kind: "slider", label: "Kp (Proportional)", min: 0, max: 5, step: 0.1, unit: "" },
      { id: "ki", kind: "slider", label: "Ki (Integral)", min: 0, max: 2, step: 0.05, unit: "" },
      { id: "kd", kind: "slider", label: "Kd (Derivative)", min: 0, max: 1, step: 0.02, unit: "" },
      { id: "target_rpm", kind: "slider", label: "Target Speed", min: 20, max: 240, step: 5, unit: "RPM" },
      { id: "load_step", kind: "slider", label: "Carpet Load Step", min: 0, max: 1, step: 0.1, unit: "" },
      { id: "dt_ms", kind: "slider", label: "Loop Period dt", min: 5, max: 100, step: 5, unit: "ms" }
    ],
    faults: [
      { id: "no_antiwindup", label: "Anti-Windup Off" },
      { id: "high_latency", label: "Loop Latency Spike" },
      { id: "inverted_dir", label: "Inverted Sign" }
    ],
    initialState: {
      kp: 3.4,
      ki: 1.2,
      kd: 0.0,
      target_rpm: 150,
      load_step: 0.5,
      dt_ms: 40,
      faults: { no_antiwindup: true, high_latency: false, inverted_dir: false }
    },
    challenge: {
      label: "Enable anti-windup, clear faults, set dt <= 25 ms, and tune Kp 1.0-2.4, Ki 0.15-0.65, Kd >= 0.10.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["no_antiwindup", "high_latency", "inverted_dir"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") to stop integrator surge and phase lag." };
        if (num(s.dt_ms, 999) > 25) return { passed: false, hint: "Tighten loop period dt to <= 25 ms (50 Hz target)." };
        var kp = num(s.kp, 0);
        if (kp < 1.0 || kp > 2.4) return { passed: false, hint: "Bring Kp into 1.0 to 2.4 for brisk rise without oscillation." };
        var ki = num(s.ki, 0);
        if (ki < 0.15 || ki > 0.65) return { passed: false, hint: "Tune Ki into 0.15 to 0.65 to remove droop without slow swinging." };
        if (num(s.kd, 0) < 0.10) return { passed: false, hint: "Add gentle damping (Kd >= 0.10) to keep overshoot under 10%." };
        return { passed: true, hint: "PASS: Well-damped 50 Hz PID holds speed cleanly through load steps." };
      }
    }
  };

  S.rob_ch05_l05 = {
    slug: "rob_ch05_l05",
    mode: "control_arena",
    title: "Diff-Drive Kinematics & Odometry",
    subtitle: "Watch how track-width error and tyre slip bend straight runs into curves, then calibrate bias back to true pose.",
    config: { submode: "rover_arena", showEkf: false, focus: "odom" },
    controls: [
      { id: "v_cmd", kind: "slider", label: "Linear Speed v", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "w_cmd", kind: "slider", label: "Turn Rate w", min: -1.5, max: 1.5, step: 0.1, unit: "rad/s" },
      { id: "odom_bias", kind: "slider", label: "Track/Wheel Bias", min: 0, max: 0.25, step: 0.01, unit: "" },
      { id: "sensor_noise", kind: "slider", label: "Encoder Noise", min: 0, max: 0.2, step: 0.01, unit: "" },
      { id: "ekf_enabled", kind: "toggle", label: "Heading Aid (EKF)" }
    ],
    faults: [
      { id: "wheel_slip", label: "Tile Wheel Slip" },
      { id: "imu_drift", label: "Gyro Drift" }
    ],
    initialState: {
      v_cmd: 0.4,
      w_cmd: 0.5,
      odom_bias: 0.12,
      sensor_noise: 0.06,
      ekf_enabled: false,
      faults: { wheel_slip: true, imu_drift: false }
    },
    challenge: {
      label: "Clear slip/drift faults, calibrate bias <= 0.03, noise <= 0.05, and run smooth speed 0.2-0.5 m/s.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["wheel_slip", "imu_drift"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so encoder deltas reflect ground travel." };
        if (num(s.odom_bias, 1) > 0.03) return { passed: false, hint: "Calibrate track width / wheel radius bias down to <= 0.03." };
        if (num(s.sensor_noise, 1) > 0.05) return { passed: false, hint: "Lower encoder noise to <= 0.05 for clean midpoint integration." };
        var v = num(s.v_cmd, 0);
        if (v < 0.2 || v > 0.5) return { passed: false, hint: "Command steady test cruise speed between 0.2 and 0.5 m/s." };
        return { passed: true, hint: "PASS: Midpoint odometry tracks curved arcs with minimal closure error." };
      }
    }
  };

  S.rob_ch05_l06 = {
    slug: "rob_ch05_l06",
    mode: "control_arena",
    title: "Remote Rover Safety & Watchdog",
    subtitle: "Keep stopping distance inside the 0.35 m front obstacle buffer with reliable comms and active range scans.",
    config: { submode: "rover_arena", focus: "safety" },
    controls: [
      { id: "v_cmd", kind: "slider", label: "Linear Speed v", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "lidar_rays", kind: "slider", label: "Range Rays", min: 8, max: 72, step: 4, unit: "" },
      {
        id: "nav_mode",
        kind: "select",
        label: "Drive Mode",
        options: [
          { value: "manual", label: "Manual Teleop" },
          { value: "astar", label: "Assisted A*" },
          { value: "dock", label: "Slow Dock" }
        ]
      },
      { id: "qos_reliable", kind: "toggle", label: "Reliable Stop Topic" },
      { id: "obstacle_btn", kind: "button", label: "Test Box Obstacle" }
    ],
    faults: [
      { id: "obstacle_block", label: "Blocked Front Gate" },
      { id: "stale_scan", label: "Stale Scan Watchdog" }
    ],
    initialState: {
      v_cmd: 0.65,
      lidar_rays: 16,
      nav_mode: "manual",
      qos_reliable: false,
      faults: { obstacle_block: true, stale_scan: false }
    },
    challenge: {
      label: "Clear safety faults, cap speed <= 0.45 m/s, enable Reliable Stop QoS, and keep >= 24 scan rays.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["obstacle_block", "stale_scan"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") and confirm neutral re-arm before driving." };
        if (!s.qos_reliable) return { passed: false, hint: "Turn on Reliable Stop Topic so watchdog/E-stop commands never drop." };
        if (num(s.v_cmd, 1) > 0.45) return { passed: false, hint: "Cap speed at <= 0.45 m/s so 350 ms watchdog travel stays under 0.16 m." };
        if (num(s.lidar_rays, 0) < 24) return { passed: false, hint: "Raise range rays to >= 24 to eliminate blind gaps at the front bumper." };
        return { passed: true, hint: "PASS: Layered obstacle stop, reliable link, and watchdog budget verified." };
      }
    }
  };

  /* =====================================================================
     Part 6: Linux and ROS 2 (rob_ch06_l01 .. rob_ch06_l06)
     ===================================================================== */

  S.rob_ch06_l01 = {
    slug: "rob_ch06_l01",
    mode: "digital_bus",
    title: "Linux Systemd & SSH Watchdog",
    subtitle: "Supervise headless robot nodes with exec SIGTERM handoff, 3 s restart backoff, healthy Wi-Fi, and passing self-test.",
    config: { submode: "ota_ble_fsm", label: "Linux Systemd & SSH Watchdog" },
    controls: [
      { id: "timeout_ms", kind: "slider", label: "RestartSec / Watchdog", min: 100, max: 5000, step: 100, unit: "ms" },
      { id: "self_test_pass", kind: "toggle", label: "Self-Test Passed" },
      { id: "rssi_dbm", kind: "slider", label: "Wi-Fi Signal", min: -95, max: -35, step: 2, unit: "dBm" },
      { id: "action_btn", kind: "button", label: "Simulate kill -9 Restart" }
    ],
    faults: [
      { id: "drop_link", label: "SSH Link Dropped" },
      { id: "boot_loop", label: "Crash Boot Loop" }
    ],
    initialState: {
      timeout_ms: 800,
      self_test_pass: false,
      rssi_dbm: -84,
      faults: { drop_link: true, boot_loop: false }
    },
    challenge: {
      label: "Clear link/loop faults, pass self-test, keep Wi-Fi >= -70 dBm, and set RestartSec backoff to 2000-4000 ms.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["drop_link", "boot_loop"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so systemd supervises the node cleanly." };
        if (!s.self_test_pass) return { passed: false, hint: "Enable Self-Test Passed to verify dialout access and ROS_DOMAIN_ID." };
        if (num(s.rssi_dbm, -100) < -70) return { passed: false, hint: "Strengthen Wi-Fi link to >= -70 dBm to avoid SSH timeouts." };
        var t = num(s.timeout_ms, 0);
        if (t < 2000 || t > 4000) return { passed: false, hint: "Set restart backoff between 2000 ms and 4000 ms (matches RestartSec=3)." };
        return { passed: true, hint: "PASS: Headless systemd unit recovers cleanly without crash-looping." };
      }
    }
  };

  S.rob_ch06_l02 = {
    slug: "rob_ch06_l02",
    mode: "digital_bus",
    title: "ROS 2 Nodes & Topic Bus",
    subtitle: "Decouple robot nodes over typed topics with unique domain IDs, checksummed frames, and clean bandwidth headroom.",
    config: { submode: "serial_bus", defaultProtocol: "uart", label: "ROS 2 Nodes & Topic Bus" },
    controls: [
      {
        id: "protocol",
        kind: "select",
        label: "Transport Bus",
        options: [
          { value: "uart", label: "UART" },
          { value: "can", label: "CAN" },
          { value: "rs485", label: "RS-485" }
        ]
      },
      { id: "baud_khz", kind: "slider", label: "Link Rate", min: 50, max: 1000, step: 25, unit: "kHz" },
      { id: "cable_m", kind: "slider", label: "Cable Run", min: 0.2, max: 20, step: 0.2, unit: "m" },
      { id: "crc_on", kind: "toggle", label: "Frame Integrity Check" },
      { id: "tx_btn", kind: "button", label: "Publish /cmd_vel Frame" }
    ],
    faults: [
      { id: "bad_baud", label: "Rate Mismatch" },
      { id: "node_collision", label: "Shared Domain ID Collision" }
    ],
    initialState: {
      protocol: "uart",
      baud_khz: 100,
      cable_m: 3.0,
      crc_on: false,
      faults: { bad_baud: false, node_collision: true }
    },
    challenge: {
      label: "Clear domain collision and rate faults, enable frame check, run 115-500 kHz, and keep UART cable <= 5 m.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["bad_baud", "node_collision"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so nodes never hijack another robot's /cmd_vel." };
        if (!s.crc_on) return { passed: false, hint: "Enable Frame Integrity Check to reject corrupted topic packets." };
        var rate = num(s.baud_khz, 0);
        if (rate < 115 || rate > 500) return { passed: false, hint: "Set Link Rate between 115 kHz and 500 kHz for stable 10-50 Hz topics." };
        if (s.protocol === "uart" && num(s.cable_m, 99) > 5) return { passed: false, hint: "Shorten UART cable run to <= 5 m or switch to differential CAN/RS-485." };
        return { passed: true, hint: "PASS: Isolated ROS 2 node bus verified with clean framing and headroom." };
      }
    }
  };

  S.rob_ch06_l03 = {
    slug: "rob_ch06_l03",
    mode: "control_arena",
    title: "Services, Actions & QoS Policies",
    subtitle: "Fix the silent BEST_EFFORT vs RELIABLE QoS mismatch so autonomous goal execution and cancellation work live.",
    config: { submode: "rover_arena", focus: "qos" },
    controls: [
      { id: "qos_reliable", kind: "toggle", label: "QoS RELIABLE Match" },
      { id: "v_cmd", kind: "slider", label: "Goal Speed v", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      {
        id: "nav_mode",
        kind: "select",
        label: "Action Mode",
        options: [
          { value: "manual", label: "Manual (No Goal)" },
          { value: "astar", label: "MoveGoal Action" },
          { value: "dock", label: "Dock Action" }
        ]
      },
      { id: "sensor_noise", kind: "slider", label: "Wi-Fi Jitter", min: 0, max: 0.2, step: 0.01, unit: "" },
      { id: "obstacle_btn", kind: "button", label: "Cancel / Trigger Block" }
    ],
    faults: [
      { id: "qos_mismatch", label: "QoS Mismatch" },
      { id: "stale_tf", label: "Stale Action TF" }
    ],
    initialState: {
      qos_reliable: false,
      v_cmd: 0.45,
      nav_mode: "manual",
      sensor_noise: 0.06,
      faults: { qos_mismatch: true, stale_tf: false }
    },
    challenge: {
      label: "Clear QoS/TF faults, enable RELIABLE matching, pick an Action mode, and keep speed <= 0.50 m/s.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["qos_mismatch", "stale_tf"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + "); silent QoS mismatch blocks every scan." };
        if (!s.qos_reliable) return { passed: false, hint: "Enable QoS RELIABLE Match for action commands and map updates." };
        if (s.nav_mode === "manual") return { passed: false, hint: "Select MoveGoal Action or Dock Action instead of manual mode." };
        if (num(s.v_cmd, 1) > 0.5) return { passed: false, hint: "Keep goal speed <= 0.50 m/s so cancellation halts safely." };
        return { passed: true, hint: "PASS: Compatible QoS delivers frames cleanly with cancellable actions." };
      }
    }
  };

  S.rob_ch06_l04 = {
    slug: "rob_ch06_l04",
    mode: "vision_arm",
    title: "URDF/Xacro, TF2 Frames & RViz",
    subtitle: "Compose rigid SE(2) links cleanly without flipped axes, calibration offset, or singular reach extremes.",
    config: { submode: "arm_ik", focus: "tf2" },
    controls: [
      { id: "target_x", kind: "slider", label: "Frame Target X", min: 40, max: 280, step: 5, unit: "mm" },
      { id: "target_y", kind: "slider", label: "Frame Target Y", min: -180, max: 180, step: 5, unit: "mm" },
      { id: "l1_mm", kind: "slider", label: "Link L1 Length", min: 80, max: 180, step: 5, unit: "mm" },
      { id: "l2_mm", kind: "slider", label: "Link L2 Length", min: 60, max: 160, step: 5, unit: "mm" },
      { id: "hand_eye_err_mm", kind: "slider", label: "TF Mount Error", min: 0, max: 25, step: 1, unit: "mm" },
      { id: "elbow_up", kind: "toggle", label: "Elbow-Up Branch" }
    ],
    faults: [
      { id: "uncalibrated_eye", label: "Flipped / Uncal Mount" },
      { id: "singularity_hit", label: "TF Loop / Singularity" }
    ],
    initialState: {
      target_x: 240,
      target_y: 40,
      l1_mm: 130,
      l2_mm: 100,
      hand_eye_err_mm: 14,
      elbow_up: true,
      faults: { uncalibrated_eye: true, singularity_hit: false }
    },
    challenge: {
      label: "Clear TF faults, calibrate mount error <= 3 mm, and keep target 15 mm inside [|L1-L2|, L1+L2].",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["uncalibrated_eye", "singularity_hit"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so view_frames shows one valid right-hand tree." };
        if (num(s.hand_eye_err_mm, 99) > 3) return { passed: false, hint: "Measure and calibrate TF mount offset down to <= 3 mm." };
        var l1 = num(s.l1_mm, 130);
        var l2 = num(s.l2_mm, 100);
        var r = Math.hypot(num(s.target_x, 0), num(s.target_y, 0));
        var rMin = Math.abs(l1 - l2) + 15;
        var rMax = l1 + l2 - 15;
        if (r < rMin || r > rMax) {
          return { passed: false, hint: "Target radius (" + Math.round(r) + " mm) is too close to singularity; keep within " + rMin + "-" + rMax + " mm." };
        }
        return { passed: true, hint: "PASS: Single-parent TF2 chain aligns cleanly inside workspace limits." };
      }
    }
  };

  S.rob_ch06_l05 = {
    slug: "rob_ch06_l05",
    mode: "digital_bus",
    title: "ros2_control ESP32 Serial Bridge",
    subtitle: "Harden the 50 Hz binary bridge with 0xAA 0x55 framing, CRC-16 checks, proper baud rate, and wire termination.",
    config: { submode: "serial_bus", defaultProtocol: "uart", label: "ros2_control ESP32 Serial Bridge" },
    controls: [
      {
        id: "protocol",
        kind: "select",
        label: "Bridge Link",
        options: [
          { value: "uart", label: "USB-UART" },
          { value: "can", label: "CAN Bus" },
          { value: "rs485", label: "RS-485" }
        ]
      },
      { id: "baud_khz", kind: "slider", label: "Baud Rate", min: 50, max: 1000, step: 25, unit: "kHz" },
      { id: "crc_on", kind: "toggle", label: "CRC-16 Enabled" },
      { id: "cable_m", kind: "slider", label: "Cable Length", min: 0.2, max: 20, step: 0.2, unit: "m" },
      { id: "term_120", kind: "toggle", label: "120 ohm Termination" },
      { id: "tx_btn", kind: "button", label: "Send 50 Hz Cmd Packet" }
    ],
    faults: [
      { id: "bad_baud", label: "Baud Mismatch" },
      { id: "crc_bitflip", label: "EMI Bit Flip" }
    ],
    initialState: {
      protocol: "uart",
      baud_khz: 100,
      crc_on: false,
      cable_m: 1.5,
      term_120: false,
      faults: { bad_baud: false, crc_bitflip: true }
    },
    challenge: {
      label: "Clear serial faults, enable CRC-16, set baud >= 115 kHz, and keep UART <= 2 m (or enable 120 ohm on CAN/RS-485).",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["bad_baud", "crc_bitflip"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so motor frames never corrupt into runaway commands." };
        if (!s.crc_on) return { passed: false, hint: "Enable CRC-16 to reject partial or EMI-flipped serial packets." };
        if (num(s.baud_khz, 0) < 115) return { passed: false, hint: "Raise baud rate to >= 115 kHz (115200+ keeps 50 Hz bridge under 15% load)." };
        if (s.protocol === "uart" && num(s.cable_m, 99) > 2.0) return { passed: false, hint: "Keep unshielded USB-UART runs <= 2.0 m next to motor wires." };
        if ((s.protocol === "can" || s.protocol === "rs485") && !s.term_120) {
          return { passed: false, hint: "Enable 120 ohm Termination for differential " + s.protocol.toUpperCase() + " bus." };
        }
        return { passed: true, hint: "PASS: Framed 50 Hz ros2_control bridge passes CRC and wire checks." };
      }
    }
  };

  S.rob_ch06_l06 = {
    slug: "rob_ch06_l06",
    mode: "control_arena",
    title: "Launch, Rosbag Replay & Diagnostics",
    subtitle: "Replay deterministic MCAP flight recordings with use_sim_time to pinpoint USB brownouts and packet drops.",
    config: { submode: "sim_ci", focus: "rosbag" },
    controls: [
      { id: "latency_ms", kind: "slider", label: "Replay Jitter", min: 0, max: 250, step: 10, unit: "ms" },
      { id: "noise_level", kind: "slider", label: "Sensor Noise", min: 0, max: 0.3, step: 0.02, unit: "" },
      { id: "runs_count", kind: "slider", label: "Replay Windows", min: 5, max: 100, step: 5, unit: "" },
      { id: "fault_rate", kind: "slider", label: "Drop Rate", min: 0, max: 0.3, step: 0.02, unit: "" },
      { id: "run_suite_btn", kind: "button", label: "Replay MCAP Bag" }
    ],
    faults: [
      { id: "stale_seed", label: "Clock Skew (No --clock)" },
      { id: "packet_loss", label: "Bag Topic Drops" }
    ],
    initialState: {
      latency_ms: 140,
      noise_level: 0.14,
      runs_count: 10,
      fault_rate: 0.16,
      faults: { stale_seed: true, packet_loss: false }
    },
    challenge: {
      label: "Clear clock/drop faults, replay >= 25 windows with jitter <= 60 ms and drop rate <= 0.04.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["stale_seed", "packet_loss"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so --clock matches use_sim_time cleanly." };
        if (num(s.runs_count, 0) < 25) return { passed: false, hint: "Increase replay windows to >= 25 for reliable diagnostics coverage." };
        if (num(s.latency_ms, 999) > 60) return { passed: false, hint: "Reduce replay jitter to <= 60 ms to avoid STALE diagnostic warnings." };
        if (num(s.fault_rate, 1) > 0.04) return { passed: false, hint: "Lower topic drop rate to <= 0.04 (4%) for trustworthy replay." };
        return { passed: true, hint: "PASS: Deterministic MCAP rosbag replay keeps /diagnostics green." };
      }
    }
  };

  /* =====================================================================
     Part 7: Simulation and Automated Testing (rob_ch07_l01 .. rob_ch07_l05)
     ===================================================================== */

  S.rob_ch07_l01 = {
    slug: "rob_ch07_l01",
    mode: "control_arena",
    title: "Gazebo World & URDF Physics",
    subtitle: "Spawn a rover with realistic inertia and low-friction caster so simulated corridor driving matches real physics.",
    config: { submode: "rover_arena", focus: "gazebo" },
    controls: [
      { id: "v_cmd", kind: "slider", label: "Corridor Speed", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "w_cmd", kind: "slider", label: "Turn Rate", min: -1.5, max: 1.5, step: 0.1, unit: "rad/s" },
      { id: "sensor_noise", kind: "slider", label: "Sim Scan Noise", min: 0, max: 0.2, step: 0.01, unit: "" },
      { id: "lidar_rays", kind: "slider", label: "Bridge Scan Rays", min: 8, max: 72, step: 4, unit: "" },
      { id: "obstacle_btn", kind: "button", label: "Spawn Doorway Box" }
    ],
    faults: [
      { id: "wheel_slip", label: "Bad Caster Friction" },
      { id: "obstacle_block", label: "Doorway Collision" }
    ],
    initialState: {
      v_cmd: 0.45,
      w_cmd: 0.3,
      sensor_noise: 0.05,
      lidar_rays: 16,
      faults: { wheel_slip: true, obstacle_block: false }
    },
    challenge: {
      label: "Fix caster slip and collision faults, enable >= 24 rays, noise <= 0.04, and drive 0.2-0.45 m/s.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["wheel_slip", "obstacle_block"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + "); set passive caster mu=0.01 and drive tyres mu=0.9." };
        if (num(s.lidar_rays, 0) < 24) return { passed: false, hint: "Increase bridged LiDAR rays to >= 24 for accurate doorway perception." };
        if (num(s.sensor_noise, 1) > 0.04) return { passed: false, hint: "Keep baseline sim scan noise <= 0.04 while validating URDF physics." };
        var v = num(s.v_cmd, 0);
        if (v < 0.2 || v > 0.45) return { passed: false, hint: "Drive gently between 0.20 and 0.45 m/s for stable Gazebo RTF > 0.85." };
        return { passed: true, hint: "PASS: Gazebo rover drives smoothly with realistic contacts and bridge timing." };
      }
    }
  };

  S.rob_ch07_l02 = {
    slug: "rob_ch07_l02",
    mode: "control_arena",
    title: "Noise, Friction & Latency Sweep",
    subtitle: "Stress-test controllers across dusty tiles, sensor variance, and Wi-Fi delay using seeded scenario matrices.",
    config: { submode: "sim_ci", focus: "noise" },
    controls: [
      { id: "friction", kind: "slider", label: "Floor Friction mu", min: 0.2, max: 1.2, step: 0.05, unit: "" },
      { id: "latency_ms", kind: "slider", label: "Transport Latency", min: 0, max: 250, step: 10, unit: "ms" },
      { id: "noise_level", kind: "slider", label: "Gaussian Noise", min: 0, max: 0.3, step: 0.02, unit: "" },
      { id: "runs_count", kind: "slider", label: "Seeded Trials", min: 5, max: 100, step: 5, unit: "" },
      { id: "run_suite_btn", kind: "button", label: "Run 4-Scenario Matrix" }
    ],
    faults: [
      { id: "high_friction_drop", label: "Slippery Tile Drop" },
      { id: "sensor_dropout", label: "Glass Ray Dropout" }
    ],
    initialState: {
      friction: 0.35,
      latency_ms: 180,
      noise_level: 0.22,
      runs_count: 10,
      faults: { high_friction_drop: true, sensor_dropout: false }
    },
    challenge: {
      label: "Clear stress faults and hold mu >= 0.65, latency <= 80 ms, noise <= 0.08 across >= 20 seeded trials.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["high_friction_drop", "sensor_dropout"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") to recover safe corridor clearance." };
        if (num(s.friction, 0) < 0.65) return { passed: false, hint: "Raise floor friction mu to >= 0.65 (rubber tyres on dry indoor floor)." };
        if (num(s.latency_ms, 999) > 80) return { passed: false, hint: "Cut transport latency to <= 80 ms; >150 ms shrinks phase margin badly." };
        if (num(s.noise_level, 1) > 0.08) return { passed: false, hint: "Keep Gaussian sensor noise <= 0.08 inside the operating envelope." };
        if (num(s.runs_count, 0) < 20) return { passed: false, hint: "Run at least 20 seeded trials to catch rare tail failures." };
        return { passed: true, hint: "PASS: Scenario matrix holds safe clearance across noise and delay limits." };
      }
    }
  };

  S.rob_ch07_l03 = {
    slug: "rob_ch07_l03",
    mode: "control_arena",
    title: "SIL Automated Fault Harness",
    subtitle: "Exercise sensor dropouts, latency ring buffers, and regression tolerances headlessly in seconds.",
    config: { submode: "sim_ci", focus: "sil" },
    controls: [
      { id: "fault_rate", kind: "slider", label: "Injected Fault Rate", min: 0, max: 0.3, step: 0.02, unit: "" },
      { id: "latency_ms", kind: "slider", label: "Ring Buffer Delay", min: 0, max: 250, step: 10, unit: "ms" },
      { id: "noise_level", kind: "slider", label: "Plant Noise", min: 0, max: 0.3, step: 0.02, unit: "" },
      { id: "runs_count", kind: "slider", label: "SIL Trials", min: 5, max: 100, step: 5, unit: "" },
      { id: "run_suite_btn", kind: "button", label: "Run SIL Fault Suite" }
    ],
    faults: [
      { id: "stale_seed", label: "Non-Deterministic Seed" },
      { id: "sensor_dropout", label: "Missed Watchdog Stop" },
      { id: "packet_loss", label: "Corrupt Frame Leak" }
    ],
    initialState: {
      fault_rate: 0.14,
      latency_ms: 150,
      noise_level: 0.10,
      runs_count: 15,
      faults: { stale_seed: true, sensor_dropout: true, packet_loss: false }
    },
    challenge: {
      label: "Clear all SIL faults, run >= 40 deterministic trials with delay <= 60 ms and fault rate <= 0.05.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["stale_seed", "sensor_dropout", "packet_loss"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so SAFE_STOP triggers deterministically inside timeout." };
        if (num(s.runs_count, 0) < 40) return { passed: false, hint: "Raise SIL Trials to >= 40 to hammer edge cases fast." };
        if (num(s.latency_ms, 999) > 60) return { passed: false, hint: "Tighten ring buffer delay to <= 60 ms to stay inside baseline stop time." };
        if (num(s.fault_rate, 1) > 0.05) return { passed: false, hint: "Keep residual fault rate <= 0.05 against baseline tolerances." };
        return { passed: true, hint: "PASS: Fast headless SIL regression suite cleared with zero leaks." };
      }
    }
  };

  S.rob_ch07_l04 = {
    slug: "rob_ch07_l04",
    mode: "control_arena",
    title: "HIL Fixture & Sim-to-Real Gap",
    subtitle: "Feed measured motor deadzone, real friction, and UART lag from an elevated bench stand back into simulation.",
    config: { submode: "sim_ci", focus: "hil" },
    controls: [
      { id: "sim_to_real_gap", kind: "slider", label: "Sim-to-Real Gap", min: 0, max: 0.5, step: 0.02, unit: "" },
      { id: "friction", kind: "slider", label: "Matched Friction mu", min: 0.2, max: 1.2, step: 0.05, unit: "" },
      { id: "latency_ms", kind: "slider", label: "Measured UART Lag", min: 0, max: 250, step: 10, unit: "ms" },
      { id: "runs_count", kind: "slider", label: "HIL Cycles", min: 5, max: 100, step: 5, unit: "" },
      { id: "run_suite_btn", kind: "button", label: "Run Bench HIL Test" }
    ],
    faults: [
      { id: "high_friction_drop", label: "Unmodeled Deadzone" },
      { id: "packet_loss", label: "USB Buffer Overrun" }
    ],
    initialState: {
      sim_to_real_gap: 0.32,
      friction: 0.45,
      latency_ms: 120,
      runs_count: 15,
      faults: { high_friction_drop: false, packet_loss: true }
    },
    challenge: {
      label: "Clear HIL faults, close sim-to-real gap <= 0.10, set mu >= 0.75, lag <= 50 ms, and run >= 25 cycles.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["high_friction_drop", "packet_loss"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") after adding deadzone feedforward and non-blocking reads." };
        if (num(s.sim_to_real_gap, 1) > 0.10) return { passed: false, hint: "Tighten Sim-to-Real Gap to <= 0.10 (10%) by calibrating real bench constants." };
        if (num(s.friction, 0) < 0.75) return { passed: false, hint: "Match rubber tyre friction mu >= 0.75." };
        if (num(s.latency_ms, 999) > 50) return { passed: false, hint: "Keep measured serial lag <= 50 ms (bench target ~42 ms)." };
        if (num(s.runs_count, 0) < 25) return { passed: false, hint: "Run >= 25 automated HIL bench cycles to confirm repeatability." };
        return { passed: true, hint: "PASS: HIL bench stand confirms real firmware matches updated sim model." };
      }
    }
  };

  S.rob_ch07_l05 = {
    slug: "rob_ch07_l05",
    mode: "control_arena",
    title: "CI Regression Scorecard Gate",
    subtitle: "Gate every PR with deterministic unit, URDF, and SIL checks producing a quantitative scorecard JSON.",
    config: { submode: "sim_ci", focus: "ci" },
    controls: [
      { id: "runs_count", kind: "slider", label: "CI Suite Runs", min: 5, max: 100, step: 5, unit: "" },
      { id: "fault_rate", kind: "slider", label: "Flake / Fault Rate", min: 0, max: 0.3, step: 0.02, unit: "" },
      { id: "latency_ms", kind: "slider", label: "Simulated Lag", min: 0, max: 250, step: 10, unit: "ms" },
      { id: "noise_level", kind: "slider", label: "Noise Budget", min: 0, max: 0.3, step: 0.02, unit: "" },
      { id: "sim_to_real_gap", kind: "slider", label: "Scorecard Drift", min: 0, max: 0.5, step: 0.02, unit: "" },
      { id: "run_suite_btn", kind: "button", label: "Run PR CI Gate" }
    ],
    faults: [
      { id: "stale_seed", label: "Unpinned Seed (Flaky)" },
      { id: "sensor_dropout", label: "Regressed Watchdog" }
    ],
    initialState: {
      runs_count: 15,
      fault_rate: 0.12,
      latency_ms: 110,
      noise_level: 0.12,
      sim_to_real_gap: 0.24,
      faults: { stale_seed: true, sensor_dropout: false }
    },
    challenge: {
      label: "Clear CI faults, run >= 50 trials, fault <= 0.04, lag <= 50 ms, noise <= 0.06, and drift <= 0.12.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["stale_seed", "sensor_dropout"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so every red build signals a real regression." };
        if (num(s.runs_count, 0) < 50) return { passed: false, hint: "Set CI Suite Runs to >= 50 for full scorecard confidence." };
        if (num(s.fault_rate, 1) > 0.04) return { passed: false, hint: "Drop fault/flake rate to <= 0.04." };
        if (num(s.latency_ms, 999) > 50) return { passed: false, hint: "Hold lag <= 50 ms inside baseline budget." };
        if (num(s.noise_level, 1) > 0.06) return { passed: false, hint: "Hold noise budget <= 0.06." };
        if (num(s.sim_to_real_gap, 1) > 0.12) return { passed: false, hint: "Lower scorecard drift to <= 0.12 to pass the PR gate." };
        return { passed: true, hint: "PASS: Green PR CI scorecard exported with zero regressions or flakes." };
      }
    }
  };

  /* =====================================================================
     Part 8: Autonomous Navigation (rob_ch08_l01 .. rob_ch08_l05)
     ===================================================================== */

  S.rob_ch08_l01 = {
    slug: "rob_ch08_l01",
    mode: "control_arena",
    title: "LiDAR, IMU & Timestamp Calibration",
    subtitle: "Remove stationary gyro bias (0.012 rad/s drifts 41 deg/min) and skew so walls line up sharply.",
    config: { submode: "rover_arena", focus: "lidar_imu" },
    controls: [
      { id: "lidar_rays", kind: "slider", label: "LiDAR Rays", min: 8, max: 72, step: 4, unit: "" },
      { id: "sensor_noise", kind: "slider", label: "Range Noise", min: 0, max: 0.2, step: 0.01, unit: "" },
      { id: "odom_bias", kind: "slider", label: "Extrinsic / Gyro Bias", min: 0, max: 0.25, step: 0.01, unit: "" },
      { id: "v_cmd", kind: "slider", label: "Test Speed v", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "ekf_enabled", kind: "toggle", label: "Time-Synced Fusion" }
    ],
    faults: [
      { id: "stale_scan", label: "Timestamp Skew" },
      { id: "imu_drift", label: "Uncalibrated Gyro Bias" }
    ],
    initialState: {
      lidar_rays: 16,
      sensor_noise: 0.12,
      odom_bias: 0.10,
      v_cmd: 0.4,
      ekf_enabled: false,
      faults: { stale_scan: false, imu_drift: true }
    },
    challenge: {
      label: "Clear skew/bias faults, set >= 32 LiDAR rays, noise <= 0.04, and calibrated bias <= 0.03.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["stale_scan", "imu_drift"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") via stationary 3 s gyro calibration and capture timestamps." };
        if (num(s.lidar_rays, 0) < 32) return { passed: false, hint: "Raise LiDAR rays to >= 32 to inspect flat wall alignment clearly." };
        if (num(s.sensor_noise, 1) > 0.04) return { passed: false, hint: "Reduce range noise to <= 0.04 (watch for glass/mirror dropouts)." };
        if (num(s.odom_bias, 1) > 0.03) return { passed: false, hint: "Calibrate extrinsic yaw / gyro bias down to <= 0.03." };
        return { passed: true, hint: "PASS: Time-aligned LiDAR and bias-calibrated IMU paint crisp walls." };
      }
    }
  };

  S.rob_ch08_l02 = {
    slug: "rob_ch08_l02",
    mode: "control_arena",
    title: "EKF Sensor Fusion (robot_localization)",
    subtitle: "Fuse wheel velocity vx with IMU yaw rate weighted by covariance P and R so slipping turns stay locked.",
    config: { submode: "rover_arena", showEkf: true, focus: "ekf" },
    controls: [
      { id: "ekf_enabled", kind: "toggle", label: "EKF Enabled" },
      { id: "sensor_noise", kind: "slider", label: "Measurement Noise R", min: 0, max: 0.2, step: 0.01, unit: "" },
      { id: "odom_bias", kind: "slider", label: "Odom Drift Bias", min: 0, max: 0.25, step: 0.01, unit: "" },
      { id: "v_cmd", kind: "slider", label: "Linear Speed v", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "w_cmd", kind: "slider", label: "Turn Rate w", min: -1.5, max: 1.5, step: 0.1, unit: "rad/s" }
    ],
    faults: [
      { id: "imu_drift", label: "Zero-Cov IMU Error" },
      { id: "wheel_slip", label: "Marble Wheel Slip" }
    ],
    initialState: {
      ekf_enabled: false,
      sensor_noise: 0.10,
      odom_bias: 0.12,
      v_cmd: 0.35,
      w_cmd: 0.4,
      faults: { imu_drift: true, wheel_slip: false }
    },
    challenge: {
      label: "Enable EKF, clear IMU/slip faults, and keep noise R <= 0.05 with odom bias <= 0.04.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["imu_drift", "wheel_slip"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") and verify positive diagonal covariances." };
        if (!s.ekf_enabled) return { passed: false, hint: "Enable EKF to fuse wheel vx with IMU vyaw." };
        if (num(s.sensor_noise, 1) > 0.05) return { passed: false, hint: "Tune measurement noise R down to <= 0.05." };
        if (num(s.odom_bias, 1) > 0.04) return { passed: false, hint: "Keep wheel odom bias <= 0.04 so innovation stays bounded." };
        return { passed: true, hint: "PASS: Fused EKF heading shrinks slip drift by > 40% over raw odom." };
      }
    }
  };

  S.rob_ch08_l03 = {
    slug: "rob_ch08_l03",
    mode: "control_arena",
    title: "SLAM Toolbox & Occupancy Grid",
    subtitle: "Drive gently (<= 0.30 m/s) with dense scans and EKF so log-odds rays trace crisp walls and close loops.",
    config: { submode: "rover_arena", showEkf: true, showPath: true, focus: "slam" },
    controls: [
      { id: "lidar_rays", kind: "slider", label: "Scan Density", min: 8, max: 72, step: 4, unit: "" },
      { id: "ekf_enabled", kind: "toggle", label: "EKF Pose Prior" },
      { id: "sensor_noise", kind: "slider", label: "Scan Noise", min: 0, max: 0.2, step: 0.01, unit: "" },
      { id: "v_cmd", kind: "slider", label: "Mapping Speed v", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      {
        id: "nav_mode",
        kind: "select",
        label: "Loop Drive Mode",
        options: [
          { value: "manual", label: "Manual Loop" },
          { value: "astar", label: "Guided A*" },
          { value: "dock", label: "Slow Return" }
        ]
      }
    ],
    faults: [
      { id: "wheel_slip", label: "Slip Stretched Corridor" },
      { id: "stale_scan", label: "Dropped Scan Loop" }
    ],
    initialState: {
      lidar_rays: 16,
      ekf_enabled: false,
      sensor_noise: 0.09,
      v_cmd: 0.65,
      nav_mode: "manual",
      faults: { wheel_slip: true, stale_scan: false }
    },
    challenge: {
      label: "Clear SLAM faults, enable EKF, use >= 36 rays, noise <= 0.04, and map slowly at v <= 0.30 m/s.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["wheel_slip", "stale_scan"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") to prevent double-walled hallway ghosting." };
        if (!s.ekf_enabled) return { passed: false, hint: "Enable EKF Pose Prior for stable scan-to-scan alignment." };
        if (num(s.lidar_rays, 0) < 36) return { passed: false, hint: "Increase scan density to >= 36 rays for clean 0.05 m grid mapping." };
        if (num(s.sensor_noise, 1) > 0.04) return { passed: false, hint: "Lower scan noise to <= 0.04 for sharp occupancy walls." };
        if (num(s.v_cmd, 1) > 0.30) return { passed: false, hint: "Slow down to <= 0.30 m/s so scans overlap generously for loop closure." };
        return { passed: true, hint: "PASS: Single-wall occupancy map ready for Nav2 map_saver_cli." };
      }
    }
  };

  S.rob_ch08_l04 = {
    slug: "rob_ch08_l04",
    mode: "control_arena",
    title: "Nav2, AMCL, Costmaps & A* Planner",
    subtitle: "Plan collision-free center-hallway routes using A*, EKF localization, reliable QoS, and safe inflation clearance.",
    config: { submode: "rover_arena", showEkf: true, showPath: true, focus: "nav2" },
    controls: [
      {
        id: "nav_mode",
        kind: "select",
        label: "Planner Mode",
        options: [
          { value: "manual", label: "Manual" },
          { value: "astar", label: "Nav2 A* Plan" },
          { value: "dock", label: "Dock Controller" }
        ]
      },
      { id: "v_cmd", kind: "slider", label: "max_vel_x", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "lidar_rays", kind: "slider", label: "AMCL Scan Rays", min: 8, max: 72, step: 4, unit: "" },
      { id: "ekf_enabled", kind: "toggle", label: "AMCL + EKF TF" },
      { id: "qos_reliable", kind: "toggle", label: "Map TRANSIENT_LOCAL" },
      { id: "obstacle_btn", kind: "button", label: "Drop Test Obstacle" }
    ],
    faults: [
      { id: "obstacle_block", label: "Costmap Blocked" },
      { id: "stale_tf", label: "Stale map->odom TF" },
      { id: "qos_mismatch", label: "QoS Map Mismatch" }
    ],
    initialState: {
      nav_mode: "manual",
      v_cmd: 0.55,
      lidar_rays: 20,
      ekf_enabled: false,
      qos_reliable: false,
      faults: { obstacle_block: false, stale_tf: true, qos_mismatch: true }
    },
    challenge: {
      label: "Clear Nav2 faults, pick Nav2 A* mode, enable EKF and Map QoS, use >= 32 rays, and cap max_vel_x <= 0.35 m/s.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["obstacle_block", "stale_tf", "qos_mismatch"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + ") so AMCL and global costmap update cleanly." };
        if (s.nav_mode !== "astar") return { passed: false, hint: "Switch Planner Mode to Nav2 A* Plan." };
        if (!s.ekf_enabled) return { passed: false, hint: "Enable AMCL + EKF TF for continuous localization." };
        if (!s.qos_reliable) return { passed: false, hint: "Enable Map TRANSIENT_LOCAL QoS so late-joining planners receive /map." };
        if (num(s.lidar_rays, 0) < 32) return { passed: false, hint: "Set AMCL scan rays to >= 32 for tight particle convergence." };
        if (num(s.v_cmd, 1) > 0.35) return { passed: false, hint: "Cap max_vel_x at <= 0.35 m/s for first safe autonomous runs." };
        return { passed: true, hint: "PASS: Nav2 routes cleanly through hallway centers with safe margins." };
      }
    }
  };

  S.rob_ch08_l05 = {
    slug: "rob_ch08_l05",
    mode: "control_arena",
    title: "Dynamic Obstacles & Precision Dock",
    subtitle: "Clear phantom costmap shadows, escalate recovery calmly, and creep at slow docking speed into the charge bay.",
    config: { submode: "rover_arena", showDock: true, showPath: true, showEkf: true, focus: "dock" },
    controls: [
      {
        id: "nav_mode",
        kind: "select",
        label: "Approach Phase",
        options: [
          { value: "manual", label: "Manual" },
          { value: "astar", label: "Pre-Dock Transit" },
          { value: "dock", label: "Final Slow Dock" }
        ]
      },
      { id: "v_cmd", kind: "slider", label: "Approach Speed v", min: 0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "lidar_rays", kind: "slider", label: "Local Rays", min: 8, max: 72, step: 4, unit: "" },
      { id: "sensor_noise", kind: "slider", label: "Bay Marker Noise", min: 0, max: 0.2, step: 0.01, unit: "" },
      { id: "obstacle_btn", kind: "button", label: "Inject Passerby" }
    ],
    faults: [
      { id: "obstacle_block", label: "Passerby in Bay" },
      { id: "wheel_slip", label: "Dock Alignment Slip" }
    ],
    initialState: {
      nav_mode: "astar",
      v_cmd: 0.45,
      lidar_rays: 24,
      sensor_noise: 0.08,
      faults: { obstacle_block: true, wheel_slip: false }
    },
    challenge: {
      label: "Clear bay faults, switch to Final Slow Dock, creep v <= 0.15 m/s, >= 32 rays, and noise <= 0.04.",
      check: function (state) {
        var s = state || {};
        var f = s.faults || {};
        var bad = hasAnyFault(f, ["obstacle_block", "wheel_slip"]);
        if (bad) return { passed: false, hint: "Clear fault (" + bad + "); Wait -> Clear -> BackUp before retrying bay entry." };
        if (s.nav_mode !== "dock") return { passed: false, hint: "Switch Approach Phase to Final Slow Dock once staged 0.60 m out." };
        if (num(s.v_cmd, 1) > 0.15) return { passed: false, hint: "Slow final approach speed to <= 0.15 m/s (target ~0.07-0.08 m/s on metal pins)." };
        if (num(s.lidar_rays, 0) < 32) return { passed: false, hint: "Keep >= 32 local rays for raytrace clearing of passersby." };
        if (num(s.sensor_noise, 1) > 0.04) return { passed: false, hint: "Reduce bay marker noise to <= 0.04 for +-1 cm alignment." };
        return { passed: true, hint: "PASS: Smooth two-phase dock completed inside contact pin tolerances." };
      }
    }
  };
})();
