"""Lab r01: Electronics Sizing (LED Resistor, Loaded Divider, RC, MOSFET Loss).

Hand-coding goal: implement all 4 functions using only the Python standard library.
"""

from __future__ import annotations

import math


def led_resistor_ohms(
    v_supply: float,
    v_forward: float,
    i_led_amps: float,
    r_series_min: float = 0.0,
) -> dict[str, float]:
    """Compute exact series resistor value and power dissipation for an LED.

    Rules:
    - Raise ValueError if v_supply <= 0, v_forward < 0, i_led_amps <= 0,
      r_series_min < 0, or v_supply <= v_forward.
    - r_exact_ohms = (v_supply - v_forward) / i_led_amps.
    - r_recommended_ohms = the larger of r_exact_ohms and r_series_min.
    - resistor_power_w is the real loss in the recommended resistor:
      (v_supply - v_forward)^2 / r_recommended_ohms.
    - Return dict with keys:
      'r_exact_ohms', 'r_recommended_ohms', 'resistor_power_w'.
    """
    raise NotImplementedError("TODO: implement led_resistor_ohms")


def loaded_voltage_divider(
    v_in: float,
    r1_ohms: float,
    r2_ohms: float,
    r_load_ohms: float | None = None,
) -> dict[str, float]:
    """Compute unloaded vs loaded output voltage and droop error for a divider.

    Rules:
    - Raise ValueError if r1_ohms <= 0, r2_ohms <= 0, or (r_load_ohms is not None and r_load_ohms <= 0).
    - When r_load_ohms is provided, it sits in parallel with r2_ohms.
    - error_pct is ((v_loaded - v_unloaded) / v_unloaded) * 100.0 (or 0.0 if v_unloaded == 0.0).
    - Return dict with keys: 'v_unloaded', 'v_loaded', 'error_v', 'error_pct'.
    """
    raise NotImplementedError("TODO: implement loaded_voltage_divider")


def rc_step_response(
    v_target: float,
    r_ohms: float,
    c_farads: float,
    t_seconds: float,
    v_initial: float = 0.0,
) -> dict[str, float]:
    """Compute first-order RC time constant tau and capacitor voltage V(t).

    Formula: V(t) = v_target + (v_initial - v_target) * exp(-t / (R * C)).

    Rules:
    - Raise ValueError if r_ohms <= 0, c_farads <= 0, or t_seconds < 0.
    - Also return t_90_pct_s = tau * ln(10) and t_99_pct_s = tau * ln(100).
    - Return dict with keys: 'tau_s', 'v_t', 't_90_pct_s', 't_99_pct_s'.
    """
    raise NotImplementedError("TODO: implement rc_step_response")


def mosfet_conduction_loss(
    current_amps: float,
    rds_on_ohms: float,
    duty_cycle: float = 1.0,
    r_theta_ja_c_per_w: float = 62.5,
    t_ambient_c: float = 25.0,
) -> dict[str, float]:
    """Compute low-side MOSFET conduction loss I^2 * Rds_on * duty_cycle and Tj.

    Rules:
    - Raise ValueError if current_amps < 0, rds_on_ohms < 0,
      not (0.0 <= duty_cycle <= 1.0), or r_theta_ja_c_per_w < 0.
    - v_ds_v = current_amps * rds_on_ohms (drop while the MOSFET is on).
    - t_junction_c = t_ambient_c + p_loss_w * r_theta_ja_c_per_w.
    - Return dict with keys: 'p_loss_w', 'v_ds_v', 't_junction_c'.
    """
    raise NotImplementedError("TODO: implement mosfet_conduction_loss")
