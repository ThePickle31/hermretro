"""What the owner does with a batch that has ended (backend/benchmark/report.py and the owner's part of results.py):
a rating, a run's steps, batches side by side, the export and a game kept as their own."""

import json
import os
import shutil
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend import library  # noqa: E402 - the repository root goes on sys.path first
from backend.benchmark import batches, report, results, store  # noqa: E402 - as above
from backend.system import paths  # noqa: E402 - as above
from tests.support import isolated_home, make_game_folder  # noqa: E402 - as above

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
SOL = {"provider": "openai-codex", "model": "gpt-6.1-sol"}


class Report(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.batch = batches.create("a" * 16, {"name": "Bolt", "text": "Make a game."}, [OPUS, SOL], "high", 300)
        self.id = self.batch["id"]
        self.first, self.second = (run["folder"] for run in self.batch["runs"])

    def game(self, folder) -> Path:
        return self.home / "benchmark" / "batch" / self.id / folder / "game"

    def end(self, folder, *, made=True, state="finished", error=None):
        game = self.game(folder)
        if made:
            make_game_folder(game, source=True, title="Bolt")
        batches.write_run(self.id, folder, batches.RUN, {"version": 1, "session": "s1", "started": 100.0})
        batches.write_run(
            self.id,
            folder,
            batches.RESULT,
            {
                "version": 1,
                "state": state,
                "seconds": 61.5,
                "tools": {"chromatic_rom_build": 1},
                "tool_errors": 1,
                "error": error,
                "game": {
                    "folder": str(game) if made else None,
                    "title": "Bolt" if made else None,
                    "rom": str(game / "build" / "game.gbc") if made else None,
                },
            },
        )

    def run_of(self, folder) -> dict:
        return next(run for run in results.view(self.id)["runs"] if run["folder"] == folder)

    def code(self, call, *args) -> str:
        with self.assertRaises(store.StoreError) as raised:
            call(*args)
        return raised.exception.code

    def events(self, folder, *calls):
        for at, tool, status in calls:
            batches.append_event(self.id, folder, {"at": at, "tool": tool, "status": status, "seconds": 0.5})

    def test_a_rating_is_kept_changed_and_taken_away(self):
        self.end(self.first)
        self.assertIsNone(self.run_of(self.first)["rating"])
        self.assertEqual(results.rate(self.id, self.first, 4), {"rating": 4})
        self.assertEqual((self.run_of(self.first)["rating"], self.run_of(self.second)["rating"]), (4, None))
        results.rate(self.id, self.first, 2)
        self.assertEqual(self.run_of(self.first)["rating"], 2)
        results.rate(self.id, self.first, None)
        results.rate(self.id, self.first, None)  # none to take away: the same answer
        self.assertIsNone(self.run_of(self.first)["rating"])

    def test_only_one_to_five_stars_of_a_run_of_the_batch_are_a_rating(self):
        for value in (0, 6, True, "3", 2.0):
            with self.subTest(value=value):
                self.assertEqual(self.code(results.rate, self.id, self.first, value), "INVALID_ARGUMENTS")
        self.assertEqual(self.code(results.rate, self.id, "../" + self.first, 3), "BATCH_UNKNOWN")
        self.assertEqual(self.code(results.rate, self.id, "09-nobody", 3), "BATCH_UNKNOWN")
        self.assertFalse((self.home / "benchmark" / "batch" / self.id / "09-nobody").exists())
        self.end(self.first)
        (self.home / "benchmark" / "batch" / self.id / self.first / batches.RATING).write_text('{"stars": 9}')
        self.assertIsNone(self.run_of(self.first)["rating"])

    def test_a_runs_chat_is_named_only_once_the_run_is_settled(self):
        batches.write_run(self.id, self.first, batches.RUN, {"version": 1, "session": "s1", "started": 100.0})
        self.assertIsNone(self.run_of(self.first)["chat"])
        self.end(self.first)
        self.assertEqual(self.run_of(self.first)["chat"], "s1")
        with mock.patch.object(results, "_unsettled", return_value={(self.id, self.first)}):
            self.assertIsNone(self.run_of(self.first)["chat"])

    def test_calls_of_one_tool_in_a_row_are_one_step(self):
        self.end(self.first)
        self.events(
            self.first,
            (104.0, "write_file", "ok"),
            (110.0, "write_file", "error"),
            (130.0, "chromatic_rom_build", "ok"),
            (131.0, "write_file", ""),
        )
        batches.append_event(self.id, self.first, {"at": 140.0, "status": "ok"})  # names no tool: not a step
        self.assertEqual(
            report.timeline(self.id, self.first),
            {
                "steps": [
                    {"at": 4.0, "tool": "write_file", "calls": 2, "errors": 1, "seconds": 1.0},
                    {"at": 30.0, "tool": "chromatic_rom_build", "calls": 1, "errors": 0, "seconds": 0.5},
                    {"at": 31.0, "tool": "write_file", "calls": 1, "errors": 0, "seconds": 0.5},
                ],
                "more": 0,
                "errors": {"write_file": 1},
            },
        )
        self.assertEqual(report.timeline(self.id, self.second), {"steps": [], "more": 0, "errors": {}})
        self.assertEqual(self.code(report.timeline, self.id, "09-nobody"), "BATCH_UNKNOWN")

    def test_a_long_run_answers_its_first_steps_and_counts_the_rest(self):
        self.end(self.first)
        self.events(self.first, *((100.0 + n, f"tool_{n % 2}", "error") for n in range(6)))
        with mock.patch.object(report, "MAX_STEPS", 4):
            told = report.timeline(self.id, self.first)
        self.assertEqual((len(told["steps"]), told["more"], told["errors"]), (4, 2, {"tool_0": 3, "tool_1": 3}))

    def test_batches_are_read_side_by_side_in_the_order_asked(self):
        self.end(self.first)
        other = batches.create("b" * 16, {"name": "Bolt", "text": "Make a game."}, [OPUS], "high", 300)["id"]
        told = report.compare([other, self.id])
        self.assertEqual([batch["id"] for batch in told["batches"]], [other, self.id])
        self.assertEqual(told["batches"][1], results.view(self.id))
        for ids in ([self.id], [self.id, self.id], "both", [self.id, 5], [self.id] * (report.MAX_COMPARED + 1), None):
            with self.subTest(ids=ids):
                self.assertEqual(self.code(report.compare, ids), "INVALID_ARGUMENTS")
        self.assertEqual(self.code(report.compare, [self.id, "2000-01-01-0000-00"]), "BATCH_UNKNOWN")

    def test_the_export_is_one_file_in_the_batch_that_names_no_folder_of_this_computer(self):
        self.end(self.first)
        error = (
            f"No such file: {Path.home()}/art/hero.png (or '/mnt/My Art/hero.png', file:///Volumes/Client%20X/hero.png)"
        )
        self.end(self.second, made=False, state="failed", error=error)
        self.events(self.first, (104.0, "write_file", "error"))
        results.rate(self.id, self.first, 5)
        with mock.patch.object(results, "view", wraps=results.view) as read:
            path = Path(report.export(self.id)["path"])
        self.assertEqual(read.call_count, 1)  # the batch is read once, however many runs it has
        self.assertEqual(path, Path(os.path.realpath(self.home)) / "benchmark" / "batch" / self.id / "export.json")
        text = path.read_text()
        data = json.loads(text)
        self.assertNotIn(str(self.home), text)
        self.assertNotIn(str(Path.home()), text)
        self.assertEqual(data["runs"][1]["result"]["error"], "No such file: …/hero.png (or '…/hero.png', …/hero.png)")
        self.assertNotIn("game", data["runs"][0]["result"])
        self.assertNotIn("s1", json.dumps([run.get("chat") for run in data["runs"]]))
        self.assertEqual(
            (data["version"], data["hermretro"], data["id"], data["prompt"]["text"], data["effort"], data["turns"]),
            (1, paths.PLUGIN_VERSION, self.id, "Make a game.", "high", 300),
        )
        first, second = data["runs"]
        self.assertEqual(
            (first["provider"], first["model"], first["rating"], first["game"], first["errors"]),
            (OPUS["provider"], OPUS["model"], 5, {"title": "Bolt", "made": True}, {"write_file": 1}),
        )
        self.assertEqual(first["steps"], [{"at": 4.0, "tool": "write_file", "calls": 1, "errors": 1, "seconds": 0.5}])
        self.assertEqual((first["result"]["seconds"], first["result"]["builds"]), (61.5, 1))
        self.assertEqual(
            (second["state"], second["rating"], second["game"]), ("failed", None, {"title": None, "made": False})
        )
        # Written again, it replaces itself; and it is not one of the batch's runs.
        report.export(self.id)
        self.assertEqual(len(results.view(self.id)["runs"]), 2)

    def test_a_prompt_that_names_a_file_of_the_user_is_exported_without_their_home(self):
        text = (
            f"Use {self.home}/art/hero.png and {Path.home()}/notes.txt, /Volumes/Art/boss.png too, in a 160/144 view"
            " and/or see https://example.com/a/b.png, '/Volumes/Client Assets/sky.png' and"
            ' "/mnt/My Art/sea.png", file:///Volumes/Art/moon.png.'
        )
        other = batches.create("c" * 16, {"name": None, "text": text}, [OPUS], "high", 300)["id"]
        data = json.loads(Path(report.export(other)["path"]).read_text())
        self.assertEqual(
            data["prompt"]["text"],
            "Use …/hero.png and ~/notes.txt, …/boss.png too, in a 160/144 view"
            " and/or see https://example.com/a/b.png, '…/sky.png' and"
            ' "…/sea.png", …/moon.png.',
        )
        for word in ("Volumes", "Client", "My Art", "/mnt", "/art/"):
            self.assertNotIn(word, data["prompt"]["text"])
        self.assertEqual(
            (data["prompt"]["text"].count("…/"), "file:" in data["prompt"]["text"]),
            (5, False),
        )
        self.assertEqual(batches.read(other)["prompt"]["text"], text)  # the batch itself is as it was

    def test_a_runs_game_is_kept_once_as_one_of_the_users_games(self):
        self.end(self.first)
        self.assertFalse(self.run_of(self.first)["kept"])
        game = results.keep(self.id, self.first)["game"]
        entry = library.Registry(paths.library_dir()).get(game)
        root = Path(entry["projectRoot"])
        self.assertEqual((root.parent, root.name), (Path(os.path.realpath(paths.games_dir())), "Bolt"))
        self.assertEqual(
            (root / "build" / "game.gbc").read_bytes(), (self.game(self.first) / "build" / "game.gbc").read_bytes()
        )
        self.assertEqual((self.run_of(self.first)["kept"], self.run_of(self.second)["kept"]), (True, False))
        self.assertEqual(self.code(results.keep, self.id, self.first), "ALREADY_KEPT")
        self.assertEqual(sorted(name for name in os.listdir(root.parent) if not name.startswith(".")), ["Bolt"])

    def test_a_keep_that_could_not_note_its_copy_is_finished_by_asking_again(self):
        self.end(self.first)
        # A project that came with no game id: each copy of it would be given a new one.
        game = json.loads((self.game(self.first) / "game.json").read_text())
        (self.game(self.first) / "game.json").write_text(json.dumps({**game, "id": None}))
        with mock.patch.object(batches, "note_kept", side_effect=store.StoreError("STATE_UNAVAILABLE", "full")):
            self.assertEqual(self.code(results.keep, self.id, self.first), "STATE_UNAVAILABLE")
        self.assertFalse(self.run_of(self.first)["kept"])
        game = results.keep(self.id, self.first)["game"]
        self.assertTrue(self.run_of(self.first)["kept"])
        games = Path(os.path.realpath(paths.games_dir()))
        self.assertEqual(sorted(name for name in os.listdir(games) if not name.startswith(".")), ["Bolt"])
        self.assertEqual(library.Registry(paths.library_dir()).get(game)["projectRoot"], str(games / "Bolt"))

    def test_two_runs_whose_games_share_a_game_id_are_not_each_others_copies(self):
        self.end(self.first)
        self.end(self.second)  # the same card id: both models started from one published project
        results.keep(self.id, self.first)
        self.assertEqual(self.code(results.keep, self.id, self.second), "ALREADY_KEPT")
        self.assertEqual((self.run_of(self.first)["kept"], self.run_of(self.second)["kept"]), (True, False))

    def test_another_runs_copy_in_a_deleted_copys_folder_is_not_this_runs_copy(self):
        self.end(self.first)
        self.end(self.second)  # the same title and game id
        game = results.keep(self.id, self.first)["game"]
        registry = library.Registry(paths.library_dir())
        root = Path(registry.get(game)["projectRoot"])
        shutil.rmtree(root)  # the owner deletes the copy
        registry.remove(game)
        # The second run's copy takes the freed folder, and with it the same library id.
        self.assertEqual(results.keep(self.id, self.second)["game"], game)
        self.assertEqual((self.run_of(self.first)["kept"], self.run_of(self.second)["kept"]), (False, True))

    def test_a_run_with_no_settled_game_has_nothing_to_keep(self):
        self.end(self.second, made=False, state="failed")
        self.assertEqual(self.code(results.keep, self.id, self.second), "NO_GAME")
        self.end(self.first)
        with mock.patch.object(results, "_unsettled", return_value={(self.id, self.first)}):
            self.assertEqual(self.code(results.keep, self.id, self.first), "NO_GAME")
        self.assertEqual(self.code(results.keep, self.id, "09-nobody"), "BATCH_UNKNOWN")
        self.assertFalse(paths.games_dir().exists() and any(paths.games_dir().iterdir()))

    def test_a_refusal_of_the_library_is_the_answer(self):
        self.end(self.first)
        (self.game(self.first) / "notes.txt").symlink_to(self.home / "benchmark")
        self.assertEqual(self.code(results.keep, self.id, self.first), "NOT_PLAIN")
        self.assertFalse(self.run_of(self.first)["kept"])


if __name__ == "__main__":
    unittest.main()
