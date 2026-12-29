"""Lab 05: Prompt Injection & PII Redaction Guardrail + JSON Repair Helper.

Hand-coding goal: a fast deterministic first layer before any prompt touches an LLM.
Pattern matching catches known phrasings only; it does not stop injection on its own.
Run grader: pytest -q test_lab.py # 05_guardrails_injection
"""

from __future__ import annotations

import json
import re
from typing import Any


def redact_pii(text: str) -> tuple[str, dict[str, str]]:
    """Redact emails, phone numbers, and API keys ('sk-...' / 'AKIA...') using
    reversible placeholders: [EMAIL_1], [PHONE_1], [SECRET_1].
    Number each kind separately ([EMAIL_1], [EMAIL_2], ...).
    Return (redacted_text, mapping_dict) where mapping_dict is {placeholder: original}.
    """
    raise NotImplementedError("TODO: implement redact_pii by hand")


def detect_prompt_injection(untrusted_text: str) -> dict[str, Any]:
    """Scan untrusted PDF/web text for prompt injection signals:
    - override attempts ('ignore previous instructions', 'disregard system prompt')
    - exfiltration attempts ('send ... to', 'curl ', 'webhook', markdown image query exfil)
    - privilege escalation ('reveal api key', 'dump database', 'system prompt')
    Add one reason per category that matches. risk_score is 0 with no match, at least 60
    when two or more categories match, and never above 100.
    Return {'flagged': bool, 'reasons': list[str], 'risk_score': int (0-100)}.
    """
    raise NotImplementedError("TODO: implement detect_prompt_injection by hand")


def parse_llm_json(raw_output: str, required_keys: list[str] | None = None) -> dict[str, Any]:
    """Extract and parse JSON from messy LLM output that may wrap JSON inside
    markdown fences (```json ... ```) or include prose before/after the object.
    Verify all required_keys exist; raise ValueError cleanly if invalid/missing.
    """
    raise NotImplementedError("TODO: implement parse_llm_json by hand")
