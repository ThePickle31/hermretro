from __future__ import annotations

from . import chat_state, host, image_generation
from .declare import hook

hook("pre_tool_call", needs_ctx=True)(host.make_pre_tool_call)
hook("pre_tool_call", needs_ctx=True)(image_generation.make_pre_tool_call)
hook("subagent_start")(host.on_subagent_start)
hook("subagent_start")(chat_state.child_started)
hook("subagent_stop")(host.on_subagent_stop)
hook("subagent_stop")(chat_state.child_stopped)
hook("post_tool_call")(chat_state.observe)
hook("post_compaction")(chat_state.compacted)
