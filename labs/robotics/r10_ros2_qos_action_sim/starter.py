"""Lab r10: Deterministic ROS 2 Action Server & QoS Filter Simulator.

Hand-coding goal: implement ActionServerSim and filter_qos_messages using stdlib only.
"""

from __future__ import annotations

import math
from dataclasses import dataclass, field
from typing import Any

TERMINAL_STATES = frozenset({"SUCCEEDED", "CANCELED", "ABORTED"})


@dataclass
class GoalRecord:
    """Tracked state for a single ROS 2 action goal."""

    goal_id: str
    target: float
    state: str = "ACCEPTED"
    feedback_log: list[dict[str, Any]] = field(default_factory=list)
    abort_reason: str | None = None


class ActionServerSim:
    """Deterministic action server lifecycle: ACCEPTED -> EXECUTING -> terminal."""

    def __init__(self, tolerance: float = 1e-3) -> None:
        if tolerance < 0.0:
            raise ValueError("tolerance must be non-negative.")
        self.tolerance = tolerance
        self._goals: dict[str, GoalRecord] = {}

    def send_goal(self, goal_id: str, target: float) -> str:
        """Register a new goal in ACCEPTED state.

        Raise ValueError on empty/duplicate goal_id or non-finite target.
        """
        raise NotImplementedError("TODO: implement send_goal")

    def start_goal(self, goal_id: str) -> str:
        """Transition ACCEPTED -> EXECUTING. Raise ValueError otherwise."""
        raise NotImplementedError("TODO: implement start_goal")

    def step_feedback(self, goal_id: str, current: float, stamp_s: float) -> dict[str, Any]:
        """Record progress feedback and handle completion or pending cancel.

        Rules:
        - Unknown goal or state not in {'EXECUTING', 'CANCELING'}: raise ValueError.
        - Non-finite current or stamp_s: raise ValueError.
        - If state is 'CANCELING', transition immediately to 'CANCELED'.
        - Otherwise, if abs(target - current) <= self.tolerance, transition to 'SUCCEEDED'.
        - Append and return feedback {'goal_id', 'current', 'remaining', 'stamp_s', 'state'},
          where remaining = abs(target - current) and state is the state after the transition.
        """
        raise NotImplementedError("TODO: implement step_feedback")

    def request_cancel(self, goal_id: str) -> str:
        """Accept a cancel request: ACCEPTED or EXECUTING -> CANCELING, as in ROS 2.

        Raise ValueError if unknown, already CANCELING, or in TERMINAL_STATES.
        """
        raise NotImplementedError("TODO: implement request_cancel")

    def abort_goal(self, goal_id: str, reason: str) -> str:
        """Abort an EXECUTING or CANCELING goal and store abort_reason.

        Raise ValueError if unknown, not started yet (ACCEPTED), or already terminal.
        """
        raise NotImplementedError("TODO: implement abort_goal")

    def get_goal(self, goal_id: str) -> dict[str, Any]:
        """Return a snapshot dict of the goal record. Raise KeyError if missing."""
        raise NotImplementedError("TODO: implement get_goal")


def filter_qos_messages(
    messages: list[dict[str, Any]],
    reliability: str,
    now_s: float,
    max_age_s: float,
    last_seq: int = -1,
) -> dict[str, Any]:
    """Filter sensor/telemetry messages by freshness and QoS reliability policy.

    Each message dict has: {'seq': int, 'stamp_s': float, 'payload': Any}.
    - Raise ValueError if reliability not in {'BEST_EFFORT', 'RELIABLE'} or max_age_s < 0.
    - Drop if stamp_s > now_s (reason='future') or (now_s - stamp_s) > max_age_s (reason='stale').
    - If cur_last_seq < 0, the first fresh message is accepted and only sets the baseline
      (no missing seqs are recorded), for both policies.
    - BEST_EFFORT: drop if seq <= cur_last_seq (reason='out_of_order'), otherwise accept
      and advance cur_last_seq (gaps allowed, tracked in 'missing_seqs').
    - RELIABLE:
      - seq <= cur_last_seq -> drop (reason='duplicate')
      - seq == cur_last_seq + 1 -> accept and advance cur_last_seq
      - seq > cur_last_seq + 1 -> drop (reason='gap_hold') and record missing seq numbers.

    'accepted' holds the message dicts, 'dropped' holds {'seq', 'reason'} dicts, and
    'missing_seqs' lists each gap once in the order seen, even if it is filled later.

    This is a teaching model. Real DDS hides RELIABLE retransmission inside the middleware.

    Return dict with keys: 'accepted', 'dropped', 'missing_seqs', 'last_seq'.
    """
    raise NotImplementedError("TODO: implement filter_qos_messages")
