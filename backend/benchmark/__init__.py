"""The benchmark (behind the ``benchmark`` flag): the Benchmark page's saved prompts, lineups and remembered setup
(store.py), and its batches: one prompt run on each chosen model as its own Hermes chat, everything kept in
``<hermretro home>/benchmark/`` (batches.py, driver.py) and read and changed through its RPCs (rpcs.py).

Front door: which chats are a running batch's and what they may reach (sessions.py). Standard library only (the
broker imports it): rpcs.py, hooks.py and driver.py are never imported from here.
"""

from .sessions import (
    EMULATOR_ONLY,
    Session,
    destination,
    hardware_refusal,
    project_refusal,
    selection_refusal,
    session_of,
)

__all__ = [
    "EMULATOR_ONLY",
    "Session",
    "destination",
    "hardware_refusal",
    "project_refusal",
    "selection_refusal",
    "session_of",
]

EVENTS: dict[str, str] = {}
