"""Lab r13: 2D Pose EKF (Wheel Odometry + IMU Yaw Fusion).

Hand-coding goal: implement wrap_angle and PoseEKF2D using pure Python stdlib.
"""

from __future__ import annotations

import math
from typing import Any


def wrap_angle(angle_rad: float) -> float:
    """Wrap angle_rad into (-pi, pi]."""
    raise NotImplementedError("TODO: implement wrap_angle")


class PoseEKF2D:
    """3-state Extended Kalman Filter tracking [x, y, theta] with 3x3 covariance P."""

    def __init__(
        self,
        state: list[float] | None = None,
        cov: list[list[float]] | None = None,
    ) -> None:
        self.state: list[float] = [0.0, 0.0, 0.0] if state is None else [float(v) for v in state]
        if len(self.state) != 3:
            raise ValueError("state must have length 3: [x, y, theta].")
        if cov is None:
            self.cov: list[list[float]] = [
                [0.1, 0.0, 0.0],
                [0.0, 0.1, 0.0],
                [0.0, 0.0, 0.1],
            ]
        else:
            if len(cov) != 3 or any(len(row) != 3 for row in cov):
                raise ValueError("cov must be a 3x3 matrix.")
            self.cov = [[float(v) for v in row] for row in cov]

    def predict(
        self,
        v: float,
        omega: float,
        dt: float,
        q_x: float = 0.01,
        q_y: float = 0.01,
        q_theta: float = 0.005,
    ) -> tuple[list[float], list[list[float]]]:
        """Propagate unicycle motion model and covariance P = F P F^T + Q.

        Using theta from before the step: x += v cos(theta) dt, y += v sin(theta) dt,
        theta = wrap(theta + omega dt).
        F = [[1, 0, -v sin(theta) dt], [0, 1, v cos(theta) dt], [0, 0, 1]].
        Q = diag(q_x, q_y, q_theta), added once per call.

        Raise ValueError if dt <= 0 or any process noise variance is negative.
        Return copies of (state, cov).
        """
        raise NotImplementedError("TODO: implement PoseEKF2D.predict")

    def update_imu_yaw(self, z_yaw: float, r_yaw: float) -> dict[str, Any]:
        """Fuse a scalar IMU yaw measurement (radians) with variance r_yaw > 0.

        Wrap innovation (z_yaw - theta) into (-pi, pi] before applying Kalman gain.
        Use Joseph form P = (I - K H) P (I - K H)^T + K R K^T to maintain symmetry/PSD.
        The gain is a 3-vector: correlated x and y must move too, not only theta.
        Return dict with keys: 'state', 'cov', 'innovation' (float), 'gain' (list of 3).
        """
        raise NotImplementedError("TODO: implement PoseEKF2D.update_imu_yaw")

    def update_odom_xy(self, z_x: float, z_y: float, r_x: float, r_y: float) -> dict[str, Any]:
        """Fuse a 2D odometry position measurement (x, y) with variances r_x > 0, r_y > 0.

        Correlated theta must move too. Raise ValueError if r_x <= 0 or r_y <= 0.
        Return dict with keys: 'state', 'cov', 'innovation' ([dx, dy]).
        """
        raise NotImplementedError("TODO: implement PoseEKF2D.update_odom_xy")
