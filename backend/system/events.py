"""Events between features. Listeners run in the emitter's thread, in backend/features.py order; each feature's
listeners.py is imported on the first emit. The broker process never emits (it does not load listeners)."""

from __future__ import annotations

import importlib
import logging
import threading
from collections.abc import Callable
from pathlib import Path

logger = logging.getLogger(__name__)

_listeners: dict[str, list[Callable]] = {}
_loaded = False
_load_failures = 0
_load_lock = threading.Lock()
_BACKEND = __package__.rpartition(".")[0]  # "backend", or "<plugin>.backend" inside Hermes


def on(name: str):
    def listen(function: Callable):
        _listeners.setdefault(name, []).append(function)
        return function

    return listen


def _load_listeners() -> None:
    global _loaded, _load_failures
    with _load_lock:
        if _loaded:
            return
        _loaded = True
        try:
            features = importlib.import_module(f"{_BACKEND}.features").FEATURES
        except Exception:
            _load_failures += 1
            logger.exception("hermretro: backend.features could not be loaded for event listeners")
            return
        root = Path(__file__).resolve().parents[1]
        for feature in features:
            if (root / feature / "listeners.py").is_file():
                try:
                    importlib.import_module(f"{_BACKEND}.{feature}.listeners")
                except Exception:
                    _load_failures += 1
                    logger.exception("hermretro: the listeners of %s could not be loaded", feature)


def emit(name: str, **payload) -> int:
    """Never raises because of a listener: returns how many failed (including any listener module that failed to load),
    for an emitter whose step is not done until each listener has done its part (Delete)."""
    _load_listeners()
    failed = _load_failures
    for listener in list(_listeners.get(name, ())):
        try:
            listener(**payload)
        except Exception:
            failed += 1
            logger.exception("hermretro: a listener of %s failed", name)
    return failed
