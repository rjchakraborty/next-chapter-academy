(function () {
  window.NCA_ROBOTICS_SIMS = window.NCA_ROBOTICS_SIMS || {};
  var SIMS = window.NCA_ROBOTICS_SIMS;

  var PCB_NET_OPTIONS = [
    { value: "ALL", label: "ALL" },
    { value: "+12V", label: "+12V" },
    { value: "+5V", label: "+5V" },
    { value: "+3V3", label: "+3V3" },
    { value: "GND", label: "GND" },
    { value: "I2C_SDA", label: "I2C_SDA" },
    { value: "I2C_SCL", label: "I2C_SCL" },
    { value: "UART_TX", label: "UART_TX" },
    { value: "UART_RX", label: "UART_RX" },
    { value: "PWM_M1", label: "PWM_M1" },
    { value: "CAN", label: "CAN" }
  ];

  function slider(id, label, min, max, step, unit) {
    return { id: id, kind: "slider", label: label, min: min, max: max, step: step, unit: unit || "" };
  }

  function toggle(id, label) {
    return { id: id, kind: "toggle", label: label };
  }

  function button(id, label) {
    return { id: id, kind: "button", label: label };
  }

  function select(id, label, options) {
    return { id: id, kind: "select", label: label, options: options };
  }

  function fault(id, label) {
    return { id: id, label: label };
  }

  function num(val, fallback) {
    var n = Number(val);
    return isFinite(n) ? n : fallback;
  }

  // =========================================================================
  // Part 1: Electronics Fundamentals (rob_ch01_l01 .. rob_ch01_l06)
  // =========================================================================

  SIMS.rob_ch01_l01 = {
    slug: "rob_ch01_l01",
    mode: "circuit",
    title: "LED Series Resistor & Ohm's Law Bench",
    subtitle: "Size R_series using Vr = Vs - Vf so a red LED runs safely between 5 and 15 mA on 5V or 3.3V rails.",
    config: { topology: "led_series" },
    controls: [
      slider("v_sup", "Supply Voltage (Vs)", 2.5, 12.0, 0.1, "V"),
      slider("r_series", "Series Resistor (R)", 47, 1000, 1, "ohm"),
      slider("v_f", "LED Forward Drop (Vf)", 1.6, 3.4, 0.1, "V"),
      toggle("led_on", "Power Switch ON")
    ],
    faults: [
      fault("open_resistor", "Open Resistor"),
      fault("short_resistor", "Shorted Resistor"),
      fault("reversed_led", "Reversed LED Polarity")
    ],
    initialState: {
      v_sup: 5.0,
      r_series: 100,
      v_f: 2.0,
      led_on: true,
      faults: {}
    },
    challenge: {
      label: "Drive the LED between 5.0 and 15.0 mA with resistor heat <= 125 mW and zero faults.",
      check: function (state) {
        var f = state.faults || {};
        if (f.open_resistor || f.short_resistor || f.reversed_led) {
          return { passed: false, hint: "Clear all active circuit faults before checking current." };
        }
        if (!state.led_on) {
          return { passed: false, hint: "Turn the power switch ON to energize the LED loop." };
        }
        var vs = num(state.v_sup, 5.0);
        var vf = num(state.v_f, 2.0);
        var r = Math.max(1, num(state.r_series, 100));
        var vr = Math.max(0, vs - vf);
        var iMa = (vr / r) * 1000;
        var pMw = vr * (iMa / 1000) * 1000;
        if (vs <= vf) {
          return { passed: false, hint: "Supply Vs (" + vs.toFixed(1) + " V) must exceed LED Vf (" + vf.toFixed(1) + " V)." };
        }
        if (iMa > 15.0) {
          return { passed: false, hint: "Current is " + iMa.toFixed(1) + " mA (too hot). Increase R toward 220 to 470 ohm." };
        }
        if (iMa < 5.0) {
          return { passed: false, hint: "Current is " + iMa.toFixed(1) + " mA (too dim). Lower R or raise Vs." };
        }
        if (pMw > 125) {
          return { passed: false, hint: "Resistor dissipates " + pMw.toFixed(1) + " mW (> 125 mW half-wattage limit on 1/4 W part)." };
        }
        return { passed: true, hint: "Safe! I = " + iMa.toFixed(1) + " mA, Vr = " + vr.toFixed(1) + " V, P = " + pMw.toFixed(1) + " mW." };
      }
    }
  };

  SIMS.rob_ch01_l02 = {
    slug: "rob_ch01_l02",
    mode: "circuit",
    title: "Loaded Voltage Divider & KCL Sag Lab",
    subtitle: "Compare unloaded 5V to 3.33V ratio (10k/20k) against a heavy 10k load vs a high-Z 1M ADC input.",
    config: { topology: "voltage_divider" },
    controls: [
      slider("v_in", "Input Voltage (Vin)", 3.0, 12.0, 0.1, "V"),
      slider("r1", "Top Resistor (R1)", 1, 100, 1, "kohm"),
      slider("r2", "Bottom Resistor (R2)", 1, 100, 1, "kohm"),
      slider("r_load", "Load Resistance (R_load)", 1, 1000, 1, "kohm"),
      toggle("load_connected", "Connect Load")
    ],
    faults: [
      fault("open_r2", "Open R2 (Full Vin)"),
      fault("short_load", "Shorted Load to GND"),
      fault("brownout", "Supply Brownout")
    ],
    initialState: {
      v_in: 5.0,
      r1: 10,
      r2: 20,
      r_load: 10,
      load_connected: true,
      faults: {}
    },
    challenge: {
      label: "With load connected, hold Vout between 3.10 V and 3.45 V with < 10% loading sag and no faults.",
      check: function (state) {
        var f = state.faults || {};
        if (f.open_r2 || f.short_load || f.brownout) {
          return { passed: false, hint: "Clear open_r2, short_load, and brownout faults first." };
        }
        if (!state.load_connected) {
          return { passed: false, hint: "Connect the load to verify real loaded divider sag." };
        }
        var vin = num(state.v_in, 5.0);
        var r1 = Math.max(0.1, num(state.r1, 10));
        var r2 = Math.max(0.1, num(state.r2, 20));
        var rl = Math.max(0.1, num(state.r_load, 10));
        var vUnl = vin * r2 / (r1 + r2);
        var rEq = (r2 * rl) / (r2 + rl);
        var vOut = vin * rEq / (r1 + rEq);
        var sagPct = vUnl > 0 ? ((vUnl - vOut) / vUnl) * 100 : 0;
        if (sagPct >= 10.0) {
          return { passed: false, hint: "Vout sagged " + sagPct.toFixed(1) + "% to " + vOut.toFixed(2) + " V. Raise R_load (>= 200 kohm)." };
        }
        if (vOut < 3.10 || vOut > 3.45) {
          return { passed: false, hint: "Loaded Vout is " + vOut.toFixed(2) + " V; target 3.10 V to 3.45 V." };
        }
        return { passed: true, hint: "Clean high-Z sensing! Vout = " + vOut.toFixed(2) + " V (sag " + sagPct.toFixed(1) + "%)." };
      }
    }
  };

  SIMS.rob_ch01_l03 = {
    slug: "rob_ch01_l03",
    mode: "circuit",
    title: "RC Time Constant & Flyback Clamp Lab",
    subtitle: "Inspect tau = R * C charging milestones (63.2% at 1 tau, 99.3% at 5 tau) and clamp relay kickback spikes.",
    config: { topology: "rc_flyback" },
    controls: [
      slider("v_sup", "Supply Rail (Vs)", 3.3, 24.0, 0.1, "V"),
      slider("r_val", "Series Resistor (R)", 1, 47, 1, "kohm"),
      slider("c_uf", "Capacitor (C)", 1, 470, 1, "uF"),
      toggle("switch_on", "Coil/Charge Switch ON"),
      toggle("has_diode", "Flyback Diode Fitted"),
      toggle("inductive", "Inductive Coil Load")
    ],
    faults: [
      fault("no_flyback", "Missing Flyback Diode"),
      fault("cap_open", "Open Capacitor"),
      fault("high_esr", "High Capacitor ESR")
    ],
    initialState: {
      v_sup: 12.0,
      r_val: 10,
      c_uf: 100,
      switch_on: true,
      has_diode: false,
      inductive: true,
      faults: { no_flyback: true }
    },
    challenge: {
      label: "Fit a flyback diode on the inductive coil, clear faults, and hold tau between 0.50 s and 2.00 s.",
      check: function (state) {
        var f = state.faults || {};
        if (f.no_flyback || f.cap_open || f.high_esr) {
          return { passed: false, hint: "Clear no_flyback, cap_open, and high_esr faults to protect the switch." };
        }
        var rK = num(state.r_val, 10);
        var cUf = num(state.c_uf, 100);
        var tau = (rK * 1000) * (cUf * 1e-6);
        if (state.inductive && !state.has_diode) {
          return { passed: false, hint: "Inductive coil has no flyback diode! Enable it to clamp turn-off spikes." };
        }
        if (tau < 0.50 || tau > 2.00) {
          return { passed: false, hint: "tau = " + tau.toFixed(2) + " s; tune R and C for 0.50 s to 2.00 s." };
        }
        var vs = num(state.v_sup, 12.0);
        return { passed: true, hint: "Protected! tau = " + tau.toFixed(2) + " s, clamp near " + (vs + 0.7).toFixed(1) + " V." };
      }
    }
  };

  SIMS.rob_ch01_l04 = {
    slug: "rob_ch01_l04",
    mode: "circuit",
    title: "Logic-Level MOSFET Low-Side Switch",
    subtitle: "Ensure 3.3V GPIO drives well above Vgs(th) for low Rds(on), with 10k pulldown and flyback diode.",
    config: { topology: "mosfet_switch" },
    controls: [
      slider("v_gate", "Gate Drive (Vgs)", 0.0, 10.0, 0.1, "V"),
      slider("v_th", "MOSFET Vgs(th)", 0.8, 4.5, 0.1, "V"),
      slider("v_sup", "Load Supply (Vs)", 5.0, 24.0, 0.5, "V"),
      slider("r_load", "Load Resistance", 2, 30, 0.5, "ohm"),
      slider("r_gate", "Gate Resistor (Rg)", 10, 1000, 10, "ohm"),
      toggle("pulldown", "10k Gate Pulldown"),
      toggle("flyback", "Flyback Diode"),
      slider("duty_pct", "PWM Duty Cycle", 0, 100, 5, "%")
    ],
    faults: [
      fault("no_pulldown", "Open Gate Pulldown"),
      fault("no_flyback", "Missing Flyback Diode"),
      fault("high_vth_fet", "Standard 10V MOSFET (Non-Logic)")
    ],
    initialState: {
      v_gate: 3.3,
      v_th: 3.0,
      v_sup: 12.0,
      r_load: 6.0,
      r_gate: 220,
      pulldown: false,
      flyback: false,
      duty_pct: 50,
      faults: { high_vth_fet: true }
    },
    challenge: {
      label: "Switch cleanly: clear faults, add pulldown + flyback, Rg in 100..470 ohm, and Vgate >= Vth + 1.5 V.",
      check: function (state) {
        var f = state.faults || {};
        if (f.no_pulldown || f.no_flyback || f.high_vth_fet) {
          return { passed: false, hint: "Clear no_pulldown, no_flyback, and high_vth_fet faults first." };
        }
        if (!state.pulldown) {
          return { passed: false, hint: "Enable the 10 kohm gate pulldown so the load stays OFF during boot." };
        }
        if (!state.flyback) {
          return { passed: false, hint: "Fit the reverse-parallel flyback diode across the inductive load." };
        }
        var vg = num(state.v_gate, 3.3);
        var vth = num(state.v_th, 3.0);
        var rg = num(state.r_gate, 220);
        var duty = num(state.duty_pct, 0);
        if (vg < vth + 1.5) {
          return { passed: false, hint: "Vgate (" + vg.toFixed(1) + " V) is too close to Vth (" + vth.toFixed(1) + " V). Lower Vth to <= 1.5 V or raise Vgate." };
        }
        if (rg < 100 || rg > 470) {
          return { passed: false, hint: "Keep gate resistor Rg between 100 and 470 ohm (currently " + rg.toFixed(0) + " ohm)." };
        }
        if (duty <= 0) {
          return { passed: false, hint: "Raise PWM duty above 0% to verify low-side switching." };
        }
        var iLoad = num(state.v_sup, 12.0) / Math.max(0.5, num(state.r_load, 6.0));
        return { passed: true, hint: "Fully enhanced! I_load = " + iLoad.toFixed(2) + " A, Rg = " + rg.toFixed(0) + " ohm, gate protected." };
      }
    }
  };

  SIMS.rob_ch01_l05 = {
    slug: "rob_ch01_l05",
    mode: "circuit",
    title: "Multimeter & Breadboard Safety Bench",
    subtitle: "Measure DCV in parallel with power ON, OHM/CONT strictly power OFF, and keep probes out of the Amps jack.",
    config: { topology: "breadboard_meter" },
    controls: [
      slider("v_sup", "Bench Supply Voltage", 3.3, 12.0, 0.1, "V"),
      slider("r_val", "Test Resistor", 100, 1000, 10, "ohm"),
      select("meter_mode", "Meter Mode", [
        { value: "DCV", label: "DCV (Parallel)" },
        { value: "OHM", label: "OHM (Power OFF)" },
        { value: "DCA", label: "DCA (Series)" },
        { value: "CONT", label: "CONT (Power OFF)" }
      ]),
      toggle("power_on", "Bench Power ON"),
      slider("current_limit_ma", "Current Limit", 50, 1000, 10, "mA")
    ],
    faults: [
      fault("wrong_jack", "Red Probe in 10A Jack"),
      fault("dead_rail", "Split Breadboard Rail"),
      fault("bad_ground", "Loose Ground Jumper"),
      fault("short_rail", "5V-to-GND Rail Short")
    ],
    initialState: {
      v_sup: 5.0,
      r_val: 330,
      meter_mode: "OHM",
      power_on: true,
      current_limit_ma: 500,
      faults: { wrong_jack: true }
    },
    challenge: {
      label: "Run a safe check: clear faults, limit <= 250 mA, and pair OHM/CONT with power OFF (or DCV with power ON).",
      check: function (state) {
        var f = state.faults || {};
        if (f.wrong_jack || f.dead_rail || f.bad_ground || f.short_rail) {
          return { passed: false, hint: "Clear wrong_jack, dead_rail, bad_ground, and short_rail faults first." };
        }
        var lim = num(state.current_limit_ma, 500);
        if (lim > 250) {
          return { passed: false, hint: "Set bench current limit to <= 250 mA (currently " + lim.toFixed(0) + " mA)." };
        }
        var mode = String(state.meter_mode || "DCV");
        var pwr = Boolean(state.power_on);
        if ((mode === "OHM" || mode === "CONT") && pwr) {
          return { passed: false, hint: "Unsafe! Never measure " + mode + " on a live circuit. Turn bench power OFF." };
        }
        if (mode === "DCV" && !pwr) {
          return { passed: false, hint: "Turn bench power ON to probe live DCV across the rail." };
        }
        if (mode === "DCA") {
          return { passed: false, hint: "Switch to OHM (power OFF) or DCV (power ON) so you do not leave the lead in Amps mode." };
        }
        return { passed: true, hint: "Safe bench practice! Mode " + mode + " paired with power " + (pwr ? "ON" : "OFF") + ", limit " + lim.toFixed(0) + " mA." };
      }
    }
  };

  SIMS.rob_ch01_l06 = {
    slug: "rob_ch01_l06",
    mode: "digital_bus",
    title: "GPIO Pull-Up & Non-Blocking Debounce",
    subtitle: "Eliminate floating input noise and mechanical contact chatter using INPUT_PULLUP and a 30-50 ms window.",
    config: { submode: "gpio_debounce" },
    controls: [
      slider("bounce_ms", "Switch Bounce Duration", 2, 25, 1, "ms"),
      slider("debounce_ms", "Debounce Window", 0, 80, 1, "ms"),
      toggle("pullup", "INPUT_PULLUP Enabled"),
      toggle("use_isr", "Edge ISR Capture"),
      button("press_btn", "Press Button")
    ],
    faults: [
      fault("floating_pin", "Floating Input Pin"),
      fault("blocking_delay", "Blocking delay() Call"),
      fault("missing_volatile", "Missing volatile Flag")
    ],
    initialState: {
      bounce_ms: 15,
      debounce_ms: 5,
      pullup: false,
      use_isr: false,
      press_btn: 0,
      faults: { floating_pin: true, blocking_delay: true }
    },
    challenge: {
      label: "Enable INPUT_PULLUP, clear all faults, and set debounce >= 30 ms (and >= 2x bounce duration).",
      check: function (state) {
        var f = state.faults || {};
        if (f.floating_pin || f.blocking_delay || f.missing_volatile) {
          return { passed: false, hint: "Clear floating_pin, blocking_delay, and missing_volatile faults." };
        }
        if (!state.pullup) {
          return { passed: false, hint: "Enable INPUT_PULLUP so the active-LOW button never floats." };
        }
        var b = num(state.bounce_ms, 15);
        var db = num(state.debounce_ms, 5);
        var need = Math.max(30, b * 2);
        if (db < need) {
          return { passed: false, hint: "Debounce " + db + " ms is too short; set >= " + need + " ms to reject bounce." };
        }
        return { passed: true, hint: "Clean single click! Pull-up active, debounce " + db + " ms covers " + b + " ms chatter." };
      }
    }
  };

  // =========================================================================
  // Part 2: Embedded Firmware (rob_ch02_l01 .. rob_ch02_l06)
  // =========================================================================

  SIMS.rob_ch02_l01 = {
    slug: "rob_ch02_l01",
    mode: "digital_bus",
    title: "C FSM & Volatile ISR Flags Lab",
    subtitle: "Prevent -O2 optimizer loops from caching stale flags updated inside an interrupt service routine.",
    config: { submode: "gpio_debounce", label: "FSM & Volatile ISR Flags" },
    controls: [
      slider("bounce_ms", "Switch Bounce Duration", 2, 25, 1, "ms"),
      slider("debounce_ms", "FSM Debounce Window", 0, 80, 1, "ms"),
      toggle("pullup", "INPUT_PULLUP Enabled"),
      toggle("use_isr", "Hardware ISR Trigger"),
      button("press_btn", "Fire FSM Edge")
    ],
    faults: [
      fault("missing_volatile", "Omitted volatile (-O2 Bug)"),
      fault("floating_pin", "Floating Input Pin")
    ],
    initialState: {
      bounce_ms: 12,
      debounce_ms: 10,
      pullup: true,
      use_isr: true,
      press_btn: 0,
      faults: { missing_volatile: true }
    },
    challenge: {
      label: "Fix the -O2 ISR flag bug: clear faults, keep pull-up + ISR ON, and set debounce >= 30 ms.",
      check: function (state) {
        var f = state.faults || {};
        if (f.missing_volatile || f.floating_pin) {
          return { passed: false, hint: "Clear missing_volatile and floating_pin so the FSM observes every edge." };
        }
        if (!state.pullup || !state.use_isr) {
          return { passed: false, hint: "Keep both INPUT_PULLUP and Hardware ISR Trigger enabled." };
        }
        var b = num(state.bounce_ms, 12);
        var db = num(state.debounce_ms, 10);
        if (db < Math.max(30, b)) {
          return { passed: false, hint: "Set debounce >= " + Math.max(30, b) + " ms (currently " + db + " ms)." };
        }
        return { passed: true, hint: "FSM safe under -O2! Volatile flag latched cleanly with " + db + " ms debounce." };
      }
    }
  };

  SIMS.rob_ch02_l02 = {
    slug: "rob_ch02_l02",
    mode: "digital_bus",
    title: "ESP32 Non-Blocking Timers & GPIO",
    subtitle: "Swap blocking delay() loops for esp_timer_get_time() and vTaskDelay() so inputs stay responsive.",
    config: { submode: "gpio_debounce", label: "ESP32 Non-Blocking Timers" },
    controls: [
      slider("bounce_ms", "Switch Bounce Duration", 2, 25, 1, "ms"),
      slider("debounce_ms", "Timer Lockout Window", 0, 80, 1, "ms"),
      toggle("pullup", "INPUT_PULLUP Enabled"),
      toggle("use_isr", "Hardware Edge Flag"),
      button("press_btn", "Pulse GPIO 4")
    ],
    faults: [
      fault("blocking_delay", "Blocking delay() Stall"),
      fault("floating_pin", "Floating Input Pin")
    ],
    initialState: {
      bounce_ms: 15,
      debounce_ms: 10,
      pullup: true,
      use_isr: false,
      press_btn: 0,
      faults: { blocking_delay: true }
    },
    challenge: {
      label: "Go non-blocking: clear blocking_delay and floating_pin, keep pull-up ON, and set lockout >= 2x bounce.",
      check: function (state) {
        var f = state.faults || {};
        if (f.blocking_delay || f.floating_pin) {
          return { passed: false, hint: "Clear blocking_delay and floating_pin to keep the ESP32 loop responsive." };
        }
        if (!state.pullup) {
          return { passed: false, hint: "Enable INPUT_PULLUP on GPIO 4 (avoid input-only GPIO 34-39 for internal pulls)." };
        }
        var b = num(state.bounce_ms, 15);
        var db = num(state.debounce_ms, 10);
        if (db < b * 2) {
          return { passed: false, hint: "Raise lockout window to >= " + (b * 2) + " ms (currently " + db + " ms)." };
        }
        return { passed: true, hint: "Responsive ESP32 timing! Non-blocking lockout at " + db + " ms." };
      }
    }
  };

  SIMS.rob_ch02_l03 = {
    slug: "rob_ch02_l03",
    mode: "digital_bus",
    title: "ADC Quantization & PWM Dimming Bench",
    subtitle: "Sample 0..3.3V at 12-bit (4096 steps, 0.81 mV/LSB) and drive flicker-free 5 kHz LEDC PWM.",
    config: { submode: "adc_pwm" },
    controls: [
      slider("v_in", "Sensor Input (Vin)", 0.0, 3.8, 0.05, "V"),
      slider("adc_bits", "ADC Resolution", 8, 12, 2, "bits"),
      slider("duty_pct", "PWM Duty Cycle", 0, 100, 1, "%"),
      slider("pwm_hz", "PWM Frequency", 50, 20000, 50, "Hz"),
      slider("v_ref", "ADC Reference (Vref)", 1.1, 3.3, 0.1, "V")
    ],
    faults: [
      fault("no_antialias", "No RC Input Filter"),
      fault("clipping_3v3", "Over-Range Clipping (>3.3V)"),
      fault("low_pwm_flicker", "Low-Hz Visible Flicker")
    ],
    initialState: {
      v_in: 3.45,
      adc_bits: 8,
      duty_pct: 50,
      pwm_hz: 120,
      v_ref: 3.3,
      faults: { clipping_3v3: true, low_pwm_flicker: true }
    },
    challenge: {
      label: "Set 12-bit ADC, Vin inside 0.1..(Vref-0.1) V, PWM >= 1000 Hz, and clear all faults.",
      check: function (state) {
        var f = state.faults || {};
        if (f.no_antialias || f.clipping_3v3 || f.low_pwm_flicker) {
          return { passed: false, hint: "Clear no_antialias, clipping_3v3, and low_pwm_flicker faults." };
        }
        var bits = num(state.adc_bits, 8);
        var vin = num(state.v_in, 3.45);
        var vref = num(state.v_ref, 3.3);
        var hz = num(state.pwm_hz, 120);
        if (bits < 12) {
          return { passed: false, hint: "Raise ADC resolution to 12 bits (currently " + bits + " bits) for 0.81 mV LSB." };
        }
        if (vin > vref - 0.1 || vin < 0.1) {
          return { passed: false, hint: "Keep Vin (" + vin.toFixed(2) + " V) safely inside 0.1 to " + (vref - 0.1).toFixed(2) + " V." };
        }
        if (hz < 1000) {
          return { passed: false, hint: "Raise PWM frequency to >= 1000 Hz (5000 Hz ideal for LEDs) to stop flicker." };
        }
        var lsbMv = (vref / Math.pow(2, bits)) * 1000;
        return { passed: true, hint: "Crisp conversion! " + bits + "-bit LSB = " + lsbMv.toFixed(2) + " mV, PWM = " + hz + " Hz." };
      }
    }
  };

  SIMS.rob_ch02_l04 = {
    slug: "rob_ch02_l04",
    mode: "digital_bus",
    title: "Hardware ISR Event Counter",
    subtitle: "Count falling edges with IRAM_ATTR + volatile timestamps and reject mechanical chatter without blocking.",
    config: { submode: "gpio_debounce", label: "Hardware ISR Event Counter" },
    controls: [
      slider("bounce_ms", "Reed Switch Bounce", 1, 20, 1, "ms"),
      slider("debounce_ms", "ISR Lockout Window", 0, 50, 1, "ms"),
      toggle("pullup", "INPUT_PULLUP Enabled"),
      toggle("use_isr", "IRAM_ATTR ISR Enabled"),
      button("press_btn", "Trigger Edge Burst")
    ],
    faults: [
      fault("missing_volatile", "Missing volatile Counter"),
      fault("blocking_delay", "Serial Print Inside ISR")
    ],
    initialState: {
      bounce_ms: 8,
      debounce_ms: 4,
      pullup: true,
      use_isr: false,
      press_btn: 0,
      faults: { missing_volatile: true, blocking_delay: true }
    },
    challenge: {
      label: "Enable IRAM_ATTR ISR + pull-up, clear faults, and set lockout >= 10 ms (and >= bounce duration).",
      check: function (state) {
        var f = state.faults || {};
        if (f.missing_volatile || f.blocking_delay) {
          return { passed: false, hint: "Clear missing_volatile and blocking_delay (never printf inside an ISR)." };
        }
        if (!state.use_isr) {
          return { passed: false, hint: "Enable IRAM_ATTR ISR to catch narrow falling-edge pulses." };
        }
        if (!state.pullup) {
          return { passed: false, hint: "Enable INPUT_PULLUP for clean idle HIGH logic." };
        }
        var b = num(state.bounce_ms, 8);
        var db = num(state.debounce_ms, 4);
        var need = Math.max(10, b);
        if (db < need) {
          return { passed: false, hint: "Lockout " + db + " ms misses bounce; set >= " + need + " ms." };
        }
        return { passed: true, hint: "Deterministic ISR! Accepted pulses clean with " + db + " ms lockout." };
      }
    }
  };

  SIMS.rob_ch02_l05 = {
    slug: "rob_ch02_l05",
    mode: "digital_bus",
    title: "UART / I2C / SPI Bus Signal Lab",
    subtitle: "Diagnose rounded 400 kHz I2C edges caused by weak 45 kohm internal pulls vs external 4.7 kohm resistors.",
    config: { submode: "serial_bus", defaultProtocol: "i2c" },
    controls: [
      select("protocol", "Serial Protocol", [
        { value: "i2c", label: "I2C (Open-Drain)" },
        { value: "spi", label: "SPI (Push-Pull)" },
        { value: "uart", label: "UART (Async TX/RX)" }
      ]),
      slider("baud_khz", "Bus Clock / Baud", 100, 4000, 50, "kHz"),
      slider("pullup_kohm", "Pull-Up Resistor", 1.5, 47, 0.5, "kohm"),
      slider("cable_m", "Cable Length", 0.1, 2.0, 0.1, "m"),
      slider("bus_cap_pf", "Bus Capacitance", 20, 500, 10, "pF"),
      button("tx_btn", "Transmit Frame")
    ],
    faults: [
      fault("no_pullup", "Missing External 4.7k Pull-Ups"),
      fault("bad_baud", "Clock / Baud Mismatch")
    ],
    initialState: {
      protocol: "i2c",
      baud_khz: 400,
      pullup_kohm: 45,
      cable_m: 0.6,
      bus_cap_pf: 260,
      tx_btn: 0,
      faults: { no_pullup: true }
    },
    challenge: {
      label: "Fix serial rise time: clear faults, pull-up <= 4.7 kohm, and keep bus capacitance <= 200 pF.",
      check: function (state) {
        var f = state.faults || {};
        if (f.no_pullup || f.bad_baud) {
          return { passed: false, hint: "Clear no_pullup and bad_baud faults before transmitting." };
        }
        var pull = num(state.pullup_kohm, 45);
        var cap = num(state.bus_cap_pf, 260);
        if (state.protocol === "i2c" && pull > 4.7) {
          return { passed: false, hint: "Pull-up " + pull.toFixed(1) + " kohm is too weak for I2C. Fit <= 4.7 kohm." };
        }
        if (pull > 10.0) {
          return { passed: false, hint: "Pull-up " + pull.toFixed(1) + " kohm is too weak. Lower to <= 4.7 kohm." };
        }
        if (cap > 200) {
          return { passed: false, hint: "Bus capacitance " + cap + " pF slows edges. Shorten wires to <= 200 pF." };
        }
        return { passed: true, hint: "Clean edges! " + String(state.protocol || "i2c").toUpperCase() + " healthy with " + pull.toFixed(1) + " kohm pull-up, " + cap + " pF." };
      }
    }
  };

  SIMS.rob_ch02_l06 = {
    slug: "rob_ch02_l06",
    mode: "digital_bus",
    title: "Wi-Fi / BLE Dead-Man Reconnect FSM",
    subtitle: "Drop actuators to safe defaults within 1500 ms when wireless heartbeats vanish behind concrete walls.",
    config: { submode: "ota_ble_fsm", label: "Wi-Fi/BLE Reconnect FSM" },
    controls: [
      slider("rssi_dbm", "Signal Strength (RSSI)", -95, -35, 1, "dBm"),
      slider("timeout_ms", "Dead-Man Timeout", 300, 5000, 100, "ms"),
      toggle("self_test_pass", "Link & Safety Self-Test OK"),
      button("action_btn", "Send Heartbeat")
    ],
    faults: [
      fault("drop_link", "Dropped Radio Link"),
      fault("stale_cmd", "Holding Stale Joystick Cmd")
    ],
    initialState: {
      rssi_dbm: -86,
      timeout_ms: 4000,
      self_test_pass: false,
      action_btn: 0,
      faults: { drop_link: true, stale_cmd: true }
    },
    challenge: {
      label: "Restore safe link: RSSI >= -75 dBm, dead-man timeout 500..2000 ms, self-test passing, and zero faults.",
      check: function (state) {
        var f = state.faults || {};
        if (f.drop_link || f.stale_cmd) {
          return { passed: false, hint: "Clear drop_link and stale_cmd faults to prevent runaway commands." };
        }
        var rssi = num(state.rssi_dbm, -86);
        var to = num(state.timeout_ms, 4000);
        if (rssi < -75) {
          return { passed: false, hint: "RSSI " + rssi + " dBm is marginal. Improve link to >= -75 dBm." };
        }
        if (to < 500 || to > 2000) {
          return { passed: false, hint: "Timeout " + to + " ms is outside safe 500 to 2000 ms dead-man window." };
        }
        if (!state.self_test_pass) {
          return { passed: false, hint: "Pass the Link & Safety Self-Test before re-enabling motion." };
        }
        return { passed: true, hint: "Safe wireless control! RSSI " + rssi + " dBm, timeout " + to + " ms." };
      }
    }
  };

  // =========================================================================
  // Part 3: Real-Time and Industrial Firmware (rob_ch03_l01 .. rob_ch03_l06)
  // =========================================================================

  SIMS.rob_ch03_l01 = {
    slug: "rob_ch03_l01",
    mode: "digital_bus",
    title: "FreeRTOS Preemptive Scheduling & Jitter",
    subtitle: "Keep high-rate 100 Hz control priority above telemetry logging so vTaskDelayUntil hits tight deadlines.",
    config: { submode: "rtos_watchdog", label: "FreeRTOS Scheduling & Jitter" },
    controls: [
      slider("task_a_prio", "Control Task A Priority", 1, 6, 1, ""),
      slider("task_b_prio", "Telemetry Task B Priority", 1, 6, 1, ""),
      slider("producer_hz", "Sensor Producer Rate", 20, 200, 10, "Hz"),
      slider("consumer_hz", "Control Consumer Rate", 20, 200, 10, "Hz"),
      slider("wdt_ms", "Watchdog Timeout", 500, 5000, 100, "ms"),
      slider("stall_ms", "Max Task Stall", 0, 3000, 50, "ms")
    ],
    faults: [
      fault("wdt_starvation", "Idle / WDT Starvation"),
      fault("stack_overflow", "Task Stack Overflow")
    ],
    initialState: {
      task_a_prio: 2,
      task_b_prio: 4,
      producer_hz: 100,
      consumer_hz: 60,
      wdt_ms: 500,
      stall_ms: 600,
      faults: { wdt_starvation: true }
    },
    challenge: {
      label: "Rank Control A > Telemetry B, keep consumer >= producer Hz, stall < watchdog, and clear all faults.",
      check: function (state) {
        var f = state.faults || {};
        if (f.wdt_starvation || f.stack_overflow) {
          return { passed: false, hint: "Clear wdt_starvation and stack_overflow faults first." };
        }
        var pa = num(state.task_a_prio, 2);
        var pb = num(state.task_b_prio, 4);
        var prod = num(state.producer_hz, 100);
        var cons = num(state.consumer_hz, 60);
        var wdt = num(state.wdt_ms, 500);
        var stall = num(state.stall_ms, 600);
        if (pa <= pb) {
          return { passed: false, hint: "In FreeRTOS higher numbers win. Raise Control A (" + pa + ") above Telemetry B (" + pb + ")." };
        }
        if (cons < prod) {
          return { passed: false, hint: "Consumer (" + cons + " Hz) lags producer (" + prod + " Hz). Raise consumer rate." };
        }
        if (stall >= wdt) {
          return { passed: false, hint: "Stall (" + stall + " ms) exceeds watchdog (" + wdt + " ms). Cut stall or extend WDT." };
        }
        return { passed: true, hint: "Deterministic! Prio A=" + pa + " > B=" + pb + ", headroom " + (wdt - stall) + " ms." };
      }
    }
  };

  SIMS.rob_ch03_l02 = {
    slug: "rob_ch03_l02",
    mode: "digital_bus",
    title: "Queues, Mutexes & Priority Inversion",
    subtitle: "Size bounded static ring buffers (>= 8 slots) and enable mutex priority inheritance to stop starvation.",
    config: { submode: "rtos_watchdog", label: "Queues, Mutexes & Priority Inversion" },
    controls: [
      slider("task_a_prio", "High Task A Priority", 1, 6, 1, ""),
      slider("task_b_prio", "Low Task B Priority", 1, 6, 1, ""),
      slider("queue_len", "Ring Buffer Capacity", 2, 32, 1, "slots"),
      slider("producer_hz", "IMU Producer Rate", 20, 200, 10, "Hz"),
      slider("consumer_hz", "Logger Consumer Rate", 20, 200, 10, "Hz"),
      toggle("mutex_inherit", "Mutex Priority Inheritance")
    ],
    faults: [
      fault("priority_inversion", "Priority Inversion Lockup"),
      fault("queue_overflow", "Ring Buffer Overflow")
    ],
    initialState: {
      task_a_prio: 5,
      task_b_prio: 2,
      queue_len: 4,
      producer_hz: 100,
      consumer_hz: 70,
      mutex_inherit: false,
      faults: { priority_inversion: true, queue_overflow: true }
    },
    challenge: {
      label: "Enable mutex inheritance, size queue >= 8 slots, match consumer >= producer Hz, and clear all faults.",
      check: function (state) {
        var f = state.faults || {};
        if (f.priority_inversion || f.queue_overflow) {
          return { passed: false, hint: "Clear priority_inversion and queue_overflow faults." };
        }
        if (!state.mutex_inherit) {
          return { passed: false, hint: "Enable Mutex Priority Inheritance (never use a binary semaphore for locks)." };
        }
        var qlen = num(state.queue_len, 4);
        var prod = num(state.producer_hz, 100);
        var cons = num(state.consumer_hz, 70);
        if (qlen < 8) {
          return { passed: false, hint: "Queue capacity " + qlen + " is too tight. Size to >= 8 static slots." };
        }
        if (cons < prod) {
          return { passed: false, hint: "Consumer (" + cons + " Hz) is slower than producer (" + prod + " Hz)." };
        }
        return { passed: true, hint: "Race-free! " + qlen + "-slot ring buffer, inheritance ON, zero drops." };
      }
    }
  };

  SIMS.rob_ch03_l03 = {
    slug: "rob_ch03_l03",
    mode: "digital_bus",
    title: "Watchdog Supervisor & Fail-Safe FSM",
    subtitle: "Feed the TWDT only when every subsystem stamps healthy, leaving >= 500 ms margin before timeout.",
    config: { submode: "rtos_watchdog", label: "Watchdog & Fail-Safe FSM" },
    controls: [
      slider("wdt_ms", "Watchdog Timeout", 500, 5000, 100, "ms"),
      slider("stall_ms", "Subsystem Stall", 0, 3000, 50, "ms"),
      slider("task_a_prio", "Supervisor Priority", 1, 6, 1, ""),
      button("fault_btn", "Inject / Latch Fault")
    ],
    faults: [
      fault("wdt_starvation", "Watchdog Timeout Trip"),
      fault("stack_overflow", "Supervisor Stack Overflow")
    ],
    initialState: {
      wdt_ms: 1000,
      stall_ms: 1500,
      task_a_prio: 2,
      fault_btn: 0,
      faults: { wdt_starvation: true }
    },
    challenge: {
      label: "Keep the watchdog healthy: clear faults, supervisor priority >= 4, and wdt_ms - stall_ms >= 500 ms.",
      check: function (state) {
        var f = state.faults || {};
        if (f.wdt_starvation || f.stack_overflow) {
          return { passed: false, hint: "Clear wdt_starvation and stack_overflow faults to leave FAULT_LATCHED." };
        }
        var pa = num(state.task_a_prio, 2);
        var wdt = num(state.wdt_ms, 1000);
        var stall = num(state.stall_ms, 1500);
        if (pa < 4) {
          return { passed: false, hint: "Raise Supervisor priority to >= 4 (currently " + pa + ")." };
        }
        if (wdt - stall < 500) {
          return { passed: false, hint: "Margin is only " + (wdt - stall) + " ms; need >= 500 ms between stall and WDT timeout." };
        }
        return { passed: true, hint: "Fail-safe armed! Supervisor prio " + pa + ", WDT margin " + (wdt - stall) + " ms." };
      }
    }
  };

  SIMS.rob_ch03_l04 = {
    slug: "rob_ch03_l04",
    mode: "digital_bus",
    title: "CAN / TWAI & RS-485 Modbus CRC-16",
    subtitle: "Eliminate reflections across long differential cables with two 120-ohm terminators (~60 ohm) and CRC checks.",
    config: { submode: "serial_bus", defaultProtocol: "can" },
    controls: [
      select("protocol", "Differential Bus", [
        { value: "can", label: "CAN / TWAI" },
        { value: "rs485", label: "RS-485 / Modbus" }
      ]),
      slider("baud_khz", "Bus Bitrate", 10, 1000, 10, "kbps"),
      slider("cable_m", "Trunk Cable Length", 1, 120, 1, "m"),
      toggle("crc_on", "CRC-16 / Frame Check"),
      toggle("term_120", "120-ohm End Terminators"),
      button("tx_btn", "Send Telemetry Frame")
    ],
    faults: [
      fault("no_termination", "Missing 120-ohm Terminators"),
      fault("crc_bitflip", "Payload Bit-Flip Corruption"),
      fault("node_collision", "Bus Arbitration Fault")
    ],
    initialState: {
      protocol: "can",
      baud_khz: 500,
      cable_m: 60,
      crc_on: false,
      term_120: false,
      tx_btn: 0,
      faults: { no_termination: true, crc_bitflip: true }
    },
    challenge: {
      label: "Harden the field bus: fit 120-ohm end terminators, enable CRC checking, and clear all bus faults.",
      check: function (state) {
        var f = state.faults || {};
        if (f.no_termination || f.crc_bitflip || f.node_collision) {
          return { passed: false, hint: "Clear no_termination, crc_bitflip, and node_collision faults." };
        }
        if (!state.term_120) {
          return { passed: false, hint: "Enable 120-ohm end terminators (expect ~60 ohm power-OFF across pair)." };
        }
        if (!state.crc_on) {
          return { passed: false, hint: "Enable CRC-16 frame verification to catch corrupted payloads." };
        }
        var len = num(state.cable_m, 60);
        return { passed: true, hint: "Robust differential link! 60 ohm terminated, CRC active over " + len + " m." };
      }
    }
  };

  SIMS.rob_ch03_l05 = {
    slug: "rob_ch03_l05",
    mode: "digital_bus",
    title: "Logic Analyzer & Serial Debug Lab",
    subtitle: "Inspect bus edges at 4x-10x oversampling to isolate bad baud rates, weak pull-ups, and stray capacitance.",
    config: { submode: "serial_bus", defaultProtocol: "spi" },
    controls: [
      select("protocol", "Captured Bus", [
        { value: "uart", label: "UART (115.2k)" },
        { value: "i2c", label: "I2C (400k)" },
        { value: "spi", label: "SPI (4 MHz)" }
      ]),
      slider("baud_khz", "Bus Clock / Baud", 100, 4000, 50, "kHz"),
      slider("pullup_kohm", "Pull-Up Resistance", 1.5, 47, 0.5, "kohm"),
      slider("bus_cap_pf", "Probe + Wire Cap", 20, 400, 10, "pF"),
      button("tx_btn", "Capture Trace")
    ],
    faults: [
      fault("bad_baud", "Clock / Baud Mismatch"),
      fault("no_pullup", "Open-Drain Pull-Up Missing")
    ],
    initialState: {
      protocol: "spi",
      baud_khz: 4000,
      pullup_kohm: 45,
      bus_cap_pf: 240,
      tx_btn: 0,
      faults: { bad_baud: true }
    },
    challenge: {
      label: "Produce a clean decoded trace: clear faults, pull-up <= 10 kohm, and bus cap <= 150 pF.",
      check: function (state) {
        var f = state.faults || {};
        if (f.bad_baud || f.no_pullup) {
          return { passed: false, hint: "Clear bad_baud and no_pullup faults so PulseView decodes cleanly." };
        }
        var pull = num(state.pullup_kohm, 45);
        var cap = num(state.bus_cap_pf, 240);
        if (pull > 10.0) {
          return { passed: false, hint: "Lower pull-up resistance to <= 10 kohm (currently " + pull.toFixed(1) + " kohm)." };
        }
        if (cap > 150) {
          return { passed: false, hint: "Reduce probe/wire capacitance to <= 150 pF (currently " + cap + " pF)." };
        }
        return { passed: true, hint: "Trace decoded cleanly! " + String(state.protocol || "spi").toUpperCase() + " with " + pull.toFixed(1) + " kohm and " + cap + " pF." };
      }
    }
  };

  SIMS.rob_ch03_l06 = {
    slug: "rob_ch03_l06",
    mode: "digital_bus",
    title: "Dual-Slot A/B OTA Rollback & CI Gate",
    subtitle: "Verify image signature and self-test checks in PENDING_VERIFY before calling esp_ota_mark_app_valid.",
    config: { submode: "ota_ble_fsm", label: "OTA Rollback & CI Gate" },
    controls: [
      toggle("signed_fw", "SHA-256 Signature Valid"),
      toggle("self_test_pass", "Boot Self-Test Passed"),
      slider("timeout_ms", "Verify Timeout", 500, 6000, 100, "ms"),
      slider("rssi_dbm", "Fleet Wi-Fi RSSI", -95, -35, 1, "dBm"),
      button("action_btn", "Promote OTA Slot")
    ],
    faults: [
      fault("bad_signature", "Invalid Image Signature"),
      fault("boot_loop", "Crash Before Self-Test")
    ],
    initialState: {
      signed_fw: false,
      self_test_pass: false,
      timeout_ms: 5000,
      rssi_dbm: -82,
      action_btn: 0,
      faults: { bad_signature: true }
    },
    challenge: {
      label: "Promote safely: clear faults, enable signature + self-test, RSSI >= -75 dBm, and timeout <= 3000 ms.",
      check: function (state) {
        var f = state.faults || {};
        if (f.bad_signature || f.boot_loop) {
          return { passed: false, hint: "Clear bad_signature and boot_loop faults; roll back broken builds." };
        }
        if (!state.signed_fw) {
          return { passed: false, hint: "Verify SHA-256 signature before writing inactive OTA slot." };
        }
        if (!state.self_test_pass) {
          return { passed: false, hint: "Wait for boot self-test (heap, IMU, MQTT) to pass before marking valid." };
        }
        var to = num(state.timeout_ms, 5000);
        var rssi = num(state.rssi_dbm, -82);
        if (rssi < -75) {
          return { passed: false, hint: "RSSI " + rssi + " dBm is too weak for reliable OTA; need >= -75 dBm." };
        }
        if (to > 3000) {
          return { passed: false, hint: "Tighten verify timeout to <= 3000 ms (currently " + to + " ms)." };
        }
        return { passed: true, hint: "OTA promoted! Signature valid, self-test green, rollback disarmed." };
      }
    }
  };

  // =========================================================================
  // Part 4: PCB Design and Manufacturing (rob_ch04_l01 .. rob_ch04_l06)
  // =========================================================================

  SIMS.rob_ch04_l01 = {
    slug: "rob_ch04_l01",
    mode: "circuit",
    title: "ESP32 Carrier Power Budget & Thermal Loss",
    subtitle: "Compare 12V to 3.3V LDO heat (4.35 W at 500 mA) against a 90%-efficient buck converter (0.18 W).",
    config: { topology: "power_tree" },
    controls: [
      slider("v_in", "Battery Input (Vin)", 5.0, 24.0, 0.5, "V"),
      slider("i_mcu_ma", "ESP32 Wi-Fi TX Peak", 50, 500, 10, "mA"),
      slider("i_servo_ma", "LEDs / Expansion Peak", 20, 600, 10, "mA"),
      slider("i_sensor_ma", "IMU / CAN / Sensors", 10, 200, 10, "mA"),
      select("reg_type", "Regulator Type", [
        { value: "ldo", label: "Linear LDO" },
        { value: "buck", label: "Switching Buck" }
      ]),
      slider("buck_eff", "Buck Efficiency", 70, 96, 1, "%"),
      slider("c_bulk_uf", "Bulk Input/Output Cap", 1, 220, 1, "uF")
    ],
    faults: [
      fault("ldo_overheat", "Regulator Thermal Shutdown"),
      fault("missing_decoupling", "Missing Rail Decoupling"),
      fault("reverse_polarity", "Reverse Battery Polarity")
    ],
    initialState: {
      v_in: 12.0,
      i_mcu_ma: 240,
      i_servo_ma: 200,
      i_sensor_ma: 60,
      reg_type: "ldo",
      buck_eff: 90,
      c_bulk_uf: 10,
      faults: { ldo_overheat: true }
    },
    challenge: {
      label: "Keep thermal loss <= 1.00 W with bulk cap >= 47 uF and zero faults (use a >= 85% efficient buck).",
      check: function (state) {
        var f = state.faults || {};
        if (f.ldo_overheat || f.missing_decoupling || f.reverse_polarity) {
          return { passed: false, hint: "Clear ldo_overheat, missing_decoupling, and reverse_polarity faults." };
        }
        var vin = num(state.v_in, 12.0);
        var iA = (num(state.i_mcu_ma, 240) + num(state.i_servo_ma, 200) + num(state.i_sensor_ma, 60)) / 1000;
        var vOut = 3.3;
        var reg = String(state.reg_type || "ldo");
        var eff = Math.max(0.5, num(state.buck_eff, 90) / 100);
        var pLoss = reg === "ldo"
          ? Math.max(0, vin - vOut) * iA
          : (vOut * iA) * (1 / eff - 1);
        var cBulk = num(state.c_bulk_uf, 10);
        if (pLoss > 1.00) {
          return { passed: false, hint: "Regulator burns " + pLoss.toFixed(2) + " W (> 1.00 W). Switch to buck converter." };
        }
        if (reg === "buck" && eff < 0.85) {
          return { passed: false, hint: "Raise buck efficiency to >= 85% (currently " + Math.round(eff * 100) + "%)." };
        }
        if (cBulk < 47) {
          return { passed: false, hint: "Bulk capacitance " + cBulk + " uF is low; size >= 47 uF for Wi-Fi bursts." };
        }
        return { passed: true, hint: "Cool rail! Peak " + Math.round(iA * 1000) + " mA, loss " + pLoss.toFixed(2) + " W, bulk " + cBulk + " uF." };
      }
    }
  };

  SIMS.rob_ch04_l02 = {
    slug: "rob_ch04_l02",
    mode: "pcb",
    title: "KiCad Schematic & Zero-Error ERC Check",
    subtitle: "Inspect +3V3 decoupling (100 nF + 10 uF), EN RC reset, PWR_FLAG rails, and test points before layout.",
    config: { focus: "schematic", highlightNet: "+3V3" },
    controls: [
      toggle("layer_fcu", "Show F.Cu Top"),
      toggle("layer_bcu", "Show B.Cu Bottom"),
      toggle("decap_ok", "100 nF + 10 uF Decoupling Fit"),
      select("selected_net", "Highlight Net", PCB_NET_OPTIONS)
    ],
    faults: [
      fault("missing_decap", "Missing MCU Decoupling"),
      fault("short_3v3_gnd", "Short on +3V3 to GND")
    ],
    initialState: {
      layer_fcu: true,
      layer_bcu: true,
      decap_ok: false,
      selected_net: "+3V3",
      faults: { missing_decap: true }
    },
    challenge: {
      label: "Reach zero-error ERC readiness: fit decoupling caps and clear missing_decap and short_3v3_gnd.",
      check: function (state) {
        var f = state.faults || {};
        if (f.missing_decap || f.short_3v3_gnd) {
          return { passed: false, hint: "Clear missing_decap and short_3v3_gnd faults before exporting netlist." };
        }
        if (!state.decap_ok) {
          return { passed: false, hint: "Enable 100 nF + 10 uF Decoupling Fit beside every ESP32 VDD pin." };
        }
        return { passed: true, hint: "ERC clean! Decoupling fitted and +3V3 rail free of shorts." };
      }
    }
  };

  SIMS.rob_ch04_l03 = {
    slug: "rob_ch04_l03",
    mode: "pcb",
    title: "2-Layer PCB Ground Plane & RF Keep-Out",
    subtitle: "Keep B.Cu GND unbroken beneath outgoing tracks, stitch thermal vias, and clear copper under the antenna.",
    config: { focus: "layout", highlightNet: "GND" },
    controls: [
      toggle("layer_fcu", "F.Cu Signals"),
      toggle("layer_bcu", "B.Cu GND Plane"),
      toggle("layer_rf", "RF Keep-Out Zone"),
      toggle("layer_return", "Return Path Overlay"),
      toggle("layer_vias", "Thermal & Stitch Vias"),
      slider("trace_w_mm", "Power Trace Width", 0.15, 2.0, 0.05, "mm"),
      select("selected_net", "Highlight Net", PCB_NET_OPTIONS)
    ],
    faults: [
      fault("rf_pour_violation", "Copper Under PCB Antenna"),
      fault("split_gnd_plane", "Split B.Cu Ground Plane"),
      fault("thin_power_trace", "Undersized Power Trace")
    ],
    initialState: {
      layer_fcu: true,
      layer_bcu: true,
      layer_rf: true,
      layer_return: true,
      layer_vias: true,
      trace_w_mm: 0.25,
      selected_net: "GND",
      faults: { rf_pour_violation: true, split_gnd_plane: true }
    },
    challenge: {
      label: "Pass 2-layer DRC: clear all layout faults, keep GND/RF/vias visible, and widen power trace >= 0.80 mm.",
      check: function (state) {
        var f = state.faults || {};
        if (f.rf_pour_violation || f.split_gnd_plane || f.thin_power_trace) {
          return { passed: false, hint: "Clear rf_pour_violation, split_gnd_plane, and thin_power_trace faults." };
        }
        if (!state.layer_bcu || !state.layer_rf || !state.layer_vias) {
          return { passed: false, hint: "Keep B.Cu GND plane, RF keep-out zone, and stitched vias active." };
        }
        var tw = num(state.trace_w_mm, 0.25);
        if (tw < 0.80) {
          return { passed: false, hint: "Power trace " + tw.toFixed(2) + " mm is thin; widen to >= 0.80 mm (1.0 mm ideal)." };
        }
        return { passed: true, hint: "DRC green! Solid return plane, clear RF keep-out, " + tw.toFixed(2) + " mm trunk." };
      }
    }
  };

  SIMS.rob_ch04_l04 = {
    slug: "rob_ch04_l04",
    mode: "pcb",
    title: "Gerber Export & DFM Fab Check",
    subtitle: "Inspect F.Cu, B.Cu, mask, silkscreen, and drill alignment with >= 0.8 mm +12V trunk before ordering.",
    config: { focus: "fab", highlightNet: "+12V" },
    controls: [
      toggle("layer_fcu", "F.Cu Gerber"),
      toggle("layer_bcu", "B.Cu Gerber"),
      toggle("layer_silk", "F.Silkscreen"),
      toggle("layer_mask", "Solder Mask"),
      toggle("layer_vias", "Excellon Drills"),
      slider("trace_w_mm", "+12V Trunk Width", 0.15, 2.0, 0.05, "mm"),
      select("selected_net", "Highlight Net", PCB_NET_OPTIONS)
    ],
    faults: [
      fault("thin_power_trace", "Power Trace Too Narrow"),
      fault("rf_pour_violation", "Antenna Keep-Out Breach")
    ],
    initialState: {
      layer_fcu: true,
      layer_bcu: true,
      layer_silk: true,
      layer_mask: true,
      layer_vias: true,
      trace_w_mm: 0.20,
      selected_net: "+12V",
      faults: { thin_power_trace: true }
    },
    challenge: {
      label: "Approve Gerbers: keep copper/mask/silk/drills enabled, clear faults, and size +12V trunk >= 0.80 mm.",
      check: function (state) {
        var f = state.faults || {};
        if (f.thin_power_trace || f.rf_pour_violation) {
          return { passed: false, hint: "Clear thin_power_trace and rf_pour_violation before zipping Gerbers." };
        }
        if (!state.layer_fcu || !state.layer_bcu || !state.layer_silk || !state.layer_mask || !state.layer_vias) {
          return { passed: false, hint: "Enable F.Cu, B.Cu, mask, silkscreen, and drill layers for full DFM inspection." };
        }
        var tw = num(state.trace_w_mm, 0.20);
        if (tw < 0.80) {
          return { passed: false, hint: "Widen +12V trace to >= 0.80 mm (currently " + tw.toFixed(2) + " mm)." };
        }
        return { passed: true, hint: "Fab package ready! All Gerber/drill layers checked, +12V = " + tw.toFixed(2) + " mm." };
      }
    }
  };

  SIMS.rob_ch04_l05 = {
    slug: "rob_ch04_l05",
    mode: "pcb",
    title: "Rail-First PCB Bring-Up Checklist",
    subtitle: "Inspect solder joints, verify zero power-OFF shorts, confirm decoupling, and sign off +5V/+3V3 rails.",
    config: { focus: "bringup", highlightNet: "+5V" },
    controls: [
      toggle("decap_ok", "Decoupling Verified"),
      toggle("qc_pass", "Rail-First QC Pass"),
      toggle("layer_fcu", "Show F.Cu"),
      toggle("layer_bcu", "Show B.Cu"),
      select("selected_net", "Highlight Net", PCB_NET_OPTIONS)
    ],
    faults: [
      fault("short_3v3_gnd", "Bridge: +3V3 to GND"),
      fault("cold_solder", "Cold / Dull Solder Joint"),
      fault("missing_decap", "Missing Decoupling Cap")
    ],
    initialState: {
      decap_ok: false,
      qc_pass: false,
      layer_fcu: true,
      layer_bcu: true,
      selected_net: "+5V",
      faults: { short_3v3_gnd: true, cold_solder: true }
    },
    challenge: {
      label: "Clear short, cold-solder, and decap faults, confirm decoupling, and mark Rail-First QC Pass.",
      check: function (state) {
        var f = state.faults || {};
        if (f.short_3v3_gnd || f.cold_solder || f.missing_decap) {
          return { passed: false, hint: "Clear short_3v3_gnd, cold_solder, and missing_decap before powering ON." };
        }
        if (!state.decap_ok) {
          return { passed: false, hint: "Verify decoupling capacitors are soldered cleanly with right polarity." };
        }
        if (!state.qc_pass) {
          return { passed: false, hint: "Mark Rail-First QC Pass once TP_12V, TP_5V, and TP_3V3 read within +-5%." };
        }
        return { passed: true, hint: "SN-001 bring-up passed! Safe to flash blink and run I2C bus scan." };
      }
    }
  };

  SIMS.rob_ch04_l06 = {
    slug: "rob_ch04_l06",
    mode: "pcb",
    title: "Rev A Bodge Rework to Rev B Release",
    subtitle: "Prove errata fixes with Kynar bodge wires on Rev A, then spin a clean Rev B PCB with zero rework.",
    config: { focus: "rework", highlightNet: "PWM_M1", showBodge: true },
    controls: [
      select("rev", "Board Revision", [
        { value: "A", label: "Rev A (Rework)" },
        { value: "B", label: "Rev B (Clean Spin)" }
      ]),
      toggle("decap_ok", "Decoupling Verified"),
      slider("trace_w_mm", "PWM/Power Trace Width", 0.15, 2.0, 0.05, "mm"),
      toggle("layer_fcu", "Show F.Cu"),
      toggle("layer_silk", "Show Rev Silkscreen"),
      select("selected_net", "Highlight Net", PCB_NET_OPTIONS)
    ],
    faults: [
      fault("bodge_wire", "Temporary Bodge Wire"),
      fault("split_gnd_plane", "Split Ground Return"),
      fault("cold_solder", "Rework Cold Joint")
    ],
    initialState: {
      rev: "A",
      decap_ok: true,
      trace_w_mm: 0.40,
      layer_fcu: true,
      layer_silk: true,
      selected_net: "PWM_M1",
      faults: { bodge_wire: true, split_gnd_plane: true }
    },
    challenge: {
      label: "Ship clean Rev B: switch to Rev B, clear all faults, verify decoupling, and widen trace >= 0.80 mm.",
      check: function (state) {
        var f = state.faults || {};
        if (f.bodge_wire || f.split_gnd_plane || f.cold_solder) {
          return { passed: false, hint: "Clear bodge_wire, split_gnd_plane, and cold_solder faults in Rev B." };
        }
        if (String(state.rev || "A") !== "B") {
          return { passed: false, hint: "Bump board revision from Rev A to Rev B after verifying errata." };
        }
        if (!state.decap_ok) {
          return { passed: false, hint: "Keep decoupling verified in the Rev B release checklist." };
        }
        var tw = num(state.trace_w_mm, 0.40);
        if (tw < 0.80) {
          return { passed: false, hint: "Widen trace to >= 0.80 mm (currently " + tw.toFixed(2) + " mm)." };
        }
        return { passed: true, hint: "Rev B released clean! Zero bodge wires, updated silkscreen, trace " + tw.toFixed(2) + " mm." };
      }
    }
  };
})();
