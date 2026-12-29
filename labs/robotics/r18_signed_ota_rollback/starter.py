"""Lab r18: HMAC-Signed OTA Verification, Anti-Rollback & A/B Slot Rollback.

Hand-coding goal: implement signing helpers and ABUpdater using stdlib only.

HMAC keeps this lab stdlib-only. Real fleets sign with a private key (RSA or ECDSA) and ship
only the public key, because an HMAC key read from one robot could sign firmware for all.
"""

from __future__ import annotations

import hashlib
import hmac
import json
from typing import Any


def canonical_manifest_bytes(manifest: dict[str, Any]) -> bytes:
    """Serialize manifest without its 'signature' key using canonical sorted JSON."""
    raise NotImplementedError("TODO: implement canonical_manifest_bytes")


def sign_manifest(manifest: dict[str, Any], secret_key: bytes) -> str:
    """Return lowercase hex HMAC-SHA256 digest over canonical_manifest_bytes."""
    raise NotImplementedError("TODO: implement sign_manifest")


def verify_manifest_signature(manifest: dict[str, Any], secret_key: bytes) -> bool:
    """Verify manifest['signature'] using constant-time hmac.compare_digest."""
    raise NotImplementedError("TODO: implement verify_manifest_signature")


def verify_firmware_payload(payload: bytes, expected_sha256: str) -> bool:
    """Verify payload SHA-256 hex digest using constant-time comparison."""
    raise NotImplementedError("TODO: implement verify_firmware_payload")


class ABUpdater:
    """A/B partition OTA state machine with monotonic anti-rollback protection."""

    def __init__(self, secret_key: bytes, initial_version: int = 1, active_slot: str = "A") -> None:
        if active_slot not in {"A", "B"}:
            raise ValueError("active_slot must be 'A' or 'B'.")
        if isinstance(initial_version, bool) or initial_version < 1:
            raise ValueError("initial_version must be an integer >= 1.")
        other = "B" if active_slot == "A" else "A"
        self.secret_key = secret_key
        self.active_slot = active_slot
        self.rollback_floor = initial_version
        self.slots: dict[str, dict[str, Any]] = {
            active_slot: {"version": initial_version, "state": "confirmed"},
            other: {"version": 0, "state": "empty"},
        }

    def apply_ota(self, manifest: dict[str, Any], payload: bytes) -> dict[str, Any]:
        """Validate signed manifest + payload hash + version monotonicity, then stage to standby slot.

        Reject reasons, checked in this order (a rejection returns the current slot and version):
        - 'PENDING_BOOT': refuse new OTA while active slot is still 'pending'.
        - 'INVALID_MANIFEST': missing/invalid 'version' (int, not bool), 'sha256' (str), or 'signature' (str).
        - 'BAD_SIGNATURE': HMAC verification failed.
        - 'PAYLOAD_HASH_MISMATCH': SHA-256 mismatch.
        - 'ROLLBACK_BLOCKED': version <= max(active_version, rollback_floor).

        On success: mark inactive slot {'version': version, 'state': 'pending'},
        switch active_slot to it, do NOT update rollback_floor until confirm_boot().
        Return {'accepted': bool, 'reason': str, 'active_slot': str, 'version': int}.
        """
        raise NotImplementedError("TODO: implement ABUpdater.apply_ota")

    def confirm_boot(self) -> dict[str, Any]:
        """Confirm a pending boot, promote rollback_floor to the active version.

        Raise ValueError if the active slot is not in 'pending' state.
        Return {'active_slot': str, 'version': int, 'rollback_floor': int, 'state': 'confirmed'}.
        """
        raise NotImplementedError("TODO: implement ABUpdater.confirm_boot")

    def handle_boot_failure(self) -> dict[str, Any]:
        """Mark pending active slot 'invalid' and atomically roll back to confirmed standby slot.

        Raise ValueError if active slot is not 'pending' or standby slot is not 'confirmed'.
        Return {'rolled_back_from': str, 'active_slot': str, 'version': int, 'rollback_floor': int}.
        """
        raise NotImplementedError("TODO: implement ABUpdater.handle_boot_failure")
