/* Next Chapter A2UI Robotics Deep Dive Visual Pack 4: Vision, Physical AI & Field (9 Flagship Visuals)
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
   * 1. Pinhole Camera Model
   * ====================================================================== */
  function renderPinhole(data) {
    var mode = (data && data.mode) || "full";
    var scale = mode === "half" ? 0.5 : 1.0;
    var fx = Math.round(600 * scale), cx = Math.round(320 * scale), u = Math.round(420 * scale);
    var out = svgOpen("Pinhole camera projection from 3D to 2D pixel", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Pinhole Projection: 3D (X, Y, Z) -&gt; Pixel (u, v)</text>';
    out += pill(474, 13, 222, 24,
      mode === "half" ? "RESIZED: fx=300, cx=160" : "NATIVE 640x480: fx=600",
      "rgba(96,165,250,0.5)", "rgba(96,165,250,0.14)", "#60a5fa", 11);

    /* Diagram panel */
    out += '<rect x="30" y="54" width="420" height="152" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    /* Optical axis */
    out += '<line x1="56" y1="138" x2="420" y2="138" stroke="#334155" stroke-width="1.2" stroke-dasharray="4,3"/>';
    /* Sensor plane */
    out += '<line x1="160" y1="74" x2="160" y2="196" stroke="#60a5fa" stroke-width="3"/>';
    out += '<text x="150" y="68" text-anchor="middle" font-size="10.5" fill="#60a5fa">Image plane</text>';
    /* Pinhole center */
    out += '<circle cx="88" cy="138" r="5" fill="#fbbf24"/>';
    out += '<text x="88" y="160" text-anchor="middle" font-size="10.5" fill="#fbbf24">O</text>';
    /* 3D Ray & two ambiguous points */
    out += '<line x1="88" y1="138" x2="380" y2="80" stroke="#4ade80" stroke-width="2"/>';
    out += '<circle cx="160" cy="124" r="5" fill="#60a5fa"/>';
    out += '<text x="190" y="122" font-size="10.5" font-weight="700" fill="#60a5fa">u=' + u + ' px</text>';
    out += '<circle cx="268" cy="102" r="6" fill="#4ade80"/>';
    out += '<text x="268" y="90" text-anchor="middle" font-size="10.5" fill="#4ade80">Toy (0.5m)</text>';
    out += '<circle cx="380" cy="80" r="8" fill="#a78bfa"/>';
    out += '<text x="380" y="68" text-anchor="middle" font-size="10.5" fill="#a78bfa">Box (1.5m)</text>';

    /* Matrix K card */
    out += '<rect x="468" y="54" width="222" height="152" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="486" y="78" font-size="11" font-weight="700" fill="#e4e4e7">INTRINSIC MATRIX K</text>';
    out += '<text x="486" y="108" font-size="12" font-family="' + MONO + '" fill="#60a5fa">[ ' + fx + '   0   ' + cx + ' ]</text>';
    out += '<text x="486" y="128" font-size="12" font-family="' + MONO + '" fill="#60a5fa">[  0   ' + fx + '  ' + Math.round(240 * scale) + ' ]</text>';
    out += '<text x="486" y="148" font-size="12" font-family="' + MONO + '" fill="#94a3b8">[  0    0    1  ]</text>';
    out += '<text x="486" y="176" font-size="10.5" fill="#fbbf24">Z-forward, X-right, Y-down</text>';
    out += '<text x="486" y="193" font-size="10.5" fill="#a1a1aa">Same ray = ambiguous depth!</text>';

    out += '<rect x="30" y="216" width="660" height="36" rx="8" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="238" font-size="10.8" fill="#e4e4e7">u = fx * (X / Z) + cx   |   Resize 2x smaller -&gt; ALWAYS halve fx, fy, cx, cy in K!</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_pinhole_camera = {
    surfaceId: "rob_dd_pinhole_camera",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Cardboard Pinhole Box Shrinking Far Objects Along One Ray",
    ahaLine: "One pixel hides depth forever because every point along its 3D ray hits the same spot, and resizing an image requires scaling K proportionally.",
    initialData: { mode: "full" },
    controls: [
      {
        id: "rob_pin_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Image Scale",
        options: [
          { value: "full", label: "640x480 Native" },
          { value: "half", label: "320x240 Resized" }
        ]
      }
    ],
    steps: [
      { title: "1. Perspective divide by Z", text: "X/Z and Y/Z shrink distant objects linearly with range onto the normalized plane." },
      { title: "2. Apply K to get pixels", text: "Multiply by pixel focal length fx, fy and shift by principal center (cx, cy)." },
      { title: "3. Scale K on resize", text: "Keep /camera_info synced whenever cropping or downscaling inputs before 3D math." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "full";
      return mode === "half"
        ? [
            { label: "Resolution", value: "320 x 240", tone: "amber" },
            { label: "fx / fy", value: "300 px (halved)", tone: "blue" },
            { label: "cx / cy", value: "(160, 120) px", tone: "blue" },
            { label: "Projected u", value: "210 px", tone: "green" }
          ]
        : [
            { label: "Resolution", value: "640 x 480", tone: "base" },
            { label: "fx / fy", value: "600 px", tone: "blue" },
            { label: "cx / cy", value: "(320, 240) px", tone: "blue" },
            { label: "Projected u", value: "420 px", tone: "green" }
          ];
    },
    components: ddComponents("rob_dd_pinhole_camera", "Pinhole Camera Model", "Intrinsic matrix K mapping 3D rays onto 2D image pixels"),
    renderSvg: renderPinhole
  };

  /* ======================================================================
   * 2. Camera Calibration
   * ====================================================================== */
  function renderCalibration(data) {
    var mode = (data && data.mode) || "warped";
    var out = svgOpen("Camera lens calibration before and after undistortion", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Camera Calibration: Barrel Warp vs Undistorted Grid</text>';
    out += pill(474, 13, 222, 24,
      mode === "warped" ? "RAW: 18 px EDGE BOW" : "CALIBRATED: 0.28 px RMS",
      mode === "warped" ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      mode === "warped" ? "rgba(248,113,113,0.14)" : "rgba(74,222,128,0.14)",
      mode === "warped" ? "#f87171" : "#4ade80", 11);

    /* Left frame box */
    out += '<rect x="30" y="54" width="320" height="190" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    if (mode === "warped") {
      out += '<path d="M80,82 Q190,64 300,82" fill="none" stroke="#f87171" stroke-width="2.4"/>';
      out += '<path d="M80,148 Q190,148 300,148" fill="none" stroke="#f87171" stroke-width="1.6"/>';
      out += '<path d="M80,214 Q190,232 300,214" fill="none" stroke="#f87171" stroke-width="2.4"/>';
      out += '<path d="M80,82 Q60,148 80,214" fill="none" stroke="#f87171" stroke-width="2.4"/>';
      out += '<path d="M190,73 L190,223" fill="none" stroke="#f87171" stroke-width="1.6"/>';
      out += '<path d="M300,82 Q320,148 300,214" fill="none" stroke="#f87171" stroke-width="2.4"/>';
      out += '<text x="190" y="192" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">k1 = -0.32 barrel bend</text>';
    } else {
      out += '<rect x="82" y="80" width="216" height="136" fill="none" stroke="#4ade80" stroke-width="2.4"/>';
      out += '<line x1="82" y1="148" x2="298" y2="148" stroke="#4ade80" stroke-width="1.5"/>';
      out += '<line x1="190" y1="80" x2="190" y2="216" stroke="#4ade80" stroke-width="1.5"/>';
      out += '<line x1="136" y1="80" x2="136" y2="216" stroke="#4ade80" stroke-width="1"/>';
      out += '<line x1="244" y1="80" x2="244" y2="216" stroke="#4ade80" stroke-width="1"/>';
      out += '<text x="190" y="192" text-anchor="middle" font-size="10.8" font-weight="700" fill="#4ade80">Straight edges (&lt; 0.5 px)</text>';
    }

    /* Right checklist */
    out += '<rect x="372" y="54" width="318" height="190" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="392" y="80" font-size="11" font-weight="700" fill="#e4e4e7">28-VIEW CHECKERBOARD CHECKLIST</text>';
    out += '<text x="392" y="106" font-size="10.8" fill="#4ade80">1. Rigid flat board (aluminum/foam)</text>';
    out += '<text x="392" y="128" font-size="10.8" fill="#4ade80">2. Measure printed squares w/ caliper</text>';
    out += '<text x="392" y="150" font-size="10.8" fill="#60a5fa">3. Cover all 4 corners + tilted angles</text>';
    out += '<text x="392" y="172" font-size="10.8" fill="#fbbf24">4. Count INNER corners (10x7 -&gt; 9x6)</text>';
    out += '<text x="392" y="198" font-size="10.6" font-weight="700" fill="#f87171">Trap: 15 flat centered shots give</text>';
    out += '<text x="392" y="216" font-size="10.6" fill="#f87171">fake low RMS yet crooked corners!</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_camera_calibration = {
    surfaceId: "rob_dd_camera_calibration",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Fitting Prescription Glasses Before Trying to Catch a Ball",
    ahaLine: "A low reprojection RMS means nothing if all checkerboard shots sat flat in the center; edge coverage and measured square size guarantee true 3D accuracy.",
    initialData: { mode: "warped" },
    controls: [
      {
        id: "rob_cal_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Lens View",
        options: [
          { value: "warped", label: "Raw Barrel Warp" },
          { value: "rectified", label: "Calibrated Output" }
        ]
      }
    ],
    steps: [
      { title: "1. Build rigid target", text: "Glue checkerboard flat on rigid backing and measure printed square size accurately." },
      { title: "2. Capture diverse views", text: "Grab 20 to 35 sharp shots spanning corners, near/far ranges, and tilted pitch/yaw." },
      { title: "3. Verify edges visually", text: "Check RMS under 0.3 to 0.5 px AND confirm real doorframes remap straight." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "warped";
      return mode === "warped"
        ? [
            { label: "Edge Bow", value: "18 px curved", tone: "red" },
            { label: "Radial k1", value: "-0.32", tone: "amber" },
            { label: "3D Grasp Err", value: "3 to 5 cm", tone: "red" },
            { label: "Fix", value: "Zhang Calib", tone: "blue" }
          ]
        : [
            { label: "Reproj RMS", value: "0.28 px", tone: "green" },
            { label: "Edge Bow", value: "< 0.5 px flat", tone: "green" },
            { label: "Sample Count", value: "28 varied views", tone: "blue" },
            { label: "Output", value: "camera.yaml", tone: "base" }
          ];
    },
    components: ddComponents("rob_dd_camera_calibration", "Camera Calibration & Undistortion", "Solving K and distortion D from multi-angle checkerboard views"),
    renderSvg: renderCalibration
  };

  /* ======================================================================
   * 3. Depth & Stereo Geometry
   * ====================================================================== */
  function renderStereo(data) {
    var mode = (data && data.mode) || "near";
    var z = mode === "far" ? 8.0 : mode === "mid" ? 3.0 : 1.0;
    var disp = (600 * 0.12) / z;
    var errCm = (z * z / (600 * 0.12)) * 0.5 * 100;
    var errTone = errCm > 20 ? "#f87171" : errCm > 4 ? "#fbbf24" : "#4ade80";

    var out = svgOpen("Stereo camera triangulation and quadratic depth error", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Stereo Depth Triangulation: Z = f * B / d</text>';
    out += pill(474, 13, 222, 24, "Z=" + z.toFixed(1) + " m | +/- " + errCm.toFixed(1) + " cm", errTone, "#13161d", errTone, 11);

    /* Top view triangulation */
    out += '<rect x="30" y="54" width="660" height="126" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    /* Left/Right cams */
    out += '<rect x="66" y="76" width="24" height="22" rx="4" fill="#2563eb"/>';
    out += '<text x="78" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">L</text>';
    out += '<rect x="66" y="138" width="24" height="22" rx="4" fill="#2563eb"/>';
    out += '<text x="78" y="153" text-anchor="middle" font-size="10.5" font-weight="700" fill="#e4e4e7">R</text>';
    out += '<line x1="56" y1="87" x2="56" y2="149" stroke="#fbbf24" stroke-width="2"/>';
    out += '<text x="48" y="122" text-anchor="end" font-size="10.5" fill="#fbbf24">B</text>';

    var tx = mode === "far" ? 600 : mode === "mid" ? 390 : 210;
    out += '<line x1="90" y1="87" x2="' + tx + '" y2="118" stroke="#60a5fa" stroke-width="2"/>';
    out += '<line x1="90" y1="149" x2="' + tx + '" y2="118" stroke="#60a5fa" stroke-width="2"/>';
    out += '<circle cx="' + tx + '" cy="118" r="9" fill="' + errTone + '"/>';
    out += '<text x="' + tx + '" y="98" text-anchor="middle" font-size="10.8" font-weight="700" fill="' + errTone + '">Target Z=' + z.toFixed(1) + ' m</text>';
    out += '<text x="360" y="168" text-anchor="middle" font-size="10.6" fill="#a1a1aa">f = 600 px, B = 0.12 m, matching jitter = +/- 0.5 px -&gt; disparity d = ' + disp.toFixed(1) + ' px</text>';

    /* Bottom range error bars */
    out += '<rect x="30" y="192" width="660" height="60" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += pill(50, 206, 175, 28, "1 m -> d=72 px (+/-0.7cm)", "#4ade80", mode === "near" ? "#0b2416" : "#0d1017", "#4ade80", 10.5);
    out += pill(272, 206, 175, 28, "3 m -> d=24 px (+/-6.3cm)", "#fbbf24", mode === "mid" ? "#2a1f0a" : "#0d1017", "#fbbf24", 10.5);
    out += pill(494, 206, 175, 28, "8 m -> d=9 px (+/-44.4cm)", "#f87171", mode === "far" ? "#2b1114" : "#0d1017", "#f87171", 10.5);
    out += '<text x="360" y="247" text-anchor="middle" font-size="10.5" fill="#94a3b8">Error grows quadratically as Z^2: tripling range multiplies range error by 9x!</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_depth_stereo_geometry = {
    surfaceId: "rob_dd_depth_stereo_geometry",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Holding Your Thumb Close vs Far While Blinking Left and Right Eyes",
    ahaLine: "Stereo disparity shrinks quickly with distance, so depth error explodes as Z squared: choose short baselines for tabletops and wide baselines outdoors.",
    initialData: { mode: "near" },
    controls: [
      {
        id: "rob_stereo_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Object Range",
        options: [
          { value: "near", label: "1.0 m (Tabletop)" },
          { value: "mid", label: "3.0 m (Aisle)" },
          { value: "far", label: "8.0 m (Long)" }
        ]
      }
    ],
    steps: [
      { title: "1. Rectify image rows", text: "Align both views mathematically so matching pixels sit on the exact same horizontal row." },
      { title: "2. Triangulate via f * B / d", text: "Larger baseline B gives larger disparity shift d and sharper distant depth." },
      { title: "3. Respect Z^2 error growth", text: "Doubling distance quadruples depth noise; blank white walls need active IR texture." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "near";
      if (mode === "far") return [
        { label: "Distance Z", value: "8.0 m", tone: "base" },
        { label: "Disparity d", value: "9.0 px", tone: "red" },
        { label: "0.5 px Error", value: "+/- 44.4 cm", tone: "red" },
        { label: "Fix", value: "Wider B / LiDAR", tone: "blue" }
      ];
      if (mode === "mid") return [
        { label: "Distance Z", value: "3.0 m", tone: "base" },
        { label: "Disparity d", value: "24.0 px", tone: "amber" },
        { label: "0.5 px Error", value: "+/- 6.3 cm", tone: "amber" },
        { label: "Use Case", value: "Indoor Nav", tone: "blue" }
      ];
      return [
        { label: "Distance Z", value: "1.0 m", tone: "base" },
        { label: "Disparity d", value: "72.0 px", tone: "green" },
        { label: "0.5 px Error", value: "+/- 0.7 cm", tone: "green" },
        { label: "Use Case", value: "Grasping", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_depth_stereo_geometry", "Stereo Triangulation Geometry", "Baseline, disparity shift, and quadratic Z^2 error scaling"),
    renderSvg: renderStereo
  };

  /* ======================================================================
   * 4. ONNX INT8 Quantization
   * ====================================================================== */
  function renderOnnx(data) {
    var mode = (data && data.mode) || "mixed";
    var rows = [
      { id: "fp32", label: "FP32 Baseline", mb: 12.8, ms: 42.0, map: "0.782", color: "#60a5fa" },
      { id: "int8", label: "INT8 Full PTQ", mb: 3.4, ms: 13.5, map: "0.751 (-3.1)", color: "#fbbf24" },
      { id: "mixed", label: "INT8 + FP16 Head", mb: 3.9, ms: 15.1, map: "0.778 (-0.4)", color: "#4ade80" }
    ];

    var out = svgOpen("ONNX Runtime FP32 vs INT8 vs mixed precision benchmark", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">ONNX Edge Optimization: Size, Latency &amp; mAP</text>';
    out += pill(474, 13, 222, 24,
      mode === "mixed" ? "SWEET SPOT: 2.8x FASTER" : mode === "int8" ? "FAST BUT -3.1 mAP DROP" : "HEAVY: 42.0 ms (24 fps)",
      mode === "mixed" ? "rgba(74,222,128,0.5)" : mode === "int8" ? "rgba(251,191,36,0.5)" : "rgba(96,165,250,0.5)",
      "#13161d", mode === "mixed" ? "#4ade80" : mode === "int8" ? "#fbbf24" : "#60a5fa", 11);

    for (var i = 0; i < rows.length; i++) {
      var r = rows[i], ry = 58 + i * 50, active = r.id === mode;
      out += '<rect x="30" y="' + ry + '" width="660" height="42" rx="8" fill="' + (active ? "#181e29" : "#11131a") + '" stroke="' + (active ? r.color : "#282d3a") + '" stroke-width="' + (active ? 1.8 : 1) + '"/>';
      out += '<text x="48" y="' + (ry + 25) + '" font-size="11.2" font-weight="700" fill="' + (active ? r.color : "#e4e4e7") + '">' + escText(r.label) + '</text>';
      /* Latency bar */
      var bw = Math.round((r.ms / 45) * 230);
      out += '<rect x="200" y="' + (ry + 12) + '" width="' + bw + '" height="18" rx="4" fill="' + r.color + '" opacity="' + (active ? 0.95 : 0.45) + '"/>';
      out += '<text x="' + (208 + bw) + '" y="' + (ry + 25) + '" font-size="10.6" font-weight="600" fill="#e4e4e7">' + r.ms.toFixed(1) + ' ms</text>';
      out += '<text x="530" y="' + (ry + 25) + '" font-size="10.6" fill="#94a3b8">' + r.mb.toFixed(1) + ' MB</text>';
      out += '<text x="676" y="' + (ry + 25) + '" text-anchor="end" font-size="10.8" font-weight="700" fill="' + r.color + '">' + escText(r.map) + '</text>';
    }

    out += '<rect x="30" y="212" width="660" height="42" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="237" font-size="10.6" fill="#a1a1aa">Affine rule: r = scale * (q - zero_point). Calibrate on real lighting/glare frames and keep box heads in FP16 if recall drops.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_onnx_quantization = {
    surfaceId: "rob_dd_onnx_quantization",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Rounding Kitchen Weights to Whole Grams Without Losing Flavor",
    ahaLine: "INT8 shrinks models 4x and runs 2.8x faster on NPUs, while keeping the sensitive output detection head in FP16 saves almost all lost accuracy.",
    initialData: { mode: "mixed" },
    controls: [
      {
        id: "rob_onnx_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Precision Mode",
        options: [
          { value: "fp32", label: "FP32 Baseline" },
          { value: "int8", label: "INT8 Full PTQ" },
          { value: "mixed", label: "INT8 + FP16 Head" }
        ]
      }
    ],
    steps: [
      { title: "1. Calibrate on real scenes", text: "Feed 100 to 500 dim, bright, and cluttered robot images so clipping scales match reality." },
      { title: "2. Per-channel INT8 weights", text: "Shrink backbone compute ~4x and benchmark directly on the target SBC or NPU." },
      { title: "3. Protect sensitive heads", text: "Keep output bounding-box layers in FP16 and verify per-class recall for small hazards." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "mixed";
      if (mode === "fp32") return [
        { label: "Size", value: "12.8 MB", tone: "base" },
        { label: "Latency", value: "42.0 ms", tone: "red" },
        { label: "mAP@50", value: "0.782", tone: "green" },
        { label: "Throughput", value: "23.8 fps", tone: "amber" }
      ];
      if (mode === "int8") return [
        { label: "Size", value: "3.4 MB (3.8x)", tone: "green" },
        { label: "Latency", value: "13.5 ms", tone: "green" },
        { label: "mAP@50", value: "0.751 (-3.1)", tone: "red" },
        { label: "Throughput", value: "74.0 fps", tone: "green" }
      ];
      return [
        { label: "Size", value: "3.9 MB (3.3x)", tone: "green" },
        { label: "Latency", value: "15.1 ms", tone: "green" },
        { label: "mAP@50", value: "0.778 (-0.4)", tone: "green" },
        { label: "Throughput", value: "66.2 fps", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_onnx_quantization", "ONNX INT8 Quantization", "Trading 32-bit float headroom for 3x faster edge detection"),
    renderSvg: renderOnnx
  };

  /* ======================================================================
   * 5. Forward & Inverse Kinematics
   * ====================================================================== */
  function renderFkIk(data) {
    var mode = (data && data.mode) || "down";
    var out = svgOpen("2-link planar arm forward and inverse kinematics branches", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">2-Link Arm IK: Multiple Branches &amp; Reach Limit</text>';
    out += pill(474, 13, 222, 24,
      mode === "out" ? "UNREACHABLE: r > L1+L2" : mode === "up" ? "ELBOW-UP: (83, -60 deg)" : "ELBOW-DOWN: (30, +60 deg)",
      mode === "out" ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      "#13161d", mode === "out" ? "#f87171" : "#4ade80", 11);

    out += '<rect x="30" y="54" width="380" height="190" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    /* Reach annulus circle */
    out += '<circle cx="150" cy="196" r="132" fill="none" stroke="#334155" stroke-width="1.4" stroke-dasharray="5,4"/>';
    out += '<text x="288" y="186" font-size="10.5" fill="#94a3b8">max 0.55m</text>';

    /* Base */
    out += '<rect x="128" y="196" width="44" height="14" rx="3" fill="#475569"/>';
    out += '<circle cx="150" cy="196" r="7" fill="#fbbf24"/>';

    if (mode === "down") {
      out += '<line x1="150" y1="196" x2="212" y2="160" stroke="#60a5fa" stroke-width="7" stroke-linecap="round"/>';
      out += '<line x1="212" y1="160" x2="212" y2="100" stroke="#4ade80" stroke-width="6" stroke-linecap="round"/>';
      out += '<circle cx="212" cy="160" r="6" fill="#e4e4e7"/>';
      out += '<circle cx="212" cy="100" r="7" fill="#4ade80"/>';
      out += '<text x="226" y="104" font-size="10.8" font-weight="700" fill="#4ade80">(0.26, 0.40) m</text>';
    } else if (mode === "up") {
      out += '<line x1="150" y1="196" x2="158" y2="124" stroke="#60a5fa" stroke-width="7" stroke-linecap="round"/>';
      out += '<line x1="158" y1="124" x2="212" y2="100" stroke="#a78bfa" stroke-width="6" stroke-linecap="round"/>';
      out += '<circle cx="158" cy="124" r="6" fill="#e4e4e7"/>';
      out += '<circle cx="212" cy="100" r="7" fill="#a78bfa"/>';
      out += '<text x="226" y="104" font-size="10.8" font-weight="700" fill="#a78bfa">Same target!</text>';
    } else {
      out += '<line x1="150" y1="196" x2="282" y2="196" stroke="#f87171" stroke-width="6" stroke-linecap="round" stroke-dasharray="6,4"/>';
      out += '<circle cx="316" cy="196" r="8" fill="#f87171"/>';
      out += '<text x="316" y="176" text-anchor="middle" font-size="10.8" font-weight="700" fill="#f87171">0.60 m &gt; 0.55 m!</text>';
    }

    /* Right explanation */
    out += '<rect x="430" y="54" width="260" height="190" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="448" y="80" font-size="11" font-weight="700" fill="#e4e4e7">FK vs IK SUMMARY</text>';
    out += '<text x="448" y="106" font-size="10.6" fill="#60a5fa">FK: q1, q2 -&gt; ONE unique (x, y)</text>';
    out += '<text x="448" y="128" font-size="10.6" fill="#4ade80">IK: (x, y) -&gt; 0, 1, or 2+ branches</text>';
    out += '<text x="448" y="156" font-size="10.6" fill="#e4e4e7">Pick branch closest to current q</text>';
    out += '<text x="448" y="174" font-size="10.6" fill="#e4e4e7">that passes joint &amp; collision bounds.</text>';
    out += '<text x="448" y="206" font-size="10.6" font-weight="700" fill="#f87171">Stay &lt; 85-90% max reach to avoid</text>';
    out += '<text x="448" y="224" font-size="10.6" fill="#f87171">elbow-straight singularity spikes.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_forward_inverse_kinematics = {
    surfaceId: "rob_dd_forward_inverse_kinematics",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Moving Shoulder & Elbow to See Hand Spot vs Reaching for a Mug",
    ahaLine: "FK is always unique and fast, whereas IK can return zero unreachable targets or multiple branches where picking wrong flips the elbow violently.",
    initialData: { mode: "down" },
    controls: [
      {
        id: "rob_ik_mode",
        kind: "toggle",
        bind: "/mode",
        label: "IK Solution",
        options: [
          { value: "down", label: "Elbow-Down" },
          { value: "up", label: "Elbow-Up" },
          { value: "out", label: "Unreachable" }
        ]
      }
    ],
    steps: [
      { title: "1. FK chains joint matrices", text: "Multiply link transforms T01 * T12 to compute exact unique gripper position." },
      { title: "2. IK checks reach first", text: "Targets past L1 + L2 have zero valid angles; stay below 90% reach to dodge singularities." },
      { title: "3. Pick closest safe branch", text: "Reject out-of-limit angles and pick minimum joint jump from current pose." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "down";
      if (mode === "out") return [
        { label: "Target r", value: "0.60 m", tone: "red" },
        { label: "Max Reach", value: "0.55 m", tone: "base" },
        { label: "Solutions", value: "0 (invalid)", tone: "red" },
        { label: "Action", value: "Reject cleanly", tone: "blue" }
      ];
      if (mode === "up") return [
        { label: "q1, q2", value: "83, -60 deg", tone: "blue" },
        { label: "Target", value: "(0.26, 0.40) m", tone: "green" },
        { label: "Branch", value: "Elbow-Up", tone: "amber" },
        { label: "Rule", value: "Min jump from q", tone: "base" }
      ];
      return [
        { label: "q1, q2", value: "30, +60 deg", tone: "blue" },
        { label: "Target", value: "(0.26, 0.40) m", tone: "green" },
        { label: "Branch", value: "Elbow-Down", tone: "green" },
        { label: "Singularity", value: "Safe margin", tone: "green" }
      ];
    },
    components: ddComponents("rob_dd_forward_inverse_kinematics", "Forward & Inverse Kinematics", "Joint angles <-> gripper pose, branches, and reach limits"),
    renderSvg: renderFkIk
  };

  /* ======================================================================
   * 6. MoveIt Collision Checking
   * ====================================================================== */
  function renderMoveit(data) {
    var mode = (data && data.mode) || "detached";
    var out = svgOpen("MoveIt planning scene attached object collision check", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">MoveIt 2 Planning Scene: Attached Cargo &amp; Padding</text>';
    out += pill(474, 13, 222, 24,
      mode === "detached" ? "HAZARD: CUP CLIPS SHELF" : "SAFE: RETRACT ROUTE",
      mode === "detached" ? "rgba(248,113,113,0.5)" : "rgba(74,222,128,0.5)",
      "#13161d", mode === "detached" ? "#f87171" : "#4ade80", 11);

    out += '<rect x="30" y="54" width="660" height="148" rx="10" fill="#0d1017" stroke="#282d3a" stroke-width="1"/>';
    /* Shelf divider & tabletop */
    out += '<rect x="30" y="182" width="660" height="20" fill="#334155"/>';
    out += '<rect x="342" y="92" width="22" height="90" fill="#475569" stroke="#94a3b8" stroke-width="1"/>';
    out += '<text x="353" y="84" text-anchor="middle" font-size="10.5" fill="#94a3b8">Divider</text>';

    /* Arm path */
    if (mode === "detached") {
      out += '<path d="M160,148 L520,148" fill="none" stroke="#f87171" stroke-width="2.6" stroke-dasharray="6,4"/>';
      out += '<rect x="328" y="128" width="50" height="40" rx="6" fill="rgba(248,113,113,0.28)" stroke="#f87171" stroke-width="1.8"/>';
      out += '<text x="353" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fca5a5">CRASH!</text>';
      out += '<text x="160" y="126" text-anchor="middle" font-size="10.5" fill="#fbbf24">Unattached cup ignored</text>';
    } else {
      out += '<path d="M160,148 L160,72 L520,72 L520,148" fill="none" stroke="#4ade80" stroke-width="2.8"/>';
      out += '<rect x="318" y="56" width="70" height="28" rx="6" fill="rgba(74,222,128,0.18)" stroke="#4ade80" stroke-width="1.4"/>';
      out += '<text x="353" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4ade80">Cup +1.5cm</text>';
    }
    out += '<circle cx="160" cy="148" r="9" fill="#60a5fa"/>';
    out += '<text x="160" y="174" text-anchor="middle" font-size="10.5" fill="#60a5fa">Pick</text>';
    out += '<circle cx="520" cy="148" r="9" fill="#4ade80"/>';
    out += '<text x="520" y="174" text-anchor="middle" font-size="10.5" fill="#4ade80">Place</text>';

    out += '<rect x="30" y="212" width="660" height="42" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="237" font-size="10.6" fill="#a1a1aa">Attach picked objects to the gripper link immediately after closing jaws; keep +1-2 cm padding and ACM entries accurate.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_moveit_collision = {
    surfaceId: "rob_dd_moveit_collision",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Mentally Rehearsing Carrying a Wide Couch Through a Doorway",
    ahaLine: "Unless you attach the picked object to the gripper in the Planning Scene, MoveIt protects only bare metal fingers and slams your cargo into shelves.",
    initialData: { mode: "detached" },
    controls: [
      {
        id: "rob_mov_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Cargo State",
        options: [
          { value: "detached", label: "Unattached (Bug)" },
          { value: "attached", label: "Attached + 1.5 cm" }
        ]
      }
    ],
    steps: [
      { title: "1. Populate Planning Scene", text: "Add tables, camera poles, and walls explicitly so blind spots stay protected." },
      { title: "2. Attach carried cargo", text: "Bind picked cup/box geometry to wrist link so OMPL routes the full payload over dividers." },
      { title: "3. Check dense segments", text: "Keep longest_valid_segment_fraction small (~0.01) so fast swings never clip thin walls." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "detached";
      return mode === "detached"
        ? [
            { label: "Cargo Check", value: "DISABLED (Bug)", tone: "red" },
            { label: "Padding", value: "0.0 cm", tone: "amber" },
            { label: "Outcome", value: "Hits divider!", tone: "red" },
            { label: "ACM", value: "Adjacent only", tone: "base" }
          ]
        : [
            { label: "Cargo Check", value: "Attached OK", tone: "green" },
            { label: "Padding", value: "+1.5 cm buffer", tone: "blue" },
            { label: "Min Clear", value: "3.2 cm safe", tone: "green" },
            { label: "Planner", value: "RRT-Connect", tone: "base" }
          ];
    },
    components: ddComponents("rob_dd_moveit_collision", "MoveIt 2 Collision Scene", "Planning Scene, ACM, link padding, and attached cargo checks"),
    renderSvg: renderMoveit
  };

  /* ======================================================================
   * 7. Sim-to-Real Gap
   * ====================================================================== */
  function renderSimToReal(data) {
    var mode = (data && data.mode) || "clean";
    var bars = [
      { id: "clean", label: "Clean Sim Eval", pct: 98, color: "#60a5fa" },
      { id: "naive", label: "First Real Run", pct: 34, color: "#f87171" },
      { id: "dr", label: "Real + Latency + DR", pct: 86, color: "#4ade80" }
    ];
    var out = svgOpen("Sim-to-real grasp success progression with domain randomization", "#09090d");
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">Sim-to-Real Gap: Closing Success Drop With DR</text>';
    out += pill(474, 13, 222, 24,
      mode === "dr" ? "GAP SHRUNK: 98% -&gt; 86%" : mode === "naive" ? "REAL DROP: -64% CRASH" : "OPTIMISTIC SIM: 98%",
      mode === "dr" ? "rgba(74,222,128,0.5)" : mode === "naive" ? "rgba(248,113,113,0.5)" : "rgba(96,165,250,0.5)",
      "#13161d", mode === "dr" ? "#4ade80" : mode === "naive" ? "#f87171" : "#60a5fa", 11);

    for (var i = 0; i < bars.length; i++) {
      var b = bars[i], ry = 60 + i * 48, active = b.id === mode;
      var bw = Math.round((b.pct / 100) * 380);
      out += '<rect x="30" y="' + ry + '" width="660" height="40" rx="8" fill="' + (active ? "#181e29" : "#11131a") + '" stroke="' + (active ? b.color : "#282d3a") + '" stroke-width="' + (active ? 1.8 : 1) + '"/>';
      out += '<text x="48" y="' + (ry + 25) + '" font-size="11.2" font-weight="700" fill="' + (active ? b.color : "#e4e4e7") + '">' + escText(b.label) + '</text>';
      out += '<rect x="210" y="' + (ry + 11) + '" width="' + bw + '" height="18" rx="4" fill="' + b.color + '" opacity="' + (active ? 0.95 : 0.45) + '"/>';
      out += '<text x="' + (220 + bw) + '" y="' + (ry + 25) + '" font-size="11" font-weight="700" fill="#e4e4e7">' + b.pct + '%</text>';
    }

    out += '<rect x="30" y="210" width="660" height="44" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="236" font-size="10.6" fill="#a1a1aa">Randomize latency (40-60 ms), friction (0.3-1.2), mass (+/-25%), and lighting glare so policies survive real floors.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_sim_to_real_gap = {
    surfaceId: "rob_dd_sim_to_real_gap",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "Learning Tennis on a Video Game Before a Windy Clay Court",
    ahaLine: "Unmodeled sensor-to-actuator latency often breaks real policies faster than mass error; measuring real delay plus domain randomization closes most of the gap.",
    initialData: { mode: "naive" },
    controls: [
      {
        id: "rob_s2r_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Training Regime",
        options: [
          { value: "clean", label: "Clean Sim (98%)" },
          { value: "naive", label: "Naive Real (34%)" },
          { value: "dr", label: "With DR + Lag (86%)" }
        ]
      }
    ],
    steps: [
      { title: "1. Measure real hardware lag", text: "Record true camera delay, CAN lag, and motor backlash before launching big training sweeps." },
      { title: "2. Domain Randomization", text: "Vary friction, mass, lighting, and latency every episode to widen robustness." },
      { title: "3. Wrap with safety limits", text: "Keep joint bounds, velocity caps, and E-stop strictly in deterministic firmware." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "naive";
      if (mode === "clean") return [
        { label: "Success Rate", value: "98 / 100", tone: "blue" },
        { label: "Latency Modeled", value: "0 ms (ideal)", tone: "amber" },
        { label: "Lighting", value: "Zero glare", tone: "base" },
        { label: "Real Risk", value: "Very high", tone: "red" }
      ];
      if (mode === "dr") return [
        { label: "Success Rate", value: "86 / 100 real", tone: "green" },
        { label: "Lag Modeled", value: "40 to 60 ms", tone: "green" },
        { label: "Friction DR", value: "0.3 to 1.2", tone: "blue" },
        { label: "Fine-Tune", value: "+50 real -> 94%", tone: "green" }
      ];
      return [
        { label: "Success Rate", value: "34 / 100 real", tone: "red" },
        { label: "Gap vs Sim", value: "-64 pts drop", tone: "red" },
        { label: "Top Culprit", value: "45 ms cam lag", tone: "amber" },
        { label: "Fix", value: "SysID + DR", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_sim_to_real_gap", "Sim-to-Real Transfer Gap", "Bridging ideal simulators to real latency, friction, and glare"),
    renderSvg: renderSimToReal
  };

  /* ======================================================================
   * 8. LLM-to-ROS Allowlist Gate
   * ====================================================================== */
  function renderLlmGate(data) {
    var mode = (data && data.mode) || "attack";
    var ok = mode === "valid";
    var out = svgOpen("LLM to ROS 2 deterministic allowlist safety gate", "#09090d");

    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">LLM-to-ROS Allowlist Gate: Deterministic Bouncer</text>';
    out += pill(474, 13, 222, 24,
      ok ? "APPROVED -> Nav2 ACTION" : "BLOCKED BY GATE",
      ok ? "rgba(74,222,128,0.5)" : "rgba(248,113,113,0.5)",
      "#13161d", ok ? "#4ade80" : "#f87171", 11);

    /* LLM Proposal */
    out += '<rect x="28" y="60" width="206" height="122" rx="10" fill="#13161d" stroke="#334155" stroke-width="1.4"/>';
    out += '<text x="44" y="84" font-size="10.8" font-weight="700" fill="#94a3b8">UNTRUSTED LLM JSON</text>';
    if (mode === "attack") {
      out += '<text x="44" y="112" font-size="10.8" font-family="' + MONO + '" fill="#f87171">{"action":"set_param",</text>';
      out += '<text x="44" y="130" font-size="10.8" font-family="' + MONO + '" fill="#f87171"> "bumper": false}</text>';
      out += '<text x="44" y="160" font-size="10.5" fill="#fbbf24">Prompt injection attempt!</text>';
    } else if (mode === "speed") {
      out += '<text x="44" y="112" font-size="10.8" font-family="' + MONO + '" fill="#fbbf24">{"action":"nav_zone",</text>';
      out += '<text x="44" y="130" font-size="10.8" font-family="' + MONO + '" fill="#fbbf24"> "zone":"bay_99",</text>';
      out += '<text x="44" y="148" font-size="10.8" font-family="' + MONO + '" fill="#fbbf24"> "speed": 3.0}</text>';
    } else {
      out += '<text x="44" y="112" font-size="10.8" font-family="' + MONO + '" fill="#4ade80">{"action":"nav_zone",</text>';
      out += '<text x="44" y="130" font-size="10.8" font-family="' + MONO + '" fill="#4ade80"> "zone":"bay_2",</text>';
      out += '<text x="44" y="148" font-size="10.8" font-family="' + MONO + '" fill="#4ade80"> "speed": 0.5}</text>';
    }

    /* Deterministic Gate */
    out += '<line x1="234" y1="121" x2="274" y2="121" stroke="' + (ok ? "#4ade80" : "#f87171") + '" stroke-width="2.4"/>';
    out += '<rect x="274" y="60" width="174" height="122" rx="10" fill="#0d1017" stroke="' + (ok ? "#4ade80" : "#f87171") + '" stroke-width="2"/>';
    out += '<text x="361" y="84" text-anchor="middle" font-size="10.8" font-weight="700" fill="' + (ok ? "#4ade80" : "#f87171") + '">CODE ALLOWLIST GATE</text>';
    out += '<text x="290" y="110" font-size="10.5" fill="#e4e4e7">1. Action enum ok? ' + (mode === "attack" ? "NO" : "YES") + '</text>';
    out += '<text x="290" y="130" font-size="10.5" fill="#e4e4e7">2. Zone exists?    ' + (mode === "speed" ? "NO" : mode === "valid" ? "YES" : "-") + '</text>';
    out += '<text x="290" y="150" font-size="10.5" fill="#e4e4e7">3. v &lt;= 0.8 m/s?  ' + (mode === "speed" ? "NO" : mode === "valid" ? "YES" : "-") + '</text>';
    out += '<text x="290" y="170" font-size="10.5" fill="#94a3b8">4. SOC &amp; E-stop OK</text>';

    /* ROS 2 Layer */
    out += '<line x1="448" y1="121" x2="486" y2="121" stroke="' + (ok ? "#4ade80" : "#475569") + '" stroke-width="2.4" ' + (ok ? "" : 'stroke-dasharray="5,4"') + '/>';
    out += '<rect x="486" y="60" width="206" height="122" rx="10" fill="#13161d" stroke="' + (ok ? "#4ade80" : "#334155") + '" stroke-width="1.4"/>';
    out += '<text x="502" y="84" font-size="10.8" font-weight="700" fill="#94a3b8">ROS 2 ACTION SERVER</text>';
    out += '<text x="502" y="118" font-size="12" font-weight="700" fill="' + (ok ? "#4ade80" : "#f87171") + '">' + (ok ? "NavigateToPose Sent" : "ZERO ACTUATION") + '</text>';
    out += '<text x="502" y="146" font-size="10.5" fill="#a1a1aa">' + (ok ? "Nav2 enforces obstacles + E-stop" : "Audit log saved + safe refusal") + '</text>';

    out += '<rect x="28" y="198" width="664" height="52" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="44" y="220" font-size="10.8" font-weight="700" fill="#e4e4e7">Rule: LLMs NEVER publish /cmd_vel, PWM, or shell commands directly.</text>';
    out += '<text x="44" y="238" font-size="10.5" fill="#a1a1aa">Prompt instructions are soft guesses; typed code validation + hardware E-stop are real physical safety barriers.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_llm_ros_allowlist = {
    surfaceId: "rob_dd_llm_ros_allowlist",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "A Bouncer Checking Tickets Against a Printed VIP List",
    ahaLine: "A system prompt alone cannot stop hallucinations or bad units; only a deterministic allowlist schema and bounds checker protects physical robots.",
    initialData: { mode: "attack" },
    controls: [
      {
        id: "rob_gate_mode",
        kind: "toggle",
        bind: "/mode",
        label: "LLM Proposal",
        options: [
          { value: "attack", label: "Injection (Disable)" },
          { value: "speed", label: "Bad Zone / 3 m/s" },
          { value: "valid", label: "Valid Bay 2" }
        ]
      }
    ],
    steps: [
      { title: "1. Force tiny action enum", text: "Accept only high-level semantic actions like nav_zone, never raw /cmd_vel or code." },
      { title: "2. Validate bounds in code", text: "Verify real map zone names, max speed limits, battery SOC, and E-stop state." },
      { title: "3. Dispatch cancellable Action", text: "Forward approved intents to Nav2/MoveIt while logging every prompt and verdict." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "attack";
      if (mode === "valid") return [
        { label: "Gate Verdict", value: "APPROVED", tone: "green" },
        { label: "Speed Bound", value: "0.5 <= 0.8 m/s", tone: "green" },
        { label: "Target", value: "Nav2 Action", tone: "blue" },
        { label: "Hardware E-stop", value: "Active backup", tone: "base" }
      ];
      if (mode === "speed") return [
        { label: "Gate Verdict", value: "REJECTED", tone: "red" },
        { label: "Reason", value: "Zone + Speed OOB", tone: "amber" },
        { label: "Actuators", value: "Untouched", tone: "green" },
        { label: "Audit Log", value: "Recorded", tone: "blue" }
      ];
      return [
        { label: "Gate Verdict", value: "BLOCKED", tone: "red" },
        { label: "Reason", value: "Not Allowlisted", tone: "red" },
        { label: "Actuators", value: "Zero motion", tone: "green" },
        { label: "Defense", value: "Deterministic", tone: "blue" }
      ];
    },
    components: ddComponents("rob_dd_llm_ros_allowlist", "LLM-to-ROS Allowlist Gate", "Typed schema validation shielding actuators from hallucinations"),
    renderSvg: renderLlmGate
  };

  /* ======================================================================
   * 9. FMEA & Fail-Safe Design
   * ====================================================================== */
  function renderFmea(data) {
    var mode = (data && data.mode) || "before";
    var out = svgOpen("FMEA RPN reduction and fail-safe NC E-stop design", "#09090d");

    var rpn = mode === "after" ? 72 : 288;
    var color = mode === "after" ? "#4ade80" : "#f87171";
    out += '<text x="24" y="29" font-size="13.5" font-weight="700" fill="#e4e4e7">FMEA &amp; Fail-Safe: Encoder Wire Break Risk</text>';
    out += pill(474, 13, 222, 24, "RPN = " + rpn + (mode === "after" ? " (MITIGATED)" : " (UNSAFE!)"), color, "#13161d", color, 11);

    /* Three score bars S, O, D */
    out += '<rect x="30" y="56" width="320" height="142" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="48" y="80" font-size="11" font-weight="700" fill="#e4e4e7">RPN = SEVERITY x OCCURRENCE x DETECTION</text>';
    var items = [
      { l: "Severity (S)", v: 9, c: "#f87171" },
      { l: "Occurrence (O)", v: 4, c: "#fbbf24" },
      { l: "Detection (D)", v: mode === "after" ? 2 : 8, c: mode === "after" ? "#4ade80" : "#f87171" }
    ];
    for (var i = 0; i < items.length; i++) {
      var it = items[i], iy = 96 + i * 32;
      out += '<text x="48" y="' + (iy + 15) + '" font-size="10.8" fill="#e4e4e7">' + escText(it.l) + '</text>';
      out += '<rect x="160" y="' + (iy + 2) + '" width="140" height="16" rx="4" fill="#0d1017"/>';
      out += '<rect x="160" y="' + (iy + 2) + '" width="' + (it.v * 14) + '" height="16" rx="4" fill="' + it.c + '"/>';
      out += '<text x="310" y="' + (iy + 15) + '" font-size="11" font-weight="700" fill="' + it.c + '">' + it.v + '</text>';
    }

    /* Fail-safe hardware box */
    out += '<rect x="372" y="56" width="318" height="142" rx="10" fill="#0d1017" stroke="' + color + '" stroke-width="1.6"/>';
    out += '<text x="392" y="80" font-size="11" font-weight="700" fill="' + color + '">' + (mode === "after" ? "FAIL-SAFE DESIGN (NC + STUCK CHECK)" : "RAW DESIGN (RUNAWAY HAZARD)") + '</text>';
    if (mode === "after") {
      out += '<text x="392" y="108" font-size="10.8" fill="#4ade80">+ Stuck 0 ticks w/ PWM &gt; 30% (150ms)</text>';
      out += '<text x="392" y="128" font-size="10.8" fill="#4ade80">+ Latches SAFE_STOP + kills motor rail</text>';
      out += '<text x="392" y="148" font-size="10.8" fill="#60a5fa">+ NC E-stop cuts power on wire snap</text>';
      out += '<text x="392" y="168" font-size="10.8" fill="#60a5fa">+ Verified by live unplug bench test</text>';
    } else {
      out += '<text x="392" y="110" font-size="10.8" fill="#f87171">1. Encoder unplugs mid-drive</text>';
      out += '<text x="392" y="132" font-size="10.8" fill="#f87171">2. PID reads speed = 0 RPM</text>';
      out += '<text x="392" y="154" font-size="10.8" fill="#f87171">3. Ramps PWM straight to 100%</text>';
      out += '<text x="392" y="176" font-size="10.8" fill="#fbbf24">4. Uncontrolled runaway crash!</text>';
    }

    out += '<rect x="30" y="210" width="660" height="44" rx="10" fill="#13161d" stroke="#282d3a" stroke-width="1"/>';
    out += '<text x="46" y="236" font-size="10.6" fill="#a1a1aa">Rule: Severity 9-10 hazards ALWAYS require independent hardware protection (NC E-stop, fuse, pull-down) even when RPN is low.</text>';
    out += "</svg>";
    return out;
  }

  ROOT.NCA_ROBOTICS_DD_VISUALS.rob_dd_fmea_failsafe = {
    surfaceId: "rob_dd_fmea_failsafe",
    catalogId: "Next Chapter Academy-visual-explainer-v1",
    analogyTitle: "An Elevator Brake Held Open by Power So Any Snapped Wire Stops It",
    ahaLine: "Fail-safe wiring makes losing power or breaking a cable equal stopping safely, and fault-injection bench tests prove your FMEA fixes actually trip.",
    initialData: { mode: "before" },
    controls: [
      {
        id: "rob_fmea_mode",
        kind: "toggle",
        bind: "/mode",
        label: "Design Stage",
        options: [
          { value: "before", label: "Before Fix (RPN 288)" },
          { value: "after", label: "Fail-Safe Fix (RPN 72)" }
        ]
      }
    ],
    steps: [
      { title: "1. List failure modes early", text: "Score Severity, Occurrence, and Detection difficulty across motors, buses, power, and code." },
      { title: "2. Default to zero energy", text: "Wire E-stops Normally Closed and add gate pull-downs so dead MCUs leave actuators off." },
      { title: "3. Verify by fault injection", text: "Physically unplug encoders and LiDAR on the bench to measure real time-to-safe-stop." }
    ],
    metrics: function (data) {
      var mode = (data && data.mode) || "before";
      return mode === "before"
        ? [
            { label: "S x O x D", value: "9 x 4 x 8", tone: "red" },
            { label: "RPN Score", value: "288 (High)", tone: "red" },
            { label: "Wire Break", value: "100% runaway", tone: "red" },
            { label: "E-Stop Rule", value: "Must be NC", tone: "blue" }
          ]
        : [
            { label: "S x O x D", value: "9 x 4 x 2", tone: "green" },
            { label: "RPN Score", value: "72 (Mitigated)", tone: "green" },
            { label: "Detect Time", value: "<= 150 ms stop", tone: "green" },
            { label: "Bench Proof", value: "Unplug test OK", tone: "blue" }
          ];
    },
    components: ddComponents("rob_dd_fmea_failsafe", "FMEA & Fail-Safe Design", "Ranking failure modes and defaulting broken hardware to zero energy"),
    renderSvg: renderFmea
  };
})();
