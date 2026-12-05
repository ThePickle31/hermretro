"""Driving a batch (backend/benchmark/driver.py) with a stand-in for Hermes's gateway: each run's session is on record
before its prompt is submitted, a stop submits nothing more and cancels what runs, and what Hermes did not report is
never written as zero."""

import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import batches, driver, sessions, store  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.benchmark.driving import DONE, OPUS, SOL, DriverCase, Gateway  # noqa: E402


class ABatch(DriverCase):
    def test_each_model_runs_in_order_and_everything_is_kept_in_its_folder(self):
        gateway = Gateway([{"status": "started"}, DONE], [DONE])
        batch = self.batch(OPUS, SOL)
        done = self.drive(batch, gateway)
        self.assertEqual(
            (done["state"], [run["state"] for run in done["runs"]]), ("finished", ["finished", "finished"])
        )
        self.assertEqual(
            [run["folder"] for run in done["runs"]], ["01-claude-sub-claude-opus-5-5-1m", "02-openai-codex-gpt-6-1-sol"]
        )
        self.assertEqual(
            [
                (chat["model"], chat["provider"], chat["reasoning"], chat["max_turns"], chat["text"])
                for chat in gateway.started
            ],
            [
                (OPUS["model"], OPUS["provider"], "high", 300, "Make a game."),
                (SOL["model"], SOL["provider"], "high", 300, "Make a game."),
            ],
        )
        first = done["runs"][0]
        self.assertEqual((first["run"]["session"], first["run"]["admission"]), ("session-1", "admission-1"))
        self.assertEqual((first["run"]["provider"], first["run"]["model"]), (OPUS["provider"], OPUS["model"]))
        result = first["result"]
        self.assertEqual(
            (
                result["recorded"],
                result["ending"],
                result["model"],
                result["provider"],
                result["calls"],
                result["cost"],
            ),
            (
                True,
                "text_response(finish_reason=stop)",
                "claude-opus-5-5",
                "anthropic",
                7,
                {"usd": 0.42, "status": "estimated"},
            ),
        )
        self.assertEqual(
            result["tokens"], {"input": 1200, "output": 340, "cache_read": 900, "cache_write": None, "reasoning": None}
        )
        folder = first["folder"]
        self.assertEqual(self.file(batch, folder, "prompt.txt").read_text(encoding="utf-8"), "Make a game.")
        transcript = json.loads(self.file(batch, folder, "transcript.json").read_text(encoding="utf-8"))
        self.assertEqual((transcript["partial"], len(transcript["messages"])), (False, 2))
        self.assertEqual(self.file(batch, folder, "result.json").stat().st_mode & 0o777, 0o600)
        self.assertEqual(self.events[-1], {"batch": batch, "place": None, "state": "finished"})

    def test_a_session_is_on_record_and_under_the_rules_before_its_prompt_is_submitted(self):
        gateway = Gateway([DONE])
        batch = self.batch(OPUS)
        seen = {}

        def before_submit(session):
            seen["submitted"] = list(gateway.started)

        original = gateway.start

        def start(*, created, **launch):
            def checked(session):
                created(session)
                seen["run"] = json.loads(self.file(batch, "01-claude-sub-claude-opus-5-5-1m", "run.json").read_text())
                seen["session"] = sessions.session_of([session])
                before_submit(session)

            return original(created=checked, **launch)

        gateway.start = start
        self.drive(batch, gateway)
        self.assertEqual((seen["run"]["session"], seen["run"]["admission"], seen["submitted"]), ("session-1", None, []))
        self.assertEqual((seen["session"].batch, seen["session"].folder), (batch, "01-claude-sub-claude-opus-5-5-1m"))

    def test_when_the_batch_ends_its_sessions_are_no_longer_a_benchmarks_and_the_lock_is_free(self):
        batch = self.batch(OPUS)
        self.drive(batch, Gateway([DONE]))
        self.assertIsNone(sessions.session_of(["session-1"]))
        self.assertFalse((self.home / "benchmark" / "active.json").exists())
        again = batches.take_run_lock()
        self.assertIsNotNone(again)

    def test_a_run_that_fails_does_not_stop_the_batch(self):
        failed = {"status": "terminal", "outcome": "failed", "result": {"failed": True, "error": "AuthError: no key"}}
        done = self.drive(self.batch(OPUS, SOL), Gateway([failed], [DONE]))
        self.assertEqual([run["state"] for run in done["runs"]], ["failed", "finished"])
        self.assertEqual(done["runs"][0]["result"]["error"], "AuthError: no key")
        self.assertEqual(done["state"], "finished")

    def test_a_turn_that_ran_out_of_turns_failed(self):
        out = {
            "status": "terminal",
            "outcome": "completed",
            "result": {"completed": False, "turn_exit_reason": "max_iterations_reached(300/300)"},
        }
        done = self.drive(self.batch(OPUS), Gateway([out]))
        self.assertEqual(
            (done["runs"][0]["state"], done["runs"][0]["result"]["ending"]),
            ("failed", "max_iterations_reached(300/300)"),
        )

    def test_a_chat_hermes_could_not_start_is_a_failed_run_and_the_next_one_runs(self):
        gateway = Gateway([DONE], [DONE])
        gateway.unreachable = {1}
        done = self.drive(self.batch(OPUS, SOL), gateway)
        self.assertEqual([run["state"] for run in done["runs"]], ["failed", "finished"])
        first = done["runs"][0]["result"]
        self.assertEqual(
            (first["recorded"], first["error"], first["calls"], first["cost"]["usd"]),
            (False, "the gateway is away", None, None),
        )

    def test_what_hermes_did_not_report_is_none_not_zero(self):
        done = self.drive(self.batch(OPUS), Gateway([{"status": "terminal", "outcome": "completed"}]))
        result = done["runs"][0]["result"]
        self.assertEqual(
            (result["recorded"], result["calls"], result["tokens"]["input"], result["cost"]),
            (False, None, None, {"usd": None, "status": None}),
        )
        self.assertFalse(self.file(done["id"], done["runs"][0]["folder"], "transcript.json").exists())

    def test_a_compacted_chats_transcript_is_marked_partial(self):
        for mark in ({"compacted_in_place": True}, {"_compressed": True}, {"_messages_are_turn_suffix": False}):
            compacted = {"status": "terminal", "outcome": "completed", "result": {"completed": True, **mark}}
            batch = self.batch(OPUS)
            done = self.drive(batch, Gateway([compacted]))
            transcript = json.loads(
                self.file(batch, done["runs"][0]["folder"], "transcript.json").read_text(encoding="utf-8")
            )
            self.assertTrue(transcript["partial"], mark)

    def test_a_turn_served_by_hermes_fallback_is_not_a_run_of_the_model_asked_for(self):
        gateway = Gateway([DONE], [DONE])
        gateway.fallback_pairs = [{"provider": "Claude", "model": "Claude-Opus-5-5"}]  # an alias of the provider
        asked_for_it = {"provider": "anthropic", "model": "claude-opus-5-5"}
        done = self.drive(self.batch(SOL, asked_for_it), gateway)
        self.assertEqual([run["state"] for run in done["runs"]], ["failed", "finished"])
        result = done["runs"][0]["result"]
        self.assertIn("fallback model (anthropic: claude-opus-5-5)", result["error"])
        self.assertEqual((result["model"], result["cost"]["usd"]), ("claude-opus-5-5", 0.42))  # still what it cost


