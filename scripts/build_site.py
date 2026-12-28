#!/usr/bin/env python3
"""Deterministic static site bundle builder for Next Chapter Academy.

Reads sanitized JSON content from content/ and coding labs from labs/,
and emits static JSON bundles under public/data/ plus public/sitemap.xml.
Zero external dependencies (Python stdlib only).
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
LABS = ROOT / "labs"
PUBLIC = ROOT / "public"
DATA_OUT = PUBLIC / "data"
SITE_URL = "https://next-chapter-academy.web.app"

AI_PART_FILES = (
    "part1_2_ai_rag.json",
    "part3_4_agents_evals.json",
    "part5_6_perf_coding.json",
    "part7_8_fde_resume.json",
)
AI_DD_FILES = (
    "dd_01_llm_core.json",
    "dd_02_rag_search.json",
    "dd_03_agents_evals_safety.json",
    "dd_04_perf_systems_fde.json",
)
ROB_DD_FILES = (
    "rdd_01_electronics_firmware.json",
    "rdd_02_rtos_pcb_control.json",
    "rdd_03_ros_sim_nav.json",
    "rdd_04_cv_physical_ai_field.json",
)

CHAPTER_RICH_VISUALS: dict[str, dict[str, str]] = {
    "ch04_chunking_ingestion": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "Parent-Child Chunking & RAG Ingestion Dataflow",
        "url": "/assets/visuals/archify_ch04_chunking_ingestion.html",
    },
    "ch05_embeddings_ann_hnsw": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "Embeddings & HNSW Graph Retrieval Architecture",
        "url": "/assets/visuals/archify_ch05_embeddings_ann_hnsw.html",
    },
    "ch07_multitenant_acl_rewriting": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "Multi-Tenant ACL Pre-Filter Security Workflow",
        "url": "/assets/visuals/archify_ch07_multitenant_acl_rewriting.html",
    },
    "ch08_structured_outputs": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "Structured Outputs & JSON Schema Validation Lifecycle",
        "url": "/assets/visuals/archify_ch08_structured_outputs.html",
    },
    "ch09_react_vs_graphs": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "ReAct Loop vs Deterministic State-Graph Workflow",
        "url": "/assets/visuals/archify_ch09_react_vs_graphs.html",
    },
    "ch10_mcp_security": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "MCP Client-Host-Server Security Sequence",
        "url": "/assets/visuals/archify_ch10_mcp_security.html",
    },
    "ch12_evals_golden_retrieval": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "Golden Set & RAG Triad Evaluation Architecture",
        "url": "/assets/visuals/archify_ch12_evals_golden_retrieval.html",
    },
    "ch14_guardrails_injection_pii": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "Prompt Injection Defense & Guardrail Layers Workflow",
        "url": "/assets/visuals/archify_ch14_guardrails_injection_pii.html",
    },
    "ch15_latency_streaming": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "TTFT, TPOT & SSE Token Streaming Latency Waterfall",
        "url": "/assets/visuals/archify_ch15_latency_streaming.html",
    },
    "ch23_node_event_loop": {
        "kind": "archify",
        "badge": "Optional Technical Diagram · Archify",
        "title": "Node.js Event Loop & Webhook Retry Lifecycle",
        "url": "/assets/visuals/archify_ch23_node_event_loop.html",
    },
}

KNOWN_LAB_VISUALS: dict[str, str] = {
    "04_token_bucket_streaming": "/assets/visuals/sprint1-async-streaming-guide.html",
}

AI_LAB_META: dict[str, tuple[str, str, str, int, str]] = {
    "01_hybrid_rag_rrf": ("python", "rag_hybrid_rrf", "Hybrid Retrieval: BM25 + Dense Cosine + RRF + ACL Pre-Filter", 30, "Implement BM25, cosine similarity, ACL pre-filter, and RRF fusion."),
    "02_agent_tool_loop": ("python", "agents_react_loop", "Production ReAct Tool-Calling Loop with Schema Guard & Retry Breaker", 30, "Enforce tool schema validation, step budgets, and retry circuit breaker."),
    "03_llm_eval_harness": ("python", "evals_retrieval_metrics", "RAG & Agent Eval Harness: Recall@K, MRR, NDCG & Regression Gate", 25, "Compute Recall@K, MRR, NDCG, and CI regression diff checks."),
    "04_token_bucket_streaming": ("python", "perf_streaming_ttft", "Async LLM Token-Bucket Rate Limiter + SSE Stream Assembler & TTFT/TPOT", 30, "Build lazy token bucket, split-chunk SSE parser, and TTFT/TPOT math."),
    "05_guardrails_injection": ("python", "safety_injection_pii", "Prompt Injection & PII Redaction Guardrail + JSON Repair Loop", 25, "Redact PII, block prompt injections, and validate/repair JSON output."),
    "06_fde_live_debug_node": ("javascript", "resume_node_rest_auth", "FDE Live Debugging (JS/Node): Webhook Idempotency, LRU Bound & Backoff", 25, "Fix concurrent duplicate race, bound LRU cache, and add exponential backoff."),
    "07_decoding_sampler": ("python", "llm_decoding_params", "Decoding Sampler: Softmax, Temperature & Top-P Filtering", 20, "Implement numerically stable softmax, temperature scaling, and nucleus sampling."),
    "08_parent_child_chunker": ("python", "rag_chunking_strategy", "Parent-Child Chunker & Sliding-Window RAG Index", 25, "Split docs into overlapping child chunks linked to parent context windows."),
    "09_mcp_tool_sandbox": ("python", "agents_mcp_security", "MCP Read-Only SQL Sandbox & Zero-Trust Tenant Guard", 25, "Block mutating SQL statements and enforce strict tenant scoping."),
    "10_model_cost_router": ("python", "perf_cost_routing_cache", "Model Cost Router & Tenant-Safe Exact Cache", 25, "Route queries by complexity/cost with tenant-isolated cache keys."),
    "11_agent_dag_scheduler": ("python", "agents_dag_orchestration", "Agent DAG Parallel Wave Scheduler (Kahn's Algorithm)", 25, "Group dependent agent tasks into topological waves and detect cycles."),
    "12_postgres_acid_lru": ("python", "resume_postgres_acid", "Postgres Optimistic Locking & Redis Stampede Guard", 25, "Implement version-checked updates and single-flight cache stampede guard."),
}


def _read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def _build_labs_for_course(course_id: str, subdir: str, chapters: list[dict[str, Any]]) -> dict[str, dict[str, Any]]:
    base = LABS / subdir
    chapter_by_lab = {str(ch["lab_id"]): ch for ch in chapters if ch.get("lab_id")}
    out: dict[str, dict[str, Any]] = {}
    if not base.is_dir():
        return out
    for lp in sorted(base.iterdir()):
        if not lp.is_dir():
            continue
        lid = lp.name
        starter_file = next((p for p in sorted(lp.glob("starter.*")) if p.is_file()), None)
        test_file = next((p for p in sorted(lp.glob("test_lab.*")) if p.is_file()), None)
        if not starter_file or not test_file:
            continue
        ext = starter_file.suffix.lower()
        lang = "python" if ext == ".py" else ("javascript" if ext in (".mjs", ".js") else ("cpp" if ext in (".cpp", ".cc") else "c"))
        ch = chapter_by_lab.get(lid)
        if course_id == "ai-engineer" and lid in AI_LAB_META:
            lang, skill_id, title, est_min, focus = AI_LAB_META[lid]
        else:
            skill_id = str(ch.get("skill_id") if ch else lid)
            title = str(ch.get("title") if ch else lid)
            est_min = int(ch.get("estimated_min") or 25) if ch else 25
            focus = str(ch.get("build_assignment") or ch.get("subtitle") or "") if ch else ""
        if lang == "python":
            local_cmd = f"cd labs/{subdir}/{lid} && pytest -q test_lab.py"
        elif lang == "javascript":
            local_cmd = f"cd labs/{subdir}/{lid} && node --test test_lab.mjs"
        elif lang == "cpp":
            local_cmd = f"cd labs/{subdir}/{lid} && clang++ -std=c++17 -Wall -Wextra -Werror test_lab.cpp -o test_lab && ./test_lab"
        else:
            local_cmd = f"cd labs/{subdir}/{lid} && clang -std=c11 -Wall -Wextra -Werror test_lab.c -o test_lab && ./test_lab"
        out[lid] = {
            "lab_id": lid,
            "course_id": course_id,
            "skill_id": skill_id,
            "title": title,
            "language": lang,
            "estimated_min": est_min,
            "hand_code_focus": focus,
            "starter_filename": starter_file.name,
            "test_filename": test_file.name,
            "starter_code": starter_file.read_text(encoding="utf-8"),
            "test_code": test_file.read_text(encoding="utf-8"),
            "local_cmd": local_cmd,
            "has_visual": lid in KNOWN_LAB_VISUALS,
            "visual_url": KNOWN_LAB_VISUALS.get(lid),
        }
    return out


def _collect_chapters(base: Path, files: list[str]) -> list[dict[str, Any]]:
    chapters: list[dict[str, Any]] = []
    for fn in files:
        data = _read_json(base / fn)
        items = data.get("chapters") or data.get("lessons") or []
        top_quizzes = data.get("quizzes") or []
        quiz_by_slug: dict[str, list[dict[str, Any]]] = {}
        for q in top_quizzes:
            qs = str(q.get("chapter_slug") or "")
            if qs:
                quiz_by_slug.setdefault(qs, []).append(dict(q))
        for ch in items:
            row = dict(ch)
            if "inline_quizzes" not in row:
                row["inline_quizzes"] = row.pop("quizzes", None) or quiz_by_slug.get(str(row.get("chapter_slug") or ""), [])
            chapters.append(row)
    chapters.sort(key=lambda x: int(x.get("chapter_num") or 0))
    return chapters


def _collect_deep_dives(base: Path, files: tuple[str, ...]) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for fn in files:
        p = base / "deep_dives" / fn
        if not p.is_file():
            continue
        data = _read_json(p)
        for dd in (data.get("deep_dives") or []):
            items.append(dict(dd))
    return items


def build() -> dict[str, Any]:
    DATA_OUT.mkdir(parents=True, exist_ok=True)

    # AI Engineer bundle
    ai_base = CONTENT / "ai_engineer"
    ai_chapters = _collect_chapters(ai_base, list(AI_PART_FILES))
    ai_glossary = (_read_json(ai_base / "glossary.json")).get("glossary") or []
    ai_dds = _collect_deep_dives(ai_base, AI_DD_FILES)
    ai_qpack = _read_json(ai_base / "questions.json")
    ai_labs = _build_labs_for_course("ai-engineer", "ai_engineer", ai_chapters)

    ai_bundle = {
        "course_id": "ai-engineer",
        "title": "AI Engineer & FDE",
        "subtitle": "LLMs, RAG, Agents, Evals, Systems & Coding",
        "badge": f"{len(ai_chapters)} Steps · {len(ai_labs)} Labs",
        "chapters": ai_chapters,
        "glossary": ai_glossary,
        "deep_dives": ai_dds,
        "skills": ai_qpack.get("skills") or [],
        "questions": ai_qpack.get("questions") or [],
        "rich_visuals": CHAPTER_RICH_VISUALS,
        "updates": [
            {
                "update_date": "2026-12-28",
                "title": "Public Open-Source Edition Released",
                "summary": "Includes 28 hands-on chapters, 90 deep dives, 12 architecture schematics, 11 Python WASM labs, and 1 native JS debugging lab.",
                "source_urls": [],
            }
        ],
    }

    # Robotics bundle
    rob_base = CONTENT / "robotics"
    rob_meta = _read_json(rob_base / "metadata.json")
    rob_files = sorted(p.name for p in rob_base.glob("ch*.json"))
    rob_chapters = _collect_chapters(rob_base, rob_files)
    rob_glossary = (_read_json(rob_base / "glossary.json")).get("glossary") or []
    rob_dds = _collect_deep_dives(rob_base, ROB_DD_FILES)
    rob_labs = _build_labs_for_course("robotics", "robotics", rob_chapters)

    office_cnt = sum(1 for c in rob_chapters if str(c.get("study_mode") or "office_safe") != "home_bench")
    bench_cnt = len(rob_chapters) - office_cnt

    rob_bundle = {
        "course_id": "robotics",
        "title": rob_meta["title"],
        "subtitle": rob_meta["subtitle"],
        "badge": f"{len(rob_chapters)} Lessons · {len(rob_labs)} Labs",
        "role_gates": rob_meta["role_gates"],
        "official_refs": rob_meta["official_refs"],
        "safety_rules": rob_meta["safety_rules"],
        "office_safe_count": office_cnt,
        "home_bench_count": bench_cnt,
        "chapters": rob_chapters,
        "glossary": rob_glossary,
        "deep_dives": rob_dds,
        "skills": [],
        "questions": [],
        "rich_visuals": {},
        "updates": [
            {
                "update_date": "2026-12-28",
                "title": "Interactive 5-Core Simulator Edition Released",
                "summary": "68 Robotics lessons now feature built-in zero-CDN circuit, digital bus, 2-layer PCB, PID/Nav2 rover, and 2-DOF arm IK simulators.",
                "source_urls": [],
            }
        ],
    }

    courses_manifest = {
        "courses": [
            {
                "id": "ai-engineer",
                "title": ai_bundle["title"],
                "subtitle": ai_bundle["subtitle"],
                "badge": ai_bundle["badge"],
                "total_chapters": len(ai_chapters),
                "total_labs": len(ai_labs),
                "total_quizzes": sum(len(c.get("inline_quizzes") or []) for c in ai_chapters),
                "deep_dives_total": len(ai_dds),
                "deep_dives_flagship": sum(1 for d in ai_dds if d.get("tier") == "flagship"),
                "glossary_total": len(ai_glossary),
                "simulators_total": 0,
            },
            {
                "id": "robotics",
                "title": rob_bundle["title"],
                "subtitle": rob_bundle["subtitle"],
                "badge": rob_bundle["badge"],
                "total_chapters": len(rob_chapters),
                "total_labs": len(rob_labs),
                "total_quizzes": sum(len(c.get("inline_quizzes") or []) for c in rob_chapters),
                "deep_dives_total": len(rob_dds),
                "deep_dives_flagship": sum(1 for d in rob_dds if d.get("tier") == "flagship"),
                "glossary_total": len(rob_glossary),
                "office_safe_count": office_cnt,
                "home_bench_count": bench_cnt,
                "simulators_total": len(rob_chapters),
            },
        ]
    }

    labs_bundle = {
        "ai-engineer": ai_labs,
        "robotics": rob_labs,
    }

    (DATA_OUT / "courses.json").write_text(json.dumps(courses_manifest, ensure_ascii=False), encoding="utf-8")
    (DATA_OUT / "ai-engineer.json").write_text(json.dumps(ai_bundle, ensure_ascii=False), encoding="utf-8")
    (DATA_OUT / "robotics.json").write_text(json.dumps(rob_bundle, ensure_ascii=False), encoding="utf-8")
    (DATA_OUT / "labs.json").write_text(json.dumps(labs_bundle, ensure_ascii=False), encoding="utf-8")

    # Generate sitemap.xml
    urls = [f"{SITE_URL}/"]
    for ch in ai_chapters:
        urls.append(f"{SITE_URL}/#c=ai-engineer&amp;s={ch['chapter_slug']}")
    for ch in rob_chapters:
        urls.append(f"{SITE_URL}/#c=robotics&amp;s={ch['chapter_slug']}")
    sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        f'  <url><loc>{SITE_URL}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>',
        "</urlset>",
    ]
    (PUBLIC / "sitemap.xml").write_text("\n".join(sitemap) + "\n", encoding="utf-8")

    summary = {
        "ai_chapters": len(ai_chapters),
        "ai_quizzes": sum(len(c.get("inline_quizzes") or []) for c in ai_chapters),
        "ai_glossary": len(ai_glossary),
        "ai_deep_dives": len(ai_dds),
        "ai_labs": len(ai_labs),
        "rob_chapters": len(rob_chapters),
        "rob_quizzes": sum(len(c.get("inline_quizzes") or []) for c in rob_chapters),
        "rob_glossary": len(rob_glossary),
        "rob_deep_dives": len(rob_dds),
        "rob_labs": len(rob_labs),
    }
    return summary


if __name__ == "__main__":
    print(json.dumps(build(), indent=2))
