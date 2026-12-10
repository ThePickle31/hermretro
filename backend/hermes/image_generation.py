"""Hermes's ``image_generate`` in the studio. Each picture costs the user money, so the ``image_generation`` setting
turns it off; and a benchmark run never generates, so that its runs cost the same to compare."""

from __future__ import annotations

import os

from .. import benchmark
from ..system import paths

TOOL = "image_generate"
# Holds the process id of a `python tools/dev bench run` while it goes (tools/dev/bench.py RUN_MARKER).
RUN_MARKER = "bench-run.pid"
OFF = "Image generation is turned off in hermretro's settings, so nothing was generated. Draw the art yourself."
BENCHMARK = "A benchmark run generates no pictures, so nothing was generated. Draw the art yourself."


def _command_line_run() -> bool:
    """Whether a command-line benchmark is going. Its chats are ordinary studio chats, known by their sessions only
    once they end, so while it runs no studio chat generates."""
    try:
        os.kill(int((paths.hermretro_home() / RUN_MARKER).read_text(encoding="ascii")), 0)
    except (OSError, ValueError, OverflowError):
        return False
    return True


def make_pre_tool_call(ctx):
    def pre_tool_call(tool_name=None, conversation_id=None, session_id=None, **_kwargs):
        if tool_name != TOOL:
            return None
        if benchmark.session_of([conversation_id, session_id]) is not None or _command_line_run():
            return {"action": "block", "message": BENCHMARK}
        if not ctx.get_config("image_generation", True):
            return {"action": "block", "message": OFF}
        return None

    return pre_tool_call
