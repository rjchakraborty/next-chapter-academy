"""Lab 01: Hybrid Retrieval (BM25 + Dense Cosine + RRF + Tenant ACL Pre-Filter).

Hand-coding goal: implement all 4 functions without external libraries.
Run grader: pytest -q test_lab.py # 01_hybrid_rag_rrf
"""

from __future__ import annotations

import math
import re
from collections import Counter
from typing import Any


def tokenize(text: str) -> list[str]:
    """Lowercase alphanumeric tokenizer preserving hyphens inside codes like AUTH-1003."""
    return re.findall(r"[a-z0-9]+(?:-[a-z0-9]+)*", (text or "").lower())


def cosine_similarity(a: list[float], b: list[float]) -> float:
    """Return cosine similarity between equal-length vectors a and b.

    Edge cases:
    - Raise ValueError if lengths differ.
    - Return 0.0 if either vector has zero norm or is empty.
    """
    raise NotImplementedError("TODO: implement cosine_similarity by hand")


def bm25_scores(
    query: str,
    docs: list[dict[str, Any]],
    k1: float = 1.5,
    b: float = 0.75,
) -> dict[str, float]:
    """Compute BM25 lexical scores for each doc ({'id': str, 'text': str}).

    Use smoothed IDF: ln((N - df + 0.5) / (df + 0.5) + 1.0).
    Return {} if the query has no tokens or docs is empty. Otherwise return one score
    per doc id, with 0.0 for docs that match no query term.
    """
    raise NotImplementedError("TODO: implement bm25_scores by hand")


def reciprocal_rank_fusion(
    ranked_lists: list[list[str]],
    k: int = 60,
) -> list[tuple[str, float]]:
    """Merge ranked doc ID lists using RRF: sum(1 / (k + rank_1_based)).

    Return list of (doc_id, rrf_score) sorted by score DESC, then doc_id ASC.
    """
    raise NotImplementedError("TODO: implement reciprocal_rank_fusion by hand")


def hybrid_search(
    query: str,
    query_embedding: list[float],
    docs: list[dict[str, Any]],
    tenant_id: str,
    top_k: int = 5,
    rrf_k: int = 60,
) -> list[dict[str, Any]]:
    """Pre-filter docs strictly by tenant_id BEFORE scoring, then run BM25 + dense + RRF.

    Each doc dict has: {'id', 'text', 'embedding', 'tenant_id'}.
    Leave docs with a BM25 score of 0 out of the lexical ranked list (they did not match).
    Return top_k dicts with {'id', 'text', 'rrf_score'} ordered best first.
    Never leak docs belonging to another tenant_id!
    """
    raise NotImplementedError("TODO: implement hybrid_search with ACL pre-filtering")
