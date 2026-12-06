"""rom_build's warnings about edges through the real engine: lines drawn past their box's frame or the screen's edge,
and a shooter player whose collision box starts right of its position, which the emulator shows wrapping past the
scene's left edge; and none of them once each is fixed."""

from tests.acceptance.events import call, insert
from tests.acceptance.fixture import OWNER_E, structured

EDGES = {"TEXT_OVERFLOW", "PLAYER_WRAPS_AT_EDGE"}
LINE = "HOLD A: SHOOT SEEDS"
BANNER = "THUNDERHEAD! +1 LIFE"


def played_x(client, rom: str):
    client.call(OWNER_E, "emulator_run", {"romPath": rom, "restart": True, "initialFrames": 60})
    client.call(OWNER_E, "emulator_step", {"inputs": [{"buttons": ["left"], "frames": 60}]})
    read = structured(client.call(OWNER_E, "emulator_debug", {"includeScene": False, "variableIds": []}))
    return ((read.get("live") or {}).get("player") or {}).get("pixelX")


def check(suite, client):
    call(
        client,
        "project_create_blank",
        {"name": "E02 Edges", "destinationPath": str(suite.work / "projEdges"), "colorMode": "color", "select": True},
    )
    inventory = call(client, "project_inventory")
    start = inventory["scenes"][0]
    sprite = next(asset["id"] for asset in inventory["assets"] if asset["type"] == "sprite")
    shooter = call(
        client,
        "scene_create",
        {"name": "Range", "type": "SHMUP", "backgroundId": start["backgroundId"], "width": 20, "height": 18},
    )["scene"]
    settled = call(client, "settings_update", {"settings": {"startSceneId": shooter["id"], "startX": 2, "startY": 9}})
    texts = insert(
        client,
        {"sceneId": start["id"]},
        [
            {"command": "EVENT_TEXT", "args": {"text": f"FIRST\n{LINE}"}},
            {"command": "EVENT_TEXT_DRAW", "args": {"text": BANNER, "x": 1, "y": 0, "location": "overlay"}},
        ],
    )
    offset = call(client, "sprite_edit", {"spriteId": sprite, "boundsX": 3, "boundsWidth": 10})
    warned = call(client, "rom_build")
    wrapped = played_x(client, warned.get("outputPath"))
    fixes = [
        call(
            client,
            "script_edit",
            {
                "action": "update",
                "target": {"sceneId": start["id"]},
                "eventId": text["event"]["id"],
                "patch": {"args": {"text": short}},
            },
        )
        for text, short in zip(texts, ("FIRST\nHOLD A: SHOOT", "THUNDERHEAD!"), strict=True)
    ]
    fixes.append(call(client, "sprite_edit", {"spriteId": sprite, "boundsX": 0, "boundsWidth": 16}))
    clean = call(client, "rom_build")
    held = played_x(client, clean.get("outputPath"))
    found = [item for item in warned.get("diagnostics", []) if item.get("code") in EDGES]
    messages = sorted(item["message"] for item in found)
    suite.check(
        "C8",
        "rom_build warns about a dialogue line past its box's frame, overlay text past the screen's edge and a "
        "one-screen shooter player whose box starts right of its position, which the emulator shows wrapping past "
        "the scene's left edge; once each is fixed the build warns about none and the player stops at the edge",
        not any(step["failed"] for step in [settled, *texts, offset, *fixes])
        and warned.get("success") is True
        and len(found) == 3
        and any(f'"{LINE}" 152 px wide where 144 px fit' in message for message in messages)
        and any(f'"{BANNER}" 160 px wide where 152 px fit' in message for message in messages)
        and any(message.startswith("Player sprite") and "3 px right of its position" in message for message in messages)
        and isinstance(wrapped, int)
        and wrapped > 160
        and clean.get("success") is True
        and not clean.get("diagnosticsTruncated")
        and not [item for item in clean.get("diagnostics", []) if item.get("code") in EDGES]
        and held == 0,
        found=found,
        wrapped=wrapped,
        held=held,
        failed=[step for step in [settled, *texts, offset, *fixes] if step["failed"]][:3],
        diagnostics=clean.get("diagnostics"),
        log=warned.get("logPath"),
    )
