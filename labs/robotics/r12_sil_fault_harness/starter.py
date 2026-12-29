"""Lab r12: SIL Fault-Injection Harness & CI Regression Comparator.

Hand-coding goal: implement LatencyRingBuffer, run_sil_closed_loop, and compare_sil_regression.
"""

from __future__ import annotations

from collections import deque
from typing import Any


class LatencyRingBuffer:
    """Fixed-delay ring buffer simulating sensor transport latency in ticks."""

    def __init__(self, delay_steps: int) -> None:
        if delay_steps < 0:
            raise ValueError("delay_steps must be non-negative.")
        self.delay_steps = delay_steps
        self._buf: deque[float] = deque()

    def push(self, value: float) -> float | None:
        """Push a new sample and return the sample delayed by delay_steps.

        - When delay_steps == 0, return value immediately.
        - When fewer than delay_steps + 1 samples have been pushed, return None.
        - Otherwise pop and return the oldest sample.
        """
        raise NotImplementedError("TODO: implement LatencyRingBuffer.push")


def run_sil_closed_loop(
    setpoint: float,
    steps: int,
    dt_s: float,
    kp: float,
    max_u: float,
    delay_steps: int = 0,
    dropout_steps: set[int] | None = None,
    initial_pos: float = 0.0,
    plant_gain: float = 1.0,
) -> dict[str, Any]:
    """Run a deterministic first-order SIL control loop with latency & dropouts.

    Plant: pos_{k+1} = pos_k + plant_gain * u_k * dt_s.
    At step k:
    - Push true pos_k into LatencyRingBuffer(delay_steps) -> delayed.
    - If k in dropout_steps, measurement is None (increment dropped_count).
    - Otherwise measurement is delayed (which is None during initial fill).
    - If measurement is not None, update last_valid_meas = measurement.
    - If last_valid_meas is None, u = 0.0; else u = clamp(kp * (setpoint - last_valid_meas), -max_u, max_u).
    - Track trajectory (list of pos values AFTER each step update), final_error
      = abs(setpoint - final_pos), max_error = largest abs(setpoint - pos) in trajectory,
      max_overshoot = furthest travel past setpoint in the direction of
      setpoint - initial_pos (0.0 if never passed).

    Raise ValueError if steps <= 0, dt_s <= 0, max_u < 0, delay_steps < 0.
    Return dict with keys:
      'final_pos', 'final_error', 'max_error', 'max_overshoot',
      'dropped_count', 'trajectory'.
    """
    raise NotImplementedError("TODO: implement run_sil_closed_loop")


def compare_sil_regression(
    baseline: dict[str, Any],
    candidate: dict[str, Any],
    max_final_error_delta: float = 0.05,
    max_overshoot_delta: float = 0.05,
    max_error_limit: float | None = None,
) -> dict[str, Any]:
    """Compare candidate SIL metrics against baseline for CI pass/fail gating.

    Fail reasons:
    - 'FINAL_ERROR_REGRESSION' if candidate.final_error - baseline.final_error > max_final_error_delta
    - 'OVERSHOOT_REGRESSION' if candidate.max_overshoot - baseline.max_overshoot > max_overshoot_delta
    - 'FINAL_ERROR_LIMIT' if max_error_limit is not None and candidate.final_error > max_error_limit

    Raise ValueError if tolerances are negative.
    Return dict with keys: 'passed', 'reasons', 'final_error_delta', 'overshoot_delta'.
    """
    raise NotImplementedError("TODO: implement compare_sil_regression")
