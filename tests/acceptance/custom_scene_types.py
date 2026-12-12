"""The custom scene type page's worked example, through the real engine: its plugin files are written into a new game
exactly as the page gives them, a scene is set to the type with a player sprite and one of its engine fields changed,
and the ROM built from it runs the type's own C code in the emulator."""

import base64
import re
from pathlib import Path

from backend.catalog.game_cover import decode_png
from tests.acceptance.fixture import structured

OWNER_O = {"profile": "s01-profile", "conversation_id": "conv-orbit"}
PAGE = Path(__file__).resolve().parents[2] / "skills" / "game-development" / "references" / "custom-scene-types.md"


def plugin_files() -> dict[str, str]:
    return dict(re.findall(r"^`(plugins/[^`]+)`:\n\n```\w*\n(.*?)```", PAGE.read_text(), re.M | re.S))


def call(client, tool: str, arguments: dict | None = None) -> dict:
    response = client.call(OWNER_O, tool, arguments or {})
    refused = response.get("denied") or response.get("error")
    failed = bool(refused or (response.get("result") or {}).get("isError"))
    return {**structured(response), "failed": failed, **({"refused": refused} if refused else {})}


def player(client) -> tuple:
    live = (call(client, "emulator_debug", {"includeScene": False, "variableIds": []}).get("live") or {}).get("player")
    return (live or {}).get("pixelX"), (live or {}).get("pixelY")


def screen(client) -> tuple | None:
    """The emulator's frame as its width and pixels, or None when the observation brought no picture."""
    blocks = (client.call(OWNER_O, "emulator_observe", {}).get("result") or {}).get("content", [])
    images = [block for block in blocks if block.get("type") == "image"]
    if not images:
        return None
    width, _height, pixels = decode_png(base64.b64decode(images[-1]["data"]))
    return width, pixels


def around(frame: tuple, x: int, y: int) -> list:
    """A frame's pixels in the 48 x 48 box about a point: a 16 x 16 sprite placed there is inside it."""
    width, pixels = frame
    return [pixels[row * width + column] for row in range(y - 24, y + 24) for column in range(x - 24, x + 24)]


def sprite_moved(before: tuple | None, after: tuple | None) -> bool:
    """Whether the screen changed both where the player was and where it went, between two frames that arrived."""
    if before is None or after is None:
        return False
    return all(around(before, *place) != around(after, *place) for place in ((80, 25), (127, 72)))


def check(suite, client):
    root = suite.work / "projOrbit"
    created = call(
        client,
        "project_create_blank",
        {"name": "E03 Orbit", "destinationPath": str(root), "colorMode": "color", "select": True},
    )
    files = {} if created["failed"] else plugin_files()
    for name, text in files.items():
        (root / name).parent.mkdir(parents=True, exist_ok=True)
        (root / name).write_text(text)
    inventory = call(client, "project_inventory", {"includeSettings": True})
    start = (inventory.get("scenes") or [{}])[0].get("id")
    sprite = ((inventory.get("settings") or {}).get("defaultPlayerSprites") or {}).get("TOPDOWN")
    steps = [
        created,
        inventory,
        call(client, "scene_update", {"sceneId": start, "type": "ORBIT", "width": 20, "height": 18}),
        call(
            client,
            "settings_update",
            {
                "settings": {
                    "startSceneId": start,
                    "startX": 2,
                    "startY": 2,
                    "defaultPlayerSprites": {"ORBIT": sprite},
                }
            },
        ),
        call(client, "engine_field_update", {"updates": [{"id": "orbit_speed", "value": 2}]}),
    ]
    problems = [item.get("code") for item in call(client, "project_inventory").get("diagnostics", [])]
    built = call(client, "rom_build")
    call(client, "emulator_run", {"romPath": built.get("outputPath"), "restart": True, "initialFrames": 180})
    above, before = player(client), screen(client)
    call(client, "emulator_step", {"inputs": [{"buttons": ["right"], "frames": 32}]})
    right, after = player(client), screen(client)
    warnings = [item for item in built.get("diagnostics", []) if "ORBIT" in str(item) or "orbit" in str(item)]
    suite.check(
        "C9",
        "The custom scene type page's worked example builds as the page gives it: a scene set to ORBIT runs its C "
        "code, which puts the player and its sprite above the scene's middle, and Right held for 32 frames at the "
        "orbit_speed set with engine_field_update carries both a quarter turn round",
        len(files) == 3
        and not any(step["failed"] for step in steps)
        and "PLAYER_SPRITE_NOT_FOUND" not in problems
        and built.get("success") is True
        and not warnings
        and above == (80, 25)
        and right == (127, 72)
        and sprite_moved(before, after),
        files=sorted(files),
        failed=[step for step in steps if step["failed"]],
        problems=problems,
        warnings=warnings,
        above=above,
        right=right,
        frames=[frame is not None for frame in (before, after)],
        sprite_moved=sprite_moved(before, after),
        success=built.get("success"),
        diagnostics=built.get("diagnostics", [])[:5],
        log=built.get("logPath"),
    )
