"""The benchmark's Hermes hook: every tool call a running batch's chat finishes is one line of its run's
``events.jsonl`` (``post_tool_call``), from which the run's tool counts are made."""

from __future__ import annotations

import time

from ..hermes import host
from ..hermes.declare import hook
from . import batches, sessions

logger = host.logger


@hook("post_tool_call")
def record_tool_call(
    tool_name=None, status=None, duration_ms=None, conversation_id=None, session_id=None, tool_call_id=None, **_kwargs
):
    """``post_tool_call``: note the call for the benchmark run this chat is. Never raises; any other chat costs one
    look at ``active.json``."""
    try:
        run = sessions.session_of([str(conversation_id or ""), str(session_id or "")])
        if run is None or not isinstance(tool_name, str):
            return
        seconds = round(duration_ms / 1000, 3) if isinstance(duration_ms, int | float) else None
        batches.append_event(
            run.batch,
            run.folder,
            {
                "at": time.time(),
                "id": str(tool_call_id or "")[:200],
                "tool": tool_name[:200],
                "status": status if isinstance(status, str) and status else "ok",
                "seconds": seconds,
            },
        )
    except Exception:
        logger.debug("hermretro: a benchmark tool call was not recorded", exc_info=True)
