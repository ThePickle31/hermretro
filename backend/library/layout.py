"""The game folder: one layout every game has from the moment it is made, so it can later be published (the game
alone, or the game with its source) and updated without being reshaped. Standard library only.

    <games>/<Name>/
      game.json  cover.png  README.md  CHANGELOG.md  LICENSE  .gitignore   game: every publish (README.md the agent's)
      build/game.gbc  (build/game.gb for a monochrome project)              game: its one ROM
      <name>.gbsproj  project/  assets/  plugins/  art/                     source: a publish with the source
      .hermretro/                                                           this machine's record, never published
      docs/ scratch/ and everything else (build/'s other files, captures/, …)  local, never published

A game installed without its source holds only the game files; ``game.json``'s ``rom`` names its ROM.

``ensure`` fills in what a game lacks and never moves or deletes anything; ``check`` reports what is wrong with it.
``.hermretro/identity.json`` keeps the game's id, so a hand edit of ``game.json`` cannot change it. What a publish
holds and records is ``release.py``'s.
"""

from __future__ import annotations

import json
import os
import re
import uuid
from pathlib import Path
from stat import S_ISREG

from ..system import paths
from . import game_card, licence, organization, shelf_reads
from .project import GAME_FILES, ROM_STEM, _json, canonical_rom, file_sha256, project_file, project_title

# What a publish with the source adds: the folders below and the project's .gbsproj.
SOURCE_FOLDERS = ("project", "assets", "plugins", "art")
# Folders hermretro, the engine and the agent write that stay on this machine (docs/ holds the agent's plans,
# scratch/ its helper scripts and working files).
LOCAL_FOLDERS = ("build", "captures", "save-states", "artifacts", "node_modules", "docs", "scratch", ".hermretro")
# The only names a game's ROM has.
GAME_ROMS = (ROM_STEM + ".gbc", ROM_STEM + ".gb")

