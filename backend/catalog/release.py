"""Nothing here reaches the network.

A publish (``publish/publish_game.py``) goes: ``prepare_release`` (the release's writes: version, changelog entry, licence and
author, ``organization.tidy``) on a private copy of the game, ``package.prepare`` (may it be published?) and
``files`` (exactly what to commit) on that copy, then, once GitHub accepted the push, the same ``prepare_release`` on
the game and ``record_publish`` with the copy's ``payload_digest``. ``unpublished_changes`` compares the folder with
what was published. An install records where it came from with ``record_install``; a remix is
``layout.new_identity`` on the copy.
"""

from __future__ import annotations

import hashlib
import json
import os
import time
from pathlib import Path

from . import c_sources, game_card, layout, licence, organization
from .publish import publish_github
from .freshness import source_digest
from .layout import INSTALL_FILE, PENDING_FILE, PUBLISH_FILE
from .descriptors import game_project_file, project_files
from .project import GAME_FILES, PYTHON_CACHE, SAVE_LEFTOVERS, file_sha256, game_kind, written_in_c

SHARE_REVIEWS = "share-reviews"
VERSION_PARTS = ("major", "minor", "patch")
# installed_digest's version, which an install record names.
FINGERPRINT_VERSION = 3
INSTALL_MODES = ("game", "game+source")


def files(root: Path, *, source: bool, art: bool = True) -> list[str]:
    """Every file a publish holds, relative and sorted: the game files that exist and the game's ROM, and with
    ``source`` its project file under the name it has (``game_project_file``: a ``.gbsproj``, or a game written in
    C's ``gbdk.json``) and every file under the source folders of its kind (``layout.source_folders``). Symbolic links,
    hidden files, Python's cache folders and anything reached through a linked folder are never included."""
    root = Path(root)
    found = [name for name in GAME_FILES if _regular(root / name)]
    rom = layout.game_rom(root)
    if _regular(root / rom) and not (root / "build").is_symlink():
        found.append(rom)
    if source:
        descriptor = game_project_file(root)
        if descriptor is not None and _regular(descriptor):
            found.append(descriptor.name)
        for folder in layout.source_folders(root):
            if folder == "art" and not art:
                continue
            if (root / folder).is_symlink():
                continue
            for directory, folders, names in os.walk(root / folder):
                folders[:] = sorted(name for name in folders if not name.startswith(".") and name != PYTHON_CACHE)
                for name in names:
                    path = Path(directory, name)
                    if not name.startswith(".") and not name.endswith(SAVE_LEFTOVERS) and _regular(path):
                        found.append(path.relative_to(root).as_posix())
    return sorted(found)


def _regular(path: Path) -> bool:
    return path.is_file() and not path.is_symlink()


def payload_digest(root: Path, *, source: bool) -> str:
    """A digest of exactly what a publish holds: every file of ``files`` by path and content."""
    digest = hashlib.sha256(b"hermretro\0publish\0v1\0")
    for relative in files(root, source=source):
        digest.update(relative.encode() + b"\0" + file_sha256(Path(root) / relative).encode() + b"\0")
    return digest.hexdigest()


def _finding(code: str, path: str, message: str) -> dict:
    return {"code": code, "path": path, "message": message}


def next_version(version: str, part: str = "patch") -> str:
    """The version after ``version`` (``layout.FIRST_VERSION`` when it is not one); ``part`` is ``major``,
    ``minor`` or ``patch``."""
    if part not in VERSION_PARTS:
        raise ValueError(f"Not a version part: {part!r}.")
    match = layout.VERSION_PATTERN.match(version or "")
    if not match:
        return layout.FIRST_VERSION
    major, minor, patch = (int(number) for number in match.groups())
    return {"major": f"{major + 1}.0.0", "minor": f"{major}.{minor + 1}.0", "patch": f"{major}.{minor}.{patch + 1}"}[
        part
    ]


def first_version(card: dict) -> str:
    """The version a game's first publish gets: its card's ``gameVersion`` (a new game's ``layout.FIRST_VERSION``)."""
    version = card.get("gameVersion")
    return version if isinstance(version, str) and layout.VERSION_PATTERN.match(version) else layout.FIRST_VERSION


def publish_preview(root: Path, args: dict) -> dict:
    """What a push of ``chromatic_game_publish`` with ``args`` would publish, read without the network (its approval
    prompt's words): ``{repo, version, licence, files}``; ``repo`` None when neither recorded nor validly given."""
    root = Path(root)
    record, card = published(root), game_card.load(root)
    bump = args.get("bump") if args.get("bump") in VERSION_PARTS else "patch"
    named = args.get("license") if licence.problem(args.get("license")) is None else None
    given = args.get("repo") if publish_github.valid_repo(args.get("repo")) else None
    return {
        "repo": (record or {}).get("repo") or given,
        "version": next_version(record["version"], bump) if record else first_version(card),
        "licence": named or licence.chosen(card) or licence.DEFAULT,
        "files": len(set(files(root, source=True)) | {licence.LICENSE_FILE}),
    }


