"""Nothing here reaches the network. The copy is made with the scan's no-follow reads, and the build's sources a
publish leaves out (GB Studio's ``.bak`` and ``.new`` leftovers) are read the same way for the source digest, never
reopened another way: a source a publish cannot hold or read safely leaves that digest unknown
(``SOURCE_UNREADABLE``). The game itself gets ``write_release`` only once GitHub accepted the push.
"""

from __future__ import annotations

import hashlib
import os
import shutil
import tempfile
from contextlib import contextmanager
from pathlib import Path

from ... import catalog
from ...catalog import c_sources, game_card, layout, licence, release
from ...catalog import install_check, install_locks
from ...catalog import game_project_file
from .publish_scan import MAX_READ_BYTES, HardLink, hard_link, read

RECORDS = (layout.IDENTITY_FILE, layout.LICENCE_FILE)
# What the build's sources a publish leaves out (GB Studio's .bak and .new leftovers) may hold in all to be read for
# the source digest.
MAX_UNPUBLISHED_BYTES = install_check.MAX_TOTAL_BYTES
MB = 1024 * 1024
C_REFUSED = (
    "A game written in C is built and published from regular files only: put the file itself in the game where a "
    "link is, and delete anything that is not a regular file or folder."
)
LEFTOVERS = (
    "The build's files a publish leaves out (GB Studio's .bak and .new leftovers, Python's __pycache__ folders) are "
    "over {limit} MB to check against the last build. Delete them, then build again."
)


@contextmanager
def staging(root: Path):
    """A new, empty folder for one publish of the game at ``root``, beside the install locks; removed afterwards."""
    folder = Path(root).parent / install_locks.STATE
    folder.mkdir(exist_ok=True)
    work = Path(tempfile.mkdtemp(prefix="publish-", dir=folder))
    try:
        yield work
    finally:
        shutil.rmtree(work, ignore_errors=True)


def snapshot(root: Path, copy: Path, *, source: bool = True) -> tuple[list[dict], str | None]:
    """Under the game lock copy the outgoing files plus the inputs needed to verify the build. Game only skips
    art entirely. Never count build-only inputs against the package limits. Copy public files
    (``release.files``) and the records the release's writes read (the game's id, the ``LICENSE`` files hermretro
    wrote). Returns what could not be copied (``UNREADABLE``,
    ``FILE_TOO_LARGE``, ``HARD_LINK``: a copy missing a file is never published, nor its digest made) and the game's
    source digest (``source_digest``), which the copy's ROM is judged by. Past an install's limits for the files the
    publish holds (``install_check.MAX_FILES`` files, ``install_check.MAX_TOTAL_BYTES`` in all: ``TOO_MANY``,
    ``TOO_LARGE``) it stops before the write that would cross one.
    The candidate ROM and README may be omitted, and the card is rewritten. Stage these within their
    individual read limits and count the final manifest after those decisions."""
    root, problems, total, read_sha = Path(root), [], 0, {}
    with game_card.folder_lock(root):
        names = release.files(root, source=True, art=source)
        published = set(names if source else release.files(root, source=False))
        candidate = layout.game_rom(root) if source else None
        guaranteed = published - {candidate, "README.md"}
        if len(guaranteed) > install_check.MAX_FILES:
            return [_finding("TOO_MANY", "", f"The publish holds more than {install_check.MAX_FILES} files.")], None
        if len(names) - len(published) > catalog.freshness.MAX_SOURCE_FILES:
            return [_unknown("", "Too many build inputs to verify.")], None
        inputs = 0
        names += [f"{layout.STATE_DIR}/{name}" for name in RECORDS if (root / layout.STATE_DIR / name).is_file()]
        for name in names:
            try:
                data, size = read(root, name)
            except HardLink:
                problems.append(hard_link(name))
                continue
            except OSError as error:
                problems.append(_finding("UNREADABLE", name, f"{name} cannot be read: {error.strerror or error}."))
                continue
            if data is None:
                problems.append(_finding("FILE_TOO_LARGE", name, f"{name} is too large to publish ({size} bytes)."))
                continue
            if name in guaranteed and name != game_card.CARD_FILE:
                total += len(data)
            elif name not in published and not name.startswith(layout.STATE_DIR + "/"):
                inputs += len(data)
                if inputs > MAX_UNPUBLISHED_BYTES:
                    return [_unknown(name, "The build inputs are too large to verify.")], None
            if total > install_check.MAX_TOTAL_BYTES:
                limit = install_check.MAX_TOTAL_BYTES // (1024 * 1024)
                found = _finding("TOO_LARGE", "", f"The publish holds over {limit} MB; an install refuses it.")
                return [*problems, found], None
            (copy / name).parent.mkdir(parents=True, exist_ok=True)
            (copy / name).write_bytes(data)
            read_sha[name] = hashlib.sha256(data).hexdigest()
        if problems:  # a file refused is never reopened for the digest
            return problems, None
        return source_digest(root, copy, read_sha, art=source)