STATE_DIR = game_card.RECORD_DIR
IDENTITY_FILE = "identity.json"
PUBLISH_FILE = "publish.json"  # release.record_publish
PENDING_FILE = "publish-pending.json"  # release.record_pending: a push whose outcome is not known yet
INSTALL_FILE = "install.json"  # release.record_install
# install.json of the version a remix was edited from (an update's or a go back's Keep both): release.imported
IMPORTED_FILE = "imported.json"
MAX_PLAY_RECORD_BYTES = 64 * 1024  # the small install and kept-ROM records playback can read during publication
# What the previous version kept for Go back holds of the library (install_previous)
SLOT_FILE = "slot.json"
LICENCE_FILE = "licence.json"  # every LICENSE ensure wrote: {sha256: [...]}, the newest last
MAX_LICENCE_RECORDS = 32
FIRST_VERSION = "0.0.1"
# The game folder's format (``game.json``'s ``format``): a game of a newer format is not installed by this hermretro.
FORMAT_VERSION = 1
# The fields of ``game.json`` hermretro itself writes as it lays out and builds a game: never the user's edit.
MANAGED_FIELDS = ("format", "romSha256", "builtWith")
VERSION_PATTERN = re.compile(r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$")
ID_PATTERN = re.compile(r"^[0-9a-f]{32}$")
# The first line of every file ensure writes and may rewrite; a file without it is left as it is.
GENERATED = "made by hermretro from game.json; edits here are replaced"
CHANGELOG_HEAD = "# Changelog\n"
# The exact first lines of the files ensure wrote: the README's (an older hermretro made the README from the card; a
# README that still starts so is one nobody wrote, so an install's fingerprint leaves it out) and the .gitignore's.
MARKERS = (f"<!-- {GENERATED} -->", f"# {GENERATED}")


# -- what is where ------------------------------------------------------------------------


def kind_of(root: Path, name: str) -> str:
    """``game``, ``source`` or ``local`` for a top-level entry of the game folder. Anything unknown is local: it is
    never published."""
    if name in GAME_FILES:
        return "game"
    if name in SOURCE_FOLDERS or (name.lower().endswith(".gbsproj") and Path(root, name) == project_file(Path(root))):
        return "source"
    return "local"


def game_rom(root: Path) -> str:
    """The game's ROM, relative to its folder: ``canonical_rom`` for a game with its project, else (a game installed
    without its source) the one ``game.json``'s ``rom`` names."""
    if project_file(Path(root)) is None:
        named = game_card.load(Path(root)).get("rom")
        if named in GAME_ROMS:
            return named
    return canonical_rom(Path(root))


# -- the game's identity ------------------------------------------------------------------


def state(root: Path, name: str) -> dict:
    """A local state record. Unreadable provenance must not be mistaken for local authorship."""
    if name in (INSTALL_FILE, IMPORTED_FILE):
        return play_record(root, name) or {}
    try:
        data = json.loads(shelf_reads.read_text(Path(root) / STATE_DIR / name))
    except (OSError, ValueError, RecursionError):
        return {}
    return data if isinstance(data, dict) else {}


def play_record(root: Path, name: str) -> dict | None:
    """A missing provenance record is normal. An unreadable one cannot authorize playback or builds."""
    try:
        text = shelf_reads.record_text(Path(root) / STATE_DIR / name, MAX_PLAY_RECORD_BYTES)
        if text is None:
            return None
        record = json.loads(text)
    except (ValueError, RecursionError) as error:
        raise OSError(f"Unreadable game record: {name}") from error
    if not isinstance(record, dict):
        raise OSError(f"Invalid game record: {name}")
    return record


def write_state(root: Path, name: str, data: dict) -> None:
    folder = Path(root) / STATE_DIR
    folder.mkdir(exist_ok=True)
    paths.write_json_atomic(folder / name, data)


def game_version(root: Path) -> str | None:
    """The card's ``gameVersion`` (``1.2.3``), or None."""
    version = game_card.load(root).get("gameVersion")
    return version if isinstance(version, str) and VERSION_PATTERN.match(version) else None


def game_identity(root: Path, *, bounded: bool = False) -> str | None:
    """The game's id (32 hex digits): the same on every machine and through every publish, unlike the library's
    path-based id. None before ``ensure`` gave the game one. A bounded read refuses an unreadable record."""
    record = (play_record(root, IDENTITY_FILE) or {}) if bounded else state(root, IDENTITY_FILE)
    value = record.get("id")
    return value if isinstance(value, str) and ID_PATTERN.match(value) else None


@game_card.locked
def new_identity(root: Path, *, fresh_changelog: bool = True) -> str:
    """Make the folder a game of its own, for a remix (a copy of another game): a new id, the first version, a fresh
    changelog (unless ``fresh_changelog`` is False: an installed game the user edited keeps theirs), no publish or
    install record, and ``remixOf`` in ``game.json`` naming the game and version it came from. So it never publishes
    over the original."""
    root = Path(root)
    card = game_card.load(root)
    original = {"id": card.get("id"), "version": card.get("gameVersion")} if card.get("id") else None
    identifier = uuid.uuid4().hex
    write_state(root, IDENTITY_FILE, {"id": identifier})
    for record in (PUBLISH_FILE, PENDING_FILE, INSTALL_FILE):
        (root / STATE_DIR / record).unlink(missing_ok=True)
    if card:
        game_card.set_fields(root, {"id": identifier, "gameVersion": FIRST_VERSION, "remixOf": original})
    if fresh_changelog:
        write_text(root / "CHANGELOG.md", CHANGELOG_HEAD)
    ensure(root)
    return identifier


# -- keeping the layout -------------------------------------------------------------------


def needs_migration(root: Path) -> bool:
    """Whether a library game still needs the managed layout supplied by ensure."""
    card = game_card.load(root)
    identity = game_identity(root)
    if project_file(root) is None:
        carried = card.get("id")
        return identity is None and isinstance(carried, str) and bool(ID_PATTERN.match(carried))
    if not card and (root / game_card.CARD_FILE).exists():
        return False  # an unreadable card is reported by check
    version = card.get("gameVersion")
    return (
        identity is None
        or card.get("id") != identity
        or not (isinstance(version, str) and VERSION_PATTERN.match(version))
        or card_format(card) is None
        or card.get("rom") != canonical_rom(root)
        or not (root / "CHANGELOG.md").exists()
        or _needs_ignore_migration(root)
        or _licence_to_write(root, card) is not None
    )


def _needs_ignore_migration(root: Path) -> bool:
    path = root / ".gitignore"
    if path.is_symlink():
        return False
    try:
        text = shelf_reads.read_text(path)
    except FileNotFoundError:
        return True
    except (OSError, ValueError):
        return False
    if text.split("\n", 1)[0] in MARKERS:
        return text != gitignore(root)
    return not _ignores_scratch(text)


@game_card.locked
def ensure(root: Path, *, installing: bool = False) -> list[str]:
    """Fill in what the game lacks: its id (kept in ``.hermretro/``, copied into ``game.json``), ``gameVersion``,
    ``rom`` and ``format`` in ``game.json`` (never lowering a newer format), ``CHANGELOG.md``, ``.gitignore`` and the
    ``LICENSE`` of the card's licence. The README is the agent's to write: ensure never writes it. Rewrites only
    files it made itself (a ``.gitignore`` of the user's own only gains ``/scratch/``) and changes nothing that is
    already right; never moves or deletes anything. A game installed without its source only has its id kept. Returns
    the names it wrote."""
    root = Path(root)
    card = game_card.load(root)
    project = project_file(root) is not None
    if not project and not card:
        return []
    written = []
    if project and not (root / game_card.CARD_FILE).exists():
        card = game_card.scaffold(root, project_title(root))  # a game made before every game had its card
        written.append(game_card.CARD_FILE)
    identifier = game_identity(root)
    if identifier is None:
        carried = card.get("id")
        if not project and not (isinstance(carried, str) and ID_PATTERN.match(carried)):
            return []
        identifier = carried if isinstance(carried, str) and ID_PATTERN.match(carried) else uuid.uuid4().hex
        write_state(root, IDENTITY_FILE, {"id": identifier})
        written.append(f"{STATE_DIR}/{IDENTITY_FILE}")
    if not project:
        return written
    if card:
        version = card.get("gameVersion")
        wanted = {
            "id": identifier,
            "gameVersion": version if isinstance(version, str) and VERSION_PATTERN.match(version) else FIRST_VERSION,
            "rom": canonical_rom(root),
            "format": card["format"] if card_format(card) is not None else FORMAT_VERSION,
        }
        if any(not same(card.get(key), value) for key, value in wanted.items()):
            card = game_card.set_fields(root, wanted)
            written.append(game_card.CARD_FILE)
        if _write_licence(root, card, installing):
            written.append(licence.LICENSE_FILE)
    if not (root / "CHANGELOG.md").exists() and write_text(root / "CHANGELOG.md", CHANGELOG_HEAD):
        written.append("CHANGELOG.md")
    ignore = root / ".gitignore"
    wrote = write_text(ignore, gitignore(root)) if replaceable(ignore) else _ignore_scratch(ignore)
    if wrote:
        written.append(".gitignore")
    return written


def card_format(card: dict) -> int | None:
    """The card's ``format`` when it is one (a whole number from 1), else None."""
    value = card.get("format")
    return value if isinstance(value, int) and not isinstance(value, bool) and value >= 1 else None


def same(stored, wanted) -> bool:
    """Whether a stored card value is the wanted one, type and all (``True`` is not the format ``1``)."""
    return type(stored) is type(wanted) and stored == wanted


def licence_owned(root: Path, path: Path) -> bool:
    """Whether the ``LICENSE`` at ``path`` is one ensure wrote (its digest is on record in ``.hermretro/``; a history
    restore can bring back an older one)."""
    try:
        if path.is_symlink() or not path.is_file():
            return False
        return file_sha256(path) in _licence_records(root)
    except OSError:
        return False


def licence_replaceable(root: Path, path: Path, *, installing: bool = False) -> bool:
    """Whether ensure may write the card's licence over the ``LICENSE`` at ``path``: one it wrote (``licence_owned``),
    or, in a game made here, the engine template's that every new game starts with (GB Studio's own licence, not the
    game's). An installed game's ``LICENSE`` is its author's, so the template rule is never applied to one
    (``installing`` while its install record is not written yet); a ``LICENSE`` of the user's own is never replaced."""
    if licence_owned(root, path):
        return True
    if installing or state(root, INSTALL_FILE):
        return False
    try:
        return not path.is_symlink() and path.is_file() and _template_text(path) in _template_files("LICENSE")
    except OSError:
        return False


def _licence_records(root: Path) -> list[str]:
    value = state(root, LICENCE_FILE).get("sha256")
    values = value if isinstance(value, list) else [value]
    return [item for item in values if isinstance(item, str)]


def _licence_to_write(root: Path, card: dict, *, installing: bool = False) -> str | None:
    """The card's wanted licence when the game needs it and ensure may write it."""
    wanted = licence.text(root, card)
    path = root / licence.LICENSE_FILE
    if wanted is None or path.is_symlink():
        return None
    try:
        info = path.stat()
    except FileNotFoundError:
        return wanted
    except OSError:
        return None
    if (installing or state(root, INSTALL_FILE)) and not _licence_records(root):
        return None  # The author supplied this file.
    try:
        if _template_text(path, info) == wanted:
            return None
    except OSError:
        return None
    return wanted if licence_replaceable(root, path, installing=installing) else None


def _write_licence(root: Path, card: dict, installing: bool) -> bool:
    """Write the card's licence when needed, and remember the bytes hermretro wrote."""
    wanted = _licence_to_write(root, card, installing=installing)
    path = root / licence.LICENSE_FILE
    if wanted is None or not write_text(path, wanted):
        return False
    written = file_sha256(path)
    kept = [item for item in _licence_records(root) if item != written][-(MAX_LICENCE_RECORDS - 1) :]
    write_state(root, LICENCE_FILE, {"sha256": [*kept, written]})
    return True


def _ignore_scratch(path: Path) -> bool:
    """Add ``/scratch/`` to a ``.gitignore`` of the user's own that has no line for ``scratch`` (a link or an unreadable
    file is left alone). Returns whether it wrote."""
    if path.is_symlink():
        return False
    try:
        text = path.read_text(encoding="utf-8")
    except (OSError, ValueError):
        return False
    if _ignores_scratch(text):
        return False
    return write_text(path, text + ("\n" if text and not text.endswith("\n") else "") + "/scratch/\n")


def _ignores_scratch(text: str) -> bool:
    return any(line.strip().lstrip("!").strip("/") == "scratch" for line in text.splitlines())


def replaceable(path: Path) -> bool:
    """Whether ``path`` holds nothing anyone wrote for this game: it is missing, hermretro made it (its first line is
    a marker), or it is the README a template project starts with. Ensure rewrites such a ``.gitignore``; an
    install's fingerprint leaves out such a README and ``.gitignore``; a publish needs a README that is not one."""
    try:
        text = path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return True
    except (OSError, ValueError):
        return False
    return text.split("\n", 1)[0] in MARKERS or (path.name == "README.md" and text in _template_files("README.md"))


def _template_files(name: str) -> frozenset[str]:
    """The ``name`` files (``README.md``, ``LICENSE``) of the engine's project templates, which every new game starts
    with."""
    texts = set()
    for template_file in (paths.ENGINE_ROOT / "examples").glob(f"*/{name}"):
        try:
            texts.add(shelf_reads.read_text(template_file))
        except OSError:
            continue
    return frozenset(texts)


def _template_text(path: Path, info: os.stat_result | None = None) -> str | None:
    """``path``'s text when it is small enough to be a template file, else None."""
    info = path.stat() if info is None else info
    if not S_ISREG(info.st_mode) or info.st_size > 64 * 1024:
        return None
    try:
        return shelf_reads.read_text(path, info)
    except ValueError:
        return None


def write_text(path: Path, text: str) -> bool:
    """Write ``text`` atomically unless the file already holds it. Returns whether it wrote."""
    try:
        if path.read_text(encoding="utf-8") == text:
            return False
    except (OSError, ValueError):
        pass
    temporary = path.with_name(f".{path.name}.{os.getpid()}.{uuid.uuid4().hex[:8]}.tmp")
    try:
        temporary.write_text(text, encoding="utf-8")
        os.replace(temporary, path)
    finally:
        temporary.unlink(missing_ok=True)
    return True


def gitignore(root: Path) -> str:
    """What a repository of the game leaves out: everything local, keeping the game's ROM in ``build/``."""
    rom = canonical_rom(Path(root))
    lines = [f"# {GENERATED}", f"/{STATE_DIR}/", "/build/*", f"!/{rom}"]
    lines += [f"/{folder}/" for folder in LOCAL_FOLDERS if folder not in ("build", STATE_DIR)]
    return "\n".join(lines) + "\n"


# -- checking the layout ------------------------------------------------------------------


def check(root: Path) -> dict:
    """``{ok, problems, warnings}``, each a list of ``{code, path, message}``. A problem stops the game from being
    shown or published until it is fixed; a warning does not (what it names stays on this machine)."""
    root = Path(root)
    problems, warnings = [], []
    card = game_card.load(root)
    descriptor = project_file(root)
    if descriptor is None and not card:
        problems.append(_finding("NO_PROJECT", "", "The game has no .gbsproj project file."))
    elif descriptor is None and not (root / game_rom(root)).is_file():
        problems.append(_finding("NO_ROM", game_rom(root), "The game has neither its project nor its ROM."))
    # An older single-file .gbsproj holds its scenes itself, with no project/ folder.
    elif descriptor is not None and not (root / "project").is_dir() and "scenes" not in _json(descriptor):
        problems.append(_finding("NO_SOURCE", "project", "The game's project/ folder is missing."))
    identifier = game_identity(root)
    if (root / game_card.CARD_FILE).exists() and not card:
        problems.append(_finding("CARD_UNREADABLE", game_card.CARD_FILE, "game.json cannot be read."))
    elif card and identifier and card.get("id") != identifier:
        problems.append(_finding("ID_CHANGED", game_card.CARD_FILE, "game.json's id is not this game's id."))
    elif descriptor is not None and not (
        identifier and card.get("rom") == canonical_rom(root) and VERSION_PATTERN.match(str(card.get("gameVersion")))
    ):
        problems.append(_finding("NOT_LAID_OUT", game_card.CARD_FILE, "The game folder could not be given its layout."))
    newer = card_format(card)
    if newer is not None and newer > FORMAT_VERSION:
        problems.append(
            _finding(
                "FORMAT_NEWER",
                game_card.CARD_FILE,
                f"The game is format {newer}; this hermretro reads up to {FORMAT_VERSION}.",
            )
        )
    try:
        entries = sorted(os.listdir(root))
    except OSError:
        entries = []
    for name in entries:
        if kind_of(root, name) == "local" and name not in LOCAL_FOLDERS:
            warnings.append(_finding("UNKNOWN_ENTRY", name, f"{name} is not part of the game layout; it stays local."))
    if descriptor is not None:
        warnings += organization.check(root)  # how its art/ is organized
    return {"ok": not problems, "problems": problems, "warnings": warnings}


def _finding(code: str, path: str, message: str) -> dict:
    return {"code": code, "path": path, "message": message}
