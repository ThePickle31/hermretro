from __future__ import annotations

from ..hermes.declare import hook
from . import versions

hook("post_llm_call")(versions.keep_delivered_images)
hook("post_tool_call")(versions.keep_inspected_images)
