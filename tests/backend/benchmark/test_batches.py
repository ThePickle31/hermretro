"""A batch's files (backend/benchmark/batches.py): private, opened through no link, named only in the one form a
batch id has, and never rewritten when this version cannot read them."""

import json
import os
import sys
import unittest
import unittest.mock
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import batches, store  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}


class BatchFiles(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.batches = self.home / "benchmark" / "batch"

    def make(self, *models):
        return batches.create("a" * 16, {"name": None, "text": "Make a game."}, list(models or [OPUS]), "high", 300)

    def refused(self, code, call, *args):
        with self.assertRaises(store.StoreError) as raised:
            call(*args)
        self.assertEqual(raised.exception.code, code)

    def test_a_batch_is_a_private_folder_named_by_when_it_started_with_every_run_waiting(self):
        made = self.make(OPUS, {"provider": "openai-codex", "model": "gpt-6.1-sol"})
        self.assertRegex(made["id"], r"^\d{4}-\d\d-\d\d_\d\d-\d\d-\d\d$")
        folder = self.batches / made["id"]
        self.assertEqual(
            (folder.stat().st_mode & 0o777, (folder / "batch.json").stat().st_mode & 0o777), (0o700, 0o600)
        )
        self.assertEqual(
            [(run["place"], run["state"]) for run in batches.read(made["id"])["runs"]], [(1, "waiting"), (2, "waiting")]
        )

    def test_two_batches_started_in_one_second_get_folders_of_their_own(self):
        with unittest.mock.patch.object(batches.time, "time", return_value=1_800_000_000.0):
            first, second = self.make(), self.make()
        self.assertEqual(second["id"], first["id"] + "_2")
        self.assertEqual([batch["id"] for batch in batches.listing()], [second["id"], first["id"]])

    def test_a_long_pair_gets_a_short_folder_and_keeps_its_name_in_the_record(self):
        long = {"provider": "p" * 100, "model": "M/" * 100}
        run = self.make(long)["runs"][0]
        self.assertLessEqual(len(run["folder"].encode()), 63)
        self.assertRegex(run["folder"], batches.RUN_FOLDER)
        self.assertEqual((run["provider"], run["model"]), (long["provider"], long["model"]))

    def test_only_a_batch_id_names_a_batch(self):
        made = self.make()
        (self.batches / "notes").mkdir()
        for name in ("../batch/" + made["id"], made["id"] + "/..", "notes", "", None, made["id"] + "_1234"):
            self.refused("BATCH_UNKNOWN", batches.read, name)
        self.refused("BATCH_UNKNOWN", batches.read, "2001-01-01_00-00-00")
        self.assertIsNone(batches.read_run(made["id"], "../" + made["id"], batches.RUN))

    def test_a_link_in_a_batchs_place_is_not_followed(self):
        made = self.make()
        elsewhere = self.home / "elsewhere"
        (self.batches / made["id"]).rename(elsewhere)
        (self.batches / made["id"]).symlink_to(elsewhere)
        self.refused("STATE_UNAVAILABLE", batches.read, made["id"])
        self.assertEqual(batches.listing(), [])

    def test_a_batch_of_a_version_this_code_does_not_know_is_refused_and_not_rewritten(self):
        made = self.make()
        path = self.batches / made["id"] / "batch.json"
        newer = json.dumps({**made, "version": 2})
        path.write_text(newer, encoding="utf-8")
        self.refused("STATE_UNAVAILABLE", batches.read, made["id"])
        self.refused("STATE_UNAVAILABLE", batches.update, made["id"], lambda body: body.update(stop=True))
        self.assertEqual(path.read_text(encoding="utf-8"), newer)

    def test_a_runs_result_file_wins_over_the_batchs_own_line(self):
        made = self.make()
        folder = made["runs"][0]["folder"]
        batches.write_run(made["id"], folder, batches.RESULT, {"version": 1, "state": "failed"})
        self.assertEqual(batches.read(made["id"])["runs"][0]["state"], "failed")
        self.assertEqual(
            json.loads((self.batches / made["id"] / "batch.json").read_text())["runs"][0]["state"], "waiting"
        )

    def test_events_are_appended_whole_and_a_broken_line_is_skipped(self):
        made = self.make()
        folder = made["runs"][0]["folder"]
        batches.write_run(made["id"], folder, batches.RUN, {})
        batches.append_event(made["id"], folder, {"tool": "terminal", "status": "ok"})
        with (self.batches / made["id"] / folder / "events.jsonl").open("a", encoding="utf-8") as events:
            events.write('{"tool": "half')
        batches.append_event(made["id"], folder, {"tool": "x" * 5000})  # over a line's size: left out
        self.assertEqual(batches.events(made["id"], folder), [{"tool": "terminal", "status": "ok"}])
        self.assertEqual((self.batches / made["id"] / folder / "events.jsonl").stat().st_mode & 0o777, 0o600)

    def test_the_run_lock_is_held_by_one_at_a_time(self):
        first = batches.take_run_lock()
        self.assertIsNotNone(first)
        self.assertIsNone(batches.take_run_lock())
        os.close(first)
        second = batches.take_run_lock()
        self.assertIsNotNone(second)
        os.close(second)

    def test_the_sessions_of_the_batch_that_runs_are_named_until_it_ends(self):
        made = self.make()
        self.assertIsNone(batches.active())
        batches.set_active(made["id"])
        batches.set_active(made["id"], "session-1", made["runs"][0]["folder"])
        self.assertEqual(batches.active()["sessions"], {"session-1": made["runs"][0]["folder"]})
        batches.set_active("2001-01-01_00-00-00")  # another batch starts with none of them
        self.assertEqual(batches.active()["sessions"], {})
        batches.clear_active()
        self.assertIsNone(batches.active())

    def test_only_the_newest_held_sessions_are_kept(self):
        made = self.make()
        folder = made["runs"][0]["folder"]
        with unittest.mock.patch.object(batches, "MAX_HELD", 2):
            for name in ("one", "two", "three", "two"):
                batches.hold_session(made["id"], name, folder)
        self.assertEqual(batches.held(), {"three": [made["id"], folder], "two": [made["id"], folder]})
        self.assertEqual((self.home / "benchmark" / "held-sessions.json").stat().st_mode & 0o777, 0o600)


if __name__ == "__main__":
    unittest.main()