def source_digest(root: Path, copy: Path, copied: dict[str, str], *, art=True) -> tuple[list[dict], str | None]:
    """``([], freshness.source_digest)`` of a GB Studio game from the SHA-256 of the files ``snapshot`` copied
    (``copied``, by their path in the game) and of the build's other sources, each read like them (``read``: no link
    followed, no hard link, within ``MAX_READ_BYTES``), ``MAX_UNPUBLISHED_BYTES`` in all. ``([SOURCE_UNREADABLE],
    None)`` when a source a build reads cannot be held by a publish or read that way (a linked folder or file, a hard
    link, too large, unreadable) or there are too many; ``([], None)`` for a game with no project (``NO_SOURCE``), but
    one written in C whose ``gbdk.json`` its build refuses (``_c_project``). A game written in C: ``c_digest``."""
    root = Path(root)
    if game_project_file(root) is None:
        return _c_project(root), None
    if catalog.project.written_in_c(root):
        return c_digest(root, copy, copied, art=art)
    if linked := _linked_folder(root):
        why = f"{linked} is a link: a build reads the folder it points to, but a publish holds none of it."
        return [_unknown(linked, why + " Put that folder itself in the game.")], None
    listed = catalog.freshness.source_files(root)
    if listed is None:
        return [_unknown("", f"The game has more than {catalog.freshness.MAX_SOURCE_FILES} source files.")], None
    hashes, unpublished = [], 0
    for path in listed:
        relative = path.relative_to(root).as_posix()
        sha256 = copied.get(relative)
        if sha256 is None:
            data, why = _read_source(root, path, relative)
            unpublished += len(data or b"")
            if why is None and unpublished > MAX_UNPUBLISHED_BYTES:
                why = LEFTOVERS.format(limit=MAX_UNPUBLISHED_BYTES // MB)
            if why:
                return [_unknown(relative, why)], None
            if data is None:  # gone meanwhile: no source any more
                continue
            sha256 = hashlib.sha256(data).hexdigest()
        hashes.append((relative, sha256))
    return [], catalog.freshness.digest_from(hashes)


def c_digest(root: Path, copy: Path, copied: dict[str, str], *, art=True) -> tuple[list[dict], str | None]:
    """A game written in C's digest of the source ``copy`` holds, as its build stages it (``c_sources``), from the
    SHA-256 of the files ``snapshot`` copied: its ROM is held to exactly the source the publish carries. Its project
    file, ``src/``, ``assets/`` and ``art/`` are first listed in the game as its build lists them: a link, a special
    file or a limit passed anywhere there is ``SOURCE_UNREADABLE``, which says what."""
    try:
        c_sources.entries(root)
        if art:
            c_sources.entries(root, ("art",))
        held = c_sources.entries(copy)
    except (OSError, c_sources.Refused, RecursionError, UnicodeError) as error:
        return [_unknown("", f"{error} {C_REFUSED}")], None
    return [], catalog.freshness.digest_from([(relative, copied[relative]) for relative, _path, _info in held])


def _c_project(root: Path) -> list[dict]:
    """For a game with no project file by the rule: ``SOURCE_UNREADABLE`` when its card says it is written in C and
    the entry named like its ``gbdk.json`` is one its build refuses (a FIFO, say), under the name it has, never
    opened."""
    if not catalog.project.written_in_c(root):
        return []
    named = [
        name
        for name in catalog.descriptors.project_entries(root)[0]
        if name.lower() == catalog.descriptors.C_PROJECT_FILE
    ]
    return [_unknown(name, f"{name} is not a regular file. {C_REFUSED}") for name in named[:1]]


def _read_source(root: Path, path: Path, relative: str) -> tuple[bytes | None, str | None]:
    """A source the publish leaves out, read like the copied ones: ``(its bytes, None)``, ``(None, why it cannot be
    held to the last build)``, or ``(None, None)`` when it is gone."""
    if path.is_symlink():
        why = f"{relative} is a link: a build reads the file it points to, but a publish leaves it out."
        return None, why + " Put that file itself in the game."
    try:
        data, _size = read(root, relative)
    except FileNotFoundError:
        return None, None
    except HardLink:
        why = f"{relative} is a hard link (maybe a file outside the game), which a build reads;"
        return None, why + " copy it instead, or delete it if it is a leftover."
    except OSError as error:
        return None, f"{relative}, which a build reads, cannot be read safely: {error.strerror or error}."
    if data is None:
        return None, LEFTOVERS.format(limit=MAX_READ_BYTES // MB)
    return data, None


def _linked_folder(root: Path) -> str | None:
    """The first linked folder among the build's sources (``freshness.EXPORT_SOURCES``, hidden ones aside), by its
    path in the game: a build reads through it, a publish never does."""
    for top in catalog.freshness.EXPORT_SOURCES:
        if (root / top).is_symlink():
            return f"{top}/"
        for directory, folders, _names in os.walk(root / top):
            folders[:] = [name for name in folders if not name.startswith(".")]
            for name in folders:
                if Path(directory, name).is_symlink():
                    return Path(directory, name).relative_to(root).as_posix() + "/"
    return None


def write_release(root: Path, written: dict, *, tidy_art=True) -> None:
    """The release's writes (``release.prepare_release``) as a publish plans them: ``{version, notes, fields,
    date}``."""
    release.prepare_release(
        root, written["version"], written["notes"], fields=written["fields"], date=written["date"], tidy_art=tidy_art
    )


def check_licence(copy: Path, written: dict, ready: dict) -> dict:
    path = copy / licence.LICENSE_FILE
    chosen, holder = written["fields"]["license"], written["fields"].get("author")
    kept = path.read_text(encoding="utf-8", errors="replace") if own_licence(copy) else None
    if kept is not None and not licence.agrees(kept, chosen, holder or ""):  # no holder: no name it states
        whose = f" for {holder}" if holder else " with a copyright name"
        message = f"The game's own LICENSE does not state {chosen}{whose}."
        ready["problems"].insert(0, _finding("LICENSE_CONFLICT", licence.LICENSE_FILE, message))
    return ready


def own_licence(root: Path) -> bool:
    """Whether the game's ``LICENSE`` is one hermretro does not write (the user's own, or a remix's inherited from the
    game it came from): it goes out as it is."""
    path = Path(root) / licence.LICENSE_FILE
    return path.is_file() and not path.is_symlink() and not layout.licence_replaceable(root, path)


def _unknown(path: str, message: str) -> dict:
    return _finding("SOURCE_UNREADABLE", path, message + " Until then the ROM cannot be held to its sources.")


def _finding(code: str, path: str, message: str) -> dict:
    return {"code": code, "path": path, "message": message}
