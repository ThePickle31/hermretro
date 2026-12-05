"""The benchmark (behind the ``benchmark`` flag): the Benchmark page's saved prompts, lineups and remembered setup
(store.py), and its batches: one prompt run on each chosen model as its own Hermes chat, everything kept in
``<hermretro home>/benchmark/`` (batches.py, driver.py) and read and changed through its RPCs (rpcs.py).

Front door: which chats are a running batch's and what they may reach (sessions.py), and for the factory reset
``reset_places`` (what it deletes), ``reset_refusal`` and ``batches_paused`` (no batch runs and nothing reads the
store while they go; ``StoreError`` says why not). Standard library only
(the broker imports it): rpcs.py, hooks.py and driver.py are never imported from here.
"""

from .batches import paused as batches_paused
from .batches import reset_places, reset_refusal
from .sessions import (
    EMULATOR_ONLY,
    Session,
    destination,
    hardware_refusal,
    project_refusal,
    selection_refusal,
    session_of,
)
from .store import StoreError

__all__ = [
    "EMULATOR_ONLY",
    "Session",
    "StoreError",
    "batches_paused",
    "destination",
    "hardware_refusal",
    "project_refusal",
    "reset_places",
    "reset_refusal",
    "selection_refusal",
    "session_of",
]

EVENTS: dict[str, str] = {}
