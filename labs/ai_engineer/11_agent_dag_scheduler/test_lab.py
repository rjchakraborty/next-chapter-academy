"""Automated grader for Lab 11: Agent DAG Scheduler."""

from __future__ import annotations

import importlib.util
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load():
    spec = importlib.util.spec_from_file_location("lab11_impl", IMPL_PATH)
    assert spec and spec.loader
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


mod = _load()


def test_parallel_waves_diamond_dag():
    tasks = ["fetch_crm", "search_docs", "draft_reply", "verify_pii", "send_email"]
    deps = {
        "draft_reply": ["fetch_crm", "search_docs"],
        "verify_pii": ["draft_reply"],
        "send_email": ["verify_pii"],
    }
    waves = mod.topological_waves(tasks, deps)
    assert waves == [
        ["fetch_crm", "search_docs"],
        ["draft_reply"],
        ["verify_pii"],
        ["send_email"],
    ]


def test_empty_and_duplicate_edges():
    assert mod.topological_waves([], {}) == []
    assert mod.topological_waves(["a", "b"], {"b": ["a", "a"]}) == [["a"], ["b"]]


def test_cycle_and_missing_dep_raise():
    with pytest.raises(ValueError, match="Cycle"):
        mod.topological_waves(["a", "b", "c"], {"a": ["b"], "b": ["c"], "c": ["a"]})
    with pytest.raises(ValueError):
        mod.topological_waves(["a"], {"a": ["ghost"]})
    with pytest.raises(ValueError):
        mod.topological_waves(["a"], {"a": ["a"]})
