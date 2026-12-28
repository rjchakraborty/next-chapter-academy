"""Lab 11: Agent DAG Parallel Wave Scheduler (Kahn's Topological Sort).

Hand-coding goal: schedule independent agent tools in parallel waves and block cycles.
"""

from __future__ import annotations


def topological_waves(tasks: list[str], deps: dict[str, list[str]]) -> list[list[str]]:
    """Return parallel execution waves using Kahn's BFS topological sort.

    `deps[task]` lists prerequisite task names that must complete BEFORE `task`.
    Requirements:
    1. Raise ValueError if any dependency references a task not in `tasks`, or if a task depends on itself.
    2. Build adjacency list (prereq -> dependents) and in_degree counts for every task (deduplicate duplicate edges).
    3. Start wave 1 with all tasks having in_degree == 0 (sorted alphabetically for determinism).
    4. For each wave, decrement in_degree of dependents and gather newly zeroed nodes into the next wave.
    5. After loop ends, if total scheduled tasks != len(unique tasks), raise ValueError("Cycle detected").
    """
    raise NotImplementedError("TODO: implement topological_waves by hand")
