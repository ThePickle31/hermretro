"""Every file read here is a regular file read with a size limit; links were refused before checkout
(``install_git.tree_problems``).
"""

from __future__ import annotations

import hashlib
import json
import os
import stat
from pathlib import Path

from .. import cartridge, game_card, layout
from ..game_cover import check_cover
from ..descriptors import (
    C_PROJECT_FILE,
    game_project_file,
    of_winning_kind,
    project_entries,
    project_file,
    project_files,
)
from ..project import GAME_FILES, canonical_rom, game_kind

MAX_LISTED = 50
MAX_TOTAL_BYTES = 50 * 1024 * 1024
MAX_FILES = 5000
# The card's format a game written in C has at least.
C_FORMAT = layout.FIRST_FORMAT["gbdk"]


def take_payload(
    checkout: Path, game: Path, mode: str | None = None, *, move=os.rename
) -> tuple[str | None, list[dict]]:
    """Move (``move``: ``os.rename``, or a copy that leaves ``checkout`` as it is) the published files of ``mode`` from
    ``checkout`` into the new folder ``game``. ``(mode, problems)``; with a problem nothing is moved."""
    checkout, game = Path(checkout), Path(game)
    card, problems = read_card(checkout)
    if problems:
        return None, problems
    rom = card.get("rom")
    if rom not in layout.GAME_ROMS or not _regular(checkout / rom) or (checkout / "build").is_symlink():
        return None, [_finding("NO_ROM", str(rom or "game.json"), "game.json does not name a ROM the game has.")]
    taken = [name for name in GAME_FILES if _regular(checkout / name)] + [rom]
    projects = [path.name for path in project_files(checkout)]
    if (problem := _kind_problem(card, projects)) is not None:
        return None, [problem]
    if mode != "game":
        sources = [name for name in _entries(checkout) if name in layout.source_folders(checkout)]
        problem = _project_problem(checkout, projects, sources, mode)
        if problem is not None:
            return None, [problem]
        mode = "game+source" if projects else "game"
        if projects:
            taken += [projects[0], *(name for name in sources if (checkout / name).is_dir())]
    game.mkdir()
    (game / "build").mkdir()
    for name in taken:
        move(checkout / name, game / name)
    return mode, []


def payload_kind(checkout: Path, card: dict) -> tuple[str | None, list[dict]]:
    """``(kind, problems)`` of a fetched payload whose card was read: ``game_kind`` (its project file by the one rule,
    else what its card says, else ``gbstudio``) once the card and the project file agree."""
    problem = _kind_problem(card, [path.name for path in project_files(checkout)])
    return (None, [problem]) if problem is not None else (game_kind(checkout) or "gbstudio", [])


def _kind_problem(card: dict, projects: list[str]) -> dict | None:
    """What the card says against the payload's project file: a ``gbdk.json`` is a game written in C, whose card says
    ``kind`` ``gbdk`` and a format of at least ``C_FORMAT``; a ``.gbsproj`` is a GB Studio game, whose card does not
    say ``gbdk``. A payload with neither keeps what its card says."""
    if projects and projects[0].lower() == C_PROJECT_FILE:
        if card.get("kind") != "gbdk":
            return _finding(
                "KIND", game_card.CARD_FILE, f'The game has a {projects[0]}, but game.json does not say kind "gbdk".'
            )
        if card.get("format", 1) < C_FORMAT:
            return _finding("FORMAT", game_card.CARD_FILE, f"A game written in C has game.json format {C_FORMAT}.")
    elif projects and card.get("kind") == "gbdk":
        return _finding("KIND", game_card.CARD_FILE, 'The game has a .gbsproj, but game.json says kind "gbdk".')
    return None


def _project_problem(checkout: Path, projects: list[str], sources: list[str], mode: str | None) -> dict | None:
    named = C_PROJECT_FILE if game_kind(checkout) == "gbdk" else ".gbsproj"
    if len(projects) > 1:
        return _finding("PROJECTS", "", f"The game has more than one {named}; it must have one.")
    named, counted = project_entries(checkout)
    malformed = [name for name in of_winning_kind(named) if name not in counted]
    malformed += [name for name in projects if not _regular(checkout / name)]
    if malformed:
        return _finding("BAD_PROJECT", malformed[0], f"{malformed[0]} must be a file.")
    if not projects and mode == "game+source":
        return _finding("NO_SOURCE", "", f"The game has no source: it has no {named}.")
    if not projects and sources:
        return _finding("SOURCE_WITHOUT_PROJECT", sources[0], f"The game has source folders but no {named}.")
    return None


