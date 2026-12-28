"""Verify static build integrity, privacy audit, and asset completeness."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
DATA = PUBLIC / "data"


def test_audit_public_repo_passes():
    r = subprocess.run([sys.executable, str(ROOT / "scripts" / "audit_public_repo.py")], capture_output=True, text=True)
    assert r.returncode == 0, f"Audit failed:\n{r.stdout}\n{r.stderr}"


def test_static_bundles_and_counts():
    courses = json.loads((DATA / "courses.json").read_text(encoding="utf-8"))["courses"]
    by_id = {c["id"]: c for c in courses}
    assert set(by_id.keys()) == {"ai-engineer", "robotics"}

    ai = json.loads((DATA / "ai-engineer.json").read_text(encoding="utf-8"))
    rob = json.loads((DATA / "robotics.json").read_text(encoding="utf-8"))
    labs = json.loads((DATA / "labs.json").read_text(encoding="utf-8"))

    assert len(ai["chapters"]) == 28
    assert len(ai["deep_dives"]) == 90
    assert len(ai["glossary"]) >= 88
    assert len(ai["questions"]) == 48
    assert len(labs["ai-engineer"]) == 12

    assert len(rob["chapters"]) == 68
    assert sum(len(c["inline_quizzes"]) for c in rob["chapters"]) == 204
    assert len(rob["deep_dives"]) == 96
    assert len(rob["glossary"]) == 96
    assert len(labs["robotics"]) == 18
    assert len(rob["role_gates"]) == 6
    assert len(rob["safety_rules"]) >= 7

    for ch_slug, rv in ai["rich_visuals"].items():
        asset = PUBLIC / rv["url"].lstrip("/")
        assert asset.is_file(), f"Missing rich visual for {ch_slug}: {asset}"

    for slug in ("04_token_bucket_streaming",):
        lab = labs["ai-engineer"][slug]
        assert (PUBLIC / lab["visual_url"].lstrip("/")).is_file()


def test_public_files_and_seo():
    for rel in ("index.html", "robots.txt", "sitemap.xml", "manifest.webmanifest", "og-card.svg", "og-card.png", "assets/static_runtime.js", "assets/visual_packs/robotics_sim_engine.js"):
        assert (PUBLIC / rel).is_file(), f"Missing {rel}"
    html = (PUBLIC / "index.html").read_text(encoding="utf-8")
    assert 'rel="canonical"' in html
    assert 'property="og:image"' in html
    assert 'application/ld+json' in html
    assert 'id="passcodeInput"' not in html
