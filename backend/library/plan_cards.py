from __future__ import annotations

import base64
from pathlib import Path

from . import plan_stages
from .plan_stages import StageError

MAX_IMAGE_BYTES = 512 * 1024
_OPTIONS = {"style": 3, "title": 3, "cover": 3, "levels": 12}


def card(stage, args: dict, root: Path | None, frames: Path) -> dict:
    if stage == "brief":
        return plan_stages.brief_card(args.get("brief"))
    if stage in _OPTIONS:
        return {"options": _options(args.get("options"), _OPTIONS[stage], root, frames)}
    if stage == "level":
        return {"tuning": plan_stages.rows(args.get("tuning") or [], 8, {"name": 30, "value": 30}, "tuning")}
    return {}


def _options(value, most: int, root: Path | None, frames: Path) -> list[dict]:
    if not isinstance(value, list) or not 1 <= len(value) <= most:
        raise StageError("INVALID", f"options lists one to {most} pictures of this stage.")
    listed = []
    for item in value:
        item = item if isinstance(item, dict) else {}
        name = plan_stages.text(item.get("name"), 40)
        if not name:
            raise StageError("INVALID", "Each option needs a name of up to 40 characters.")
        note = plan_stages.text(item.get("note"), 120)
        listed.append({"name": name, "note": note or "", "image": _image(item.get("image"), root, frames)})
    return listed


def _image(value, root: Path | None, frames: Path) -> str:
    named = value.removeprefix("MEDIA:").strip() if isinstance(value, str) else ""
    path = Path(named) if named else None
    if path is not None and not path.is_absolute():
        path = root / path if root else None
    path = path.resolve() if path else None
    homes = [home.resolve() for home in (root, frames) if home]
    if path is None or path.suffix.lower() != ".png" or not any(path.is_relative_to(home) for home in homes):
        raise StageError("INVALID", "Each option's image is a PNG in the project or one a tool result saved.")
    if not path.is_file() or path.stat().st_size > MAX_IMAGE_BYTES:
        raise StageError("INVALID", f"{named} is not a PNG file of up to {MAX_IMAGE_BYTES // 1024} KB.")
    return str(path)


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
    try:
        data = Path(path).read_bytes()
    except (OSError, TypeError):
        return None
    if len(data) > MAX_IMAGE_BYTES:
        return None
    return "data:image/png;base64," + base64.b64encode(data).decode("ascii")
