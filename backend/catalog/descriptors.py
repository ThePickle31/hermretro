"""The one rule that names a game's project file, the engine's own (``engine/src/project/project-descriptor.js``): a
folder's ``.gbsproj``, else its top-level ``gbdk.json``, the names compared in lower case. A file or a link with such a
name counts, as it does for the engine; a folder or a special file named like one is none. So a link decides a game's
kind as it does for the engine, but the broker selects a project file only where its real file is in the game's folder
(``broker/lane.py`` ``canonical_descriptor``), and a C build refuses a linked ``gbdk.json``."""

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


def project_entries(root: Path, *, max_entries: int | None = None) -> tuple[list[str], list[str]]:
    """The names in ``root`` that look like a project file (``is_project_name``), sorted, and of those the ones the
    rule counts: a file or a link. Neither past ``max_entries`` entries."""
    named, counted = [], []
    try:
        with os.scandir(root) as entries:
            for index, entry in enumerate(entries):
                if max_entries is not None and index >= max_entries:
                    return [], []
                if is_project_name(entry.name):
                    named.append(entry.name)
                    if entry.is_file(follow_symlinks=False) or entry.is_symlink():
                        counted.append(entry.name)
    except OSError:
        return [], []
    return sorted(named), sorted(counted)


def of_winning_kind(names: list[str]) -> list[str]:
    """Of names that look like a project file, those of the kind that wins: the ``.gbsproj`` names, else the rest."""
    return [name for name in names if name.lower().endswith(STUDIO_SUFFIX)] or names


def project_files(root: Path, *, max_entries: int | None = None) -> list[Path]:
    """A folder's project files: its ``.gbsproj`` files, or with none its ``gbdk.json``. None past ``max_entries``
    entries."""
    return [Path(root, name) for name in of_winning_kind(project_entries(root, max_entries=max_entries)[1])]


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
