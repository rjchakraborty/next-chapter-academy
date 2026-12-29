(function () {
  "use strict";

  var S = (window.NCA_SIMS = window.NCA_SIMS || {});
  var D = Math.PI / 180;

  /* ---------------- Shared helpers ---------------- */

  function f(v, n) { return Number(v).toFixed(n === undefined ? 1 : n); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function add(key, o) { o.slug = key; o.mode = "lab"; S[key] = o; }
  /* Mission whose check returns [passed, hint]. Once passed, only the first sentence (the live number) is kept. */
  function M(label, fn) { return { label: label, check: function (s, o) { var r = fn(s, o); return { passed: r[0], hint: r[0] ? r[1].split(/\. (?=[A-Z])/)[0].replace(/\.$/, "") + "." : r[1] }; } }; }
  function rng(seed) {
    var r = (seed * 48271 + 11) % 2147483647 || 1;
    var u = function () { r = (r * 16807) % 2147483647; return r / 2147483647; };
    u(); u(); u();
    return u;
  }
  function gauss(u) { return Math.sqrt(-2 * Math.log(Math.max(1e-9, u()))) * Math.cos(2 * Math.PI * u()); }
  /* Last-call cache: the heavy solvers are pure, and animation re-renders with the same inputs. */
  function memo(fn) {
    var key = null, val;
    return function () {
      var j = JSON.stringify([].slice.call(arguments));
      if (j !== key) { val = fn.apply(null, arguments); key = j; }
      return val;
    };
  }
  function lbl(k, x, y, t, o) { return k.txt(x, y, t, Object.assign({ size: 12, fill: k.pal.muted }, o)); }
  function meterBar(k, x, y, w, frac, col) {
    return k.rect(x, y, w, 12, { fill: k.pal.scopeBg, rx: 3 }) + k.rect(x, y, w * cl(frac, 0, 1), 12, { fill: col, stroke: "none", rx: 3 });
  }
  function poly(pts, close) { return pts.map(function (p, i) { return (i ? "L" : "M") + f(p[0]) + " " + f(p[1]); }).join(" ") + (close ? " Z" : ""); }

  /* 2-link arm, metres and radians. elbow "down" is +acos, the same convention as lab r16. */
  function ik(l1, l2, x, y, up) {
    var r = Math.hypot(x, y), c = (r * r - l1 * l1 - l2 * l2) / (2 * l1 * l2);
    var ok = r <= l1 + l2 + 1e-9 && r >= Math.abs(l1 - l2) - 1e-9;
    var q2 = (up ? -1 : 1) * Math.acos(cl(c, -1, 1));
    return { ok: ok, r: r, q1: Math.atan2(y, x) - Math.atan2(l2 * Math.sin(q2), l1 + l2 * Math.cos(q2)), q2: q2 };
  }
  function fk(l1, l2, q1, q2) {
    var ex = l1 * Math.cos(q1), ey = l1 * Math.sin(q1);
    return { ex: ex, ey: ey, x: ex + l2 * Math.cos(q1 + q2), y: ey + l2 * Math.sin(q1 + q2) };
  }

  /* ---------------- Part 9: vision ---------------- */

  /* 9.1 Pinhole model. Full sensor is 1280 x 720; K must follow any resize. */
  function pinhole(s) {
    var W = Number(s.width), H = W * 9 / 16, full = 640 / Math.tan(s.hfov / 2 * D);
    var fx = full * W / 1280, cx = W / 2, cy = H / 2, sc = s.scale_k ? W / 1280 : 1;
    var u = fx * s.x / s.z + cx, v = fx * s.y / s.z + cy;
    var K = { fx: full * sc, cx: 640 * sc, cy: 360 * sc };
    var X = (u - K.cx) * s.depth / K.fx, Y = (v - K.cy) * s.depth / K.fx;
    var g = { x: 0.3, y: -0.1, z: 1 };
    var gu = fx * g.x / g.z + cx, gv = fx * g.y / g.z + cy;
    return { W: W, H: H, fx: fx, u: u, v: v, K: K, X: X, Y: Y, err: Math.hypot(X - s.x, Y - s.y, s.depth - s.z) * 1000,
      gu: gu, gv: gv, gap: Math.hypot(u - gu, v - gv), g: g, seen: u >= 0 && u <= W && v >= 0 && v <= H };
  }
  add("rob_ch09_l01", {
    badge: "Pinhole", title: "Pinhole Projection and the K Matrix",
    subtitle: "Drag the block in the top view, watch its pixel move, then make the software turn that pixel back into metres.",
    controls: [
      { id: "hfov", kind: "slider", label: "Horizontal field of view", min: 40, max: 100, step: 1, unit: "deg" },
      { id: "y", kind: "slider", label: "Block height Y (down is +)", min: -0.8, max: 0.8, step: 0.02, unit: "m" },
      { id: "depth", kind: "slider", label: "Depth Z the sensor reports", min: 0.5, max: 4, step: 0.05, unit: "m" },
      { id: "width", kind: "select", label: "Image fed to the detector", options: [{ value: "1280", label: "1280 x 720 (full)" }, { value: "640", label: "640 x 360 (resized)" }] },
      { id: "scale_k", kind: "toggle", label: "Scale K with the image" }
    ],
    initialState: { hfov: 60, y: -0.12, depth: 1.2, width: "640", scale_k: false, x: 0.4, z: 2 },
    onDrag: function (s, id, x, y) {
      s.z = Math.round(cl((300 - y) / 65, 0.5, 4) * 20) / 20;
      s.x = Math.round(cl((x - 180) / 65, -2.2, 2.2) * 50) / 50;
    },
    view: function (s, k) {
      var c = pinhole(s), P = k.pal, o = "", X = function (m) { return 180 + m * 65; }, Z = function (m) { return 300 - m * 65; };
      var t = Math.tan(s.hfov / 2 * D), far = Math.min(4.1, 2.5 / t);
      o += lbl(k, 20, 22, "TOP VIEW, camera frame (drag the block)");
      o += k.path("M180 300 L" + f(X(-far * t)) + " " + f(Z(far)) + " L" + f(X(far * t)) + " " + f(Z(far)) + " Z", { fill: P.sig, "fill-opacity": 0.08, stroke: P.sig, "stroke-width": 1 });
      [1, 2, 3, 4].forEach(function (m) { o += k.line(20, Z(m), 340, Z(m), "#1b1b24", 1) + lbl(k, 344, Z(m) + 4, m + " m"); });
      o += k.line(180, 300, X(s.x / s.z * Math.min(4, 2.4 * s.z / Math.max(0.01, Math.abs(s.x)))), Z(Math.min(4, 2.4 * s.z / Math.max(0.01, Math.abs(s.x)))), P.warn, 1, "4 4");
      o += k.rect(168, 296, 24, 16, { stroke: P.sig }) + lbl(k, 198, 314, "camera, Z points up the page");
      o += k.rect(X(c.g.x) - 7, Z(c.g.z) - 7, 14, 14, { fill: P.logic, stroke: "none" }) + lbl(k, X(c.g.x) + 14, Z(c.g.z) + 18, "toy, 1 m", { fill: P.logic });
      if (Math.abs(c.X) < 2.4 && s.depth <= 4.1) o += k.circle(X(c.X), Z(s.depth), 13, { fill: "none", stroke: P.err, "stroke-width": 2, "stroke-dasharray": "4 3" });
      o += k.handle("p", X(s.x), Z(s.z), "Block position", P.ok);
      var iw = 300, ih = 169, ix = 400, iy = 40, px = ix + c.u / c.W * iw, py = iy + c.v / c.H * ih;
      o += lbl(k, ix, 22, "IMAGE " + c.W + " x " + c.H + " px") + k.rect(ix, iy, iw, ih, { fill: P.scopeBg });
      o += k.line(ix + iw / 2, iy, ix + iw / 2, iy + ih, "#23232f", 1) + k.line(ix, iy + ih / 2, ix + iw, iy + ih / 2, "#23232f", 1);
      o += k.rect(ix + c.gu / c.W * iw - 11, iy + c.gv / c.H * ih - 11, 22, 22, { fill: "none", stroke: P.logic });
      if (c.seen) o += k.circle(px, py, 6, { fill: P.ok });
      else o += k.txt(ix + iw / 2, iy + ih - 12, "block is outside the frame", { anchor: "middle", fill: P.err });
      o += k.txt(400, 236, "u = " + f(c.fx, 0) + " * " + f(s.x, 2) + " / " + f(s.z, 2) + " + " + f(c.W / 2, 0) + " = " + f(c.u, 1), { mono: true, size: 12 });
      o += k.txt(400, 256, "v = " + f(c.fx, 0) + " * " + f(s.y, 2) + " / " + f(s.z, 2) + " + " + f(c.H / 2, 0) + " = " + f(c.v, 1), { mono: true, size: 12 });
      o += k.txt(400, 284, "software K: fx " + f(c.K.fx, 0) + ", cx " + f(c.K.cx, 0) + ", cy " + f(c.K.cy, 0), { mono: true, size: 12, fill: Math.abs(c.K.fx - c.fx) < 1 ? P.ok : P.err });
      o += k.txt(400, 304, "back-projected X " + f(c.X, 2) + " m, Y " + f(c.Y, 2) + " m", { mono: true, size: 12, fill: c.err <= 10 ? P.ok : P.err });
      return { svg: k.svg(326, "Top view of camera and block beside the image it produces", o), c: c,
        summary: "u=" + f(c.u, 0) + " v=" + f(c.v, 0) + " fx=" + f(c.fx, 0) + " 3D error " + f(c.err, 0) + " mm",
        meters: [
          { k: "True fx for this image", v: f(c.fx, 1) + " px", tone: "sig" },
          { k: "Pixel (u, v)", v: f(c.u, 0) + ", " + f(c.v, 0), tone: c.seen ? "ok" : "err" },
          { k: "3D position error", v: f(c.err, 0) + " mm", tone: c.err <= 10 ? "ok" : "err" },
          { k: "1 px here equals", v: f(s.z / c.fx * 1000, 2) + " mm" }
        ] };
    },
    missions: [
      M("The detector runs on the 640 px image: make the back-projected block land within 10 mm of the real one.", function (s, o) {
        if (s.width !== "640") return [false, "Keep the resized 640 px image, that is what runs in real time."];
        if (!o.c.seen) return [false, "The block left the image. Bring it back inside the blue wedge."];
        if (!s.scale_k) return [false, "Error " + f(o.c.err, 0) + " mm. The software still uses fx " + f(o.c.K.fx, 0) + " but this image has fx " + f(o.c.fx, 0) + "."];
        return [o.c.err <= 10, "Error " + f(o.c.err, 0) + " mm. K is right now, so match the reported depth " + f(s.depth, 2) + " m to the true " + f(s.z, 2) + " m."];
      }),
      M("Fool the camera: put the block at 3 m or more, on the same pixel as the purple toy 1 m away.", function (s, o) {
        if (s.z < 3) return [false, "The block is only " + f(s.z, 2) + " m away. Push it to 3 m or more."];
        return [o.c.gap <= 6, o.c.gap <= 6 ? "Same pixel, three times the distance: one image cannot tell you depth." : "Still " + f(o.c.gap, 0) + " px from the toy. Scale X and Y by the same factor as Z."];
      })
    ],
    solutions: [{ scale_k: true, depth: 2 }, { x: 0.9, y: -0.3, z: 3 }]
  });

  /* 9.1 extra: Brown-Conrady radial distortion on a 9 x 6 grid, lens of the worked example (fx 924.3, 1280 x 720). */
  var LFX = 924.3;
  function boardPts(full) {
    var out = [], w = full ? 0.66 : 0.2, h = full ? 0.36 : 0.12;
    for (var j = 0; j < 6; j++) for (var i = 0; i < 9; i++) out.push([(-1 + i / 4) * w, (-1 + j / 2.5) * h]);
    return out;
  }
  function distort(p, k1, k2) { var r2 = p[0] * p[0] + p[1] * p[1], g = 1 + k1 * r2 + k2 * r2 * r2; return [p[0] * g, p[1] * g]; }
  function undistort(d, k1, k2) {
    var p = [d[0], d[1]];
    for (var n = 0; n < 40; n++) { var r2 = p[0] * p[0] + p[1] * p[1], g = Math.max(0.3, 1 + k1 * r2 + k2 * r2 * r2); p = [d[0] / g, d[1] / g]; }
    return p;
  }
  function seen(s, full) {
    var u = rng(7);
    return boardPts(full).map(function (p) { var d = distort(p, s.k1, s.k2); return [d[0] + gauss(u) * s.noise / LFX, d[1] + gauss(u) * s.noise / LFX]; });
  }
  function rmsPx(ideal, obs, k1, k2) {
    return LFX * Math.sqrt(sum(ideal.map(function (p, i) { var d = distort(p, k1, k2); return Math.pow(d[0] - obs[i][0], 2) + Math.pow(d[1] - obs[i][1], 2); })) / ideal.length);
  }
  /* Known board pose and K, so the residual is linear in k1 and k2: ordinary 2 x 2 least squares. */
  function fitK(s) {
    var full = s.views === "full", id = boardPts(full), ob = seen(s, full), a = 0, b = 0, c = 0, d = 0, e = 0;
    id.forEach(function (p, i) {
      var r2 = p[0] * p[0] + p[1] * p[1];
      [0, 1].forEach(function (q) {
        var A = p[q] * r2, B = A * r2, y = ob[i][q] - p[q];
        a += A * A; b += A * B; c += B * B; d += A * y; e += B * y;
      });
    });
    var det = a * c - b * b;
    s.m1 = cl((c * d - b * e) / det, -0.6, 0.4); s.m2 = cl((a * e - b * d) / det, -0.4, 0.4);
  }
  add("rob_lens_distortion", {
    badge: "Lens", title: "Barrel Distortion: Fit k1 and k2",
    subtitle: "The left grid is what the lens records. Solve for the lens so the undistorted grid on the right comes out straight.",
    controls: [
      { id: "k1", kind: "slider", label: "Real lens k1", min: -0.35, max: 0.2, step: 0.01, format: function (v) { return f(v, 2); } },
      { id: "k2", kind: "slider", label: "Real lens k2", min: 0, max: 0.12, step: 0.01, format: function (v) { return f(v, 2); } },
      { id: "noise", kind: "slider", label: "Corner detection noise", min: 0, max: 1, step: 0.05, unit: "px" },
      { id: "views", kind: "select", label: "Checkerboard photos cover", options: [{ value: "center", label: "Centre of the frame only" }, { value: "full", label: "Whole frame to the corners" }] },
      { id: "m1", kind: "slider", label: "Your model k1", min: -0.6, max: 0.4, step: 0.001, format: function (v) { return f(v, 3); } },
      { id: "m2", kind: "slider", label: "Your model k2", min: -0.4, max: 0.4, step: 0.001, format: function (v) { return f(v, 3); } },
      { id: "fit", kind: "button", label: "Least-squares fit from the photos" }
    ],
    initialState: { k1: -0.28, k2: 0.06, noise: 0.3, views: "center", m1: 0, m2: 0 },
    onAction: function (s, id) { if (id === "fit") fitK(s); },
    view: function (s, k) {
      var P = k.pal, full = s.views === "full", idAll = boardPts(true), obAll = seen({ k1: s.k1, k2: s.k2, noise: 0 }, true);
      var fitErr = rmsPx(boardPts(full), seen(s, full), s.m1, s.m2);
      var un = obAll.map(function (p) { return undistort(p, s.m1, s.m2); });
      var edge = LFX * Math.max.apply(null, un.map(function (p, i) { return Math.hypot(p[0] - idAll[i][0], p[1] - idAll[i][1]); }));
      var o = "", draw = function (pts, ox, col, ideal) {
        var X = function (p) { return ox + p[0] * 222; }, Y = function (p) { return 142 + p[1] * 222; }, g = "";
        for (var j = 0; j < 6; j++) g += k.path(poly(pts.slice(j * 9, j * 9 + 9).map(function (p) { return [X(p), Y(p)]; })), { stroke: col, "stroke-width": 1.5 });
        for (var i = 0; i < 9; i++) g += k.path(poly([0, 1, 2, 3, 4, 5].map(function (r) { var p = pts[r * 9 + i]; return [X(p), Y(p)]; })), { stroke: col, "stroke-width": 1.5 });
        if (ideal) idAll.forEach(function (p) { g += k.circle(X(p), Y(p), 2.2, { fill: P.muted }); });
        return g;
      };
      o += lbl(k, 20, 22, "RECORDED BY THE LENS") + k.rect(20, 34, 325, 216, { fill: P.scopeBg }) + draw(obAll, 182, P.warn, false);
      if (!full) o += k.rect(182 - 0.2 * 222 - 6, 142 - 0.12 * 222 - 6, 0.4 * 222 + 12, 0.24 * 222 + 12, { fill: P.sig, "fill-opacity": 0.12, stroke: P.sig });
      o += lbl(k, 182, 246, full ? "photos cover every corner" : "photos cover only the blue box", { anchor: "middle", fill: full ? P.ok : P.sig });
      o += lbl(k, 375, 22, "AFTER UNDISTORT WITH YOUR MODEL (grey dots = truth)") + k.rect(375, 34, 325, 216, { fill: P.scopeBg }) + draw(un, 537, edge < 2 ? P.ok : P.err, true);
      o += k.txt(20, 278, "x_d = x (1 + k1 r^2 + k2 r^4)   lens " + f(s.k1, 2) + ", " + f(s.k2, 2) + "   model " + f(s.m1, 3) + ", " + f(s.m2, 3), { mono: true, size: 12 });
      return { svg: k.svg(292, "Distorted grid and the grid after undistortion", o), fitErr: fitErr, edge: edge, summary: "fit " + f(fitErr, 2) + " px, corner error " + f(edge, 1) + " px",
        meters: [
          { k: "RMS on your photos", v: f(fitErr, 2) + " px", tone: fitErr < 0.5 ? "ok" : "err" },
          { k: "Worst error in full frame", v: f(edge, 1) + " px", tone: edge < 2 ? "ok" : "err" },
          { k: "Lens shift at grid corner", v: f(LFX * Math.hypot(obAll[0][0] - idAll[0][0], obAll[0][1] - idAll[0][1]), 0) + " px", tone: "sig" },
          { k: "Lens type", v: s.k1 < 0 ? "barrel" : s.k1 > 0 ? "pincushion" : "no k1" }
        ] };
    },
    missions: [
      M("Get the RMS on your photos under 0.5 px, as OpenCV would report it.", function (s, o) { return [o.fitErr < 0.5, "RMS is " + f(o.fitErr, 2) + " px. Use the fit button or move the model k1 toward the lens."]; }),
      M("Now make it true: worst error below 2 px over the whole frame, with at least 0.3 px corner noise.", function (s, o) {
        if (s.noise < 0.3) return [false, "Real corner detection is noisy. Set noise to 0.3 px or more."];
        if (Math.abs(s.k1) < 0.2) return [false, "Keep a wide-angle lens: real k1 at or beyond 0.20 in size."];
        return [o.edge < 2, o.edge < 2 ? "Straight to the corners, " + f(o.edge, 1) + " px worst." : "RMS on the photos is " + f(o.fitErr, 2) + " px, yet the frame corner is " + f(o.edge, 1) + " px off. Cover the whole frame, then fit again."];
      })
    ],
    solutions: [{ m1: -0.262 }, { views: "full", m1: -0.28, m2: 0.06 }]
  });

  /* 9.2 Detection metrics on a fixed scored set of raw detector boxes: [x, y, w, h, score]. */
  var GT = [[24, 40, 62, 46], [120, 30, 50, 60], [205, 44, 70, 40], [300, 34, 46, 58], [30, 132, 58, 50], [118, 138, 70, 42], [214, 128, 48, 60], [292, 142, 66, 40]];
  var DET = [
    [27, 42, 62, 46, 0.94], [31, 47, 60, 44, 0.71], [118, 33, 52, 58, 0.9], [126, 38, 48, 56, 0.62], [203, 42, 70, 42, 0.86],
    [302, 37, 46, 56, 0.8], [308, 30, 44, 60, 0.55], [33, 130, 56, 52, 0.66], [116, 140, 70, 42, 0.48], [216, 131, 48, 58, 0.36],
    [296, 145, 64, 38, 0.31], [160, 96, 34, 26, 0.58], [262, 100, 40, 24, 0.42], [92, 98, 26, 28, 0.27], [330, 104, 30, 26, 0.2], [208, 50, 66, 40, 0.5]
  ];
  function iou(a, b) {
    var w = Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])), h = Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
    return w * h / (a[2] * a[3] + b[2] * b[3] - w * h);
  }
  function evalDet(s, thr) {
    var d = DET.map(function (b, i) { return i === 0 ? [s.bx, s.by, b[2], b[3], b[4], i] : b.concat(i); }).filter(function (b) { return b[4] >= thr - 1e-9; }).sort(function (a, b) { return b[4] - a[4]; });
    var kept = [], cut = [];
    d.forEach(function (b) { (kept.some(function (q) { return iou(q, b) > s.nms; }) ? cut : kept).push(b); });
    var used = {}, tp = 0;
    kept.forEach(function (b) {
      var best = -1, bi = Number(s.match);
      GT.forEach(function (g, i) { var v = iou(g, b); if (!used[i] && v >= bi) { best = i; bi = v; } });
      b.hit = best >= 0;
      if (b.hit) { used[best] = true; tp += 1; }
    });
    return { kept: kept, cut: cut, tp: tp, fp: kept.length - tp, fn: GT.length - tp, p: kept.length ? tp / kept.length : 1, r: tp / GT.length, used: used };
  }
  add("rob_ch09_l02", {
    badge: "Detector", title: "Threshold, IoU and NMS on Real Boxes",
    subtitle: "Eight real cables on a floor, sixteen raw detector boxes. Drag the cutoff along the score line and drag the blue box to change its overlap.",
    controls: [
      { id: "thr", kind: "slider", label: "Confidence threshold", min: 0.05, max: 0.95, step: 0.01, format: function (v) { return f(v, 2); } },
      { id: "nms", kind: "slider", label: "NMS IoU threshold", min: 0.05, max: 0.95, step: 0.05, format: function (v) { return f(v, 2); } },
      { id: "match", kind: "select", label: "IoU needed to count as a hit", options: [{ value: "0.5", label: "0.50 (is it there?)" }, { value: "0.75", label: "0.75 (tight enough to grasp)" }] }
    ],
    initialState: { thr: 0.7, nms: 0.9, match: "0.5", bx: 50, by: 60 },
    onDrag: function (s, id, x, y) {
      if (id === "box") { s.bx = Math.round(cl(x - 20 - 31, 0, 300)); s.by = Math.round(cl(y - 40 - 23, 0, 170)); }
      else s.thr = Math.round(cl(0.05 + (x - 20) / 370 * 0.9, 0.05, 0.95) * 100) / 100;
    },
    view: function (s, k) {
      var P = k.pal, e = evalDet(s, s.thr), o = lbl(k, 20, 24, "CAMERA IMAGE after threshold and NMS") + k.rect(20, 40, 370, 210, { fill: P.scopeBg });
      GT.forEach(function (g, i) { o += k.rect(20 + g[0], 40 + g[1], g[2], g[3], { fill: e.used[i] ? "#15301f" : "#3a1a1c", stroke: e.used[i] ? P.ok : P.err, "stroke-dasharray": "4 3" }); });
      e.kept.forEach(function (b) {
        var c = b[5] === 0 ? P.sig : b.hit ? P.ok : P.warn;
        o += k.rect(20 + b[0], 40 + b[1], b[2], b[3], { fill: "none", stroke: c, "stroke-width": 2 });
      });
      var shown = [];
      e.kept.forEach(function (b) {
        if (shown.some(function (q) { return Math.abs(q[0] - b[0]) < 34 && Math.abs(q[1] - b[1]) < 14; })) return;
        shown.push(b); o += lbl(k, 23 + b[0], 36 + b[1], f(b[4], 2), { fill: b.hit ? P.ok : P.warn, mono: true });
      });
      var on = s.thr <= 0.94;
      if (on) o += k.handle("box", 20 + s.bx + 31, 40 + s.by + 23, "Blue predicted box", P.sig, 7);
      var hx = 20 + (s.thr - 0.05) / 0.9 * 370;
      o += k.line(20, 285, 390, 285, P.borderStrong, 3);
      DET.forEach(function (b) { o += k.line(20 + (b[4] - 0.05) / 0.9 * 370, 277, 20 + (b[4] - 0.05) / 0.9 * 370, 285, b[4] >= s.thr ? P.ok : P.muted, 2); });
      o += k.handle("thr", hx, 285, "Confidence threshold", P.warn) + lbl(k, 20, 314, "score 0.05") + lbl(k, 390, 314, "0.95", { anchor: "end" }) + lbl(k, 205, 314, "each tick is one raw box", { anchor: "middle" });
      var pts = [];
      for (var t = 95; t >= 5; t--) { var q = evalDet(s, t / 100); pts.push([q.r, q.p]); }
      var ch = k.chart({ x: 410, y: 20, w: 300, h: 245, xmin: 0, xmax: 1, ymin: 0, ymax: 1, title: "Precision against recall", xlabel: "recall", series: [{ pts: pts, color: P.sig }] });
      o += ch.svg + k.circle(ch.px(e.r), ch.py(e.p), 7, { fill: P.warn, stroke: "#fff" });
      o += k.txt(424, 290, "TP " + e.tp + "   FP " + e.fp + "   FN " + e.fn + "   removed by NMS " + e.cut.length, { mono: true, size: 12 });
      var bi = iou(GT[0], [s.bx, s.by, 62, 46]);
      o += k.txt(424, 312, "blue box IoU with its cable: " + f(bi, 2), { mono: true, size: 12, fill: bi >= Number(s.match) ? P.ok : P.err });
      return { svg: k.svg(326, "Detections on the image and the precision recall curve", o), e: e, bi: bi, summary: "P=" + f(e.p, 2) + " R=" + f(e.r, 2),
        meters: [
          { k: "Precision TP/(TP+FP)", v: f(e.p, 2), tone: e.p >= 0.7 ? "ok" : "warn" },
          { k: "Recall TP/(TP+FN)", v: f(e.r, 2), tone: e.r >= 0.85 ? "ok" : "err" },
          { k: "Missed cables", v: String(e.fn), tone: e.fn ? "err" : "ok" },
          { k: "Blue box IoU", v: f(bi, 2), tone: "sig" }
        ] };
    },
    missions: [
      M("Safety robot: find all eight cables (recall 1.00) with precision of at least 0.70.", function (s, o) {
        if (o.bi < Number(s.match)) return [false, "The blue box has IoU " + f(o.bi, 2) + ", so its cable counts as missed. Drag the box onto it."];
        if (o.e.r < 1) return [false, "Recall " + f(o.e.r, 2) + ": " + o.e.fn + " cable(s) missed. Lower the threshold."];
        return [o.e.p >= 0.7, "Recall 1.00, precision " + f(o.e.p, 2) + " with " + o.e.fp + " false box(es). Let NMS remove more duplicates."];
      }),
      M("Gripper: at IoU 0.75, reach precision 1.00 while still finding at least five cables.", function (s, o) {
        if (s.match !== "0.75") return [false, "Switch the hit rule to IoU 0.75."];
        return [o.e.p >= 1 && o.e.tp >= 5, "Precision " + f(o.e.p, 2) + " with " + o.e.tp + " hits. " + (o.bi < 0.75 ? "The blue box IoU is only " + f(o.bi, 2) + "." : "Move the threshold between the good and the bad scores.")];
      })
    ],
    solutions: [{ thr: 0.3, nms: 0.45, bx: 25, by: 41 }, { thr: 0.6, nms: 0.45, match: "0.75", bx: 25, by: 41 }]
  });

  /* 9.3 Stereo. Matcher searches at most 128 px of disparity. */
  add("rob_ch09_l03", {
    badge: "Stereo", title: "Stereo Depth: Z = f B / d",
    subtitle: "Drag the target away from the two cameras and watch the red depth band grow with the square of distance.",
    controls: [
      { id: "fx", kind: "slider", label: "Focal length f", min: 300, max: 1200, step: 10, unit: "px" },
      { id: "b", kind: "slider", label: "Baseline B", min: 3, max: 30, step: 0.5, unit: "cm" },
      { id: "dd", kind: "slider", label: "Disparity noise", min: 0.1, max: 2, step: 0.1, unit: "px" }
    ],
    initialState: { fx: 600, b: 6, dd: 0.5, x: 0.24, z: 2 },
    onDrag: function (s, id, x, y) { s.z = Math.round(cl((290 - y) / 58, 0.3, 4.4) * 20) / 20; s.x = Math.round(cl((x - 190) / 58, -1.8, 1.8) * 50) / 50; },
    view: function (s, k) {
      var P = k.pal, fb = s.fx * s.b / 100, d = fb / s.z, zmin = fb / 128, errAt = function (z) { return z * z / fb * s.dd; }, err = errAt(s.z);
      var uL = s.fx * (s.x + s.b / 200) / s.z + 320, uR = s.fx * (s.x - s.b / 200) / s.z + 320, X = function (m) { return 190 + m * 58; }, Y = function (m) { return 290 - m * 58; };
      var blind = s.z < zmin, near = fb / (d + s.dd), far = d > s.dd ? Math.min(4.9, fb / (d - s.dd)) : 4.9;
      var o = lbl(k, 20, 22, "TOP VIEW (drag the target)");
      [1, 2, 3, 4].forEach(function (m) { o += k.line(40, Y(m), 340, Y(m), "#1b1b24", 1) + lbl(k, 20, Y(m) + 4, m + "m"); });
      o += k.rect(40, Y(zmin), 300, 290 - Y(zmin), { fill: P.err, "fill-opacity": 0.12, stroke: "none", rx: 0 }) + lbl(k, 338, 286, "blind below " + f(zmin, 2) + " m", { anchor: "end", fill: P.err });
      var cL = X(-s.b / 200), cR = X(s.b / 200);
      o += k.line(cL, 290, X(s.x), Y(s.z), P.sig, 1.5) + k.line(cR, 290, X(s.x), Y(s.z), P.ok, 1.5);
      o += k.line(X(s.x * near / s.z), Y(near), X(s.x * far / s.z), Y(far), P.err, 7);
      o += k.circle(cL, 293, 5, { fill: P.sig }) + k.circle(cR, 293, 5, { fill: P.ok }) + lbl(k, 190, 316, "B = " + f(s.b, 1) + " cm (left blue, right green)", { anchor: "middle" });
      o += k.handle("t", X(s.x), Y(s.z), "Target position", P.warn);
      var strip = function (y, u, c, n) { return lbl(k, 380, y + 15, n) + k.rect(424, y, 270, 20, { fill: P.scopeBg }) + (u >= 0 && u <= 640 ? k.rect(424 + u / 640 * 270 - 3, y, 6, 20, { fill: c, stroke: "none", rx: 1 }) + k.txt(690, y + 15, "u=" + f(u), { anchor: "end", mono: true, size: 12 }) : k.txt(559, y + 15, "out of view", { anchor: "middle", size: 12, fill: P.err })); };
      o += strip(16, uL, P.sig, "left") + strip(42, uR, P.ok, "right");
      o += k.txt(380, 86, "d = " + f(uL, 1) + " - " + f(uR, 1) + " = " + f(d, 1) + " px", { mono: true, size: 12 }) + k.txt(380, 104, "Z = " + f(fb, 1) + " / " + f(d, 1) + " = " + f(s.z, 2) + " m", { mono: true, size: 12 });
      var pts = [], ymax = Math.max(0.1, errAt(4.4) * 100);
      for (var z = 0.3; z <= 4.41; z += 0.1) pts.push([z, errAt(z) * 100]);
      var ch = k.chart({ x: 366, y: 114, w: 344, h: 206, xmin: 0, xmax: 4.4, ymin: 0, ymax: ymax, title: "Depth error (cm)", xlabel: "distance Z (m)", series: [{ pts: pts, color: P.err }] });
      o += ch.svg + k.circle(ch.px(s.z), ch.py(err * 100), 6, { fill: P.warn });
      var vis = uL >= 0 && uL <= 640 && uR >= 0 && uR <= 640;
      return { svg: k.svg(330, "Stereo triangulation from above, two image rows and the error curve", o), err: err, zmin: zmin, err3: errAt(3), blind: blind, vis: vis, d: d,
        summary: "Z=" + f(s.z, 2) + " m d=" + f(d) + " px error +/-" + f(err * 100) + " cm",
        meters: [
          { k: "Disparity d", v: f(d, 1) + " px", tone: blind ? "err" : "sig" },
          { k: "Depth error here", v: "+/- " + f(err * 100, 1) + " cm", tone: err <= 0.03 ? "ok" : "warn" },
          { k: "Error at 3 m", v: "+/- " + f(errAt(3) * 100, 1) + " cm", tone: errAt(3) <= 0.08 ? "ok" : "err" },
          { k: "Closest usable range", v: f(zmin, 2) + " m", tone: zmin <= 0.5 ? "ok" : "warn" }
        ] };
    },
    missions: [
      M("Hold depth error to 3 cm on a target at 2 m or farther, with 0.5 px of disparity noise.", function (s, o) {
        if (s.dd < 0.5) return [false, "Keep disparity noise at 0.5 px or more, that is what matchers deliver."];
        if (s.z < 2) return [false, "The target is at " + f(s.z, 2) + " m. Error is easy up close, move it to 2 m or more."];
        if (!o.vis || o.blind) return [false, "The target must appear in both images and need less than 128 px of disparity."];
        return [o.err <= 0.03, "Error is " + f(o.err * 100, 1) + " cm. Increase f times B."];
      }),
      M("One rig for both jobs: usable from 0.5 m, and at most 8 cm error at 3 m, with 0.5 px noise.", function (s, o) {
        if (s.dd < 0.5) return [false, "Keep disparity noise at 0.5 px or more."];
        if (o.zmin > 0.5) return [false, "Blind below " + f(o.zmin, 2) + " m: near targets need more than 128 px of disparity. Reduce f times B."];
        return [o.err3 <= 0.08, "Error at 3 m is " + f(o.err3 * 100, 1) + " cm. Increase f times B a little."];
      })
    ],
    solutions: [{ b: 12 }, { b: 10 }]
  });

  /* 9.4 INT8. Activations: seeded Laplace-like samples; night frames have a longer tail. */
  var ACTS = (function () {
    var u = rng(21), day = [], night = [];
    for (var i = 0; i < 1500; i++) { day.push(-Math.log(Math.max(1e-6, u())) * 0.7); night.push(-Math.log(Math.max(1e-6, u())) * 1.6); }
    return { day: day, night: night, max: { day: Math.max.apply(null, day), night: Math.max.apply(null, night) } };
  })();
  function quant(range, prec) {
    var clip = 0, e2 = 0, p2 = 0, sc = range / 255, all = ACTS.day.concat(ACTS.night);
    all.forEach(function (x) {
      var q = prec === "fp32" ? x : Math.min(255, Math.round(x / sc)) * sc;
      if (prec !== "fp32" && x > range) clip += 1;
      e2 += (x - q) * (x - q); p2 += x * x;
    });
    return { clip: clip / all.length, snr: e2 > 0 ? 10 * Math.log10(p2 / e2) : 99, step: sc };
  }
  add("rob_ch09_l04", {
    badge: "INT8", title: "Quantise, Calibrate, and Beat the Deadline",
    subtitle: "Drag the clip point on the activation histogram, choose a precision, and keep the board cool enough to hold its clock.",
    controls: [
      { id: "prec", kind: "select", label: "Model precision", options: [{ value: "fp32", label: "FP32 everywhere" }, { value: "int8", label: "Static INT8 everywhere" }, { value: "mixed", label: "INT8 backbone, FP32 head" }] },
      { id: "cal_day", kind: "button", label: "Calibrate min-max on daylight photos" },
      { id: "cal_all", kind: "button", label: "Calibrate min-max on day and night photos" },
      { id: "range", kind: "slider", label: "Activation clip point", min: 0.5, max: 24, step: 0.1, format: function (v) { return f(v, 1); } },
      { id: "amb", kind: "slider", label: "Air inside the enclosure", min: 20, max: 60, step: 1, unit: "C" },
      { id: "sink", kind: "toggle", label: "Heatsink fitted" }
    ],
    initialState: { prec: "fp32", range: 3, amb: 45, sink: false },
    onDrag: function (s, id, x) { s.range = Math.round(cl((x - 64) / 304 * 24, 0.5, 24) * 10) / 10; },
    onAction: function (s, id) { s.range = Math.round((id === "cal_day" ? ACTS.max.day : ACTS.max.night) * 10) / 10; },
    view: function (s, k) {
      var P = k.pal, q = quant(s.range, s.prec), W = s.prec === "fp32" ? 8 : 6, Rth = s.sink ? 5 : 9;
      var free = s.amb + Rth * W, clock = free > 80 ? cl((80 - s.amb) / (Rth * W), 0.3, 1) : 1, T = s.amb + Rth * W * clock;
      var base = [["capture", 12, 0], ["resize", 7, 1], [s.prec === "fp32" ? "FP32 model" : s.prec === "int8" ? "INT8 model" : "mixed model", s.prec === "fp32" ? 148 : s.prec === "int8" ? 46 : 51, 1], ["NMS", 6, 1]];
      var st = base.map(function (b) { return [b[0], b[2] ? b[1] / clock : b[1]]; }), tot = sum(st.map(function (b) { return b[1]; }));
      var bins = [], i, m = 0;
      for (i = 0; i < 48; i++) bins.push([0, 0]);
      ACTS.day.forEach(function (x) { bins[Math.min(47, Math.floor(x * 2))][0]++; }); ACTS.night.forEach(function (x) { bins[Math.min(47, Math.floor(x * 2))][1]++; });
      bins.forEach(function (b) { m = Math.max(m, Math.log(1 + b[0]), Math.log(1 + b[1])); });
      var o = lbl(k, 20, 22, "ACTIVATIONS IN THE FIELD (log count, drag the clip point)") + k.rect(64, 34, 304, 170, { fill: P.scopeBg, rx: 2 });
      var cx = 64 + s.range / 24 * 304;
      bins.forEach(function (b, n) {
        var x = 64 + n * 304 / 48;
        o += k.rect(x, 204 - Math.log(1 + b[1]) / m * 150, 5.6, Math.log(1 + b[1]) / m * 150, { fill: P.logic, stroke: "none", rx: 0, "fill-opacity": 0.75 });
        o += k.rect(x + 1.2, 204 - Math.log(1 + b[0]) / m * 150, 3.2, Math.log(1 + b[0]) / m * 150, { fill: P.warn, stroke: "none", rx: 0 });
      });
      o += k.rect(cx, 34, 368 - cx, 170, { fill: P.err, "fill-opacity": 0.16, stroke: "none", rx: 0 }) + k.line(cx, 34, cx, 204, P.err, 2) + k.handle("clip", cx, 52, "Activation clip point", P.err);
      o += lbl(k, 64, 222, "0") + lbl(k, 368, 222, "24", { anchor: "end" }) + lbl(k, 216, 222, "activation value", { anchor: "middle" });
      o += k.rect(64, 234, 12, 12, { fill: P.warn }) + lbl(k, 82, 244, "daylight frames") + k.rect(200, 234, 12, 12, { fill: P.logic }) + lbl(k, 218, 244, "night frames");
      o += k.txt(64, 272, s.prec === "fp32" ? "FP32: no quantisation" : "scale = " + f(s.range, 1) + " / 255 = " + f(q.step, 4) + " per step", { mono: true, size: 12 });
      o += lbl(k, 400, 22, "TIME PER FRAME (deadline 100 ms)");
      var x0 = 400, sc = 300 / Math.max(300, tot), cols = [P.muted, P.sig, P.ok, P.warn];
      st.forEach(function (b, n) { o += k.rect(x0, 36, b[1] * sc, 34, { fill: cols[n], stroke: P.bg, rx: 1 }); x0 += b[1] * sc; });
      o += k.line(400 + 100 * sc, 30, 400 + 100 * sc, 76, P.err, 2);
      st.forEach(function (b, n) { o += k.rect(400, 88 + n * 22, 12, 12, { fill: cols[n], stroke: "none" }) + k.txt(420, 99 + n * 22, b[0], { size: 12 }) + k.txt(690, 99 + n * 22, f(b[1], 0) + " ms", { size: 12, mono: true, anchor: "end" }); });
      o += k.line(400, 180, 690, 180, P.border, 1) + k.txt(420, 200, "total", { weight: "700" }) + k.txt(690, 200, f(tot, 0) + " ms", { mono: true, anchor: "end", weight: "700", fill: tot <= 100 ? P.ok : P.err });
      o += lbl(k, 400, 232, "chip " + f(T, 0) + " C, clock " + f(clock * 100, 0) + "%") + meterBar(k, 400, 240, 290, (T - 20) / 70, T >= 79.9 ? P.err : P.ok) + lbl(k, 690, 270, T >= 79.9 ? "throttled at 80 C" : "below the 80 C limit", { anchor: "end", fill: T >= 79.9 ? P.err : P.ok });
      return { svg: k.svg(288, "Activation histogram with clip point and per-stage latency", o), q: q, tot: tot, clock: clock, T: T,
        summary: s.prec + " " + f(tot, 0) + " ms, clipped " + f(q.clip * 100, 2) + "%",
        meters: [
          { k: "End-to-end", v: f(tot, 0) + " ms", tone: tot <= 100 ? "ok" : "err" },
          { k: "Frame rate", v: f(1000 / tot, 1) + " fps" },
          { k: "Activations clipped", v: f(q.clip * 100, 2) + "%", tone: q.clip <= 0.001 ? "ok" : "err" },
          { k: "Signal to quant. noise", v: s.prec === "fp32" ? "no loss" : f(q.snr, 1) + " dB", tone: q.snr >= 38 ? "ok" : "warn" }
        ] };
    },
    missions: [
      M("Meet the 100 ms deadline with the enclosure at 45 C or hotter.", function (s, o) {
        if (s.amb < 45) return [false, "The robot runs sealed in the sun. Keep the inside air at 45 C or more."];
        return [o.tot <= 100, "Total is " + f(o.tot, 0) + " ms at " + f(o.clock * 100, 0) + "% clock. " + (s.prec === "fp32" ? "The model stage dominates." : "The chip is throttling, move the heat out.")];
      }),
      M("Meet it with a quantised model whose signal-to-noise is at least 38 dB and at most 0.1% of values clip.", function (s, o) {
        if (s.prec === "fp32") return [false, "Pick a quantised model."];
        if (o.q.clip > 0.001) return [false, f(o.q.clip * 100, 2) + "% of field activations clip. Calibrate on frames that include night."];
        if (o.q.snr < 38) return [false, "Only " + f(o.q.snr, 1) + " dB. " + (s.range < ACTS.max.night ? "The few clipped peaks are the largest values, so they cost the most. Widen the range." : "The range is too wide, so each step is " + f(o.q.step, 3) + ".")];
        return [o.tot <= 100 && s.amb >= 45, "Accuracy is fine. Total is " + f(o.tot, 0) + " ms at " + s.amb + " C air; needs 100 ms at 45 C or more."];
      })
    ],
    solutions: [{ prec: "int8", sink: true }, { prec: "mixed", sink: true, range: 14.4 }]
  });

  /* 9.5 Event simulation: 15 fps camera, one detector thread, one CPU stall, KEEP_LAST queue. */
  var PER = 1000 / 15;
  var syncRun = memo(function (q, inf, stall, age, keep, lag, slop) {
    var pend = [], next = 0, now = 0, out = [], over = 0, unpaired = 0, frames = [], n = 45, S0 = 700, u = rng(5);
    for (var i = 0; i < n; i++) {
      var t = i * PER, dep = [], j;
      for (j = -2; j <= 2; j++) dep.push((i + j) * PER + lag);
      var mm = Math.min.apply(null, dep.map(function (d) { return Math.abs(d - t); })) + u() * 6;
      frames.push({ t: t, mm: mm, ok: mm <= slop, st: "wait" });
    }
    while (true) {
      while (next < n && frames[next].t <= now) {
        var fr = frames[next++];
        if (!fr.ok) { unpaired++; fr.st = "unpaired"; continue; }
        pend.push(fr);
        if (pend.length > q) { pend.shift().st = "overwritten"; over++; }
      }
      if (!pend.length) { if (next >= n) break; now = frames[next].t; continue; }
      if (stall > 0 && now >= S0 && now < S0 + stall) { now = S0 + stall; continue; }
      var g = pend.shift(), a = now, b = now + inf;
      if (stall > 0 && a < S0 && b > S0) b += stall;
      now = b; g.a = a; g.b = b; g.age = b - g.t;
      g.st = (keep ? g.age : 0) > age ? "rejected" : "used";
      out.push(g);
    }
    var used = out.filter(function (g) { return g.st === "used"; });
    return { frames: frames, out: out, over: over, unpaired: unpaired, used: used.length, rej: out.length - used.length, worst: used.length ? Math.max.apply(null, used.map(function (g) { return g.age; })) : 0, end: 3000, S0: S0, mm: used.length ? Math.max.apply(null, used.map(function (g) { return g.mm; })) : 0 };
  });
  add("rob_ch09_l05", {
    badge: "Timestamps", title: "Stale Frames, Queue Depth and Message Sync",
    subtitle: "Three seconds of a 15 fps camera with one CPU stall. Configure the node so the robot never steers on an old picture.",
    controls: [
      { id: "q", kind: "slider", label: "Subscriber queue depth", min: 1, max: 30, step: 1 },
      { id: "keep", kind: "toggle", label: "Keep the capture stamp (off = now())" },
      { id: "age", kind: "slider", label: "max_age_ms gate", min: 60, max: 1000, step: 10, unit: "ms" },
      { id: "slop", kind: "slider", label: "RGB-depth sync slop", min: 1, max: 60, step: 1, unit: "ms" },
      { id: "lag", kind: "slider", label: "Depth stamp offset", min: 0, max: 66, step: 1, unit: "ms" },
      { id: "inf", kind: "slider", label: "Detector time", min: 15, max: 120, step: 5, unit: "ms" },
      { id: "stall", kind: "slider", label: "CPU stall", min: 0, max: 1200, step: 50, unit: "ms" },
      { id: "v", kind: "slider", label: "Robot speed", min: 0.1, max: 1.5, step: 0.1, unit: "m/s" }
    ],
    initialState: { q: 30, keep: false, age: 200, slop: 40, lag: 20, inf: 65, stall: 450, v: 0.8 },
    view: function (s, k) {
      var P = k.pal, r = syncRun(s.q, s.inf, s.stall, s.age, s.keep, s.lag, s.slop), X = function (t) { return 96 + Math.min(3100, t) / 3100 * 600; }, o = "";
      var col = { used: P.ok, rejected: P.warn, overwritten: P.muted, unpaired: P.err, wait: P.muted };
      if (s.stall > 0) o += k.rect(X(r.S0), 24, X(r.S0 + s.stall) - X(r.S0), 206, { fill: P.err, "fill-opacity": 0.12, stroke: "none", rx: 0 }) + lbl(k, X(r.S0) + 4, 18, "CPU stall", { fill: P.err });
      o += lbl(k, 14, 46, "RGB") + lbl(k, 14, 74, "depth") + lbl(k, 14, 122, "detector") + lbl(k, 14, 180, "age at use");
      r.frames.forEach(function (g) {
        o += k.rect(X(g.t) - 2, 34, 4, 16, { fill: col[g.st], stroke: "none", rx: 1 }) + k.rect(X(g.t + s.lag) - 2, 62, 4, 16, { fill: g.ok ? P.sig : P.err, stroke: "none", rx: 1 });
        if (g.b) {
          if (g.a <= 3100) o += k.line(X(g.t), 50, X(g.a), 108, "#33334a", 1) + k.rect(X(g.a), 108, Math.max(2, X(g.b) - X(g.a) - 1), 18, { fill: col[g.st], stroke: "none", rx: 1 });
          if (g.b <= 3100) o += k.circle(X(g.b), 224 - Math.min(78, g.age / 1200 * 78), 3, { fill: col[g.st] });
        }
      });
      o += k.line(96, 226, 696, 226, P.border, 1) + k.line(96, 224 - Math.min(78, s.age / 1200 * 78), 696, 224 - Math.min(78, s.age / 1200 * 78), P.warn, 1, "4 4");
      [0, 1000, 2000, 3000].forEach(function (t) { o += lbl(k, X(t), 244, t / 1000 + " s", { anchor: "middle" }); });
      [["used", P.ok], ["rejected as stale", P.warn], ["overwritten in queue", P.muted], ["no depth partner", P.err]].forEach(function (g, i) { o += k.rect(96 + i * 152, 256, 12, 12, { fill: g[1], stroke: "none" }) + lbl(k, 114 + i * 152, 267, g[0]); });
      var cm = s.v * r.worst / 10;
      o += k.txt(96, 296, "worst position error = " + f(s.v, 1) + " m/s x " + f(r.worst, 0) + " ms = " + f(cm, 1) + " cm", { mono: true, fill: cm <= 16 ? P.ok : P.err });
      return { svg: k.svg(310, "Timeline of camera frames, detector work and the age of each result", o), r: r, cm: cm, summary: "worst age " + f(r.worst, 0) + " ms, used " + r.used,
        meters: [
          { k: "Oldest data acted on", v: f(r.worst, 0) + " ms", tone: r.worst <= 200 ? "ok" : "err" },
          { k: "Obstacle misplaced by", v: f(cm, 1) + " cm", tone: cm <= 16 ? "ok" : "err" },
          { k: "Used / rejected", v: r.used + " / " + r.rej, tone: r.used >= 25 ? "ok" : "warn" },
          { k: "Overwritten / unpaired", v: r.over + " / " + r.unpaired }
        ] };
    },
    missions: [
      M("With the 450 ms stall and 0.8 m/s, never misplace an obstacle by more than 16 cm, and still use 25 or more frames.", function (s, o) {
        if (s.stall < 450 || s.v < 0.8) return [false, "Keep the stall at 450 ms or more and speed at 0.8 m/s or more."];
        if (o.r.used < 25) return [false, "Only " + o.r.used + " frames were used. Loosen the sync slop or the age gate."];
        return [o.cm <= 16, "Worst error " + f(o.cm, 1) + " cm. " + (s.keep ? "Old frames are still waiting in the queue or passing the gate." : "Stamping now() hides the age, so the gate rejects nothing.")];
      }),
      M("Drive at 1.2 m/s with depth stamped 25 ms late: error at most 16 cm using 35 or more frames.", function (s, o) {
        if (s.v < 1.2 || s.lag < 25 || s.stall < 450) return [false, "Set speed to 1.2 m/s, depth offset to 25 ms or more, and keep the 450 ms stall."];
        if (o.r.unpaired > 5) return [false, o.r.unpaired + " frames found no depth partner. The slop must cover the offset."];
        return [o.cm <= 16 && o.r.used >= 35, "Error " + f(o.cm, 1) + " cm, " + o.r.used + " frames used. A faster detector shrinks the age of every frame."];
      })
    ],
    solutions: [{ q: 1, keep: true, age: 150 }, { q: 1, keep: true, age: 130, v: 1.2, lag: 25, slop: 35, inf: 40 }]
  });

  /* 9.6 Inspection route. Metres; dock D at the origin side; station 4 is behind a pallet. */
  var ST = { D: [1, 1], 1: [2.5, 5.2], 2: [9, 1.2], 3: [3.2, 2.6], 4: [6, 4.6], 5: [9.4, 5.2] };
  function patrol(s) {
    var at = ST.D, t = 0, e = 0, d = 0, log = [], v = s.v, r = s.route, cap = 7200, dead = false;
    var go = function (p) { var m = Math.hypot(p[0] - at[0], p[1] - at[1]); d += m; t += m / v; e += m * 90 + m / v * 28; at = p; };
    var blur = v * 30 * Math.exp(-s.settle / 180), p1 = 0.96 * Math.exp(-Math.pow(blur / 3, 2)), q1 = 1 - p1;
    var vote = 10 * Math.pow(p1, 3) * q1 * q1 + 5 * Math.pow(p1, 4) * q1 + Math.pow(p1, 5);
    r.forEach(function (id) {
      if (dead) return;
      go(ST[id]);
      if (id === "4") { t += 12 * (1 + s.retry); e += 12 * (1 + s.retry) * 28; log.push([id, "SKIPPED_OBSTACLE"]); }
      else { var w = s.settle / 1000 + 0.5; t += w; e += w * 28; log.push([id, "INSPECTED"]); }
      if (e > cap) dead = true;
    });
    if (r.length && !dead) { go(ST.D); if (e > cap) dead = true; }
    return { t: t, d: d, batt: Math.max(0, 100 - e / cap * 100), log: log, dead: dead, p1: p1, vote: vote, blur: blur, ok: log.filter(function (l) { return l[1] === "INSPECTED"; }).length, all: r.length === 5 };
  }
  add("rob_ch09_l06", {
    badge: "Patrol", title: "Plan the Inspection Patrol",
    subtitle: "Click stations in the order to visit. Every metre, retry and pause costs battery, and station 4 is blocked by a pallet.",
    controls: [
      { id: "v", kind: "slider", label: "Drive speed", min: 0.1, max: 0.6, step: 0.05, unit: "m/s" },
      { id: "settle", kind: "slider", label: "Settle time before capture", min: 0, max: 1500, step: 50, unit: "ms" },
      { id: "retry", kind: "slider", label: "Retries at a blocked station", min: 0, max: 10, step: 1 },
      { id: "clear", kind: "button", label: "Clear the route" }
    ],
    initialState: { v: 0.3, settle: 0, retry: 8, route: ["1", "2", "3", "5", "4"] },
    onAction: function (s, id, arg) {
      if (id === "clear") { s.route = []; return; }
      if (id !== "wp") return;
      var i = s.route.indexOf(arg);
      if (i >= 0) s.route.splice(i, 1); else s.route.push(arg);
    },
    view: function (s, k) {
      var P = k.pal, r = patrol(s), X = function (p) { return 20 + p[0] * 42; }, Y = function (p) { return 30 + p[1] * 42; }, o = lbl(k, 20, 20, "FLOOR PLAN, 11 x 6 m (click a station to add or remove it)");
      o += k.rect(20, 30, 450, 252, { fill: P.scopeBg });
      o += k.rect(X(ST[4]) - 26, Y(ST[4]) + 16, 52, 14, { fill: P.err, "fill-opacity": 0.4, stroke: P.err }) + lbl(k, X(ST[4]) + 32, Y(ST[4]) + 28, "pallet", { fill: P.err });
      var prev = ST.D;
      s.route.concat(s.route.length ? ["D"] : []).forEach(function (id, i) {
        var bad = i > r.log.length - (r.dead ? 1 : 0) || (r.dead && i >= r.log.length);
        o += k.line(X(prev), Y(prev), X(ST[id]), Y(ST[id]), bad ? P.err : P.sig, 2, bad || id === "D" ? "5 5" : null);
        prev = ST[id];
      });
      o += k.rect(X(ST.D) - 14, Y(ST.D) - 11, 28, 22, { stroke: P.ok }) + lbl(k, X(ST.D), Y(ST.D) - 16, "dock", { anchor: "middle", fill: P.ok });
      ["1", "2", "3", "4", "5"].forEach(function (id) {
        var i = s.route.indexOf(id), c = i < 0 ? P.muted : id === "4" ? P.warn : P.ok, p = ST[id];
        o += k.act("wp:" + id, "Station " + id, k.circle(X(p), Y(p), 15, { fill: P.card, stroke: c, "stroke-width": 2 }) + k.txt(X(p), Y(p) + 5, id, { anchor: "middle", weight: "700" }) + (i >= 0 ? lbl(k, X(p), Y(p) - 20, "stop " + (i + 1), { anchor: "middle", fill: c }) : ""));
      });
      o += lbl(k, 490, 20, "report.json");
      if (!r.log.length) o += k.txt(490, 46, "no stations visited", { size: 12, mono: true, fill: P.err });
      r.log.forEach(function (l, i) { o += k.txt(490, 46 + i * 20, "station " + l[0] + ": " + l[1], { size: 12, mono: true, fill: l[1] === "INSPECTED" ? P.ok : P.warn }); });
      o += k.txt(490, 152, r.dead ? "BATTERY EMPTY, robot stranded" : r.log.length ? "returned to dock" : "", { size: 12, mono: true, fill: r.dead ? P.err : P.ok });
      o += lbl(k, 490, 182, "end battery (2 Wh pack)") + meterBar(k, 490, 190, 210, r.batt / 100, r.batt >= 20 ? P.ok : P.err) + k.line(490 + 42, 186, 490 + 42, 206, P.warn, 2) + lbl(k, 700, 182, f(r.batt, 0) + "%", { anchor: "end", fill: P.text });
      o += lbl(k, 490, 232, "motion blur at capture: " + f(r.blur, 1) + " px") + lbl(k, 490, 252, "one frame sees the defect: " + f(r.p1 * 100, 0) + "%") + lbl(k, 490, 272, "3 of 5 frames agree: " + f(r.vote * 100, 1) + "%", { fill: r.vote >= 0.99 ? P.ok : P.err });
      return { svg: k.svg(298, "Inspection floor plan with route, report and battery", o), r: r, summary: "route " + s.route.join(">") + " battery " + f(r.batt, 0) + "% confirm " + f(r.vote * 100, 0) + "%",
        meters: [
          { k: "Route", v: f(r.d, 1) + " m", tone: "sig" },
          { k: "Mission time", v: f(r.t, 0) + " s" },
          { k: "Battery left", v: f(r.batt, 0) + "%", tone: r.batt >= 20 ? "ok" : "err" },
          { k: "Defect confirmed", v: f(r.vote * 100, 1) + "%", tone: r.vote >= 0.99 ? "ok" : "err" }
        ] };
    },
    missions: [
      M("Attempt all five stations, log the blocked one, and dock with at least 20% battery.", function (s, o) {
        if (!o.r.all) return [false, "Only " + s.route.length + " of 5 stations are on the route. A silent gap is not a pass."];
        return [o.r.batt >= 20 && !o.r.dead, "Battery ends at " + f(o.r.batt, 0) + "% after " + f(o.r.d, 1) + " m. Shorten the loop and stop retrying the pallet."];
      }),
      M("Do the same with a 3-of-5 confirmation rate of 99% or more, in under 120 s.", function (s, o) {
        if (!o.r.all || o.r.dead || o.r.batt < 20) return [false, "All five stations and 20% battery still apply. Battery is " + f(o.r.batt, 0) + "%."];
        if (o.r.vote < 0.99) return [false, "Confirmation is " + f(o.r.vote * 100, 1) + "% because of " + f(o.r.blur, 1) + " px of blur. Settle longer."];
        return [o.r.t < 120, "Mission takes " + f(o.r.t, 0) + " s. Drive faster or retry less."];
      })
    ],
    solutions: [{ route: ["3", "1", "4", "5", "2"], retry: 1 }, { route: ["3", "1", "4", "5", "2"], retry: 1, settle: 600, v: 0.45 }]
  });

  /* ---------------- Part 10: manipulation ---------------- */

  /* 10.1 FK/IK. Links 0.20 and 0.15 m, base at the origin, table at y = -0.05. */
  function drawArm(k, X, Y, q1, q2, l1, l2, col, w) {
    var p = fk(l1, l2, q1, q2);
    return k.line(X(0), Y(0), X(p.ex), Y(p.ey), col, w) + k.line(X(p.ex), Y(p.ey), X(p.x), Y(p.y), col, w * 0.75) + k.circle(X(0), Y(0), w * 0.8, { fill: k.pal.card, stroke: col, "stroke-width": 2 }) + k.circle(X(p.ex), Y(p.ey), w * 0.65, { fill: k.pal.card, stroke: col, "stroke-width": 2 });
  }
  add("rob_ch10_l01", {
    badge: "Arm IK", title: "Two-Link IK: Two Answers, One Target",
    subtitle: "Drag the target. The solver gives joint angles; you choose the elbow branch and stay clear of the table and of singular poses.",
    controls: [
      { id: "up", kind: "toggle", label: "Elbow-up branch" },
      { id: "l1", kind: "slider", label: "Upper arm L1", min: 0.1, max: 0.25, step: 0.01, unit: "m" },
      { id: "l2", kind: "slider", label: "Forearm L2", min: 0.1, max: 0.25, step: 0.01, unit: "m" },
      { id: "v", kind: "slider", label: "Hand speed asked for", min: 0.05, max: 0.5, step: 0.05, unit: "m/s" }
    ],
    initialState: { up: false, l1: 0.2, l2: 0.15, v: 0.2, x: 0.25, y: 0.1 },
    onDrag: function (s, id, x, y) { s.x = Math.round(cl((x - 210) / 440, -0.45, 0.45) * 200) / 200; s.y = Math.round(cl((262 - y) / 440, -0.1, 0.5) * 200) / 200; },
    view: function (s, k) {
      var P = k.pal, a = ik(s.l1, s.l2, s.x, s.y, s.up), b = ik(s.l1, s.l2, s.x, s.y, !s.up), X = function (m) { return 210 + m * 440; }, Y = function (m) { return 262 - m * 440; };
      var e = fk(s.l1, s.l2, a.q1, a.q2), det = s.l1 * s.l2 * Math.abs(Math.sin(a.q2));
      /* Joint speed for a radial move: J^-1 applied to the outward unit vector. */
      var ux = Math.cos(Math.atan2(s.y, s.x)) * s.v, uy = Math.sin(Math.atan2(s.y, s.x)) * s.v, d = s.l1 * s.l2 * Math.sin(a.q2);
      var q12 = a.q1 + a.q2, w1 = (s.l2 * Math.cos(q12) * ux + s.l2 * Math.sin(q12) * uy) / d, w2 = (-e.x * ux - e.y * uy) / d;
      var rate = det < 1e-4 ? 9999 : Math.max(Math.abs(w1), Math.abs(w2)) / D, clear = Math.min(e.ey, e.y) + 0.05;
      var status = !a.ok ? "UNREACHABLE" : clear < 0 ? "HITS TABLE" : rate > 180 ? "NEAR SINGULAR" : "OK";
      var o = lbl(k, 20, 22, "SIDE VIEW (drag the target)"), i;
      o += k.path("M" + X(-(s.l1 + s.l2)) + " " + Y(0) + " A" + (s.l1 + s.l2) * 440 + " " + (s.l1 + s.l2) * 440 + " 0 0 1 " + X(s.l1 + s.l2) + " " + Y(0), { stroke: P.sig, "stroke-dasharray": "5 5", fill: "none" });
      if (Math.abs(s.l1 - s.l2) > 0.005) o += k.path("M" + X(-Math.abs(s.l1 - s.l2)) + " " + Y(0) + " A" + Math.abs(s.l1 - s.l2) * 440 + " " + Math.abs(s.l1 - s.l2) * 440 + " 0 0 1 " + X(Math.abs(s.l1 - s.l2)) + " " + Y(0), { stroke: P.sig, "stroke-dasharray": "5 5", fill: "none" });
      o += k.rect(10, Y(-0.05), 420, 14, { fill: "#2a2a38", stroke: "none", rx: 0 }) + lbl(k, 20, Y(-0.05) - 6, "table");
      if (a.ok) o += drawArm(k, X, Y, b.q1, b.q2, s.l1, s.l2, "#3a3a4a", 8);
      o += drawArm(k, X, Y, a.q1, a.q2, s.l1, s.l2, status === "OK" ? P.ok : P.err, 10);
      o += k.handle("t", X(s.x), Y(s.y), "Target position", a.ok ? P.warn : P.err);
      var row = function (y, t, c) { return k.txt(452, y, t, { mono: true, size: 12, fill: c }); }, c2 = (a.r * a.r - s.l1 * s.l1 - s.l2 * s.l2) / (2 * s.l1 * s.l2);
      o += lbl(k, 452, 22, "SOLVER STEPS");
      o += row(46, "r = sqrt(" + f(s.x, 3) + "^2 + " + f(s.y, 3) + "^2) = " + f(a.r, 3)) + row(66, "cos(q2) = " + f(c2, 3), Math.abs(c2) > 1 ? P.err : P.text);
      if (a.ok) o += row(92, "chosen  q1 " + f(a.q1 / D, 1) + "  q2 " + f(a.q2 / D, 1), P.ok) + row(112, "other   q1 " + f(b.q1 / D, 1) + "  q2 " + f(b.q2 / D, 1), P.muted);
      else o += row(92, "|cos(q2)| > 1, so no triangle closes", P.err);
      o += row(140, "singularity: |det J| = L1 L2 |sin q2|") + row(160, "= " + f(det, 4) + " m^2", det < 0.008 ? P.err : P.ok);
      o += lbl(k, 452, 190, "joint speed to move the hand outward") + meterBar(k, 452, 198, 240, a.ok ? rate / 360 : 1, rate > 180 ? P.err : P.ok) + k.line(572, 194, 572, 214, P.warn, 2) + lbl(k, 572, 230, "180 deg/s servo limit", { anchor: "middle" });
      o += k.txt(452, 268, status, { weight: "700", size: 15, fill: status === "OK" ? P.ok : P.err });
      return { svg: k.svg(312, "Two link arm reaching for a draggable target", o), a: a, status: status, clear: clear, rate: rate, summary: status + " q1=" + f(a.q1 / D) + " q2=" + f(a.q2 / D),
        meters: [
          { k: "q1 / q2", v: a.ok ? f(a.q1 / D, 1) + " / " + f(a.q2 / D, 1) + " deg" : "none", tone: a.ok ? "sig" : "err" },
          { k: "Reach used", v: f(a.r / (s.l1 + s.l2) * 100, 0) + "%", tone: a.r / (s.l1 + s.l2) > 0.95 ? "err" : "ok" },
          { k: "Lowest point over table", v: f(clear * 1000, 0) + " mm", tone: clear < 0.01 ? "err" : "ok" },
          { k: "Joint speed needed", v: !a.ok ? "none" : rate > 999 ? "over 999 deg/s" : f(rate, 0) + " deg/s", tone: rate > 180 ? "err" : "ok" }
        ] };
    },
    missions: [
      M("Reach down to a part 0.30 m or more in front and at height 0.00 m or lower, without the elbow or hand hitting the table.", function (s, o) {
        if (s.x < 0.3 || s.y > 0) return [false, "The target is at x " + f(s.x, 2) + ", y " + f(s.y, 2) + ". Drag it to x 0.30 or more, y 0.00 or less."];
        if (!o.a.ok) return [false, "Out of reach: r is " + f(o.a.r, 3) + " m but the links add up to " + f(s.l1 + s.l2, 2) + " m."];
        return [o.clear >= 0.01 && o.a.r <= 0.95 * (s.l1 + s.l2), "Lowest point is " + f(o.clear * 1000, 0) + " mm over the table at " + f(o.a.r / (s.l1 + s.l2) * 100, 0) + "% reach. You need 10 mm and at most 95%; try the other elbow branch."];
      }),
      M("Move the hand outward at 0.4 m/s from 0.28 m or farther, with every joint under 180 deg/s.", function (s, o) {
        if (s.v < 0.4) return [false, "Set the hand speed to 0.4 m/s or more."];
        if (o.a.r < 0.28 || !o.a.ok) return [false, "The target must be reachable and at least 0.28 m out. It is at " + f(o.a.r, 2) + " m."];
        return [o.rate <= 180 && o.clear >= 0, "Joints need " + f(Math.min(o.rate, 999), 0) + " deg/s. A straighter elbow needs more speed, so give the arm longer links."];
      })
    ],
    solutions: [{ up: true, x: 0.32, y: 0 }, { v: 0.4, l1: 0.25, l2: 0.25, x: 0.28, y: 0.1, up: true }]
  });

  /* 10.2 Static torque, m1 .08 kg at .10 m, upper link .20, m2 at half of the forearm. */
  add("rob_ch10_l02", {
    badge: "Torque", title: "Will the Shoulder Servo Hold It?",
    subtitle: "Swing the arm by its elbow and wrist handles. Gravity torque is each weight times its horizontal distance from the joint.",
    controls: [
      { id: "load", kind: "slider", label: "Payload with gripper", min: 0, max: 0.5, step: 0.01, unit: "kg" },
      { id: "l2", kind: "slider", label: "Forearm length", min: 0.08, max: 0.25, step: 0.01, unit: "m" },
      { id: "stall", kind: "select", label: "Shoulder servo stall torque", options: [{ value: "9.4", label: "9.4 kgf cm (MG996R at 4.8 V)" }, { value: "15", label: "15 kgf cm" }, { value: "20", label: "20 kgf cm" }, { value: "35", label: "35 kgf cm" }] },
      { id: "acc", kind: "slider", label: "Shoulder acceleration", min: 0, max: 20, step: 1, unit: "rad/s2" }
    ],
    initialState: { load: 0.2, l2: 0.15, stall: "9.4", acc: 0, q1: 0, q2: 0 },
    onDrag: function (s, id, x, y) {
      var X = 60, Y = 170, sc = 640, e = fk(0.2, s.l2, s.q1 * D, s.q2 * D);
      if (id === "elbow") s.q1 = Math.round(cl(Math.atan2(Y - y, x - X) / D, -20, 90));
      else { var a = Math.atan2(Y - e.ey * sc - y, x - X - e.ex * sc) / D - s.q1; if (a > 180) a -= 360; if (a < -180) a += 360; s.q2 = Math.round(cl(a, -120, 120)); }
    },
    view: function (s, k) {
      var P = k.pal, X = function (m) { return 60 + m * 640; }, Y = function (m) { return 170 - m * 640; }, g = 9.81, e = fk(0.2, s.l2, s.q1 * D, s.q2 * D);
      var ms = [["m1", 0.08, e.ex / 2, e.ey / 2], ["m2", 0.06, (e.ex + e.x) / 2, (e.ey + e.y) / 2], ["load", s.load, e.x, e.y]];
      var stat = sum(ms.map(function (m) { return m[1] * m[2] * g; })), I = sum(ms.map(function (m) { return m[1] * (m[2] * m[2] + m[3] * m[3]); }));
      var elbow = 0.06 * ((e.x - e.ex) / 2) * g + s.load * (e.x - e.ex) * g, dyn = I * s.acc, tot = Math.abs(stat) + dyn, stall = s.stall * 0.0980665, kg = tot / 0.0980665, margin = tot > 1e-6 ? stall / tot : 99;
      var o = lbl(k, 20, 22, "SIDE VIEW (drag the elbow and the wrist)");
      o += k.rect(X(0) - 26, 180, 52, 80, { fill: "#1e1e2c" }) + k.line(X(0), Y(0), X(e.ex), Y(e.ey), P.sig, 12) + k.line(X(e.ex), Y(e.ey), X(e.x), Y(e.y), P.sig, 9) + k.circle(X(0), Y(0), 13, { fill: P.card, stroke: margin >= 2.5 ? P.ok : P.err, "stroke-width": 3 });
      ms.forEach(function (m, i) {
        var hx = X(m[2]), hy = Y(m[3]), len = 14 + m[1] * 120;
        o += k.arrow(hx, hy, hx, hy + len, P.err, 2);
        o += k.line(X(0), 268 + i * 16, hx, 268 + i * 16, P.warn, 2) + lbl(k, 306, 272 + i * 16, m[0] + ": " + f(m[1], 2) + " kg x " + f(m[2], 3) + " m = " + f(m[1] * m[2] * g, 3) + " N m", { mono: true, fill: P.text });
      });
      o += k.handle("elbow", X(e.ex), Y(e.ey), "Elbow", P.ok, 9) + k.handle("wrist", X(e.x), Y(e.y), "Wrist with payload", P.warn, 9 + s.load * 10);
      o += lbl(k, 420, 22, "SHOULDER TORQUE") + k.txt(420, 46, "|gravity| " + f(Math.abs(stat), 3) + " + moving " + f(dyn, 3), { mono: true, size: 12 }) + k.txt(420, 66, "= " + f(tot, 3) + " N m = " + f(kg, 2) + " kgf cm", { mono: true, size: 12, weight: "700" });
      var sc = 270 / Math.max(stall * 1.05, tot * 1.05, 0.1);
      o += k.rect(420, 84, 270, 24, { fill: P.scopeBg }) + k.rect(420, 84, Math.min(270, stall * 0.4 * sc), 24, { fill: "#15301f", stroke: "none" }) + k.rect(420, 90, tot * sc, 12, { fill: margin >= 2.5 ? P.ok : margin >= 1 ? P.warn : P.err, stroke: "none" }) + k.line(420 + stall * sc, 80, 420 + stall * sc, 112, P.err, 3);
      o += lbl(k, 420, 128, "dark green = 40% of stall, example limit") + lbl(k, 420, 146, "red line = stall, " + s.stall + " kgf cm");
      o += k.txt(420, 176, margin >= 2.5 ? "passes sizing screen; verify duty cycle" : margin >= 1 ? "below the target margin" : "exceeds rated stall torque", { fill: margin >= 2.5 ? P.ok : P.err, weight: "700" });
      o += lbl(k, 420, 200, "elbow joint carries " + f(elbow, 3) + " N m");
      return { svg: k.svg(316, "Arm with weights, lever arms and the torque bar", o), tot: tot, margin: margin, kg: kg, r: Math.hypot(e.x, e.y), summary: "shoulder " + f(tot, 3) + " N m margin " + f(margin, 2),
        meters: [
          { k: "Gravity torque", v: f(stat, 3) + " N m", tone: "sig" },
          { k: "With acceleration", v: f(kg, 2) + " kgf cm" },
          { k: "Stall / needed", v: margin > 20 ? "over 20x" : f(margin, 2) + "x", tone: margin >= 2.5 ? "ok" : "err" },
          { k: "Horizontal reach", v: f(e.x * 100, 1) + " cm" }
        ] };
    },
    missions: [
      M("Hold a 0.10 kg load at full horizontal reach of 35 cm with 2.5x stall margin.", function (s, o) {
        if (Math.abs(s.load - 0.1) > 0.001) return [false, "Set the payload to 0.10 kg. It is " + f(s.load, 2) + " kg."];
        if (s.q1 || s.q2 || s.l2 < 0.15) return [false, "Keep the arm straight out: both joints at 0 deg and the forearm at 0.15 m or longer."];
        return [o.margin >= 2.5, "Margin is " + f(o.margin, 2) + "x at " + f(o.kg, 2) + " kgf cm. Choose a stronger servo."];
      }),
      M("Carry 0.30 kg on the 20 kgf cm servo while accelerating at 10 rad/s2 or more, still with 2.5x margin.", function (s, o) {
        if (s.load < 0.3 || s.stall !== "20" || s.acc < 10) return [false, "Set 0.30 kg or more, the 20 kgf cm servo, and 10 rad/s2 or more."];
        return [o.margin >= 2.5, "Margin is " + f(o.margin, 2) + "x. Same servo, same load, so change the pose: fold the arm to shorten the lever."];
      })
    ],
    solutions: [{ load: 0.1, stall: "15" }, { load: 0.3, stall: "20", acc: 10, q1: 80, q2: -110, l2: 0.12 }]
  });

  /* 10.3 RRT-Connect in joint space. Arm 0.40 + 0.30 m hangs from a gantry 0.75 m over the table; a wall stands in the middle. */
  var A1 = 0.4, A2 = 0.3, GY = 0.75, Q0 = -Math.PI - 0.4, QW = Math.PI + 0.8;
  function gfk(q) { var p = fk(A1, A2, q[0], q[1]); p.y += GY; p.ey += GY; return p; }
  function gdraw(k, X, Y, q, col, w) { return drawArm(k, X, function (m) { return Y(m + GY); }, q[0], q[1], A1, A2, col, w); }
  function segRect(a, b, r, pad) {
    for (var i = 0; i <= 12; i++) {
      var x = a[0] + (b[0] - a[0]) * i / 12, y = a[1] + (b[1] - a[1]) * i / 12;
      if (Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3])) <= pad) return true;
    }
    return false;
  }
  function hits(q, s, pad, box) {
    var p = gfk(q), w = [s.wx - 0.02, 0, s.wx + 0.02, s.wh], r = 0.015 + pad;
    if (Math.min(p.y, p.ey) < 0.01 + pad || Math.max(p.y, p.ey) > GY + 0.08) return true;
    if (segRect([0, GY], [p.ex, p.ey], w, r) || segRect([p.ex, p.ey], [p.x, p.y], w, r)) return true;
    if (box) { var h = Math.max(0.001, s.box); if (p.y - h < pad) return true; if (segRect([p.x, p.y], [p.x, p.y - h], w, 0.02 + pad)) return true; }
    return false;
  }
  var planRRT = memo(function (wx, wh, box, padmm, attach, seed) {
    var s = { wx: wx, wh: wh, box: box }, pad = padmm / 1000, u = rng(seed);
    var g = function (x, y) { var a = ik(A1, A2, x, y - GY, true); return [a.q1, a.q2]; };
    var qs = g(-0.3, 0.17), qg = g(0.3, 0.17), out = { path: null, nodes: [], checks: 0, qs: qs, qg: qg, why: "" };
    var bad = function (q) { out.checks++; return q[0] < Q0 || q[0] > Q0 + QW || Math.abs(q[1]) > 2.7 || hits(q, s, pad, attach); };
    if (bad(qs) || bad(qg)) { out.why = "START OR GOAL IN COLLISION"; return out; }
    var T = [[{ q: qs, p: -1 }], [{ q: qg, p: -1 }]], step = 0.12, a = 0;
    var ext = function (t, q) {
      var bi = 0, bd = 1e9;
      t.forEach(function (n, i) { var d = Math.hypot(n.q[0] - q[0], n.q[1] - q[1]); if (d < bd) { bd = d; bi = i; } });
      var n = t[bi].q, h = Math.min(1, step / Math.max(1e-9, bd)), z = [n[0] + (q[0] - n[0]) * h, n[1] + (q[1] - n[1]) * h], mid = [(n[0] + z[0]) / 2, (n[1] + z[1]) / 2];
      if (bad(mid) || bad(z)) return 0;
      t.push({ q: z, p: bi });
      return h >= 1 ? 2 : 1;
    };
    for (var it = 0; it < 900 && !out.path; it++) {
      if (ext(T[a], [Q0 + u() * QW, -2.7 + u() * 5.4])) {
        var target = T[a][T[a].length - 1].q, r;
        do { r = ext(T[1 - a], target); } while (r === 1);
        if (r === 2) {
          var tr = function (t) { var o = [], i = t.length - 1; while (i >= 0) { o.push(t[i].q); i = t[i].p; } return o; };
          var A = tr(T[0]).reverse(), B = tr(T[1]); out.path = A.concat(B.slice(1));
        }
      }
      a = 1 - a;
    }
    /* Shortcut smoothing, same collision check. */
    if (out.path) for (it = 0; it < 80; it++) {
      var pth = out.path, i = Math.floor(u() * pth.length), j = Math.floor(u() * pth.length); if (i > j) { var tmp = i; i = j; j = tmp; }
      if (j - i < 2) continue;
      var n = Math.ceil(Math.hypot(pth[j][0] - pth[i][0], pth[j][1] - pth[i][1]) / 0.06), ok = true, seg = [];
      for (var m = 1; m < n && ok; m++) { var q = [pth[i][0] + (pth[j][0] - pth[i][0]) * m / n, pth[i][1] + (pth[j][1] - pth[i][1]) * m / n]; if (bad(q)) ok = false; seg.push(q); }
      if (ok) out.path = pth.slice(0, i + 1).concat(seg, pth.slice(j));
    }
    if (!out.path) out.why = "NO PLAN in 900 samples";
    out.nodes = T; return out;
  });
  /* Ground truth: the box is always there, whatever the planner was told, with a small tracking error. */
  function clearance(path, s) {
    var best = 1;
    path.forEach(function (q) {
      var lo = 0, hi = 0.25;
      if (hits(q, s, 0, true)) { best = -0.001; return; }
      for (var i = 0; i < 9; i++) { var mid = (lo + hi) / 2; if (hits(q, s, mid, true)) hi = mid; else lo = mid; }
      best = Math.min(best, lo);
    });
    return best;
  }
  add("rob_ch10_l03", {
    badge: "Planner", title: "RRT-Connect Around a Wall",
    subtitle: "Two random trees grow in joint space until they meet. Drag the wall top, then tell the planner what the gripper is really holding.",
    controls: [
      { id: "attach", kind: "toggle", label: "Attach the box to the gripper" },
      { id: "box", kind: "slider", label: "Hanging box height", min: 0.02, max: 0.15, step: 0.01, unit: "m" },
      { id: "pad", kind: "slider", label: "Padding", min: 0, max: 60, step: 5, unit: "mm" },
      { id: "seed", kind: "slider", label: "Planner random seed", min: 1, max: 20, step: 1 },
      { id: "t", kind: "slider", label: "Play along the path", min: 0, max: 100, step: 1, unit: "%" }
    ],
    initialState: { attach: false, box: 0.12, pad: 0, seed: 3, t: 50, wx: 0, wh: 0.22 },
    onDrag: function (s, id, x, y) { s.wx = Math.round(cl((x - 200) / 270, -0.12, 0.12) * 100) / 100; s.wh = Math.round(cl((250 - y) / 270, 0.05, 0.4) * 100) / 100; },
    view: function (s, k) {
      var P = k.pal, r = planRRT(s.wx, s.wh, s.box, s.pad, s.attach, s.seed), X = function (m) { return 200 + m * 270; }, Y = function (m) { return 250 - m * 270; };
      var pth = r.path || [r.qs], cle = r.path ? clearance(pth, s) : 0, q = pth[Math.min(pth.length - 1, Math.round(s.t / 100 * (pth.length - 1)))], e = gfk(q), crash = hits(q, s, 0, true), len = 0;
      pth.forEach(function (n, i) { if (i) len += Math.hypot(n[0] - pth[i - 1][0], n[1] - pth[i - 1][1]); });
      var o = lbl(k, 20, 22, "WORKSPACE (drag the wall top)") + k.line(20, 250, 380, 250, P.borderStrong, 3) + k.rect(140, 30, 120, 10, { fill: "#2a2a38" }) + lbl(k, 268, 40, "gantry");
      if (s.pad) o += k.rect(X(s.wx - 0.02) - s.pad * 0.27, Y(s.wh) - s.pad * 0.27, 0.04 * 270 + s.pad * 0.54, s.wh * 270 + s.pad * 0.27, { fill: P.warn, "fill-opacity": 0.12, stroke: P.warn, "stroke-dasharray": "3 3" });
      o += k.rect(X(s.wx - 0.02), Y(s.wh), 0.04 * 270, s.wh * 270, { fill: "#3a2a2c", stroke: P.err, rx: 1 });
      if (r.path) o += k.path(poly(pth.map(function (n) { var p = gfk(n); return [X(p.x), Y(p.y)]; })), { stroke: P.sig, "stroke-width": 2, "stroke-dasharray": "4 4" });
      [r.qs, r.qg].forEach(function (n) { o += gdraw(k, X, Y, n, "#30303e", 7); });
      o += gdraw(k, X, Y, q, crash ? P.err : P.ok, 9);
      o += k.rect(X(e.x) - 6, Y(e.y), 12, s.box * 270, { fill: crash ? P.err : s.attach ? P.logic : "none", stroke: P.logic, "stroke-dasharray": s.attach ? "" : "3 2", rx: 1 });
      o += k.handle("wall", X(s.wx), Y(s.wh), "Wall top", P.err, 8);
      o += k.txt(200, 278, r.why || (cle < 0 ? "real box hits the wall on this path" : "path is clear by " + f(cle * 1000, 0) + " mm"), { anchor: "middle", weight: "700", fill: r.why || cle < 0 ? P.err : P.ok });
      /* Joint space: q1 across, q2 up. Blocked cells use the planner's own checker. */
      var JX = function (a) { return 430 + (a - Q0) / QW * 266; }, JY = function (a) { return 246 - (a + 2.7) / 5.4 * 210; }, d = "", gx = QW / 38, gy = 5.4 / 30;
      for (var i = 0; i < 38; i++) for (var j = 0; j < 30; j++) if (hits([Q0 + (i + 0.5) * gx, -2.7 + (j + 0.5) * gy], s, s.pad / 1000, s.attach)) d += "M" + f(JX(Q0 + i * gx)) + " " + f(JY(-2.7 + (j + 1) * gy)) + "h7.1v7.1h-7.1z";
      o += lbl(k, 430, 22, "JOINT SPACE: red = planner says collision") + k.rect(430, 36, 266, 210, { fill: P.scopeBg, rx: 1 }) + k.path(d, { fill: P.err, "fill-opacity": 0.28, stroke: "none" });
      r.nodes.forEach(function (t, n) { o += k.path(t.map(function (z) { return z.p < 0 ? "" : "M" + f(JX(t[z.p].q[0])) + " " + f(JY(t[z.p].q[1])) + "L" + f(JX(z.q[0])) + " " + f(JY(z.q[1])); }).join(""), { stroke: n ? P.warn : P.sig, "stroke-width": 1 }); });
      if (r.path) o += k.path(poly(pth.map(function (z) { return [JX(z[0]), JY(z[1])]; })), { stroke: "#fff", "stroke-width": 2 });
      o += k.circle(JX(r.qs[0]), JY(r.qs[1]), 5, { fill: P.sig }) + k.circle(JX(r.qg[0]), JY(r.qg[1]), 5, { fill: P.warn }) + k.circle(JX(q[0]), JY(q[1]), 5, { fill: crash ? P.err : P.ok, stroke: "#fff" });
      o += lbl(k, 563, 264, "shoulder q1", { anchor: "middle" }) + lbl(k, 424, 264, "q2 is up", { anchor: "start" });
      return { svg: k.svg(292, "Arm, wall and planned path beside the joint space trees", o), r: r, cle: cle, summary: r.why || "clearance " + f(cle * 1000, 0) + " mm",
        meters: [
          { k: "Plan", v: r.path ? "found" : r.why.indexOf("NO") === 0 ? "none" : "start/goal blocked", tone: r.path ? "ok" : "err" },
          { k: "Real box clearance", v: !r.path ? "no path" : cle < 0 ? "COLLISION" : f(cle * 1000, 0) + " mm", tone: r.path && cle >= 0.01 ? "ok" : "err" },
          { k: "Collision checks", v: String(r.checks) },
          { k: "Joint path length", v: f(len / D, 0) + " deg", tone: "sig" }
        ] };
    },
    missions: [
      M("Carry the 12 cm box over a wall of at least 20 cm with 10 mm or more of real clearance.", function (s, o) {
        if (s.box < 0.12 || s.wh < 0.2 || Math.abs(s.wx) > 0.05) return [false, "Keep the box at 0.12 m or more and the wall 0.20 m or taller, near the middle."];
        if (!o.r.path) return [false, o.r.why + ". The padding or the wall leaves no room."];
        return [o.cle >= 0.01, (o.cle < 0 ? "The real box hits the wall. " : "Clearance is " + f(o.cle * 1000, 0) + " mm. ") + (s.attach ? "Add padding." : "The planner thinks the gripper is empty.")];
      }),
      M("Raise the wall to 28 cm or more and still pass with 5 mm of clearance.", function (s, o) {
        if (s.wh < 0.28 || Math.abs(s.wx) > 0.05 || s.box < 0.12) return [false, "The wall is " + f(s.wh * 100, 0) + " cm. It must be 28 cm or more, near the middle, with the 12 cm box."];
        if (!o.r.path) return [false, o.r.why + " with " + s.pad + " mm of padding. Too much padding closes the only gap."];
        return [o.cle >= 0.005, (o.cle < 0 ? "The real box hits the wall. " : "Clearance is " + f(o.cle * 1000, 0) + " mm. ") + (s.attach ? "Tune the padding." : "Attach the box first.")];
      })
    ],
    solutions: [{ attach: true, pad: 15 }, { attach: true, pad: 10, wh: 0.28 }]
  });
})();

