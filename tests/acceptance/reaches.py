import time

from tests.acceptance.checkpoints import SMALL
from tests.acceptance.fixture import OWNER_B, structured

SUMMARY_FIELDS = (
    "status",
    "recordingSpan",
    "frame",
    "advancedFrames",
    "route",
    "search",
    "margins",
    "best",
    "reason",
    "diverged",
    "failure",
    "seconds",
    "code",
    "error",
)


def timed_reach(client_b, **arguments):
    started = time.monotonic()
    result = structured(client_b.call(OWNER_B, "emulator_reach", {**arguments, "includeImages": False}))
    return {**result, "seconds": round(time.monotonic() - started, 1)}


def summary(result):
    return {key: result.get(key) for key in SUMMARY_FIELDS if result.get(key) is not None}


def boot_recorded(client_b):
    rom = structured(client_b.call(OWNER_B, "rom_build", {})).get("outputPath")
    booted = structured(
        client_b.call(
            OWNER_B, "emulator_run", {"romPath": rom, "restart": True, "initialFrames": 1, "recording": SMALL}
        )
    )
    return rom, (booted.get("recording") or {}).get("recordingPath")


def review_span(client_b, span):
    fields = ("sessionId", "branchId", "fromActionIndex", "toActionIndex", "fromFrame", "toFrame", "prefixPin")
    selection = {key: span[key] for key in fields if key in span}
    return structured(client_b.call(OWNER_B, "emulator_review", {**selection, "includeImages": False}))


def replay_recording(client_b, rom, path):
    stopped = structured(client_b.call(OWNER_B, "emulator_recording", {"action": "stop"}))
    replayed = structured(client_b.call(OWNER_B, "emulator_replay", {"romPath": rom, "recordingPath": path}))
    return stopped, replayed


def oil_changes(result):
    return [event for event in result.get("milestones") or [] if event.get("variable") == "Oil"]


def check_reach(suite, client_b):
    rom, path = boot_recorded(client_b)
    oil = {"variable": "Oil", "changes": True}
    shown = timed_reach(client_b, goal={"dialogue": "shown"}, margins=False)
    refused = timed_reach(client_b, goal=oil, avoid=[{"dialogue": "shown"}])
    tied = timed_reach(client_b, goal=oil, avoid=[{"variable": "Oil", "above": 0}], margins=False)
    chosen = timed_reach(client_b, goal=oil, avoid=[{"scene": "Far room"}])
    unreachable = timed_reach(client_b, goal={"scene": "Far room"}, margins=False)
    survived = timed_reach(client_b, goal={"survives": 3_600}, budget="extended", margins=False)
    span = survived.get("recordingSpan") or {}
    reviewed = review_span(client_b, span).get("interval") or {}
    stopped, replayed = replay_recording(client_b, rom, path)
    changes = oil_changes(chosen)
    margins = chosen.get("margins") or {}
    replay = replayed.get("replay") or {}
    suite.check(
        "M27",
        "A reach finds and plays the inputs to a text box and to a menu choice that changes a variable while "
        "avoiding a scene, refuses an avoid already true, finds nothing where an avoid holds on the goal's frame, "
        "answers a goal nothing leads to with its best progress and nothing played, survives with no avoid over "
        "several steps whose one span reviews whole, and its recording replays frame for frame",
        shown.get("status") == "reached"
        and shown.get("advancedFrames", 0) > 0
        and (shown.get("route") or {}).get("frames") == shown.get("advancedFrames")
        and refused.get("code") == "REACH_AVOID_ALREADY_TRUE"
        and tied.get("status") == "notFound"
        and tied.get("advancedFrames") == 0
        and tied.get("frame") == shown.get("frame")
        and chosen.get("status") == "reached"
        and chosen.get("frame", 0) > shown.get("frame", 0)
        and len(changes) == 1
        and changes[0].get("frame") == chosen.get("frame")
        and changes[0].get("value") != 0
        and margins.get("trials", 0) > 0
        and unreachable.get("status") == "notFound"
        and unreachable.get("advancedFrames") == 0
        and unreachable.get("frame") == chosen.get("frame")
        and bool(unreachable.get("best"))
        and survived.get("status") == "reached"
        and survived.get("advancedFrames") == 3_600
        and (survived.get("route") or {}).get("inputs", 0) > 64
        and span.get("toFrame", 0) - span.get("fromFrame", 0) == 3_600
        and reviewed.get("toActionIndex") == span.get("toActionIndex")
        and reviewed.get("toFrame") == span.get("toFrame")
        and stopped.get("status") == "stopped"
        and replay.get("status") == "matched"
        and replay.get("coverage") == "every-frame"
        and replayed.get("frame") == survived.get("frame"),
        shown=summary(shown),
        refused=summary(refused),
        tied=summary(tied),
        chosen={**summary(chosen), "oil": changes},
        unreachable=summary(unreachable),
        survived=summary(survived),
        reviewed=reviewed,
        replay=replay or replayed.get("error"),
        replayedFrame=replayed.get("frame"),
    )
