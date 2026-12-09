from __future__ import annotations

import os
from pathlib import Path

STUDIO_PROFILE = "hermretro"


def is_studio(name: str | None) -> bool:
    return name == STUDIO_PROFILE or os.environ.get("HERMRETRO_EVERY_PROFILE") == "1"


def profile_name(home: Path) -> str:
    return home.name if home.parent.name == "profiles" else "default"
