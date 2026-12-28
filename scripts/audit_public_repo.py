#!/usr/bin/env python3
"""Strict privacy, employer, secret, and attribution audit for the public repo.

Exits non-zero if any disallowed employer name, personal/private infrastructure
token, credential pattern, or agent harness reference is found.
"""

from __future__ import annotations

import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SKIP_DIRS = {".git", "__pycache__", ".pytest_cache", ".firebase", "node_modules"}
SCAN_EXTS = {".json", ".js", ".mjs", ".html", ".py", ".c", ".cpp", ".h", ".md", ".txt", ".xml", ".svg", ".webmanifest", ".css"}

FORBIDDEN_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("employer_piston", re.compile(r"\bpiston\b", re.I)),
    ("employer_culturenow", re.compile(r"culture\s*now|\bcnow\b", re.I)),
    ("vendor_verifone", re.compile(r"\bverifone\b", re.I)),
    ("private_tailscale", re.compile(r"tail9d527f|ts\.net|\btailscale\b", re.I)),
    ("private_email", re.compile(r"rjchakraborty21@gmail\.com|raja@usepiston|raja@culturenow", re.I)),
    ("private_host", re.compile(r"mac[\s-]mini|rajas-mac-mini", re.I)),
    ("private_internal", re.compile(r"coverme|exop_targets|exop\.sqlite|research_pool|agy-qa-python|interview_coach\.sqlite3|robotics_course\.sqlite3", re.I)),
    ("private_project_name", re.compile(r"\bgoalx\b|\bpdfvoice\b", re.I)),
    ("secret_token", re.compile(r"AIza[0-9A-Za-z_-]{35}|gho_[0-9A-Za-z]{20,}|xoxp-[0-9A-Za-z-]+|sk-[0-9A-Za-z]{24,}|BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY")),
    ("agent_harness", re.compile(r"\.agent-harness|\.agents/|\.claude/|\.codex/|\.cursor/", re.I)),
    ("ai_attribution", re.compile(r"Co-Authored-By:.*(?:Claude|Anthropic|Gemini|OpenAI|Copilot)|Generated with (?:Claude|Antigravity|Codex)", re.I)),
]


def scan() -> list[str]:
    hits: list[str] = []
    for cur_root, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for fn in sorted(files):
            if fn == "audit_public_repo.py":
                continue
            fp = Path(cur_root) / fn
            if fp.suffix.lower() not in SCAN_EXTS and fn not in (".gitignore", ".firebaserc", "LICENSE"):
                continue
            rel = str(fp.relative_to(ROOT))
            if rel.startswith("public/assets/") or rel.startswith("public/data/") or True:
                try:
                    text = fp.read_text(encoding="utf-8", errors="ignore")
                except OSError:
                    continue
                for label, rx in FORBIDDEN_PATTERNS:
                    m = rx.search(text)
                    if m:
                        snippet = text[max(0, m.start() - 25): m.end() + 25].replace("\n", " ")
                        hits.append(f"[{label}] {rel}: ...{snippet}...")
    return hits


if __name__ == "__main__":
    findings = scan()
    if findings:
        print(f"AUDIT FAILED: {len(findings)} finding(s)")
        for f in findings[:40]:
            print(" ", f)
        sys.exit(1)
    print("AUDIT PASSED: 0 findings across public repository.")
