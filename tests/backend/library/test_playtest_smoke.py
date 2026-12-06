import base64
import json
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import (  # noqa: E402 - the repository root goes on sys.path first
    pipeline,
    plan_checks,
    playtest_goals,
    playtest_run,
    playtest_tools,
)
from tests.backend.library.playtest_fakes import (  # noqa: E402 - the repository root goes on sys.path first
    ROM_SHA,
    FakeEngine,
    PlaytestCase,
    answer,
    replayed,
)

TO_HALL = {"goal": {"scene": "Hall"}}
OIL = {"goal": {"variable": "Oil", "changes": True}, "avoid": [{"scene": "Far room"}]}
COMPLETE = {"survivalRate": 0.9, "trials": 32, "complete": True, "failures": []}
WINDOW = {"frames": 3, "frame": 120, "scene": "Hall", "symbol": "scene_hall"}


def found(frames=120, start=0, **margins):
    return {
        "outcome": "found",
        "start": start,
        "frames": frames,
        "margins": {**COMPLETE, "narrowestWindow": WINDOW, **margins},
    }


def not_found(reason, tight=0):
    return {
        "outcome": "notFound",
        "start": 0,
        "reason": reason,
        "tightRoutes": tight,
        "best": {"scene": "Hall", "frames": 90},
    }


def smoked(*checks, sheet=None, rom=ROM_SHA, images=0):
    return answer({"romSha256": rom, "checks": list(checks), "sheet": sheet or {"status": "none"}}, images=images)


