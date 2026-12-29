"""Lab r16: 2-DOF Planar Arm Forward/Inverse Kinematics & Joint-Limit Guard.

Hand-coding goal: implement all 4 functions using only the Python standard library.
"""

from __future__ import annotations

import math
from typing import Any


def forward_kinematics_2dof(
    l1: float,
    l2: float,
    theta1: float,
    theta2: float,
) -> dict[str, tuple[float, float]]:
    """Compute elbow and end-effector (x, y) positions for a 2-DOF planar arm.

    Raise ValueError if l1 <= 0 or l2 <= 0.
    Return dict with keys: 'elbow', 'end_effector'.
    """
    raise NotImplementedError("TODO: implement forward_kinematics_2dof")


def inverse_kinematics_2dof(
    l1: float,
    l2: float,
    target_x: float,
    target_y: float,
    elbow: str = "down",
) -> tuple[float, float]:
    """Compute analytical (theta1, theta2) in radians for a reachable 2D target.

    Convention:
    - elbow='down' uses theta2 = +acos(cos_theta2).
    - elbow='up' uses theta2 = -acos(cos_theta2).
    - Wrap returned angles into (-pi, pi].
    - Clamp cos_theta2 into [-1, 1] before acos: rounding can push it just past 1 at full reach.
    - Raise ValueError if l1 <= 0, l2 <= 0, elbow not in {'up', 'down'},
      target is outside [|l1 - l2|, l1 + l2], or target=(0, 0) when l1 == l2.
    """
    raise NotImplementedError("TODO: implement inverse_kinematics_2dof")


def check_joint_limits(
    theta1: float,
    theta2: float,
    limits1: tuple[float, float],
    limits2: tuple[float, float],
) -> dict[str, Any]:
    """Check and clamp joint angles against inclusive [min, max] limits.

    Raise ValueError if limits1[0] > limits1[1] or limits2[0] > limits2[1].
    Violations list uses: 'joint1_low', 'joint1_high', 'joint2_low', 'joint2_high'.
    Return dict with keys: 'within_limits', 'clamped', 'violations'.
    """
    raise NotImplementedError("TODO: implement check_joint_limits")


def solve_safe_ik_2dof(
    l1: float,
    l2: float,
    target_x: float,
    target_y: float,
    limits1: tuple[float, float],
    limits2: tuple[float, float],
    preferred_elbow: str = "down",
) -> dict[str, Any]:
    """Solve IK preferring preferred_elbow, falling back to the alternate elbow.

    Return dict with keys:
      'reachable': bool,
      'within_limits': bool,
      'angles': tuple[float, float] | None,
      'elbow': str | None,
      When no solution passes, 'angles' and 'elbow' are None.
      'reason': str ('OK', 'UNREACHABLE', or 'JOINT_LIMIT').
    """
    raise NotImplementedError("TODO: implement solve_safe_ik_2dof")
