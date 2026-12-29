"""Automated grader for Lab 02: Production ReAct Tool-Calling Loop."""

from __future__ import annotations

import importlib.util
import os
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load_impl():
    spec = importlib.util.spec_from_file_location("lab02_impl", IMPL_PATH)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


mod = _load_impl()

TOOLS = {
    "lookup_order": {
        "fn": lambda order_id, region="US": {"order_id": order_id, "region": region, "status": "shipped"},
        "schema": {
            "required": ["order_id"],
            "types": {"order_id": "str", "region": "str"},
            "enums": {"region": ["US", "EU"]},
        },
    },
    "flaky_tool": {
        "fn": lambda key: (_ for _ in ()).throw(RuntimeError("upstream 503")),
        "schema": {"required": ["key"], "types": {"key": "str"}},
    },
}


def test_validate_tool_args():
    ok, msg = mod.validate_tool_args({"order_id": "ORD-1", "region": "US"}, TOOLS["lookup_order"]["schema"])
    assert ok and msg == ""
    ok, msg = mod.validate_tool_args({"region": "US"}, TOOLS["lookup_order"]["schema"])
    assert not ok and "order_id" in msg
    ok, msg = mod.validate_tool_args({"order_id": 123}, TOOLS["lookup_order"]["schema"])
    assert not ok
    ok, msg = mod.validate_tool_args({"order_id": "ORD-1", "region": "MARS"}, TOOLS["lookup_order"]["schema"])
    assert not ok and "region" in msg
    ok, msg = mod.validate_tool_args({"n": True}, {"required": ["n"], "types": {"n": "int"}})
    assert not ok, "bool must not pass as int"


def test_agent_recovers_from_bad_tool_and_completes():
    calls = {"i": 0}

    def model(messages):
        calls["i"] += 1
        if calls["i"] == 1:
            return {"type": "tool_call", "name": "nonexistent", "args": {}}
        if calls["i"] == 2:
            return {"type": "tool_call", "name": "lookup_order", "args": {"order_id": "ORD-7", "region": "BAD"}}
        if calls["i"] == 3:
            return {"type": "tool_call", "name": "lookup_order", "args": {"order_id": "ORD-7", "region": "EU"}}
        return {"type": "final", "content": "Order ORD-7 shipped in EU."}

    out = mod.run_agent_loop("Where is ORD-7?", model, TOOLS, max_steps=6)
    assert out["status"] == "completed"
    assert "ORD-7" in out["final"]
    assert out["steps"] == 4
    assert len(out["trace"]) == 3


def test_invalid_args_never_reach_the_tool_and_error_goes_back_to_model():
    ran = []
    tools = {"pay": {"fn": lambda amount: ran.append(amount), "schema": {"required": ["amount"], "types": {"amount": "int"}}}}
    seen = []

    def model(messages):
        seen.append(str(messages))
        if len(seen) == 1:
            return {"type": "tool_call", "name": "pay", "args": {"amount": "lots"}}
        return {"type": "final", "content": "gave up"}

    out = mod.run_agent_loop("Pay", model, tools)
    assert out["status"] == "completed"
    assert ran == [], "Tool ran with invalid arguments"
    assert seen[1] != seen[0] and "amount" in seen[1], "Model never saw the validation error"


def test_agent_circuit_breaker_stops_infinite_loop():
    def stuck_model(messages):
        return {"type": "tool_call", "name": "flaky_tool", "args": {"key": "abc"}}

    out = mod.run_agent_loop("Fetch abc", stuck_model, TOOLS, max_steps=6, max_repeated_calls=2)
    assert out["status"] == "circuit_breaker"
    assert out["steps"] <= 3


def test_agent_enforces_max_steps():
    counter = {"n": 0}

    def wandering_model(messages):
        counter["n"] += 1
        return {"type": "tool_call", "name": "lookup_order", "args": {"order_id": f"O-{counter['n']}"}}

    out = mod.run_agent_loop("Check all", wandering_model, TOOLS, max_steps=3, max_repeated_calls=5)
    assert out["status"] == "max_steps_exceeded"
    assert out["steps"] == 3
