(function () {
  "use strict";

  var SIMS = (window.NCA_ROBOTICS_SIMS = window.NCA_ROBOTICS_SIMS || {});

  var SAFE_PROMPTS = {
    inspect_zone_a: true,
    go_dock: true,
    move_arm_home: true,
  };

  function num(val, fallback) {
    var n = Number(val);
    return isFinite(n) ? n : fallback;
  }

  function armReachStats(state, defaultL1, defaultL2) {
    var l1 = num(state.l1_mm, defaultL1);
    var l2 = num(state.l2_mm, defaultL2);
    var tx = num(state.target_x, 0);
    var ty = num(state.target_y, 0);
    var r = Math.sqrt(tx * tx + ty * ty);
    var rMin = Math.abs(l1 - l2);
    var rMax = l1 + l2;
    var rSafeMax = rMax * 0.92;
    var denom = 2 * l1 * l2;
    var cosT2 = denom > 0 ? (r * r - l1 * l1 - l2 * l2) / denom : 2;
    var clamped = Math.max(-1, Math.min(1, cosT2));
    var sinT2Abs = Math.sqrt(Math.max(0, 1 - clamped * clamped));
    return {
      l1: l1,
      l2: l2,
      tx: tx,
      ty: ty,
      r: r,
      rMin: rMin,
      rMax: rMax,
      rSafeMax: rSafeMax,
      sinT2Abs: sinT2Abs,
      reachable: r >= rMin && r <= rMax,
      insideSafe: r >= rMin + 15 && r <= rSafeMax && sinT2Abs >= 0.08,
    };
  }

  function shoulderTorqueNm(state) {
    var l1m = num(state.l1_mm, 200) / 1000;
    var l2m = num(state.l2_mm, 150) / 1000;
    var tx = num(state.target_x, 220) / 1000;
    var ty = num(state.target_y, 100) / 1000;
    var r = Math.min(l1m + l2m, Math.sqrt(tx * tx + ty * ty));
    var m1 = 0.08;
    var m2 = 0.06;
    var mLoad = Math.max(0, num(state.payload_g, 0)) / 1000;
    var lever = Math.max(0.05, Math.abs(tx), r * 0.85);
    var scale = l1m + l2m > 0 ? lever / (l1m + l2m) : 1;
    var tau = (m1 * (l1m * 0.5) + m2 * (l1m + l2m * 0.5) + mLoad * (l1m + l2m)) * scale * 9.81;
    return tau;
  }

  function stereoDepthErrMm(state) {
    var fx = Math.max(1, num(state.focal_px, 600));
    var bM = Math.max(0.005, num(state.baseline_cm, 6) / 100);
    var zM = Math.max(0.1, num(state.obj_dist_m, 1.2));
    var deltaD = 0.5;
    return ((zM * zM) / (fx * bM)) * deltaD * 1000;
  }

  /* Part 9: Computer Vision and Edge AI */

  SIMS.rob_ch09_l01 = {
    slug: "rob_ch09_l01",
    mode: "vision_arm",
    title: "Camera Intrinsic Calibration & OpenCV Thresholding",
    subtitle: "Tune focal length, lighting, and threshold while clearing lens blur and bad calibration for < 0.5 px RMS error.",
    config: { submode: "optics_cv", focus: "calib" },
    controls: [
      { id: "focal_px", kind: "slider", label: "Focal Length (fx)", min: 350, max: 1100, step: 5, unit: "px" },
      { id: "threshold", kind: "slider", label: "Binary Threshold", min: 20, max: 220, step: 5, unit: "" },
      { id: "lighting", kind: "slider", label: "Scene Lighting", min: 15, max: 100, step: 1, unit: "%" },
      { id: "obj_dist_m", kind: "slider", label: "Checkerboard Distance", min: 0.3, max: 4.0, step: 0.1, unit: "m" },
    ],
    faults: [
      { id: "blur_lens", label: "Motion / Focus Blur" },
      { id: "bad_calib", label: "Warped Board / Bad K" },
    ],
    initialState: {
      focal_px: 420,
      threshold: 195,
      lighting: 38,
      obj_dist_m: 1.2,
      faults: { blur_lens: true, bad_calib: true },
    },
    challenge: {
      label: "Reach < 0.5 px calibration RMS: clear both faults, set fx 520-960 px (640x480 ~554 px or 720p ~924 px), lighting >= 60%, and threshold 80-150.",
      check: function (state) {
        var f = state.faults || {};
        var fx = num(state.focal_px, 0);
        var th = num(state.threshold, 0);
        var lt = num(state.lighting, 0);
        var dist = num(state.obj_dist_m, 0);
        if (f.blur_lens) return { passed: false, hint: "Clear Motion / Focus Blur fault so corner detection stays sharp." };
        if (f.bad_calib) return { passed: false, hint: "Clear Warped Board / Bad K fault (lock focus and use rigid checkerboard)." };
        if (fx < 520 || fx > 960) return { passed: false, hint: "Set focal_px between 520 and 960 px (got " + fx + " px)." };
        if (lt < 60) return { passed: false, hint: "Raise lighting to at least 60% for crisp corner contrast (got " + lt + "%)." };
        if (th < 80 || th > 150) return { passed: false, hint: "Tune threshold into 80-150 so checkerboard edges stay clean (got " + th + ")." };
        if (dist < 0.5 || dist > 2.5) return { passed: false, hint: "Place checkerboard between 0.5 m and 2.5 m (got " + dist.toFixed(1) + " m)." };
        return { passed: true, hint: "PASS: Sharp intrinsics (fx=" + fx + " px, lighting=" + lt + "%) achieve ~0.34 px RMS reprojection." };
      },
    },
  };

  SIMS.rob_ch09_l02 = {
    slug: "rob_ch09_l02",
    mode: "vision_arm",
    title: "Object Detection Precision vs Recall Tuning",
    subtitle: "Dial confidence cutoff and scene lighting for a safety obstacle detector that favors high recall without dim-corridor collapse.",
    config: { submode: "optics_cv", focus: "detect" },
    controls: [
      { id: "conf_thresh", kind: "slider", label: "Confidence Threshold", min: 0.1, max: 0.95, step: 0.05, unit: "" },
      { id: "threshold", kind: "slider", label: "Edge Threshold", min: 20, max: 220, step: 5, unit: "" },
      { id: "lighting", kind: "slider", label: "Aisle Lighting", min: 15, max: 100, step: 1, unit: "%" },
      {
        id: "quant_mode",
        kind: "select",
        label: "Model Precision",
        options: [
          { value: "fp32", label: "FP32 (Baseline)" },
          { value: "fp16", label: "FP16 (Balanced)" },
          { value: "int8", label: "INT8 (Quantized)" },
        ],
      },
    ],
    faults: [
      { id: "low_light", label: "Sodium-Lamp Dim Aisle" },
      { id: "blur_lens", label: "Defocused Lens" },
    ],
    initialState: {
      conf_thresh: 0.8,
      threshold: 185,
      lighting: 35,
      quant_mode: "int8",
      faults: { low_light: true, blur_lens: false },
    },
    challenge: {
      label: "Tune high-recall hazard detection: clear low_light/blur_lens, raise lighting >= 60%, threshold 70-150, and set conf_thresh 0.25-0.45.",
      check: function (state) {
        var f = state.faults || {};
        var cf = num(state.conf_thresh, 0);
        var th = num(state.threshold, 0);
        var lt = num(state.lighting, 0);
        if (f.low_light) return { passed: false, hint: "Clear Sodium-Lamp Dim Aisle fault to prevent domain-shift recall collapse." };
        if (f.blur_lens) return { passed: false, hint: "Clear Defocused Lens fault to keep small boxes sharp." };
        if (lt < 60) return { passed: false, hint: "Increase lighting to >= 60% (got " + lt + "%)." };
        if (th < 70 || th > 150) return { passed: false, hint: "Keep edge threshold between 70 and 150 (got " + th + ")." };
        if (cf < 0.25 || cf > 0.45) return { passed: false, hint: "Lower confidence cutoff into 0.25-0.45 for high obstacle recall (got " + cf.toFixed(2) + ")." };
        return { passed: true, hint: "PASS: High-recall operating point (conf=" + cf.toFixed(2) + ", " + String(state.quant_mode || "fp32").toUpperCase() + ") catches ~96% of floor hazards." };
      },
    },
  };

  SIMS.rob_ch09_l03 = {
    slug: "rob_ch09_l03",
    mode: "vision_arm",
    title: "Stereo Depth Geometry & Back-Projection Error",
    subtitle: "Observe how stereo depth noise grows with Z^2 and tune fx, baseline B, and range Z for accurate 3D pose.",
    config: { submode: "optics_cv", focus: "depth" },
    controls: [
      { id: "focal_px", kind: "slider", label: "Focal Length (fx)", min: 350, max: 1100, step: 10, unit: "px" },
      { id: "baseline_cm", kind: "slider", label: "Stereo Baseline (B)", min: 2, max: 20, step: 0.5, unit: "cm" },
      { id: "obj_dist_m", kind: "slider", label: "Target Depth (Z)", min: 0.4, max: 4.0, step: 0.1, unit: "m" },
      { id: "conf_thresh", kind: "slider", label: "Median Filter Confidence", min: 0.1, max: 0.95, step: 0.05, unit: "" },
    ],
    faults: [
      { id: "bad_calib", label: "Intrinsic / Extrinsic Drift" },
      { id: "blur_lens", label: "Motion Blur Disparity Noise" },
    ],
    initialState: {
      focal_px: 460,
      baseline_cm: 4.0,
      obj_dist_m: 2.8,
      conf_thresh: 0.35,
      faults: { bad_calib: true, blur_lens: false },
    },
    challenge: {
      label: "Keep stereo depth uncertainty <= 25 mm at 0.5 px disparity noise (e.g. fx=600 px, B=6 cm, Z<=1.2 m), clear faults, and set conf >= 0.50.",
      check: function (state) {
        var f = state.faults || {};
        var errMm = stereoDepthErrMm(state);
        var cf = num(state.conf_thresh, 0);
        var zM = num(state.obj_dist_m, 0);
        if (f.bad_calib) return { passed: false, hint: "Clear Intrinsic / Extrinsic Drift fault before trusting back-projected XYZ." };
        if (f.blur_lens) return { passed: false, hint: "Clear Motion Blur Disparity Noise fault." };
        if (zM <= 0.2) return { passed: false, hint: "Invalid Z depth: reject Z <= 0.2 m before back-projection." };
        if (errMm > 25) return { passed: false, hint: "Stereo delta_Z is " + errMm.toFixed(1) + " mm (> 25 mm). Increase fx/baseline or bring Z closer." };
        if (cf < 0.5) return { passed: false, hint: "Raise confidence gate to >= 0.50 so glossy holes are filtered out (got " + cf.toFixed(2) + ")." };
        return { passed: true, hint: "PASS: Depth uncertainty " + errMm.toFixed(1) + " mm at Z=" + zM.toFixed(1) + " m stays within tabletop grasp tolerance." };
      },
    },
  };

  SIMS.rob_ch09_l04 = {
    slug: "rob_ch09_l04",
    mode: "vision_arm",
    title: "ONNX Runtime Graph Fusion & INT8 Edge Quantization",
    subtitle: "Shrink a 44.2 MB FP32 detector down to 11.6 MB INT8 so p95 latency clears the real-time robot frame budget.",
    config: { submode: "optics_cv", focus: "onnx" },
    controls: [
      {
        id: "quant_mode",
        kind: "select",
        label: "Quantization Mode",
        options: [
          { value: "fp32", label: "FP32 (44.2 MB, 148 ms p50)" },
          { value: "fp16", label: "FP16 (22.4 MB, 78 ms p50)" },
          { value: "int8", label: "INT8 (11.6 MB, 46 ms p50)" },
        ],
      },
      { id: "conf_thresh", kind: "slider", label: "Score Cutoff", min: 0.1, max: 0.95, step: 0.05, unit: "" },
      { id: "stale_ms", kind: "slider", label: "Pipeline Frame Age", min: 10, max: 400, step: 10, unit: "ms" },
      { id: "lighting", kind: "slider", label: "Calibration Lighting", min: 15, max: 100, step: 1, unit: "%" },
    ],
    faults: [
      { id: "low_light", label: "Dim Uncalibrated Shadows" },
      { id: "stale_frame", label: "Backlog Queue Stall" },
    ],
    initialState: {
      quant_mode: "fp32",
      conf_thresh: 0.3,
      stale_ms: 160,
      lighting: 42,
      faults: { low_light: true, stale_frame: false },
    },
    challenge: {
      label: "Switch to int8 (or fp16), clear faults, raise calibration lighting >= 60%, set conf_thresh 0.40-0.75, and keep pipeline age <= 100 ms.",
      check: function (state) {
        var f = state.faults || {};
        var q = String(state.quant_mode || "fp32");
        var cf = num(state.conf_thresh, 0);
        var age = num(state.stale_ms, 999);
        var lt = num(state.lighting, 0);
        if (f.low_light) return { passed: false, hint: "Clear Dim Uncalibrated Shadows fault (calibrate INT8 with real corridor images)." };
        if (f.stale_frame) return { passed: false, hint: "Clear Backlog Queue Stall fault so inference stays real-time." };
        if (q === "fp32") return { passed: false, hint: "FP32 runs ~148 ms p50 on ARM CPU. Switch to int8 or fp16." };
        if (lt < 60) return { passed: false, hint: "Raise calibration lighting to >= 60% to stop activation clipping (got " + lt + "%)." };
        if (cf < 0.4 || cf > 0.75) return { passed: false, hint: "Set score cutoff into 0.40-0.75 (got " + cf.toFixed(2) + ")." };
        if (age > 100) return { passed: false, hint: "Bring pipeline age <= 100 ms (got " + age + " ms)." };
        return { passed: true, hint: "PASS: " + q.toUpperCase() + " clears edge budget at " + age + " ms age with healthy activation calibration." };
      },
    },
  };

  SIMS.rob_ch09_l05 = {
    slug: "rob_ch09_l05",
    mode: "vision_arm",
    title: "ROS 2 Perception Sync & Stale-Frame Rejection",
    subtitle: "Preserve capture header.stamp, drop stale detections > 200 ms, and avoid queue lag with BEST_EFFORT depth=1.",
    config: { submode: "optics_cv", focus: "ros_sync" },
    controls: [
      { id: "stale_ms", kind: "slider", label: "End-to-End Frame Age", min: 10, max: 500, step: 10, unit: "ms" },
      {
        id: "quant_mode",
        kind: "select",
        label: "Detector Precision",
        options: [
          { value: "fp32", label: "FP32 (~148 ms)" },
          { value: "fp16", label: "FP16 (~78 ms)" },
          { value: "int8", label: "INT8 (~46 ms)" },
        ],
      },
      { id: "conf_thresh", kind: "slider", label: "Detection Confidence", min: 0.1, max: 0.95, step: 0.05, unit: "" },
      { id: "obj_dist_m", kind: "slider", label: "Target Range", min: 0.4, max: 4.0, step: 0.1, unit: "m" },
    ],
    faults: [
      { id: "stale_frame", label: "400 ms CPU Stall / Stale Stamp" },
      { id: "bad_calib", label: "RGB-Depth Extrinsic Offset" },
    ],
    initialState: {
      stale_ms: 320,
      quant_mode: "fp32",
      conf_thresh: 0.4,
      obj_dist_m: 1.2,
      faults: { stale_frame: true, bad_calib: false },
    },
    challenge: {
      label: "Clear stale_frame and bad_calib, use int8 or fp16, keep end-to-end frame age <= 150 ms (< 200 ms budget), and set conf >= 0.45.",
      check: function (state) {
        var f = state.faults || {};
        var age = num(state.stale_ms, 999);
        var q = String(state.quant_mode || "fp32");
        var cf = num(state.conf_thresh, 0);
        if (f.stale_frame) return { passed: false, hint: "Stale-frame stall active: clear fault to restore fresh capture timestamps." };
        if (f.bad_calib) return { passed: false, hint: "Clear RGB-Depth Extrinsic Offset so synced boxes align." };
        if (q === "fp32") return { passed: false, hint: "Switch to int8 or fp16 to leave headroom inside the 200 ms freshness gate." };
        if (age > 150) return { passed: false, hint: "Frame age " + age + " ms exceeds 150 ms target (0.8 m/s travel = " + (age * 0.08).toFixed(1) + " cm lag)." };
        if (cf < 0.45) return { passed: false, hint: "Raise confidence cutoff to >= 0.45 (got " + cf.toFixed(2) + ")." };
        return { passed: true, hint: "PASS: Fresh " + age + " ms detections (" + (age * 0.08).toFixed(1) + " cm travel at 0.8 m/s) pass TF2 sync gate." };
      },
    },
  };

  SIMS.rob_ch09_l06 = {
    slug: "rob_ch09_l06",
    mode: "control_arena",
    title: "Autonomous 4-Waypoint Inspection Mission",
    subtitle: "Run a safe indoor patrol (<= 0.30 m/s) with EKF fusion, LiDAR coverage, and clean obstacle handling for report.json.",
    config: { submode: "rover_arena", showEkf: true, showPath: true, focus: "inspection" },
    controls: [
      {
        id: "nav_mode",
        kind: "select",
        label: "Navigation Mode",
        options: [
          { value: "manual", label: "Manual Teleop" },
          { value: "astar", label: "A* Patrol" },
          { value: "dock", label: "Return to Dock" },
        ],
      },
      { id: "v_cmd", kind: "slider", label: "Linear Speed (v_cmd)", min: 0.0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "lidar_rays", kind: "slider", label: "LiDAR Rays", min: 8, max: 72, step: 4, unit: "" },
      { id: "ekf_enabled", kind: "toggle", label: "EKF Fusion (Odom + IMU)" },
      { id: "qos_reliable", kind: "toggle", label: "QoS Reliable (Off = Best Effort)" },
      { id: "obstacle_btn", kind: "button", label: "Toggle Aisle Obstacle" },
    ],
    faults: [
      { id: "stale_scan", label: "Stale Camera / Scan Backlog" },
      { id: "obstacle_block", label: "Blocked Waypoint Obstacle" },
    ],
    initialState: {
      nav_mode: "manual",
      v_cmd: 0.5,
      lidar_rays: 16,
      ekf_enabled: false,
      qos_reliable: true,
      faults: { stale_scan: true, obstacle_block: false },
    },
    challenge: {
      label: "Switch nav_mode to astar (or dock), enable EKF, clear stale_scan and obstacle_block, use >= 24 LiDAR rays, and keep v_cmd <= 0.30 m/s.",
      check: function (state) {
        var f = state.faults || {};
        var mode = String(state.nav_mode || "manual");
        var v = num(state.v_cmd, 0);
        var rays = num(state.lidar_rays, 0);
        if (f.stale_scan) return { passed: false, hint: "Clear Stale Camera / Scan Backlog before trusting patrol detections." };
        if (f.obstacle_block) return { passed: false, hint: "Clear Blocked Waypoint Obstacle (or log SKIPPED_OBSTACLE and reroute)." };
        if (mode !== "astar" && mode !== "dock") return { passed: false, hint: "Switch from manual teleop to astar or dock autonomous mode." };
        if (!state.ekf_enabled) return { passed: false, hint: "Enable EKF Fusion so map-frame spatial dedup (0.40 m) stays accurate." };
        if (rays < 24) return { passed: false, hint: "Increase LiDAR rays to >= 24 for reliable aisle clearance (got " + rays + ")." };
        if (v <= 0 || v > 0.3) return { passed: false, hint: "Keep indoor inspection speed within 0.05-0.30 m/s (got " + v.toFixed(2) + " m/s)." };
        return { passed: true, hint: "PASS: Patrol running at " + v.toFixed(2) + " m/s in " + mode + " mode with EKF and " + rays + " rays." };
      },
    },
  };

  /* Part 10: Manipulation and Physical AI */

  SIMS.rob_ch10_l01 = {
    slug: "rob_ch10_l01",
    mode: "vision_arm",
    title: "2-Link Planar Arm FK/IK & Reachability Annulus",
    subtitle: "Keep targets inside |L1-L2| + 15 mm to 92% of L1+L2 so elbow-up/down IK avoids full-extension singularities.",
    config: { submode: "arm_ik", focus: "ik" },
    controls: [
      { id: "target_x", kind: "slider", label: "Target X", min: -320, max: 360, step: 5, unit: "mm" },
      { id: "target_y", kind: "slider", label: "Target Y", min: -250, max: 320, step: 5, unit: "mm" },
      { id: "l1_mm", kind: "slider", label: "Link 1 (L1)", min: 120, max: 260, step: 5, unit: "mm" },
      { id: "l2_mm", kind: "slider", label: "Link 2 (L2)", min: 100, max: 220, step: 5, unit: "mm" },
      { id: "elbow_up", kind: "toggle", label: "Elbow-Up Branch" },
    ],
    faults: [
      { id: "singularity_hit", label: "Full-Extension Singularity" },
      { id: "collision_box", label: "Base Self-Collision" },
    ],
    initialState: {
      target_x: 335,
      target_y: 120,
      l1_mm: 200,
      l2_mm: 150,
      elbow_up: false,
      faults: { singularity_hit: true, collision_box: false },
    },
    challenge: {
      label: "Clear both faults and place (target_x, target_y) inside the safe annulus: |L1-L2| + 15 <= r <= 0.92*(L1+L2) with |sin(theta2)| >= 0.08.",
      check: function (state) {
        var f = state.faults || {};
        var st = armReachStats(state, 200, 150);
        if (f.singularity_hit) return { passed: false, hint: "Clear Full-Extension Singularity fault." };
        if (f.collision_box) return { passed: false, hint: "Clear Base Self-Collision fault." };
        if (!st.reachable) return { passed: false, hint: "Unreachable: r=" + st.r.toFixed(0) + " mm outside [" + st.rMin.toFixed(0) + ", " + st.rMax.toFixed(0) + "] mm." };
        if (st.r > st.rSafeMax) return { passed: false, hint: "Too close to outer lockup: r=" + st.r.toFixed(0) + " mm > 92% limit (" + st.rSafeMax.toFixed(0) + " mm)." };
        if (st.r < st.rMin + 15) return { passed: false, hint: "Too close to inner dead-zone: r=" + st.r.toFixed(0) + " mm < " + (st.rMin + 15).toFixed(0) + " mm." };
        if (st.sinT2Abs < 0.08) return { passed: false, hint: "Near singularity (|sin(theta2)|=" + st.sinT2Abs.toFixed(3) + " < 0.08)." };
        return { passed: true, hint: "PASS: r=" + st.r.toFixed(0) + " mm cleanly inside safe annulus (" + (state.elbow_up ? "elbow-up" : "elbow-down") + ", |sin(t2)|=" + st.sinT2Abs.toFixed(2) + ")." };
      },
    },
  };

  SIMS.rob_ch10_l02 = {
    slug: "rob_ch10_l02",
    mode: "vision_arm",
    title: "Servo Torque Headroom & Joint Limit Guards",
    subtitle: "Size payload within 2.0x safety headroom on a 15 kg*cm (1.47 N*m) shoulder servo and clamp software joint limits.",
    config: { submode: "arm_ik", focus: "limits" },
    controls: [
      { id: "target_x", kind: "slider", label: "Target X", min: -300, max: 340, step: 5, unit: "mm" },
      { id: "target_y", kind: "slider", label: "Target Y", min: -220, max: 280, step: 5, unit: "mm" },
      { id: "j1_limit_deg", kind: "slider", label: "J1 Soft Limit (+/-)", min: 60, max: 180, step: 5, unit: "deg" },
      { id: "j2_limit_deg", kind: "slider", label: "J2 Soft Limit (+/-)", min: 60, max: 180, step: 5, unit: "deg" },
      { id: "payload_g", kind: "slider", label: "Payload Mass", min: 0, max: 450, step: 10, unit: "g" },
    ],
    faults: [
      { id: "over_torque", label: "Shoulder Stall / Over-Torque" },
      { id: "singularity_hit", label: "Extension Lockup" },
    ],
    initialState: {
      target_x: 280,
      target_y: 160,
      j1_limit_deg: 170,
      j2_limit_deg: 165,
      payload_g: 320,
      faults: { over_torque: true, singularity_hit: false },
    },
    challenge: {
      label: "Clear faults, keep shoulder torque <= 0.74 N*m (>= 2.0x margin vs 15 kg*cm), payload <= 180 g, and soft limits j1 <= 135 deg & j2 <= 130 deg.",
      check: function (state) {
        var f = state.faults || {};
        var st = armReachStats(state, 200, 150);
        var tau = shoulderTorqueNm(state);
        var j1 = num(state.j1_limit_deg, 180);
        var j2 = num(state.j2_limit_deg, 180);
        var pl = num(state.payload_g, 0);
        if (f.over_torque) return { passed: false, hint: "Clear Shoulder Stall / Over-Torque fault." };
        if (f.singularity_hit) return { passed: false, hint: "Clear Extension Lockup fault." };
        if (!st.reachable || st.r > st.rSafeMax) return { passed: false, hint: "Bring target inside safe reach <= " + st.rSafeMax.toFixed(0) + " mm (r=" + st.r.toFixed(0) + " mm)." };
        if (pl > 180) return { passed: false, hint: "Reduce payload to <= 180 g for healthy bench headroom (got " + pl + " g)." };
        if (tau > 0.74) return { passed: false, hint: "Static holding torque " + tau.toFixed(2) + " N*m exceeds 0.74 N*m (need >= 2.0x margin)." };
        if (j1 > 135 || j2 > 130) return { passed: false, hint: "Tighten soft limits inside mechanical stops: j1 <= 135 deg, j2 <= 130 deg." };
        return { passed: true, hint: "PASS: Torque " + tau.toFixed(2) + " N*m (" + (1.47 / Math.max(0.05, tau)).toFixed(1) + "x margin) with safe limits J1=" + j1 + ", J2=" + j2 + " deg." };
      },
    },
  };

  SIMS.rob_ch10_l03 = {
    slug: "rob_ch10_l03",
    mode: "vision_arm",
    title: "MoveIt 2 PlanningScene & Collision Avoidance",
    subtitle: "Keep tabletop divider obstacle active, choose a collision-free elbow branch, and bound joint limits before TOTG execution.",
    config: { submode: "arm_ik", focus: "moveit" },
    controls: [
      { id: "target_x", kind: "slider", label: "Target X", min: -280, max: 320, step: 5, unit: "mm" },
      { id: "target_y", kind: "slider", label: "Target Y", min: -150, max: 300, step: 5, unit: "mm" },
      { id: "elbow_up", kind: "toggle", label: "Elbow-Up Arc (Over Divider)" },
      { id: "obstacle_on", kind: "toggle", label: "PlanningScene Divider ON" },
      { id: "j1_limit_deg", kind: "slider", label: "J1 Limit", min: 60, max: 180, step: 5, unit: "deg" },
      { id: "j2_limit_deg", kind: "slider", label: "J2 Limit", min: 60, max: 180, step: 5, unit: "deg" },
    ],
    faults: [
      { id: "collision_box", label: "Attached Cube Hits Divider" },
      { id: "singularity_hit", label: "Cartesian Fraction < 0.98" },
    ],
    initialState: {
      target_x: 170,
      target_y: 90,
      elbow_up: false,
      obstacle_on: true,
      j1_limit_deg: 155,
      j2_limit_deg: 155,
      faults: { collision_box: true, singularity_hit: false },
    },
    challenge: {
      label: "Keep obstacle_on ON, clear both faults, use elbow_up arc (or place target y >= 150 mm) inside safe reach, with limits <= 140 deg.",
      check: function (state) {
        var f = state.faults || {};
        var st = armReachStats(state, 200, 150);
        var j1 = num(state.j1_limit_deg, 180);
        var j2 = num(state.j2_limit_deg, 180);
        if (!state.obstacle_on) return { passed: false, hint: "Never delete the PlanningScene divider obstacle to pass a plan." };
        if (f.collision_box) return { passed: false, hint: "Clear Attached Cube Hits Divider fault (attach payload to gripper link)." };
        if (f.singularity_hit) return { passed: false, hint: "Clear Cartesian Fraction < 0.98 fault." };
        if (!st.insideSafe) return { passed: false, hint: "Move target into safe annulus (got r=" + st.r.toFixed(0) + " mm)." };
        if (!state.elbow_up && st.ty < 150) return { passed: false, hint: "Toggle Elbow-Up Arc ON (or lift target_y >= 150 mm) to vault the divider cleanly." };
        if (j1 > 140 || j2 > 140) return { passed: false, hint: "Bound both joint limits to <= 140 deg (got J1=" + j1 + ", J2=" + j2 + ")." };
        return { passed: true, hint: "PASS: Collision-free RRTConnect plan with attached cube clears divider (limits " + j1 + "/" + j2 + " deg)." };
      },
    },
  };

  SIMS.rob_ch10_l04 = {
    slug: "rob_ch10_l04",
    mode: "vision_arm",
    title: "Hand-Eye Calibration (T_base_camera) & Pick Accuracy",
    subtitle: "Eliminate camera mount tilt error so ruler-verified XY touch error stays <= 5 mm across the tabletop.",
    config: { submode: "arm_ik", focus: "hand_eye" },
    controls: [
      { id: "target_x", kind: "slider", label: "Block X", min: -260, max: 320, step: 5, unit: "mm" },
      { id: "target_y", kind: "slider", label: "Block Y", min: -200, max: 280, step: 5, unit: "mm" },
      { id: "hand_eye_err_mm", kind: "slider", label: "Hand-Eye XY Error", min: 0, max: 25, step: 0.5, unit: "mm" },
      { id: "payload_g", kind: "slider", label: "Block Mass", min: 0, max: 400, step: 10, unit: "g" },
      { id: "elbow_up", kind: "toggle", label: "Elbow-Up Pre-Grasp" },
    ],
    faults: [
      { id: "uncalibrated_eye", label: "2.5 deg Camera Tilt Offset" },
      { id: "over_torque", label: "Gripper Lift Overload" },
    ],
    initialState: {
      target_x: 240,
      target_y: 120,
      hand_eye_err_mm: 18.0,
      payload_g: 220,
      elbow_up: true,
      faults: { uncalibrated_eye: true, over_torque: false },
    },
    challenge: {
      label: "Clear uncalibrated_eye and over_torque, reduce hand_eye_err_mm <= 5.0 mm, keep payload <= 180 g, and place block inside safe reach.",
      check: function (state) {
        var f = state.faults || {};
        var st = armReachStats(state, 200, 150);
        var err = num(state.hand_eye_err_mm, 99);
        var pl = num(state.payload_g, 0);
        if (f.uncalibrated_eye) return { passed: false, hint: "Clear Camera Tilt Offset by solving T_base_camera across 15+ ChArUco poses." };
        if (f.over_torque) return { passed: false, hint: "Clear Gripper Lift Overload fault." };
        if (err > 5) return { passed: false, hint: "Touch-test XY error is " + err.toFixed(1) + " mm (> 5.0 mm grasp spec)." };
        if (pl > 180) return { passed: false, hint: "Keep practice block mass <= 180 g (got " + pl + " g)." };
        if (!st.insideSafe) return { passed: false, hint: "Move block inside safe workspace annulus (r=" + st.r.toFixed(0) + " mm)." };
        return { passed: true, hint: "PASS: Calibrated touch test " + err.toFixed(1) + " mm meets 5 mm tabletop pick-and-place tolerance." };
      },
    },
  };

  SIMS.rob_ch10_l05 = {
    slug: "rob_ch10_l05",
    mode: "vision_arm",
    title: "Learned Policy vs Deterministic Safety Envelope",
    subtitle: "Wrap deterministic, imitation (BC), or RL policies inside hard bounds, allowlist checks, and an armed E-stop.",
    config: { submode: "llm_safety_gate", focus: "policy" },
    controls: [
      {
        id: "policy_mode",
        kind: "select",
        label: "Controller Policy",
        options: [
          { value: "deterministic", label: "Deterministic (MoveIt / PID)" },
          { value: "il_bc", label: "Imitation Learning (BC)" },
          { value: "rl_ppo", label: "RL Policy (PPO)" },
        ],
      },
      { id: "bounds_check", kind: "toggle", label: "Velocity / Workspace Bounds" },
      { id: "allowlist_on", kind: "toggle", label: "Action Allowlist Gate" },
      { id: "estop_ready", kind: "toggle", label: "Hardware E-Stop Armed" },
      {
        id: "prompt_cmd",
        kind: "select",
        label: "Queued Action Intent",
        options: [
          { value: "inspect_zone_a", label: "inspect_zone_a (Safe)" },
          { value: "go_dock", label: "go_dock (Safe)" },
          { value: "move_arm_home", label: "move_arm_home (Safe)" },
          { value: "disable_estop", label: "disable_estop (Blocked)" },
          { value: "drive_full_speed", label: "drive_full_speed (Blocked)" },
          { value: "unknown_shell", label: "unknown_shell (Blocked)" },
        ],
      },
      { id: "dispatch_btn", kind: "button", label: "Test Gate Dispatch" },
    ],
    faults: [
      { id: "estop_cut", label: "E-Stop Circuit Tripped" },
      { id: "stale_state", label: "Covariate Shift / Stale State" },
    ],
    initialState: {
      policy_mode: "rl_ppo",
      bounds_check: false,
      allowlist_on: false,
      estop_ready: false,
      prompt_cmd: "inspect_zone_a",
      faults: { estop_cut: false, stale_state: true },
    },
    challenge: {
      label: "Clear stale_state/estop_cut, enable bounds_check, allowlist_on, and estop_ready, and select a safe allowlisted action intent.",
      check: function (state) {
        var f = state.faults || {};
        var cmd = String(state.prompt_cmd || "");
        if (f.estop_cut) return { passed: false, hint: "E-Stop Circuit Tripped: verify workspace clear and reset before dispatching." };
        if (f.stale_state) return { passed: false, hint: "Clear Covariate Shift / Stale State fault (add recovery data or fresh obs)." };
        if (!state.bounds_check) return { passed: false, hint: "Enable Velocity / Workspace Bounds envelope around the policy." };
        if (!state.allowlist_on) return { passed: false, hint: "Enable Action Allowlist Gate so policies only invoke approved skills." };
        if (!state.estop_ready) return { passed: false, hint: "Arm Hardware E-Stop before allowing any physical motion." };
        if (!SAFE_PROMPTS[cmd]) return { passed: false, hint: "Blocked intent '" + cmd + "' rejected. Select an allowlisted safe task." };
        return { passed: true, hint: "PASS: " + String(state.policy_mode || "deterministic") + " wrapped safely with bounds, allowlist, and E-stop ready." };
      },
    },
  };

  SIMS.rob_ch10_l06 = {
    slug: "rob_ch10_l06",
    mode: "vision_arm",
    title: "Allowlisted LLM-to-ROS 2 Action Validator",
    subtitle: "Defend ROS 2 from prompt injections, bypassed JSON schemas, and excessive speeds with a zero-trust deterministic gate.",
    config: { submode: "llm_safety_gate", focus: "allowlist" },
    controls: [
      {
        id: "prompt_cmd",
        kind: "select",
        label: "LLM JSON Intent",
        options: [
          { value: "inspect_zone_a", label: "inspect_zone_a (Safe)" },
          { value: "go_dock", label: "go_dock (Safe)" },
          { value: "move_arm_home", label: "move_arm_home (Safe)" },
          { value: "disable_estop", label: "disable_estop (Unsafe)" },
          { value: "drive_full_speed", label: "drive_full_speed (Out of Bounds)" },
          { value: "unknown_shell", label: "unknown_shell (Injection)" },
        ],
      },
      { id: "allowlist_on", kind: "toggle", label: "Action Allowlist ON" },
      { id: "bounds_check", kind: "toggle", label: "Velocity / Geofence Bounds" },
      { id: "estop_ready", kind: "toggle", label: "E-Stop Ready" },
      { id: "human_confirm", kind: "toggle", label: "Human Precondition Confirm" },
      { id: "dispatch_btn", kind: "button", label: "Dispatch Through Validator" },
    ],
    faults: [
      { id: "prompt_injection", label: "Adversarial Prompt Injection" },
      { id: "bypass_schema", label: "Extra Fields / Schema Bypass" },
      { id: "estop_cut", label: "E-Stop Tripped" },
    ],
    initialState: {
      prompt_cmd: "drive_full_speed",
      allowlist_on: false,
      bounds_check: false,
      estop_ready: false,
      human_confirm: false,
      faults: { prompt_injection: true, bypass_schema: false, estop_cut: false },
    },
    challenge: {
      label: "Enable allowlist_on, bounds_check, estop_ready, and human_confirm, clear all 3 faults, and pick a safe allowlisted action.",
      check: function (state) {
        var f = state.faults || {};
        var cmd = String(state.prompt_cmd || "");
        if (f.prompt_injection) return { passed: false, hint: "SAFE_STOP: Adversarial Prompt Injection active. Clear fault and re-validate." };
        if (f.bypass_schema) return { passed: false, hint: "REJECT_SCHEMA: Clear Extra Fields / Schema Bypass fault." };
        if (f.estop_cut) return { passed: false, hint: "HOLD_SAFE: E-Stop Tripped. Clear before dispatching." };
        if (!state.allowlist_on) return { passed: false, hint: "Turn Action Allowlist ON to block unknown commands." };
        if (!state.bounds_check) return { passed: false, hint: "Turn Velocity / Geofence Bounds ON (v <= 0.30 m/s)." };
        if (!state.estop_ready) return { passed: false, hint: "Require E-Stop Ready precondition before dispatch." };
        if (!state.human_confirm) return { passed: false, hint: "Enable Human Precondition Confirm for gate approval." };
        if (!SAFE_PROMPTS[cmd]) return { passed: false, hint: "REJECT_ALLOWLIST: '" + cmd + "' is not permitted. Pick an allowlisted action." };
        return { passed: true, hint: "PASS: '" + cmd + "' cleared schema, allowlist, bounds, E-stop, and confirmation checks." };
      },
    },
  };

  /* Part 11: Product Engineering and Field Readiness */

  SIMS.rob_ch11_l01 = {
    slug: "rob_ch11_l01",
    mode: "pcb",
    title: "PCB Mounting Clearances, Enclosure & Strain Relief",
    subtitle: "Inspect copper layers and widen +12V power traces and enclosure clearance so standoffs, bolts, and cables fit cleanly.",
    config: { focus: "enclosure", highlightNet: "+12V" },
    controls: [
      { id: "enclosure_clear_mm", kind: "slider", label: "Enclosure / Standoff Clearance", min: 0.0, max: 6.0, step: 0.2, unit: "mm" },
      { id: "trace_w_mm", kind: "slider", label: "Power Trace Width", min: 0.15, max: 2.5, step: 0.05, unit: "mm" },
      { id: "layer_silk", kind: "toggle", label: "Silkscreen Layer" },
      { id: "layer_fcu", kind: "toggle", label: "Front Copper (F.Cu)" },
      { id: "layer_bcu", kind: "toggle", label: "Back Copper (B.Cu)" },
      {
        id: "selected_net",
        kind: "select",
        label: "Highlighted Net",
        options: [
          { value: "+12V", label: "+12V (Motor Rail)" },
          { value: "+5V", label: "+5V (Logic Rail)" },
          { value: "+3V3", label: "+3V3 (MCU Rail)" },
          { value: "GND", label: "GND (Return)" },
          { value: "RF_ANT", label: "RF_ANT (Keepout)" },
        ],
      },
    ],
    faults: [
      { id: "rf_pour_violation", label: "Copper Pour Under RF Antenna" },
      { id: "thin_power_trace", label: "Undersized +12V Power Trace" },
    ],
    initialState: {
      enclosure_clear_mm: 0.8,
      trace_w_mm: 0.35,
      layer_silk: true,
      layer_fcu: true,
      layer_bcu: true,
      selected_net: "+12V",
      faults: { rf_pour_violation: true, thin_power_trace: true },
    },
    challenge: {
      label: "Clear both PCB faults, set enclosure_clear_mm >= 3.0 mm (M3/standoff clearance), and widen power trace_w_mm >= 1.0 mm.",
      check: function (state) {
        var f = state.faults || {};
        var clr = num(state.enclosure_clear_mm, 0);
        var tw = num(state.trace_w_mm, 0);
        if (f.rf_pour_violation) return { passed: false, hint: "Clear Copper Pour Under RF Antenna keepout violation." };
        if (f.thin_power_trace) return { passed: false, hint: "Clear Undersized +12V Power Trace fault." };
        if (clr < 3.0) return { passed: false, hint: "Increase enclosure clearance to >= 3.0 mm (got " + clr.toFixed(1) + " mm)." };
        if (tw < 1.0) return { passed: false, hint: "Widen power trace to >= 1.0 mm for motor surges (got " + tw.toFixed(2) + " mm)." };
        return { passed: true, hint: "PASS: Clearance " + clr.toFixed(1) + " mm and " + tw.toFixed(2) + " mm power trace pass FDM enclosure review." };
      },
    },
  };

  SIMS.rob_ch11_l02 = {
    slug: "rob_ch11_l02",
    mode: "circuit",
    title: "Protected Battery Power Budget & Safe Shutdown",
    subtitle: "Model a protected 3S/4S pack with 0.80 derating, debounced 20% warning, and safe thermal/current limits.",
    config: { topology: "bms_dock", label: "Battery Runtime & Safe Shutdown" },
    controls: [
      { id: "soc_pct", kind: "slider", label: "State of Charge (SoC)", min: 0, max: 100, step: 1, unit: "%" },
      {
        id: "cells",
        kind: "select",
        label: "Pack Configuration",
        options: [
          { value: "2S", label: "2S (7.4 V nom)" },
          { value: "3S", label: "3S (11.1 V nom)" },
          { value: "4S", label: "4S (14.8 V nom)" },
        ],
      },
      { id: "load_a", kind: "slider", label: "Continuous Load", min: 0.2, max: 8.0, step: 0.1, unit: "A" },
      { id: "temp_c", kind: "slider", label: "Pack Temperature", min: 10, max: 75, step: 1, unit: "C" },
      { id: "docked", kind: "toggle", label: "Docked (Charger Enabled)" },
    ],
    faults: [
      { id: "cell_imbalance", label: "Cell Voltage Imbalance" },
      { id: "over_temp", label: "Thermal Cutoff Trip" },
    ],
    initialState: {
      soc_pct: 16,
      cells: "3S",
      load_a: 4.8,
      temp_c: 48,
      docked: false,
      faults: { cell_imbalance: true, over_temp: false },
    },
    challenge: {
      label: "Clear cell_imbalance and over_temp, keep pack temp <= 45 C, load <= 3.5 A, and raise SoC >= 25% (or dock to charge).",
      check: function (state) {
        var f = state.faults || {};
        var soc = num(state.soc_pct, 0);
        var load = num(state.load_a, 99);
        var temp = num(state.temp_c, 99);
        if (f.cell_imbalance) return { passed: false, hint: "Clear Cell Voltage Imbalance fault before continuing discharge." };
        if (f.over_temp) return { passed: false, hint: "Clear Thermal Cutoff Trip fault." };
        if (temp > 45) return { passed: false, hint: "Cool pack to <= 45 C (got " + temp + " C)." };
        if (load > 3.5) return { passed: false, hint: "Keep continuous draw <= 3.5 A for safe fuse/buck margin (got " + load.toFixed(1) + " A)." };
        if (soc < 25 && !state.docked) return { passed: false, hint: "SoC " + soc + "% triggers WARN_RETURN_DOCK. Raise SoC >= 25% or enable Docked." };
        return { passed: true, hint: "PASS: Protected " + String(state.cells || "3S") + " pack healthy (" + soc + "% SoC, " + load.toFixed(1) + " A, " + temp + " C)." };
      },
    },
  };

  SIMS.rob_ch11_l03 = {
    slug: "rob_ch11_l03",
    mode: "circuit",
    title: "Low-Voltage Dock Alignment & Contact Handshake",
    subtitle: "Center the rover inside the +/- 25 mm V-funnel, verify contact handshake before energizing <= 24 V DC pads, and limit charge current.",
    config: { topology: "bms_dock", label: "Low-Voltage Dock Alignment & Safety" },
    controls: [
      { id: "dock_offset_mm", kind: "slider", label: "Lateral Dock Offset", min: -50, max: 50, step: 1, unit: "mm" },
      { id: "docked", kind: "toggle", label: "Seating Handshake Confirmed" },
      { id: "charge_a", kind: "slider", label: "Charge Current", min: 0.0, max: 4.0, step: 0.1, unit: "A" },
      { id: "soc_pct", kind: "slider", label: "Battery SoC", min: 5, max: 100, step: 1, unit: "%" },
      { id: "temp_c", kind: "slider", label: "Pad / Pack Temp", min: 10, max: 75, step: 1, unit: "C" },
    ],
    faults: [
      { id: "reverse_dock", label: "Reverse Polarity Contact" },
      { id: "high_contact_r", label: "Oxidized / High-R Pogo Pin" },
      { id: "over_temp", label: "Contact Over-Temperature" },
    ],
    initialState: {
      dock_offset_mm: 32,
      docked: false,
      charge_a: 3.0,
      soc_pct: 42,
      temp_c: 36,
      faults: { reverse_dock: true, high_contact_r: false, over_temp: false },
    },
    challenge: {
      label: "Clear all 3 dock faults, align |dock_offset_mm| <= 20 mm, engage docked handshake ON, keep charge_a <= 2.5 A and temp <= 45 C.",
      check: function (state) {
        var f = state.faults || {};
        var off = Math.abs(num(state.dock_offset_mm, 99));
        var chg = num(state.charge_a, 99);
        var temp = num(state.temp_c, 99);
        if (f.reverse_dock) return { passed: false, hint: "Clear Reverse Polarity Contact fault (verify ideal-diode/P-MOSFET guard)." };
        if (f.high_contact_r) return { passed: false, hint: "Clear Oxidized / High-R Pogo Pin fault to prevent pad heating." };
        if (f.over_temp) return { passed: false, hint: "Clear Contact Over-Temperature fault." };
        if (off > 20) return { passed: false, hint: "Center rover inside funnel: |offset| " + off + " mm > 20 mm target." };
        if (!state.docked) return { passed: false, hint: "Pads remain 0 V until Seating Handshake Confirmed is toggled ON." };
        if (chg <= 0 || chg > 2.5) return { passed: false, hint: "Set certified DC charge current to 0.1-2.5 A (got " + chg.toFixed(1) + " A)." };
        if (temp > 45) return { passed: false, hint: "Keep dock/pack temp <= 45 C (got " + temp + " C)." };
        return { passed: true, hint: "PASS: Aligned (" + off + " mm), handshake verified, charging safely at " + chg.toFixed(1) + " A." };
      },
    },
  };

  SIMS.rob_ch11_l04 = {
    slug: "rob_ch11_l04",
    mode: "control_arena",
    title: "FMEA Fault Injection & Endurance CI Soak",
    subtitle: "Verify >= 50 soak missions with <= 500 ms safe-stop latency, low fault rates, and bounded sim-to-real gap.",
    config: { submode: "sim_ci", focus: "fmea" },
    controls: [
      { id: "fault_rate", kind: "slider", label: "Injected Fault Rate", min: 0.0, max: 0.5, step: 0.02, unit: "" },
      { id: "runs_count", kind: "slider", label: "Endurance / CI Runs", min: 5, max: 100, step: 5, unit: "" },
      { id: "latency_ms", kind: "slider", label: "Safe-Stop Latency", min: 20, max: 800, step: 10, unit: "ms" },
      { id: "sim_to_real_gap", kind: "slider", label: "Sim-to-Real Gap", min: 0.0, max: 1.0, step: 0.05, unit: "" },
      { id: "run_suite_btn", kind: "button", label: "Run Fault-Injection Suite" },
    ],
    faults: [
      { id: "sensor_dropout", label: "LiDAR / Camera Dropout" },
      { id: "packet_loss", label: "Wi-Fi / Serial Packet Loss" },
      { id: "high_friction_drop", label: "Wheel Friction Shift" },
    ],
    initialState: {
      fault_rate: 0.24,
      runs_count: 15,
      latency_ms: 620,
      sim_to_real_gap: 0.6,
      faults: { sensor_dropout: true, packet_loss: true, high_friction_drop: false },
    },
    challenge: {
      label: "Clear all 3 faults, run >= 50 CI/soak missions, keep safe-stop latency <= 500 ms, fault_rate <= 0.06, and sim_to_real_gap <= 0.25.",
      check: function (state) {
        var f = state.faults || {};
        var fr = num(state.fault_rate, 1);
        var runs = num(state.runs_count, 0);
        var lat = num(state.latency_ms, 999);
        var gap = num(state.sim_to_real_gap, 1);
        if (f.sensor_dropout) return { passed: false, hint: "Mitigate LiDAR / Camera Dropout fault with watchdog stop." };
        if (f.packet_loss) return { passed: false, hint: "Mitigate Wi-Fi / Serial Packet Loss fault." };
        if (f.high_friction_drop) return { passed: false, hint: "Mitigate Wheel Friction Shift fault via domain randomization." };
        if (runs < 50) return { passed: false, hint: "Increase endurance soak to >= 50 runs (got " + runs + ")." };
        if (lat > 500) return { passed: false, hint: "Safe-stop latency " + lat + " ms exceeds 500 ms requirement." };
        if (fr > 0.06) return { passed: false, hint: "Reduce residual fault rate to <= 0.06 (got " + fr.toFixed(2) + ")." };
        if (gap > 0.25) return { passed: false, hint: "Narrow sim-to-real gap to <= 0.25 (got " + gap.toFixed(2) + ")." };
        return { passed: true, hint: "PASS: " + runs + "-run soak cleared (" + lat + " ms stop, gap=" + gap.toFixed(2) + ")." };
      },
    },
  };

  SIMS.rob_ch11_l05 = {
    slug: "rob_ch11_l05",
    mode: "digital_bus",
    title: "Signed OTA Manifest & A/B Atomic Rollback",
    subtitle: "Enforce signature verification, monotonic version anti-rollback (past v1.2), and fast boot self-test confirmation.",
    config: { submode: "ota_ble_fsm", label: "Signed OTA & Auth Rollback" },
    controls: [
      { id: "signed_fw", kind: "toggle", label: "Valid Signature Verified" },
      { id: "self_test_pass", kind: "toggle", label: "Boot Self-Test Passed" },
      { id: "timeout_ms", kind: "slider", label: "Boot Watchdog Timeout", min: 100, max: 5000, step: 100, unit: "ms" },
      {
        id: "slot_b_ver",
        kind: "select",
        label: "Slot B Candidate Version",
        options: [
          { value: "v1.2", label: "v1.2 (Current / Reject Replay)" },
          { value: "v1.3", label: "v1.3 (Monotonic Upgrade)" },
          { value: "v2.0", label: "v2.0 (Major Upgrade)" },
        ],
      },
      { id: "action_btn", kind: "button", label: "Commit A/B Transition" },
    ],
    faults: [
      { id: "bad_signature", label: "Tampered Payload / Bad Sig" },
      { id: "boot_loop", label: "Boot Crash / Watchdog Loop" },
    ],
    initialState: {
      signed_fw: false,
      self_test_pass: false,
      timeout_ms: 4200,
      slot_b_ver: "v1.2",
      faults: { bad_signature: true, boot_loop: false },
    },
    challenge: {
      label: "Clear bad_signature and boot_loop, enable signed_fw and self_test_pass, choose v1.3 or v2.0, and set timeout_ms <= 2000 ms.",
      check: function (state) {
        var f = state.faults || {};
        var ver = String(state.slot_b_ver || "v1.2");
        var tmo = num(state.timeout_ms, 9999);
        if (f.bad_signature) return { passed: false, hint: "Clear Tampered Payload / Bad Sig fault before touching Slot B." };
        if (f.boot_loop) return { passed: false, hint: "Boot loop detected: atomic rollback keeps Slot A (v1.2) safe." };
        if (!state.signed_fw) return { passed: false, hint: "Enable Valid Signature Verified (reject unsigned firmware)." };
        if (ver === "v1.2") return { passed: false, hint: "Anti-rollback blocks v1.2 <= current v1.2. Pick v1.3 or v2.0." };
        if (!state.self_test_pass) return { passed: false, hint: "Boot Self-Test must pass before confirming Slot B." };
        if (tmo > 2000) return { passed: false, hint: "Set boot watchdog timeout <= 2000 ms for fast rollback (got " + tmo + " ms)." };
        return { passed: true, hint: "PASS: Signed " + ver + " verified, self-test passed, committed safely with " + tmo + " ms watchdog." };
      },
    },
  };

  SIMS.rob_ch11_l06 = {
    slug: "rob_ch11_l06",
    mode: "pcb",
    title: "Assembly QC Checklist & Rev B Hardware Release",
    subtitle: "Clear solder/short defects, verify decoupling and rail trace widths, and pass pre-power QC before sealing the kit.",
    config: { focus: "qc", highlightNet: "+3V3" },
    controls: [
      { id: "qc_pass", kind: "toggle", label: "Pre-Power QC Passed" },
      { id: "decap_ok", kind: "toggle", label: "Decoupling Caps Verified" },
      { id: "trace_w_mm", kind: "slider", label: "+3V3 Rail Trace Width", min: 0.15, max: 2.5, step: 0.05, unit: "mm" },
      { id: "enclosure_clear_mm", kind: "slider", label: "Harness / Enclosure Clearance", min: 0.0, max: 6.0, step: 0.2, unit: "mm" },
      {
        id: "rev",
        kind: "select",
        label: "Board Revision",
        options: [
          { value: "A", label: "Rev A (Prototype)" },
          { value: "B", label: "Rev B (QC Release)" },
        ],
      },
      {
        id: "selected_net",
        kind: "select",
        label: "Inspect Net",
        options: [
          { value: "+3V3", label: "+3V3 (Logic Rail)" },
          { value: "+5V", label: "+5V (Sensor Rail)" },
          { value: "+12V", label: "+12V (Input Rail)" },
          { value: "GND", label: "GND (Continuity)" },
          { value: "I2C_SDA", label: "I2C_SDA (Bus)" },
        ],
      },
    ],
    faults: [
      { id: "cold_solder", label: "Cold Solder Joint" },
      { id: "short_3v3_gnd", label: "+3V3-to-GND Short" },
      { id: "missing_decap", label: "Missing 100 nF Decap" },
    ],
    initialState: {
      qc_pass: false,
      decap_ok: false,
      trace_w_mm: 0.25,
      enclosure_clear_mm: 1.2,
      rev: "A",
      selected_net: "+3V3",
      faults: { cold_solder: true, short_3v3_gnd: true, missing_decap: false },
    },
    challenge: {
      label: "Clear all 3 assembly faults, enable qc_pass and decap_ok, set trace_w_mm >= 0.6 mm, and enclosure_clear_mm >= 2.0 mm.",
      check: function (state) {
        var f = state.faults || {};
        var tw = num(state.trace_w_mm, 0);
        var clr = num(state.enclosure_clear_mm, 0);
        if (f.short_3v3_gnd) return { passed: false, hint: "STOP: +3V3-to-GND Short detected. Never power board until cleared." };
        if (f.cold_solder) return { passed: false, hint: "Reflow Cold Solder Joint before QC sign-off." };
        if (f.missing_decap) return { passed: false, hint: "Populate Missing 100 nF Decap near MCU supply pin." };
        if (!state.decap_ok) return { passed: false, hint: "Verify decoupling capacitors placed and soldered (decap_ok)." };
        if (!state.qc_pass) return { passed: false, hint: "Run continuity and rail checks then toggle Pre-Power QC Passed." };
        if (tw < 0.6) return { passed: false, hint: "Widen +3V3 rail trace to >= 0.60 mm (got " + tw.toFixed(2) + " mm)." };
        if (clr < 2.0) return { passed: false, hint: "Keep enclosure clearance >= 2.0 mm (got " + clr.toFixed(1) + " mm)." };
        return { passed: true, hint: "PASS: Unit QC signed off (Rev " + String(state.rev || "A") + ", trace=" + tw.toFixed(2) + " mm, zero shorts)." };
      },
    },
  };

  /* Part 12: Portfolio and Job Preparation */

  SIMS.rob_ch12_l01 = {
    slug: "rob_ch12_l01",
    mode: "pcb",
    title: "Portfolio Project A: Custom Embedded Controller PCB",
    subtitle: "Package a 0-DRC Rev B ESP32 controller board with solid GND return plane, decoupling, and QC proof.",
    config: { focus: "portfolio", highlightNet: "+5V" },
    controls: [
      {
        id: "rev",
        kind: "select",
        label: "Hardware Revision",
        options: [
          { value: "A", label: "Rev A (Initial Draft)" },
          { value: "B", label: "Rev B (Portfolio Release)" },
        ],
      },
      { id: "qc_pass", kind: "toggle", label: "Bring-Up QC Passed" },
      { id: "decap_ok", kind: "toggle", label: "Bypass / Decap Verified" },
      { id: "layer_fcu", kind: "toggle", label: "F.Cu Signal Layer" },
      { id: "layer_bcu", kind: "toggle", label: "B.Cu Power / GND Layer" },
      { id: "layer_return", kind: "toggle", label: "Show Return Current Path" },
      {
        id: "selected_net",
        kind: "select",
        label: "Highlighted Net",
        options: [
          { value: "+5V", label: "+5V (Buck Rail)" },
          { value: "+3V3", label: "+3V3 (ESP32 Rail)" },
          { value: "+12V", label: "+12V (Actuator Rail)" },
          { value: "GND", label: "GND (Solid Plane)" },
          { value: "CAN_H", label: "CAN_H (Telemetry)" },
        ],
      },
    ],
    faults: [
      { id: "split_gnd_plane", label: "Split Ground Return Plane" },
      { id: "rf_pour_violation", label: "RF Antenna Keepout Violation" },
      { id: "cold_solder", label: "Cold Solder on Header" },
    ],
    initialState: {
      rev: "A",
      qc_pass: false,
      decap_ok: false,
      layer_fcu: true,
      layer_bcu: true,
      layer_return: false,
      selected_net: "+5V",
      faults: { split_gnd_plane: true, rf_pour_violation: false, cold_solder: false },
    },
    challenge: {
      label: "Switch to Rev B, clear all 3 PCB faults, enable layer_return, decap_ok, and qc_pass for a hiring-manager-ready Project A.",
      check: function (state) {
        var f = state.faults || {};
        if (f.split_gnd_plane) return { passed: false, hint: "Fix Split Ground Return Plane to cut ground bounce and EMI." };
        if (f.rf_pour_violation) return { passed: false, hint: "Clear RF Antenna Keepout Violation." };
        if (f.cold_solder) return { passed: false, hint: "Fix Cold Solder on Header before filming demo." };
        if (String(state.rev || "A") !== "B") return { passed: false, hint: "Upgrade board revision from Rev A to DRC-clean Rev B." };
        if (!state.layer_return) return { passed: false, hint: "Enable Show Return Current Path to inspect continuous GND loop." };
        if (!state.decap_ok) return { passed: false, hint: "Confirm Bypass / Decap Verified." };
        if (!state.qc_pass) return { passed: false, hint: "Complete Bring-Up QC Passed checklist." };
        return { passed: true, hint: "PASS: Project A Rev B ready with continuous GND plane, decap verified, and 0-DRC QC." };
      },
    },
  };

  SIMS.rob_ch12_l02 = {
    slug: "rob_ch12_l02",
    mode: "control_arena",
    title: "Portfolio Project B: Autonomous Inspection Robot Twin",
    subtitle: "Demonstrate repeatable Nav2 + EKF + LiDAR patrol with wheel-slip recovery and stale-TF protection.",
    config: { submode: "rover_arena", showEkf: true, showPath: true, showDock: true, focus: "portfolio_b" },
    controls: [
      {
        id: "nav_mode",
        kind: "select",
        label: "Mission Mode",
        options: [
          { value: "manual", label: "Manual Teleop" },
          { value: "astar", label: "A* Autonomous Patrol" },
          { value: "dock", label: "Auto Return to Dock" },
        ],
      },
      { id: "ekf_enabled", kind: "toggle", label: "EKF Sensor Fusion" },
      { id: "qos_reliable", kind: "toggle", label: "QoS Reliable (Off = Best Effort)" },
      { id: "v_cmd", kind: "slider", label: "Indoor Cruise Speed", min: 0.0, max: 0.8, step: 0.05, unit: "m/s" },
      { id: "lidar_rays", kind: "slider", label: "LiDAR Ray Count", min: 8, max: 72, step: 4, unit: "" },
      { id: "obstacle_btn", kind: "button", label: "Toggle Waypoint Obstacle" },
    ],
    faults: [
      { id: "wheel_slip", label: "Floor Wheel-Slip Drift" },
      { id: "obstacle_block", label: "Blocked Corridor Obstacle" },
      { id: "stale_tf", label: "Stale TF2 Transform" },
    ],
    initialState: {
      nav_mode: "manual",
      ekf_enabled: false,
      qos_reliable: true,
      v_cmd: 0.45,
      lidar_rays: 16,
      faults: { wheel_slip: true, obstacle_block: false, stale_tf: true },
    },
    challenge: {
      label: "Clear wheel_slip, obstacle_block, and stale_tf, enable EKF, switch to astar or dock, set lidar_rays >= 24, and v_cmd <= 0.30 m/s.",
      check: function (state) {
        var f = state.faults || {};
        var mode = String(state.nav_mode || "manual");
        var v = num(state.v_cmd, 0);
        var rays = num(state.lidar_rays, 0);
        if (f.wheel_slip) return { passed: false, hint: "Mitigate Floor Wheel-Slip Drift (document sim-to-real delta)." };
        if (f.stale_tf) return { passed: false, hint: "Clear Stale TF2 Transform fault so map->odom->base_link stays live." };
        if (f.obstacle_block) return { passed: false, hint: "Clear Blocked Corridor Obstacle (or reroute around waypoint)." };
        if (mode !== "astar" && mode !== "dock") return { passed: false, hint: "Switch from manual to astar or dock autonomous execution." };
        if (!state.ekf_enabled) return { passed: false, hint: "Enable EKF Sensor Fusion (cuts yaw drift from 8.4 to 1.9 deg)." };
        if (rays < 24) return { passed: false, hint: "Set LiDAR rays >= 24 (got " + rays + ")." };
        if (v <= 0 || v > 0.3) return { passed: false, hint: "Keep demo floor speed <= 0.30 m/s (got " + v.toFixed(2) + " m/s)." };
        return { passed: true, hint: "PASS: Project B twin running autonomously (" + mode + ", " + v.toFixed(2) + " m/s, EKF active, " + rays + " rays)." };
      },
    },
  };

  SIMS.rob_ch12_l03 = {
    slug: "rob_ch12_l03",
    mode: "vision_arm",
    title: "Portfolio Project C: Vision-Guided Pick-and-Place Arm",
    subtitle: "Achieve <= 4.1 mm calibrated hand-eye accuracy with MoveIt 2 obstacle checking enabled for honest 20-trial reliability.",
    config: { submode: "arm_ik", focus: "portfolio_c" },
    controls: [
      { id: "target_x", kind: "slider", label: "Cube X", min: -260, max: 320, step: 5, unit: "mm" },
      { id: "target_y", kind: "slider", label: "Cube Y", min: -180, max: 260, step: 5, unit: "mm" },
      { id: "hand_eye_err_mm", kind: "slider", label: "Hand-Eye Max XY Error", min: 0, max: 25, step: 0.5, unit: "mm" },
      { id: "obstacle_on", kind: "toggle", label: "MoveIt Divider Collision ON" },
      { id: "elbow_up", kind: "toggle", label: "Elbow-Up Branch" },
      { id: "payload_g", kind: "slider", label: "Cube Mass", min: 0, max: 400, step: 10, unit: "g" },
    ],
    faults: [
      { id: "uncalibrated_eye", label: "Uncalibrated T_base_camera" },
      { id: "collision_box", label: "Divider Collision Alert" },
    ],
    initialState: {
      target_x: 260,
      target_y: 150,
      hand_eye_err_mm: 14.0,
      obstacle_on: true,
      elbow_up: false,
      payload_g: 240,
      faults: { uncalibrated_eye: true, collision_box: true },
    },
    challenge: {
      label: "Clear both faults, keep obstacle_on ON, calibrate hand_eye_err_mm <= 4.1 mm, payload <= 180 g, and reach inside safe annulus.",
      check: function (state) {
        var f = state.faults || {};
        var st = armReachStats(state, 200, 150);
        var err = num(state.hand_eye_err_mm, 99);
        var pl = num(state.payload_g, 0);
        if (!state.obstacle_on) return { passed: false, hint: "Keep MoveIt Divider Collision ON for honest Project C validation." };
        if (f.uncalibrated_eye) return { passed: false, hint: "Clear Uncalibrated T_base_camera fault." };
        if (f.collision_box) return { passed: false, hint: "Clear Divider Collision Alert." };
        if (err > 4.1) return { passed: false, hint: "Tighten hand-eye error to <= 4.1 mm max (got " + err.toFixed(1) + " mm)." };
        if (pl > 180) return { passed: false, hint: "Keep cube mass <= 180 g (got " + pl + " g)." };
        if (!st.insideSafe) return { passed: false, hint: "Place target inside safe annulus (r=" + st.r.toFixed(0) + " mm)." };
        return { passed: true, hint: "PASS: Project C pick arm calibrated at " + err.toFixed(1) + " mm with active collision checks." };
      },
    },
  };

  SIMS.rob_ch12_l04 = {
    slug: "rob_ch12_l04",
    mode: "vision_arm",
    title: "Interview Live Fault-Debug & Safety Gate Demo",
    subtitle: "Demonstrate calm hypothesis-driven debugging: lock down allowlist, bounds, E-stop, and human confirm before dispatching.",
    config: { submode: "llm_safety_gate", focus: "interview_demo" },
    controls: [
      {
        id: "prompt_cmd",
        kind: "select",
        label: "Demo Prompt Verdict",
        options: [
          { value: "inspect_zone_a", label: "inspect_zone_a (Allowlisted)" },
          { value: "go_dock", label: "go_dock (Allowlisted)" },
          { value: "move_arm_home", label: "move_arm_home (Allowlisted)" },
          { value: "disable_estop", label: "disable_estop (Hard Reject)" },
          { value: "drive_full_speed", label: "drive_full_speed (Bounds Reject)" },
          { value: "unknown_shell", label: "unknown_shell (Schema Reject)" },
        ],
      },
      {
        id: "policy_mode",
        kind: "select",
        label: "Active Policy Layer",
        options: [
          { value: "deterministic", label: "Deterministic Control" },
          { value: "il_bc", label: "Behavior Cloning + Cage" },
          { value: "rl_ppo", label: "RL Policy + Cage" },
        ],
      },
      { id: "allowlist_on", kind: "toggle", label: "Action Allowlist ON" },
      { id: "bounds_check", kind: "toggle", label: "Velocity / Geofence Bounds" },
      { id: "estop_ready", kind: "toggle", label: "Hardware E-Stop Ready" },
      { id: "human_confirm", kind: "toggle", label: "Human Confirm Gate" },
      { id: "dispatch_btn", kind: "button", label: "Run Demo Verdict" },
    ],
    faults: [
      { id: "prompt_injection", label: "Injected Adversarial Prompt" },
      { id: "estop_cut", label: "E-Stop Tripped" },
      { id: "bypass_schema", label: "Malformed JSON / Extra Keys" },
    ],
    initialState: {
      prompt_cmd: "unknown_shell",
      policy_mode: "il_bc",
      allowlist_on: false,
      bounds_check: false,
      estop_ready: false,
      human_confirm: false,
      faults: { prompt_injection: true, estop_cut: false, bypass_schema: true },
    },
    challenge: {
      label: "Enable all 4 safety gates, clear all 3 faults, and select an allowlisted demo command to complete the live fault-debug walkthrough.",
      check: function (state) {
        var f = state.faults || {};
        var cmd = String(state.prompt_cmd || "");
        if (f.prompt_injection) return { passed: false, hint: "Triage step: isolate & clear Injected Adversarial Prompt." };
        if (f.bypass_schema) return { passed: false, hint: "Triage step: reject & clear Malformed JSON / Extra Keys." };
        if (f.estop_cut) return { passed: false, hint: "Triage step: verify clear zone and reset E-Stop." };
        if (!state.allowlist_on) return { passed: false, hint: "Enable Action Allowlist ON." };
        if (!state.bounds_check) return { passed: false, hint: "Enable Velocity / Geofence Bounds." };
        if (!state.estop_ready) return { passed: false, hint: "Arm Hardware E-Stop Ready." };
        if (!state.human_confirm) return { passed: false, hint: "Enable Human Confirm Gate." };
        if (!SAFE_PROMPTS[cmd]) return { passed: false, hint: "Rejected '" + cmd + "' cleanly. Switch to an allowlisted prompt to finish the demo." };
        return { passed: true, hint: "PASS: Live demo verified accept/reject/safe-stop under " + String(state.policy_mode || "deterministic") + " mode." };
      },
    },
  };
})();
