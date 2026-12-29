"""Deterministic tests for Lab r13: 2D Pose EKF (Wheel Odometry + IMU Yaw)."""

from __future__ import annotations

import math

import pytest

from starter import PoseEKF2D, wrap_angle


def test_wrap_angle_crosses_pi_boundary():
    assert math.isclose(wrap_angle(math.pi + 0.1), -math.pi + 0.1, abs_tol=1e-9)
    assert math.isclose(wrap_angle(-math.pi - 0.2), math.pi - 0.2, abs_tol=1e-9)
    assert math.isclose(wrap_angle(-math.pi), math.pi, abs_tol=1e-9)


def test_ekf_predict_moves_pose_and_grows_uncertainty():
    ekf = PoseEKF2D(state=[0.0, 0.0, 0.0])
    p0_trace = sum(ekf.cov[i][i] for i in range(3))
    state, cov = ekf.predict(v=1.0, omega=0.0, dt=0.5, q_x=0.02, q_y=0.02, q_theta=0.01)
    assert math.isclose(state[0], 0.5, rel_tol=1e-6)
    assert math.isclose(state[1], 0.0, abs_tol=1e-6)
    assert math.isclose(state[2], 0.0, abs_tol=1e-6)
    # Q adds 0.05; heading variance 0.1 leaks (v * dt)^2 * 0.1 = 0.025 into y.
    assert math.isclose(sum(cov[i][i] for i in range(3)), p0_trace + 0.075, rel_tol=1e-6)


def test_ekf_predict_jacobian_couples_heading_uncertainty_to_y():
    ekf = PoseEKF2D(state=[0.0, 0.0, 0.0], cov=[[0.0, 0.0, 0.0], [0.0, 0.0, 0.0], [0.0, 0.0, 0.2]])
    _, cov = ekf.predict(v=2.0, omega=0.0, dt=0.5, q_x=0.0, q_y=0.0, q_theta=0.0)
    # F[1, 2] = v * cos(0) * dt = 1.0 -> P_yy = 0.2
    assert math.isclose(cov[1][1], 0.2, rel_tol=1e-6)
    assert math.isclose(cov[1][2], 0.2, rel_tol=1e-6)


def test_ekf_predict_facing_plus_y_while_turning():
    ekf = PoseEKF2D(state=[1.0, 2.0, math.pi / 2.0], cov=[[0.0, 0.0, 0.0], [0.0, 0.0, 0.0], [0.0, 0.0, 0.2]])
    state, cov = ekf.predict(v=2.0, omega=0.4, dt=0.5, q_x=0.0, q_y=0.0, q_theta=0.0)
    assert math.isclose(state[0], 1.0, abs_tol=1e-6)
    assert math.isclose(state[1], 3.0, rel_tol=1e-6)
    assert math.isclose(state[2], math.pi / 2.0 + 0.2, rel_tol=1e-6)
    # F[0, 2] = -v * sin(pi/2) * dt = -1.0
    assert math.isclose(cov[0][2], -0.2, rel_tol=1e-6)


def test_ekf_updates_move_correlated_states():
    cov = [[0.2, 0.0, 0.1], [0.0, 0.2, 0.0], [0.1, 0.0, 0.2]]
    yaw = PoseEKF2D(state=[0.0, 0.0, 0.0], cov=cov).update_imu_yaw(0.4, r_yaw=0.2)
    assert math.isclose(yaw["state"][0], 0.1, rel_tol=1e-6)
    assert math.isclose(yaw["state"][2], 0.2, rel_tol=1e-6)
    xy = PoseEKF2D(state=[0.0, 0.0, 0.0], cov=cov).update_odom_xy(1.0, 0.0, r_x=0.2, r_y=0.2)
    assert math.isclose(xy["state"][2], 0.25, rel_tol=1e-6)


def test_ekf_imu_update_wraps_innovation_and_shrinks_yaw_cov():
    ekf = PoseEKF2D(state=[0.0, 0.0, math.pi - 0.05], cov=[[0.1, 0.0, 0.0], [0.0, 0.1, 0.0], [0.0, 0.0, 0.1]])
    res = ekf.update_imu_yaw(z_yaw=-math.pi + 0.05, r_yaw=0.1)
    assert math.isclose(res["innovation"], 0.1, abs_tol=1e-6)
    # Halfway across the pi/-pi seam is exactly pi.
    assert math.isclose(abs(res["state"][2]), math.pi, abs_tol=1e-6)
    assert res["cov"][2][2] < 0.1
    assert math.isclose(res["cov"][2][2], 0.05, rel_tol=1e-6)


def test_ekf_odom_xy_update_fuses_and_keeps_symmetry():
    ekf = PoseEKF2D(state=[0.0, 0.0, 0.0], cov=[[0.2, 0.0, 0.0], [0.0, 0.2, 0.0], [0.0, 0.0, 0.05]])
    res = ekf.update_odom_xy(1.0, -0.5, r_x=0.2, r_y=0.2)
    assert math.isclose(res["state"][0], 0.5, rel_tol=1e-6)
    assert math.isclose(res["state"][1], -0.25, rel_tol=1e-6)
    assert math.isclose(res["cov"][0][0], 0.1, rel_tol=1e-6)
    for i in range(3):
        for j in range(3):
            assert math.isclose(res["cov"][i][j], res["cov"][j][i], abs_tol=1e-12)


def test_ekf_validation_errors():
    with pytest.raises(ValueError):
        PoseEKF2D(state=[0.0, 0.0])
    ekf = PoseEKF2D()
    with pytest.raises(ValueError):
        ekf.predict(1.0, 0.0, dt=0.0)
    with pytest.raises(ValueError):
        ekf.update_imu_yaw(0.0, r_yaw=0.0)
    with pytest.raises(ValueError):
        ekf.update_odom_xy(0.0, 0.0, r_x=-1.0, r_y=0.1)
