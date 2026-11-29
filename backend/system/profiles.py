"""The hermretro studio profile, by name: where the plugin's agent half (its tools, skills, hooks and prompt) and the
page's studio-only RPCs belong. Standard library only.

``HERMRETRO_EVERY_PROFILE=1`` in the gateway's environment lifts the rule while developing the plugin, never for users.
"""

from __future__ import annotations

import os
from pathlib import Path

STUDIO_PROFILE = "hermretro"


def is_studio(name: str | None) -> bool:
    """Whether the profile ``name`` is the studio: the ``hermretro`` profile, unless ``HERMRETRO_EVERY_PROFILE=1``."""
    return name == STUDIO_PROFILE or os.environ.get("HERMRETRO_EVERY_PROFILE") == "1"


def profile_name(home: Path) -> str:
    """The name of the Hermes profile whose folder is ``home`` (``<root>/profiles/<name>``, else ``default``)."""
    return home.name if home.parent.name == "profiles" else "default"
