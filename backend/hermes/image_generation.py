"""Hermes's ``image_generate`` in the studio. Each picture costs the user money, so the ``image_generation`` setting
turns it off; and a benchmark run never generates, so that its runs cost the same to compare."""

from __future__ import annotations

import fcntl
import os
import threading
from pathlib import Path

from .. import benchmark
from ..system import paths

TOOL = "image_generate"
# A second look at the lock would meet the first one's hold on it and take that for a run.
_ONE_LOOK = threading.Lock()
OFF = "Image generation is turned off in hermretro's settings, so nothing was generated. Draw the art yourself."
BENCHMARK = "A benchmark run generates no pictures, so nothing was generated. Draw the art yourself."


def _command_line_run() -> bool:
    """Whether a ``python tools/dev bench run`` is going: each holds ``paths.bench_lock()`` shared for its whole
    run. Its chats are ordinary studio chats, known by their sessions only once they end, so while one runs no
    studio chat generates."""
    with _ONE_LOOK:
        return _held(paths.bench_lock())


def _held(lock: Path) -> bool:
    try:
        fd = os.open(lock, os.O_RDWR)
    except OSError:
        return False
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError as error:
        return isinstance(error, BlockingIOError)
    finally:
        os.close(fd)
    return False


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
