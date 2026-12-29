"""Lab 09: MCP Read-Only SQL Sandbox & Zero-Trust Tenant Guard.

Hand-coding goal: defend an internal PostgreSQL MCP tool against injection & data leaks.

This filter is one layer, not the whole defence. Model-written SQL can still fake the tenant
column (SELECT 'acme_1' AS tenant_id, ...) or call risky functions. In production, also use a
read-only database role plus PostgreSQL row-level security keyed to the verified tenant.
"""

from __future__ import annotations


def validate_readonly_sql(sql: str) -> tuple[bool, str]:
    """Allow ONLY a single clean SELECT statement.

    Reject with (False, reason) if:
    - empty or does not start with SELECT (case-insensitive)
    - contains SQL comment markers ('--', '/*', '*/')
    - contains a semicolon anywhere except one optional trailing semicolon (multi-statement)
    - contains forbidden keywords as whole words: INSERT, UPDATE, DELETE, DROP, ALTER, TRUNCATE, GRANT, REVOKE, CREATE
      (a keyword inside a string literal may be rejected too; failing closed is fine here)
    Return (True, '') for valid read-only SELECT statements.
    """
    raise NotImplementedError("TODO: implement validate_readonly_sql by hand")


def enforce_tenant_and_limit(sql: str, verified_tenant_id: str, max_rows: int = 50) -> str:
    """Wrap a validated SELECT inside a strict server-verified tenant filter + LIMIT cap.

    Steps:
    1. Call validate_readonly_sql(sql); raise ValueError if invalid.
    2. Validate verified_tenant_id is non-empty alphanumeric/hyphen/underscore; raise ValueError otherwise.
    3. Strip trailing semicolon/whitespace from sql.
    4. Wrap as: SELECT * FROM (<clean_sql>) AS _scoped WHERE tenant_id = '<verified_tenant_id>' LIMIT <max_rows>
    """
    raise NotImplementedError("TODO: implement enforce_tenant_and_limit by hand")


def redact_tool_error(raw_error: str) -> str:
    """Strip passwords, connection strings (postgres://...), sk- API keys, and file paths
    before returning tool errors to the LLM context. Truncate safely to 160 chars.
    """
    raise NotImplementedError("TODO: implement redact_tool_error by hand")
