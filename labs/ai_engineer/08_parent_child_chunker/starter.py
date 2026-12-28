"""Lab 08: Parent-Child Chunker & Sliding-Window RAG Index.

Hand-coding goal: index small sharp child chunks and return full parent context safely.
"""

from __future__ import annotations

from typing import Any


def sliding_window_chunks(text: str, chunk_words: int, overlap_words: int) -> list[str]:
    """Split text by whitespace into overlapping windows.

    Steps:
    1. Raise ValueError if chunk_words <= 0, overlap_words < 0, or overlap_words >= chunk_words.
    2. Split text into words; return [] if empty.
    3. Compute step = chunk_words - overlap_words.
    4. Loop start from 0 upward, joining words[start : start + chunk_words], stopping once
       start + chunk_words >= len(words) so you avoid tiny duplicate trailing slices.
    """
    raise NotImplementedError("TODO: implement sliding_window_chunks by hand")


def build_parent_child_index(
    sections: list[dict[str, str]],
    child_words: int = 20,
    overlap_words: int = 5,
) -> dict[str, Any]:
    """Build {'parents': {parent_id: section_dict}, 'children': list[dict]}.

    Each section dict has {'parent_id': str, 'title': str, 'text': str}.
    Each child dict must have {'child_id': str, 'parent_id': str, 'text': str}.
    Tip: prepend section title to child text (contextual header) before storing.
    """
    raise NotImplementedError("TODO: implement build_parent_child_index by hand")


def expand_to_parents(child_hits: list[dict[str, Any]], index: dict[str, Any], max_parents: int = 3) -> list[dict[str, str]]:
    """Map ordered child search hits back to unique parent sections (preserving first-hit order).

    Steps:
    1. Walk child_hits in order, look up hit['parent_id'] in index['parents'].
    2. Skip duplicates and unknown parent IDs.
    3. Stop once len(result) reaches max_parents.
    """
    raise NotImplementedError("TODO: implement expand_to_parents by hand")
