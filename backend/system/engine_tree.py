"""An engine folder against its manifest. No locations: engine_check.py and tools/engine/manifest.py apply these."""

from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path


def file_sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1 << 20), b""):
            digest.update(block)
    return digest.hexdigest()


def is_bytecode(name: str) -> bool:
    return name == "__pycache__" or name.endswith(".pyc")


def is_left_beside(name: str) -> bool:
    """Written beside the engine's files, not part of them: Python's bytecode, or the .DS_Store macOS Finder leaves.
    git ignores both, so an update keeps them."""
    return is_bytecode(name) or name == ".DS_Store"


# hermretro's record and archived history inside engine/, which no prepared copy or runtime manifest hashes:
# editing the changelog, README, or historical ModRetro skills never changes ENGINE_IDENTITY.
ENGINE_RECORD = ("contract", "CHANGES.md", "skills", "README.md")


def is_engine_record(root: Path | str, path: Path | str) -> bool:
    return Path(path).parent == Path(root) and Path(path).name in ENGINE_RECORD


def engine_entries(root: Path, *, engine_folder: bool = True) -> list[Path]:
    """A running script writes bytecode and renames it into place meanwhile, so it is left out by name from the folder
    listing, before anything stats it; a link is listed whatever its name. A copy of the engine holds no record, so one
    there is listed like any other file."""
    found: list[Path] = []
    folders = [root]
    while folders:
        with os.scandir(folders.pop()) as listing:
            for entry in listing:
                if entry.is_symlink():
                    found.append(Path(entry.path))
                elif is_left_beside(entry.name) or (engine_folder and is_engine_record(root, entry.path)):
                    continue
                elif entry.is_dir():
                    folders.append(Path(entry.path))
                else:
                    found.append(Path(entry.path))
    return sorted(found)


def compare_tree(
    root: Path,
    expected: dict[str, str],
    optional: frozenset[str] = frozenset(),
    *,
    engine_folder: bool = True,
    executable: dict[str, bool] | None = None,
) -> list[str]:
    """No extras, no symlinks. A file in ``executable`` keeps its owner's run bit (the engine runs some itself); group
    and world bits are the checkout's umask, so they are not compared."""
    problems: list[str] = []
    seen: set[str] = set()
    for path in engine_entries(root, engine_folder=engine_folder):
        info = path.lstat()
        rel = path.relative_to(root).as_posix()
        if stat.S_ISLNK(info.st_mode):
            problems.append(f"unexpected symlink {rel}")
        elif stat.S_ISREG(info.st_mode):
            seen.add(rel)
            if rel not in expected:
                problems.append(f"unexpected file {rel}")
            elif file_sha256(path) != expected[rel]:
                problems.append(f"changed {rel}")
            elif executable is not None and rel in executable and bool(info.st_mode & stat.S_IXUSR) != executable[rel]:
                problems.append(f"changed mode of {rel}")
    problems.extend(f"missing {rel}" for rel in sorted(set(expected) - seen - optional))
    return problems


def describe_problems(problems: list[str]) -> str:
    return "; ".join(problems[:5]) + (f" (+{len(problems) - 5} more)" if len(problems) > 5 else "")


def executable(entries: list[dict]) -> dict[str, bool]:
    return {e["path"]: bool(int(e["mode"], 8) & stat.S_IXUSR) for e in entries if "mode" in e}


def manifest_digest(entries: list[dict]) -> str:
    """The manifest's ``aggregate_sha256``."""
    return hashlib.sha256(json.dumps(entries, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
