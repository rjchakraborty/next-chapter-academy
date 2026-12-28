"""Lab r14: Log-Odds Occupancy Grid, Obstacle Inflation & A* Path Planner.

Hand-coding goal: implement all 4 functions using only the Python standard library.
"""

from __future__ import annotations

import heapq
import math

Cell = tuple[int, int]


def log_odds_to_prob(log_odds: float) -> float:
    """Convert log-odds value l into occupancy probability p = 1 / (1 + exp(-l)).

    Handle extreme positive/negative values without OverflowError.
    """
    raise NotImplementedError("TODO: implement log_odds_to_prob")


def update_log_odds_grid(
    grid: list[list[float]],
    updates: list[tuple[int, int, bool]],
    l_occ: float = 0.85,
    l_free: float = -0.4,
    l_min: float = -4.0,
    l_max: float = 4.0,
) -> list[list[float]]:
    """Apply (row, col, is_occupied) sensor hits to a copy of the log-odds grid.

    - Clamp every updated cell to [l_min, l_max].
    - Do not mutate the input grid.
    - Raise ValueError if grid is empty or l_min >= l_max.
    - Raise IndexError if any (row, col) is out of bounds.
    """
    raise NotImplementedError("TODO: implement update_log_odds_grid")


def inflate_obstacles(
    prob_grid: list[list[float]],
    occ_threshold: float = 0.65,
    inflation_radius: int = 1,
) -> list[list[bool]]:
    """Return a boolean blocked grid inflating occupied cells by Euclidean radius.

    A cell (r, c) is blocked (True) if any cell (rr, cc) with
    prob_grid[rr][cc] >= occ_threshold has math.hypot(r - rr, c - cc) <= inflation_radius.

    Raise ValueError if prob_grid is empty, not (0 < occ_threshold <= 1.0),
    or inflation_radius < 0.
    """
    raise NotImplementedError("TODO: implement inflate_obstacles")


def astar_path(
    blocked: list[list[bool]],
    start: Cell,
    goal: Cell,
) -> list[Cell] | None:
    """Find a shortest 4-connected collision-free path from start to goal using A*.

    - Heuristic: Manhattan distance |r1 - r2| + |c1 - c2|.
    - Raise ValueError if blocked is empty or start/goal is out of bounds.
    - Return None if start or goal is blocked, or if no path exists.
    - Return list of (row, col) cells inclusive of start and goal.
    """
    raise NotImplementedError("TODO: implement astar_path")
