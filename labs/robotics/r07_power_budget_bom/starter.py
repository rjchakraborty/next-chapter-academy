"""Lab r07: Multi-Rail Power Budget & Thermal Dissipation Check.

Hand-coding goal: implement all 3 functions using only the Python standard library.
"""

from __future__ import annotations

from typing import Any


def recommend_regulator(
    v_in: float,
    v_out: float,
    i_peak_a: float,
    efficiency: float = 0.88,
    max_ldo_loss_w: float = 0.5,
) -> str:
    """Return 'ldo' if linear dissipation (v_in - v_out) * i_peak_a is <= max_ldo_loss_w, else 'buck'.

    Raise ValueError if v_in < v_out, v_out <= 0, i_peak_a < 0,
    not (0 < efficiency <= 1.0), or max_ldo_loss_w < 0.
    """
    raise NotImplementedError("TODO: implement recommend_regulator")


def summarize_rail_budget(
    rail_name: str,
    v_in: float,
    v_out: float,
    loads: list[dict[str, Any]],
    regulator_type: str,
    rated_current_a: float,
    surge_margin: float = 1.25,
    efficiency: float = 0.85,
    r_theta_ja: float = 50.0,
    t_ambient_c: float = 25.0,
    t_junction_max_c: float = 125.0,
) -> dict[str, Any]:
    """Compute current budget, surge-adjusted margin, thermal loss, and pass/fail verdict.

    Each load dict contains: {'name': str, 'typical_a': float, 'peak_a': float}
    and optional 'qty': int (default 1).

    Raise ValueError if loads is empty, any load has typical_a < 0 or peak_a < typical_a,
    regulator_type is not 'ldo' or 'buck', v_out <= 0, v_in < v_out,
    or efficiency is not in (0, 1].

    i_required_a = i_peak_total_a * surge_margin.

    Thermal model at peak current (all loss is assumed to heat the regulator):
    - 'ldo': p_loss_peak_w = (v_in - v_out) * i_peak_total_a, i_in_peak_a = i_peak_total_a
    - 'buck': p_in_peak_w = (v_out * i_peak_total_a) / efficiency,
              p_loss_peak_w = p_in_peak_w - (v_out * i_peak_total_a),
              i_in_peak_a = p_in_peak_w / v_in
    - t_junction_peak_c = t_ambient_c + p_loss_peak_w * r_theta_ja

    Verdict:
    - current_ok = (i_peak_total_a * surge_margin) <= rated_current_a
    - thermal_ok = t_junction_peak_c <= t_junction_max_c
    - reasons includes 'OVER_CURRENT_MARGIN' and/or 'OVER_TEMP' when failing.

    Return dict with keys:
      'rail_name', 'regulator_type', 'i_typical_total_a', 'i_peak_total_a',
      'i_required_a', 'i_in_peak_a', 'p_out_typical_w', 'p_out_peak_w',
      'p_loss_peak_w', 't_junction_peak_c', 'current_ok', 'thermal_ok',
      'passed', 'reasons'.
    """
    raise NotImplementedError("TODO: implement summarize_rail_budget")


def evaluate_power_system(rails: list[dict[str, Any]]) -> dict[str, Any]:
    """Evaluate a list of rail spec dicts and roll up system-level status.

    Each dict holds the keyword arguments for summarize_rail_budget.
    failed_rails lists rail names. total_typical_power_w sums p_out_typical_w and
    total_peak_loss_w sums p_loss_peak_w.

    Raise ValueError if rails is empty.
    Return dict with keys:
      'rails', 'all_passed', 'failed_rails', 'total_typical_power_w', 'total_peak_loss_w'.
    """
    raise NotImplementedError("TODO: implement evaluate_power_system")
