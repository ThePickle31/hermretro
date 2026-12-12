import json
import os
import time
import unittest
from pathlib import Path
from unittest import mock

from backend import catalog
from backend.hermes import host as hermes_host
from backend.catalog.install import install_check
from backend.catalog import finish_run, freshness, keep, layout, pipeline, plan_checks, playtest
from backend.library.workflow import playtest_tools
from backend.system import paths
from tests.backend.library.playtest_fakes import FakeEngine, answer, write_recording
from tests.support import isolated_home, make_game_folder


class Keep(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.source = self.home.base / "elsewhere" / "game"
        make_game_folder(self.source, source=True, title="Bolt")

    def keep(self, title="Bolt", build=None, origin=None) -> dict:
        folder = os.open(self.source, os.O_RDONLY | os.O_DIRECTORY)
        try:
            return catalog.keep.keep_project(folder, str(self.source), title, build, origin)
        finally:
            os.close(folder)

    def refused(self) -> str:
        with self.assertRaises(catalog.keep.KeepError) as raised:
            self.keep()
        return raised.exception.code

    def left(self) -> list[str]:
        """What the games folder holds, the library's own state folders aside: a staging folder left would show."""
        games = paths.games_dir()
        return sorted(name for name in os.listdir(games) if not name.startswith(".hermretro")) if games.is_dir() else []

    def test_the_game_is_copied_into_the_games_folder_and_is_the_users_own(self):
        (self.source / "build" / "game.gbc").chmod(0o755)
        before = {path.relative_to(self.source).as_posix() for path in self.source.rglob("*") if path.is_file()}
        entry = self.keep()
        root = Path(entry["projectRoot"])
        self.assertEqual((root.parent, root.name), (Path(os.path.realpath(paths.games_dir())), "Bolt"))
        self.assertEqual(catalog.Registry(paths.library_dir()).get(entry["id"])["projectRoot"], str(root))
        for name in before - {"game.json"}:  # the card gains what a game of the library has (layout.ensure)
            self.assertEqual((root / name).read_bytes(), (self.source / name).read_bytes(), name)
            self.assertEqual((root / name).stat().st_mtime_ns, (self.source / name).stat().st_mtime_ns, name)
        self.assertTrue(os.access(root / "build" / "game.gbc", os.X_OK))
        self.assertEqual(layout.game_identity(root), "ab" * 16)
        # The folder it came from is as it was: the copy is the library's, the original stays the benchmark's.
        self.assertEqual({p.relative_to(self.source).as_posix() for p in self.source.rglob("*") if p.is_file()}, before)

    def test_records_of_an_install_or_a_publish_do_not_come_along(self):
        for name in keep.FOREIGN_RECORDS:
            layout.write_state(self.source, name, {"from": "elsewhere"})
        root = Path(self.keep()["projectRoot"])
        self.assertEqual([name for name in keep.FOREIGN_RECORDS if (root / layout.STATE_DIR / name).exists()], [])

    def test_a_second_game_of_the_same_title_gets_its_own_folder(self):
        (paths.games_dir(create=True) / "bolt").mkdir()
        self.assertEqual(Path(self.keep()["projectRoot"]).name, "Bolt (1)")

    def test_a_game_already_in_the_library_is_not_kept_twice(self):
        self.keep()
        self.assertEqual(self.refused(), "ALREADY_KEPT")
        self.assertEqual(self.left(), ["Bolt"])

    def test_a_keep_asked_again_from_the_same_origin_answers_the_copy_already_made(self):
        # The source claims an origin of its own: a model wrote that folder, and its word is not taken.
        layout.write_state(self.source, keep.ORIGIN_FILE, {"run": "two"})
        kept = self.keep(origin={"run": "one"})
        self.assertEqual(catalog.keep.kept_from(Path(kept["projectRoot"])), {"run": "one"})
        self.assertEqual(self.keep(origin={"run": "one"})["id"], kept["id"])
        self.assertEqual(self.left(), ["Bolt"])
        for other in ({"run": "two"}, None):
            with self.subTest(origin=other), self.assertRaises(catalog.keep.KeepError) as raised:
                self.keep(origin=other)
            self.assertEqual(raised.exception.code, "ALREADY_KEPT")
        self.assertEqual(self.left(), ["Bolt"])

    def test_a_copy_the_library_could_not_register_is_taken_away_again(self):
        for name, fails in (("refused", {"return_value": None}), ("disk full", {"side_effect": OSError(28, "full")})):
            with self.subTest(name), mock.patch.object(catalog.Registry, "upsert", **fails):
                self.assertEqual(self.refused(), "NOT_KEPT")
                self.assertEqual(self.left(), [])
        self.assertEqual(Path(self.keep()["projectRoot"]).name, "Bolt")

    def test_the_build_record_names_the_copy(self):
        build = {"t": 5.0, "rom": str(self.source / "build" / "game.gbc"), "seen": [str(self.source), "/elsewhere"]}
        entry = self.keep(build=build)
        root = entry["projectRoot"]
        self.assertEqual(
            catalog.Registry(paths.library_dir()).entry_for(root)["lastBuild"],
            {"t": 5.0, "rom": os.path.join(root, "build", "game.gbc"), "seen": [root, "/elsewhere"]},
        )

    def test_a_folder_that_is_no_project_is_refused(self):
        for project in self.source.glob("*.gbsproj"):
            project.unlink()
        self.assertEqual(self.refused(), "NO_PROJECT")
        self.assertEqual(self.left(), [])

    def test_a_link_is_refused_and_what_it_names_is_not_read(self):
        secret = self.home.base / "secret.txt"
        secret.write_text("the user's own")
        for name, make in (
            ("file link", lambda: (self.source / "notes.txt").symlink_to(secret)),
            ("folder link", lambda: (self.source / "more").symlink_to(self.home.base, target_is_directory=True)),
            ("second name", lambda: os.link(secret, self.source / "notes.txt")),
            ("pipe", lambda: os.mkfifo(self.source / "notes.txt")),
        ):
            with self.subTest(name):
                make()
                self.assertEqual(self.refused(), "NOT_PLAIN")
                self.assertEqual(self.left(), [])
                for made in ("notes.txt", "more"):
                    (self.source / made).unlink(missing_ok=True)

    def test_a_game_past_an_installed_games_limits_is_refused(self):
        for limit, value, code in (("MAX_FILES", 2, "TOO_MANY"), ("MAX_TOTAL_BYTES", 100, "TOO_BIG")):
            with self.subTest(limit), mock.patch.object(install_check, limit, value):
                self.assertEqual(self.refused(), code)
                self.assertEqual(self.left(), [])
        for number in range(40):
            (self.source / "empty" / str(number)).mkdir(parents=True)
        with mock.patch.object(install_check, "MAX_FILES", 30):
            self.assertEqual(self.refused(), "TOO_MANY")  # folders count: empty ones are not walked without end
            self.assertEqual(self.left(), [])
        deep = self.source
        for _ in range(keep.MAX_DEPTH + 1):
            deep = deep / "d"
        deep.mkdir(parents=True)
        self.assertEqual(self.refused(), "TOO_DEEP")
        self.assertEqual(self.left(), [])


class KeepWithoutRecordings(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.source = self.home.base / "elsewhere" / "game"
        make_game_folder(self.source, source=True, title="Bolt")
        plan = plan_checks.plan_path(self.source)
        plan.parent.mkdir(parents=True)
        plan.write_text("| ID | Then | Status |\n|---|---|---|\n| T1 | the gate stays shut | passed |\n")
        rom = (self.source / "build" / "game.gbc").read_bytes()
        recording = write_recording(self.source / "artifacts" / "playtests" / "session-1", rom=rom)
        self.sha = finish_run.current_rom(self.source)[1]
        item = {"check": "T1", "toActionIndex": 4}
        bindings, problems = playtest.bind_many(self.source, None, str(recording), [item], named=False)
        self.assertEqual(problems, [])
        binding = bindings[0]
        passed = {"id": "T1", "result": "passed", "romSha256": self.sha, "check": binding["check"]}
        playtest.keep(self.source, {"T1": {**passed, "revision": binding["revision"]}})
        for number in range(install_check.MAX_FILES):
            (recording / f"frame-{number}.png").touch()
        runs = self.source / "artifacts" / "playtest-runs" / "f1"
        runs.mkdir(parents=True)
        with open(runs / "frames.bin", "wb") as large:
            large.truncate(install_check.MAX_TOTAL_BYTES + 1)
        self.build = {
            "t": time.time(),
            "ok": True,
            "rom": str(self.source / "build" / "game.gbc"),
            "sha256": self.sha,
            "sources": freshness.source_digest(self.source),
        }

    def keep(self) -> dict:
        folder = os.open(self.source, os.O_RDONLY | os.O_DIRECTORY)
        try:
            return catalog.keep.keep_project(folder, str(self.source), "Bolt", self.build)
        finally:
            os.close(folder)

    def test_a_game_whose_recordings_are_past_the_limits_is_kept_without_them(self):
        outside = {
            path.relative_to(self.source).as_posix()
            for path in self.source.rglob("*")
            if path.is_file() and path.relative_to(self.source).parts[0] != keep.LEFT_OUT
        }
        root = Path(self.keep()["projectRoot"])
        self.assertFalse((root / keep.LEFT_OUT).exists())
        for name in outside - {"game.json"}:
            self.assertEqual((root / name).read_bytes(), (self.source / name).read_bytes(), name)
        self.assertTrue((self.source / "artifacts" / "playtests" / "session-1" / "recording.json").is_file())

    def test_the_kept_game_plays_and_its_checks_read_as_they_did(self):
        entry = self.keep()
        root = Path(entry["projectRoot"])
        game = next(game for game in catalog.Registry(paths.library_dir()).library() if game["id"] == entry["id"])
        self.assertEqual((game["state"], game["rom"]["path"]), ("ready", str(root / "build" / "game.gbc")))
        last = catalog.Registry(paths.library_dir()).get(entry["id"])["lastBuild"]
        kept = pipeline.state(root, last)
        self.assertEqual(kept["rom"], {"path": str(root / "build" / "game.gbc"), "sha256": self.sha, "problem": None})
        self.assertEqual(kept["checks"], pipeline.state(self.source, self.build)["checks"])
        self.assertEqual(kept["checks"]["passed"], ["T1"])
        missing = answer({"error": "recordingPath must name an existing recording directory"}, error=True)
        engine = FakeEngine(emulator_replay=[missing])
        catalog.Registry(paths.library_dir()).bind(entry["id"], "c1", hermes_host.profile_identity())
        with mock.patch.object(
            hermes_host, "engine_call", lambda tool, arguments, _kw: (engine(tool, arguments), None)
        ):
            ran = json.loads(playtest_tools.playtest_handler({}, session_id="s1", conversation_id="c1"))
        self.assertEqual(pipeline.state(root, last)["checks"]["passed"], ["T1"])
        self.assertEqual((ran["checks"], ran["unrecorded"], engine.calls), ([], ["T1"], []))
        self.assertIn("T1. Play each again with recording:{}, bind the new recording", ran["nextStep"])
