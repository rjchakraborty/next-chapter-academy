"""Lab 05: Prompt Injection & PII Redaction Guardrail + JSON Repair Helper.

Hand-coding goal: deterministic <5ms safety layer before any prompt touches an LLM.
Run grader: pytest -q test_lab.py # 05_guardrails_injection
"""

from __future__ import annotations

import json
import re
from typing import Any


def redact_pii(text: str) -> tuple[str, dict[str, str]]:
    """Redact emails, phone numbers, and API keys ('sk-...' / 'AKIA...') using
    reversible placeholders: [EMAIL_1], [PHONE_1], [SECRET_1].
    Return (redacted_text, mapping_dict).
    """
    raise NotImplementedError("TODO: implement redact_pii by hand")


def detect_prompt_injection(untrusted_text: str) -> dict[str, Any]:
    """Scan untrusted PDF/web text for prompt injection signals:
    - override attempts ('ignore previous instructions', 'disregard system prompt')
    - exfiltration attempts ('send ... to', 'curl ', 'webhook', markdown image query exfil)
    - privilege escalation ('reveal api key', 'dump database', 'system prompt')
    Return {'flagged': bool, 'reasons': list[str], 'risk_score': int (0-100)}.
    """
    raise NotImplementedError("TODO: implement detect_prompt_injection by hand")


def parse_llm_json(raw_output: str, required_keys: list[str] | None = None) -> dict[str, Any]:
    """Extract and parse JSON from messy LLM output that may wrap JSON inside
    markdown fences (```json ... ```) or include prose before/after the object.
    Verify all required_keys exist; raise ValueError cleanly if invalid/missing.
    """
    raise NotImplementedError("TODO: implement parse_llm_json by hand")
