"""A game written in C through the broker and the real engine: made from the C template, built by GBDK, played in the
emulator with the D-pad, changed and built again, a broken source reported by its file and line, and a GB Studio tool
refused."""

import base64
import hashlib
from pathlib import Path

from backend import catalog
from backend.catalog.game_cover import decode_png
from tests.acceptance.fixture import structured

OWNER_D = {"profile": "s01-profile", "conversation_id": "conv-dot"}
BROKEN = "#include <gb/gb.h>\nvoid main(void) { int x = ; }\n"


def call(client, tool: str, arguments: dict | None = None, owner: dict = OWNER_D) -> dict:
    response = client.call(owner, tool, arguments or {})
    result = response.get("result") or {}
    text = " ".join(block.get("text", "") for block in result.get("content", []) if block.get("type") == "text")
    failed = bool(response.get("denied") or response.get("error") or result.get("isError"))
    return {**structured(response), "failed": failed, "text": text, "meta": result.get("_meta") or {}}


def marker(client, owner: dict = OWNER_D) -> tuple | None:
    """Where the starter's marker (sprite 0) is on the screen (the emulator gives an OAM entry's screen place)."""
    objects = call(client, "emulator_inspect", {"view": "oam", "visibleOnly": True}, owner).get("objects") or []
    found = next((item for item in objects if item.get("index") == 0), None)
    return (found["x"], found["y"]) if found else None


def screen(client, owner: dict = OWNER_D) -> tuple | None:
    blocks = (client.call(owner, "emulator_observe", {"includeImages": True}).get("result") or {}).get("content", [])
    images = [block for block in blocks if block.get("type") == "image"]
    if not images:
        return None
    width, _height, pixels = decode_png(base64.b64decode(images[-1]["data"]))
    return width, pixels


def tile(frame: tuple, place: tuple) -> list:
    width, pixels = frame
    x, y = place
    return [pixels[row * width + column] for row in range(y, y + 8) for column in range(x, x + 8)]


def drawn_moving(before: tuple | None, after: tuple | None, start: tuple | None, end: tuple | None) -> bool:
    """Whether the screen changed both where the marker was and where it went."""
    if None in (before, after, start, end) or start == end:
        return False
    return tile(before, start) != tile(after, start) and tile(before, end) != tile(after, end)


def rom_digest(path) -> str | None:
    return hashlib.sha256(Path(path).read_bytes()).hexdigest() if path and Path(path).is_file() else None


def play(client, rom, owner: dict = OWNER_D) -> tuple:
    call(client, "emulator_run", {"romPath": rom, "restart": True}, owner)
    start, before = marker(client, owner), screen(client, owner)
    call(client, "emulator_step", {"buttons": ["right"], "frames": 30}, owner)
    return start, marker(client, owner), before, screen(client, owner)


def check(suite, client):
    root = suite.work / "projDot"
    created = call(
        client, "project_create", {"name": "Dot", "template": "c", "destinationPath": str(root), "select": True}
    )
    built = call(client, "rom_build")
    rom = built.get("outputPath")
    start, end, before, after = play(client, rom)
    registry = catalog.Registry(suite.state)
    as_built = catalog.freshness.source_digest(root)
    source = root / "src" / "main.c"
    source.write_text(source.read_text().replace("int16_t x = 24, y = 72;", "int16_t x = 40, y = 72;"))
    recorded = ((registry.get(catalog.game_id(root)) or {}).get("lastBuild") or {}).get("sources")
    suite.check(
        "CB1",
        "A game written in C is made from the C template, selected and built through the broker (its build record "
        "holds the digest of its sources as built, which the agent's result does not carry, and keeps it after a "
        "source file is edited), and the D-pad moves its marker on the emulator's screen",
        not created["failed"]
        and (root / "gbdk.json").is_file()
        and built.get("success") is True
        and rom == str(root / "build" / "game.gbc")
        and (root / "build" / "game.gbc.debug").is_dir()
        and "hermretro/build-sources" not in built["meta"]
        and isinstance(as_built, str)
        and recorded == as_built
        and catalog.freshness.source_digest(root) != as_built
        and start is not None
        and end is not None
        and end[0] > start[0]
        and end[1] == start[1]
        and drawn_moving(before, after, start, end),
        created=created["text"][:300],
        success=built.get("success"),
        rom=rom,
        meta=sorted(built["meta"]),
        recorded=recorded,
        as_built=as_built,
        start=start,
        end=end,
        frames=[frame is not None for frame in (before, after)],
        diagnostics=built.get("diagnostics", [])[:5],
    )

    first = rom_digest(rom)
    rebuilt = call(client, "rom_build")
    moved_start, _end, _before, _after = play(client, rebuilt.get("outputPath"))
    suite.check(
        "CB2",
        "An edit to src/main.c is built into a new ROM that runs it",
        rebuilt.get("success") is True and rom_digest(rom) != first and moved_start == (40, 72),
        success=rebuilt.get("success"),
        start=moved_start,
        changed=rom_digest(rom) != first,
        diagnostics=rebuilt.get("diagnostics", [])[:5],
    )

    good = rom_digest(rom)
    source.write_text(BROKEN)
    broken = call(client, "rom_build")
    located = [(item.get("code"), item.get("resourcePath"), item.get("line")) for item in broken.get("diagnostics", [])]
    suite.check(
        "CB3",
        "A syntax error fails the build with its file and line, and the last good ROM stays",
        broken.get("success") is False
        and ("COMPILER_ERROR", "src/main.c", 2) in located
        and good is not None
        and rom_digest(rom) == good,
        located=located,
        rom_kept=rom_digest(rom) == good,
    )

    call(client, "emulator_close")
    refused = call(client, "scene_create", {"name": "Room"})
    suite.check(
        "CB4",
        "A GB Studio tool is refused for a game written in C with the engine's message",
        refused["failed"] and "This game is written in C" in refused["text"] and not (root / "project").exists(),
        refused=refused["text"][:300],
    )