class Stopping(DriverCase):
    def test_stop_cancels_the_running_chat_and_starts_no_other(self):
        gateway = Gateway([{"status": "started"}], [DONE])
        batch = self.batch(OPUS, SOL)
        asked = []

        def receipt(session, admission):
            if not asked:
                asked.append(driver.stop(batch, gateway)["state"])
            return Gateway.receipt(gateway, session, admission)

        gateway.receipt = receipt
        done = self.drive(batch, gateway)
        self.assertEqual(gateway.cancelled, [("session-1", "admission-1")])
        self.assertEqual(asked, ["running"])  # not stopped until Hermes says the turn ended
        self.assertEqual((done["state"], [run["state"] for run in done["runs"]]), ("stopped", ["stopped", "not_run"]))
        self.assertEqual(len(gateway.started), 1)

    def test_a_stop_asked_while_the_prompt_was_being_submitted_is_carried_out_by_the_driver(self):
        gateway = Gateway([{"status": "started"}], [DONE])
        batch = self.batch(OPUS, SOL)
        original = gateway.start

        def start(**launch):
            ids = original(**launch)
            batches.update(batch, lambda body: body.update(stop=True))  # Stop found no admission to cancel
            return ids

        gateway.start = start
        done = self.drive(batch, gateway)
        self.assertEqual(gateway.cancelled, [("session-1", "admission-1")])
        self.assertEqual((done["state"], [run["state"] for run in done["runs"]]), ("stopped", ["stopped", "not_run"]))

    def test_a_cancel_that_did_not_reach_hermes_is_sent_again(self):
        gateway = Gateway([{"status": "started"}])
        batch = self.batch(OPUS)
        original_start, original_cancel = gateway.start, gateway.cancel
        failures = [driver.GatewayError("away"), driver.GatewayError("away")]

        def start(**launch):
            ids = original_start(**launch)
            batches.update(batch, lambda body: body.update(stop=True))
            return ids

        def cancel(session, admission):
            if failures:
                raise failures.pop()
            return original_cancel(session, admission)

        gateway.start, gateway.cancel = start, cancel
        done = self.drive(batch, gateway)
        self.assertEqual((failures, gateway.cancelled), ([], [("session-1", "admission-1")]))
        self.assertEqual(done["runs"][0]["state"], "stopped")

    def test_a_prompt_withdrawn_while_queued_is_stopped_not_failed(self):
        withdrawn = {"status": "terminal", "outcome": "cancelled"}
        batch = self.batch(OPUS)
        gateway = Gateway([withdrawn])
        original = gateway.start

        def start(**launch):
            ids = original(**launch)
            batches.update(batch, lambda body: body.update(stop=True))
            return ids

        gateway.start = start
        done = self.drive(batch, gateway)
        self.assertEqual((done["runs"][0]["state"], done["state"]), ("stopped", "stopped"))

    def test_a_stop_between_a_sessions_making_and_its_prompt_submits_nothing(self):
        gateway = Gateway([DONE])
        batch = self.batch(OPUS)
        gateway.on_created = lambda _session: batches.update(batch, lambda body: body.update(stop=True))
        done = self.drive(batch, gateway)
        self.assertEqual((gateway.started, done["runs"][0]["state"], done["state"]), ([], "not_run", "stopped"))

    def test_stopping_a_batch_that_ended_changes_nothing(self):
        gateway = Gateway([DONE])
        batch = self.batch(OPUS)
        self.drive(batch, gateway)
        self.assertEqual(driver.stop(batch, gateway)["state"], "finished")
        self.assertEqual((gateway.cancelled, batches.read(batch)["stop"]), ([], False))


