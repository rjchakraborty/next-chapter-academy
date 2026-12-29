"""Automated grader for Lab 12: Optimistic Locking & Stampede-Safe TTL Cache."""

from __future__ import annotations

import importlib.util
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load():
    spec = importlib.util.spec_from_file_location("lab12_impl", IMPL_PATH)
    assert spec and spec.loader
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


mod = _load()


def test_optimistic_locking_blocks_double_withdraw():
    store = mod.OptimisticAccountStore({"acct1": 100})
    b1, v1 = store.read("acct1")
    b2, v2 = store.read("acct1")
    assert (b1, v1) == (100, 1) and (b2, v2) == (100, 1)

    r1 = store.withdraw_optimistic("acct1", 80, expected_version=v1)
    assert r1 == {"ok": True, "balance": 20, "version": 2}

    # Stale reader tries with old version=1 -> conflict!
    r2 = store.withdraw_optimistic("acct1", 80, expected_version=v2)
    assert r2["ok"] is False and r2["reason"] == "version_conflict"

    # Fresh reader sees 20 and gets insufficient_funds
    _, v_fresh = store.read("acct1")
    r3 = store.withdraw_optimistic("acct1", 80, expected_version=v_fresh)
    assert r3["ok"] is False and r3["reason"] == "insufficient_funds"

    with pytest.raises(ValueError):
        store.withdraw_optimistic("acct1", 0, expected_version=v_fresh)


def test_stampede_safe_ttl_cache():
    calls = {"n": 0}

    def load():
        calls["n"] += 1
        return {"val": calls["n"]}

    cache = mod.StampedeSafeTTLCache(base_ttl=30.0)
    assert cache.get_or_load("hot", load, now=0.0, jitter_sec=5.0) == {"val": 1}
    assert cache.get_or_load("hot", load, now=20.0) == {"val": 1}
    assert cache.get_or_load("hot", load, now=34.0) == {"val": 1}  # still alive thanks to +5s jitter
    assert calls["n"] == 1
    assert cache.get_or_load("hot", load, now=36.0) == {"val": 2}
    assert calls["n"] == 2
    # Negative jitter must not shorten the TTL.
    cache.get_or_load("cold", load, now=0.0, jitter_sec=-20.0)
    cache.get_or_load("cold", load, now=29.0)
    assert calls["n"] == 3
