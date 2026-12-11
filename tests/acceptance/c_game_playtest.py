"""A game written in C through a studio chat's test plan, on the real engine and compiler: a check bound to a C
variable cannot be judged on replay, so presenting waits; bound to the recording's frames, as the C skill says, it
passes and the game is presented."""

from backend.library import plan_checks
from tests.acceptance.studio import Stopped, step, studio_chat
from tests.support import complete_card

CHAT = {"conversation_id": "c-playtest-chat", "session_id": "c-playtest-session", "task_id": "c-playtest-task"}
PLAN = """# Test plan

| ID | Given | When | Then | Status |
|---|---|---|---|---|
| T1 | power-on | right is held | the dot moves right | not run |
| F1 | power-on | the route is played | it ends | not run |
"""
MAIN = """#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>

static const uint8_t dot[16] = {0x18, 0x18, 0x3C, 0x3C, 0x7E, 0x7E, 0xFF, 0xFF,
                                0xFF, 0xFF, 0x7E, 0x7E, 0x3C, 0x3C, 0x18, 0x18};
static const palette_color_t colors[4] = {RGB(0, 0, 0), RGB(31, 31, 0), RGB(31, 0, 0), RGB(31, 31, 31)};
uint8_t steps;

void main(void) {
    set_sprite_palette(0, 1, colors);
    set_sprite_data(0, 1, dot);
    set_sprite_tile(0, 0);
    SHOW_SPRITES;
    DISPLAY_ON;
    for (;;) {
        vsync();
        if (joypad() & J_RIGHT) steps++;
        move_sprite(0, 24 + steps, 80);
    }
}
"""
ROUTE = [{"buttons": ["right"], "frames": 30}, {"buttons": [], "frames": 10}]
UNREADABLE = (
    "The scene and variables are read only on a ROM rom_build built in this session: rebuild it and replay again."
)


def check(suite):
    root = suite.work / "projDotPlaytest"
    with studio_chat(suite, CHAT) as studio:
        try:
            recording = by_variable(suite, studio, root)
            by_frames(suite, studio, root, recording)
        except Stopped:
            pass
        finally:
            studio.call("chromatic_emulator_close")


def record(studio, root):
    """The game made, its plan and source written, built, and the route recorded from power-on, stopped passed."""
    studio.engine(
        "chromatic_project_create", {"name": "Dot", "template": "c", "destinationPath": str(root), "select": True}
    )
    (root / plan_checks.PLAN_FILE).parent.mkdir(parents=True, exist_ok=True)
    (root / plan_checks.PLAN_FILE).write_text(PLAN)
    (root / "src" / "main.c").write_text(MAIN)
    built = studio.engine("chromatic_rom_build")
    booted = studio.engine(
        "chromatic_emulator_run", {"romPath": built.get("outputPath"), "restart": True, "recording": {}}
    )
    studio.engine("chromatic_emulator_step", {"inputs": ROUTE})
    studio.engine("chromatic_emulator_recording", {"action": "stop", "outcome": "passed"})
    return (booted.get("recording") or {}).get("recordingPath")


def bind(studio, recording, check_id, **fields):
    return studio.call("chromatic_playtest", {"action": "bind", "check": check_id, "recording": recording, **fields})


@step(
    "CT1",
    "A C game's check bound to a variable's value is taken, but its replay cannot read the variable (that needs GB "
    "Studio's source debugging), so chromatic_playtest calls it an error and presenting waits",
)
def by_variable(check, studio, root):
    recording = record(studio, root)
    bound = [bind(studio, recording, "T1", expect={"variables": {"steps": 30}}), bind(studio, recording, "F1")]
    ran = studio.call("chromatic_playtest")
    t1 = next((entry for entry in ran.get("checks") or [] if entry.get("id") == "T1"), {})
    held = studio.call("chromatic_present_game", {"note": "Hold right."})
    unjudged = ((held.get("pipeline") or {}).get("checks") or {}).get("error")
    check(
        all(answer.get("ok") is True for answer in bound)
        and t1.get("result") == "error"
        and t1.get("problems") == [UNREADABLE]
        and held.get("code") == "PLAYTEST_FIRST"
        and unjudged == ["T1"],
        bound=[answer.get("problems") or answer.get("error") for answer in bound],
        t1=[t1.get("result"), t1.get("problems")],
        held=[held.get("code") or held.get("ok"), unjudged],
    )
    return recording


@step(
    "CT2",
    "The same C game's check bound to the recording's frames passes on replay, with the whole run as F1, and the "
    "game is presented",
)
def by_frames(check, studio, root, recording):
    bound = bind(studio, recording, "T1")
    ran = studio.call("chromatic_playtest")
    complete_card(root)
    shown = studio.call("chromatic_present_game", {"note": "Hold right."})
    check(
        bound.get("ok") is True
        and ran.get("counts") == {"passed": 2, "sampled": 0, "failed": 0, "error": 0, "stale": 0, "unbound": 0}
        and shown.get("ok") is True
        and "unfinished" not in shown,
        bound=bound.get("problems") or bound.get("error"),
        ran=ran.get("error") or ran.get("counts"),
        shown=shown.get("error") or shown.get("code"),
    )
