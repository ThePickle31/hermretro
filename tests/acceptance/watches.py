from tests.acceptance.checkpoints import SMALL
from tests.acceptance.debugging import step, ui, until_dialogue
from tests.acceptance.fixture import OWNER_B, structured


def watched_step(client_b, inputs, **fields):
    arguments = {"inputs": [{"buttons": buttons, "frames": frames} for buttons, frames in inputs], **fields}
    return structured(client_b.call(OWNER_B, "emulator_step", {**arguments, "includeImages": False}))


def check_step_watch(suite, client_b):
    rom = structured(client_b.call(OWNER_B, "rom_build", {})).get("outputPath")
    booted = structured(
        client_b.call(
            OWNER_B, "emulator_run", {"romPath": rom, "restart": True, "initialFrames": 1, "recording": SMALL}
        )
    )
    loaded = watched_step(client_b, [([], 600)], until=[{"scene": "changes"}], watch={"scene": True})
    shown = watched_step(client_b, [([], 600)], until=[{"dialogue": "shown"}], debug={})
    read = structured(client_b.call(OWNER_B, "emulator_debug", {"includeScene": True, "variableIds": []}))
    start, symbol = ((read.get("scene") or {}).get(key) for key in ("name", "symbol"))
    step(client_b, (["a"], 2), ([], 1))
    until_dialogue(client_b, "menu")
    chosen = watched_step(
        client_b,
        [([], 10), (["a"], 1), ([], 120)],
        until=[{"variable": "Oil", "changes": True}],
        watch={"scene": True, "variableNames": ["Oil"]},
        debug={"variableNames": ["Oil"]},
    )
    stopped = structured(client_b.call(OWNER_B, "emulator_recording", {"action": "stop"}))
    path = (booted.get("recording") or {}).get("recordingPath")
    replayed = structured(client_b.call(OWNER_B, "emulator_replay", {"romPath": rom, "recordingPath": path}))
    oil = [variable.get("value") for variable in (chosen.get("debug") or {}).get("variables") or []]
    replay = replayed.get("replay") or {}
    suite.check(
        "M25",
        "A step's until stops it on the frame the start scene loads, the frame the text box shows and the frame a "
        "menu choice changes a variable, its watch reports the scene and that change with their frames, and the "
        "recording of the stopped steps replays frame for frame",
        (loaded.get("stopped") or {}).get("frame") == loaded.get("frame")
        and loaded.get("advancedFrames", 600) < 600
        and loaded.get("events") == [{"frame": loaded.get("frame"), "scene": start, "symbol": symbol}]
        and None not in (start, symbol)
        and (shown.get("stopped") or {}).get("until") == 0
        and shown.get("stopped", {}).get("frame") == shown.get("frame")
        and shown.get("advancedFrames", 600) < 600
        and ui(shown.get("debug") or {}).get("dialogue") == "waiting"
        and (chosen.get("stopped") or {}).get("frame") == chosen.get("frame")
        and chosen.get("advancedFrames", 131) < 131
        and chosen.get("events")
        == [
            {
                "frame": chosen.get("frame"),
                "variable": "Oil",
                "symbol": "var_lantern_oil",
                "value": oil[0] if oil else None,
            }
        ]
        and stopped.get("status") == "stopped"
        and replay.get("status") == "matched"
        and replay.get("coverage") == "every-frame"
        and replayed.get("frame") == chosen.get("frame"),
        loaded={key: loaded.get(key) for key in ("stopped", "events", "frame", "advancedFrames", "error")},
        shown={key: shown.get(key) for key in ("stopped", "frame", "advancedFrames", "error")},
        dialogue=ui(shown.get("debug") or {}),
        chosen={key: chosen.get(key) for key in ("stopped", "events", "frame", "advancedFrames", "error")},
        oil=oil,
        replay=replay or replayed.get("error"),
        replayedFrame=replayed.get("frame"),
    )


def check_step_watch_position(suite, client_b):
    rom = structured(client_b.call(OWNER_B, "rom_build", {})).get("outputPath")
    client_b.call(OWNER_B, "emulator_run", {"romPath": rom, "restart": True, "initialFrames": 120})
    until_dialogue(client_b, "waiting")
    step(client_b, (["a"], 2), ([], 1))
    until_dialogue(client_b, "menu")
    step(client_b, ([], 10), (["a"], 1), ([], 30))
    start = (debug_player(client_b) or {}).get("pixelX")
    edge = (start or 0) + 8
    walked = watched_step(
        client_b, [(["right"], 120)], until=[{"player": "x", "above": edge}], debug={"includeScene": False}
    )
    stopped_at = (((walked.get("debug") or {}).get("live") or {}).get("player") or {}).get("pixelX")
    before = structured(client_b.call(OWNER_B, "emulator_observe", {"includeImages": False})).get("frame")
    refused = client_b.call(
        OWNER_B, "emulator_step", {"buttons": ["right"], "frames": 60, "until": [{"scene": "No such room"}]}
    )
    after = structured(client_b.call(OWNER_B, "emulator_observe", {"includeImages": False})).get("frame")
    suite.check(
        "M26",
        "Holding Right until the player's x passes a pixel stops on the frame it does, with the player just past it; "
        "a condition naming no scene of the build is refused and plays nothing",
        start is not None
        and (walked.get("stopped") or {}).get("frame") == walked.get("frame")
        and walked.get("advancedFrames", 120) < 120
        and stopped_at is not None
        and edge < stopped_at <= edge + 2
        and refused["result"].get("isError") is True
        and "No scene of this build is named" in str(structured(refused).get("error"))
        and before is not None
        and before == after,
        start=start,
        walked={key: walked.get(key) for key in ("stopped", "frame", "advancedFrames", "error")},
        stoppedAt=stopped_at,
        refused=structured(refused).get("error"),
        frames=(before, after),
    )


def debug_player(client_b):
    read = structured(client_b.call(OWNER_B, "emulator_debug", {"includeScene": False, "variableIds": []}))
    return (read.get("live") or {}).get("player")