@game_card.locked
def prepare_release(
    root: Path, version: str, notes: str = "", *, fields: dict | None = None, date: str = "", tidy_art: bool = True
) -> None:
    """The release's writes, before its files are committed: the card's ``gameVersion`` and ``fields`` (``license``,
    ``author``), the ``CHANGELOG.md`` entry for ``version`` (``date``, else today; added first, once: ``with_entry``),
    ``organization.tidy``'s line endings and ``layout.ensure`` (its ``LICENSE``). The same call gives the same bytes,
    so it is made on a copy of the game first and on the game itself once the push succeeded (again, should recording
    it fail: the entry is not added twice)."""
    root = Path(root)
    if not layout.VERSION_PATTERN.match(version):
        raise ValueError(f"Not a version: {version!r}.")
    if game_card.load(root):
        game_card.set_fields(root, {**(fields or {}), "gameVersion": version})
    try:
        changelog = (root / "CHANGELOG.md").read_text(encoding="utf-8")
    except FileNotFoundError:
        changelog = layout.CHANGELOG_HEAD
    entry = f"## {version} ({date or time.strftime('%Y-%m-%d')})\n" + (f"\n{notes.strip()}\n" if notes.strip() else "")
    layout.write_text(root / "CHANGELOG.md", with_entry(changelog, entry))
    if tidy_art:
        organization.tidy(root)
    layout.ensure(root, publishing=True)


def with_entry(changelog: str, entry: str) -> str:
    """``changelog`` with ``entry`` first, under the title, unless it already holds that very entry (the same heading,
    date and words: this release's writes made again, as recovering a push GitHub accepted does). It never replaces
    another section, though it names the same version (a remix keeps the one it inherited)."""
    lines = changelog.splitlines(keepends=True)
    heading = entry.splitlines(keepends=True)[0]
    for start, line in enumerate(lines):
        if line == heading:
            end = next((index for index in range(start + 1, len(lines)) if lines[index].startswith("## ")), len(lines))
            if "".join(lines[start:end]).strip() == entry.strip():
                return changelog
    head, _, rest = changelog.partition("\n")
    return head + "\n\n" + entry + rest


def ever_shared_source(record: dict) -> bool:
    """Older receipts predate the permanent flag and may have only the last thirty entries."""
    return bool(
        record.get("everSource")
        or record.get("source")
        or any(item.get("source") for item in record.get("history", []))
    )


@game_card.locked
def record_publish(root: Path, *, repo: str, commit: str, version: str, source: bool, payload: str, **where) -> dict:
    """Record a successful publish (after the push): where (``repo``, and ``where``'s ``repoId``, ``branch``,
    ``tag``), which commit, which version, with or without the source, and ``payload``, the ``payload_digest`` of what
    it held (taken from the copy that was pushed, so an edit made while it uploaded stays unpublished). Returns the
    record."""
    if not layout.VERSION_PATTERN.match(version):
        raise ValueError(f"Not a version: {version!r}.")
    record = {
        "repo": repo,
        **where,
        "commit": commit,
        "version": version,
        "source": bool(source),
        "payload": payload,
        "t": time.time(),
    }
    previous = published(root) or {}
    record["everSource"] = bool(source or ever_shared_source(previous))
    history = list(previous.get("history", []))
    if previous and previous.get("commit") != commit:
        history.insert(0, {k: previous.get(k) for k in ("version", "tag", "commit", "repo", "source", "t")})
    record["history"] = history[:30]
    layout.write_state(root, PUBLISH_FILE, record)
    return record


def published(root: Path) -> dict | None:
    """The last publish (``record_publish``), or None when the game was never published."""
    return layout.state(root, PUBLISH_FILE) or None


@game_card.locked
def record_pending(root: Path, pending: dict) -> None:
    """Keep the push about to be made (``publish-pending.json``; no credential in it)."""
    layout.write_state(root, PENDING_FILE, {**pending, "t": time.time()})


def pending(root: Path) -> dict | None:
    """The push a publish left without knowing its outcome, or None."""
    return layout.state(root, PENDING_FILE) or None


@game_card.locked
def clear_pending(root: Path) -> None:
    (Path(root) / layout.STATE_DIR / PENDING_FILE).unlink(missing_ok=True)


def unpublished_changes(root: Path) -> bool | None:
    """Whether anything the last publish held changed since: the same files, with or without the source as it
    was. None when the game was never published."""
    record = published(root)
    if record is None:
        return None
    return payload_digest(root, source=record.get("source") is True) != record.get("baseline", record.get("payload"))