(function () {
  "use strict";
  const { experiment, series, plot, lanes, chain } = window.NcaSimEngine;

  experiment("rob_ch10_l04","Hand-eye residuals","Transform a camera point 200 mm along its x axis into the robot frame. The measured target is (220, 30) mm.",
    [["yaw","Calibration yaw (°)",10,-15,15],["x","X translation (mm)",0,0,50],["y","Y translation (mm)",0,0,50]],
    [["Reduce error to less than 10 mm.",{x:20,y:25,yaw:0},"Correct yaw before translation."],
     ["Align within 1 mm at zero yaw.",{x:20,y:30,yaw:0},"Match both offsets."]],
    (s,k)=>{
      const angle=s.yaw*Math.PI/180,dx=s.x+200*Math.cos(angle)-220,dy=s.y+200*Math.sin(angle)-30,r=Math.hypot(dx,dy);
      return {drawing:k.txt(24,25,"Target crosshair · estimated tool point in blue (2 px/mm)")+k.line(245,106,475,106)+k.line(360,40,360,246)
        +k.circle(360,106,20,{fill:"none",stroke:k.pal.ok})+k.circle(360+2*dx,106-2*dy,6),
        readings:{"Pick error":r.toFixed(2)+" mm",X:dx.toFixed(2),Y:dy.toFixed(2)},pass:[r<10,r<1&&s.yaw===0]};
    });

  experiment("rob_ch10_l05","Policy envelope","Replay policy velocities through a deterministic limiter with a hard bound of 40 cm/s.",
    [["scale","Policy scale (%)",150,20,200,10],["limit","Clamp both directions",false]],
    [["Stay inside both speed limits.",{scale:50},"Reduce scale or clamp output."],
     ["Reject excess speed at double scale while retaining reverse motion.",{scale:200,limit:true},"Saturate positive and negative commands."]],
    s=>{
      const raw=[0,24,35,-50,-20,0,60,40,15,0].map((v,i)=>[i,v*s.scale/100]);
      const safe=raw.map(([i,v])=>[i,s.limit?Math.max(-40,Math.min(40,v)):v]),peak=Math.max(...safe.map(p=>Math.abs(p[1])));
      return {drawing:plot("Velocity (cm/s) · blue request, green applied","Step",raw,40,safe),readings:{"Absolute peak":peak+" cm/s"},
        pass:[peak<=40,peak<=40&&s.scale===200&&safe[3][1]<0]};
    });

  experiment("rob_ch10_l06","Validate a robot request","Only the dock action with speed 1 to 30 cm/s can pass. Confirmation and an independent stop interlock are mandatory.",
    [["speed","Requested speed (cm/s)",50,0,80],["known","Request dock instead of unknown action",false],["confirm","Operator confirmed",false],["stop","Emergency stop latched",false]],
    [["Issue a permitted dock command.",{speed:20,known:true,confirm:true},"Meet every gate."],
     ["Block a valid, confirmed request using the emergency stop.",{speed:20,known:true,confirm:true,stop:true},"Latch the independent stop."]],
    s=>{
      const valid=s.speed>0&&s.speed<=30, ready=s.known&&valid&&s.confirm,go=ready&&!s.stop;
      return {drawing:chain("Policy evaluation · only a full pass permits a request",[["Action",s.known?"Dock":"Unknown",s.known],["Speed",s.speed,valid],
        ["Confirmed",String(s.confirm),s.confirm],["Stop clear",String(!s.stop),!s.stop],["Verdict",go?"Allow":"Deny",go]]),
        readings:{Verdict:go?"Allow":"Deny",Requested:s.speed+" cm/s"},pass:[go,ready&&!go]};
    });

  experiment("rob_ch11_l01","Worst-case fit","A 50 mm part and its housing each have bilateral manufacturing tolerances. Compare the smallest opening with the largest insert.",
    [["gap","Nominal clearance (mm)",.2,0,2,.1],["tol","Tolerance per part (mm)",.3,.1,.5,.1]],
    [["Guarantee at least 0.2 mm clearance.",{gap:1},"Allow for both tolerances."],
     ["Keep that margin with nominal clearance at most 0.5 mm.",{gap:.5,tol:.1},"Tighten the tolerance."]],
    (s,k)=>{
      const free=s.gap-2*s.tol;
      return {drawing:k.txt(25,30,"Magnified right edges · blue part, orange housing")
        +k.rect(40,72,190+s.tol*160,80,{fill:k.pal.sig})+k.rect(230+(s.gap-s.tol)*160,126,110,90,{fill:k.pal.warn,"fill-opacity":.7}),
        readings:{"Worst clearance":free.toFixed(2)+" mm",Fit:free<0?"Interference":"Clear"},pass:[free>=.2-1e-9,free>=.2-1e-9&&s.gap<=.5]};
    });

  experiment("rob_ch11_l02","Runtime and shutdown reserve","Estimate constant-load runtime from a 60 Wh pack with 90% conversion efficiency. Set aside at least 20% for shutdown.",
    [["power","Load (W)",30,5,50],["reserve","Reserve (%)",10,0,50]],
    [["Preserve at least 12 Wh and run for an hour.",{reserve:20},"Increase reserve."],
     ["Run for four hours while retaining 12 Wh.",{power:10,reserve:20},"Reduce load before cutting reserve."]],
    s=>{
      const wh=.6*s.reserve,t=(60-wh)*.9/s.power;
      return {drawing:plot("Remaining energy (Wh) · shutdown level","Hours",[[0,60],[t,wh]],wh),
        readings:{Runtime:t.toFixed(2)+" h",Reserve:wh.toFixed(1)+" Wh"},pass:[wh>=12&&t>=1,wh>=12&&t>=4]};
    });

  experiment("rob_ch11_l03","Dock contact overlap","Slide two 12 mm contact pads past one another. A simulated enable requires at least 8 mm overlap and controller approval.",
    [["offset","Offset (mm)",10,-15,15],["approved","Controller approves",false]],
    [["Reach at least 8 mm overlap.",{offset:4},"Bring pad centers closer."],
     ["Obtain simulated enable at full overlap.",{offset:0,approved:true},"Center the pads and request approval."]],
    (s,k)=>{
      const overlap=Math.max(0,12-Math.abs(s.offset)),enabled=overlap>=8&&s.approved;
      return {drawing:k.txt(20,30,"Contact geometry only · controller approval is simulated")
        +k.rect(276,80,168,50,{fill:k.pal.warn})+k.rect(276+s.offset*14,140,168,50,{fill:k.pal.sig})
        +k.rect(276+Math.max(0,s.offset)*14,130,14*overlap,10,{fill:enabled?k.pal.ok:k.pal.muted}),
        readings:{Overlap:overlap+" mm",Enable:enabled},pass:[overlap>=8,enabled&&overlap===12]};
    });

  experiment("rob_ch11_l04","Failure mode prioritization","Compare risk priority numbers for a severity 9 drive fault and a connector fault rated 4 × 5 × 4. Keep severe hazards under review.",
    [["occ","Occurrence score",7,1,10],["detect","Detection difficulty",6,1,10]],
    [["Reduce drive RPN below 100.",{occ:2,detect:5},"Lower occurrence or improve detection."],
     ["Bring it below the connector RPN with detection difficulty at most 2.",{occ:3,detect:2},"Improve fault coverage."]],
    s=>{
      const risk=9*s.occ*s.detect;
      return {drawing:lanes("Severity × occurrence × detection difficulty",900,[["Drive",[[0,risk,"err"]]],["Connector",[[0,80,"warn"]]]]),
        readings:{"Drive RPN":risk,Severity:9},pass:[risk<100,risk<80&&s.detect<=2]};
    });

  experiment("rob_ch11_l05","OTA boot slots","Slot A runs version 4. Only a verified newer image may enter trial boot. Commit after self-test or return to A.",
    [["version","Candidate version",3,1,9],["valid","Signature verified",false],["healthy","Trial self-test passes",false]],
    [["Boot a verified update and roll back after failed self-test.",{version:5,valid:true},"Offer a newer verified candidate."],
     ["Commit a verified new image after self-test.",{version:6,valid:true,healthy:true},"Pass the trial health check."]],
    s=>{
      const trial=s.valid&&s.version>4,commit=trial&&s.healthy;
      return {drawing:chain("Boot state machine · signature result is an input",[["Candidate","v"+s.version,s.version>4],["Verified",String(s.valid),s.valid],
        ["Trial",trial?s.healthy?"Passed":"Failed":"Skipped",commit],["Active",commit?"B":"A"]]),
        readings:{Running:commit?s.version:4,Decision:commit?"Commit":trial?"Rollback":"Reject"},pass:[trial&&!commit,commit]};
    });

  experiment("rob_ch11_l06","Cost per accepted board","For a batch of 100, pay $18 per assembly plus a fixed setup charge. Scrap failed boards.",
    [["reject","QC rejects",25,0,40],["setup","Setup charge ($)",400,100,600,50]],
    [["Reduce cost to $24 or less per accepted board.",{reject:5},"Improve yield."],
     ["Stay below $20 without accepting a defective unit.",{reject:2,setup:100},"Reduce setup costs too."]],
    s=>{
      const cost=(1800+s.setup)/(100-s.reject);
      return {drawing:lanes("Batch disposition · rejected units still incur assembly cost",100,[["Accepted",[[0,100-s.reject,"ok"]]],["Scrap",[[100-s.reject,100,"err"]]]]),
        readings:{"Per good board":"$"+cost.toFixed(2),Yield:(100-s.reject)+"%"},pass:[cost<=24,cost<20]};
    });

  experiment("rob_ch12_l01","Controller board brownout","Estimate a 100 µs excess load pulse on a 3.3 V controller rail using capacitor discharge and 50 mΩ ESR.",
    [["cap","Bulk capacitance (µF)",47,10,500,1],["load","Excess current (mA)",300,50,600,10]],
    [["Keep the rail above 3 V at 300 mA.",{cap:150},"Increase stored charge."],
     ["Stay above 3.1 V at 600 mA.",{cap:400,load:600},"Include the immediate ESR loss."]],
    s=>{
      const start=3.3-s.load*.00005,end=start-s.load*.1/s.cap;
      return {drawing:plot("Rail voltage (V) during transient","Time (µs)",[[0,3.3],[0,start],[100,end]],3),
        readings:{Minimum:end.toFixed(3)+" V",Sag:((3.3-end)*1000).toFixed(1)+" mV"},pass:[end>3&&s.load===300,end>3.1&&s.load===600]};
    });

  experiment("rob_ch12_l02","Inspection rover route","Visit a marker at (4, 0), travel to (4, 3), then return to the dock. A reserve of 2 Wh is required. Travel costs 1 Wh/m.",
    [["energy","Available energy (Wh)",7,5,20],["direct","Clear diagonal return path",false]],
    [["Complete the rectangular route with reserve.",{energy:16},"Budget the outbound and return legs."],
     ["Finish within 14 Wh including reserve.",{energy:14,direct:true},"Use the clear diagonal."]],
    (s,k)=>{
      const points=[[0,0],[4,0],[4,3],...s.direct?[]:[[0,3]],[0,0]];
      let distance=0,x=0,y=0;
      let drawing=k.txt(22,24,"Plan view · rover stops before using its reserve");
      for(let i=1;i<points.length;i++){
        const [a,b]=points[i-1],[c,d]=points[i],leg=Math.hypot(c-a,d-b);
        const fraction=k.clamp((s.energy-2-distance)/leg,0,1);
        drawing+=k.arrow(230+60*a,225-60*b,230+60*c,225-60*d,fraction===1?k.pal.ok:k.pal.warn,3);
        if(fraction>0){x=a+(c-a)*fraction;y=b+(d-b)*fraction;}
        distance+=leg;
      }
      const left=s.energy-distance;
      return {drawing:drawing+k.circle(230+x*60,225-y*60,10),readings:{Distance:distance+" m","Energy margin":left-2+" Wh"},
        pass:[left>=2&&!s.direct,left>=2&&s.energy<=14]};
    });

  experiment("rob_ch12_l03","Vision-guided grasp","An object spans 40 mm. Each jaw needs 2 mm clearance. The controller vetoes descent outside the capture region.",
    [["error","Center error (mm)",18,-20,20],["width","Jaw opening (mm)",50,40,80],["permit","Authorize descent",false]],
    [["Fit the object between the jaws with clearance.",{error:2},"Align the grasp center."],
     ["Authorize a centered grasp with opening at most 46 mm.",{error:0,width:44,permit:true},"Center first, then narrow the opening."]],
    (s,k)=>{
      const gap=(s.width-40)/2-Math.abs(s.error),go=gap>=2&&s.permit;
      return {drawing:k.txt(20,25,"Top view · jaws turn green when descent is permitted")+k.rect(260,100,200,90)
        +[-1,1].map(sign=>k.rect(360+5*(s.error+sign*s.width/2)-(sign<0?12:0),65,12,160,{fill:go?k.pal.ok:k.pal.warn})).join(""),
        readings:{"Minimum gap":gap+" mm",Descend:go},pass:[gap>=2,go&&!s.error&&s.width<=46]};
    });

  experiment("rob_ch12_l04","Live fault localization","Replay a sensor outage from 180 to 240 ms. Choose a logging interval and isolate the fault by comparing independent channels.",
    [["interval","Sample period (ms)",140,10,160,10],["reference","Log reference channel",false]],
    [["Capture at least one bad sample.",{interval:100},"Sample inside the outage."],
     ["Record six bad samples alongside a healthy reference.",{interval:10,reference:true},"Increase logging frequency and add the reference."]],
    s=>{
      const times=series(Math.ceil(500/s.interval),i=>i*s.interval),bad=t=>t>=180&&t<240, count=times.filter(bad).length;
      return {drawing:lanes("Incident timeline (ms)",510,[["Outage",[[180,240,"err"]]],["Sensor",times.map(t=>[t,t+6,bad(t)?"err":"sig"])],
        ["Reference",s.reference?times.map(t=>[t,t+6,"ok"]):[]]]),readings:{"Bad samples":count,Paired:s.reference?count:0},pass:[count>0,count>=6&&s.reference]};
    });

})();
