"""Lab 07: Decoding Sampler (Softmax, Temperature, and Top-P Filtering).

Hand-coding goal: implement the exact token-selection pipeline inside an LLM.
Steps:
1. Implement softmax_with_temperature(logits, temperature).
2. Implement top_p_filter(probs, p).
3. Implement greedy_or_sample(logits, temperature, top_p, rng_val).
"""

from __future__ import annotations

import math


def softmax_with_temperature(logits: list[float], temperature: float = 1.0) -> list[float]:
    """Convert raw logits into probabilities that sum to 1.0.

    Steps:
    1. Raise ValueError if logits is empty or temperature < 0.
    2. If temperature == 0, return a one-hot list with 1.0 at the first max logit index.
    3. Divide every logit by temperature.
    4. Subtract max(scaled) for numerical stability before calling math.exp().
    5. Divide each exp value by the sum of all exp values and return the list.
    """
    raise NotImplementedError("TODO: implement softmax_with_temperature by hand")


def top_p_filter(probs: list[float], p: float = 0.9) -> list[float]:
    """Apply nucleus (top-p) filtering and renormalize remaining probabilities to sum to 1.0.

    Steps:
    1. Raise ValueError if probs is empty or p is not in (0, 1].
    2. Pair each probability with its original index and sort descending by probability.
    3. Walk sorted pairs, keeping items until running cumulative sum >= p (always keep at least 1).
    4. Build a zeroed result list of len(probs), fill kept indices divided by kept sum, and return it.
    """
    raise NotImplementedError("TODO: implement top_p_filter by hand")


def greedy_or_sample(
    logits: list[float],
    temperature: float = 1.0,
    top_p: float = 1.0,
    rng_val: float = 0.0,
) -> int:
    """Return the selected token index using temperature, optional top-p, and uniform rng_val in [0, 1).

    Steps:
    1. Compute probs = softmax_with_temperature(logits, temperature).
    2. If top_p < 1.0 and temperature > 0, apply probs = top_p_filter(probs, top_p).
    3. Walk probs keeping a running cumulative sum; return the first index where cumulative > rng_val.
    4. Fallback to len(probs) - 1 for floating-point edge cases.
    """
    raise NotImplementedError("TODO: implement greedy_or_sample by hand")
