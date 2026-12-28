"""Lab 03: RAG & Agent Eval Harness (Recall@K, MRR, NDCG@K & CI Regression Gate).

Hand-coding goal: replace 'vibes-based prompting' with exact retrieval math & CI gates.
Run grader: pytest -q test_lab.py # 03_llm_eval_harness
"""

from __future__ import annotations

import math
from typing import Any


def recall_at_k(retrieved: list[str], relevant: set[str], k: int) -> float:
    """Fraction of relevant doc IDs found inside retrieved[:k].

    Return 0.0 if relevant is empty or k <= 0.
    """
    raise NotImplementedError("TODO: implement recall_at_k by hand")


def reciprocal_rank(retrieved: list[str], relevant: set[str]) -> float:
    """1 / (1-based rank of FIRST relevant doc), or 0.0 if none found."""
    raise NotImplementedError("TODO: implement reciprocal_rank by hand")


def ndcg_at_k(retrieved: list[str], relevance_grades: dict[str, int], k: int) -> float:
    """Normalized Discounted Cumulative Gain @ K.

    DCG  = sum((2**rel - 1) / log2(rank + 1)) for rank=1..k
    IDCG = DCG of ideal descending order of relevance_grades values[:k]
    Return 0.0 if IDCG == 0 or k <= 0.
    """
    raise NotImplementedError("TODO: implement ndcg_at_k by hand")


def groundedness_overlap(answer_claims: list[str], context_text: str, min_token_ratio: float = 0.6) -> float:
    """Deterministic lexical groundedness proxy: fraction of claims whose content words
    appear in context_text at >= min_token_ratio.
    Return 1.0 if answer_claims is empty.
    """
    raise NotImplementedError("TODO: implement groundedness_overlap by hand")


def evaluate_regression_gate(
    baseline: dict[str, float],
    candidate: dict[str, float],
    max_drop: float = 0.03,
) -> dict[str, Any]:
    """Compare candidate metrics against baseline metrics.

    Fail CI if ANY shared metric drops by MORE than max_drop (baseline - candidate > max_drop).
    Return {'passed': bool, 'deltas': {k: round(cand - base, 4)}, 'regressions': list[str]}.
    """
    raise NotImplementedError("TODO: implement evaluate_regression_gate by hand")
