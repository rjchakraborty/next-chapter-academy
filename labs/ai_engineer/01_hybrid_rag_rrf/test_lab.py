"""Automated grader for Lab 01: Hybrid Retrieval (BM25 + Dense + RRF + ACL)."""

from __future__ import annotations

import importlib.util
import math
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load_impl():
    spec = importlib.util.spec_from_file_location("lab01_impl", IMPL_PATH)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


mod = _load_impl()

DOCS = [
    {"id": "d1", "tenant_id": "t1", "text": "Runbook for AUTH-1003 login token error recovery", "embedding": [0.9, 0.1, 0.0]},
    {"id": "d2", "tenant_id": "t1", "text": "How to reset forgotten user passwords and SSO sessions", "embedding": [0.85, 0.5, 0.0]},
    {"id": "d3", "tenant_id": "t1", "text": "Invoice billing schedule and annual refund rules", "embedding": [0.0, 0.1, 1.0]},
    {"id": "d4", "tenant_id": "t2", "text": "SECRET AUTH-1003 tenant two private login runbook", "embedding": [1.0, 0.0, 0.0]},
]


def test_cosine_similarity_basic_and_edges():
    assert math.isclose(mod.cosine_similarity([1.0, 0.0], [1.0, 0.0]), 1.0, rel_tol=1e-6)
    assert math.isclose(mod.cosine_similarity([1.0, 0.0], [0.0, 1.0]), 0.0, abs_tol=1e-6)
    assert math.isclose(mod.cosine_similarity([0.0, 0.0], [1.0, 2.0]), 0.0, abs_tol=1e-6)
    assert mod.cosine_similarity([], []) == 0.0
    assert math.isclose(mod.cosine_similarity([3.0, 4.0], [4.0, 3.0]), 24 / 25, rel_tol=1e-6)
    with pytest.raises(ValueError):
        mod.cosine_similarity([1.0, 2.0], [1.0])


def test_bm25_matches_exact_error_code():
    t1_docs = [d for d in DOCS if d["tenant_id"] == "t1"]
    scores = mod.bm25_scores("AUTH-1003 error", t1_docs)
    assert scores["d1"] > scores["d2"]
    assert scores["d1"] > scores["d3"]
    assert mod.bm25_scores("", t1_docs) == {}
    assert mod.bm25_scores("auth", []) == {}


def test_bm25_matches_hand_computed_score():
    docs = [{"id": "a", "text": "apple banana"}, {"id": "b", "text": "apple apple cherry"}]
    scores = mod.bm25_scores("apple", docs)
    idf = math.log((2 - 2 + 0.5) / (2 + 0.5) + 1.0)
    assert math.isclose(scores["a"], idf * 1 * 2.5 / (1 + 1.5 * (0.25 + 0.75 * 2 / 2.5)), rel_tol=1e-6)
    assert math.isclose(scores["b"], idf * 2 * 2.5 / (2 + 1.5 * (0.25 + 0.75 * 3 / 2.5)), rel_tol=1e-6)


def test_rrf_ignores_raw_scale_and_breaks_ties():
    merged = mod.reciprocal_rank_fusion([["a", "b", "c"], ["b", "a", "d"]], k=60)
    ids = [m[0] for m in merged]
    assert set(ids[:2]) == {"a", "b"}
    assert ids[0] == "a"  # deterministic tie-break doc_id ASC
    assert math.isclose(merged[0][1], 1 / 61 + 1 / 62, rel_tol=1e-6)


def test_hybrid_search_enforces_tenant_acl_prefilter():
    res = mod.hybrid_search(
        query="AUTH-1003 login",
        query_embedding=[0.95, 0.1, 0.0],
        docs=DOCS,
        tenant_id="t1",
        top_k=3,
    )
    ids = [r["id"] for r in res]
    assert "d4" not in ids, "Tenant isolation violated: leaked t2 doc!"
    assert ids[0] == "d1"
    assert len(res) == 3
    assert all("rrf_score" in r for r in res)


def test_hybrid_search_uses_the_lexical_list():
    # The embedding points at d1, but only d3 contains the query words.
    res = mod.hybrid_search("refund rules", [0.95, 0.1, 0.0], DOCS, tenant_id="t1", top_k=3)
    assert res[0]["id"] == "d3"


def test_hybrid_search_empty_tenant_returns_empty():
    assert mod.hybrid_search("AUTH-1003", [1.0, 0.0, 0.0], DOCS, tenant_id="missing") == []
