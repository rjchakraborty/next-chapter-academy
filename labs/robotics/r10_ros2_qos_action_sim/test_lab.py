"""Deterministic tests for Lab r10: ROS 2 Action Server & QoS Filter Simulator."""

from __future__ import annotations

import pytest

from starter import ActionServerSim, filter_qos_messages


def test_action_server_nominal_goal_succeeds():
    server = ActionServerSim(tolerance=0.05)
    assert server.send_goal("g1", 10.0) == "ACCEPTED"
    assert server.start_goal("g1") == "EXECUTING"

    fb1 = server.step_feedback("g1", 4.0, stamp_s=1.0)
    assert fb1["state"] == "EXECUTING"
    assert fb1["remaining"] == pytest.approx(6.0)

    fb2 = server.step_feedback("g1", 9.97, stamp_s=2.0)
    assert fb2["state"] == "SUCCEEDED"
    assert len(server.get_goal("g1")["feedback_log"]) == 2


def test_action_server_cancel_from_accepted_and_executing():
    server = ActionServerSim()
    server.send_goal("g_acc", 5.0)
    assert server.request_cancel("g_acc") == "CANCELING"
    assert server.step_feedback("g_acc", 0.0, stamp_s=1.0)["state"] == "CANCELED"

    server.send_goal("g_run", 5.0)
    server.start_goal("g_run")
    assert server.request_cancel("g_run") == "CANCELING"
    fb = server.step_feedback("g_run", 2.0, stamp_s=1.5)
    assert fb["state"] == "CANCELED"


def test_action_server_abort_and_invalid_transitions():
    server = ActionServerSim()
    server.send_goal("g1", 3.0)
    server.start_goal("g1")
    assert server.abort_goal("g1", "obstacle_blocked") == "ABORTED"
    assert server.get_goal("g1")["abort_reason"] == "obstacle_blocked"

    with pytest.raises(ValueError):
        server.send_goal("g1", 4.0)  # duplicate
    with pytest.raises(ValueError):
        server.request_cancel("g1")  # already terminal
    with pytest.raises(ValueError):
        server.start_goal("missing")
    server.send_goal("g2", 1.0)
    with pytest.raises(ValueError):
        server.abort_goal("g2", "never started")
    with pytest.raises(ValueError):
        server.step_feedback("g1", 1.0, stamp_s=2.0)


def test_qos_best_effort_drops_stale_and_out_of_order():
    msgs = [
        {"seq": 1, "stamp_s": 8.0, "payload": "old"},
        {"seq": 2, "stamp_s": 9.7, "payload": "ok1"},
        {"seq": 1, "stamp_s": 9.8, "payload": "late_dup"},
        {"seq": 5, "stamp_s": 9.9, "payload": "ok2"},
        {"seq": 6, "stamp_s": 10.5, "payload": "future"},
    ]
    res = filter_qos_messages(msgs, reliability="BEST_EFFORT", now_s=10.0, max_age_s=0.5)
    assert [m["seq"] for m in res["accepted"]] == [2, 5]
    assert res["dropped"] == [
        {"seq": 1, "reason": "stale"},
        {"seq": 1, "reason": "out_of_order"},
        {"seq": 6, "reason": "future"},
    ]
    assert res["missing_seqs"] == [3, 4]
    assert res["last_seq"] == 5


def test_qos_reliable_holds_gaps_and_rejects_duplicates():
    msgs = [
        {"seq": 10, "stamp_s": 9.8, "payload": "base"},
        {"seq": 10, "stamp_s": 9.85, "payload": "dup"},
        {"seq": 12, "stamp_s": 9.9, "payload": "skip"},
        {"seq": 11, "stamp_s": 9.92, "payload": "fill"},
        {"seq": 12, "stamp_s": 9.95, "payload": "retry"},
    ]
    res = filter_qos_messages(msgs, reliability="RELIABLE", now_s=10.0, max_age_s=0.5)
    assert [m["seq"] for m in res["accepted"]] == [10, 11, 12]
    assert res["dropped"] == [
        {"seq": 10, "reason": "duplicate"},
        {"seq": 12, "reason": "gap_hold"},
    ]
    assert res["missing_seqs"] == [11]
    assert res["last_seq"] == 12


def test_qos_validation_errors():
    with pytest.raises(ValueError):
        filter_qos_messages([], reliability="UNKNOWN", now_s=1.0, max_age_s=0.5)
    with pytest.raises(ValueError):
        filter_qos_messages([], reliability="RELIABLE", now_s=1.0, max_age_s=-0.1)