class GoalRuns(PlaytestCase):
    def goal(self, check="T1", reach=(TO_HALL,)):
        bound, problems = playtest_goals.bind_many(self.root, [{"check": check, "reach": list(reach)}])
        self.assertEqual(problems, [])
        return bound[0]

    def test_goal_checks_go_in_one_smoke_call_after_the_replays_and_are_kept_like_them(self):
        self.recording()
        self.bind("T2")
        self.goal("T1", [TO_HALL, OIL])
        engine = FakeEngine(
            emulator_replay=[replayed()],
            emulator_smoke=[smoked({"id": "T1", "steps": [found(), found(60, 120, survivalRate=0.75)]})],
        )
        result = self.play(engine)
        self.assertEqual([tool for tool, _ in engine.calls], ["emulator_replay", "emulator_smoke"])
        self.assertEqual(
            engine.calls[1][1],
            {
                "romPath": str(self.root / "build" / "game.gbc"),
                "checks": [{"id": "T1", "steps": [TO_HALL, OIL]}],
                "soak": True,
            },
        )
        goal = next(entry for entry in result["checks"] if entry["id"] == "T1")
        self.assertEqual(
            {key: goal[key] for key in ("kind", "result", "frames", "margins")},
            {
                "kind": "reach",
                "result": "passed",
                "frames": 180,
                "margins": {"survivalRate": 0.75, "narrowestWindow": 3},
            },
        )
        self.assertEqual(result["checks"][0]["kind"], "recording")
        self.assertEqual(result["smoke"], {"status": "ran", "sheet": {"status": "none"}})
        self.assertEqual(self.kept(), {"T1": "passed", "T2": "passed"})

    def test_each_search_outcome_is_judged_by_the_verdict_table(self):
        rows = [
            ({"outcome": "found", "start": 0, "frames": 0}, "passed", None),
            (found(survivalRate=0.4), "failed", "tooHard"),
            (found(narrowestWindow={**WINDOW, "frames": 1}), "failed", "tooHard"),
            (found(complete=False), "error", "unjudged"),
            (not_found("budget", tight=3), "error", "unjudged"),
            (not_found("everyBranchAvoided"), "error", "unjudged"),
            (not_found("noNewStates"), "error", "unjudged"),
            (not_found("budget"), "error", "unjudged"),
            (not_found("stateLimit"), "error", "unjudged"),
            ({"outcome": "avoidAtStart", "start": 0}, "error", "unjudged"),
            ({"outcome": "interrupted", "start": 0}, "error", "unjudged"),
        ]
        self.goal("T1", [TO_HALL])
        for step, result, reason in rows:
            with self.subTest(step=step):
                ran = self.play(FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [step]})]))
                entry = ran["checks"][0]
                self.assertEqual((entry["result"], entry.get("reason")), (result, reason))
        self.assertEqual(entry["step"], 1)

    def test_a_search_that_found_no_route_proves_nothing_and_says_how_close_it_came(self):
        self.goal("T1", [TO_HALL])
        ran = self.play(FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [not_found("noNewStates", tight=2)]})]))
        entry = ran["checks"][0]
        self.assertEqual(
            (entry["why"], entry["tightRoutes"], entry["best"]), ("noNewStates", 2, {"scene": "Hall", "frames": 90})
        )
        self.assertIn("2-frame reaction probe", entry["problems"][0])

    def test_a_step_judged_before_the_time_limit_keeps_its_verdict(self):
        self.goal("T1", [TO_HALL, OIL])
        interrupted = {"outcome": "interrupted", "start": 120}
        ran = self.play(
            FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [found(survivalRate=0.2), interrupted]})])
        )
        entry = ran["checks"][0]
        self.assertEqual((entry["result"], entry["reason"], entry["step"]), ("failed", "tooHard", 1))
        ran = self.play(FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [found(), interrupted]})]))
        entry = ran["checks"][0]
        self.assertEqual((entry["reason"], entry["why"], entry["step"]), ("unjudged", "timeLimit", 2))
        self.assertIn('{"checks":["T1"]}', entry["problems"][0])

    def test_a_check_takes_its_worst_step_and_names_it(self):
        self.goal("T1", [TO_HALL, OIL])
        ran = self.play(FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [found(), found(survivalRate=0.2)]})]))
        entry = ran["checks"][0]
        self.assertEqual((entry["result"], entry["reason"], entry["step"]), ("failed", "tooHard", 2))
        self.assertEqual(entry["margins"], {"survivalRate": 0.2, "narrowestWindow": 3, "frame": 120, "scene": "Hall"})
        self.assertEqual(self.kept(), {"T1": "failed"})

    def test_a_check_the_engine_could_not_compile_or_finish_is_an_error_with_what_to_do(self):
        self.goal("T1")
        self.goal("T2")
        ran = self.play(
            FakeEngine(
                emulator_smoke=[
                    smoked(
                        {"id": "T1", "problem": "stale", "error": "No scene of this build is named Hall: Cellar."},
                        {"id": "T2", "steps": [{"outcome": "interrupted", "start": 0}]},
                    )
                ]
            )
        )
        stale, interrupted = ran["checks"]
        self.assertEqual((stale["result"], stale["reason"]), ("error", "stale"))
        self.assertIn("Cellar", stale["problems"][0])
        self.assertEqual((interrupted["reason"], interrupted["why"]), ("unjudged", "timeLimit"))
        self.assertIn('{"checks":["T2"]}', interrupted["problems"][0])

    def test_a_failed_smoke_call_leaves_goal_checks_unjudged_and_keeps_the_replays(self):
        self.recording()
        self.bind("T2")
        self.goal("T1")
        failed = {"ok": False, "dispatched": True, "error": "The engine did not answer in time."}
        ran = self.play(FakeEngine(emulator_replay=[replayed()], emulator_smoke=[failed]))
        self.assertEqual(ran["smoke"], {"status": "failed", "error": "The engine did not answer in time."})
        self.assertEqual(self.kept(), {"T1": "error", "T2": "passed"})

    def test_a_refused_smoke_call_or_a_smoke_on_another_rom_keeps_nothing(self):
        self.goal("T1")
        refused = {"ok": False, "dispatched": False, "denied": {"code": "X", "message": "No."}}
        for response in (refused, smoked({"id": "T1", "steps": [found()]}, rom="f" * 64)):
            with self.subTest(response=response):
                result, why = playtest_run.run(self.root, FakeEngine(emulator_smoke=[response]), self.save)
                self.assertIsNone(result)
                self.assertTrue(why)
        self.assertEqual(self.kept(), {})

    def test_goal_results_hold_the_hand_off_as_replays_do(self):
        self.goal("T1")
        self.play(FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [found(survivalRate=0.2)]})]))
        state = pipeline.checks_state(self.root, ROM_SHA)
        self.assertEqual(state["failed"], ["T1"])


FINDING = {
    "invariant": "locked",
    "scene": "Hall",
    "frame": 1500,
    "start": "T1 step 1: Hall",
    "detail": "a script held the player for 1200 frames without waiting for input",
}


def soaked(*findings, checks=(), rom=ROM_SHA, soak=None, sheet=None):
    shown = soak or {"status": "ran", "starts": 2, "frames": 16000, "findings": list(findings), "unvisited": ["Cellar"]}
    structured = {"romSha256": rom, "checks": list(checks), "soak": shown, "sheet": sheet or {"status": "none"}}
    return answer(structured, images=int(sheet is not None))


