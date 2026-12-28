"""Lab r15: Pinhole Camera Projection, Depth Back-Projection & RMSE.

Hand-coding goal: implement all 3 functions using only the Python standard library.
"""

from __future__ import annotations

import math

Point3D = tuple[float, float, float]
Pixel2D = tuple[float, float]


def project_point(
    point_xyz: Point3D,
    fx: float,
    fy: float,
    cx: float,
    cy: float,
) -> Pixel2D:
    """Project a 3D camera-frame point (X, Y, Z) onto pixel coordinates (u, v).

    Formula: u = fx * (X / Z) + cx, v = fy * (Y / Z) + cy.
    Raise ValueError if Z <= 0, fx <= 0, or fy <= 0.
    """
    raise NotImplementedError("TODO: implement project_point")


def backproject_pixel(
    u: float,
    v: float,
    depth_z: float,
    fx: float,
    fy: float,
    cx: float,
    cy: float,
) -> Point3D:
    """Back-project pixel (u, v) with metric depth Z > 0 to 3D point (X, Y, Z).

    Formula: X = (u - cx) * Z / fx, Y = (v - cy) * Z / fy.
    Raise ValueError if depth_z <= 0, fx <= 0, or fy <= 0.
    """
    raise NotImplementedError("TODO: implement backproject_pixel")


def reprojection_rmse(
    points_3d: list[Point3D],
    observed_uv: list[Pixel2D],
    fx: float,
    fy: float,
    cx: float,
    cy: float,
) -> float:
    """Compute root-mean-square pixel reprojection error across correspondences.

    RMSE = sqrt( (1 / N) * sum( (u_pred - u_obs)^2 + (v_pred - v_obs)^2 ) ).
    Raise ValueError if lists are empty or lengths differ.
    """
    raise NotImplementedError("TODO: implement reprojection_rmse")
