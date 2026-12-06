import base64
import hashlib

from backend.library import finish_run, playtest_goals, playtest_run
from tests.acceptance.fixture import OWNER_B, structured

PLAN = """# Test plan

| ID | Given | When | Then | Status |
|---|---|---|---|---|
| T1 | power-on | the menu is answered without leaving | Oil changes | not run |
| T2 | power-on | coal is found | Coal rises | not run |
"""
REACH = [
    {"goal": {"dialogue": "shown"}},
    {"goal": {"variable": "Oil", "changes": True}, "avoid": [{"scene": "Far room"}]},
]
STALE = [{"goal": {"variable": "Coal", "above": 0}}]
RECORDING = {"maxBytes": 4 * 1024 * 1024}
SOAK_START_FRAMES = 8_000


def live_session(client_b):
    status = structured(client_b.call(OWNER_B, "emulator_status", {}))
    recording = status.get("recording") or {}
    return {
        "frame": status.get("frame"),
        "activeButtons": status.get("activeButtons"),
        "recording": recording.get("status"),
        "events": recording.get("eventCount"),
    }


def check_smoke(suite, client_b):
    root = suite.project_b
    (root / "docs" / "game" / "TEST-PLAN.md").write_text(PLAN)
    saved = suite.work / "smoke-images"
    saved.mkdir(exist_ok=True)
    called = []

    def call(tool, arguments):
        called.append(tool)
        return client_b.call(OWNER_B, tool, arguments)

    def save(result):
        paths = []
        for block in result.get("content") or []:
            if block.get("type") == "image":
                data = base64.b64decode(block["data"])
                path = saved / f"{hashlib.sha256(data).hexdigest()}.png"
                path.write_bytes(data)
                paths.append(str(path))
        return paths

    built = structured(client_b.call(OWNER_B, "rom_build", {}))
    bound, problems = playtest_goals.bind_many(root, [{"check": "T1", "reach": REACH}, {"check": "T2", "reach": STALE}])
    rom = str(finish_run.current_rom(root)[0])
    client_b.call(
        OWNER_B,
        "emulator_run",
        {
            "romPath": rom,
            "restart": True,
            "recording": {**RECORDING, "outputPath": str(root / "artifacts" / "smoke-live")},
        },
    )
    client_b.call(OWNER_B, "emulator_step", {"inputs": [{"buttons": ["right"], "frames": 3}]})
    before = live_session(client_b)
    ran, why = playtest_run.run(root, call, save, ["T1", "T2"])
    ran = ran or {"error": why}
    after = live_session(client_b)
    results = {entry["id"]: entry for entry in ran.get("checks", [])}
    t1, t2 = results.get("T1", {}), results.get("T2", {})
    sheet = (ran.get("smoke") or {}).get("sheet") or {}
    start = structured(client_b.call(OWNER_B, "project_inspect"))["settings"].get("startX", 0)
    client_b.call(OWNER_B, "settings_update", {"settings": {"startX": start + 1 if start < 10 else start - 1}})
    rebuilt = structured(client_b.call(OWNER_B, "rom_build", {}))
    moved, why = playtest_run.run(root, call, save, ["T1"])
    moved = moved or {"error": why}
    t1_moved = next(iter(moved.get("checks", [])), {})
    suite.check(
        "M28",
        "A goal check of two reach steps, a text box then a menu choice that changes a variable while avoiding a "
        "scene, is searched from power-on in a worker of its own and passes with judged margins, and passes again on "
        "a rebuild that moves the player's start; a check naming a variable the build lacks is stale; the run makes "
        "one emulator_smoke call, saves the routes' contact sheet and leaves the live recorded session's frame, "
        "buttons, recording and events as they were",
        built.get("success") is not False
        and problems == []
        and len(bound) == 2
        and t1.get("result") == "passed"
        and t1.get("frames", 0) > 0
        and 0 < (t1.get("margins") or {}).get("survivalRate", 0) <= 1
        and t2.get("result") == "error"
        and t2.get("reason") == "stale"
        and "Coal" in " ".join(t2.get("problems", []))
        and sheet.get("status") == "saved"
        and str(sheet.get("path", "")).startswith(str(saved))
        and after == before
        and before["recording"] == "recording"
        and rebuilt.get("success") is not False
        and moved.get("rom", {}).get("sha256") != ran.get("rom", {}).get("sha256")
        and t1_moved.get("result") == "passed"
        and called == ["emulator_smoke"] * 2,
        run=ran,
        before=before,
        after=after,
        rebuilt=moved,
    )
    soaked, why = playtest_run.run(root, call, save)
    soaked = soaked or {"error": why}
    smoke = soaked.get("smoke") or {}
    suite.check(
        "M29",
        "A run of every check also soaks the build in the same emulator_smoke call: a sound build plays every start "
        "in full with no findings, names the scene nothing reached, and saves the sheet",
        smoke.get("soak") == "ran"
        and smoke.get("starts", 0) >= 1
        and smoke.get("frames") == smoke.get("starts") * SOAK_START_FRAMES
        and smoke.get("findings") == []
        and "Far room" in smoke.get("unvisited", [])
        and (smoke.get("sheet") or {}).get("status") == "saved"
        and called == ["emulator_smoke"] * 3,
        run=soaked,
    )