class Soaks(PlaytestCase):
    def test_a_soak_finding_leads_the_next_step_and_holds_back_no_result(self):
        playtest_goals.bind_many(self.root, [{"check": "T1", "reach": [TO_HALL]}])
        ran = self.play(FakeEngine(emulator_smoke=[soaked(FINDING, checks=[{"id": "T1", "steps": [found()]}])]))
        self.assertEqual(
            ran["smoke"],
            {
                "status": "ran",
                "soak": "ran",
                "starts": 2,
                "frames": 16000,
                "findings": [FINDING],
                "unvisited": ["Cellar"],
                "sheet": {"status": "none"},
            },
        )
        self.assertTrue(ran["nextStep"].startswith(f"The soak found locked in Hall ({FINDING['detail']}). Fix"))
        self.assertEqual(self.kept(), {"T1": "passed"})
        shown = self.play(FakeEngine(emulator_smoke=[soaked(FINDING, sheet={"status": "rendered"})]))
        self.assertIn("). Each has its tile on the contact sheet. Fix", shown["nextStep"])

    def test_a_game_with_no_test_plan_is_still_soaked(self):
        plan_checks.plan_path(self.root).unlink()
        engine = FakeEngine(emulator_smoke=[soaked(FINDING)])
        ran = self.play(engine)
        self.assertEqual(
            engine.calls,
            [("emulator_smoke", {"romPath": str(self.root / "build" / "game.gbc"), "checks": [], "soak": True})],
        )
        self.assertEqual((ran["checks"], ran["smoke"]["findings"]), ([], [FINDING]))
        self.assertIn("no test plan", playtest_run.run(self.root, FakeEngine(), self.save, ["T1"])[1])

    def test_a_run_of_named_checks_is_not_soaked(self):
        self.recording()
        self.bind("T2")
        playtest_goals.bind_many(self.root, [{"check": "T1", "reach": [TO_HALL]}])
        engine = FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [found()]})])
        self.play(engine, ["T1"])
        self.assertEqual([(tool, "soak" in arguments) for tool, arguments in engine.calls], [("emulator_smoke", False)])
        engine = FakeEngine(emulator_replay=[replayed()])
        self.play(engine, ["T2"])
        self.assertEqual([tool for tool, _arguments in engine.calls], ["emulator_replay"])

    def test_a_soak_on_another_rom_keeps_nothing(self):
        self.recording()
        self.bind("T2")
        engine = FakeEngine(emulator_replay=[replayed()], emulator_smoke=[soaked(rom="f" * 64)])
        result, why = playtest_run.run(self.root, engine, self.save)
        self.assertIsNone(result)
        self.assertIn("ROM changed", why)
        self.assertEqual(self.kept(), {})

    def test_a_skipped_soak_says_why(self):
        skipped = soaked(soak={"status": "skipped", "reason": "no live symbols"})
        ran = self.play(FakeEngine(emulator_smoke=[skipped]))
        self.assertEqual(
            ran["smoke"], {"status": "ran", "soak": "skipped", "reason": "no live symbols", "sheet": {"status": "none"}}
        )


class Sheet(PlaytestCase):
    def tool(self, engine, attach):
        def engine_call(tool, arguments, kwargs):
            return engine(tool, arguments), None

        with (
            mock.patch.object(hermes_host, "engine_call", engine_call),
            mock.patch.object(hermes_host, "_attach_images", lambda: attach),
            mock.patch.object(playtest_tools, "_saved", self.save_sheet),
        ):
            return playtest_tools.playtest_handler({}, session_id="s1")

    def save_sheet(self, result):
        path = self.base / "sheet.png"
        path.write_bytes(base64.b64decode(result["content"][0]["data"]))
        return [str(path)]

    def sheet_engine(self, sheet):
        return FakeEngine(emulator_smoke=[smoked({"id": "T1", "steps": [found()]}, sheet=sheet, images=1)])

    def setUp(self):
        super().setUp()
        playtest_goals.bind_many(self.root, [{"check": "T1", "reach": [TO_HALL]}])

    def test_the_sheet_is_attached_when_the_model_takes_images_and_named_by_its_file_otherwise(self):
        rendered = {"status": "rendered", "tiles": 3, "cut": {}}
        attached = self.tool(self.sheet_engine(rendered), True)
        self.assertTrue(attached["_multimodal"])
        self.assertEqual(attached["meta"], {"tool": "chromatic_playtest", "images": 1})
        self.assertTrue(attached["content"][1]["image_url"]["url"].startswith("data:image/png;base64,"))
        self.assertEqual(json.loads(attached["text_summary"])["smoke"]["sheet"]["status"], "attached")
        saved = json.loads(self.tool(self.sheet_engine(rendered), False))
        self.assertEqual(saved["smoke"]["sheet"], {**rendered, "status": "saved", "path": str(self.base / "sheet.png")})

    def test_a_sheet_that_cannot_be_saved_is_named_and_the_checks_are_kept(self):
        with mock.patch.object(self, "save_sheet", mock.Mock(side_effect=OSError("disk full"))):
            ran = json.loads(self.tool(self.sheet_engine({"status": "rendered"}), True))
        self.assertEqual(ran["smoke"]["sheet"], {"status": "notSaved", "error": "disk full"})
        self.assertEqual(ran["checks"][0]["result"], "passed")


if __name__ == "__main__":
    unittest.main()
