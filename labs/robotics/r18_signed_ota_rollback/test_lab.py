"""Deterministic tests for Lab r18: HMAC-Signed OTA & A/B Slot Rollback."""

from __future__ import annotations

import hashlib

import pytest

from starter import (
    ABUpdater,
    canonical_manifest_bytes,
    sign_manifest,
    verify_firmware_payload,
    verify_manifest_signature,
)

KEY = b"bench-ota-signing-secret-v1"


def _make_signed(payload: bytes, version: int, key: bytes = KEY) -> dict:
    manifest = {
        "version": version,
        "sha256": hashlib.sha256(payload).hexdigest(),
        "board": "esp32-s3",
    }
    manifest["signature"] = sign_manifest(manifest, key)
    return manifest


def test_canonical_bytes_ignores_signature_and_key_order():
    m1 = {"b": 2, "a": 1, "signature": "aaa"}
    m2 = {"a": 1, "b": 2, "signature": "bbb"}
    assert canonical_manifest_bytes(m1) == canonical_manifest_bytes(m2)


def test_signature_and_payload_hash_verification():
    payload = b"firmware-image-v2"
    manifest = _make_signed(payload, version=2)
    assert verify_manifest_signature(manifest, KEY) is True
    assert verify_manifest_signature(manifest, b"wrong-key") is False
    assert verify_firmware_payload(payload, manifest["sha256"]) is True
    assert verify_firmware_payload(payload + b"!", manifest["sha256"]) is False


def test_ab_updater_nominal_upgrade_and_confirm():
    updater = ABUpdater(KEY, initial_version=1, active_slot="A")
    payload = b"fw-v2"
    res = updater.apply_ota(_make_signed(payload, 2), payload)
    assert res == {"accepted": True, "reason": "OK", "active_slot": "B", "version": 2}
    assert updater.rollback_floor == 1  # Not raised before confirm_boot

    confirmed = updater.confirm_boot()
    assert confirmed == {"active_slot": "B", "version": 2, "rollback_floor": 2, "state": "confirmed"}


def test_ab_updater_rejects_bad_sig_and_tampered_payload():
    updater = ABUpdater(KEY, initial_version=1, active_slot="A")
    payload = b"fw-v2"
    bad_sig = _make_signed(payload, 2, key=b"attacker")
    assert updater.apply_ota(bad_sig, payload)["reason"] == "BAD_SIGNATURE"

    good_manifest = _make_signed(payload, 2)
    assert updater.apply_ota(good_manifest, b"corrupted")["reason"] == "PAYLOAD_HASH_MISMATCH"
    assert updater.active_slot == "A"


def test_ab_updater_anti_rollback_blocks_same_or_older_version():
    updater = ABUpdater(KEY, initial_version=3, active_slot="A")
    for bad_ver in (1, 2, 3):
        payload = f"fw-v{bad_ver}".encode()
        res = updater.apply_ota(_make_signed(payload, bad_ver), payload)
        assert res["accepted"] is False
        assert res["reason"] == "ROLLBACK_BLOCKED"


def test_ab_updater_atomic_rollback_on_boot_failure():
    updater = ABUpdater(KEY, initial_version=2, active_slot="A")
    payload = b"bad-boot-v3"
    assert updater.apply_ota(_make_signed(payload, 3), payload)["accepted"] is True
    assert updater.active_slot == "B"

    # Cannot apply another OTA while pending.
    assert updater.apply_ota(_make_signed(b"v4", 4), b"v4")["reason"] == "PENDING_BOOT"

    rb = updater.handle_boot_failure()
    assert rb == {"rolled_back_from": "B", "active_slot": "A", "version": 2, "rollback_floor": 2}
    assert updater.slots["B"]["state"] == "invalid"
    assert updater.slots["A"]["state"] == "confirmed"

    with pytest.raises(ValueError):
        updater.confirm_boot()
    with pytest.raises(ValueError):
        updater.handle_boot_failure()


def test_ab_updater_rejects_invalid_manifest_and_bool_version():
    updater = ABUpdater(KEY, initial_version=1, active_slot="A")
    assert updater.apply_ota({"version": True, "sha256": "abc", "signature": "def"}, b"x")["reason"] == "INVALID_MANIFEST"
    assert updater.apply_ota({"version": 2}, b"x")["reason"] == "INVALID_MANIFEST"
