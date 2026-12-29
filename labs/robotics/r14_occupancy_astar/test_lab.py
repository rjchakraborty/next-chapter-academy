"""Deterministic tests for Lab r14: Log-Odds Grid, Inflation & A* Planner."""

from __future__ import annotations

import math

import pytest

from starter import astar_path, inflate_obstacles, log_odds_to_prob, update_log_odds_grid


def test_log_odds_to_prob_symmetry_and_extremes():
    assert math.isclose(log_odds_to_prob(0.0), 0.5, rel_tol=1e-9)
    assert math.isclose(log_odds_to_prob(2.0) + log_odds_to_prob(-2.0), 1.0, rel_tol=1e-9)
    assert math.isclose(log_odds_to_prob(1000.0), 1.0, abs_tol=1e-9)
    assert math.isclose(log_odds_to_prob(-1000.0), 0.0, abs_tol=1e-9)


def test_update_log_odds_grid_clamps_and_is_pure():
    grid = [[0.0, 0.0], [0.0, 0.0]]
    updates = [(0, 1, True)] * 10 + [(1, 0, False)] * 20
    updated = update_log_odds_grid(grid, updates, l_occ=0.85, l_free=-0.4, l_min=-4.0, l_max=4.0)
    assert grid == [[0.0, 0.0], [0.0, 0.0]]
    assert updated[0][1] == 4.0
    assert updated[1][0] == -4.0
    with pytest.raises(IndexError):
        update_log_odds_grid(grid, [(5, 0, True)])


def test_inflate_obstacles_euclidean_radius_one():
    prob = [
        [0.1, 0.1, 0.1],
        [0.1, 0.9, 0.1],
        [0.1, 0.1, 0.1],
    ]
    blocked = inflate_obstacles(prob, occ_threshold=0.65, inflation_radius=1)
    # 4-neighbors have distance 1.0 (blocked), corners have sqrt(2) > 1.0 (free).
    assert blocked == [
        [False, True, False],
        [True, True, True],
        [False, True, False],
    ]


def test_astar_finds_shortest_detour_around_wall():
    blocked = [
        [False, False, True, False, False],
        [False, False, True, False, False],
        [False, False, True, False, False],
        [False, False, False, False, False],
    ]
    path = astar_path(blocked, (0, 0), (0, 4))
    assert path is not None
    assert path[0] == (0, 0)
    assert path[-1] == (0, 4)
    assert len(path) == 11  # 3 down, 4 right, 3 up -> 10 moves -> 11 cells
    for r, c in path:
        assert not blocked[r][c]
    for a, b in zip(path, path[1:]):
        assert abs(a[0] - b[0]) + abs(a[1] - b[1]) == 1


def test_astar_counts_cost_so_far_not_only_the_heuristic():
    # Expanding by the heuristic alone returns a 10-cell path on this map.
    blocked = [[False] * 6 for _ in range(4)]
    blocked[2][0] = blocked[2][3] = blocked[2][4] = True
    path = astar_path(blocked, (0, 0), (3, 4))
    assert path is not None and len(path) == 8


def test_astar_returns_none_when_blocked_or_sealed():
    sealed = [
        [False, True, False],
        [True, True, False],
        [False, False, False],
    ]
    assert astar_path(sealed, (0, 0), (0, 2)) is None
    assert astar_path(sealed, (0, 1), (0, 2)) is None
    assert astar_path(sealed, (2, 0), (2, 0)) == [(2, 0)]


def test_validation_errors():
    with pytest.raises(ValueError):
        update_log_odds_grid([], [])
    with pytest.raises(ValueError):
        inflate_obstacles([[0.5]], occ_threshold=0.0)
    with pytest.raises(ValueError):
        astar_path([[False]], (0, 0), (2, 2))
