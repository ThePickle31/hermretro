from __future__ import annotations

import hashlib
from pathlib import Path
from stat import S_ISREG
from typing import NamedTuple

from ..system import paths
from . import direct_play, device_records, flash_rules, freshness, game_card, layout, ownership
from .install import install_build, install_previous, install_updates
from . import pipeline, plan_stages, play, project, release
from .game_cover import MAX_COVER_BYTES, cover_path
from .shelf_reads import reading, stamp
from .thumbnails import MAX_THUMB_BYTES

# A failed build's error, as recorded in lastBuild and answered by the games RPC.
ERROR_CHARS = 240


def registered_root(entry: dict) -> Path | None:
    """An existing project folder, or None for a confirmed removal."""
    stored = entry.get("projectRoot") if isinstance(entry, dict) else None
    if not isinstance(stored, str) or not stored or "\x00" in stored:
        raise OSError("The game has an invalid project folder in the library.")
    root = Path(stored)
    if not root.is_absolute():
        raise OSError("The game has an invalid project folder in the library.")
    try:
        return root if project.project_exists(root) else None
    except UnicodeEncodeError as error:
        raise OSError("The game has an invalid project folder in the library.") from error


def public_session(binding) -> dict | None:
    if not isinstance(binding, dict) or not isinstance(binding.get("storedId"), str):
        return None
    profile = binding.get("profile")
    return {
        "storedId": binding["storedId"],
        "createdAt": project.timestamp(binding.get("createdAt"), None),
        "profile": profile if isinstance(profile, str) else None,
    }


def chat_link(chat) -> dict | None:
    if not isinstance(chat, dict) or not isinstance(chat.get("sessionId"), str) or not chat["sessionId"]:
        return None
    return {key: value for key in ("sessionId", "conversationId", "profile") if isinstance(value := chat.get(key), str)}


def last_build(entry: dict) -> dict:
    last = entry.get("lastBuild")
    return last if isinstance(last, dict) else {}


def artifacts_for(
    root: Path, last: dict, *, require_web_rom: bool = False, shelf_listing: bool = False
) -> tuple[dict, float | None]:
    """The game's ROM and what its player plays (``project.build_artifacts``), and when it was built. A game the
    player's shell plays (installed from a link, or kept from one) has only the ROM the shell plays (``play``), never
    another file found in ``build/``: none when that ROM changed or is gone."""
    if play.plays_in_shell(root):
        artifacts = play.shell_artifacts(root, {"rom": None, "webExport": False, "web": None})
        return artifacts, (artifacts["rom"] or {}).get("builtAt")
    direct = (direct_play.shelf_playable if shelf_listing else direct_play.playable)(root, last)
    if direct is not None:
        built = direct["builtAt"]
        return {
            "rom": {
                "path": str(root / direct["romPath"]),
                "sha256": direct["romSha256"],
                "size": direct["size"],
                "builtAt": int(built),
            },
            "webExport": True,
            "web": {"sha256": direct["romSha256"], "buildId": direct["identity"], "builtAt": int(built)},
        }, built
    return project.build_artifacts(root, last, require_web_rom=require_web_rom)


def build_state(root: Path, last: dict, artifacts: dict, built: float | None, *, walk: bool = True) -> str:
    """The shelf's ``state``: ``ready``, ``changed`` (sources newer than its ROM; for a game written in C, its ROM is
    not the last build of its sources as they stand, ``pipeline.rom_state``, as presenting it says), ``failed`` (its
    last build), ``unbuilt`` (no ROM: never built, or its ROM deleted) or, for a game without its source,
    ``romChanged`` (its checked ROM is missing or changed). ``walk`` False reads no source file: ``changed`` is then
    ``ready``."""
    if play.rom_only_record(root) is not None:
        return "ready" if artifacts["rom"] else "romChanged"
    if last.get("ok") is False and (built is None or project.timestamp(last.get("t")) >= built):
        return "failed"
    if built is None:
        return "unbuilt"
    if not walk:
        return "ready"
    if project.written_in_c(root):
        sources = freshness.c_source_digest(root, cached=True)
        return "changed" if pipeline.rom_state(root, last, sources)["problem"] else "ready"
    return "changed" if freshness.sources_newer_than(root, built) else "ready"


def game_section(root: Path) -> str:
    return "downloaded" if release.installed(root) is not None else "mine"


def game_details(entry: dict, identifier: str, root: Path, artifacts: dict, state: str) -> dict:
    """The player's title, build artifacts, ``state`` (``build_state``) and chat routing, and what the Games page and
    the players decide by: ``section`` (``downloaded`` for a game with an install record, else ``mine``: a remix is
    the user's own), ``source`` (``ownership.chat_allowed``: whether it may have a chat at all), ``version`` and
    ``flash`` (``flash_rules.advisory``). No card walk."""
    chat = entry.get("chat")
    return {
        "id": identifier,
        "title": project.project_title(root, entry.get("title")),
        "projectRoot": str(root),
        **artifacts,
        "state": state,
        "section": game_section(root),
        "source": ownership.chat_allowed(root),
        "version": layout.game_version(root),
        "flash": None if state == "unchecked" else flash_rules.advisory(root, state, artifacts, entry.get("lastBuild")),
        "chat": chat if isinstance(chat, dict) else None,
        "session": public_session(entry.get("session")),
        "stages": plan_stages.public(entry),
    }


