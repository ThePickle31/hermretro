"""The custom scene type page's worked example, through the real engine: its plugin files are written into a new game
exactly as the page gives them, a scene is set to the type with one of its engine fields changed, and the ROM built
from it runs the type's own C code in the emulator."""

import re
from pathlib import Path

from tests.acceptance.fixture import structured

OWNER_O = {"profile": "s01-profile", "conversation_id": "conv-orbit"}
PAGE = Path(__file__).resolve().parents[2] / "skills" / "game-development" / "references" / "custom-scene-types.md"


def plugin_files() -> dict[str, str]:
    return dict(re.findall(r"^`(plugins/[^`]+)`:\n\n```\w*\n(.*?)```", PAGE.read_text(), re.M | re.S))


def call(client, tool: str, arguments: dict | None = None) -> dict:
    response = client.call(OWNER_O, tool, arguments or {})
    return {**structured(response), "failed": bool((response.get("result") or {}).get("isError"))}


def player(client) -> tuple:
    read = structured(client.call(OWNER_O, "emulator_debug", {"includeScene": False, "variableIds": []}))
    live = (read.get("live") or {}).get("player") or {}
    return live.get("pixelX"), live.get("pixelY")


def check(suite, client):
    root = suite.work / "projOrbit"
    created = call(
        client,
        "project_create_blank",
        {"name": "E03 Orbit", "destinationPath": str(root), "colorMode": "color", "select": True},
    )
    files = plugin_files()
    for name, text in files.items():
        (root / name).parent.mkdir(parents=True, exist_ok=True)
        (root / name).write_text(text)
    start = call(client, "project_inventory")["scenes"][0]
    steps = [
        created,
        call(client, "scene_update", {"sceneId": start["id"], "type": "ORBIT", "width": 20, "height": 18}),
        call(client, "settings_update", {"settings": {"startSceneId": start["id"], "startX": 2, "startY": 2}}),
        call(client, "engine_field_update", {"updates": [{"id": "orbit_speed", "value": 2}]}),
    ]
    built = call(client, "rom_build")
    client.call(OWNER_O, "emulator_run", {"romPath": built.get("outputPath"), "restart": True, "initialFrames": 180})
    above = player(client)
    client.call(OWNER_O, "emulator_step", {"inputs": [{"buttons": ["right"], "frames": 32}]})
    right = player(client)
    warnings = [item for item in built.get("diagnostics", []) if "ORBIT" in str(item) or "orbit" in str(item)]
    suite.check(
        "C9",
        "The custom scene type page's worked example builds as the page gives it: a scene set to ORBIT runs its C "
        "code, which puts the player above the scene's middle, and Right held for 32 frames at the orbit_speed set "
        "with engine_field_update carries it a quarter turn round",
        len(files) == 3
        and not any(step["failed"] for step in steps)
        and built.get("success") is True
        and not warnings
        and above == (80, 25)
        and None not in right
        and abs(right[0] - 127) <= 3
        and abs(right[1] - 72) <= 3,
        files=sorted(files),
        failed=[step for step in steps if step["failed"]],
        warnings=warnings,
        above=above,
        right=right,
        success=built.get("success"),
        diagnostics=built.get("diagnostics", [])[:5],
        log=built.get("logPath"),
    )
