"""The one rule that names a game's project file, as the engine does (``engine/src/project/project-descriptor.js``): a
folder's ``.gbsproj``, else its top-level ``gbdk.json``, the names compared in lower case. Regular files only: a folder
or a link with such a name is none. The engine counts a link too, but the broker opens a project file only as the real
file beside it (``broker/lane.py`` ``canonical_descriptor``) and a C build refuses a linked ``gbdk.json``, so a link
never names a game here."""

from __future__ import annotations

import os
from pathlib import Path

C_PROJECT_FILE = "gbdk.json"
STUDIO_SUFFIX = ".gbsproj"


def is_project_name(name: str) -> bool:
    """Whether a file named ``name`` is a project file of either kind: a ``.gbsproj`` or a ``gbdk.json``, in any
    letter case."""
    lower = name.lower()
    return lower.endswith(STUDIO_SUFFIX) or lower == C_PROJECT_FILE


def project_files(root: Path, *, max_entries: int | None = None) -> list[Path]:
    """A folder's project files: its ``.gbsproj`` files, or with none its ``gbdk.json``. None past ``max_entries``
    entries."""
    names = []
    try:
        with os.scandir(root) as entries:
            for index, entry in enumerate(entries):
                if max_entries is not None and index >= max_entries:
                    return []
                if is_project_name(entry.name) and entry.is_file(follow_symlinks=False):
                    names.append(entry.name)
    except OSError:
        return []
    studio = [name for name in names if name.lower().endswith(STUDIO_SUFFIX)]
    return [Path(root, name) for name in sorted(studio or names)]


def game_project_file(root: Path, *, max_entries: int | None = None) -> Path | None:
    """The game's project file of either kind (the first of ``project_files``)."""
    found = project_files(Path(root), max_entries=max_entries)
    return found[0] if found else None


def project_file(root: Path, *, max_entries: int | None = None) -> Path | None:
    """The game's ``.gbsproj``: ``game_project_file`` when the game is a GB Studio game."""
    found = game_project_file(root, max_entries=max_entries)
    return found if found is not None and found.name.lower().endswith(STUDIO_SUFFIX) else None


def is_project_file(path: Path) -> bool:
    """Whether ``path`` is one of its folder's project files, its name's letter case aside: a ``gbdk.json`` beside a
    ``.gbsproj`` is not."""
    return path.name.lower() in {found.name.lower() for found in project_files(path.parent)}
