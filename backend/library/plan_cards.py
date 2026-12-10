from __future__ import annotations

import base64
import hashlib
import os
import threading
from pathlib import Path

from . import plan_stages
from .game_card import RECORD_DIR
from .game_cover import check_cover, copied_asset
from .plan_stages import StageError

MAX_IMAGE_BYTES = 512 * 1024
_COUNTS = {"style": (3, 3), "title": (3, 3), "cover": (3, 3), "levels": (0, 12)}


def card(stage, args: dict, root: Path | None, frames: Path) -> dict:
    if stage == "brief":
        return plan_stages.brief_card(args.get("brief"))
    if stage in _COUNTS:
        return {"options": _options(stage, args.get("options") or [], root, frames)}
    if stage == "level":
        return {"tuning": plan_stages.rows(args.get("tuning") or [], 8, {"name": 30, "value": 30}, "tuning")}
    return {}


def _options(stage: str, value, root: Path | None, frames: Path) -> list[dict]:
    least, most = _COUNTS[stage]
    if not isinstance(value, list) or not least <= len(value) <= most:
        count = f"{least}" if least == most else f"{least} to {most}"
        raise StageError("INVALID", f"The {stage} review takes {count} options.")
    if value and root is None:
        raise StageError("INVALID", "Pictures are reviewed once the project exists.")
    listed = []
    for item in value:
        item = item if isinstance(item, dict) else {}
        name = plan_stages.text(item.get("name"), 40)
        if not name:
            raise StageError("INVALID", "Each option needs a name of up to 40 characters.")
        note = plan_stages.text(item.get("note"), 120)
        source = _source(item.get("image"), root, frames)
        if stage == "cover":
            _cover(root, source)
        listed.append({"name": name, "note": note or "", "image": _kept(source, root)})
    if stage in plan_stages.PICKED and len({option["image"] for option in listed}) < len(listed):
        raise StageError("INVALID", f"Each {stage} option needs its own picture: two of these are the same.")
    return listed


def _cover(root: Path, source: Path) -> None:
    checked = check_cover(source)
    if not checked["ok"]:
        raise StageError("INVALID", checked["problem"])
    copied = copied_asset(root, source)
    if copied:
        raise StageError("INVALID", f"{source.name} is an unchanged copy of {copied}. Draw cover art for it.")


def _source(value, root: Path | None, frames: Path) -> Path:
    named = value.removeprefix("MEDIA:").strip() if isinstance(value, str) else ""
    path = Path(named) if named else None
    if path is not None and not path.is_absolute():
        path = root / path if root else None
    path = path.resolve() if path else None
    homes = [home.resolve() for home in (root, frames) if home]
    inside = path is not None and any(path.is_relative_to(home) for home in homes)
    if not inside or path.suffix.lower() != ".png" or not path.is_file():
        raise StageError("INVALID", "Each option's image is a PNG file in the project or one a tool result saved.")
    return path


def _kept(source: Path, root: Path) -> str:
    data = _read(source)
    if data is None:
        raise StageError("INVALID", f"{source} is not a PNG file of up to {MAX_IMAGE_BYTES // 1024} KB.")
    folder = root / RECORD_DIR / "plan"
    if not folder.resolve().is_relative_to(root.resolve()):
        raise StageError("INVALID", "This project's record folder is not inside it.")
    path = folder / f"{hashlib.sha256(data).hexdigest()}.png"
    if not path.exists():
        folder.mkdir(parents=True, exist_ok=True)
        temporary = path.with_name(f".{path.name}.{os.getpid()}.{threading.get_ident()}.tmp")
        temporary.write_bytes(data)
        temporary.replace(path)
    return str(path)


def _read(path) -> bytes | None:
    try:
        with open(path, "rb") as file:
            data = file.read(MAX_IMAGE_BYTES + 1)
    except (OSError, TypeError):
        return None
    return data if 0 < len(data) <= MAX_IMAGE_BYTES else None


def detail(bound) -> dict | None:
    shown = plan_stages.public(bound)
    if shown is None:
        return None
    plan = plan_stages.state(bound)
    cards = {stage: _shown_card(found) for stage, found in plan["cards"].items() if isinstance(found, dict)}
    return {**shown, "sheet": plan["sheet"], "cards": cards, "picked": plan["picked"], "tasks": plan["tasks"]}


def _shown_card(found: dict) -> dict:
    if not isinstance(found.get("options"), list):
        return found
    return {**found, "options": [{**option, "image": _data_url(option.get("image"))} for option in found["options"]]}


def _data_url(path) -> str | None:
    data = _read(path)
    return "data:image/png;base64," + base64.b64encode(data).decode("ascii") if data else None
