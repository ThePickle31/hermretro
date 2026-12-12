"""Front door: reset_places for factory reset."""

from __future__ import annotations

from pathlib import Path


def reset_places(data: Path) -> list[Path]:
    """Paths in a profile's plugin data directory holding build snapshots."""
    return [data / "snapshots"]


__all__ = ["reset_places"]

EVENTS: dict[str, str] = {}
