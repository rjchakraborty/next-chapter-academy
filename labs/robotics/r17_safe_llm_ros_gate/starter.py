"""Lab r17: Deterministic Allowlisted LLM-to-ROS Action Validator.

Hand-coding goal: implement all 3 functions using only the Python standard library.
"""

from __future__ import annotations

import math
import re
from typing import Any

SAFE_STOP_ACTION: dict[str, Any] = {"action": "stop", "params": {}}

AMBIGUOUS_PHRASES: tuple[str, ...] = (
    "over there",
    "sort of",
    "kind of",
    "somewhere",
    "maybe",
    "that one",
    "thing",
    "go fast",
    "quickly",
)


def detect_ambiguous_text(prompt: str) -> bool:
    """Return True if natural-language prompt is empty or contains ambiguous phrasing.

    Check case-insensitively against AMBIGUOUS_PHRASES using substring matching
    on normalized whitespace. Also treat bare 'there' or 'that' tokens as ambiguous.
    """
    raise NotImplementedError("TODO: implement detect_ambiguous_text")


def validate_llm_ros_action(
    command: Any,
    *,
    max_linear_mps: float = 0.5,
    max_angular_rps: float = 1.0,
    workspace_bounds: tuple[float, float, float, float] = (-5.0, 5.0, -5.0, 5.0),
    min_confidence: float = 0.85,
) -> dict[str, Any]:
    """Validate an LLM-proposed ROS action and fail closed to SAFE_STOP_ACTION.

    Allowlisted actions and exact params schemas (reject missing or extra keys):
    - 'stop': {}
    - 'move_velocity': {'linear_x': float, 'angular_z': float}
      Bounds: |linear_x| <= max_linear_mps, |angular_z| <= max_angular_rps
    - 'goto_pose': {'x': float, 'y': float, 'yaw': float}
      Bounds: x_min <= x <= x_max, y_min <= y <= y_max (workspace_bounds = (x_min, x_max, y_min, y_max))
    - 'set_gripper': {'open_pct': float}
      Bounds: 0.0 <= open_pct <= 100.0

    Optional top-level metadata keys allowed on command dict:
    - 'confidence' (float in [0, 1], default 1.0): reject if < min_confidence ('LOW_CONFIDENCE').
    - 'ambiguous' (bool, default False): reject if True ('AMBIGUOUS_COMMAND').
    - 'source_text' (str, optional): reject if detect_ambiguous_text returns True ('AMBIGUOUS_COMMAND').

    Reject non-dict, non-string action, bool-as-number, NaN/Inf, unknown action,
    schema mismatch, or limit violation. On any rejection, executed_action MUST be
    a fresh copy of SAFE_STOP_ACTION.

    'reason' values ('errors' holds readable detail; empty when accepted):
    - 'OK': accepted; executed_action carries the params converted to float.
    - 'INVALID_SCHEMA': not a dict, unknown top-level key, non-string action,
      or params missing / not a dict.
    - 'ACTION_NOT_ALLOWLISTED': unknown action name.
    - 'AMBIGUOUS_COMMAND' and 'LOW_CONFIDENCE': see above.
    - 'INVALID_PARAMS': missing or extra params keys.
    - 'INVALID_TYPE': a param or metadata value of the wrong type, bool-as-number, NaN or Inf.
    - 'VELOCITY_LIMIT': move_velocity outside its bounds.
    - 'BOUNDS_LIMIT': goto_pose or set_gripper outside its bounds.

    Return dict with keys: 'accepted', 'executed_action', 'reason', 'errors'.
    """
    raise NotImplementedError("TODO: implement validate_llm_ros_action")


def gate_action_sequence(
    commands: list[Any],
    *,
    max_linear_mps: float = 0.5,
    max_angular_rps: float = 1.0,
    workspace_bounds: tuple[float, float, float, float] = (-5.0, 5.0, -5.0, 5.0),
    min_confidence: float = 0.85,
) -> list[dict[str, Any]]:
    """Validate a sequence of commands, latching to SAFE_STOP on the first rejection.

    Any commands after the first rejection are NOT executed and receive:
    {'accepted': False, 'executed_action': {'action': 'stop', 'params': {}},
     'reason': 'HALTED_AFTER_REJECTION', 'errors': ['Sequence halted by prior rejection.']}.
    """
    raise NotImplementedError("TODO: implement gate_action_sequence")