@game_card.locked
def record_install(root: Path, *, source: dict, commit: str, mode: str, rom: dict) -> dict:
    """Record where an installed game came from (``install/installs.py``): ``source`` is ``Source.record()`` (``{canonical,
    url, ref, subdir}``, no credentials), ``commit`` the commit installed, ``mode`` ``game`` or ``game+source``,
    ``rom`` the ROM that was checked (``{path, sha256, published?}``, ``path`` relative to the game; ``published``
    whether its author's ``game.json`` named that SHA-256), ``kind`` the version's kind as installed (``gbstudio`` for a
    card that names none) and ``fingerprint`` the ``installed_digest`` of the files as installed
    (``fingerprintVersion``), which tells an untouched install from one edited since."""
    if mode not in INSTALL_MODES:
        raise ValueError(f"Not an install mode: {mode!r}.")
    checked = {"path": rom["path"], "sha256": rom["sha256"]}
    if "published" in rom:
        checked["published"] = rom["published"] is True
    record = {
        "source": dict(source),
        "commit": commit,
        "mode": mode,
        "rom": checked,
        "kind": game_kind(root) or "gbstudio",
        "fingerprint": installed_digest(root, mode=mode),
        "fingerprintVersion": FINGERPRINT_VERSION,
        "installedAt": time.time(),
    }
    if mode == "game+source":  # what a build of it reads, as its author published it (install_build)
        record["sourceDigest"] = source_digest(root)
    layout.write_state(root, INSTALL_FILE, record)
    return record


def installed(root: Path) -> dict | None:
    """Where an installed game came from (``record_install``), or None for a game made here."""
    return _install_record(root, INSTALL_FILE)


def imported(root: Path) -> dict | None:
    """For a remix of an installed game (its edited copy, made a game of its own by Keep both), the install record of
    the version it was edited from (``imported.json``): its files are still someone else's. None for any other game."""
    return _install_record(root, layout.IMPORTED_FILE)


def _install_record(root: Path, name: str) -> dict | None:
    record = layout.play_record(root, name)
    if record is None:
        return None
    if not isinstance(record.get("source"), dict) or record.get("mode") not in INSTALL_MODES:
        raise OSError(f"Invalid game provenance: {name}")
    return record


def installed_digest(root: Path, *, mode: str) -> str:
    """What a user's edit of an installed game changes: its game files (but a README or ``.gitignore`` nobody wrote,
    ``layout.replaceable``, the ``LICENSE`` hermretro writes itself, which a newer hermretro may rewrite, and the
    fields of ``game.json`` it records as it lays out and builds the game), every file of its project and source
    folders, hidden ones too, a project file that is a link by its link text (never followed), a C game's ``src/`` as
    its build lists it (``c_sources.entries``; a refused walk counts as changed), and for a game alone its ROM. A game
    with its source rebuilds its ROM from that source, so the ROM and every other build output are left out: a build
    never counts as an edit. A game alone that gains a project counts."""
    root = Path(root)
    found = [name for name in GAME_FILES if _regular(root / name)]
    found = [name for name in found if not (name in ("README.md", ".gitignore") and layout.replaceable(root / name))]
    if licence.LICENSE_FILE in found and layout.licence_owned(root, root / licence.LICENSE_FILE):
        found.remove(licence.LICENSE_FILE)  # the LICENSE hermretro wrote from the card
    if mode == "game":
        rom = installed_rom_path(root) or layout.game_rom(root)
        found += [rom] if _regular(root / rom) else []
    projects = project_files(root)
    found += [path.name for path in projects if _regular(path)]
    known = {path.name: "link\0" + os.readlink(path) for path in projects if path.is_symlink()}
    for folder in layout.SOURCE_FOLDERS:
        if (root / folder).is_symlink():
            continue
        for directory, folders, names in os.walk(root / folder):
            folders.sort()
            found += [
                Path(directory, name).relative_to(root).as_posix() for name in names if _regular(Path(directory, name))
            ]
    if written_in_c(root):
        try:
            found += [relative for relative, _path, _info in c_sources.entries(root) if relative.startswith("src/")]
        except (OSError, c_sources.Refused, RecursionError, UnicodeError):
            known["src"] = "refused"
    digest = hashlib.sha256(f"hermretro\0installed\0v{FINGERPRINT_VERSION}\0".encode())
    for relative in sorted([*found, *known]):
        if relative in known:
            content = known[relative]
        else:
            content = _card_digest(root) if relative == game_card.CARD_FILE else file_sha256(root / relative)
        digest.update(relative.encode() + b"\0" + content.encode() + b"\0")
    return digest.hexdigest()


def _card_digest(root: Path) -> str:
    """``game.json`` as the user wrote it: the fields hermretro itself writes as it lays out and builds the game
    (``layout.MANAGED_FIELDS``) are left out, so a build is never an edit."""
    card = game_card.load(root)
    if not card:
        return file_sha256(Path(root) / game_card.CARD_FILE)
    kept = {key: value for key, value in card.items() if key not in layout.MANAGED_FIELDS}
    return hashlib.sha256(json.dumps(kept, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def local_edits(root: Path) -> bool | None:
    """Whether an installed game's files changed since it was installed; None for a game that was not installed."""
    record = installed(root)
    if record is None:
        return None
    if record.get("fingerprintVersion") != FINGERPRINT_VERSION:
        return True
    return installed_digest(root, mode=record["mode"]) != record.get("fingerprint")


def installed_rom_path(root: Path) -> str | None:
    """The ROM an install checked, relative to the game (``build/game.gb[c]``); None for a game made here."""
    rom = layout.state(root, INSTALL_FILE).get("rom")
    path = rom.get("path") if isinstance(rom, dict) else None
    return path if path in layout.GAME_ROMS else None