class Starting(DriverCase):
    def start(self, gateway, request="b" * 16):
        batch = driver.start(
            request, {"name": None, "text": "Make a game."}, [OPUS], "high", 300, gateway, self.events.append
        )
        for thread in __import__("threading").enumerate():
            if thread.name == "hermretro-benchmark":
                thread.join(30)
        return batch

    def test_a_start_asked_twice_under_one_request_makes_one_batch(self):
        gateway = Gateway([DONE], [DONE])
        driver.POLL_SECONDS, kept = 0, driver.POLL_SECONDS
        self.addCleanup(setattr, driver, "POLL_SECONDS", kept)
        first = self.start(gateway)
        again = self.start(gateway)
        self.assertEqual((first["id"], len(gateway.started), len(batches.listing())), (again["id"], 1, 1))

    def test_an_earlier_start_asked_again_after_another_batch_ran_answers_its_own_batch(self):
        gateway = Gateway([DONE], [DONE], [DONE])
        driver.POLL_SECONDS, kept = 0, driver.POLL_SECONDS
        self.addCleanup(setattr, driver, "POLL_SECONDS", kept)
        first = self.start(gateway, "b" * 16)
        self.start(gateway, "c" * 16)
        with __import__("unittest").mock.patch.object(batches, "MAX_BATCHES", 1):  # past what the page lists
            self.assertEqual(len(batches.listing(most=batches.MAX_BATCHES)), 1)
            again = self.start(gateway, "b" * 16)
        self.assertEqual((again["id"], len(gateway.started), len(batches.listing())), (first["id"], 2, 2))

    def test_a_second_batch_is_refused_while_one_is_driven(self):
        held = batches.take_run_lock()
        self.addCleanup(__import__("os").close, held)
        with self.assertRaises(store.StoreError) as refused:
            driver.start(
                "c" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300, Gateway([DONE]), self.events.append
            )
        self.assertEqual((refused.exception.code, batches.listing()), ("BATCH_RUNNING", []))

    def test_a_start_read_from_before_a_reset_makes_no_batch(self):
        self.start(Gateway([DONE]))  # a store that was used
        before = store.store_id()
        with batches.paused():  # the factory reset: the store answers to another id from here on
            pass
        gateway = Gateway([DONE])
        with self.assertRaises(store.StoreError) as refused:
            driver.start(
                "c" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300, gateway, self.events.append, asked_of=before
            )
        self.assertEqual((refused.exception.code, len(batches.listing()), gateway.started), ("STORE_CHANGED", 1, []))
        again = batches.take_run_lock()  # the refusal let go of the lock
        self.assertIsNotNone(again)
        __import__("os").close(again)


if __name__ == "__main__":
    unittest.main()
