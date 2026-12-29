"""Deterministic tests for Lab r01: Electronics Sizing."""

from __future__ import annotations

import math

import pytest

from starter import (
    led_resistor_ohms,
    loaded_voltage_divider,
    mosfet_conduction_loss,
    rc_step_response,
)


def test_led_resistor_nominal_5v_red_led():
    res = led_resistor_ohms(5.0, 2.0, 0.015)
    assert math.isclose(res["r_exact_ohms"], 200.0, rel_tol=1e-6)
    assert math.isclose(res["r_recommended_ohms"], 200.0, rel_tol=1e-6)
    assert math.isclose(res["resistor_power_w"], 0.045, rel_tol=1e-6)


def test_led_resistor_respects_min_series_floor_and_errors():
    res = led_resistor_ohms(5.0, 2.0, 0.020, r_series_min=220.0)
    assert math.isclose(res["r_exact_ohms"], 150.0, rel_tol=1e-6)
    assert math.isclose(res["r_recommended_ohms"], 220.0, rel_tol=1e-6)
    assert math.isclose(res["resistor_power_w"], 9.0 / 220.0, rel_tol=1e-6)
    with pytest.raises(ValueError):
        led_resistor_ohms(3.0, 3.3, 0.010)
    with pytest.raises(ValueError):
        led_resistor_ohms(5.0, 2.0, 0.0)


def test_loaded_voltage_divider_unloaded_vs_loaded():
    unloaded = loaded_voltage_divider(5.0, 10_000.0, 10_000.0)
    assert math.isclose(unloaded["v_unloaded"], 2.5, rel_tol=1e-6)
    assert math.isclose(unloaded["v_loaded"], 2.5, rel_tol=1e-6)
    assert math.isclose(unloaded["error_pct"], 0.0, abs_tol=1e-9)

    loaded = loaded_voltage_divider(5.0, 10_000.0, 10_000.0, r_load_ohms=10_000.0)
    assert math.isclose(loaded["v_loaded"], 5.0 / 3.0, rel_tol=1e-6)
    assert math.isclose(loaded["error_v"], 5.0 / 3.0 - 2.5, rel_tol=1e-6)
    assert math.isclose(loaded["error_pct"], -100.0 / 3.0, rel_tol=1e-6)


def test_loaded_voltage_divider_zero_input_and_invalid_resistor():
    zero_in = loaded_voltage_divider(0.0, 1000.0, 2000.0, r_load_ohms=5000.0)
    assert zero_in["error_pct"] == 0.0
    with pytest.raises(ValueError):
        loaded_voltage_divider(5.0, 0.0, 1000.0)
    with pytest.raises(ValueError):
        loaded_voltage_divider(5.0, 1000.0, 1000.0, r_load_ohms=-10.0)


def test_rc_step_response_charging_and_discharging():
    res = rc_step_response(3.3, 10_000.0, 1e-6, t_seconds=0.010)
    assert math.isclose(res["tau_s"], 0.010, rel_tol=1e-6)
    assert math.isclose(res["v_t"], 3.3 * (1.0 - math.exp(-1.0)), rel_tol=1e-6)
    assert math.isclose(res["t_90_pct_s"], 0.010 * math.log(10.0), rel_tol=1e-6)
    assert math.isclose(res["t_99_pct_s"], 0.010 * math.log(100.0), rel_tol=1e-6)

    discharge = rc_step_response(0.0, 1000.0, 1e-3, t_seconds=1.0, v_initial=5.0)
    assert math.isclose(discharge["v_t"], 5.0 * math.exp(-1.0), rel_tol=1e-6)


def test_rc_step_response_boundary_and_invalid():
    at_zero = rc_step_response(5.0, 1000.0, 1e-6, t_seconds=0.0, v_initial=1.2)
    assert math.isclose(at_zero["v_t"], 1.2, rel_tol=1e-9)
    with pytest.raises(ValueError):
        rc_step_response(5.0, 1000.0, 0.0, t_seconds=0.01)
    with pytest.raises(ValueError):
        rc_step_response(5.0, 1000.0, 1e-6, t_seconds=-0.001)


def test_mosfet_conduction_loss_and_guards():
    res = mosfet_conduction_loss(4.0, 0.025, duty_cycle=0.5, r_theta_ja_c_per_w=50.0, t_ambient_c=30.0)
    assert math.isclose(res["v_ds_v"], 0.1, rel_tol=1e-6)
    assert math.isclose(res["p_loss_w"], 0.2, rel_tol=1e-6)
    assert math.isclose(res["t_junction_c"], 40.0, rel_tol=1e-6)

    zero_duty = mosfet_conduction_loss(4.0, 0.025, duty_cycle=0.0)
    assert zero_duty["p_loss_w"] == 0.0
    with pytest.raises(ValueError):
        mosfet_conduction_loss(4.0, 0.025, duty_cycle=1.2)
    with pytest.raises(ValueError):
        mosfet_conduction_loss(-1.0, 0.025)