def payload_bytes(game: Path) -> int:
    total = 0
    for directory, _folders, names in os.walk(game):
        for name in names:
            info = Path(directory, name).lstat()
            total += info.st_size if stat.S_ISREG(info.st_mode) else 0
    return total


def check(game: Path, mode: str | None = None) -> dict:
    """``mode`` None: the mode ``take_payload`` took."""
    game = Path(game)
    problems, warnings = [], []
    _walk(game, problems)
    card, card_problems = read_card(game)
    problems += card_problems
    descriptor = game_project_file(game)
    mode = mode or ("game+source" if descriptor is not None else "game")
    rom_info = None
    if not card_problems:
        rom = card.get("rom")
        if mode == "game+source" and rom != canonical_rom(game):
            problems.append(_finding("ROM_NAME", str(rom), f"The project builds {canonical_rom(game)}, not {rom}."))
        if mode == "game" and not _sha256_text(card.get("romSha256")):
            problems.append(_finding("NO_ROM_SHA", game_card.CARD_FILE, "game.json has no romSha256 for its ROM."))
        rom_info = _check_rom(game, rom, card, problems) if rom in layout.GAME_ROMS else None
        cover = game / game_card.COVER_FILE
        if not _regular(cover):
            problems.append(_finding("NO_COVER", game_card.COVER_FILE, "The game has no cover."))
        elif not (result := check_cover(cover))["ok"]:
            problems.append(_finding("COVER", game_card.COVER_FILE, result["problem"]))
    if mode == "game+source" and (missing := _missing_source(game, descriptor)):
        problems.append(_finding("NO_SOURCE", missing, f"The game's {missing}/ folder is missing."))
    plugins = game / "plugins"
    listed = (
        sorted(path.relative_to(game).as_posix() for path in plugins.rglob("*") if path.is_file())[:MAX_LISTED]
        if mode == "game+source" and plugins.is_dir()
        else []
    )
    return {
        "ok": not problems,
        "mode": mode,
        "card": card,
        "rom": rom_info,
        "problems": problems,
        "warnings": warnings,
        "needsBuildConsent": mode == "game+source",
        "plugins": listed,
    }


def read_card(folder: Path) -> tuple[dict, list[dict]]:
    path = Path(folder) / game_card.CARD_FILE
    try:
        info = path.lstat()
    except FileNotFoundError:
        return {}, [_finding("NO_CARD", game_card.CARD_FILE, "This is not a hermretro game: it has no game.json.")]
    except OSError as error:
        return {}, [_finding("CARD_UNREADABLE", game_card.CARD_FILE, f"game.json cannot be read: {error}.")]
    if not stat.S_ISREG(info.st_mode) or info.st_size > game_card.MAX_CARD_BYTES:
        return {}, [_finding("CARD_UNREADABLE", game_card.CARD_FILE, "game.json must be a file of at most 64 KB.")]
    try:
        with path.open("rb") as handle:
            data = handle.read(game_card.MAX_CARD_BYTES + 1)
    except OSError as error:
        return {}, [_finding("CARD_UNREADABLE", game_card.CARD_FILE, f"game.json cannot be read: {error}.")]
    return parse_card(data)


def parse_card(data: bytes) -> tuple[dict, list[dict]]:
    """``read_card``'s rules for the bytes of a ``game.json`` (read from a remote too: ``install_git.remote_card``)."""
    if len(data) > game_card.MAX_CARD_BYTES:
        return {}, [_finding("CARD_UNREADABLE", game_card.CARD_FILE, "game.json must be a file of at most 64 KB.")]
    try:
        card = json.loads(data.decode("utf-8"))
    except (ValueError, RecursionError) as error:
        return {}, [_finding("CARD_UNREADABLE", game_card.CARD_FILE, f"game.json is not valid JSON: {error}.")]
    if not isinstance(card, dict):
        return {}, [_finding("CARD_UNREADABLE", game_card.CARD_FILE, "game.json must be a JSON object.")]
    problems = []
    form = card.get("format", 1)
    if type(form) is not int or form < 1:
        problems.append(_finding("FORMAT", game_card.CARD_FILE, "game.json has an unknown format."))
    elif form > layout.FORMAT_VERSION:
        problems.append(
            _finding("NEWER_FORMAT", game_card.CARD_FILE, "This game needs a newer hermretro; update hermretro first.")
        )
    if not (isinstance(card.get("id"), str) and layout.ID_PATTERN.match(card["id"])):
        problems.append(
            _finding("NO_ID", game_card.CARD_FILE, "game.json has no game id; it was not made by hermretro.")
        )
    if not (isinstance(card.get("title"), str) and card["title"].strip()):
        problems.append(_finding("CARD", game_card.CARD_FILE, "game.json has no title."))
    version = card.get("gameVersion")
    if version is not None and not (isinstance(version, str) and layout.VERSION_PATTERN.match(version)):
        problems.append(_finding("CARD", game_card.CARD_FILE, "game.json's gameVersion is not a version (1.2.3)."))
    if "romSha256" in card and not _sha256_text(card["romSha256"]):
        problems.append(_finding("CARD", game_card.CARD_FILE, "game.json's romSha256 is not a SHA-256."))
    return card, problems


