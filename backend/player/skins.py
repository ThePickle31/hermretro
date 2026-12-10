"""The emulator's device skins, bundled and the user's own; the hermretro-dev-skins skill says what a skin holds."""

from __future__ import annotations

import json
import logging
import re
from pathlib import Path

from ..system import paths
from . import skin_image

logger = logging.getLogger(__name__)

SKINS_DIR = paths.SKINS_DIR
IMAGE_TYPES = (".webp", ".png")
SKIN_ID = re.compile(r"[a-z0-9-]{1,40}")
COLOUR = re.compile(r"#[0-9a-fA-F]{6}")
DEFAULTS = {"edition": "", "background": "#15171c", "ink": "#e6edf3", "order": 100}


def _text(value) -> str | None:
    """Text the player can serve, or None."""
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        value.encode("utf-8")
    except UnicodeEncodeError:
        return None
    return value.strip()


def _read(folder: Path, *, personal: bool) -> dict | None:
    skin_id = folder.name
    problem = (
        "a skin's folder is lower-case letters, digits and dashes (at most 40)"
        if not SKIN_ID.fullmatch(skin_id)
        else "a skin is a folder, not a link"
        if folder.is_symlink()
        else None
    )
    if problem:
        logger.warning("hermretro: skin %s skipped: %s", skin_id, problem)
        return None
    files = {kind: folder / f"skin{kind}" for kind in (*IMAGE_TYPES, ".json")}
    if any(path.is_symlink() for path in files.values()):
        logger.warning("hermretro: skin %s skipped: its files must be files, not links", skin_id)
        return None
    usable = skin_image.usable if personal else Path.is_file
    image = next((files[kind] for kind in IMAGE_TYPES if usable(files[kind])), None)
    if image is None:
        logger.warning("hermretro: skin %s skipped: its folder has no usable skin.webp or skin.png", skin_id)
        return None
    data = {}
    if files[".json"].is_file():
        try:
            data = json.loads((folder / "skin.json").read_text(encoding="utf-8"))
        except (OSError, ValueError, RecursionError) as error:
            logger.warning("hermretro: skin %s skipped: its skin.json does not read: %s", skin_id, error)
            return None
    data = data if isinstance(data, dict) else {}
    skin = {"id": skin_id, "name": skin_id.replace("-", " ").title(), **DEFAULTS, "image": image}
    for key in ("name", "edition"):
        if (text := _text(data.get(key))) is not None:
            skin[key] = text
    for key in ("background", "ink"):
        if isinstance(data.get(key), str) and COLOUR.fullmatch(data[key]):
            skin[key] = data[key]
    if isinstance(data.get("order"), int) and not isinstance(data["order"], bool):
        skin["order"] = data["order"]
    return skin


def _user_dir() -> Path:
    return paths.hermretro_home() / "skins"


def user_skins_dir() -> Path:
    folder = _user_dir()
    folder.mkdir(parents=True, exist_ok=True)
    return folder


def _roots() -> tuple[Path, Path]:
    return SKINS_DIR, _user_dir()


def skins() -> list[dict]:
    """Every usable skin, in order: ``{id, name, edition, background, ink, order, image}``."""
    found = {}
    for root in _roots():
        try:
            for folder in root.iterdir():
                try:
                    if folder.is_dir() and (skin := _read(folder, personal=root != SKINS_DIR)):
                        found[skin["id"]] = skin
                except OSError as error:
                    logger.warning("hermretro: cannot read skin %s: %s", folder.name, error)
        except FileNotFoundError:
            continue
        except OSError as error:
            logger.warning("hermretro: cannot read skins in %s: %s", root, error)
    return sorted(found.values(), key=lambda skin: (skin["order"], skin["id"]))


def default_skin() -> str:
    """The skin a player starts in, or "" when there is none."""
    listed = skins()
    return listed[0]["id"] if listed else ""


def image_for(skin_id: str) -> Path | None:
    return next((skin["image"] for skin in skins() if skin["id"] == skin_id), None)


def page_skins() -> list[dict]:
    return [{"id": skin["id"], "name": skin["name"], "swatch": skin["background"]} for skin in skins()]


def rail_entries() -> str:
    """The skins as the lines of the engine's ``DEVICE_COLORS`` list (``device-colors.js``), in order."""

    def entry(skin: dict) -> str:
        label = f"{skin['edition']} · {skin['name']}" if skin["edition"] else skin["name"]
        quoted = [
            json.dumps(value, ensure_ascii=False) for value in (skin["id"], label, skin["background"], skin["ink"])
        ]
        return "    {{ id: {}, name: {}, background: {}, ink: {} }},\n".format(*quoted)

    return "".join(entry(skin) for skin in skins())
