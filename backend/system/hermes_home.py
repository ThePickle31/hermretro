"""The Hermes home as Hermes names it, without importing Hermes. backend/hermes/__init__.py calls ``provide`` as it is
imported, before anything reads a location; outside Hermes (the broker, tests, tools) ``asked()`` is None and paths.py
falls back to ``HERMES_HOME``."""

from __future__ import annotations

from collections.abc import Callable
from pathlib import Path

_ask: Callable[[], Path | None] | None = None


def provide(ask: Callable[[], Path | None]) -> None:
    global _ask
    _ask = ask


def asked() -> Path | None:
    return _ask() if _ask is not None else None
