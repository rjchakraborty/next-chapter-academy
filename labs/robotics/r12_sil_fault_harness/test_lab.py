"""Deterministic tests for Lab r12: SIL Fault-Injection Harness & CI Comparator."""

from __future__ import annotations

import pytest

from starter import LatencyRingBuffer, compare_sil_regression, run_sil_closed_loop


def test_latency_ring_buffer_zero_and_fixed_delay():
    buf0 = LatencyRingBuffer(0)
    assert buf0.push(1.5) == 1.5
    assert buf0.push(2.5) == 2.5

    buf2 = LatencyRingBuffer(2)
    assert buf2.push(10.0) is None
    assert buf2.push(20.0) is None
    assert buf2.push(30.0) == 10.0
    assert buf2.push(40.0) == 20.0
    with pytest.raises(ValueError):
        LatencyRingBuffer(-1)


def test_sil_negative_setpoint_direction():
    res = run_sil_closed_loop(setpoint=-1.0, steps=60, dt_s=0.1, kp=2.0, max_u=1.0, initial_pos=0.0)
    assert res["final_pos"] < -0.999
    assert res["final_error"] < 1e-3
    assert res["max_overshoot"] == pytest.approx(0.0, abs=1e-9)


def test_sil_nominal_converges_without_overshoot():
    res = run_sil_closed_loop(setpoint=1.0, steps=60, dt_s=0.1, kp=2.0, max_u=1.0)
    assert res["final_error"] < 1e-3
    assert res["max_overshoot"] == pytest.approx(0.0, abs=1e-9)
    assert res["dropped_count"] == 0
    assert len(res["trajectory"]) == 60


def test_sil_delay_induces_overshoot_and_dropouts_tracked():
    nominal = run_sil_closed_loop(setpoint=1.0, steps=80, dt_s=0.1, kp=2.5, max_u=2.0, delay_steps=0)
    delayed = run_sil_closed_loop(
        setpoint=1.0,
        steps=80,
        dt_s=0.1,
        kp=2.5,
        max_u=2.0,
        delay_steps=4,
        dropout_steps={10, 11, 12},
    )
    assert delayed["dropped_count"] == 3
    assert delayed["max_overshoot"] > nominal["max_overshoot"]


def test_sil_clamps_output_and_holds_last_measurement_on_dropout():
    clamped = run_sil_closed_loop(setpoint=1.0, steps=2, dt_s=0.1, kp=20.0, max_u=1.0)
    assert clamped["trajectory"] == pytest.approx([0.1, 0.2])

    # Step 2 is dropped but still enters the latency buffer, so step 3 sees pos_2 = 0.1.
    held = run_sil_closed_loop(setpoint=1.0, steps=4, dt_s=0.1, kp=1.0, max_u=10.0, delay_steps=1, dropout_steps={2})
    assert held["trajectory"] == pytest.approx([0.0, 0.1, 0.2, 0.29])


def test_sil_invalid_params_raise():
    with pytest.raises(ValueError):
        run_sil_closed_loop(1.0, steps=0, dt_s=0.1, kp=1.0, max_u=1.0)
    with pytest.raises(ValueError):
        run_sil_closed_loop(1.0, steps=10, dt_s=0.0, kp=1.0, max_u=1.0)
    with pytest.raises(ValueError):
        run_sil_closed_loop(1.0, steps=10, dt_s=0.1, kp=1.0, max_u=-0.5)


def test_compare_sil_regression_pass_and_fail_reasons():
    base = {"final_error": 0.01, "max_overshoot": 0.02}
    ok = compare_sil_regression(base, {"final_error": 0.03, "max_overshoot": 0.05})
    assert ok["passed"] is True
    assert ok["reasons"] == []

    bad = compare_sil_regression(
        base,
        {"final_error": 0.20, "max_overshoot": 0.15},
        max_final_error_delta=0.05,
        max_overshoot_delta=0.05,
        max_error_limit=0.10,
    )
    assert bad["passed"] is False
    assert bad["reasons"] == ["FINAL_ERROR_REGRESSION", "OVERSHOOT_REGRESSION", "FINAL_ERROR_LIMIT"]
    with pytest.raises(ValueError):
        compare_sil_regression(base, base, max_final_error_delta=-0.01)
