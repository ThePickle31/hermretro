"""What a C game's build reads, as the engine stages it (``engine/src/build/c-sources.js``): its project file under the
name it has, then ``src/`` and ``assets/``, every entry seen with ``lstat`` and none reached through a link, within
the engine's limits. Where the engine refuses to build (a link, a special file, a limit passed), ``Refused``."""

from __future__ import annotations

import os
import stat
from pathlib import Path

from .descriptors import C_PROJECT_FILE, game_project_file
from .project import PYTHON_CACHE, SAVE_LEFTOVERS, file_sha256

FOLDERS = ("src", "assets")
MAX_FILES = 5000
MAX_FILE_BYTES = 20 * 1024 * 1024
MAX_TOTAL_BYTES = 50 * 1024 * 1024


class Refused(Exception):
    pass


def entries(root: Path, folders: tuple[str, ...] = FOLDERS) -> list[tuple[str, Path, os.stat_result]]:
    """``(path in the game, path, lstat)`` of each file the build stages (its project file and ``folders``, listed by
    the same rules), in the order of each path's UTF-8 bytes. The limits are checked before any file is opened."""
    base = Path(os.path.realpath(root))
    found = []

    def visit(relative: str) -> None:
        path = base / relative
        try:
            info = path.lstat()
        except FileNotFoundError:
            return
        if stat.S_ISREG(info.st_mode):
            found.append((relative, path, info))
        elif stat.S_ISDIR(info.st_mode):
            with os.scandir(path) as listed:
                names = sorted(((item.name, item.is_dir(follow_symlinks=False)) for item in listed), key=_utf8)
            for name, folder in names:
                if not (_skipped_folder(name) if folder else _skipped_file(name)):
                    visit(f"{relative}/{name}")
        else:
            raise Refused(f"{relative} is a link or not a regular file or folder.")
        if len(found) > MAX_FILES:
            raise Refused(f"More than {MAX_FILES} files.")

    descriptor = game_project_file(base)
    for top in (descriptor.name if descriptor else C_PROJECT_FILE, *folders):
        visit(top)
    total = 0
    for relative, _path, info in found:
        total += info.st_size
        if info.st_size > MAX_FILE_BYTES or total > MAX_TOTAL_BYTES:
            raise Refused(f"{relative} passes a limit on bytes.")
    return sorted(found, key=_utf8)


def sha256(path: Path, info: os.stat_result) -> str:
    """The SHA-256 of a file ``entries`` listed, opened through no link and only while it is the file listed."""
    if os.path.realpath(path) != str(path):
        raise Refused(f"{path.name} is reached through a link.")
    return file_sha256(path, regular=info)


def _skipped_folder(name: str) -> bool:
    return name.startswith(".") or name == PYTHON_CACHE


def _skipped_file(name: str) -> bool:
    return name.startswith(".") or name.endswith(SAVE_LEFTOVERS)


def _utf8(item: tuple) -> bytes:
    return item[0].encode()
