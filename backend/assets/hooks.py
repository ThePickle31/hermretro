from __future__ import annotations

from . import versions

HOOKS = (
    ("post_llm_call", versions.keep_delivered_images, False),
    ("post_tool_call", versions.keep_inspected_images, False),
)
