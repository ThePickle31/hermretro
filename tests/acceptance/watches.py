"""A step that watches the running game, on the real engine: until stops it on the frame a condition becomes true,
watch reports each change with its frame, and the recording of a stopped step replays frame for frame."""

from tests.acceptance.checkpoints import SMALL
from tests.acceptance.debugging import step, ui, until_dialogue
from tests.acceptance.fixture import OWNER_B, structured


def watched_step(client_b, inputs, **fields):
    arguments = {"inputs": [{"buttons": buttons, "frames": frames} for buttons, frames in inputs], **fields}
    return structured(client_b.call(OWNER_B, "emulator_step", {**arguments, "includeImages": False}))


def check_step_watch(suite, client_b):
    """From power-on, a long wait stops on the frame B's start scene loads and reports it; on that scene
    (debugging.author_scene: a text box, then a menu that stores its choice in Oil) the next stops on the frame the
    text box shows, a menu choice stops on the frame Oil changes and logs that change, and the recorded run replays
    onto the same ROM frame for frame."""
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
