from __future__ import annotations

import base64
import hashlib
import os
import stat
import tempfile
from pathlib import Path

from ... import catalog
from ...catalog import plan_stages

MAX_IMAGE_BYTES = 512 * 1024
SCREEN = (160, 144)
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
        raise catalog.plan_stages.StageError("INVALID", f"The {stage} review takes {count} options.")
    if value and root is None:
        raise catalog.plan_stages.StageError("INVALID", "Pictures are reviewed once the project exists.")
    found = [_option(stage, item, root, frames) for item in value]
    if stage in plan_stages.PICKED and len({_look(option["data"]) for option in found}) < len(found):
        raise catalog.plan_stages.StageError(
            "INVALID", f"Each {stage} option needs its own picture: two of these look the same."
        )
    return [{"name": o["name"], "note": o["note"], "image": _kept(o["data"], root)} for o in found]


def _option(stage: str, item, root: Path, frames: Path) -> dict:
    item = item if isinstance(item, dict) else {}
    name = plan_stages.text(item.get("name"), 40)
    if not name:
        raise catalog.plan_stages.StageError("INVALID", "Each option needs a name of up to 40 characters.")
    source = _source(item.get("image"), root, frames)
    if stage == "cover":
        _cover(root, source)
    data = _read(source)
    if data is None:
        raise catalog.plan_stages.StageError(
            "INVALID", f"{source} is not a PNG file of up to {MAX_IMAGE_BYTES // 1024} KB."
        )
    return {"name": name, "note": plan_stages.text(item.get("note"), 120) or "", "data": data}


def _look(data: bytes) -> str:
    try:
        width, height, pixels = catalog.game_cover.decode_png(data)
    except catalog.game_cover.PngError:
        return hashlib.sha256(data).hexdigest()
    step = width // SCREEN[0] if (width % SCREEN[0], height % SCREEN[1]) == (0, 0) else 1
    step = step if height // SCREEN[1] == step else 1
    seen = [pixels[y * width + x] for y in range(0, height, step) for x in range(0, width, step)]
    return hashlib.sha256(repr((width // step, seen)).encode()).hexdigest()


def _cover(root: Path, source: Path) -> None:
    checked = catalog.game_cover.check_cover(source)
    if not checked["ok"]:
        raise catalog.plan_stages.StageError("INVALID", checked["problem"])
    copied = catalog.game_cover.copied_asset(root, source)
    if copied:
        raise catalog.plan_stages.StageError(
            "INVALID", f"{source.name} is an unchanged copy of {copied}. Draw cover art for it."
        )


def _source(value, root: Path | None, frames: Path) -> Path:
    named = value.removeprefix("MEDIA:").strip() if isinstance(value, str) else ""
    path = Path(named) if named else None
    if path is not None and not path.is_absolute():
        path = root / path if root else None
    path = path.resolve() if path else None
    homes = [home.resolve() for home in (root, frames) if home]
    inside = path is not None and any(path.is_relative_to(home) for home in homes)
    if not inside or path.suffix.lower() != ".png" or not path.is_file():
        raise catalog.plan_stages.StageError(
            "INVALID", "Each option's image is a PNG file in the project or one a tool result saved."
        )
    return path


def _kept(data: bytes, root: Path) -> str:
    folder = root / catalog.game_card.RECORD_DIR / "plan"
    folder.mkdir(parents=True, exist_ok=True)
    if folder.resolve() != root.resolve() / catalog.game_card.RECORD_DIR / "plan":
        raise catalog.plan_stages.StageError("INVALID", "This project's record folder is not inside it.")
    path = folder / f"{hashlib.sha256(data).hexdigest()}.png"
    if _snapshot(path) is None:
        handle, temporary = tempfile.mkstemp(dir=folder, suffix=".tmp")
        with os.fdopen(handle, "wb") as file:
            file.write(data)
        os.replace(temporary, path)
    return str(path)


def _read(path) -> bytes | None:
    try:
        handle = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
        with os.fdopen(handle, "rb") as file:
            if not stat.S_ISREG(os.fstat(handle).st_mode):
                return None
            data = file.read(MAX_IMAGE_BYTES + 1)
    except (OSError, TypeError, ValueError):
        return None
    return data if 0 < len(data) <= MAX_IMAGE_BYTES else None


def _snapshot(path) -> bytes | None:
    data = _read(path)
    return data if data and hashlib.sha256(data).hexdigest() == Path(path).stem else None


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
    data = _snapshot(path)
    return "data:image/png;base64," + base64.b64encode(data).decode("ascii") if data else None
