(function () {
  window.NCA_SIMS = window.NCA_SIMS || {};
  var SIMS = window.NCA_SIMS;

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
    solutions: [{r_series:220}],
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
    solutions: [{r_load:1000}],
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
    solutions: [{has_diode:true,faults:{}}],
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
    solutions: [{v_th:1.5,pulldown:true,flyback:true,faults:{}}],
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
    solutions: [{power_on:false,current_limit_ma:200,faults:{}}],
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
    solutions: [{pullup:true,use_isr:true,debounce_ms:40,faults:{}}],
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

  SIMS.rob_ch02_l03 = {
    solutions: [{v_in:1.65,adc_bits:12,pwm_hz:5000,faults:{}}],
    slug: "rob_ch02_l03",
    mode: "digital_bus",
    title: "ADC Quantization & PWM Dimming Bench",
    subtitle: "Compare ideal ADC bins at different reference voltages with an independent 3.3 V PWM output.",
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
      fault("clipping_3v3", "Force input to at least 3.45 V"),
      fault("low_pwm_flicker", "Low-Hz Visible Flicker")
    ],
    initialState: {
      v_in: 3.45,
      adc_bits: 8,
      duty_pct: 50,
      pwm_hz: 100,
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
          return { passed: false, hint: "Raise ADC resolution to 12 bits (currently " + bits + " bits) for 4096 bins." };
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

  SIMS.rob_ch02_l05 = {
    solutions: [{pullup_kohm:2.5,bus_cap_pf:80,faults:{}}],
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
      label: "Meet the 300 ns I2C rise-time limit at 400 kHz with no faults.",
      check: function (state, out) {
        return { passed: state.protocol === "i2c" && state.baud_khz === 400 && out.busOk,
          hint: "Calculated rise with a pull-up: " + out.riseNs.toFixed(1) + " ns. Select 400 kHz I2C, clear faults and reduce resistance or capacitance." };
      }
    }
  };

  SIMS.rob_ch03_l06 = {
    solutions: [{action_btn:4,signed_fw:true,self_test_pass:true,timeout_ms:3000,rssi_dbm:-60,faults:{}}],
    slug: "rob_ch03_l06",
    mode: "digital_bus",
    title: "Dual-Slot A/B OTA Rollback & CI Gate",
    subtitle: "Verify the image signature, then allow 1500 ms for the trial boot self-test before committing the update.",
    config: { submode: "ota_ble_fsm", label: "OTA Rollback & CI Gate" },
    controls: [
      toggle("signed_fw", "Image signature verified"),
      toggle("self_test_pass", "Boot Self-Test Passed"),
      slider("timeout_ms", "Verify Timeout", 500, 6000, 100, "ms"),
      slider("rssi_dbm", "Fleet Wi-Fi RSSI", -95, -35, 1, "dBm"),
      button("action_btn", "Step through OTA phases")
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
      label: "Promote safely: clear faults, enable signature + self-test, RSSI >= -75 dBm, and timeout 1500 to 3000 ms.",
      check: function (state) {
        var f = state.faults || {};
        if (f.bad_signature || f.boot_loop) {
          return { passed: false, hint: "Clear bad_signature and boot_loop faults; roll back broken builds." };
        }
        if (!state.signed_fw) {
          return { passed: false, hint: "Verify the update signature before writing inactive OTA slot." };
        }
        if (!state.self_test_pass) {
          return { passed: false, hint: "Wait for boot self-test (heap, IMU, MQTT) to pass before marking valid." };
        }
        var to = num(state.timeout_ms, 5000);
        var rssi = num(state.rssi_dbm, -82);
        if (rssi < -75) {
          return { passed: false, hint: "RSSI " + rssi + " dBm is too weak for reliable OTA; need >= -75 dBm." };
        }
        if (to < 1500) return { passed: false, hint: "The boot test takes 1500 ms. Increase the timeout." };
        if (to > 3000) {
          return { passed: false, hint: "Tighten verify timeout to <= 3000 ms (currently " + to + " ms)." };
        }
        if (state.action_btn % 5 !== 4) return { passed: false, hint: "Advance through the remaining boot phases." };
        return { passed: true, hint: "OTA promoted! Signature valid, self-test green, rollback disarmed." };
      }
    }
  };

  SIMS.rob_ch04_l01 = {
    solutions: [{reg_type:"buck",c_bulk_uf:47,faults:{}}],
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

  SIMS.rob_ch04_l03 = {
    solutions: [{trace_w_mm:1,faults:{}}],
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

})();

(function () {
  "use strict";
  const { experiment, series, plot, lanes, chain } = window.NcaSimEngine;

  experiment("rob_ch02_l01","Interrupt flag register","An interrupt sets bit 3 in a register that already contains two status flags.",
    [["bit","Bit to clear",0,0,7],["reload","Read updated register",false]],
    [["Observe the interrupt before clearing it.",{reload:true},"Reload the status byte."],
     ["Acknowledge only the interrupt and preserve both flags.",{reload:true,bit:3},"Mask the interrupt bit."]],
    s=>{
      const read=s.reload?13:5, after=read&~(1<<s.bit), binary=n=>n.toString(2).padStart(8,"0");
      return {drawing:chain("8-bit status · bit 0 is on the right",[["Hardware",binary(13)],["Read",binary(read)],["After clear",binary(after)],["FSM",read&8?"HANDLE":"IDLE",!!(read&8)]]),
        readings:{Register:binary(after),Interrupt:!!(read&8)},pass:[read===13,read===13&&after===5]};
    });

  experiment("rob_ch02_l02","Cooperative timer","Poll a 20 ms periodic task while a separate job keeps the loop busy.",
    [["busy","Job duration (ms)",35,5,50,5],["yielding","Slice into 5 ms steps",false]],
    [["Meet all five deadlines.",{busy:10},"Use a poll interval that divides 20."],
     ["Meet all five with a job at least 35 ms long.",{yielding:true},"Yield between slices."]],
    s=>{
      const period=s.yielding?5:s.busy, due=series(5,i=>20*(i+1)), actual=due.map(t=>Math.ceil(t/period)*period);
      const late=Math.max(...actual.map((t,i)=>t-due[i]));
      return {drawing:lanes("First available poll per deadline (ms)",155,[["Due",due.map(t=>[t,t+2,"ok"])],
        ["Polled",actual.map(t=>[t,t+2])],["Job",[[0,s.busy,"warn"]]]]),readings:{"Worst delay":late+" ms"},pass:[!late,!late&&s.busy>=35]};
    });

  experiment("rob_ch02_l04","Coalesced interrupts","A one-bit pending flag retains only the first pulse during each service interval.",
    [["service","ISR duration (µs)",35,2,50],["period","Pulse period (µs)",10,5,30]],
    [["Count all 12 edges.",{service:10},"Finish service before the next edge."],
     ["Keep all edges at 200 kHz.",{service:4,period:5},"Reduce both intervals."]],
    s=>{
      let ready=0,lost=0;
      const pulses=series(12,i=>i*s.period), handled=[];
      pulses.forEach(t=>{
        if(t<ready-s.service){lost++;return;}
        const start=Math.max(t,ready);
        ready=start+s.service;
        handled.push([start,ready,"ok"]);
      });
      return {drawing:lanes("Interrupt service timeline (µs)",Math.max(ready,11*s.period+2),[["Rising edges",pulses.map(t=>[t,t+1])],["ISR",handled]]),
        readings:{Lost:lost,Handled:handled.length},pass:[!lost,!lost&&s.period===5]};
    });

  experiment("rob_ch02_l06","Lost radio link","Heartbeats arrive every 80 ms until 240 ms. Reconnect at 600 ms with a stale motion command.",
    [["timeout","Dead-man timeout (ms)",400,40,450,10],["fresh","Require a fresh command",false]],
    [["Stop within 150 ms of loss without false trips.",{timeout:120},"Allow more than one heartbeat interval."],
     ["Also prevent automatic motion on reconnect.",{timeout:120,fresh:true},"Discard the cached command."]],
    s=>{
      const stop=Math.min(600,240+s.timeout),ok=s.timeout>80&&stop<=390;
      return {drawing:lanes("Milliseconds · red is uncommanded motion",720,[["Heartbeat",[0,80,160,240,600].map(t=>[t,t+5])],
        ["Motor enabled",[...series(4,i=>[80*i,80*i+Math.min(i===3?360:80,s.timeout),"ok"]),...s.fresh?[]:[[600,720,"err"]]]]]),
        readings:{"First stop":(s.timeout<=80?s.timeout:stop)+" ms",Restart:!s.fresh},pass:[ok,ok&&s.fresh]};
    });

  experiment("rob_ch03_l01","Preemption timeline","A 3 ms control job wakes at t = 5 ms while logging owns the core.",
    [["work","Logging work (ms)",16,5,20],["priority","Higher control priority",false]],
    [["Complete control by 10 ms.",{work:6},"Shorten the blocking job."],
     ["Keep 16 ms of logging and finish control at 8 ms.",{priority:true},"Preempt the logger."]],
    s=>{
      const start=s.priority?5:s.work;
      return {drawing:lanes("Single CPU schedule (ms)",24,[["Logger",s.priority?[[0,5],[8,s.work+3]]:[[0,s.work]]],
        ["Control",[[start,start+3,"ok"]]],["Waiting",[[5,start,"warn"]]]]),readings:{Finish:start+3+" ms",Jitter:start-5+" ms"},
        pass:[start<=7,start===5&&s.work>=16]};
    });

  experiment("rob_ch03_l02","Bounded queue under inversion","A lock holder needs 4 ms. Medium priority work adds 12 ms unless the holder inherits priority. One item arrives every 2 ms.",
    [["slots","Queue slots",1,1,10],["inherit","Priority inheritance",false]],
    [["Prevent overflow.",{slots:8},"Buffer arrivals while the consumer waits."],
     ["Prevent overflow with only two slots.",{slots:2,inherit:true},"Bound the lock wait."]],
    s=>{
      const wait=s.inherit?4:16, lost=Math.max(0,wait/2-s.slots);
      return {drawing:plot("Queued items · orange capacity · green arrivals","Wait (ms)",series(wait+1,i=>[i,Math.min(s.slots,i>>1)]),s.slots,series(wait+1,i=>[i,i>>1])),
        readings:{Dropped:lost,Wait:wait+" ms"},pass:[!lost,!lost&&s.slots===2]};
    });

  experiment("rob_ch03_l03","Watchdog supervisor","Healthy checks arrive every 60 ms. The drive task hangs just after its check at 120 ms.",
    [["timeout","Watchdog period (ms)",220,20,250,10],["all","Require every task",false]],
    [["Detect the hang without an early reset.",{all:true},"Require both heartbeats and allow more than 60 ms."],
     ["Trip within 100 ms of the hang.",{all:true,timeout:90},"Lower the period."]],
    s=>{
      const trip=s.timeout<=60?s.timeout:s.all?120+s.timeout:null, pulses=n=>series(n,i=>[i*60,i*60+5]);
      return {drawing:lanes("Heartbeat log (ms) · red marks watchdog expiry",410,[["Drive",pulses(3)],["Logger",pulses(7)],["Expiry",trip?[[trip,trip+6,"err"]]:[]]]),
        readings:{Expiry:trip?trip+" ms":"Never"},pass:[trip>120,trip>120&&trip<=220]};
    });

  experiment("rob_ch03_l04","CAN arbitration and Modbus integrity","Compare standard data frame IDs on CAN, then independently verify a Modbus RTU read request.",
    [["id","Alarm identifier",400,1,511],["flip","Flip a received data bit",true]],
    [["Win arbitration against ID 256.",{id:100},"Dominant zero wins at the first difference."],
     ["Also deliver a frame that passes its CRC.",{id:32,flip:false},"Remove line corruption."]],
    s=>{
      function crc(bytes){
        let c=65535;
        for(const b of bytes){
          c^=b;
          for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xa001:0);
        }
        return c;
      }
      const bytes=[1,3,0,0,0,10], sent=crc(bytes);
      if(s.flip)bytes[5]^=1;
      const recv=crc(bytes),bits=n=>series(11,i=>[i,i+.95,n&(1<<(10-i))?"warn":"sig"]);
      return {drawing:lanes("CAN identifier bits · blue dominant 0, orange recessive 1",11,[["Alarm",bits(s.id)],["Peer",bits(256)],["On bus",bits(Math.min(s.id,256))]]),
        readings:{Winner:s.id===256?"ID tie":s.id<256?"Alarm":"Peer","Sent CRC":sent.toString(16),"Computed CRC":recv.toString(16)},pass:[s.id<256,s.id<256&&sent===recv]};
    });

  experiment("rob_ch03_l05","UART logic analyzer","Decode an 8N1 byte sent at 9600 baud, sampling at data bit centers.",
    [["baud","Receiver baud",7200,6000,12000,100],["byte","Transmitted byte",85,0,255]],
    [["Decode 0x55 with a valid stop bit.",{baud:9600},"Match transmitter timing."],
     ["Decode 0xA5 with a valid stop bit.",{baud:9600,byte:165},"Set the payload to 165."]],
    s=>{
      const bits=[0,...series(8,i=>s.byte>>i&1),1], times=series(9,i=>(i+1.5)*9600/s.baud);
      const sampled=times.map(t=>bits[Math.floor(t)]??1), decoded=sampled.slice(0,8).reduce((n,b,i)=>n+(b<<i),0);
      return {drawing:lanes("Bit periods · blue high, orange low, green sample",16,[["TX",bits.map((b,i)=>[i,i+.98,b?"sig":"warn"])],["RX",times.map(t=>[t,t+.09,"ok"])]]),
        readings:{Decoded:"0x"+decoded.toString(16),Stop:sampled[8]},pass:[85,165].map(n=>decoded===n&&s.byte===n&&sampled[8]===1)};
    });

  experiment("rob_ch04_l02","Schematic rule check","Check a 3.3 V input for a floating net or opposing push-pull drivers.",
    [["drivers","Connected outputs",0,0,2],["pull","Add a 10 kΩ pull-down",false]],
    [["Define the idle state without an active output.",{pull:true},"Bias the floating input."],
     ["Drive high with one output and retain a default low on disconnect.",{pull:true,drivers:1},"Avoid bus contention."]],
    s=>{
      const state=["Floating","High","Conflict"][s.drivers], v=!s.drivers&&s.pull?"Low":state;
      return {drawing:chain("Net CTRL · second output drives low",[["Outputs",s.drivers,s.drivers<2],["Bias",s.pull?"10 kΩ":"Open"],["Input",v,v==="High"||v==="Low"]]),
        readings:{Level:v,"Pull current":s.pull&&s.drivers===1?"330 µA":"0 or unresolved"},pass:[v==="Low",v==="High"&&s.pull]};
    });

  experiment("rob_ch04_l04","Copper trace sizing","Estimate DC loss along 100 mm of copper at 2 A using resistivity 0.0172 Ω mm²/m.",
    [["width","Width (mm)",.2,.1,3,.1],["thick","Use 70 µm copper",false]],
    [["Get below 100 mV drop.",{width:1.2},"Widen the trace."],
     ["Stay below 60 mV with at most 1 mm width.",{width:1,thick:true},"Increase copper thickness."]],
    (s,k)=>{
      const t=s.thick?.07:.035, mv=3.44/(s.width*t);
      return {drawing:k.txt(24,32,"Copper cross section · thickness magnified vertically")+k.rect(55,190-1600*t,s.width*200,t*1600,{fill:k.pal.warn})+k.rect(40,190,640,40),
        readings:{Drop:mv.toFixed(1)+" mV",Loss:(2*mv).toFixed(1)+" mW"},pass:[mv<100,mv<60&&s.width<=1]};
    });

  experiment("rob_ch04_l05","Current-limited bring-up","Set a simulated 3.3 V supply for a 33 Ω board with a selectable parallel short.",
    [["limit","Current limit (mA)",500,20,500,10],["short","Parallel 1 Ω fault",true]],
    [["Limit short-circuit current to 150 mA or less.",{limit:120},"Leave the short installed and lower the limit."],
     ["Restore 3.3 V with the same protective ceiling.",{limit:120,short:false},"Remove the short and allow the normal 100 mA load."]],
    s=>{
      const r=33/(s.short?34:1),v=Math.min(3.3,r*s.limit/1000);
      return {drawing:plot("Rail voltage (V) against current limit","mA",[[0,0],[3300/r,3.3],[3500,3.3]],v),
        readings:{Rail:v.toFixed(3)+" V",Current:(1000*v/r).toFixed(1)+" mA"},pass:[s.short&&s.limit<=150,v>=3.3&&s.limit<=150]};
    });

  experiment("rob_ch04_l06","Rework a broken net","Compare a temporary jumper with a repaired copper connection at 1 A.",
    [["length","Jumper length (cm)",40,5,50],["repair","Restore 5 mΩ pad",false]],
    [["Keep jumper loss below 20 mW at 1 mΩ/cm.",{length:12},"Shorten the bypass."],
     ["Remove the bypass and get below 10 mW.",{repair:true},"Restore the pad."]],
    (s,k)=>{
      const loss=s.repair?5:s.length;
      return {drawing:k.txt(30,30,"Board revision · orange jumper, green repaired pad")+k.rect(60,60,600,180)
        +k.line(80,200,300,200)+k.line(420,200,640,200)+k.path(s.repair?"M300 200 H420":"M300 200 v-"+s.length*2+" h120 V200",{stroke:s.repair?k.pal.ok:k.pal.warn,"stroke-width":5}),
        readings:{Loss:loss+" mW",Drop:loss+" mV"},pass:[!s.repair&&loss<20,s.repair&&loss<10]};
    });


  function followUp(key, label, patch, test, hint) {
    const preset = window.NCA_SIMS[key];
    preset.missions = [preset.challenge, { label, check: (s, o) => ({
      passed: test(s, o), hint: o.meters[0].k + " = " + o.meters[0].v + ". " + hint
    }) }];
    preset.solutions.push(Object.assign({}, preset.solutions[0], patch));
  }

  followUp("rob_ch01_l01", "Run the LED at 9 to 11 mA on 3.3 V.", {v_sup:3.3,r_series:130},
    (s,o)=>s.v_sup===3.3&&o.data.iMa>=9&&o.data.iMa<=11, "Set the lower rail and size the resistor for the remaining voltage.");
  followUp("rob_ch01_l02", "Hold 3.2 to 3.4 V with a connected 100 kΩ load.", {r_load:100,r1:2,r2:4},
    (s,o)=>s.r_load===100&&o.data.loadOn&&o.data.vOut>=3.2&&o.data.vOut<=3.4, "Reduce both divider resistances at the same ratio.");
  followUp("rob_ch01_l03", "Halve the time constant to 0.5 s and retain the flyback clamp.", {c_uf:50},
    (s,o)=>Math.abs(o.data.tauS-.5)<.001&&o.data.ind&&o.data.hasDiode, "Reduce capacitance and clear clamp faults.");
  followUp("rob_ch01_l04", "Deliver at least 1.8 A average with gate current below 10 mA and both protections.", {duty_pct:100,r_gate:470},
    (s,o)=>o.data.iAvg>=1.8&&o.data.iGateMa<10&&o.data.fly&&o.data.pulldown, "Increase duty and gate resistance.");
  followUp("rob_ch01_l05", "Measure a live 3.3 V rail in parallel with the correct jack.", {v_sup:3.3,power_on:true,meter_mode:"DCV"},
    (s,o)=>o.data.mode==="DCV"&&!o.data.wrongJack&&Math.abs(o.data.vRail-3.3)<.01, "Switch to DCV before powering on.");
  followUp("rob_ch01_l06", "Count one event with 25 ms of bounce and a debounce window no longer than 30 ms.", {bounce_ms:25,debounce_ms:30},
    (s,o)=>s.bounce_ms===25&&s.debounce_ms>=25&&s.debounce_ms<=30&&s.pullup&&!s.faults.floating_pin&&o.cleanEdges===1, "Set the window just above the chatter duration.");
  followUp("rob_ch02_l03", "Produce the maximum 8-bit code without clipping.", {adc_bits:8,v_in:3.3},
    (s,o)=>s.adc_bits===8&&o.code===255&&!o.clipped, "Match the input to the reference.");
  followUp("rob_ch02_l05", "Hold I2C rise time below 200 ns at 400 kHz.", {pullup_kohm:1.5},
    (s,o)=>s.protocol==="i2c"&&s.baud_khz===400&&o.busOk&&o.riseNs<200, "Lower the pull-up resistance or line capacitance.");
  followUp("rob_ch03_l06", "Roll back a signed candidate that fails its self-test on a strong link.", {self_test_pass:false},
    (s,o)=>s.signed_fw&&!s.self_test_pass&&s.rssi_dbm>=-65&&o.activeState==="ROLLBACK", "Keep the link strong, fail the health check and step through the boot phases.");
  followUp("rob_ch04_l01", "Keep the buck rail online with less than 50 mV of transient dip at 500 mA.", {c_bulk_uf:150},
    (s,o)=>s.reg_type==="buck"&&o.data.railOk&&Math.abs(o.data.iA-.5)<.001&&o.data.dipMv<50, "Increase bulk capacitance.");
  followUp("rob_ch04_l03", "Pass every layout check at a power width below 0.9 mm.", {trace_w_mm:.85},
    (s,o)=>!o.data.drcCount&&o.data.traceW<.9, "Clear the faults and stay above the 2 A width requirement.");
})();
