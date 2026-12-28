"""Deterministic tests for Lab r11: SE(2) Transforms & TF2 Frame Tree."""

from __future__ import annotations

import math

import pytest

from starter import TF2Tree, compose_se2, invert_se2, normalize_angle, transform_point


def _assert_tf_close(a, b, tol=1e-6):
    assert math.isclose(a[0], b[0], abs_tol=tol)
    assert math.isclose(a[1], b[1], abs_tol=tol)
    assert math.isclose(normalize_angle(a[2] - b[2]), 0.0, abs_tol=tol)


def test_normalize_angle_wraps_range():
    assert math.isclose(normalize_angle(0.0), 0.0, abs_tol=1e-9)
    assert math.isclose(normalize_angle(math.pi), math.pi, abs_tol=1e-9)
    assert math.isclose(normalize_angle(-math.pi), math.pi, abs_tol=1e-9)
    assert math.isclose(normalize_angle(3.0 * math.pi / 2.0), -math.pi / 2.0, abs_tol=1e-9)


def test_compose_and_invert_se2_roundtrip():
    t_ab = (2.0, -1.5, math.pi / 3.0)
    t_bc = (0.5, 1.0, -math.pi / 4.0)
    t_ac = compose_se2(t_ab, t_bc)
    t_ca = invert_se2(t_ac)
    _assert_tf_close(compose_se2(t_ac, t_ca), (0.0, 0.0, 0.0))
    _assert_tf_close(compose_se2(t_ab, invert_se2(t_ab)), (0.0, 0.0, 0.0))


def test_transform_point_rotates_then_translates():
    t_ab = (1.0, 2.0, math.pi / 2.0)
    px, py = transform_point(t_ab, (1.0, 0.0))
    assert math.isclose(px, 1.0, abs_tol=1e-6)
    assert math.isclose(py, 3.0, abs_tol=1e-6)


def test_tf2_tree_map_odom_base_lidar_chain():
    tree = TF2Tree()
    tree.set_transform("map", "odom", (1.0, 0.0, 0.0))
    tree.set_transform("odom", "base_link", (2.0, 1.0, math.pi / 2.0))
    tree.set_transform("base_link", "lidar", (0.2, 0.0, 0.0))

    # A point 1.0 m straight ahead of lidar -> (1.2, 0.0) in base_link
    # -> base_link faces +y in odom -> (2.0, 2.2) in odom -> (3.0, 2.2) in map.
    p_map = tree.transform_point_between("map", "lidar", (1.0, 0.0))
    assert math.isclose(p_map[0], 3.0, abs_tol=1e-6)
    assert math.isclose(p_map[1], 2.2, abs_tol=1e-6)

    # Reverse lookup must invert consistently.
    p_lidar = tree.transform_point_between("lidar", "map", p_map)
    assert math.isclose(p_lidar[0], 1.0, abs_tol=1e-6)
    assert math.isclose(p_lidar[1], 0.0, abs_tol=1e-6)


def test_tf2_tree_identity_and_update_edge():
    tree = TF2Tree()
    _assert_tf_close(tree.lookup_transform("base_link", "base_link"), (0.0, 0.0, 0.0))
    tree.set_transform("map", "base_link", (1.0, 0.0, 0.0))
    tree.set_transform("map", "base_link", (4.0, 2.0, 0.5))
    _assert_tf_close(tree.lookup_transform("map", "base_link"), (4.0, 2.0, 0.5))


def test_tf2_tree_invalid_and_disconnected_frames():
    tree = TF2Tree()
    with pytest.raises(ValueError):
        tree.set_transform("base_link", "base_link", (0.0, 0.0, 0.0))
    with pytest.raises(ValueError):
        tree.set_transform("", "odom", (0.0, 0.0, 0.0))

    tree.set_transform("map", "odom", (1.0, 0.0, 0.0))
    tree.set_transform("camera", "optical", (0.0, 0.1, 0.0))
    with pytest.raises(ValueError):
        tree.lookup_transform("map", "camera")
    with pytest.raises(ValueError):
        tree.lookup_transform("map", "missing_frame")
