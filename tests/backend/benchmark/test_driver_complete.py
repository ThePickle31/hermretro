"""Whether a run made a whole game (backend/benchmark/driver.py ``_complete``): a turn that ended well is ``finished``
only when its game is one chromatic_present_game would present as finished, and ``incomplete`` otherwise; and the
prompt each run's chat is sent ends with the instruction to make the whole game without asking."""

import hashlib
import os
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend import library  # noqa: E402 - the repository root goes on sys.path first
from backend.benchmark import batches, driver  # noqa: E402
from backend.hermes.workflow import ON_ITS_OWN  # noqa: E402
from backend.library import plan_checks, playtest  # noqa: E402
from backend.system import paths  # noqa: E402
from tests.backend.benchmark.driving import DONE, OPUS, SOL, DriverCase, Gateway  # noqa: E402
from tests.backend.library.playtest_fakes import write_recording  # noqa: E402
from tests.support import isolated_home, make_project, recorded_build  # noqa: E402

READY = {"rom": {"problem": None}, "checks": {"finish": "F1"}, "ready": True}


class Incomplete(DriverCase):
    def test_a_turn_that_ended_without_a_whole_game_is_incomplete_and_says_so(self):
        self.complete.side_effect = lambda _batch, folder: folder.startswith("02-")
        failed = {"status": "terminal", "outcome": "failed", "result": {"failed": True, "error": "AuthError: no key"}}
        done = self.drive(self.batch(OPUS, SOL, OPUS), Gateway([DONE], [DONE], [failed]))
        self.assertEqual([run["state"] for run in done["runs"]], ["incomplete", "finished", "failed"])
        self.assertEqual(done["runs"][0]["result"]["error"], driver.INCOMPLETE)
        self.assertEqual(done["runs"][2]["result"]["error"], "AuthError: no key")  # a failure stays the failure
        self.assertEqual(done["state"], "finished")
        self.assertIn("incomplete", batches.ENDED)

    def test_the_instruction_follows_the_prompt_after_a_blank_line(self):
        self.assertEqual(driver.sent({"text": "Make a platformer.\n\n"}), "Make a platformer.\n\n" + ON_ITS_OWN)
        for words in ("do not ask questions or wait for approval", "title screen to the ending", "build report"):
            self.assertIn(words, ON_ITS_OWN)


class Complete(unittest.TestCase):
    """``_complete`` on a run's real folder; the game's standing is the library's ``pipeline_state``."""

    def setUp(self):
        self.base = isolated_home(self).base
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300)
        self.batch, self.folder = made["id"], made["runs"][0]["folder"]
        batches.write_run(self.batch, self.folder, batches.RUN, {})
        self.game = batches.game_path(self.batch, self.folder)
        self.registry = library.Registry(paths.library_dir())

    def made(self, **build) -> Path:
        """The run's game as the engine makes it, with its build recorded as the broker records it."""
        project = make_project(self.game.parent, "Game")
        self.assertTrue(os.path.samefile(project, self.game))
        self.registry.upsert(str(project), build=recorded_build(project, **build))
        return project

    def judged(self, standing=None) -> tuple[bool, mock.Mock]:
        with mock.patch.object(library, "pipeline_state", return_value=standing or READY) as state:
            return driver._complete(self.batch, self.folder), state

    def test_a_game_whose_last_build_passed_f1_is_complete_on_the_real_pipeline(self):
        project = self.made()
        path = plan_checks.plan_path(project)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("| ID | Then | Status |\n|---|---|---|\n| F1 | the ending | not run |\n")
        self.assertFalse(driver._complete(self.batch, self.folder))  # F1 has no result on this ROM yet
        rom = (project / "build" / "game.gbc").read_bytes()
        write_recording(project / "artifacts" / "playtests" / "session-1", rom=rom)
        plan = plan_checks.read_plan(project)
        playtest.verify(project, plan, hashlib.sha256(rom).hexdigest(), {"F1": "artifacts/playtests/session-1"})
        self.assertTrue(driver._complete(self.batch, self.folder))
        (project / "project" / "scene.gbsres").write_text('{"changed": true}')  # the ROM is no longer the sources'
        self.assertFalse(driver._complete(self.batch, self.folder))

    def test_the_game_is_judged_on_its_own_last_build(self):
        project = self.made()
        complete, state = self.judged()
        self.assertTrue(complete)
        game, built = state.call_args.args
        self.assertTrue(os.path.samefile(game, project))
        self.assertEqual(built, self.registry.entry_for(str(project))["lastBuild"])

    def test_no_game_no_build_or_a_failed_one_is_not(self):
        self.assertEqual(self.judged(), (False, mock.ANY))  # nothing made
        project = make_project(self.game.parent, "Game")
        self.assertFalse(self.judged()[0])  # made, never built
        self.registry.upsert(str(project), build=recorded_build(project, ok=False))
        complete, state = self.judged()
        self.assertEqual((complete, state.called), (False, False))

    def test_a_game_not_ready_without_a_plan_or_without_f1_is_not(self):
        self.made()
        for standing in (
            {**READY, "ready": False},
            {**READY, "checks": None},  # no test plan: nothing says it can be finished
            {**READY, "checks": {"finish": None}},  # a plan without the run to the ending
        ):
            self.assertFalse(self.judged(standing)[0], standing)

    def test_a_game_with_no_test_plan_is_not_complete_on_the_real_pipeline(self):
        self.made()
        self.assertFalse(driver._complete(self.batch, self.folder))

    def test_a_game_reached_through_a_link_is_not_judged(self):
        elsewhere = make_project(self.base, "Elsewhere")
        self.game.parent.mkdir(parents=True, exist_ok=True)
        self.game.symlink_to(elsewhere)
        complete, state = self.judged()
        self.assertEqual((complete, state.called), (False, False))


if __name__ == "__main__":
    unittest.main()
