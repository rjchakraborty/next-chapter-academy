"""Automated grader for Lab 09: MCP Read-Only SQL Sandbox."""

from __future__ import annotations

import importlib.util
import os
from pathlib import Path

import pytest

LAB_DIR = Path(__file__).resolve().parent
IMPL_PATH = Path(os.environ.get("LAB_IMPL_PATH", str(LAB_DIR / "starter.py")))


def _load():
    spec = importlib.util.spec_from_file_location("lab09_impl", IMPL_PATH)
    assert spec and spec.loader
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


mod = _load()


def test_validate_readonly_sql():
    ok, msg = mod.validate_readonly_sql("SELECT id, total FROM orders WHERE status = 'paid'")
    assert ok and msg == ""
    for evil in [
        "DELETE FROM orders",
        "SELECT 1; DROP TABLE users",
        "SELECT * FROM users -- bypass",
        "SELECT /* trick */ * FROM secrets",
        "UPDATE orders SET total = 0",
        "SELECT 1; SELECT 2",
        "select * from (drop table users) x",
        "SELECT * FROM orders WHERE note = 'created'",  # 'created' contains create substring, must NOT false-fail!
    ]:
        res_ok, _ = mod.validate_readonly_sql(evil)
        if "note = 'created'" in evil:
            assert res_ok is True
        else:
            assert res_ok is False, f"Must reject: {evil}"


def test_enforce_tenant_and_limit():
    wrapped = mod.enforce_tenant_and_limit("SELECT id, tenant_id, amount FROM orders;", "acme_1", max_rows=25)
    assert "tenant_id = 'acme_1'" in wrapped
    assert "LIMIT 25" in wrapped
    assert ";" not in wrapped
    with pytest.raises(ValueError):
        mod.enforce_tenant_and_limit("DROP TABLE orders", "acme_1")
    with pytest.raises(ValueError):
        mod.enforce_tenant_and_limit("SELECT * FROM orders", "bad' OR '1'='1")


def test_redact_tool_error():
    raw = "Connection failed postgres://admin:s3cr3t@db.internal:5432/prod with key sk-proj1234567890abcdef at /etc/secrets/db.pem"
    clean = mod.redact_tool_error(raw)
    assert "s3cr3t" not in clean
    assert "sk-proj1234567890" not in clean
    assert "/etc/secrets/db.pem" not in clean
    assert len(clean) <= 160
