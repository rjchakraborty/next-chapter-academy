"""Automated grader for Lab 08: Parent-Child Chunker."""

from __future__ import annotations

import importlib.util
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load():
    spec = importlib.util.spec_from_file_location("lab08_impl", IMPL_PATH)
    assert spec and spec.loader
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


mod = _load()


def test_sliding_window_and_infinite_loop_guard():
    text = " ".join(f"w{i}" for i in range(10))
    chunks = mod.sliding_window_chunks(text, chunk_words=4, overlap_words=1)
    assert chunks[0] == "w0 w1 w2 w3"
    assert chunks[1] == "w3 w4 w5 w6"
    assert chunks[2] == "w6 w7 w8 w9"
    assert len(chunks) == 3, "Do not emit a tiny duplicate trailing chunk"
    assert mod.sliding_window_chunks("   ", 4, 1) == []
    with pytest.raises(ValueError):
        mod.sliding_window_chunks(text, chunk_words=4, overlap_words=4)
    with pytest.raises(ValueError):
        mod.sliding_window_chunks(text, chunk_words=0, overlap_words=0)


def test_build_and_expand_parents_deduped():
    sections = [
        {"parent_id": "p1", "title": "Refund Policy", "text": "one two three four five six seven eight nine ten"},
        {"parent_id": "p2", "title": "Billing Cycle", "text": "alpha beta gamma delta epsilon zeta"},
    ]
    idx = mod.build_parent_child_index(sections, child_words=4, overlap_words=1)
    assert len(idx["children"]) >= 4
    assert all(c["title"] if "title" in c else "Refund Policy" in c["text"] or "Billing Cycle" in c["text"] for c in idx["children"])
    hits = [idx["children"][0], idx["children"][1], idx["children"][-1], {"parent_id": "unknown"}]
    parents = mod.expand_to_parents(hits, idx, max_parents=2)
    assert [p["parent_id"] for p in parents] == ["p1", "p2"]
    assert [p["parent_id"] for p in mod.expand_to_parents(hits, idx, max_parents=1)] == ["p1"]
