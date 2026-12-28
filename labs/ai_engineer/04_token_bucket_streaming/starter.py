"""Lab 04: Token-Bucket Rate Limiter + SSE Stream Assembler & TTFT/TPOT Metrics.

Read LESSON.md first if any concept feels unfamiliar. It walks through Python
asyncio, token buckets, split-chunk SSE framing, and TTFT/TPOT math from scratch.

Hand-coding goal: implement the three NotImplementedError stubs below without
modifying test_lab.py.
Run grader: pytest -q test_lab.py # 04_token_bucket_streaming
"""

from __future__ import annotations

import json
from typing import Any


class TokenBucket:
    """Deterministic token bucket rate limiter using an injectable clock `now`.

    Think of a tank holding up to `capacity` tokens that refills steadily at
    `refill_per_sec` tokens per second. Refill is computed lazily whenever
    `allow` is called, so no background timer thread is needed.
    """

    def __init__(self, capacity: float, refill_per_sec: float, now: float = 0.0) -> None:
        self.capacity = float(capacity)
        self.refill_per_sec = float(refill_per_sec)
        self.tokens = float(capacity)
        self.last_refill = float(now)

    def allow(self, cost: float = 1.0, now: float = 0.0) -> bool:
        """Refill lazily based on elapsed time, then decide whether to allow `cost`.

        Step-by-step checklist:
        1. Compute elapsed seconds since self.last_refill. Clamp at 0.0 so a
           backwards timestamp never removes tokens from the bucket.
        2. Add (elapsed * self.refill_per_sec) to self.tokens, capped so it
           never exceeds self.capacity.
        3. Move self.last_refill forward safely (do not rewind it if `now` is
           older than self.last_refill).
        4. If self.tokens >= cost, deduct cost from self.tokens and return True.
        5. Otherwise leave self.tokens unchanged and return False.

        Returns True if the request is allowed, False if rate-limited.
        """
        # Step 1: Calculate non-negative elapsed time since self.last_refill.
        # Step 2: Refill self.tokens and cap at self.capacity.
        # Step 3: Update self.last_refill without moving backwards.
        # Step 4-5: Spend cost and return True if enough tokens exist; else False.
        raise NotImplementedError("TODO: implement TokenBucket.allow by hand")


class SSEAssembler:
    """Assemble fragmented SSE network chunks into parsed JSON token events.

    TCP can split a stream anywhere, even inside a JSON key or between '\\r' and
    '\\n'. Keep incomplete trailing text inside self._buffer until a blank line
    ('\\n\\n' after CRLF normalization) finishes the frame.
    """

    def __init__(self) -> None:
        self._buffer: str = ""

    def feed(self, chunk: str) -> list[dict[str, Any]]:
        """Buffer an incoming chunk and return all newly completed JSON events.

        Step-by-step checklist:
        1. Append `chunk` onto self._buffer so partial frames survive across calls.
        2. Replace '\\r\\n' with '\\n' in self._buffer to normalize Windows/HTTP
           line endings before splitting.
        3. Split self._buffer on '\\n\\n' (the blank-line event boundary).
        4. Keep the final piece in self._buffer because it is incomplete (or ''
           if the buffer ended cleanly with '\\n\\n'). Treat all earlier pieces as
           complete event frames.
        5. Create an empty list for parsed event dictionaries.
        6. For each complete frame, split it into lines on '\\n'.
        7. Skip empty lines and comment/keepalive lines starting with ':'.
        8. For a line starting with 'data:', extract the payload after the prefix
           and strip surrounding whitespace.
        9. Skip the end-of-stream sentinel payload '[DONE]' (it is not JSON).
        10. Parse remaining payloads with json.loads and append the dict.
        11. Return the list of parsed dicts emitted from this chunk.
        """
        # Step 1: Append incoming chunk to self._buffer.
        # Step 2: Normalize CRLF ('\r\n') to LF ('\n').
        # Step 3-4: Split on '\n\n', save the trailing incomplete piece in self._buffer.
        # Step 5-10: Parse each complete frame's 'data:' JSON line (skip ':' and '[DONE]').
        # Step 11: Return the collected list of dicts.
        raise NotImplementedError("TODO: implement SSEAssembler.feed by hand")


def compute_stream_metrics(start_ts: float, token_timestamps: list[float]) -> dict[str, float]:
    """Compute latency and throughput metrics for one streamed LLM response.

    Step-by-step checklist:
    1. If token_timestamps is empty, raise ValueError (TTFT is undefined).
    2. Compute ttft_ms as (first token timestamp - start_ts) * 1000.0.
    3. If there are fewer than 2 tokens, there are no consecutive gaps, so set
       tpot_ms to 0.0.
    4. Otherwise, compute the mean gap in seconds between consecutive emitted
       tokens (remember N tokens have N - 1 gaps, not N) and multiply by 1000.0
       to convert to milliseconds.
    5. Compute tokens_per_sec as 1000.0 / tpot_ms when tpot_ms > 0.0; otherwise
       set tokens_per_sec to 0.0 to avoid dividing by zero.
    6. Return {'ttft_ms': float, 'tpot_ms': float, 'tokens_per_sec': float}.
    """
    # Step 1: Guard against empty token_timestamps by raising ValueError.
    # Step 2: Compute ttft_ms from the first emitted token timestamp.
    # Step 3-4: Compute tpot_ms across consecutive token gaps (0.0 if < 2 tokens).
    # Step 5: Compute tokens_per_sec safely (0.0 if tpot_ms == 0.0).
    # Step 6: Return the three-key float dictionary.
    raise NotImplementedError("TODO: implement compute_stream_metrics by hand")