def describe(
    entry: dict,
    identifier: str,
    root: Path,
    thumb,
    *,
    summary: bool = False,
    thumb_path=None,
    defer_direct: bool = False,
) -> dict:
    try:
        if layout.needs_migration(root):
            with reading(False):
                layout.ensure(root)
    except OSError:
        pass
    last = last_build(entry)
    if defer_direct and direct_play.shelf_candidate(root, last):
        artifacts, state = {"rom": None, "webExport": False, "web": None}, "unchecked"
    else:
        artifacts, built = artifacts_for(root, last, shelf_listing=True)
        state = build_state(root, last, artifacts, built)
    game = game_details(entry, identifier, root, artifacts, state)
    if summary:
        artwork = image_version(root, thumb_path, has_card=bool(game_card.load(root)))
        card = game_card.public(root, cover_candidate=artwork.cover)
        image = {"imageVersion": artwork.version, "cover": artwork.cover}
        if card:
            card = {
                key: card[key]
                for key in ("title", "tagline", "description", "genres", "controls", "complete", "hasCover")
            }
    else:
        card = game_card.public(root)
        cover = game_card.cover_data_url(root) if card and card["hasCover"] else None
        image = {"thumb": cover or thumb(identifier), "cover": bool(cover)}
    return {
        **game,
        "kind": project.project_kind(root),
        **image,
        "card": card,
        "layout": layout.check(root),
        "install": installed_from(root, summary=summary),
        "displayTitle": (card or {}).get("title") or game["title"],
        "deviceOp": device_op(root),
        "error": (str(last.get("error") or "The build failed."))[:ERROR_CHARS] if state == "failed" else None,
        "updatedAt": project.timestamp(entry.get("updatedAt"), None),
    }


def device_op(root: Path) -> dict | None:
    return device_records.page_record(paths.device_dir(), layout.game_identity(root))


class Artwork(NamedTuple):
    version: str | None
    cover: bool
    thumbnail: bool


def image_version(root: Path, thumb_path: Path, *, has_card: bool, required: bool = False) -> Artwork:
    """The artwork candidate and its fallback share a version. Files are opened only when the image is requested."""
    cover = _image_stamp(cover_path(root), MAX_COVER_BYTES, required=required) if has_card else None
    thumb = _image_stamp(thumb_path, MAX_THUMB_BYTES, required=required)
    if cover is None and thumb is None:
        return Artwork(None, False, False)
    return Artwork(hashlib.sha256(repr((cover, thumb)).encode()).hexdigest()[:24], cover is not None, thumb is not None)


def _image_stamp(path: Path, limit: int, *, required: bool) -> tuple | None:
    try:
        info = path.stat()
    except (FileNotFoundError, NotADirectoryError):
        return None
    except OSError:
        if required:
            raise
        return None
    return stamp(info) if S_ISREG(info.st_mode) and 0 < info.st_size <= limit else None


def installed_from(root: Path, *, summary: bool = False) -> dict | None:
    """Where a game installed from a link came from (``release.installed``), for the page: ``{source, url, ref,
    commit, mode, rom, romSha256, installedAt, edited, testBuild, buildAllowed, update, previous, repair}``
    (``rom``/``romSha256``: the ROM its install checked, relative, and its SHA-256; ``testBuild``: the build here of
    the commit installed, ``install_build``, or None; ``buildAllowed``: whether the user allowed building it here;
    ``update``: what the update cache saw, ``install_updates.update_info``; ``previous``: the version Go back
    restores, ``install_previous.shown``; ``repair``: its checked ROM is missing, so Reinstall puts it back); None
    for a game made here. Read from the game's records and the update cache only: no network."""
    record = release.installed(root)
    if record is None:
        return None
    rom = (record.get("rom") or {}).get("path")
    summary_fields = {
        "commit": record.get("commit"),
        "mode": record["mode"],
        "update": install_updates.update_info(root),
        "previous": install_previous.shown(root),
        "repair": not (isinstance(rom, str) and (Path(root) / rom).is_file()),
    }
    if summary:
        return summary_fields
    return {
        **summary_fields,
        "source": record["source"].get("canonical"),
        "url": record["source"].get("url"),
        "ref": record["source"].get("ref"),
        "rom": rom,
        "installedAt": project.timestamp(record.get("installedAt"), None),
        "edited": release.local_edits(root) is True,
        "romSha256": (record.get("rom") or {}).get("sha256"),  # what the install checked, the author's romSha256
        "testBuild": install_build.test_build(root),
        "buildAllowed": install_build.allowed(root) if record["mode"] == "game+source" else False,
    }


def mark_duplicates(games: list[dict]) -> None:
    """Give each described game ``duplicateId``: the other library folders holding a game with its id (a game folder
    copied by hand), or None. One id is one game: an install of it, an update and its history all go by it. Two
    entries that are the same folder (a link, or another spelling of its name) are not two copies."""
    folders: dict[str, dict[tuple, str]] = {}
    keys = {}
    for game in games:
        root = Path(game["projectRoot"])
        identity = layout.game_identity(root)
        try:
            info = root.stat()
        except OSError:
            continue
        keys[id(game)] = (identity, (info.st_dev, info.st_ino))
        if identity is not None:
            folders.setdefault(identity, {}).setdefault((info.st_dev, info.st_ino), game["projectRoot"])
    for game in games:
        identity, folder = keys.get(id(game), (None, None))
        others = [root for key, root in folders.get(identity or "", {}).items() if key != folder]
        game["duplicateId"] = others or None