def _check_rom(game: Path, rom: str, card: dict, problems: list) -> dict | None:
    path = game / rom
    if not _regular(path):
        problems.append(_finding("NO_ROM", rom, f"The game's ROM {rom} is missing."))
        return None
    info = cartridge.inspect(path)
    found = info["problems"] + cartridge.check_name(info, rom)
    problems += [_finding(problem["code"], rom, problem["message"]) for problem in found]
    digest = None
    if info["sizeBytes"] is not None and info["sizeBytes"] <= cartridge.MAX_ROM_BYTES:
        with path.open("rb") as handle:
            digest = hashlib.sha256(handle.read(cartridge.MAX_ROM_BYTES + 1)).hexdigest()
    expected = card.get("romSha256")
    if expected is not None and expected != digest:
        problems.append(_finding("ROM_CHANGED", rom, "The ROM is not the one its author published (romSha256)."))
    return {"path": rom, "sizeBytes": info["sizeBytes"], "sha256": digest, "title": info.get("title")}


def _walk(folder: Path, problems: list) -> None:
    """Refuse links, special files, oversized files and too much of everything, anywhere in the folder (the fetched
    tree was checked before checkout; this holds what was written)."""
    total = count = 0
    for directory, folders, names in os.walk(folder):
        here = Path(directory)
        for name in [*folders, *names]:
            path = here / name
            relative = path.relative_to(folder).as_posix()
            try:
                info = path.lstat()
            except OSError as error:
                problems.append(_finding("UNREADABLE", relative, f"{relative} cannot be read: {error}."))
                continue
            if stat.S_ISLNK(info.st_mode):
                problems.append(_finding("LINK", relative, f"{relative} is a link; a game holds only plain files."))
            elif stat.S_ISREG(info.st_mode):
                count += 1
                total += info.st_size
            elif not stat.S_ISDIR(info.st_mode):
                problems.append(_finding("SPECIAL_FILE", relative, f"{relative} is not a plain file."))
        folders[:] = [name for name in folders if not (here / name).is_symlink()]
    if total > MAX_TOTAL_BYTES:
        problems.append(_finding("TOO_BIG", "", "The game is larger than 50 MB."))
    if count > MAX_FILES:
        problems.append(_finding("TOO_MANY", "", f"The game has more than {MAX_FILES} files."))


def _regular(path: Path) -> bool:
    try:
        return stat.S_ISREG(Path(path).lstat().st_mode)
    except OSError:
        return False


def _sha256_text(value) -> bool:
    return isinstance(value, str) and len(value) == 64 and all(char in "0123456789abcdef" for char in value)


def _entries(folder: Path) -> list[str]:
    try:
        return os.listdir(folder)
    except OSError:
        return []


def _missing_source(game: Path, descriptor: Path | None) -> str | None:
    """The source folder a game's project cannot do without, when it is missing: a C game's ``src``, a GB Studio
    game's ``project`` (an older single-file ``.gbsproj`` holds its scenes itself)."""
    if descriptor is not None and descriptor.name.lower() == C_PROJECT_FILE:
        return None if (game / "src").is_dir() else "src"
    return None if (game / "project").is_dir() or "scenes" in _project_json(game) else "project"


def _project_json(folder: Path) -> dict:
    descriptor = project_file(Path(folder))
    if descriptor is None or not _regular(descriptor) or descriptor.stat().st_size > 16 * 1024 * 1024:
        return {}
    try:
        data = json.loads(descriptor.read_text(encoding="utf-8"))
    except (OSError, ValueError, RecursionError):
        return {}
    return data if isinstance(data, dict) else {}


def _finding(code: str, path: str, message: str) -> dict:
    return {"code": code, "path": path, "message": message}
