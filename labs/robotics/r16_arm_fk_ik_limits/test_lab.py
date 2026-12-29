"""Deterministic tests for Lab r16: 2-DOF Planar Arm FK/IK & Joint Limits."""

from __future__ import annotations

import math

import pytest

from starter import (
    check_joint_limits,
    forward_kinematics_2dof,
    inverse_kinematics_2dof,
    solve_safe_ik_2dof,
)


def test_fk_nominal_and_right_angle():
    res = forward_kinematics_2dof(1.0, 0.5, 0.0, math.pi / 2.0)
    assert math.isclose(res["elbow"][0], 1.0, abs_tol=1e-9)
    assert math.isclose(res["elbow"][1], 0.0, abs_tol=1e-9)
    assert math.isclose(res["end_effector"][0], 1.0, abs_tol=1e-9)
    assert math.isclose(res["end_effector"][1], 0.5, abs_tol=1e-9)


def test_ik_elbow_down_and_up_match_fk():
    l1, l2 = 1.2, 0.8
    target = (1.1, 0.7)
    t_down = inverse_kinematics_2dof(l1, l2, target[0], target[1], elbow="down")
    t_up = inverse_kinematics_2dof(l1, l2, target[0], target[1], elbow="up")
    assert t_down[1] > 0.0
    assert t_up[1] < 0.0
    for angles in (t_down, t_up):
        ee = forward_kinematics_2dof(l1, l2, angles[0], angles[1])["end_effector"]
        assert math.isclose(ee[0], target[0], abs_tol=1e-6)
        assert math.isclose(ee[1], target[1], abs_tol=1e-6)


def test_ik_full_extension_and_unreachable_errors():
    t1, t2 = inverse_kinematics_2dof(1.0, 0.5, 1.5, 0.0)
    assert math.isclose(t1, 0.0, abs_tol=1e-6)
    assert math.isclose(t2, 0.0, abs_tol=1e-6)

    # Full reach where rounding makes cos(theta2) 1.0000000000000009.
    t1, t2 = inverse_kinematics_2dof(1.0, 0.1, 1.1, 0.0)
    assert math.isclose(t1, 0.0, abs_tol=1e-6)
    assert math.isclose(t2, 0.0, abs_tol=1e-6)

    with pytest.raises(ValueError):
        inverse_kinematics_2dof(1.0, 0.5, 1.6, 0.0)
    with pytest.raises(ValueError):
        inverse_kinematics_2dof(1.0, 0.5, 0.2, 0.0)  # inside |l1 - l2|
    with pytest.raises(ValueError):
        inverse_kinematics_2dof(1.0, 1.0, 0.0, 0.0)  # singular origin


def test_check_joint_limits_reports_and_clamps():
    ok = check_joint_limits(0.2, -0.3, (-1.0, 1.0), (-1.5, 1.5))
    assert ok["within_limits"] is True
    assert ok["violations"] == []

    bad = check_joint_limits(1.5, -2.0, (-1.0, 1.0), (-1.5, 1.5))
    assert bad["within_limits"] is False
    assert bad["clamped"] == (1.0, -1.5)
    assert bad["violations"] == ["joint1_high", "joint2_low"]


def test_solve_safe_ik_falls_back_to_alternate_elbow():
    res = solve_safe_ik_2dof(
        1.0,
        1.0,
        1.0,
        0.5,
        limits1=(-math.pi, math.pi),
        limits2=(-math.pi, 0.0),  # only elbow-up allowed
        preferred_elbow="down",
    )
    assert res["reachable"] is True
    assert res["within_limits"] is True
    assert res["elbow"] == "up"
    assert res["reason"] == "OK"


def test_solve_safe_ik_reports_joint_limit_and_unreachable():
    limited = solve_safe_ik_2dof(1.0, 1.0, 1.0, 0.5, limits1=(-0.1, 0.1), limits2=(-0.1, 0.1))
    assert limited["reachable"] is True
    assert limited["within_limits"] is False
    assert limited["reason"] == "JOINT_LIMIT"

    unreach = solve_safe_ik_2dof(1.0, 1.0, 3.0, 0.0, limits1=(-math.pi, math.pi), limits2=(-math.pi, math.pi))
    assert unreach["reachable"] is False
    assert unreach["reason"] == "UNREACHABLE"
