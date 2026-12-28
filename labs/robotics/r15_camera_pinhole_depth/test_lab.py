"""Deterministic tests for Lab r15: Pinhole Camera Projection & Depth."""

from __future__ import annotations

import math

import pytest

from starter import backproject_pixel, project_point, reprojection_rmse

FX, FY, CX, CY = 600.0, 610.0, 320.0, 240.0


def test_project_optical_axis_hits_principal_point():
    u, v = project_point((0.0, 0.0, 2.5), FX, FY, CX, CY)
    assert math.isclose(u, CX, abs_tol=1e-9)
    assert math.isclose(v, CY, abs_tol=1e-9)


def test_project_and_backproject_roundtrip():
    pt = (0.45, -0.30, 1.80)
    u, v = project_point(pt, FX, FY, CX, CY)
    rec = backproject_pixel(u, v, pt[2], FX, FY, CX, CY)
    for a, b in zip(pt, rec):
        assert math.isclose(a, b, abs_tol=1e-9)


def test_project_scales_inversely_with_depth():
    u1, v1 = project_point((0.5, 0.25, 1.0), FX, FY, CX, CY)
    u2, v2 = project_point((0.5, 0.25, 2.0), FX, FY, CX, CY)
    assert math.isclose(u1 - CX, 2.0 * (u2 - CX), rel_tol=1e-9)
    assert math.isclose(v1 - CY, 2.0 * (v2 - CY), rel_tol=1e-9)


def test_reprojection_rmse_zero_for_exact_points():
    pts = [(0.0, 0.0, 1.5), (0.3, -0.2, 2.0), (-0.4, 0.5, 3.0)]
    obs = [project_point(p, FX, FY, CX, CY) for p in pts]
    assert math.isclose(reprojection_rmse(pts, obs, FX, FY, CX, CY), 0.0, abs_tol=1e-9)


def test_reprojection_rmse_known_offset():
    pts = [(0.0, 0.0, 1.0), (0.2, 0.2, 2.0)]
    obs = [(u + 3.0, v - 4.0) for u, v in (project_point(p, FX, FY, CX, CY) for p in pts)]
    assert math.isclose(reprojection_rmse(pts, obs, FX, FY, CX, CY), 5.0, rel_tol=1e-9)


def test_invalid_depth_focal_length_and_mismatched_lists():
    with pytest.raises(ValueError):
        project_point((0.1, 0.1, 0.0), FX, FY, CX, CY)
    with pytest.raises(ValueError):
        project_point((0.1, 0.1, -1.0), FX, FY, CX, CY)
    with pytest.raises(ValueError):
        backproject_pixel(320.0, 240.0, 0.0, FX, FY, CX, CY)
    with pytest.raises(ValueError):
        backproject_pixel(320.0, 240.0, 1.0, -FX, FY, CX, CY)
    with pytest.raises(ValueError):
        reprojection_rmse([], [], FX, FY, CX, CY)
    with pytest.raises(ValueError):
        reprojection_rmse([(0.0, 0.0, 1.0)], [], FX, FY, CX, CY)
