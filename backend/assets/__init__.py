"""Front door: reset_places for factory reset; other features reach assets through events."""

from __future__ import annotations

from pathlib import Path


def reset_places(data: Path) -> list[Path]:
    """Paths in a profile's plugin data directory holding kept asset versions and locks."""
    return [data / "asset-versions", data / "asset-version-locks"]


__all__ = ["reset_places"]

EVENTS: dict[str, str] = {}
