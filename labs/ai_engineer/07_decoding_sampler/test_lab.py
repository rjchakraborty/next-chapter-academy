"""Automated grader for Lab 07: Decoding Sampler."""

from __future__ import annotations

import importlib.util
import math
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load():
    spec = importlib.util.spec_from_file_location("lab07_impl", IMPL_PATH)
    assert spec and spec.loader
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


mod = _load()


def test_softmax_stability_and_temperature():
    p_low = mod.softmax_with_temperature([4.0, 2.0, 1.0], 0.5)
    p_mid = mod.softmax_with_temperature([4.0, 2.0, 1.0], 1.0)
    assert math.isclose(sum(p_mid), 1.0, rel_tol=1e-6)
    assert p_low[0] > p_mid[0]
    # Numerical stability with large logits
    huge = mod.softmax_with_temperature([1000.0, 1001.0, 999.0], 1.0)
    assert math.isclose(sum(huge), 1.0, rel_tol=1e-6)
    # Greedy at temp=0
    assert mod.softmax_with_temperature([1.0, 5.0, 2.0], 0.0) == [0.0, 1.0, 0.0]
    with pytest.raises(ValueError):
        mod.softmax_with_temperature([], 1.0)
    with pytest.raises(ValueError):
        mod.softmax_with_temperature([1.0, 2.0], -0.5)


def test_top_p_filter():
    kept = mod.top_p_filter([0.1, 0.6, 0.25, 0.05], p=0.85)
    assert kept[0] == 0.0 and kept[3] == 0.0
    assert math.isclose(sum(kept), 1.0, rel_tol=1e-6)
    assert kept[1] > kept[2] > 0.0
    # The token that crosses the threshold is kept: 0.6 < 0.7, so 0.25 joins it.
    crossing = mod.top_p_filter([0.1, 0.6, 0.25, 0.05], p=0.7)
    assert math.isclose(crossing[1], 0.6 / 0.85, rel_tol=1e-6)
    with pytest.raises(ValueError):
        mod.top_p_filter([0.5, 0.5], p=0.0)


def test_greedy_or_sample():
    assert mod.greedy_or_sample([1.0, 4.0, 2.0], temperature=0.0, rng_val=0.9) == 1
    idx0 = mod.greedy_or_sample([4.0, 2.0, 1.0], temperature=1.0, top_p=0.9, rng_val=0.05)
    idx_tail = mod.greedy_or_sample([4.0, 2.0, 1.0], temperature=1.0, top_p=0.9, rng_val=0.97)
    assert idx0 == 0
    assert idx_tail == 1  # without top-p, rng 0.97 would pick token 2
