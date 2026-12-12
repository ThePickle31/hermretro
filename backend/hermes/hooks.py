from __future__ import annotations

from . import chat_state, host, image_generation

HOOKS = (
    ("pre_tool_call", host.make_pre_tool_call, True),
    ("pre_tool_call", image_generation.make_pre_tool_call, True),
    ("subagent_start", host.on_subagent_start, False),
    ("subagent_start", chat_state.child_started, False),
    ("subagent_stop", host.on_subagent_stop, False),
    ("subagent_stop", chat_state.child_stopped, False),
    ("post_tool_call", chat_state.observe, False),
    ("post_compaction", chat_state.compacted, False),
)
