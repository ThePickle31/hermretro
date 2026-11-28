"""The private copy a publish is made from (``publish.py``), and the release's writes it gets. Standard library only;
nothing here reaches the network.

``staging`` is a folder in ``<games>/.hermretro-installs/``, outside every game, removed afterwards. ``snapshot``
copies into it, under the game folder's lock and with the scan's no-follow reads, the files a publish with the source
holds, the build's other sources (so the copy's source digest is the game's) and the records the release's writes
read (the game's id, the ``LICENSE`` files hermretro wrote). ``prepare`` makes the release's writes there
(``write_release``) and answers everything that stops the copy from going out: readiness against the library's
record of the last build (the scan, the install checks) and a ``LICENSE`` of the user's own that does not state the
licence and holder being published (``LICENSE_CONFLICT``). The game gets the same ``write_release`` only once GitHub
accepted the push.
"""

from __future__ import annotations

import shutil
import tempfile
from contextlib import contextmanager
from pathlib import Path

from . import game_card, install_swap, layout, licence, publish_ready, release
from .freshness import source_files
from .publish_scan import read

RECORDS = (layout.IDENTITY_FILE, layout.LICENCE_FILE)


@contextmanager
def staging(root: Path):
    """A new, empty folder for one publish of the game at ``root``, beside the install locks; removed afterwards."""
    folder = Path(root).parent / install_swap.STATE
    folder.mkdir(exist_ok=True)
    work = Path(tempfile.mkdtemp(prefix="publish-", dir=folder))
    try:
        yield work
    finally:
        shutil.rmtree(work, ignore_errors=True)


def snapshot(root: Path, copy: Path) -> list[dict]:
    """Copy the game into ``copy`` (module docstring). Returns what could not be copied (``UNREADABLE``,
    ``FILE_TOO_LARGE``): a copy missing a file is never published."""
    root, problems = Path(root), []
    with game_card.folder_lock(root):
        sources = {
            path.relative_to(root).as_posix()
            for path in source_files(root) or []
            if path.is_file() and not path.is_symlink()
        }
        names = sorted(set(release.files(root, source=True)) | sources)
        names += [f"{layout.STATE_DIR}/{name}" for name in RECORDS if (root / layout.STATE_DIR / name).is_file()]
        for name in names:
            try:
                data, size = read(root, name)
            except OSError as error:
                problems.append(_finding("UNREADABLE", name, f"{name} cannot be read: {error.strerror or error}."))
                continue
            if data is None:
                problems.append(_finding("FILE_TOO_LARGE", name, f"{name} is too large to publish ({size} bytes)."))
                continue
            (copy / name).parent.mkdir(parents=True, exist_ok=True)
            (copy / name).write_bytes(data)
    return problems


def write_release(root: Path, written: dict) -> None:
    """The release's writes (``release.prepare_release``) as a publish plans them: ``{version, notes, fields,
    date}``."""
    release.prepare_release(root, written["version"], written["notes"], fields=written["fields"], date=written["date"])


def prepare(copy: Path, written: dict, last_build: dict | None) -> dict:
    """The release's writes on the copy, then ``{problems, warnings}``: what stops it from going out (module
    docstring)."""
    write_release(copy, written)
    ready = publish_ready.readiness(copy, source=True, last_build=last_build)
    path = copy / licence.LICENSE_FILE
    chosen, holder = written["fields"]["license"], written["fields"].get("author")
    own = path.is_file() and not layout.licence_replaceable(copy, path)
    if own and not licence.agrees(path.read_text(encoding="utf-8", errors="replace"), chosen, holder or ""):
        whose = f" for {holder}" if holder else ""
        message = f"The game's own LICENSE does not state {chosen}{whose}."
        ready["problems"].insert(0, _finding("LICENSE_CONFLICT", licence.LICENSE_FILE, message))
    return ready


def _finding(code: str, path: str, message: str) -> dict:
    return {"code": code, "path": path, "message": message}
