"""Lab 02: Production ReAct Tool-Calling Loop with Schema Guard & Circuit Breaker.

Hand-coding goal: keep probabilistic LLM tool calls bounded, validated, and safe.
Run grader: pytest -q test_lab.py # 02_agent_tool_loop
"""

from __future__ import annotations

from typing import Any, Callable


def validate_tool_args(args: dict[str, Any], schema: dict[str, Any]) -> tuple[bool, str]:
    """Validate tool arguments against a lightweight schema dict:
    {
      'required': ['field1', ...],
      'types': {'field1': 'str'|'int'|'float'|'bool'|'list'|'dict'},
      'enums': {'field1': ['a', 'b']},
    }
    A bool is not a valid 'int' or 'float' (in Python, isinstance(True, int) is True).
    Return (True, '') if valid, else (False, clear_error_message).
    """
    raise NotImplementedError("TODO: implement validate_tool_args by hand")


def run_agent_loop(
    user_goal: str,
    model_fn: Callable[[list[dict[str, Any]]], dict[str, Any]],
    tools: dict[str, dict[str, Any]],
    max_steps: int = 6,
    max_repeated_calls: int = 2,
) -> dict[str, Any]:
    """Execute a bounded ReAct loop.

    `model_fn(messages)` returns either:
      - {'type': 'final', 'content': str}
      - {'type': 'tool_call', 'name': str, 'args': dict}

    `tools[name]` contains:
      - 'fn': callable(**args) -> Any
      - 'schema': validation schema dict

    Required safeguards:
    1. Reject unknown tool names with structured tool-error observation (do not crash).
    2. Validate args with validate_tool_args; feed concise error string back to model.
    3. Catch runtime exceptions from tool fn cleanly (strip internals, return error observation).
    4. Detect stagnation: when the same (name, sorted_args) call is requested for the
       max_repeated_calls-th time, stop with status='circuit_breaker'.
    5. Enforce max_steps: stop with status='max_steps_exceeded'.
    6. Return {'status': 'completed'|'circuit_breaker'|'max_steps_exceeded',
               'final': str|None, 'steps': int, 'trace': list[dict]}.
       'steps' counts model_fn calls. 'trace' has one entry per handled tool call,
       including rejected ones, and no entry for the final answer.
    """
    raise NotImplementedError("TODO: implement run_agent_loop with safeguards")
