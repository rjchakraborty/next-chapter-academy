"""Deterministic tests for Lab r07: Multi-Rail Power Budget & Thermal Check."""

from __future__ import annotations

import math

import pytest

from starter import (
    evaluate_power_system,
    recommend_regulator,
    summarize_rail_budget,
)


def test_recommend_regulator_ldo_vs_buck():
    assert recommend_regulator(5.0, 3.3, 0.2) == "ldo"
    assert recommend_regulator(12.0, 3.3, 0.5) == "buck"
    # Exactly on threshold selects ldo.
    assert recommend_regulator(5.0, 3.0, 0.25, max_ldo_loss_w=0.5) == "ldo"
    with pytest.raises(ValueError):
        recommend_regulator(3.3, 5.0, 0.1)


def test_summarize_rail_budget_ldo_over_temp():
    res = summarize_rail_budget(
        rail_name="3v3_logic",
        v_in=12.0,
        v_out=3.3,
        loads=[{"name": "mcu", "typical_a": 0.15, "peak_a": 0.30}],
        regulator_type="ldo",
        rated_current_a=1.0,
        surge_margin=1.25,
        r_theta_ja=55.0,
        t_ambient_c=25.0,
        t_junction_max_c=125.0,
    )
    assert math.isclose(res["p_loss_peak_w"], (12.0 - 3.3) * 0.30, rel_tol=1e-6)
    assert math.isclose(res["t_junction_peak_c"], 25.0 + 2.61 * 55.0, rel_tol=1e-6)
    assert res["current_ok"] is True
    assert res["thermal_ok"] is False
    assert res["passed"] is False
    assert res["reasons"] == ["OVER_TEMP"]


def test_summarize_rail_budget_buck_passes():
    res = summarize_rail_budget(
        rail_name="5v_servos",
        v_in=12.0,
        v_out=5.0,
        loads=[{"name": "servo", "typical_a": 0.4, "peak_a": 1.0, "qty": 2}],
        regulator_type="buck",
        rated_current_a=3.0,
        surge_margin=1.25,
        efficiency=0.90,
        r_theta_ja=40.0,
        t_ambient_c=30.0,
    )
    assert math.isclose(res["i_peak_total_a"], 2.0, rel_tol=1e-6)
    assert math.isclose(res["i_required_a"], 2.5, rel_tol=1e-6)
    assert math.isclose(res["p_out_peak_w"], 10.0, rel_tol=1e-6)
    assert math.isclose(res["p_loss_peak_w"], 10.0 / 0.90 - 10.0, rel_tol=1e-6)
    assert math.isclose(res["i_in_peak_a"], (10.0 / 0.90) / 12.0, rel_tol=1e-6)
    assert res["passed"] is True
    assert res["reasons"] == []


def test_summarize_rail_budget_stall_surge_fails_current():
    res = summarize_rail_budget(
        rail_name="6v_drive",
        v_in=12.0,
        v_out=6.0,
        loads=[{"name": "motor", "typical_a": 0.5, "peak_a": 2.1}],
        regulator_type="buck",
        rated_current_a=2.5,
        surge_margin=1.25,
        efficiency=0.92,
    )
    assert math.isclose(res["i_required_a"], 2.625, rel_tol=1e-6)
    assert res["current_ok"] is False
    assert "OVER_CURRENT_MARGIN" in res["reasons"]


def test_summarize_rail_budget_validation_errors():
    with pytest.raises(ValueError):
        summarize_rail_budget("bad", 5.0, 3.3, [], "ldo", 1.0)
    with pytest.raises(ValueError):
        summarize_rail_budget(
            "bad",
            5.0,
            3.3,
            [{"name": "m", "typical_a": 0.5, "peak_a": 0.2}],
            "ldo",
            1.0,
        )
    with pytest.raises(ValueError):
        summarize_rail_budget(
            "bad",
            5.0,
            3.3,
            [{"name": "m", "typical_a": 0.1, "peak_a": 0.2}],
            "boost",
            1.0,
        )


def test_evaluate_power_system_rollup():
    system = evaluate_power_system(
        [
            {
                "rail_name": "3v3_mcu",
                "v_in": 5.0,
                "v_out": 3.3,
                "loads": [{"name": "esp32", "typical_a": 0.1, "peak_a": 0.3}],
                "regulator_type": "ldo",
                "rated_current_a": 0.8,
                "surge_margin": 1.25,
                "r_theta_ja": 50.0,
            },
            {
                "rail_name": "5v_aux",
                "v_in": 12.0,
                "v_out": 5.0,
                "loads": [{"name": "lidar", "typical_a": 0.5, "peak_a": 1.2}],
                "regulator_type": "buck",
                "rated_current_a": 1.4,
                "surge_margin": 1.25,
                "efficiency": 0.88,
            },
        ]
    )
    assert system["all_passed"] is False
    assert system["failed_rails"] == ["5v_aux"]
    assert math.isclose(system["total_typical_power_w"], 0.33 + 2.5, rel_tol=1e-6)
    with pytest.raises(ValueError):
        evaluate_power_system([])
