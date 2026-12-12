"""Events between features. Listeners run in the emitter's thread, in backend/features.py order.
The broker process never emits (it does not load listeners)."""

from __future__ import annotations

import importlib
import logging
import threading
from collections.abc import Callable
from pathlib import Path

logger = logging.getLogger(__name__)

_listeners: dict[str, tuple[Callable, ...]] | None = None
_load_lock = threading.Lock()
_BACKEND = __package__.rpartition(".")[0]  # "backend", or "<plugin>.backend" inside Hermes


def on(name: str):
    """Mark a listener without publishing a partially imported module's callbacks."""

    def listen(function):
        function._hermretro_events = (*getattr(function, "_hermretro_events", ()), name)
        return function

    return listen


def listeners_ready() -> bool:
    """Load once, before the first change that depends on the listeners. A failed import can be retried:
    read declarations from every module, including those Python cached on the first attempt."""
    global _listeners
    with _load_lock:
        if _listeners is not None:
            return True
        found: dict[str, list[Callable]] = {}
        try:
            root = Path(__file__).resolve().parents[1]
            features = importlib.import_module(f"{_BACKEND}.features").FEATURES
            for feature in features:
                try:
                    (root / feature / "listeners.py").stat()
                except FileNotFoundError:
                    continue
                module = importlib.import_module(f"{_BACKEND}.{feature}.listeners")
                for function in vars(module).values():
                    for event in getattr(function, "_hermretro_events", ()):
                        found.setdefault(event, []).append(function)
        except Exception:
            logger.exception("hermretro: event listeners could not be loaded")
            return False
        _listeners = {name: tuple(callbacks) for name, callbacks in found.items()}
        return True


def emit(name: str, **payload) -> int:
    """Return a failure if loading failed, otherwise the number of listeners that failed."""
    if not listeners_ready() or _listeners is None:
        return 1
    failed = 0
    for listener in _listeners.get(name, ()):
        try:
            listener(**payload)
        except Exception:
            failed += 1
            logger.exception("hermretro: a listener of %s failed", name)
    return failed
