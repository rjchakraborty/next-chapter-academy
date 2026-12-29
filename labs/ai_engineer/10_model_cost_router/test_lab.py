"""Automated grader for Lab 10: Model Cost Router & Tenant-Safe Cache."""

from __future__ import annotations

import importlib.util
import math
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load():
    spec = importlib.util.spec_from_file_location("lab10_impl", IMPL_PATH)
    assert spec and spec.loader
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


mod = _load()


def test_route_query_tier():
    assert mod.route_query_tier("Tag this ticket as billing") == "small"
    assert mod.route_query_tier("Tag this ticket", requires_tools=True) == "frontier"
    assert mod.route_query_tier("Tag this ticket", confidence=0.5) == "frontier"
    assert mod.route_query_tier("Please architect a multi-step RAG pipeline") == "frontier"
    assert mod.route_query_tier("word " * 40) == "small"
    assert mod.route_query_tier("word " * 41) == "frontier"


def test_estimate_monthly_savings():
    res = mod.estimate_monthly_savings(1_000_000, small_ratio=0.75, cache_hit_ratio=0.20, frontier_cost=0.03, small_cost=0.002)
    assert math.isclose(res["baseline_usd"], 30000.0, rel_tol=1e-5)
    assert math.isclose(res["optimized_usd"], 7200.0, rel_tol=1e-5)
    assert math.isclose(res["saved_pct"], 76.0, rel_tol=1e-5)
    with pytest.raises(ValueError):
        mod.estimate_monthly_savings(100, small_ratio=1.5, cache_hit_ratio=0.0, frontier_cost=0.03, small_cost=0.002)


def test_tenant_safe_cache_isolation_and_ttl():
    cache = mod.TenantSafeExactCache(ttl_sec=10.0, max_size=2)
    cache.set("t1", "gpt-v1", "  Reset   Password ", "Tenant1 Reply", now=0.0)
    assert cache.get("t1", "gpt-v1", "reset password", now=5.0) == "Tenant1 Reply"
    assert cache.get("t2", "gpt-v1", "reset password", now=5.0) is None
    assert cache.get("t1", "gpt-v2", "reset password", now=5.0) is None
    assert cache.get("t1", "gpt-v1", "reset password", now=11.0) is None
    # Eviction check
    cache.set("t1", "v1", "a", "A", now=20.0)
    cache.set("t1", "v1", "b", "B", now=21.0)
    cache.set("t1", "v1", "c", "C", now=22.0)
    assert cache.get("t1", "v1", "a", now=23.0) is None
    assert cache.get("t1", "v1", "c", now=23.0) == "C"
