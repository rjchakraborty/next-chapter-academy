"""Automated grader for Lab 03: RAG & Agent Eval Harness."""

from __future__ import annotations

import importlib.util
import math
import os
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load_impl():
    spec = importlib.util.spec_from_file_location("lab03_impl", IMPL_PATH)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


mod = _load_impl()


def test_recall_and_mrr():
    assert math.isclose(mod.recall_at_k(["a", "b", "c"], {"b", "d"}, 2), 0.5, rel_tol=1e-6)
    assert math.isclose(mod.recall_at_k(["a", "b", "c"], {"b", "c"}, 2), 0.5, rel_tol=1e-6)
    assert mod.recall_at_k(["a", "b"], set(), 2) == 0.0
    assert math.isclose(mod.reciprocal_rank(["x", "b", "c"], {"b", "c"}), 0.5, rel_tol=1e-6)
    assert mod.reciprocal_rank(["x", "y"], {"z"}) == 0.0


def test_ndcg_at_k():
    grades = {"d1": 3, "d2": 1, "d3": 2}
    # Perfect order gives 1.0
    assert math.isclose(mod.ndcg_at_k(["d1", "d3", "d2"], grades, 3), 1.0, rel_tol=1e-6)
    # Worse order: DCG = 1/log2(2) + 7/log2(3) + 3/log2(4), IDCG = 7/log2(2) + 3/log2(3) + 1/log2(4)
    suboptimal = mod.ndcg_at_k(["d2", "d1", "d3"], grades, 3)
    assert math.isclose(suboptimal, 0.7363, abs_tol=1e-4)
    # The ideal order uses all graded docs, not only the retrieved ones.
    assert math.isclose(mod.ndcg_at_k(["d2"], grades, 1), 1 / 7, rel_tol=1e-6)
    assert mod.ndcg_at_k(["d1"], {}, 3) == 0.0


def test_groundedness_overlap():
    ctx = "Acme Corp offers a 30 day full refund on annual plans billed online."
    claims = [
        "Acme Corp offers a 30 day refund on annual plans",
        "Customers receive free lifetime hardware upgrades globally",
    ]
    assert math.isclose(mod.groundedness_overlap(claims, ctx, 0.6), 0.5, rel_tol=1e-6)
    assert mod.groundedness_overlap([], ctx) == 1.0


def test_regression_gate():
    base = {"recall@5": 0.85, "mrr": 0.72, "groundedness": 0.90}
    good = {"recall@5": 0.83, "mrr": 0.75, "groundedness": 0.89}
    bad = {"recall@5": 0.80, "mrr": 0.73, "groundedness": 0.91}

    g = mod.evaluate_regression_gate(base, good, max_drop=0.03)
    assert g["passed"] is True
    assert g["regressions"] == []

    b = mod.evaluate_regression_gate(base, bad, max_drop=0.03)
    assert b["passed"] is False
    assert "recall@5" in b["regressions"]
