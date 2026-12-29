/* AI Engineer simulators, chapters 19-28. */
(function () {
  "use strict";
  var S = (window.NCA_SIMS = window.NCA_SIMS || {});

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function int(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function big(v) { return v >= 1e6 ? Number((v / 1e6).toPrecision(3)) + "M" : v >= 1e4 ? Number((v / 1e3).toPrecision(3)) + "k" : int(v); }
  function pct(v, d) { return (v * 100).toFixed(d === undefined ? 0 : d) + "%"; }
  /* Coloured block whose label only shows when it fits. */
  function block(k, x, y, w, h, color, label, opacity) {
    return k.rect(x, y, w, h, { fill: color, "fill-opacity": opacity || 0.3, stroke: color, rx: 3 }) +
      (label && w > label.length * 7.4 + 6 ? k.txt(x + w / 2, y + h / 2 + 4, label, { size: 12, anchor: "middle" }) : "");
  }
  function head(k, x, y, t) { return k.txt(x, y, t, { size: 12, fill: k.pal.muted, mono: true }); }
  /* Runs onAction calls on a copy of the initial state: used to write solutions as click sequences. */
  function played(sim, patch, acts) {
    var s = Object.assign(JSON.parse(JSON.stringify(sim.initialState)), patch);
    acts.forEach(function (a) { var p = a.split(":"); sim.onAction(s, p[0], p.slice(1).join(":")); });
    return s;
  }

  /* ---------------- Chapter 19: MVP scoping ---------------- */
  var FEATURES = [
    { id: "data", name: "Read-only ERP and dock data feed", d: 2, sd: 0.5 },
    { id: "alert", name: "Alert 90 min before a dock delay", d: 3, sd: 1 },
    { id: "approve", name: "One-click approve for dispatchers", d: 1.5, sd: 0.5 },
    { id: "metric", name: "Before/after late-load metric", d: 1.5, sd: 0.5 },
    { id: "eta", name: "Recalibrate promised ETAs", d: 3, sd: 1.5 },
    { id: "gps", name: "Real-time GPS route optimizer", d: 12, sd: 5 },
    { id: "write", name: "Write new schedules into the ERP", d: 5, sd: 4 }
  ];
  function normCdf(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var p = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - p : p;
  }
  function triage(s) {
    var on = {}, csv = s.faults.csv;
    s.pick.forEach(function (id) { on[id] = true; });
    var f = FEATURES.filter(function (x) { return on[x.id]; });
    var mean = sum(f.map(function (x) { return x.d; })), sd = Math.sqrt(sum(f.map(function (x) { return x.sd * x.sd; })));
    var cap = s.days * s.eng, over = sd ? 1 - normCdf((cap - mean) / sd) : 0;
    var acted = on.write && !csv ? 0.9 : on.approve ? 0.8 : 0.4;
    var cut = {
      dock: on.data && on.alert ? s.dock * (csv ? 0.3 : 0.6) * acted : 0,
      traffic: on.gps && !csv ? s.traffic * 0.4 : 0,
      eta: on.data && on.eta ? (1 - s.dock - s.traffic) * 0.3 : 0
    };
    var total = cut.dock + cut.traffic + cut.eta;
    return { on: on, mean: mean, sd: sd, cap: cap, over: over, cut: cut, total: total, expected: total * (1 - over), metric: Boolean(on.metric) };
  }
  S.fde_triage = {
    slug: "fde_triage", mode: "lab", badge: "Scoping",
    title: "Two-Week MVP Planner",
    subtitle: "Click features in or out of the pilot and drag the root-cause split: every feature only helps the delays it actually touches.",
    controls: [
      { id: "eng", kind: "slider", label: "Engineers", min: 1, max: 3, step: 1 },
      { id: "days", kind: "slider", label: "Working days", min: 5, max: 10, step: 1 }
    ],
    faults: [{ id: "csv", label: "Twist: ERP only exports nightly CSVs, no write access" }],
    initialState: { eng: 1, days: 10, dock: 0.7, traffic: 0.2, pick: ["gps"] },
    onAction: function (s, id, arg) {
      if (id !== "f") return;
      var i = s.pick.indexOf(arg);
      if (i < 0) s.pick.push(arg); else s.pick.splice(i, 1);
    },
    onDrag: function (s, id, x) {
      var v = Math.round(clamp((x - 20) / 680, 0, 1) * 50) / 50, end = s.dock + s.traffic;
      if (id === "c1") { s.dock = clamp(v, 0, end); s.traffic = end - s.dock; } else s.traffic = clamp(v, s.dock, 1) - s.dock;
    },
    view: function (s, k) {
      var r = triage(s), eta = 1 - s.dock - s.traffic, late = 480;
      var out = head(k, 20, 22, "WHY 480 LOADS A MONTH ARE LATE AT THIS HUB (drag the borders)");
      var x = 20;
      [["dock", s.dock, "Dock loading", k.pal.warn], ["traffic", s.traffic, "Road traffic", k.pal.sig], ["eta", eta, "Bad ETA", k.pal.logic]].forEach(function (c) {
        out += block(k, x, 32, 680 * c[1], 34, c[3], c[2] + " " + pct(c[1]), 0.18) + k.rect(x, 32, 680 * r.cut[c[0]], 34, { fill: k.pal.ok, "fill-opacity": 0.55, stroke: "none" });
        x += 680 * c[1];
      });
      out += k.handle("c1", 20 + 680 * s.dock, 76, "Border between dock and traffic causes", k.pal.warn, 7) + k.handle("c2", 20 + 680 * (s.dock + s.traffic), 76, "Border between traffic and ETA causes", k.pal.sig, 7);
      out += head(k, 20, 112, "FEATURES (click)") + head(k, 366, 112, "EFFORT AGAINST CAPACITY");
      FEATURES.forEach(function (f, i) {
        var y = 120 + i * 33, on = r.on[f.id], dead = (f.id === "gps" || f.id === "write") && s.faults.csv || (f.id === "alert" || f.id === "eta") && on && !r.on.data;
        out += k.act("f:" + f.id, (on ? "Remove " : "Add ") + f.name, k.rect(20, y, 326, 28, { fill: on ? "#1c3350" : k.pal.card, stroke: on ? (dead ? k.pal.err : k.pal.sig) : k.pal.borderStrong }) +
          k.txt(30, y + 19, f.name, { size: 12, fill: on ? k.pal.text : k.pal.muted }) + k.txt(338, y + 19, dead ? "no data" : f.d + " d", { size: 12, anchor: "end", mono: true, fill: dead ? k.pal.err : k.pal.muted }));
      });
      var top = Math.max(r.cap, r.mean + 2 * r.sd, 1) * 1.08, X = function (d) { return 366 + d / top * 334; }, acc = 0;
      FEATURES.forEach(function (f, i) { if (r.on[f.id]) { out += block(k, X(acc), 124, X(acc + f.d) - X(acc) - 1, 26, i > 4 ? k.pal.err : k.pal.sig, f.id, 0.35); acc += f.d; } });
      out += k.line(X(r.cap), 118, X(r.cap), 252, k.pal.warn, 2, "4 4");
      out += k.txt(X(r.cap) - 6, 270, "capacity " + r.cap + " d", { size: 12, anchor: "end", fill: k.pal.warn });
      if (r.sd) {
        var bell = "", cut = "";
        for (var i = 0; i <= 60; i++) {
          var d = top * i / 60, h = 76 * Math.exp(-Math.pow((d - r.mean) / r.sd, 2) / 2);
          bell += (i ? "L" : "M") + X(d).toFixed(1) + " " + (250 - h).toFixed(1) + " ";
          if (d >= r.cap) cut += (cut ? "L" : "M" + X(d).toFixed(1) + " 250 L") + X(d).toFixed(1) + " " + (250 - h).toFixed(1) + " ";
        }
        if (cut) out += k.path(cut + "L" + X(top).toFixed(1) + " 250 Z", { fill: k.pal.err, "fill-opacity": 0.35, stroke: "none" });
        out += k.path(bell, { stroke: k.pal.text });
      } else out += k.txt(533, 200, "Nothing planned yet", { anchor: "middle", fill: k.pal.muted });
      out += k.line(366, 250, 700, 250, k.pal.border, 1);
      out += k.txt(366, 298, "Late loads after pilot: " + Math.round(late * (1 - r.total)) + " of " + late, { size: 14, weight: "600" });
      out += k.txt(366, 320, "Weighted by the chance it ships: -" + pct(r.expected, 1), { size: 13, fill: k.pal.muted });
      out += k.txt(366, 342, r.metric ? "Before/after metric included, so the result can be proven" : "No metric in scope: nobody can prove the pilot worked", { size: 12, fill: r.metric ? k.pal.ok : k.pal.warn });
      return {
        svg: k.svg(362, "Root causes on top, feature list on the left, effort distribution against capacity on the right", out), r: r,
        summary: s.pick.join("+") + " cut=" + pct(r.total, 1) + " overrun=" + pct(r.over),
        meters: [
          { k: "Late loads cut", v: pct(r.total, 1), tone: r.total >= 0.15 ? "ok" : "err" },
          { k: "Planned effort", v: r.mean + " of " + r.cap + " days", tone: r.mean > r.cap ? "err" : "sig" },
          { k: "Chance of overrun", v: pct(r.over), tone: r.over > 0.15 ? "err" : "ok" },
          { k: "Loads saved a month", v: String(Math.round(late * r.total)) }
        ]
      };
    },
    missions: [
      { label: "Cut late loads by at least 15% with no more than a 15% chance of overrunning.", check: function (s, o) {
        if (o.r.over > 0.15) return { passed: false, hint: "The plan has a " + pct(o.r.over) + " chance of overrunning. Drop the biggest, least certain item." };
        return { passed: o.r.total >= 0.15, hint: "This plan cuts " + pct(o.r.total, 1) + " of late loads. " + (o.r.total >= 0.15 ? "Small wedge, real result." : "Aim at the largest root cause and feed it data.") };
      } },
      { label: "Turn on the nightly-CSV twist and still reach 15% with one engineer, a metric in scope and at most 15% overrun risk.", check: function (s, o) {
        if (!s.faults.csv) return { passed: false, hint: "Turn on the nightly CSV twist first." };
        if (s.eng > 1) return { passed: false, hint: "Do it with one engineer; you have " + s.eng + "." };
        if (!o.r.metric) return { passed: false, hint: "The cut is " + pct(o.r.total, 1) + ", but there is no metric in scope to prove it." };
        return { passed: o.r.total >= 0.15 && o.r.over <= 0.15, hint: "Cut " + pct(o.r.total, 1) + " with " + pct(o.r.over) + " overrun risk. Batch data halves what the alert catches, so make every alert easy to act on." };
      } }
    ],
    solutions: [{ pick: ["data", "alert", "approve"] }, { pick: ["data", "alert", "approve", "metric"], faults: { csv: true } }]
  };

  /* ---------------- Chapter 20: duplicate webhooks ---------------- */
  function race(s) {
    var READ = 2, list = s.at.map(function (t, i) { return { i: i, t: t, pod: s.pods[i] }; }).sort(function (a, b) { return a.t - b.t || a.i - b.i; });
    var rows = [], claims = [];
    list.forEach(function (d) {
      var c = d.t + READ; d.check = c;
      var done = rows.filter(function (r) { return r.end <= c; })[0];
      var owner = s.how === "unique" ? claims[0] : s.how === "inflight" ? claims.filter(function (q) { return q.pod === d.pod; })[0] : null;
      if (owner && owner.end > c) { d.out = s.how === "unique" ? "blocked, then conflict" : "awaits same promise"; d.wait = owner.end; d.end = owner.end; return; }
      if (done && (s.how !== "inflight" || owner)) { d.out = "already seen"; d.end = c; return; }
      d.write = true; d.end = c + s.save; d.out = "INSERT"; rows.push(d); claims.push(d);
    });
    return { list: list, rows: rows.length, spread: list[2].t - list[0].t, pods: Object.keys(list.reduce(function (m, d) { m[d.pod] = 1; return m; }, {})).length };
  }
  S.webhook_race = {
    slug: "webhook_race", mode: "lab", badge: "Race",
    title: "Duplicate Webhook Race",
    subtitle: "Drag the three deliveries of evt_9 in time, click a pod to move a delivery, and see how many invoices get written.",
    controls: [
      { id: "how", kind: "select", label: "Duplicate protection", options: [{ value: "check", label: "SELECT, then INSERT" }, { value: "inflight", label: "In-flight map in each pod" }, { value: "unique", label: "UNIQUE key, ON CONFLICT DO NOTHING" }] },
      { id: "save", kind: "slider", label: "Database write time", min: 5, max: 60, step: 5, unit: " ms" }
    ],
    initialState: { how: "check", save: 25, at: [10, 12, 40], pods: ["A", "B", "A"] },
    onDrag: function (s, id, x) { s.at[Number(id.slice(1))] = Math.round(clamp((x - 120) / 4, 0, 70)); },
    onAction: function (s, id, arg) { if (id === "pod") s.pods[Number(arg)] = { A: "B", B: "C", C: "A" }[s.pods[Number(arg)]]; },
    view: function (s, k) {
      var r = race(s), X = function (t) { return 120 + t * 4; };
      var out = head(k, 20, 22, "DELIVERIES OF THE SAME EVENT (drag the dots)");
      for (var t = 0; t <= 140; t += 20) out += k.line(X(t), 34, X(t), 262, k.pal.border, 1) + k.txt(X(t), 280, t + " ms", { size: 12, anchor: "middle", fill: k.pal.muted });
      r.list.forEach(function (d) {
        var y = 58 + d.i * 72;
        out += k.txt(20, y + 5, ["First try", "Retry 1", "Retry 2"][d.i], { size: 13, weight: "600" }) + k.btn("pod:" + d.i, 20, y + 12, 70, "pod " + d.pod);
        out += k.line(X(d.t), y, X(140), y, k.pal.border, 1);
        out += k.rect(X(d.t), y - 12, 8, 24, { fill: k.pal.logic, stroke: "none", rx: 1 });
        if (d.write) out += block(k, X(d.check), y - 12, s.save * 4, 24, k.pal.warn, "INSERT " + s.save + " ms", 0.35) + k.circle(X(d.end), y, 5, { fill: k.pal.err });
        else if (d.wait) out += block(k, X(d.check), y - 12, (d.wait - d.check) * 4, 24, k.pal.muted, "waits", 0.2);
        out += k.txt(X(d.check) + 4, y + 30, d.write ? "check finds no row, so it writes" : d.out + ", no write", { size: 12, fill: d.write ? k.pal.warn : k.pal.ok });
        out += k.handle("d" + d.i, X(d.t), y, "Arrival time of delivery " + (d.i + 1), k.pal.sig, 8);
      });
      out += k.txt(20, 312, "Table invoices:", { weight: "600" });
      for (var i = 0; i < r.rows; i++) out += block(k, 130 + i * 190, 296, 180, 26, i ? k.pal.err : k.pal.ok, "evt_9  invoice #" + (i + 1), 0.25);
      return {
        svg: k.svg(334, "Timeline of three deliveries of one webhook event and the rows they insert", out), r: r,
        summary: s.how + " rows=" + r.rows,
        meters: [
          { k: "Invoices written", v: String(r.rows), tone: r.rows > 1 ? "err" : "ok" },
          { k: "Duplicates stopped", v: String(3 - r.rows), tone: "sig" },
          { k: "Race window", v: s.how === "unique" ? "closed" : (s.save) + " ms", tone: s.how === "unique" ? "ok" : "warn" },
          { k: "Arrivals spread over", v: r.spread + " ms" }
        ]
      };
    },
    missions: [
      { label: "Keep SELECT then INSERT and move the arrivals until only one invoice is written, to see that it only works by luck.", check: function (s, o) {
        if (s.how !== "check") return { passed: false, hint: "Switch back to SELECT, then INSERT." };
        return { passed: o.r.rows === 1, hint: o.r.rows + " invoices. Each retry must check after the first write lands, " + s.save + " ms later." };
      } },
      { label: "Now the hard case: all three arrive within 10 ms on three different pods, and still only one invoice.", check: function (s, o) {
        if (o.r.spread > 10) return { passed: false, hint: "Arrivals are spread over " + o.r.spread + " ms. Pull them within 10 ms." };
        if (o.r.pods < 3) return { passed: false, hint: "Only " + o.r.pods + " pod(s) in use. Click the pod buttons so each delivery hits a different one." };
        return { passed: o.r.rows === 1, hint: o.r.rows + " invoice(s). Memory inside one pod cannot stop another pod; only the shared database can." };
      } }
    ],
    solutions: [{ at: [0, 30, 50] }, { how: "unique", at: [10, 12, 15], pods: ["A", "B", "C"] }]
  };

  /* ---------------- Chapter 20: retry storms ---------------- */
  var SLOT = 0.25;
  function storm(s, k) {
    var rnd = k.rand(7), q = {}, last = 0, ok = 0, sent = 0, peak = 0, hist = [], over = 0, doneAt = 0;
    function put(t, a) { var i = Math.floor(t / SLOT + 1e-9); (q[i] = q[i] || []).push({ t: t, a: a }); last = Math.max(last, i); }
    function retry(t, a, slot) {
      if (a >= s.tries) return;
      var c = Math.min(s.cap, s.base * Math.pow(2, a)), u = rnd();
      var d = s.jitter === "full" ? u * c : s.jitter === "equal" ? c / 2 + u * c / 2 : c;
      put(Math.max(t + d, (slot + 1) * SLOT), a + 1);
    }
    for (var n = 0; n < s.clients; n++) retry(0, 0, -1);
    for (var i = 0; i <= last; i++) {
      var list = q[i] || [], up = i * SLOT >= s.outage, served = 0;
      list.forEach(function (c) {
        sent += 1;
        if (up && served < s.capacity) { served += 1; ok += 1; doneAt = (i + 1) * SLOT; } else retry(c.t, c.a, i);
      });
      if (list.length > s.capacity) over += 1;
      peak = Math.max(peak, list.length);
      hist.push([list.length, served]);
    }
    return { hist: hist, ok: ok / s.clients, lost: s.clients - ok, sent: sent, peak: peak, over: over, doneAt: doneAt };
  }
  S.exponential_backoff_jitter = {
    slug: "exponential_backoff_jitter", mode: "lab", badge: "Retries",
    title: "Retry Storm After an Outage",
    subtitle: "Every client failed at t = 0. Shape their retries so the recovering server can serve them; drag the capacity line to size the server.",
    controls: [
      { id: "jitter", kind: "select", label: "Jitter", options: [{ value: "none", label: "None" }, { value: "equal", label: "Equal (half fixed, half random)" }, { value: "full", label: "Full (random from 0)" }] },
      { id: "base", kind: "slider", label: "Base delay", min: 0.25, max: 3, step: 0.25, unit: " s" },
      { id: "cap", kind: "slider", label: "Max single delay", min: 1, max: 30, step: 1, unit: " s" },
      { id: "tries", kind: "slider", label: "Max retries", min: 1, max: 6, step: 1 },
      { id: "clients", kind: "slider", label: "Clients", min: 50, max: 1000, step: 50 },
      { id: "outage", kind: "slider", label: "Outage lasts", min: 0, max: 8, step: 0.5, unit: " s" }
    ],
    initialState: { jitter: "none", base: 0.5, cap: 16, tries: 4, clients: 500, outage: 2, capacity: 25 },
    onDrag: function (s, id, x, y) { s.capacity = Math.round(clamp((250 - y) / s.scale, 5, 200)); },
    view: function (s, k) {
      var r = storm(s, k), n = r.hist.length, T = n * SLOT, w = 630 / n, top = Math.max(r.peak, s.capacity * 1.3), sc = 200 / top, out = "";
      s.scale = sc;
      out += head(k, 56, 24, "REQUESTS PER 250 ms SLOT") + k.txt(700, 24, "served", { size: 12, anchor: "end", fill: k.pal.ok }) + k.txt(640, 24, "rejected, will retry", { size: 12, anchor: "end", fill: k.pal.err });
      out += k.rect(56, 50, 630 * clamp(s.outage / T, 0, 1), 200, { fill: k.pal.err, "fill-opacity": 0.1, stroke: "none", rx: 0 });
      if (s.outage) out += k.txt(60, 44, "server down for " + s.outage + " s", { size: 12, fill: k.pal.err });
      r.hist.forEach(function (h, i) {
        if (!h[0]) return;
        var a = h[1] * sc, b = (h[0] - h[1]) * sc, bw = Math.max(1.5, w - 0.6);
        if (a) out += k.rect(56 + i * w, 250 - a, bw, a, { fill: k.pal.ok, stroke: "none", rx: 0 });
        if (b) out += k.rect(56 + i * w, 250 - a - b, bw, b, { fill: k.pal.err, stroke: "none", rx: 0 });
      });
      out += k.line(56, 250, 686, 250, k.pal.border, 1.5);
      for (var i = 0; i <= 5; i++) out += k.txt(56 + 126 * i, 268, (T * i / 5).toFixed(1) + " s", { size: 12, anchor: "middle", fill: k.pal.muted });
      var cy = 250 - s.capacity * sc;
      out += k.line(56, cy, 686, cy, k.pal.warn, 1.5, "5 4") + k.handle("cap", 696, cy, "Server capacity per slot", k.pal.warn, 8);
      out += k.txt(50, 58, String(Math.round(top)), { size: 12, anchor: "end", fill: k.pal.muted }) + k.txt(50, 254, "0", { size: 12, anchor: "end", fill: k.pal.muted });
      out += k.txt(56, 294, "Capacity " + s.capacity + " per slot. Overloaded slots: " + r.over + ". Retry waits: " + [0, 1, 2, 3, 4, 5].slice(0, s.tries).map(function (a) {
        var c = Math.min(s.cap, s.base * Math.pow(2, a)); return s.jitter === "full" ? "0-" + c : s.jitter === "equal" ? c / 2 + "-" + c : c;
      }).join(", ") + " s", { size: 12 });
      return {
        svg: k.svg(308, "Histogram of retry arrivals compared with server capacity", out), r: r,
        summary: s.jitter + " peak=" + r.peak + " ok=" + pct(r.ok),
        meters: [
          { k: "Clients recovered", v: pct(r.ok, 1), tone: r.ok > 0.95 ? "ok" : "err" },
          { k: "Gave up", v: String(r.lost), tone: r.lost ? "err" : "ok" },
          { k: "Peak load", v: (r.peak / s.capacity).toFixed(1) + "x capacity", tone: r.peak > 2 * s.capacity ? "err" : "ok" },
          { k: "Requests sent", v: int(r.sent) + " for " + s.clients }
        ]
      };
    },
    missions: [
      { label: "Recover at least 95% of 500 or more clients without giving the server more than 25 requests per slot.", check: function (s, o) {
        if (s.clients < 500 || s.capacity > 25) return { passed: false, hint: "Keep at least 500 clients and capacity at 25 or below." };
        return { passed: o.r.ok >= 0.95, hint: pct(o.r.ok, 1) + " recovered with a peak of " + o.r.peak + " in one slot. " + (o.r.ok >= 0.95 ? "The waves are gone." : "Break up the waves first, then give clients enough retries.") };
      } },
      { label: "Same 500 clients and server, but keep the peak at 3x capacity or less, recover 99%, and finish within 20 seconds.", check: function (s, o) {
        if (s.clients < 500 || s.capacity > 25 || s.outage < 2) return { passed: false, hint: "Keep 500 clients, capacity 25 and an outage of 2 s or more." };
        return { passed: o.r.peak <= 75 && o.r.ok >= 0.99 && o.r.doneAt <= 20, hint: "Peak " + (o.r.peak / s.capacity).toFixed(1) + "x, recovered " + pct(o.r.ok, 1) + ", last success at " + o.r.doneAt.toFixed(1) + " s. A longer base spreads the first wave." };
      } }
    ],
    solutions: [{ jitter: "full", tries: 6 }, { jitter: "full", base: 3, cap: 12, tries: 6 }]
  };

  /* ---------------- Chapter 21: canary instead of "no" ---------------- */
  function rollout(s) {
    var b = 0.001, e = s.err / 100, slo = Number(s.slo) / 100, budget = 43200 * (1 - slo); // error budget in full-outage minutes per 30 days
    var c = s.policy === "canary" ? s.canary / 100 : s.policy === "full" ? 1 : 0;
    var need = Math.ceil(Math.max(5 / e, 9 * b * (1 - b) / Math.pow(e - b, 2)));
    var evidence = c ? need / (s.rps * 60 * c) : 0, pts = [[0, 0]], caught = false, end = 0, burn = 0;
    if (s.policy === "canary") {
      caught = evidence <= s.watch;
      if (caught) { end = evidence + 1; burn = c * e * end; pts = [[0, c], [end, c], [end, 0]]; }
      else { end = s.watch + s.manual; burn = e * (c * s.watch + s.manual); pts = [[0, c], [s.watch, c], [s.watch, 1], [end, 1], [end, 0]]; }
    } else if (s.policy === "full") { end = s.manual; burn = e * end; pts = [[0, 1], [end, 1], [end, 0]]; }
    return { need: need, evidence: evidence, caught: caught, end: end, pts: pts, burn: burn / budget, failed: burn * 60 * s.rps };
  }
  S.canary_rollout = {
    slug: "canary_rollout", mode: "lab", badge: "Release",
    title: "Safe Fast Lane: Canary Planner",
    subtitle: "This release is bad and nobody knows yet. Drag the dot to set canary size and watch time, and see how much error budget it costs to find out.",
    controls: [
      { id: "policy", kind: "select", label: "Answer to the executive", options: [{ value: "full", label: "Yes, ship to everyone" }, { value: "canary", label: "Yes, behind an auto-rollback canary" }, { value: "no", label: "No, too risky" }] },
      { id: "err", kind: "slider", label: "Error rate of the new version", min: 0.5, max: 50, step: 0.5, unit: "%" },
      { id: "rps", kind: "slider", label: "Traffic", min: 1, max: 100, step: 1, unit: " req/s" },
      { id: "manual", kind: "slider", label: "Time to notice and roll back by hand", min: 5, max: 90, step: 5, unit: " min" },
      { id: "slo", kind: "select", label: "Success SLO (30 days)", options: [{ value: "99", label: "99%" }, { value: "99.9", label: "99.9%" }, { value: "99.95", label: "99.95%" }] }
    ],
    initialState: { policy: "full", err: 20, rps: 50, manual: 45, slo: "99.9", canary: 5, watch: 15 },
    onDrag: function (s, id, x, y) { s.watch = Math.round(clamp((x - 64) / 604 * 120, 1, 60)); s.canary = Math.round(clamp((212 - y) / 176 * 100, 1, 50)); },
    view: function (s, k) {
      var r = rollout(s), tone = r.burn > 0.1 ? "err" : r.burn > 0.01 ? "warn" : "ok";
      var ch = k.chart({ x: 20, y: 14, w: 660, h: 254, xmin: 0, xmax: 120, ymin: 0, ymax: 100, title: "% of users on the new version", xlabel: "minutes since release",
        series: [{ pts: r.pts.map(function (p) { return [p[0], p[1] * 100]; }), color: r.caught ? k.pal.ok : k.pal.err }] });
      var out = "", area = r.pts.map(function (p, i) { return (i ? "L" : "M") + ch.px(p[0]) + " " + ch.py(p[1] * 100); }).join(" ") + " L" + ch.px(0) + " " + ch.py(0) + " Z";
      out += ch.svg + k.path(area, { fill: r.caught ? k.pal.ok : k.pal.err, "fill-opacity": 0.25, stroke: "none" });
      if (s.policy === "canary") {
        if (r.evidence < 120) out += k.line(ch.px(r.evidence), ch.py(100), ch.px(r.evidence), ch.py(0), k.pal.warn, 1.5, "4 4");
        out += k.handle("w", ch.px(s.watch), ch.py(s.canary), "Canary size and watch time", k.pal.sig);
      }
      var msg = s.policy === "no" ? "Nothing shipped, nothing learned. The executive still has a Friday deadline and now a workaround."
        : s.policy === "full" ? "Everyone gets the bad version until a person notices, " + s.manual + " minutes later."
        : "Proof needs " + int(r.need) + " canary requests, which takes " + (r.evidence < 100 ? r.evidence.toFixed(1) : int(r.evidence)) + " min. " + (r.caught ? "Caught and rolled back by itself." : "You only watched " + s.watch + " min, so it was promoted.");
      out += k.txt(64, 292, msg, { size: 12, fill: r.caught ? k.pal.ok : k.pal.warn });
      out += k.txt(64, 322, "Monthly error budget", { size: 12 }) + k.rect(200, 308, 480, 20, { fill: k.pal.scopeBg }) + block(k, 200, 308, 480 * Math.min(1, r.burn), 20, k.tone(tone), pct(r.burn, 1) + " burned", 0.6);
      return {
        svg: k.svg(342, "Share of users on the new version over time and the error budget it burns", out), r: r,
        summary: s.policy + " burn=" + pct(r.burn, 2),
        meters: [
          { k: "Error budget burned", v: pct(r.burn, r.burn < 0.1 ? 2 : 0), tone: tone },
          { k: "Failed requests", v: int(r.failed), tone: r.failed > 1000 ? "err" : "ok" },
          { k: "Users exposed", v: s.policy === "canary" ? (r.caught ? s.canary + "%" : "100%") : s.policy === "full" ? "100%" : "0%", tone: "sig" },
          { k: "Did we learn it is bad?", v: s.policy === "no" ? "No" : r.caught ? "Yes, in " + Math.ceil(r.end) + " min" : "Late, at " + r.end + " min", tone: r.caught ? "ok" : "warn" }
        ]
      };
    },
    missions: [
      { label: "Ship on Friday anyway: catch the bad release automatically while burning under 1% of the monthly budget.", check: function (s, o) {
        if (s.policy === "no") return { passed: false, hint: "Saying no burns nothing but also ships and proves nothing. Offer a safe yes." };
        return { passed: o.r.caught && o.r.burn < 0.01, hint: "Burned " + pct(o.r.burn, 2) + " of the budget. " + (o.r.caught ? "" : "Expose fewer people and let a rule do the rollback.") };
      } },
      { label: "Small customer: at 5 req/s or less and a subtle 2% error rate or less, still catch it with under 2% of the budget.", check: function (s, o) {
        if (s.rps > 5 || s.err > 2) return { passed: false, hint: "Set traffic to 5 req/s or less and the error rate to 2% or less." };
        if (!o.r.caught) return { passed: false, hint: "Not caught: proof takes " + (o.r.evidence > 999 ? "over 999" : o.r.evidence.toFixed(0)) + " min of canary traffic but you watch " + s.watch + "." };
        return { passed: o.r.burn < 0.02, hint: "Caught, with " + pct(o.r.burn, 2) + " of the budget burned." };
      } }
    ],
    solutions: [{ policy: "canary" }, { policy: "canary", rps: 5, err: 2, canary: 20, watch: 20 }]
  };

  /* ---------------- Chapter 22: GIL ---------------- */
  function schedule(s) {
    var DT = 1, n = s.tasks, free = s.model === "threads" && s.nogil, cpu = s.cpu * (free ? 1.08 : 1), PH = 3;
    var slots = s.model === "processes" ? s.cores : free ? s.cores : 1;
    var t = 0, rows = [], jobs = [], queue = [], running = [];
    for (var i = 0; i < n; i++) { jobs.push({ i: i, ph: 0, left: cpu / PH, io: 0, st: s.model === "processes" ? "boot" : "wait", boot: s.spawn, slice: 0, end: 0 }); rows.push([]); if (s.model !== "processes") queue.push(i); }
    function mark(i, st) { var r = rows[i], l = r[r.length - 1]; if (l && l.st === st && Math.abs(l.b - t) < 1e-6) l.b = t + DT; else r.push({ st: st, a: t, b: t + DT }); }
    var busy = 0, left = n;
    while (left && t < 6000) {
      while (running.length < slots && queue.length) { var g = queue.shift(); jobs[g].st = "cpu"; jobs[g].slice = 0; running.push(g); }
      jobs.forEach(function (j) { if (j.st !== "done") mark(j.i, j.st); });
      busy += running.length;
      jobs.forEach(function (j) {
        if (j.st === "boot") { j.boot -= DT; if (j.boot <= 0) { j.st = "wait"; queue.push(j.i); } }
        else if (j.st === "io") { j.io -= DT; if (j.io <= 1e-9) next(j); }
        else if (j.st === "cpu") {
          j.left -= DT; j.slice += DT;
          if (j.left <= 1e-9) { drop(j.i); j.io = s.io / PH; if (j.io > 0) j.st = "io"; else next(j); }
          else if (s.model !== "asyncio" && j.slice >= 5 && queue.length) { drop(j.i); j.st = "wait"; queue.push(j.i); }
        }
      });
      t += DT;
    }
    function drop(i) { running.splice(running.indexOf(i), 1); }
    function next(j) { j.ph += 1; if (j.ph >= PH) { j.st = "done"; j.end = t + DT; left -= 1; return; } j.left = cpu / PH; j.st = "wait"; queue.push(j.i); }
    var serial = n * (s.cpu + s.io);
    return { rows: rows, total: t, serial: serial, speed: serial / t, busy: busy / (t * s.cores) };
  }
  S.gil = {
    slug: "gil", mode: "lab", badge: "Scheduler",
    title: "Threads, Processes or asyncio?",
    subtitle: "Set how much of each task is Python bytecode and how much is waiting, then pick a concurrency model and watch who holds the GIL.",
    controls: [
      { id: "model", kind: "select", label: "Concurrency model", options: [{ value: "threads", label: "Threads" }, { value: "processes", label: "Processes" }, { value: "asyncio", label: "asyncio (one thread)" }] },
      { id: "cpu", kind: "slider", label: "Python CPU work per task", min: 3, max: 300, step: 3, unit: " ms" },
      { id: "io", kind: "slider", label: "Network wait per task", min: 0, max: 300, step: 3, unit: " ms" },
      { id: "tasks", kind: "slider", label: "Tasks", min: 1, max: 8, step: 1 },
      { id: "cores", kind: "slider", label: "CPU cores", min: 1, max: 8, step: 1 },
      { id: "spawn", kind: "slider", label: "Process start cost", min: 0, max: 300, step: 10, unit: " ms" },
      { id: "nogil", kind: "toggle", label: "Free-threaded build (python3.14t)" }
    ],
    initialState: { model: "threads", cpu: 201, io: 0, tasks: 8, cores: 8, spawn: 60, nogil: false },
    view: function (s, k) {
      var r = schedule(s), col = { cpu: k.pal.ok, wait: k.pal.err, io: k.pal.sig, boot: k.pal.muted }, X = function (t) { return 80 + 620 * t / r.total; };
      var lock = s.model === "threads" && !s.nogil ? "waiting for the GIL" : s.model === "asyncio" ? "waiting for the event loop" : "waiting for a core";
      var out = head(k, 20, 22, "SCHEDULE"), lx = 110;
      [["cpu", "running Python"], ["wait", lock], ["io", "waiting on network"], ["boot", "process starting"]].forEach(function (l) { out += k.rect(lx, 13, 10, 10, { fill: col[l[0]], stroke: "none", rx: 1 }) + k.txt(lx + 15, 22, l[1], { size: 12 }); lx += l[1].length * 6.6 + 34; });
      r.rows.forEach(function (row, i) {
        var y = 38 + i * 27;
        out += k.txt(20, y + 15, "task " + (i + 1), { size: 12, mono: true });
        row.forEach(function (g) { out += k.rect(X(g.a), y, Math.max(0.6, X(g.b) - X(g.a)), 20, { fill: col[g.st], "fill-opacity": g.st === "cpu" ? 0.9 : 0.3, stroke: "none", rx: 0 }); });
      });
      for (var i = 0; i <= 4; i++) out += k.txt(X(r.total * i / 4), 272, int(r.total * i / 4) + " ms", { size: 12, anchor: i === 4 ? "end" : "middle", fill: k.pal.muted });
      var m = Math.max(r.serial, r.total);
      out += k.txt(20, 302, "One by one", { size: 12 }) + block(k, 110, 288, 590 * r.serial / m, 20, k.pal.muted, int(r.serial) + " ms", 0.3);
      out += k.txt(20, 328, "This model", { size: 12 }) + block(k, 110, 314, 590 * r.total / m, 20, r.speed > 1.5 ? k.pal.ok : k.pal.err, int(r.total) + " ms", 0.4);
      return {
        svg: k.svg(344, "Gantt chart of tasks sharing the interpreter", out), r: r,
        summary: s.model + " total=" + r.total + "ms speedup=" + r.speed.toFixed(2),
        meters: [
          { k: "Finished after", v: int(r.total) + " ms" },
          { k: "Speedup", v: r.speed.toFixed(1) + "x", tone: r.speed > 1.5 ? "ok" : "err" },
          { k: "CPU use across " + s.cores + " cores", v: pct(r.busy), tone: "sig" },
          { k: "Interpreters in memory", v: String(s.model === "processes" ? s.tasks : 1), tone: s.model === "processes" ? "warn" : "ok" }
        ]
      };
    },
    missions: [
      { label: "CPU-heavy work (at least 150 ms of Python per task, 8 tasks): finish at least 3x faster than one by one.", check: function (s, o) {
        if (s.cpu < 150 || s.tasks < 8) return { passed: false, hint: "Keep 8 tasks with at least 150 ms of CPU work each." };
        return { passed: o.r.speed >= 3, hint: "Speedup is " + o.r.speed.toFixed(1) + "x and the CPU is " + pct(o.r.busy) + " busy. " + (o.r.speed >= 3 ? "Several interpreters, or no GIL, use the other cores." : "One lock means one core. Get more than one lock.") };
      } },
      { label: "API calls (at least 240 ms of waiting per task, 8 tasks): get 5x or better on ONE core and in ONE process.", check: function (s, o) {
        if (s.io < 240 || s.tasks < 8 || s.cores > 1) return { passed: false, hint: "Set 8 tasks, 240 ms or more of network wait, and 1 core." };
        if (s.model === "processes") return { passed: false, hint: "That uses " + s.tasks + " interpreters. Waiting does not need them." };
        return { passed: o.r.speed >= 5, hint: "Speedup is " + o.r.speed.toFixed(1) + "x. Waits overlap for free, but " + s.cpu + " ms of Python per task does not." };
      } }
    ],
    solutions: [{ model: "processes" }, { model: "asyncio", cpu: 12, io: 300, cores: 1 }]
  };

  /* ---------------- Chapter 23: Node event loop ---------------- */
  var OPS = { sync: "console.log", tick: "nextTick", promise: "Promise.then", timer: "setTimeout 0", immediate: "setImmediate", io: "readFile" };
  /* Order follows libuv >= 1.45 (Node 20+): timers once before the loop, then poll, check, timers. */
  function nodeRun(s) {
    var t = 0, tr = [], Q = { tick: [], promise: [], timer: [], poll: [], immediate: [] }, health = null, count = {}, starved = false, pending = [];
    function snap(phase, note, out) { tr.push({ t: t, phase: phase, note: note, out: out, q: JSON.parse(JSON.stringify(Q)) }); }
    function name(op) { count[op] = (count[op] || 0) + 1; return ({ sync: "log", tick: "tick", promise: "promise", timer: "timeout", immediate: "immediate", io: "file" })[op] + (count[op] > 1 ? " " + count[op] : ""); }
    function reg(op, nm) { if (op === "io") pending.push({ n: nm, at: t + 3, io: true }); else if (op === "timer") Q.timer.push({ n: nm, at: t + 1 }); else Q[op].push({ n: nm }); }
    function arrive() { pending = pending.filter(function (p) { if (p.at <= t + 1e-9) { Q.poll.push(p); return false; } return true; }); }
    function micro() {
      var guard = 0;
      while ((Q.tick.length || Q.promise.length) && !starved) {
        var kind = Q.tick.length ? "tick" : "promise", j = Q[kind].shift();
        t += 0.1; if (j.loop) { Q.promise.push(j); guard += 1; }
        snap(kind, j.n + " runs", j.n);
        if (guard >= 6) { starved = true; snap("promise", "the promise queue never empties, so the loop never moves on", null); }
      }
    }
    function run(phase, j) {
      t += j.cost || 0.1;
      if (j.health) health = t - j.at;
      if (j.io && s.nested) { reg("timer", name("timer")); reg("immediate", name("immediate")); }
      if (j.after) j.after();
      snap(phase, j.n + " runs", j.n); micro();
    }
    snap("main", "script starts", null);
    s.prog.forEach(function (op) { var nm = name(op); t += 0.2; if (op === "sync") snap("main", "script prints " + nm, nm); else { reg(op, nm); snap("main", "script queues " + nm, null); } });
    pending.push({ n: "login", at: 5, cost: s.worker ? 0.1 : s.block, after: function () { if (s.worker) pending.push({ n: "hash done", at: t + s.block }); if (s.faults.spin) Q.promise.push({ n: "again", loop: true }); } });
    pending.push({ n: "/healthz", at: 6, health: true });
    micro();
    function timers() { arrive(); Q.timer.filter(function (j) { return j.at <= t + 1e-9; }).forEach(function (j) { if (starved) return; Q.timer.splice(Q.timer.indexOf(j), 1); run("timer", j); }); }
    timers();
    var laps = 0;
    while (!starved && laps++ < 60 && (Q.timer.length || Q.poll.length || Q.immediate.length || pending.length)) {
      arrive();
      if (!Q.poll.length && !Q.immediate.length) { var nx = Math.min.apply(null, pending.concat(Q.timer).map(function (j) { return j.at; })); if (nx > t) t = nx; arrive(); }
      Q.poll.splice(0).forEach(function (j, i, all) { if (starved) return; Q.poll = all.slice(i + 1); run("poll", j); });
      if (!starved) Q.immediate.splice(0).forEach(function (j) { if (!starved) run("immediate", j); });
      if (!starved) timers();
    }
    return { tr: tr, health: health, starved: starved, order: tr.filter(function (x) { return x.out; }).map(function (x) { return x.out; }) };
  }
  S.event_loop = {
    slug: "event_loop", mode: "lab", badge: "Node 20+",
    title: "Node.js Event Loop Stepper",
    subtitle: "Build a script from the buttons, step through the queues, then see what a CPU-heavy login does to the /healthz request behind it.",
    controls: [
      { id: "step", kind: "button", label: "Step" }, { id: "end", kind: "button", label: "Run to end" }, { id: "back", kind: "button", label: "Back to start" }, { id: "clear", kind: "button", label: "Clear script" },
      { id: "block", kind: "slider", label: "CPU time of the login handler", min: 1, max: 500, step: 1, unit: " ms" },
      { id: "worker", kind: "toggle", label: "Hash passwords on a worker thread" },
      { id: "nested", kind: "toggle", label: "readFile callback queues a timeout and an immediate" }
    ],
    faults: [{ id: "spin", label: "Login handler re-queues a promise forever" }],
    initialState: { prog: ["sync", "timer", "immediate", "promise", "tick", "io"], pos: 0, block: 250, worker: false, nested: false },
    onAction: function (s, id, arg) {
      if (id === "step") s.pos += 1; else if (id === "end") s.pos = 999; else if (id === "back") s.pos = 0;
      else if (id === "clear") { s.prog = []; s.pos = 0; }
      else if (id === "add" && s.prog.length < 7) { s.prog.push(arg); s.pos = 0; }
      else if (id === "del") { s.prog.splice(Number(arg), 1); s.pos = 0; }
    },
    view: function (s, k) {
      var r = nodeRun(s), pos = Math.min(s.pos, r.tr.length - 1), now = r.tr[pos], out = "", printed = r.tr.slice(0, pos + 1).filter(function (x) { return x.out; });
      s.pos = pos;
      out += head(k, 20, 22, "YOUR SCRIPT (click a line to remove)");
      s.prog.forEach(function (op, i) {
        var cur = now.phase === "main" && pos === i + 1;
        out += k.act("del:" + i, "Remove line " + (i + 1), k.rect(20, 32 + i * 27, 250, 23, { fill: cur ? "#1c3350" : k.pal.card, stroke: cur ? k.pal.sig : k.pal.border }) + k.txt(28, 48 + i * 27, (i + 1) + "  " + OPS[op] + (op === "sync" ? "()" : "(callback)"), { size: 12, mono: true }));
      });
      if (!s.prog.length) out += k.txt(28, 52, "Empty. Add lines below.", { size: 12, fill: k.pal.muted });
      out += head(k, 300, 22, "QUEUES") + k.txt(700, 22, "clock " + now.t.toFixed(1) + " ms", { size: 12, anchor: "end", mono: true, fill: k.pal.sig });
      [["tick", "nextTick"], ["promise", "promises"], ["timer", "timers"], ["poll", "poll (I/O)"], ["immediate", "check"]].forEach(function (q, i) {
        var y = 32 + i * 38, on = now.phase === q[0];
        out += k.rect(300, y, 400, 32, { fill: on ? "#1c3350" : k.pal.scopeBg, stroke: on ? k.pal.sig : k.pal.border }) + k.txt(310, y + 21, q[1], { size: 12, weight: "600", fill: i < 2 ? k.pal.logic : k.pal.text });
        now.q[q[0]].slice(0, 3).forEach(function (j, n) { out += block(k, 400 + n * 88, y + 5, 84, 22, k.pal.warn, j.n, 0.25); });
        if (now.q[q[0]].length > 3) out += k.txt(668, y + 21, "+" + (now.q[q[0]].length - 3), { size: 12 });
      });
      out += k.txt(20, 246, "Now: " + now.note, { weight: "600", fill: now.phase === "main" ? k.pal.text : k.pal.sig });
      out += head(k, 20, 270, "OUTPUT ORDER");
      printed.slice(-16).forEach(function (p, i) { out += block(k, 20 + (i % 8) * 85, 278 + Math.floor(i / 8) * 27, 82, 23, p.out === "/healthz" ? k.pal.ok : p.out === "login" ? k.pal.err : k.pal.sig, p.out, 0.22); });
      Object.keys(OPS).forEach(function (op, i) { out += k.btn("add:" + op, 20 + i * 114, 342, 108, "+ " + ["log", "nextTick", "promise", "timeout", "immediate", "readFile"][i]); });
      return {
        svg: k.svg(382, "Script lines on the left, event loop queues on the right, output order below", out), r: r, atEnd: pos === r.tr.length - 1,
        summary: r.order.join(" "),
        meters: [
          { k: "/healthz waited", v: r.health === null ? "never answered" : r.health.toFixed(1) + " ms", tone: r.health === null || r.health > 50 ? "err" : "ok" },
          { k: "Max logins per second", v: s.worker ? "limited by workers" : int(1000 / s.block), tone: s.worker ? "ok" : 1000 / s.block < 20 ? "err" : "sig" },
          { k: "Step", v: pos + " of " + (r.tr.length - 1) },
          { k: "Loop", v: r.starved ? "starved" : "alive", tone: r.starved ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "Write a four-line script with a log, a nextTick, a promise and a timeout that prints in exactly the reverse of the order you wrote it, and run it to the end.", check: function (s, o) {
        var first = o.r.order.slice(0, 4).join(", ");
        if (s.prog.length !== 4 || s.prog.slice().sort().join() !== "promise,sync,tick,timer") return { passed: false, hint: "The script has " + s.prog.length + " lines. Use exactly one log, one nextTick, one promise and one timeout." };
        if (s.prog.join() !== "timer,promise,tick,sync") return { passed: false, hint: "It prints " + first + ". Put the last thing to print on the first line." };
        return { passed: o.atEnd, hint: o.atEnd ? "It printed " + first + "." : "Order is right. Run it to the end." };
      } },
      { label: "Keep at least 200 ms of CPU work per login, but answer /healthz in under 50 ms.", check: function (s, o) {
        if (s.block < 200) return { passed: false, hint: "Login CPU time is " + s.block + " ms. Set it back to 200 or more." };
        return { passed: o.r.health !== null && o.r.health < 50, hint: "/healthz " + (o.r.health === null ? "is never answered: microtasks starve the loop." : "waited " + o.r.health.toFixed(0) + " ms. " + (o.r.health < 50 ? "The main thread stays free." : "It cannot run while the main thread hashes.")) };
      } }
    ],
    solutions: [{ prog: ["timer", "promise", "tick", "sync"], pos: 999 }, { worker: true }]
  };
  /* ---------------- Chapter 24: pagination ---------------- */
  /* Rows are ids, newest first. Three rows share each created_at second, as in a batch insert. */
  function ts(id) { return Math.ceil(id / 3); }
  function nextPage(s) {
    var last = s.last;
    if (s.mode === "offset") return s.rows.slice(s.seen.length, s.seen.length + s.size);
    return s.rows.filter(function (id) { return !last || (s.mode === "tuple" ? id < last : ts(id) < ts(last)); }).slice(0, s.size);
  }
  function feed(s) {
    var times = {}, dup = 0, skip = 0;
    s.seen.forEach(function (id) { times[id] = (times[id] || 0) + 1; if (times[id] > 1) dup += 1; });
    s.rows.forEach(function (id) { if (s.last && id >= s.last && id <= s.first && !times[id]) skip += 1; });
    var levels = Math.max(1, Math.ceil(Math.log(s.depth + s.rows.length) / Math.log(285)));
    return { times: times, dup: dup, skip: skip, next: nextPage(s), read: s.mode === "offset" ? s.depth + s.seen.length + s.size : levels + s.size };
  }
  S.pagination = {
    slug: "pagination", mode: "lab", badge: "Feed",
    title: "Live Feed Pagination",
    subtitle: "Fetch pages while the feed changes under you: insert posts, click a row to delete it, and count what the reader sees twice or never.",
    controls: [
      { id: "mode", kind: "select", label: "Query", options: [{ value: "offset", label: "OFFSET / LIMIT" }, { value: "ts", label: "Cursor on created_at only" }, { value: "tuple", label: "Cursor on (created_at, id)" }] },
      { id: "fetch", kind: "button", label: "Fetch next page" }, { id: "insert", kind: "button", label: "New post arrives" }, { id: "restart", kind: "button", label: "Restart reading" },
      { id: "size", kind: "slider", label: "Page size", min: 3, max: 8, step: 1 },
      { id: "depth", kind: "slider", label: "Rows already scrolled past", min: 0, max: 5000000, step: 100000, format: big }
    ],
    initialState: { mode: "offset", size: 5, depth: 1000000, rows: [130, 129, 128, 127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101], top: 130, seen: [], last: 0, first: 0, pages: 0, ins: 0, del: 0 },
    onAction: function (s, id, arg) {
      if (id === "fetch") {
        var p = nextPage(s);
        if (!p.length) return;
        if (!s.first) s.first = p[0];
        s.seen = s.seen.concat(p); s.last = p[p.length - 1]; s.pages += 1;
      } else if (id === "insert" && s.rows.length < 45) { s.top += 1; s.rows.unshift(s.top); if (s.pages) s.ins += 1; }
      else if (id === "del" && s.rows.length > 1) { s.rows = s.rows.filter(function (r) { return r !== Number(arg); }); if (s.pages) s.del += 1; }
      else if (id === "restart") { s.seen = []; s.last = s.first = s.pages = s.ins = s.del = 0; }
    },
    view: function (s, k) {
      var r = feed(s), out = head(k, 20, 22, "TABLE posts, NEWEST FIRST (click a row to delete it)");
      s.rows.forEach(function (id, i) {
        var x = 20 + (i % 15) * 45.4, y = 32 + Math.floor(i / 15) * 56, n = r.times[id] || 0, miss = !n && s.last && id >= s.last && id <= s.first;
        var c = n > 1 ? k.pal.err : miss ? k.pal.warn : n ? k.pal.ok : k.pal.border;
        out += k.act("del:" + id, "Delete post " + id, k.rect(x, y, 42, 48, { fill: c, "fill-opacity": n || miss ? 0.25 : 0.4, stroke: r.next.indexOf(id) >= 0 ? k.pal.sig : c, "stroke-width": r.next.indexOf(id) >= 0 ? 2.5 : 1 }) +
          k.txt(x + 21, y + 19, id, { size: 13, anchor: "middle", weight: "600" }) + k.txt(x + 21, y + 38, n > 1 ? "x" + n : miss ? "missed" : ":" + ts(id), { size: 12, anchor: "middle", fill: n > 1 ? k.pal.err : miss ? k.pal.warn : k.pal.muted }));
      });
      var lx = 20;
      [["read once", k.pal.ok], ["read twice", k.pal.err], ["skipped forever", k.pal.warn], ["next page would return", k.pal.sig], ["3 rows share :44", k.pal.muted]].forEach(function (l) { out += k.rect(lx, 208, 10, 10, { fill: "none", stroke: l[1], "stroke-width": 2, rx: 1 }) + k.txt(lx + 15, 218, l[0], { size: 12 }); lx += l[0].length * 6.7 + 32; });
      var q = s.mode === "offset" ? "ORDER BY created_at DESC, id DESC OFFSET " + int(s.depth + s.seen.length) + " LIMIT " + s.size
        : !s.last ? "ORDER BY created_at DESC, id DESC LIMIT " + s.size
        : s.mode === "ts" ? "WHERE created_at < :" + ts(s.last) + " ORDER BY created_at DESC, id DESC LIMIT " + s.size
        : "WHERE (created_at, id) < (:" + ts(s.last) + ", " + s.last + ") ORDER BY ... DESC LIMIT " + s.size;
      out += k.rect(20, 234, 680, 30, { fill: k.pal.scopeBg }) + k.txt(30, 254, q, { size: 13, mono: true });
      out += k.txt(20, 292, "Rows Postgres touches for the next page: " + int(r.read), { weight: "600", fill: r.read > 1e4 ? k.pal.err : k.pal.ok }) + k.txt(20, 314, s.mode === "offset" ? "Every skipped row is read, sorted past and thrown away." : "One index descent, then " + s.size + " neighbouring entries.", { size: 12, fill: k.pal.muted });
      return {
        svg: k.svg(330, "Feed rows coloured by how often the reader has seen them", out), r: r,
        summary: s.mode + " pages=" + s.pages + " dup=" + r.dup + " skip=" + r.skip,
        meters: [
          { k: "Pages read", v: String(s.pages) }, { k: "Seen twice", v: String(r.dup), tone: r.dup ? "err" : "ok" },
          { k: "Skipped forever", v: String(r.skip), tone: r.skip ? "err" : "ok" }, { k: "Rows touched next", v: big(r.read), tone: r.read > 1e4 ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "Break OFFSET twice in one read: make the reader see at least two posts twice and miss at least one.", check: function (s, o) {
        if (s.mode !== "offset") return { passed: false, hint: "Switch the query to OFFSET / LIMIT." };
        return { passed: o.r.dup >= 2 && o.r.skip >= 1, hint: o.r.dup + " seen twice, " + o.r.skip + " skipped. Inserts push rows down into the next page; deleting rows already read pulls rows up past it." };
      } },
      { label: "Read four pages with at least two inserts and two deletes on the way, no repeats, no gaps, and under 20 rows touched per page.", check: function (s, o) {
        if (s.pages < 4 || s.ins < 2 || s.del < 2) return { passed: false, hint: s.pages + " pages, " + s.ins + " inserts, " + s.del + " deletes since page 1. Restart reading and do both between pages." };
        return { passed: !o.r.dup && !o.r.skip && o.r.read < 20, hint: o.r.dup + " repeats, " + o.r.skip + " skipped, " + int(o.r.read) + " rows touched. Rows sharing a created_at need a tie-breaker." };
      } }
    ]
  };
  S.pagination.solutions = [
    played(S.pagination, {}, ["fetch", "insert", "insert", "fetch", "del:130", "del:129", "del:128", "del:127", "fetch"]),
    played(S.pagination, { mode: "tuple" }, ["fetch", "insert", "insert", "fetch", "del:130", "fetch", "del:129", "fetch"])
  ];

  /* ---------------- Chapter 25: B-tree ---------------- */
  /* 8 KB pages, 24 B header, 16 B B-tree special area, 20 B per bigint entry (8 key + 8 header + 4 line pointer),
     90% full leaves and 70% full branches: matches a real PostgreSQL bigint index (367 and 285 entries per page). */
  function btree(s) {
    var N = Math.pow(10, s.rows), m = Math.max(1, Math.round(N * Math.pow(10, s.sel))), leaf = Math.floor(8152 * 0.9 / (s.key + 12)), branch = Math.floor(8152 * 0.7 / (s.key + 12));
    var heap = Math.ceil(N / 65), lv = [Math.ceil(N / leaf)];
    while (lv[0] > 1) lv.unshift(Math.ceil(lv[0] / branch));
    var leaves = Math.min(lv[lv.length - 1], Math.ceil(m / leaf)), idx = lv.length - 1 + leaves;
    var fetch = s.covering ? 0 : Math.min(heap, Math.ceil(heap * (1 - Math.pow(1 - 1 / heap, m))));
    // Planner defaults: seq_page 1, random_page 4, cpu_tuple 0.01, cpu_index_tuple 0.005, cpu_operator 0.0025.
    var seqCost = heap + N * 0.0125, idxCost = 4 * (lv.length - 1) + 4 + (leaves - 1) + fetch * 4 + m * 0.015;
    var use = idxCost < seqCost;
    return { N: N, m: m, leaf: leaf, branch: branch, heap: heap, lv: lv, leaves: leaves, idx: idx, fetch: fetch, use: use, pages: use ? idx + fetch : heap, seqCost: seqCost, idxCost: idxCost, write: 2 + s.extra };
  }
  S.b_tree_index = {
    slug: "b_tree_index", mode: "lab", badge: "8 KB pages",
    title: "B-Tree Page Explorer",
    subtitle: "Drag the lookup key and follow the path from root to leaf, then change table size and how many rows match to see when the index stops paying.",
    controls: [
      { id: "rows", kind: "slider", label: "Rows in the table", min: 3, max: 9, step: 0.5, format: function (v) { return big(Math.pow(10, v)); } },
      { id: "sel", kind: "slider", label: "Share of rows that match", min: -9, max: 0, step: 0.5, format: function (v) { return Number((Math.pow(10, v) * 100).toPrecision(2)) + "%"; } },
      { id: "key", kind: "slider", label: "Key size", min: 8, max: 128, step: 8, unit: " bytes" },
      { id: "covering", kind: "toggle", label: "Covering index (all needed columns inside)" },
      { id: "extra", kind: "slider", label: "Other indexes on this table", min: 0, max: 10, step: 1 }
    ],
    initialState: { rows: 7, sel: -0.5, key: 8, covering: false, extra: 8, at: 0.4 },
    onDrag: function (s, id, x) { s.at = Math.round(clamp((x - 130) / 400, 0, 1) * 1000) / 1000; },
    view: function (s, k) {
      var r = btree(s), out = head(k, 20, 20, "INDEX LEVELS"), n = r.lv.length, H = 34, sx = 130 + 400 * s.at;
      out += k.handle("key", sx, 38, "Lookup key", k.pal.sig, 7) + k.txt(sx > 380 ? sx - 14 : sx + 14, 42, "key " + int(1 + s.at * (r.N - 1)), { size: 12, anchor: sx > 380 ? "end" : "start", mono: true });
      var px = sx, py = 46;
      r.lv.forEach(function (p, i) {
        var y = 58 + i * H, isLeaf = i === n - 1, pg = Math.min(p - 1, Math.floor(s.at * p)), w = 400 / p, reads = isLeaf ? Math.min(r.leaves, p) : 1;
        pg = Math.min(pg, p - reads);
        out += k.txt(20, y + 15, isLeaf ? (n === 1 ? "Root = leaf" : "Leaf") : i ? "Branch" : "Root", { size: 12, weight: "600" }) + k.rect(130, y, 400, 22, { fill: k.pal.scopeBg, rx: 2 });
        if (p <= 100) for (var j = 1; j < p; j++) out += k.line(130 + j * w, y, 130 + j * w, y + 22, k.pal.border, 1);
        var hx = 130 + pg * w, hw = Math.max(3, w * reads);
        hx = Math.min(hx, 530 - hw);
        out += k.line(px, py, hx + Math.min(hw, 6) / 2, y, k.pal.sig, 1.5) + k.rect(hx, y, hw, 22, { fill: k.pal.sig, "fill-opacity": 0.7, stroke: "none", rx: 1 });
        out += k.txt(540, y + 15, "read " + big(reads) + " of " + big(p) + (p > 1 ? " pages" : " page"), { size: 12, mono: true });
        px = hx + Math.min(hw, 6) / 2; py = y + 22;
      });
      var y2 = 66 + n * H, dots = "";
      out += k.txt(20, y2 + 17, "Table rows", { size: 12, weight: "600" }) + k.rect(130, y2, 400, 24, { fill: k.pal.scopeBg, rx: 2 });
      var frac = r.fetch / r.heap, marks = Math.min(100, Math.max(r.fetch ? 1 : 0, Math.round(frac * 100)));
      for (var q = 0; q < marks; q++) dots += k.rect(130 + 4 * ((q * 37 + Math.round(s.at * 100)) % 100), y2, 4, 24, { fill: k.pal.warn, "fill-opacity": 0.7, stroke: "none", rx: 0 });
      out += dots + k.txt(540, y2 + 16, s.covering ? "not read (vacuumed)" : "read " + big(r.fetch) + " of " + big(r.heap), { size: 12, mono: true });
      var y3 = 300, mx = Math.max(r.idx + r.fetch, r.heap), lg = function (v) { return 400 * Math.log(v + 1) / Math.log(mx + 1); };
      out += k.line(20, y3 - 18, 700, y3 - 18, k.pal.border, 1) + head(k, 20, y3, "PAGES READ (log scale)");
      [["Sequential scan", r.heap, !r.use], ["Index scan", r.idx + r.fetch, r.use]].forEach(function (b, i) {
        var y = y3 + 10 + i * 28;
        out += k.txt(20, y + 15, b[0], { size: 12, weight: b[2] ? "700" : "400", fill: b[2] ? k.pal.ok : k.pal.muted }) + block(k, 130, y, Math.max(3, lg(b[1])), 20, b[2] ? k.pal.ok : k.pal.muted, "", 0.45) + k.txt(540, y + 15, big(b[1]) + (b[2] ? "  planner's pick" : ""), { size: 12, mono: true });
      });
      return {
        svg: k.svg(372, "Index levels as strips of pages with the pages read highlighted", out), r: r,
        summary: "levels=" + n + " pages=" + r.pages + " " + (r.use ? "index" : "seq"),
        meters: [
          { k: "Planner uses", v: r.use ? (s.covering ? "Index Only Scan" : "Index Scan") : "Seq Scan", tone: r.use ? "ok" : "warn" },
          { k: "Pages read", v: big(r.pages), tone: r.pages > 1000 ? "err" : "ok" },
          { k: "Rows matched", v: big(r.m) },
          { k: "Pages changed per insert", v: String(r.write), tone: r.write > 4 ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "With 10 million rows or more, make the planner choose the index and read fewer than 30 pages.", check: function (s, o) {
        if (s.rows < 7) return { passed: false, hint: "The table has " + big(o.r.N) + " rows. Keep it at 10M or more." };
        return { passed: o.r.use && o.r.pages < 30, hint: "Reads " + big(o.r.pages) + " pages for " + big(o.r.m) + " matching rows. " + (o.r.pages < 30 ? o.r.lv.length + " levels is all it takes." : "An index helps when few rows match.") };
      } },
      { label: "A report needs 1% of 10 million rows: read under 1% of the table's pages, and keep inserts at 4 changed pages or fewer.", check: function (s, o) {
        if (s.rows < 7 || s.sel < -2) return { passed: false, hint: "Match at least 1% of at least 10M rows." };
        if (o.r.write > 4) return { passed: false, hint: "Each insert changes " + o.r.write + " pages. Drop indexes nobody uses." };
        return { passed: o.r.pages < o.r.heap / 100, hint: "Reads " + big(o.r.pages) + " of " + big(o.r.heap) + " table pages. " + (o.r.pages < o.r.heap / 100 ? "The leaves alone answer the query." : "Jumping to the table for every match is the expensive part.") };
      } }
    ],
    solutions: [{ sel: -6.5 }, { sel: -2, covering: true, extra: 2 }]
  };

  /* ---------------- Chapter 25: transactions ---------------- */
  var TX = {
    naive: ["SELECT balance", "app: balance >= amount?", "UPDATE SET balance = result", "COMMIT"],
    lock: ["SELECT ... FOR UPDATE", "app: balance >= amount?", "UPDATE SET balance = result", "COMMIT"],
    atomic: ["UPDATE balance - amount IF enough", "app: 1 row updated?", "COMMIT"],
    version: ["SELECT balance, version", "app: balance >= amount?", "UPDATE WHERE version = read", "COMMIT"]
  };
  function replay(s) {
    var db = { bal: 100, ver: 1 }, lock = null, log = [], amt = { A: s.a, B: s.b }, lost = false;
    var tx = {}; ["A", "B"].forEach(function (n) { tx[n] = { pc: 0, mark: [], paid: false, done: "", tries: 1 }; });
    s.order.split("").forEach(function (n) {
      var x = tx[n], o = tx[n === "A" ? "B" : "A"], op = TX[s.how][x.pc], other = n === "A" ? "B" : "A";
      if (x.done) return;
      function say(m, tone) { log.push({ n: n, m: m, tone: tone }); }
      function finish(d) { x.done = d; if (lock === n) lock = null; }
      var writes = op.indexOf("UPDATE") >= 0;
      if (writes && lock === other) { x.waiting = true; say("waits for " + other + "'s row lock", "warn"); return; }
      x.waiting = false;
      if (op.indexOf("SELECT") === 0) { x.read = db.bal; x.ver = db.ver; if (s.how === "lock") lock = n; say("reads " + db.bal + (s.how === "version" ? " at version " + db.ver : s.how === "lock" ? " and locks the row" : "")); }
      else if (op.indexOf("app: balance") === 0) { if (x.read < amt[n]) { say(x.read + " < " + amt[n] + ", rolls back", "ok"); finish("refused"); return; } say(x.read + " >= " + amt[n] + ", go on"); }
      else if (op.indexOf("app: 1") === 0) { if (!x.hit) { say("0 rows updated, rolls back", "ok"); finish("refused"); return; } say("1 row updated, go on"); }
      else if (s.how === "atomic" && writes) { x.hit = db.bal >= amt[n]; if (x.hit) { lock = n; x.next = db.bal - amt[n]; } say(x.hit ? "sets " + x.next + " (uncommitted)" : "finds " + db.bal + ", updates 0 rows"); }
      else if (writes) {
        if (s.how === "version" && x.ver !== db.ver) { say("version is " + db.ver + " now: 0 rows, retry", "warn"); x.pc = 0; x.tries += 1; return; }
        lock = n; x.next = x.read - amt[n]; x.stale = x.read !== db.bal; say("sets " + x.next + " (uncommitted)", x.stale ? "err" : undefined);
      } else { db.bal = x.next; db.ver += 1; x.paid = true; if (x.stale) lost = true; say("commits " + db.bal, x.stale ? "err" : "ok"); finish("paid"); return; }
      x.pc += 1;
    });
    var paid = (tx.A.paid ? s.a : 0) + (tx.B.paid ? s.b : 0), ia = s.order.indexOf("A"), ib = s.order.indexOf("B"), first = ia < ib ? "A" : "B";
    var firstEnd = s.order.split("").reduce(function (m, c, i) { return c === first && m.c < TX[s.how].length ? { c: m.c + 1, i: i } : m; }, { c: 0, i: 0 }).i;
    return { db: db, lock: lock, log: log, tx: tx, paid: paid, gap: paid - (100 - db.bal), both: Boolean(tx.A.done && tx.B.done), overlap: ia >= 0 && ib >= 0 && Math.max(ia, ib) < firstEnd, lost: lost };
  }
  S.acid_transaction = {
    slug: "acid_transaction", mode: "lab", badge: "2 sessions",
    title: "Double-Tap Withdrawal",
    subtitle: "You are the scheduler. Click Run next in either session to interleave two withdrawals from a wallet holding 100.",
    controls: [
      { id: "how", kind: "select", label: "How the app debits", options: [{ value: "naive", label: "Read, check, write back" }, { value: "lock", label: "SELECT ... FOR UPDATE" }, { value: "atomic", label: "One conditional UPDATE" }, { value: "version", label: "Optimistic version check" }] },
      { id: "a", kind: "slider", label: "Withdrawal A", min: 10, max: 100, step: 10 },
      { id: "b", kind: "slider", label: "Withdrawal B", min: 10, max: 100, step: 10 },
      { id: "restart", kind: "button", label: "Restart both sessions" }
    ],
    initialState: { how: "naive", a: 80, b: 80, order: "" },
    onAction: function (s, id, arg) { if (id === "restart") s.order = ""; else if (id === "run" && s.order.length < 40) s.order += arg; },
    view: function (s, k) {
      var r = replay(s), out = "";
      ["A", "B"].forEach(function (n, c) {
        var x0 = c ? 470 : 20, x = r.tx[n], col = c ? k.pal.logic : k.pal.sig;
        out += k.txt(x0, 24, "Session " + n + ": withdraw " + (c ? s.b : s.a), { weight: "700", fill: col });
        TX[s.how].forEach(function (op, i) {
          var cur = !x.done && x.pc === i, past = x.done === "paid" || i < x.pc;
          out += k.rect(x0, 34 + i * 32, 230, 27, { fill: cur ? "#1c3350" : k.pal.card, stroke: cur ? (x.waiting ? k.pal.warn : col) : k.pal.border }) + k.txt(x0 + 9, 52 + i * 32, op, { size: 12, mono: false, fill: cur || past ? k.pal.text : k.pal.muted });
          if (past) out += k.txt(x0 + 222, 52 + i * 32, "done", { size: 12, anchor: "end", fill: k.pal.ok });
        });
        out += x.done ? k.txt(x0, 184, x.done === "paid" ? "Paid out " + (c ? s.b : s.a) : "Refused, nothing paid", { weight: "600", fill: x.done === "paid" ? k.pal.warn : k.pal.ok }) : k.btn("run:" + n, x0, 166, 230, x.waiting ? "Blocked, try again" : "Run next in " + n);
      });
      out += k.rect(270, 34, 180, 122, { fill: k.pal.scopeBg, stroke: r.lock ? k.pal.warn : k.pal.borderStrong, "stroke-width": r.lock ? 2.5 : 1 }) + k.txt(360, 56, "wallets, committed row", { size: 12, anchor: "middle", fill: k.pal.muted });
      out += k.txt(360, 94, r.db.bal, { size: 30, anchor: "middle", weight: "700", fill: r.gap ? k.pal.err : k.pal.text }) + k.txt(360, 120, "version " + r.db.ver, { size: 12, anchor: "middle", mono: true });
      out += k.txt(360, 142, r.lock ? "row locked by " + r.lock : "row unlocked", { size: 12, anchor: "middle", fill: r.lock ? k.pal.warn : k.pal.muted });
      out += head(k, 20, 222, "WHAT HAPPENED, IN ORDER");
      r.log.slice(-10).forEach(function (l, i) {
        var x = 20 + Math.floor(i / 5) * 345, y = 244 + (i % 5) * 21, no = Math.max(0, r.log.length - 10) + i + 1;
        out += k.txt(x, y, no + ".", { size: 12, fill: k.pal.muted }) + k.txt(x + 24, y, l.n, { size: 12, weight: "700", fill: l.n === "A" ? k.pal.sig : k.pal.logic }) + k.txt(x + 40, y, l.m, { size: 12, fill: l.tone ? k.pal[l.tone] : k.pal.text });
      });
      if (!r.log.length) out += k.txt(20, 246, "Nothing yet. Run a statement in one session, then in the other.", { size: 12, fill: k.pal.muted });
      return {
        svg: k.svg(346, "Two database sessions side by side with the wallet row between them", out), r: r,
        summary: s.how + " order=" + s.order + " balance=" + r.db.bal + " paid=" + r.paid,
        meters: [
          { k: "Balance in the database", v: String(r.db.bal) }, { k: "Cash paid out", v: String(r.paid), tone: r.paid > 100 ? "err" : "sig" },
          { k: "Money unaccounted for", v: String(r.gap), tone: r.gap ? "err" : "ok" }, { k: "Retries", v: String(r.tx.A.tries + r.tx.B.tries - 2), tone: r.tx.A.tries + r.tx.B.tries > 2 ? "warn" : "ok" }
        ]
      };
    },
    missions: [
      { label: "Be the bug: interleave the two sessions so more than 100 is paid out of a wallet holding 100.", check: function (s, o) {
        return { passed: o.r.both && o.r.paid > 100, hint: "Paid out " + o.r.paid + ", balance " + o.r.db.bal + ". " + (o.r.paid > 100 ? "The second write erased the first." : "Let both sessions read before either one writes, and finish both.") };
      } },
      { label: "Same overlap, but refuse the second withdrawal: finish both sessions with paid cash and balance adding up to 100.", check: function (s, o) {
        if (s.a + s.b <= 100) return { passed: false, hint: "The two withdrawals total " + (s.a + s.b) + ". Make them exceed 100." };
        if (!o.r.both || !o.r.overlap) return { passed: false, hint: o.r.both ? "The sessions ran one after the other. Start the second before the first finishes." : "Finish both sessions; paid so far is " + o.r.paid + "." };
        return { passed: !o.r.gap && o.r.paid <= 100 && o.r.paid > 0, hint: "Paid " + o.r.paid + ", balance " + o.r.db.bal + ", unaccounted " + o.r.gap + ". " + (o.r.gap ? "Make the check and the write one protected step." : "Books balance.") };
      } }
    ],
    solutions: [{ order: "ABABABABB" }, { how: "lock", order: "ABAAABB" }]
  };
  /* ---------------- Chapter 25: cache stampede ---------------- */
  function stampede(s, k) {
    var DT = 0.02, W = s.rebuild / 1000, rnd = k.rand(11), keys = [], t = 0, V = 0, q = [], total = 0, peak = 0, pts = [[0, 0]], worst = 0, stale = 0, waited = 0, per = s.rps / s.keys;
    for (var i = 0; i < s.keys; i++) keys.push({ exp: s.jitter * (s.keys > 1 ? rnd() : 0), n: 0, pods: {}, started: false, full: false });
    var last = Math.max.apply(null, keys.map(function (x) { return x.exp; })), openKeys = keys.length;
    while (t < 60 && (openKeys || q.length || t < last)) {
      keys.forEach(function (key) {
        if (key.full || t < key.exp) return;
        var due = Math.floor((t - key.exp) * per + 1e-9) + 1;
        while (key.n < due) {
          var pod = key.n % s.pods, go = s.guard === "none" || (s.guard === "pod" ? !key.pods[pod] : !key.started);
          key.n += 1; key.pods[pod] = key.started = true;
          if (go) { q.push({ v: V + W, key: key }); total += 1; }
          if (s.guard === "swr") stale += 1; else waited += 1;
        }
      });
      peak = Math.max(peak, q.length);
      V += DT * Math.min(1, s.cap / Math.max(1, q.length)); t += DT;
      while (q.length && q[0].v <= V + 1e-9) {
        var key = q.shift().key;
        if (!key.full) { key.full = true; openKeys -= 1; if (s.guard !== "swr") worst = Math.max(worst, t - key.exp); }
      }
      pts.push([t, q.length]);
    }
    return { total: total, peak: peak, pts: pts, end: t, worst: worst, stale: stale, waited: waited };
  }
  S.cache_stampede = {
    slug: "cache_stampede", mode: "lab", badge: "Cache",
    title: "Cache Expiry Stampede",
    subtitle: "A hot Redis key just expired. Choose who is allowed to rebuild it, and drag the line to set how many queries the database can really run at once.",
    controls: [
      { id: "guard", kind: "select", label: "On a cache miss", options: [{ value: "none", label: "Every request queries the DB" }, { value: "pod", label: "Single-flight inside each pod" }, { value: "lock", label: "Single-flight plus Redis lock" }, { value: "swr", label: "Serve stale, refresh in background" }] },
      { id: "rps", kind: "slider", label: "Requests per second", min: 50, max: 1000, step: 50 },
      { id: "rebuild", kind: "slider", label: "Rebuild query time", min: 100, max: 2000, step: 100, unit: " ms" },
      { id: "pods", kind: "slider", label: "App pods", min: 1, max: 20, step: 1 },
      { id: "keys", kind: "slider", label: "Keys warmed at the same moment", min: 1, max: 100, step: 1 },
      { id: "jitter", kind: "slider", label: "Random TTL jitter", min: 0, max: 45, step: 1, unit: " s" }
    ],
    initialState: { guard: "none", rps: 400, rebuild: 500, pods: 8, keys: 1, jitter: 0, cap: 200 },
    onDrag: function (s, id, x, y) { s.cap = Math.round(clamp((224 - y) / 176 * s.top, 5, 400)); },
    view: function (s, k) {
      var r = stampede(s, k), top = s.top = Math.max(10, Math.ceil(Math.max(r.peak, s.cap) * 1.15)), n = Math.max(1, Math.ceil(r.pts.length / 600));
      var pts = [];
      for (var i = 0; i < r.pts.length; i += n) { var c = r.pts.slice(i, i + n); pts.push([c[0][0], Math.max.apply(null, c.map(function (p) { return p[1]; }))]); }
      var ch = k.chart({ x: 20, y: 26, w: 670, h: 232, xmin: 0, xmax: r.end, ymin: 0, ymax: top, title: "Rebuild queries running in the database", xlabel: "seconds after expiry", series: [{ pts: pts, color: r.peak > s.cap ? k.pal.err : k.pal.ok }] });
      var out = ch.svg, y = ch.py(s.cap);
      out += k.line(64, y, 678, y, k.pal.warn, 1.5, "5 4") + k.txt(70, y - 5, "database can run " + s.cap, { size: 12, fill: k.pal.warn }) + k.handle("cap", 690, y, "Database concurrency limit", k.pal.warn, 8);
      out += k.txt(20, 284, "During the rebuild: " + int(r.waited) + " requests waited, " + int(r.stale) + " got the stale copy instantly, " + int(r.total) + " hit the database.", { size: 13 });
      out += k.txt(20, 306, r.peak > s.cap ? "Over the limit: every query slows down, so misses pile up for longer." : "Within the limit: each rebuild runs at full speed.", { size: 12, fill: r.peak > s.cap ? k.pal.err : k.pal.ok });
      return {
        svg: k.svg(322, "Database queries running over time after a cache key expires", out), r: r,
        summary: s.guard + " queries=" + r.total + " peak=" + r.peak,
        meters: [
          { k: "Rebuild queries", v: int(r.total), tone: r.total > s.keys ? "err" : "ok" }, { k: "Peak at once", v: String(r.peak), tone: r.peak > s.cap ? "err" : "ok" },
          { k: "Slowest request", v: r.worst >= 1 ? r.worst.toFixed(1) + " s" : Math.round(r.worst * 1000) + " ms", tone: r.worst > 2 * s.rebuild / 1000 ? "err" : "sig" }, { k: "Stale answers", v: int(r.stale), tone: r.stale ? "warn" : "ok" }
        ]
      };
    },
    missions: [
      { label: "One hot key at 400 or more requests per second on 8 or more pods: let only a single query reach the database.", check: function (s, o) {
        if (s.keys > 1 || s.rps < 400 || s.pods < 8 || s.rebuild < 500) return { passed: false, hint: "Keep 1 key, 400+ req/s, 8+ pods and a 500+ ms rebuild." };
        return { passed: o.r.total === 1, hint: int(o.r.total) + " queries. " + (o.r.total === 1 ? "One rebuild for everyone." : s.guard === "pod" ? "Each pod still sends its own." : "Jitter cannot help a single key; coalesce the misses.") };
      } },
      { label: "Now 50 or more keys were warmed by the same nightly job: keep the peak at 10 queries or fewer.", check: function (s, o) {
        if (s.keys < 50 || s.rebuild < 500 || s.rps < 400) return { passed: false, hint: "Set 50 or more keys, 400+ req/s and a 500+ ms rebuild." };
        return { passed: o.r.peak <= 10, hint: "Peak is " + o.r.peak + " queries for " + s.keys + " keys. " + (o.r.peak <= 10 ? "Coalescing handles each key, jitter spreads the keys." : "Coalescing works per key. Something else must spread the keys apart.") };
      } }
    ],
    solutions: [{ guard: "lock" }, { guard: "lock", keys: 50, jitter: 30 }]
  };

  /* ---------------- Chapter 26: frame budget ---------------- */
  var TREE = [["app", "App", 400], ["screen", "Camera screen", 220], ["list", "Results list", 80], ["card", "Result card", 12], ["like", "Like button", 2]];
  function frames(s) {
    var hz = Number(s.hz), B = 1000 / hz, w = TREE.filter(function (t) { return t[0] === s.scope; })[0][2];
    var build = w * s.cost / 1000, leak = s.leaks * 1.5, v = 0, bars = [], drop = 0, worst = 0, shots = [0.15, 0.6];
    while (v < hz) {
      var photo = 0;
      if (shots.length && v / hz >= shots[0]) { shots.shift(); photo = s.isolate ? 0.5 : s.photo; }
      var ms = 3 + build + leak + photo, n = Math.max(1, Math.ceil(ms / B - 1e-9));
      bars.push({ v: v, n: n, ms: ms, photo: photo });
      drop += Math.min(n, hz - v) - 1; worst = Math.max(worst, ms); v += n;
    }
    return { B: B, hz: hz, w: w, build: build, leak: leak, bars: bars, drop: drop, worst: worst, fps: hz - drop };
  }
  S.frame_budget = {
    slug: "frame_budget", mode: "lab", badge: "Flutter",
    title: "Flutter Frame Budget",
    subtitle: "Click a widget to choose how much of the tree rebuilds on every state change, then keep one second of frames under the budget line.",
    controls: [
      { id: "hz", kind: "select", label: "Display", options: [{ value: "60", label: "60 Hz (16.7 ms)" }, { value: "120", label: "120 Hz (8.3 ms)" }] },
      { id: "cost", kind: "slider", label: "Build cost per widget", min: 10, max: 100, step: 5, unit: " µs" },
      { id: "photo", kind: "slider", label: "Photo compression time", min: 20, max: 400, step: 20, unit: " ms" },
      { id: "isolate", kind: "toggle", label: "Compress in a background isolate" },
      { id: "dispose", kind: "toggle", label: "Cancel stream in dispose()" },
      { id: "open", kind: "button", label: "Open and close camera" }, { id: "restart", kind: "button", label: "Restart app" }
    ],
    initialState: { hz: "60", scope: "app", cost: 50, photo: 200, isolate: false, dispose: false, opens: 2, leaks: 2 },
    onAction: function (s, id, arg) {
      if (id === "scope") s.scope = arg;
      else if (id === "open" && s.opens < 30) { s.opens += 1; if (!s.dispose) s.leaks += 1; }
      else if (id === "restart") { s.opens = 0; s.leaks = 0; }
    },
    view: function (s, k) {
      var r = frames(s), out = head(k, 20, 22, "REBUILD FROM HERE (click)"), inside = false;
      TREE.forEach(function (t, i) {
        var y = 32 + i * 42, x = 20 + i * 14, sel = s.scope === t[0]; inside = inside || sel;
        if (i) out += k.path("M" + (x - 7) + " " + (y - 12) + " V" + (y + 15) + " H" + x, { stroke: k.pal.borderStrong });
        out += k.act("scope:" + t[0], "Rebuild from " + t[1], k.rect(x, y, 214 - i * 14, 30, { fill: inside ? k.pal.warn : k.pal.card, "fill-opacity": inside ? 0.22 : 1, stroke: sel ? k.pal.warn : k.pal.border, "stroke-width": sel ? 2.5 : 1 }) + k.txt(x + 9, y + 20, t[1], { size: 12, weight: sel ? "700" : "400" }) + k.txt(226, y + 20, t[2], { size: 12, anchor: "end", mono: true }));
      });
      out += k.txt(20, 262, "Every frame spends:", { size: 12, weight: "600" });
      [["Build " + r.w + " widgets", r.build, k.pal.sig], ["Layout and paint", 3, k.pal.muted], [s.leaks + " leaked listeners", r.leak, k.pal.err]].forEach(function (p, i) {
        out += k.rect(20, 272 + i * 20, 10, 10, { fill: p[2], stroke: "none", rx: 1 }) + k.txt(36, 282 + i * 20, p[0], { size: 12 }) + k.txt(234, 282 + i * 20, p[1].toFixed(1) + " ms", { size: 12, anchor: "end", mono: true });
      });
      var X = 268, W = 432, sc = 200 / (r.B * 3), w = W / r.hz, Y = 268;
      out += head(k, X, 22, "ONE SECOND OF FRAMES") + k.rect(X, 36, W, Y - 36, { fill: k.pal.scopeBg, rx: 2 });
      r.bars.forEach(function (b) {
        var x = X + b.v * w, y = Y, bw = Math.max(1, Math.min(b.n, r.hz - b.v) * w - 0.8);
        [[3, k.pal.muted], [r.build, k.pal.sig], [r.leak, k.pal.err], [b.photo, k.pal.warn]].forEach(function (p) { var h = Math.min(p[0] * sc, y - 48); if (h > 0) { y -= h; out += k.rect(x, y, bw, h, { fill: p[1], "fill-opacity": 0.8, stroke: "none", rx: 0 }); } });
        if (b.photo > 20) out += k.txt(x + 2, 46, "photo " + Math.round(b.ms) + " ms", { size: 12, fill: k.pal.warn });
      });
      out += k.line(X, Y - r.B * sc, X + W, Y - r.B * sc, k.pal.ok, 1.5, "5 4") + k.txt(X + W - 4, Y - r.B * sc - 6, "budget " + r.B.toFixed(1) + " ms", { size: 12, anchor: "end", fill: k.pal.ok });
      out += k.txt(X, 286, "0 s", { size: 12, fill: k.pal.muted }) + k.txt(X + W, 286, "1 s", { size: 12, anchor: "end", fill: k.pal.muted });
      out += k.txt(X, 312, r.drop ? "Bars wider than one slot hold the old picture on screen: that is the stutter." : "Every refresh gets a new frame.", { size: 12, fill: r.drop ? k.pal.err : k.pal.ok });
      return {
        svg: k.svg(334, "Widget tree on the left and frame times against the budget on the right", out), r: r,
        summary: s.hz + "Hz scope=" + s.scope + " dropped=" + r.drop,
        meters: [
          { k: "Frames shown", v: r.fps + " of " + r.hz, tone: r.drop ? "err" : "ok" }, { k: "Dropped", v: String(r.drop), tone: r.drop ? "err" : "ok" },
          { k: "Slowest frame", v: r.worst.toFixed(1) + " ms", tone: r.worst > r.B ? "err" : "ok" }, { k: "Listeners still alive", v: s.leaks + " after " + s.opens + " visits, next " + (s.dispose ? "+0" : "+1"), tone: s.leaks ? "warn" : "ok" }
        ]
      };
    },
    missions: [
      { label: "Drop zero frames at 60 Hz while the app still compresses photos that take 200 ms or more.", check: function (s, o) {
        if (s.photo < 200) return { passed: false, hint: "Photo compression is " + s.photo + " ms. Keep it at 200 or more." };
        return { passed: s.hz === "60" && o.r.drop === 0, hint: o.r.drop + " dropped, slowest frame " + o.r.worst.toFixed(1) + " ms against " + o.r.B.toFixed(1) + ". Move the photo off the UI isolate and rebuild less." };
      } },
      { label: "Hold a perfect 120 Hz with no leaked listener after five or more camera visits.", check: function (s, o) {
        if (s.hz !== "120" || s.photo < 200) return { passed: false, hint: "Switch the display to 120 Hz and keep photos at 200 ms or more." };
        if (s.leaks || s.opens < 5) return { passed: false, hint: s.leaks + " listeners leaked over " + s.opens + " visits. Leaks stay until the app restarts." };
        return { passed: o.r.drop === 0, hint: o.r.drop + " dropped at " + o.r.B.toFixed(1) + " ms per frame." };
      } }
    ],
    solutions: [{ scope: "list", isolate: true }, { hz: "120", scope: "card", isolate: true, dispose: true, opens: 6, leaks: 0 }]
  };

  /* ---------------- Chapter 27: probes ---------------- */
  /* 4 replicas, maxSurge 1, probe periods: startup 5 s x 30, liveness 10 s x threshold. 100 req/s, 40 req/s per pod. */
  function cluster(s) {
    var T = 420, R = 4, pods = [], born = 0, lost = 0, lostRoll = 0, restarts = 0, doneAt = 0, serve = [], minReady = R;
    function pod(gen, t, up) { pods.push({ gen: gen, lane: gen === "old" ? pods.length : 4 + born++, at: up ? -1000 : t, sok: up, fails: 0, rs: 0, until: 0, down: false, gone: false, segs: [] }); }
    for (var i = 0; i < R; i++) pod("old", 0, true);
    function mark(p, st, t) { var l = p.segs[p.segs.length - 1]; if (l && l.st === st && l.b === t) l.b = t + 1; else p.segs.push({ st: st, a: t, b: t + 1 }); }
    for (var t = 0; t < T; t++) {
      var db = t >= s.from && t < s.from + s.outage, live = pods.filter(function (p) { return !p.gone; });
      live.forEach(function (p) {
        function kill() { p.rs += 1; restarts += 1; p.down = true; p.until = t + (p.rs === 1 ? 1 : Math.min(300, 10 * Math.pow(2, p.rs - 2))); }
        if (p.down && t >= p.until) { p.down = false; p.at = t; p.sok = false; p.fails = 0; }
        p.booted = !p.down && t - p.at >= s.boot;
        var health = p.booted && !(s.livedb && db);
        if (!p.down) {
          if (s.startup && !p.sok) { if (health) p.sok = true; else if (t - p.at >= 150) kill(); }
          else if ((t - p.at) % 10 === 0 && t > p.at) { p.fails = health ? 0 : p.fails + 1; if (p.fails >= s.threshold) kill(); }
        }
        if (p.down) p.booted = false;
        p.ready = !p.down && (!s.startup || p.sok) && (!s.readiness || p.booted);
      });
      if (t >= 10) {
        var olds = live.filter(function (p) { return p.gen === "old"; }).sort(function (a, b) { return Number(a.ready) - Number(b.ready); });
        olds.forEach(function (p) {
          var avail = live.filter(function (q) { return !q.gone && q.ready; }).length;
          if (avail - (p.ready ? 1 : 0) >= R - s.unavail) p.gone = true;
        });
        while (born < R && pods.filter(function (p) { return !p.gone; }).length < R + 1) pod("new", t, false);
      }
      live = pods.filter(function (p) { return !p.gone; });
      var ready = live.filter(function (p) { return p.ready; }), share = ready.length ? 100 / ready.length : 0;
      var ok = sum(ready.map(function (p) { return p.booted ? Math.min(40, share) : 0; }));
      minReady = Math.min(minReady, ready.filter(function (p) { return p.booted; }).length);
      lost += 100 - ok; if (t < s.from) lostRoll += 100 - ok;
      serve.push(ok);
      live.forEach(function (p) { mark(p, p.down ? "backoff" : !p.booted ? (p.ready ? "early" : "boot") : p.ready ? "ready" : "unready", t); });
      if (!doneAt && born === R && !live.some(function (p) { return p.gen === "old"; }) && ready.length === R && ready.every(function (p) { return p.booted; })) doneAt = t;
    }
    return { pods: pods, T: T, lost: Math.round(lost), lostRoll: Math.round(lostRoll), restarts: restarts, doneAt: doneAt, serve: serve, minReady: minReady };
  }
  S.k8s_probes = {
    slug: "k8s_probes", mode: "lab", badge: "4 replicas",
    title: "Rolling Update and Probe Lab",
    subtitle: "A new version rolls out at 10 s and Postgres fails over later. Set the probes so neither event takes the service down; drag the failover in time.",
    controls: [
      { id: "boot", kind: "slider", label: "App boot time (model load)", min: 5, max: 120, step: 5, unit: " s" },
      { id: "startup", kind: "toggle", label: "startupProbe (up to 150 s)" },
      { id: "readiness", kind: "toggle", label: "readinessProbe checks app is warm" },
      { id: "livedb", kind: "toggle", label: "livenessProbe pings Postgres" },
      { id: "threshold", kind: "slider", label: "Liveness failureThreshold (every 10 s)", min: 1, max: 6, step: 1 },
      { id: "unavail", kind: "slider", label: "maxUnavailable", min: 0, max: 4, step: 1 },
      { id: "outage", kind: "slider", label: "Postgres failover lasts", min: 0, max: 120, step: 5, unit: " s" }
    ],
    initialState: { boot: 45, startup: false, readiness: true, livedb: true, threshold: 3, unavail: 1, outage: 45, from: 260 },
    onDrag: function (s, id, x) { s.from = Math.round(clamp((x - 90) / 610 * 420, 20, 300)); },
    view: function (s, k) {
      var r = cluster(s), X = function (t) { return 90 + 610 * t / r.T; }, col = { boot: k.pal.warn, early: k.pal.logic, ready: k.pal.ok, backoff: k.pal.err, unready: k.pal.muted }, out = "", lx = 90;
      [["boot", "booting"], ["ready", "ready"], ["early", "gets traffic too early"], ["backoff", "killed, backing off"]].forEach(function (l) { out += k.rect(lx, 11, 10, 10, { fill: col[l[0]], stroke: "none", rx: 1 }) + k.txt(lx + 15, 20, l[1], { size: 12 }); lx += l[1].length * 6.8 + 36; });
      if (s.outage) out += k.rect(X(s.from), 46, X(s.from + s.outage) - X(s.from), 268, { fill: k.pal.err, "fill-opacity": 0.13, stroke: "none", rx: 0 }) + k.txt(X(s.from) + 14, 42, "Postgres down " + s.outage + " s", { size: 12, fill: k.pal.err });
      out += k.line(X(10), 46, X(10), 314, k.pal.sig, 1, "3 3") + k.txt(X(10) + 5, 42, "rollout starts", { size: 12, fill: k.pal.sig });
      for (var i = 0; i < 8; i++) out += k.txt(20, 64 + i * 25, (i < 4 ? "old " : "new ") + (i % 4 + 1), { size: 12, mono: true }) + k.line(90, 60 + i * 25, 700, 60 + i * 25, k.pal.border, 1);
      r.pods.forEach(function (p) { p.segs.forEach(function (g) { out += k.rect(X(g.a), 51 + p.lane * 25, Math.max(1, X(g.b) - X(g.a)), 18, { fill: col[g.st], "fill-opacity": g.st === "ready" ? 0.55 : 0.8, stroke: k.pal.bg, rx: 2 }); }); });
      var d = r.serve.map(function (v, t) { return "L" + X(t).toFixed(1) + " " + (312 - v * 0.46).toFixed(1); }).join(" ");
      out += k.txt(20, 284, "served", { size: 12 }) + k.txt(20, 300, "req/s", { size: 12, fill: k.pal.muted }) + k.path("M90 312 " + d + " L700 312 Z", { fill: k.pal.sig, "fill-opacity": 0.35, stroke: k.pal.sig, "stroke-width": 1 });
      for (i = 0; i <= 420; i += 60) out += k.txt(X(i), 332, i + " s", { size: 12, anchor: i === 420 ? "end" : "middle", fill: k.pal.muted });
      if (s.outage) out += k.handle("db", X(s.from), 38, "Start of the Postgres failover", k.pal.err, 7);
      return {
        svg: k.svg(344, "Timeline of old and new pods during a rollout and a database failover", out), r: r,
        summary: "restarts=" + r.restarts + " lost=" + r.lost + " done=" + r.doneAt,
        meters: [
          { k: "Rollout", v: r.doneAt ? "done at " + r.doneAt + " s" : "stuck", tone: r.doneAt ? "ok" : "err" }, { k: "Pod restarts", v: String(r.restarts), tone: r.restarts ? "err" : "ok" },
          { k: "Requests lost to missing pods", v: int(r.lost), tone: r.lost ? "err" : "ok" }, { k: "Fewest working pods", v: r.minReady + " of 4", tone: r.minReady < 3 ? "err" : "ok" }
        ]
      };
    },
    missions: [
      { label: "The app needs 40 s or more to boot: finish the rollout before the failover without losing a request.", check: function (s, o) {
        if (s.boot < 40) return { passed: false, hint: "Boot time is " + s.boot + " s. Keep it at 40 or more." };
        if (!o.r.doneAt || o.r.doneAt > s.from) return { passed: false, hint: "The rollout is " + (o.r.doneAt ? "only done at " + o.r.doneAt + " s, after the failover" : "stuck") + " with " + o.r.restarts + " restarts. Liveness gives a booting pod " + s.threshold * 10 + " s unless a startupProbe holds it back." };
        return { passed: o.r.lostRoll === 0, hint: int(o.r.lostRoll) + " requests lost during the rollout. Only warm pods should get traffic, and enough old ones must stay." };
      } },
      { label: "Survive a 90 s Postgres failover with zero pod restarts and no requests lost to missing pods.", check: function (s, o) {
        if (s.outage < 90 || s.boot < 40) return { passed: false, hint: "Set the failover to 90 s or more and boot time to 40 s or more." };
        return { passed: o.r.restarts === 0 && o.r.lost === 0 && o.r.doneAt > 0, hint: o.r.restarts + " restarts, " + int(o.r.lost) + " requests lost. " + (o.r.restarts ? "Restarting an app cannot fix a database." : "") };
      } }
    ],
    solutions: [{ startup: true }, { startup: true, livedb: false, outage: 90 }]
  };

  /* ---------------- Chapter 28: STAR answer ---------------- */
  var CARDS = [
    { id: "history", b: 0, w: 60, bad: true, t: ["Company history and", "team structure"] },
    { id: "problem", b: 0, w: 24, t: ["Wrong photo matches", "were reaching users"] },
    { id: "vague", b: 1, w: 14, bad: true, t: ["We had to improve", "the search somehow"] },
    { id: "mine", b: 1, w: 18, t: ["I owned retrieval", "quality for release"] },
    { id: "buzz", b: 2, w: 35, bad: true, t: ["We used many modern", "AI tools and agents"] },
    { id: "crop", b: 2, w: 40, me: true, t: ["I split out a face", "detect-and-crop step"] },
    { id: "filter", b: 2, w: 32, me: true, t: ["I fixed compression", "and metadata filters"] },
    { id: "trade", b: 2, w: 28, t: ["Tradeoff: managed", "index vs pgvector"] },
    { id: "happy", b: 3, w: 12, bad: true, t: ["Users seemed really", "happy with it"] },
    { id: "number", b: 3, w: 26, t: ["Recall@5 before/after", "on 100 labelled photos"] },
    { id: "next", b: 3, w: 16, t: ["Next: run that set in", "CI on every change"] }
  ];
  var BEATS = ["Situation", "Task", "Action", "Result"];
  function pitch(s) {
    var start = 0, got = {}, parts = [], good = 0, filler = 0, mine = 0, silent = 0;
    s.ends.forEach(function (end, b) {
      var t = start;
      CARDS.forEach(function (c) {
        if (c.b !== b || s.pick.indexOf(c.id) < 0) return;
        var d = c.w / s.pace * 60, stop = Math.min(end, s.limit), said = clamp(stop - t, 0, d);
        got[c.id] = said / d; parts.push({ c: c, a: t, said: said, d: d });
        if (c.bad) filler += said; else good += said;
        if (c.me) mine += said;
        t += d;
      });
      silent += Math.max(0, Math.min(end, s.limit) - Math.max(start, t)); start = end;
    });
    var g = function (id) { return got[id] || 0; }, talk = good + filler;
    var pts = { "Proven result": 30 * g("number"), "Your own actions": 15 * (g("crop") + g("filter")), "Clear problem and role": 10 * g("problem") + 5 * g("mine"), "Tradeoff and next step": 15 * g("trade") + 10 * g("next") };
    var pen = talk ? 30 * filler / talk : 0, all = 0;
    Object.keys(pts).forEach(function (n) { all += pts[n]; });
    return { got: got, parts: parts, pts: pts, pen: pen, score: Math.round(Math.max(0, all - pen)), talk: talk, mine: talk ? mine / talk : 0, silent: silent, number: g("number") };
  }
  S.star_story = {
    slug: "star_story", mode: "lab", badge: "Answer plan",
    title: "Two-Minute STAR Answer Planner",
    subtitle: "Pick what you will say, then drag the dots to share out the seconds. Anything that does not fit its slot is never heard.",
    controls: [
      { id: "limit", kind: "slider", label: "Interviewer cuts in after", min: 45, max: 150, step: 15, unit: " s" },
      { id: "pace", kind: "slider", label: "Speaking pace", min: 110, max: 180, step: 5, unit: " words/min" }
    ],
    initialState: { limit: 120, pace: 140, ends: [50, 60, 110, 120], pick: ["history", "problem", "vague", "buzz", "crop", "happy", "number"] },
    onAction: function (s, id, arg) { if (id !== "card") return; var i = s.pick.indexOf(arg); if (i < 0) s.pick.push(arg); else s.pick.splice(i, 1); },
    onDrag: function (s, id, x) { var i = Number(id.slice(1)); s.ends[i] = Math.round(clamp((x - 20) / 680 * 150, i ? s.ends[i - 1] + 2 : 2, i < 3 ? s.ends[i + 1] - 2 : 150)); },
    view: function (s, k) {
      var r = pitch(s), X = function (t) { return 20 + 680 * t / 150; }, cols = [k.pal.muted, k.pal.logic, k.pal.sig, k.pal.ok], out = "", a = 0;
      s.ends.forEach(function (e, b) {
        out += k.rect(X(a), 30, X(e) - X(a), 46, { fill: cols[b], "fill-opacity": 0.12, stroke: cols[b], rx: 2 });
        var name = BEATS[b] + " " + (e - a) + "s", wide = X(e) - X(a) > name.length * 7.2 + 6;
        out += k.txt((X(a) + X(e)) / 2, 22, wide ? name : X(e) - X(a) > 12 ? BEATS[b][0] : "", { size: 12, anchor: "middle", weight: "600", fill: cols[b] });
        a = e;
      });
      r.parts.forEach(function (p) { if (p.said > 0) out += k.rect(X(p.a) + 1, 40, X(p.a + p.said) - X(p.a) - 2, 26, { fill: p.c.bad ? k.pal.err : cols[p.c.b], "fill-opacity": 0.65, stroke: p.said < p.d - 0.01 ? k.pal.warn : "none", "stroke-width": 2, rx: 2 }); });
      out += k.line(X(s.limit), 26, X(s.limit), 104, k.pal.err, 2, "4 3") + k.txt(X(s.limit) + (s.limit > 120 ? -8 : 8), 112, "cut off at " + s.limit + " s", { size: 12, anchor: s.limit > 120 ? "end" : "start", fill: k.pal.err });
      s.ends.forEach(function (e, b) { out += k.handle("e" + b, X(e), 88, "End of " + BEATS[b], cols[b], 7); });
      BEATS.forEach(function (n, b) {
        var x = 20 + b * 172;
        out += k.txt(x, 136, n, { size: 13, weight: "700", fill: cols[b] });
        CARDS.filter(function (c) { return c.b === b; }).forEach(function (c, i) {
          var y = 144 + i * 60, on = s.pick.indexOf(c.id) >= 0, g = r.got[c.id] || 0, sec = Math.round(c.w / s.pace * 60);
          out += k.act("card:" + c.id, (on ? "Remove: " : "Add: ") + c.t.join(" "), k.rect(x, y, 164, 54, { fill: on ? "#1c3350" : k.pal.card, stroke: on ? (g > 0.99 ? k.pal.ok : k.pal.warn) : k.pal.border }) +
            k.txt(x + 8, y + 16, c.t[0], { size: 12, fill: on ? k.pal.text : k.pal.muted }) + k.txt(x + 8, y + 31, c.t[1], { size: 12, fill: on ? k.pal.text : k.pal.muted }) +
            k.txt(x + 8, y + 47, sec + " s" + (on ? (g > 0.99 ? ", heard" : g > 0 ? ", cut at " + pct(g) : ", never heard") : ""), { size: 12, fill: !on ? k.pal.muted : g > 0.99 ? k.pal.ok : k.pal.warn }));
        });
      });
      return {
        svg: k.svg(392, "Answer timeline split into four beats with the talking points below", out), r: r,
        summary: "score=" + r.score + " " + s.ends.join("/"),
        meters: [
          { k: "Answer strength", v: r.score + " of 100", tone: r.score >= 80 ? "ok" : r.score >= 50 ? "warn" : "err" }, { k: "Result heard", v: pct(r.number), tone: r.number > 0.99 ? "ok" : "err" },
          { k: "Time on what you did", v: pct(r.mine), tone: r.mine >= 0.35 ? "ok" : "warn" }, { k: "Silence", v: Math.round(r.silent) + " s", tone: r.silent > 15 ? "warn" : "ok" }
        ]
      };
    },
    missions: [
      { label: "Get your measured result fully heard within two minutes, with at least 35% of the talking spent on what you did yourself.", check: function (s, o) {
        if (s.limit > 120) return { passed: false, hint: "The interviewer cuts in at " + s.limit + " s. Plan for 120 s or less." };
        return { passed: o.r.number > 0.99 && o.r.mine >= 0.35, hint: pct(o.r.number) + " of the result is heard and " + pct(o.r.mine) + " of the talking is your own work. Take seconds from the situation." };
      } },
      { label: "Recruiter version: reach a strength of 90 in 90 seconds with no more than 10 seconds of silence.", check: function (s, o) {
        if (s.limit > 90) return { passed: false, hint: "Set the cut-off to 90 s or less; it is " + s.limit + " s." };
        var low = Object.keys(o.r.pts).sort(function (a, b) { return o.r.pts[a] - o.r.pts[b]; })[0];
        return { passed: o.r.score >= 90 && o.r.silent <= 10, hint: "Strength " + o.r.score + " with " + Math.round(o.r.silent) + " s of silence and " + Math.round(o.r.pen) + " points lost to filler. Weakest part: " + low.toLowerCase() + "." };
      } }
    ],
    solutions: [{ pick: ["problem", "mine", "crop", "filter", "number"], ends: [15, 25, 60, 75] }, { limit: 90, pick: ["problem", "mine", "crop", "filter", "trade", "number", "next"], ends: [11, 19, 63, 82] }]
  };
})();
