"""Lab 12: Optimistic Locking Account Store & Stampede-Safe TTL Cache.

Hand-coding goal: defend Postgres ACID transactions and Redis stampede control.
"""

from __future__ import annotations

from typing import Any, Callable


class OptimisticAccountStore:
    """In-memory model of Postgres optimistic versioned balance updates."""

    def __init__(self, balances: dict[str, int]) -> None:
        self._rows: dict[str, dict[str, int]] = {k: {"balance": int(v), "version": 1} for k, v in balances.items()}

    def read(self, account_id: str) -> tuple[int, int]:
        """Return (balance, version) or raise KeyError."""
        row = self._rows[account_id]
        return row["balance"], row["version"]

    def withdraw_optimistic(self, account_id: str, amount: int, expected_version: int) -> dict[str, Any]:
        """Attempt conditional debit ONLY if version matches expected_version AND balance >= amount.

        Check the version first: a stale reader gets 'version_conflict' even if funds are also short.

        Return:
        - {'ok': True, 'balance': new_balance, 'version': new_version} on success (increment version by 1)
        - {'ok': False, 'reason': 'version_conflict'} if version drifted
        - {'ok': False, 'reason': 'insufficient_funds'} if balance < amount
        Raise ValueError if amount <= 0.
        """
        raise NotImplementedError("TODO: implement withdraw_optimistic by hand")


class StampedeSafeTTLCache:
    """Cache-aside TTL store: repeat reads inside the TTL never reload, jitter spreads expiry.

    This single-threaded model does not cover concurrent misses. In production, also take a
    per-key lock (single-flight) so only one worker runs the loader while the others wait.
    """

    def __init__(self, base_ttl: float = 60.0) -> None:
        self.base_ttl = float(base_ttl)
        self._store: dict[str, tuple[Any, float]] = {}

    def get_or_load(
        self,
        key: str,
        loader: Callable[[], Any],
        now: float,
        jitter_sec: float = 0.0,
    ) -> Any:
        """Return cached value if key exists and now < expires_at.
        Otherwise call loader() ONCE, store with expiry now + base_ttl + max(0.0, jitter_sec), and return it.
        """
        raise NotImplementedError("TODO: implement StampedeSafeTTLCache.get_or_load by hand")
