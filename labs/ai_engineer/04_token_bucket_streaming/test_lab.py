"""Automated grader for Lab 04: Token-Bucket Rate Limiter + SSE Assembler."""

from __future__ import annotations

import importlib.util
import math
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load_impl():
    spec = importlib.util.spec_from_file_location("lab04_impl", IMPL_PATH)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


mod = _load_impl()


def test_token_bucket_burst_and_refill():
    tb = mod.TokenBucket(capacity=5, refill_per_sec=2.0, now=10.0)
    assert tb.allow(3, now=10.0) is True
    assert tb.allow(3, now=10.0) is False  # only 2 left
    assert tb.allow(2, now=10.0) is True
    assert tb.allow(1, now=10.0) is False
    # After 1.5s, 3 tokens refill
    assert tb.allow(3, now=11.5) is True
    assert tb.allow(1, now=11.5) is False
    # Long idle caps at capacity=5
    assert tb.allow(5, now=100.0) is True
    assert tb.allow(1, now=100.0) is False


def test_token_bucket_ignores_clock_going_backwards():
    tb = mod.TokenBucket(capacity=5, refill_per_sec=1.0, now=10.0)
    assert tb.allow(5, now=10.0) is True
    assert tb.allow(1, now=4.0) is False
    assert tb.allow(1, now=10.0) is False  # rewinding last_refill would mint 6 free tokens


def test_sse_assembler_split_json_and_keepalive():
    asm = mod.SSEAssembler()
    assert asm.feed(": keep-alive\n\n") == []
    assert asm.feed('data: {"tok') == []
    ev1 = asm.feed('en": "Hello"}\r\n\r\ndata: {"token": " world"}\n\n')
    assert ev1 == [{"token": "Hello"}, {"token": " world"}]
    # A chunk boundary between '\r' and '\n' must still end the frame.
    assert asm.feed('data: {"token": "!"}\r\n\r') == []
    assert asm.feed("\n") == [{"token": "!"}]
    ev2 = asm.feed("data: [DONE]\n\n")
    assert ev2 == []


def test_stream_metrics():
    m = mod.compute_stream_metrics(start_ts=1.0, token_timestamps=[1.4, 1.45, 1.50, 1.55])
    assert math.isclose(m["ttft_ms"], 400.0, rel_tol=1e-5)
    assert math.isclose(m["tpot_ms"], 50.0, rel_tol=1e-5)
    assert math.isclose(m["tokens_per_sec"], 20.0, rel_tol=1e-5)

    single = mod.compute_stream_metrics(start_ts=0.0, token_timestamps=[0.25])
    assert math.isclose(single["ttft_ms"], 250.0, rel_tol=1e-5)
    assert single["tpot_ms"] == 0.0

    with pytest.raises(ValueError):
        mod.compute_stream_metrics(0.0, [])
