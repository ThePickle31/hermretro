"""Hermes's ``image_generate`` in the studio. Each picture costs the user money, so the ``image_generation`` setting
turns it off; and a benchmark run never generates, so that its runs cost the same to compare."""

from __future__ import annotations

from .. import benchmark

TOOL = "image_generate"
OFF = "Image generation is turned off in hermretro's settings, so nothing was generated. Draw the art yourself."
BENCHMARK = "A benchmark run generates no pictures, so nothing was generated. Draw the art yourself."


def make_pre_tool_call(ctx):
    def pre_tool_call(tool_name=None, conversation_id=None, session_id=None, **_kwargs):
        if tool_name != TOOL:
            return None
        if benchmark.session_of([conversation_id, session_id]) is not None:
            return {"action": "block", "message": BENCHMARK}
        if not ctx.get_config("image_generation", True):
            return {"action": "block", "message": OFF}
        return None

    return pre_tool_call
