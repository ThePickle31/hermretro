"""The Benchmark page's RPCs (backend/benchmark/rpcs.py): the flag comes before the store, and the store's
refusals are answers, not errors."""

import os
import sys
import threading
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import batches, deletions, driver, rpcs, store  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402

CTX = SimpleNamespace(get_config=lambda _key, default=None: default, profile_name="hermretro")
FACTORIES = (
    rpcs.rpc_benchmark,
    rpcs.rpc_benchmark_prompt_save,
    rpcs.rpc_benchmark_prompt_delete,
    rpcs.rpc_benchmark_setup_save,
    rpcs.rpc_benchmark_lineup_save,
    rpcs.rpc_benchmark_lineup_delete,
    rpcs.rpc_benchmark_run_start,
    rpcs.rpc_benchmark_run_stop,
    rpcs.rpc_benchmark_runs,
    rpcs.rpc_benchmark_run,
    rpcs.rpc_benchmark_cover,
    rpcs.rpc_benchmark_play,
    rpcs.rpc_benchmark_rate,
    rpcs.rpc_benchmark_timeline,
    rpcs.rpc_benchmark_export,
    rpcs.rpc_benchmark_compare,
    rpcs.rpc_benchmark_keep,
    rpcs.rpc_benchmark_batch_delete,
)


class BenchmarkRpcs(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "benchmark"}))
        os.environ.pop("HERMRETRO_EVERY_PROFILE", None)  # a developer's override would make every profile the studio

    def test_with_the_flag_off_nothing_is_read_or_made(self):
        with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}), mock.patch.object(store, "read") as read:
            for factory in FACTORIES:
                answer = factory(CTX)({"store": store.store_id(), "name": "One", "text": "a"})
                self.assertEqual((answer["ok"], answer["code"]), (False, "FLAG_OFF"))
            read.assert_not_called()
        self.assertFalse((self.home / "benchmark").exists())

    def test_another_profile_reads_and_changes_nothing(self):
        store.save_setup(store.store_id(), {"prompt": None, "text": "the studio's words"})
        other = SimpleNamespace(get_config=CTX.get_config, profile_name="default")
        asked = store.store_id()
        with mock.patch.object(store, "open_folder") as opened:
            for factory in FACTORIES:
                answer = factory(other)({"store": asked, "name": "One", "text": "a"})
                self.assertEqual((answer["ok"], answer["code"]), (False, "NOT_STUDIO"))
            opened.assert_not_called()

    def test_a_prompt_is_saved_chosen_read_and_deleted(self):
        state = rpcs.rpc_benchmark(CTX)({})
        self.assertEqual(
            (state["ok"], state["prompts"], state["setup"]),
            (True, [], {"prompt": None, "text": "", "models": [], "effort": "high"}),
        )
        saved = rpcs.rpc_benchmark_prompt_save(CTX)({"store": state["store"], "name": "One", "text": "a"})
        self.assertEqual((saved["ok"], [p["name"] for p in saved["prompts"]]), (True, ["One"]))
        kept = rpcs.rpc_benchmark_setup_save(CTX)({"store": state["store"], "prompt": saved["prompt"], "text": "a!"})
        self.assertEqual(
            kept, {"ok": True, "setup": {"prompt": saved["prompt"], "text": "a!", "models": [], "effort": "high"}}
        )
        self.assertEqual(rpcs.rpc_benchmark(CTX)(None)["setup"], kept["setup"])
        gone = rpcs.rpc_benchmark_prompt_delete(CTX)({"store": state["store"], "id": saved["prompt"]})
        self.assertEqual(gone, {"ok": True, "prompts": []})

    def test_models_and_a_lineup_through_the_rpcs(self):
        state = rpcs.rpc_benchmark(CTX)({})
        pair = {"provider": "anthropic", "model": "claude-opus-5-5"}
        kept = rpcs.rpc_benchmark_setup_save(CTX)({"store": state["store"], "models": [pair], "effort": "max"})
        self.assertEqual((kept["setup"]["models"], kept["setup"]["effort"]), ([pair], "max"))
        # A page from before the models names the prompt alone: the models stay.
        older = rpcs.rpc_benchmark_setup_save(CTX)({"store": state["store"], "prompt": None, "text": "words"})
        self.assertEqual((older["setup"]["text"], older["setup"]["models"]), ("words", [pair]))
        saved = rpcs.rpc_benchmark_lineup_save(CTX)(
            {"store": state["store"], "id": None, "name": "One", "models": [pair]}
        )
        self.assertEqual((saved["ok"], rpcs.rpc_benchmark(CTX)({})["lineups"]), (True, saved["lineups"]))
        gone = rpcs.rpc_benchmark_lineup_delete(CTX)({"store": state["store"], "id": saved["lineup"]})
        self.assertEqual(gone, {"ok": True, "lineups": []})

    def test_refusals_are_answers_with_a_code(self):
        answer = rpcs.rpc_benchmark_setup_save(CTX)({"store": "elsewhere", "text": "a"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "STORE_CHANGED"))
        answer = rpcs.rpc_benchmark_prompt_save(CTX)("not params")
        self.assertEqual((answer["ok"], answer["code"]), (False, "STORE_CHANGED"))

    def test_a_disk_failure_is_an_answer_too(self):
        with mock.patch.object(store, "save_setup", side_effect=OSError("disk full")):
            answer = rpcs.rpc_benchmark_setup_save(CTX)({"store": store.store_id(), "text": "a"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "STATE_UNAVAILABLE"))


