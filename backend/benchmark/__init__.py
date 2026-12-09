"""Front door: which chats are a running batch's and what they may reach (sessions.py), and for the factory reset
``reset_places``, ``reset_refusal`` and ``batches_paused`` (``StoreError`` says why not). Standard library only
(the broker imports it): rpcs.py, hooks.py and driver.py are never imported from here.
"""

from .reset import paused as batches_paused
from .reset import reset_places, reset_refusal
from .sessions import (
    EMULATOR_ONLY,
    destination,
    hardware_refusal,
    project_refusal,
    selection_refusal,
    session_of,
)
from .store import StoreError

__all__ = [
    "EMULATOR_ONLY",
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
