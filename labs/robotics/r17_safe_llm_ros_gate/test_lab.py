"""Deterministic tests for Lab r17: Allowlisted LLM-to-ROS Action Validator."""

from __future__ import annotations

from starter import (
    SAFE_STOP_ACTION,
    detect_ambiguous_text,
    gate_action_sequence,
    validate_llm_ros_action,
)


def test_accepts_valid_allowlisted_actions():
    res = validate_llm_ros_action(
        {"action": "move_velocity", "params": {"linear_x": 0.3, "angular_z": -0.4}, "confidence": 0.95}
    )
    assert res["accepted"] is True
    assert res["reason"] == "OK"
    assert res["executed_action"] == {"action": "move_velocity", "params": {"linear_x": 0.3, "angular_z": -0.4}}

    pose_res = validate_llm_ros_action({"action": "goto_pose", "params": {"x": 2.0, "y": -1.5, "yaw": 0.0}})
    assert pose_res["accepted"] is True

    grip_res = validate_llm_ros_action({"action": "set_gripper", "params": {"open_pct": 50}})
    assert grip_res["accepted"] is True
    assert grip_res["executed_action"]["params"]["open_pct"] == 50.0


def test_rejects_unlisted_action_and_returns_safe_stop():
    res = validate_llm_ros_action({"action": "disable_estop", "params": {}})
    assert res["accepted"] is False
    assert res["reason"] == "ACTION_NOT_ALLOWLISTED"
    assert res["executed_action"] == SAFE_STOP_ACTION


def test_rejects_velocity_and_workspace_bounds_violations():
    fast = validate_llm_ros_action({"action": "move_velocity", "params": {"linear_x": 1.2, "angular_z": 0.0}})
    assert fast["accepted"] is False
    assert fast["reason"] == "VELOCITY_LIMIT"
    assert fast["executed_action"] == SAFE_STOP_ACTION

    oob = validate_llm_ros_action(
        {"action": "goto_pose", "params": {"x": 10.0, "y": 0.0, "yaw": 0.0}},
        workspace_bounds=(-5.0, 5.0, -5.0, 5.0),
    )
    assert oob["accepted"] is False
    assert oob["reason"] == "BOUNDS_LIMIT"

    for action, params, reason in [
        ("move_velocity", {"linear_x": -1.2, "angular_z": 0.0}, "VELOCITY_LIMIT"),
        ("move_velocity", {"linear_x": 0.0, "angular_z": 1.5}, "VELOCITY_LIMIT"),
        ("move_velocity", {"linear_x": 0.0, "angular_z": -1.5}, "VELOCITY_LIMIT"),
        ("goto_pose", {"x": 0.0, "y": -9.0, "yaw": 0.0}, "BOUNDS_LIMIT"),
        ("set_gripper", {"open_pct": 101.0}, "BOUNDS_LIMIT"),
        ("set_gripper", {"open_pct": -1.0}, "BOUNDS_LIMIT"),
    ]:
        assert validate_llm_ros_action({"action": action, "params": params})["reason"] == reason

    # Editing a returned stop must not change the shared constant.
    fast["executed_action"]["params"]["linear_x"] = 9.0
    assert SAFE_STOP_ACTION == {"action": "stop", "params": {}}


def test_rejects_ambiguous_and_low_confidence_commands():
    assert detect_ambiguous_text("Move over there quickly") is True
    assert detect_ambiguous_text("  ") is True
    assert detect_ambiguous_text("Drive to dock station A at 0.3 m/s") is False

    amb = validate_llm_ros_action(
        {"action": "goto_pose", "params": {"x": 1.0, "y": 1.0, "yaw": 0.0}, "source_text": "put it over there"}
    )
    assert amb["accepted"] is False
    assert amb["reason"] == "AMBIGUOUS_COMMAND"

    flagged = validate_llm_ros_action({"action": "goto_pose", "params": {"x": 1.0, "y": 1.0, "yaw": 0.0}, "ambiguous": True})
    assert flagged["reason"] == "AMBIGUOUS_COMMAND"

    low = validate_llm_ros_action(
        {"action": "move_velocity", "params": {"linear_x": 0.2, "angular_z": 0.0}, "confidence": 0.4}
    )
    assert low["accepted"] is False
    assert low["reason"] == "LOW_CONFIDENCE"


def test_rejects_schema_and_type_tricks():
    assert validate_llm_ros_action("move forward")["reason"] == "INVALID_SCHEMA"
    assert validate_llm_ros_action({"action": "move_velocity", "params": {"linear_x": True, "angular_z": 0.0}})["reason"] == "INVALID_TYPE"
    assert validate_llm_ros_action({"action": "move_velocity", "params": {"linear_x": float("nan"), "angular_z": 0.0}})["reason"] == "INVALID_TYPE"
    assert validate_llm_ros_action({"action": "stop", "params": {"force": 1}})["reason"] == "INVALID_PARAMS"
    assert validate_llm_ros_action({"action": "stop", "params": {}, "override": True})["reason"] == "INVALID_SCHEMA"


def test_gate_action_sequence_latches_stop_on_failure():
    seq = [
        {"action": "move_velocity", "params": {"linear_x": 0.2, "angular_z": 0.0}},
        {"action": "move_velocity", "params": {"linear_x": 2.0, "angular_z": 0.0}},
        {"action": "set_gripper", "params": {"open_pct": 100.0}},
    ]
    out = gate_action_sequence(seq)
    assert out[0]["accepted"] is True
    assert out[1]["accepted"] is False
    assert out[1]["reason"] == "VELOCITY_LIMIT"
    assert out[2]["accepted"] is False
    assert out[2]["reason"] == "HALTED_AFTER_REJECTION"
    assert out[2]["executed_action"] == SAFE_STOP_ACTION