class RunRpcs(unittest.TestCase):
    """Run and Stop with the driver stood in for: what the page may ask, and how Hermes being away is answered."""

    ASK = {
        "request": "a" * 16,
        "prompt": {"name": None, "text": "Make a game."},
        "models": [{"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}],
        "effort": "high",
    }

    def setUp(self):
        self.home = isolated_home(self).home
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "benchmark"}))
        os.environ.pop("HERMRETRO_EVERY_PROFILE", None)
        self.started = []
        self.enterContext(mock.patch.object(driver, "start", lambda *args: self.started.append(args) or {"id": "b"}))

    def start(self, **change):
        return rpcs.rpc_benchmark_run_start(CTX)({"store": store.store_id(), **self.ASK, **change})

    def test_run_hands_the_driver_what_was_asked_and_the_default_turn_limit(self):
        answer = self.start()
        self.assertEqual((answer["ok"], answer["batch"]), (True, {"id": "b"}))
        (request, prompt, models, effort, turns, _gateway, _announce, asked_of) = self.started[0]
        self.assertEqual((request, prompt, models, effort, turns), ("a" * 16, *list(self.ASK.values())[1:], 300))
        self.assertEqual(asked_of, store.store_id())  # the driver refuses a store reset since, under its lock

    def test_a_batch_that_cannot_be_run_starts_nothing(self):
        many = [{"provider": "p", "model": f"m{number}"} for number in range(25)]
        for change in (
            {"request": "not an id"},
            {"request": None},
            {"prompt": "Make a game."},
            {"prompt": {"name": None, "text": "   "}},
            {"prompt": {"name": 7, "text": "a"}},
            {"models": []},
            {"models": many},
            {"models": [{"provider": "custom", "model": "local"}]},
            {"effort": "extreme"},
            {"turns": 0},
            {"turns": 2001},
            {"turns": True},
            {"turns": "300"},
        ):
            answer = self.start(**change)
            self.assertEqual((answer["ok"], answer.get("code")), (False, "INVALID_ARGUMENTS"), change)
        self.assertEqual(self.started, [])
        self.assertFalse((self.home / "benchmark" / "batch").exists())

    def test_another_stores_page_starts_nothing(self):
        answer = self.start(store="f" * 16)
        self.assertEqual((answer["ok"], self.started), (False, []))

    def test_hermes_being_away_is_an_answer(self):
        def away(*_args):
            raise driver.GatewayError("connection refused")

        with mock.patch.object(driver, "start", away), mock.patch.object(driver, "stop", away):
            started = self.start()
            stopped = rpcs.rpc_benchmark_run_stop(CTX)({"store": store.store_id(), "batch": "2026-01-01_00-00-00"})
        self.assertEqual((started["code"], stopped["code"]), ("HERMES_UNREACHABLE", "HERMES_UNREACHABLE"))
        self.assertNotIn("refused", started["error"])

    def test_the_batches_are_read_even_when_recovery_cannot_reach_hermes(self):
        made = batches.create("a" * 16, self.ASK["prompt"], self.ASK["models"], "high", 300)

        def away(_gateway):
            raise driver.GatewayError("connection refused")

        with mock.patch.object(driver, "recover", away):
            listed = rpcs.rpc_benchmark_runs(CTX)({"store": store.store_id()})
            one = rpcs.rpc_benchmark_run(CTX)({"store": store.store_id(), "batch": made["id"]})
            unknown = rpcs.rpc_benchmark_run(CTX)({"store": store.store_id(), "batch": "../" + made["id"]})
        self.assertEqual((listed["ok"], [batch["id"] for batch in listed["batches"]]), (True, [made["id"]]))
        self.assertEqual((one["ok"], one["batch"]["id"]), (True, made["id"]))
        self.assertEqual(unknown["code"], "BATCH_UNKNOWN")

    def test_only_the_history_ends_a_batch_its_driver_left(self):
        made = batches.create("a" * 16, self.ASK["prompt"], self.ASK["models"], "high", 300)
        with mock.patch.object(driver, "recover") as recover:
            rpcs.rpc_benchmark_run(CTX)({"store": store.store_id(), "batch": made["id"]})
            rpcs.rpc_benchmark_cover(CTX)({"store": store.store_id(), "batch": made["id"], "run": "01-x"})
            rpcs.rpc_benchmark_play(CTX)({"store": store.store_id(), "batch": made["id"], "run": "01-x"})
            recover.assert_not_called()  # one batch's results never wait on another batch's turn at Hermes
            rpcs.rpc_benchmark_runs(CTX)({"store": store.store_id()})
        recover.assert_called_once()

    def test_a_cover_is_asked_only_of_a_run_of_that_batch_and_reads_no_result(self):
        made = batches.create("a" * 16, self.ASK["prompt"], self.ASK["models"], "high", 300)
        ask = {"store": store.store_id(), "batch": made["id"]}
        with mock.patch.object(store, "read_json", wraps=store.read_json) as read:
            answer = rpcs.rpc_benchmark_cover(CTX)({**ask, "run": made["runs"][0]["folder"]})
        self.assertEqual((answer["ok"], answer["cover"]), (True, None))
        # Which store this is, then the batch's own record, each after the record of deleted batches.
        self.assertEqual(
            [call.args[1] for call in read.call_args_list],
            [store.GENERATION, deletions.RECORD, batches.BATCH, deletions.RECORD],
        )
        for run in ("09-other", "../" + made["runs"][0]["folder"], None):
            self.assertEqual(rpcs.rpc_benchmark_cover(CTX)({**ask, "run": run})["code"], "BATCH_UNKNOWN")

    def test_play_answers_for_a_run_of_that_batch_and_says_when_it_has_no_game(self):
        made = batches.create("a" * 16, self.ASK["prompt"], self.ASK["models"], "high", 300)
        ask = {"store": store.store_id(), "batch": made["id"]}
        answer = rpcs.rpc_benchmark_play(CTX)({**ask, "run": made["runs"][0]["folder"]})
        self.assertEqual(
            (answer["ok"], answer["code"], answer["error"]), (False, "NO_GAME", "This run has no game to play.")
        )
        for run in ("09-other", "../" + made["runs"][0]["folder"], None):
            self.assertEqual(rpcs.rpc_benchmark_play(CTX)({**ask, "run": run})["code"], "BATCH_UNKNOWN")
        self.assertEqual(rpcs.rpc_benchmark_play(CTX)({**ask, "store": "another"})["code"], "STORE_CHANGED")

    def test_delete_asks_hermes_of_the_chats_and_deletes_only_those_in_its_store(self):
        made = batches.create("a" * 16, self.ASK["prompt"], self.ASK["models"], "high", 300)
        batches.update(made["id"], lambda body: body.update(state="finished"))
        for run, session in zip(made["runs"], ("here", "gone"), strict=False):
            batches.write_run(made["id"], run["folder"], batches.RUN, {"session": session})
        ask = {"store": store.store_id(), "batches": [made["id"]]}
        self.enterContext(mock.patch.object(rpcs.hermes_api, "profile_dir", return_value=self.home))
        self.assertEqual(rpcs.rpc_benchmark_batch_delete(CTX)({**ask, "store": "another"})["code"], "STORE_CHANGED")
        (self.home / "state.db").touch()  # Hermes's store, read through chat_footprints below
        present, busy = {"here"}, {"here"}

        def footprints(_home, ids):
            return {
                chat: {"targets": [chat], "busy": chat in busy} if chat in present else {"absent": True} for chat in ids
            }

        def delete(_home, chat):
            present.discard(chat)

        self.enterContext(mock.patch.object(rpcs.hermes_api, "chat_footprints", side_effect=footprints))
        deleted = self.enterContext(mock.patch.object(rpcs.hermes_api, "delete_chat", side_effect=delete))
        self.enterContext(mock.patch.object(rpcs.hermes_api, "broadcast"))
        self.assertEqual(rpcs.rpc_benchmark_batch_delete(CTX)(ask)["code"], "CHATS_BUSY")
        busy.clear()
        answer = rpcs.rpc_benchmark_batch_delete(CTX)(ask)
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark-delete":
                thread.join(10)
        self.assertEqual(answer, {"ok": True, "deleted": [made["id"]]})
        self.assertEqual([call.args[1] for call in deleted.call_args_list], ["here"])  # never one Hermes lacks
        self.assertEqual(list((self.home / "benchmark" / "batch").iterdir()), [])

    def test_a_store_that_cannot_be_looked_at_proves_no_chat_gone(self):
        self.enterContext(mock.patch.object(rpcs.hermes_api, "profile_dir", return_value=self.home / "nowhere"))
        self.assertEqual(rpcs._Gateway().footprints(["a"]), {"a": {"absent": True}})
        with mock.patch.object(rpcs.os, "stat", side_effect=PermissionError):
            self.assertIsNone(rpcs._Gateway().footprints(["a"]))


if __name__ == "__main__":
    unittest.main()
