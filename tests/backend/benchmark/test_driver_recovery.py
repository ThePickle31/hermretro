"""A batch whose turn Hermes may still be running is never let go of (backend/benchmark/driver.py): a submit whose
answer was lost, receipts that stop coming, and a batch whose driver is gone, with a stand-in for the gateway."""

import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import batches, driver, sessions, store  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.benchmark.driving import DONE, OPUS, SOL, DriverCase, Gateway  # noqa: E402


class LostAnswers(DriverCase):
    """Hermes took a call and its answer never arrived, or it stopped answering: the turn is never let go of."""

    def test_a_submit_whose_answer_was_lost_is_asked_again_under_the_same_name(self):
        gateway = Gateway([DONE])
        gateway.lost, gateway.silent_submits = {1}, 2
        done = self.drive(self.batch(OPUS), gateway)
        run = done["runs"][0]
        self.assertEqual((run["state"], run["run"]["admission"]), ("finished", "admission-1"))
        self.assertEqual(set(gateway.resubmitted), {("session-1", gateway.started[0]["submission"], "Make a game.")})
        self.assertEqual(run["run"]["submission"], gateway.started[0]["submission"])

    def test_the_prompts_name_is_on_record_before_it_is_sent(self):
        gateway = Gateway([DONE])
        batch = self.batch(OPUS)
        seen = {}
        gateway.on_created = lambda _session: seen.update(
            json.loads(self.file(batch, "01-claude-sub-claude-opus-5-5-1m", "run.json").read_text())
        )
        self.drive(batch, gateway)
        self.assertRegex(seen["submission"], r"^[0-9a-f]{32}$")
        self.assertEqual(gateway.started[0]["submission"], seen["submission"])

    def test_a_retry_hermes_refuses_proves_nothing_about_the_first_submit(self):
        gateway = Gateway([DONE], [DONE])
        gateway.lost, gateway.refuses_submit = {1}, True  # a draining gateway refuses before it looks
        done = self.drive(self.batch(OPUS, SOL), gateway)
        self.assertEqual((done["state"], [run["state"] for run in done["runs"]]), ("running", ["running", "waiting"]))
        self.assertEqual(len(gateway.started), 1)
        self.assertIsNotNone(sessions.session_of(["session-1"]))

    def test_after_stop_a_lost_prompt_is_looked_for_and_never_submitted_again(self):
        for holds in (True, False):
            gateway = Gateway([{"status": "started"}])
            gateway.lost, gateway.holds = {1}, holds
            batch = self.batch(OPUS)
            original = gateway.start

            def start(original=original, batch=batch, **launch):
                try:
                    return original(**launch)
                finally:
                    batches.update(batch, lambda body: body.update(stop=True))

            gateway.start = start
            done = self.drive(batch, gateway)
            self.assertEqual(([run["state"] for run in done["runs"]], done["state"]), (["stopped"], "stopped"), holds)
            # Not there is believed only after it was looked for several times: a submit still being written shows.
            self.assertEqual((gateway.resubmitted, len(gateway.looked)), ([], 1 if holds else driver.ABSENT_LOOKS))
            self.assertEqual(gateway.cancelled, [("session-1", "admission-1")] if holds else [])
            # A prompt only looked for may still arrive: its chat stays under its run's rules after the batch.
            kept = sessions.session_of(["session-1"])
            self.assertEqual(
                None if holds else (kept.batch, kept.folder), None if holds else (batch, done["runs"][0]["folder"])
            )
            batches.hold_session("2001-01-01_00-00-00", "session-1", "01-x")  # the next round starts clean
            (self.home / "benchmark" / "held-sessions.json").unlink()

    def test_a_session_that_runs_a_turn_is_not_taken_for_one_without_the_prompt(self):
        gateway = Gateway([{"status": "started"}])
        gateway.lost, gateway.busy_looks = {1}, [True] * 10_000
        batch = self.batch(OPUS)
        original = gateway.start

        def start(**launch):
            try:
                return original(**launch)
            finally:
                batches.update(batch, lambda body: body.update(stop=True))

        gateway.start = start
        done = self.drive(batch, gateway)
        self.assertEqual((done["state"], done["runs"][0]["state"]), ("running", "running"))

    def test_a_prompt_whose_fate_is_never_learned_leaves_the_batch_running_under_the_rules(self):
        gateway = Gateway([DONE], [DONE])
        gateway.lost, gateway.silent_submits = {1}, 10_000
        batch = self.batch(OPUS, SOL)
        done = self.drive(batch, gateway)
        self.assertEqual((done["state"], [run["state"] for run in done["runs"]]), ("running", ["running", "waiting"]))
        self.assertEqual(len(gateway.started), 1)  # the next model is not started beside a turn that may run
        self.assertIsNotNone(sessions.session_of(["session-1"]))

        def away(*_ids):
            raise driver.GatewayError("away")

        gateway.reconcile = away  # recovery cannot learn it either
        with self.assertRaises(store.StoreError) as refused:
            driver.start("c" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300, gateway, self.events.append)
        self.assertEqual((refused.exception.code, len(batches.listing())), ("BATCH_RUNNING", 1))

    def test_receipts_that_stop_coming_leave_the_batch_running_under_the_rules(self):
        gateway = Gateway([DONE], [DONE])

        def away(*_ids):
            raise driver.GatewayError("away")

        gateway.receipt = away
        batch = self.batch(OPUS, SOL)
        done = self.drive(batch, gateway)
        self.assertEqual((done["state"], [run["state"] for run in done["runs"]]), ("running", ["running", "waiting"]))
        self.assertIsNotNone(sessions.session_of(["session-1"]))
        self.assertIsNone(done["runs"][0]["result"])
        # Hermes answers again: the next read ends the batch from the receipt.
        del gateway.receipt
        lock = batches.take_run_lock()
        self.addCleanup(__import__("os").close, lock)
        self.assertTrue(driver.recover_locked(gateway, pause=lambda _seconds: None))
        done = batches.detail(batch)
        self.assertEqual(
            (done["state"], [run["state"] for run in done["runs"]]), ("interrupted", ["finished", "not_run"])
        )
        self.assertIsNone(sessions.session_of(["session-1"]))

    def test_the_tools_a_run_used_are_counted_from_its_events(self):
        gateway = Gateway([DONE])
        batch = self.batch(OPUS)
        folder = "01-claude-sub-claude-opus-5-5-1m"

        def calls(_session):
            batches.write_run(batch, folder, batches.RUN, {})
            for tool, status in (("chromatic_rom_build", "ok"), ("chromatic_rom_build", "error"), ("terminal", "ok")):
                batches.append_event(batch, folder, {"tool": tool, "status": status})

        gateway.on_created = calls
        result = self.drive(batch, gateway)["runs"][0]["result"]
        self.assertEqual((result["tools"], result["tool_errors"]), ({"chromatic_rom_build": 2, "terminal": 1}, 1))

    def test_hermes_losing_the_turn_ends_the_batch_interrupted(self):
        done = self.drive(self.batch(OPUS, SOL), Gateway([{"status": "unknown"}], [DONE]))
        self.assertEqual(
            (done["state"], [run["state"] for run in done["runs"]]), ("interrupted", ["interrupted", "not_run"])
        )


class Recovering(DriverCase):
    """A batch whose driver is gone (the gateway restarted): its files say running and nothing holds the lock."""

    def abandoned(self, *models):
        batch = self.batch(*models)
        __import__("os").close(self.lock)
        folder = batches.read(batch)["runs"][0]["folder"]
        batches.write_run(
            batch, folder, batches.RUN, {"session": "session-1", "admission": "admission-1", "started": 1.0}
        )
        batches.set_active(batch, "session-1", folder)
        batches.update(batch, lambda body: body["runs"][0].update(state="running"))
        return batch

    def recover(self, gateway):
        lock = batches.take_run_lock()
        self.addCleanup(__import__("os").close, lock)
        return driver.recover_locked(gateway, pause=lambda _seconds: None)

    def test_a_turn_still_running_is_cancelled_and_the_batch_ends_interrupted(self):
        batch = self.abandoned(OPUS, SOL)
        gateway = Gateway([{"status": "started"}])
        self.recover(gateway)
        done = batches.detail(batch)
        self.assertEqual(gateway.cancelled, [("session-1", "admission-1")])
        self.assertEqual(
            (done["state"], [run["state"] for run in done["runs"]]), ("interrupted", ["interrupted", "not_run"])
        )
        self.assertIsNone(sessions.session_of(["session-1"]))

    def test_a_turn_that_finished_meanwhile_keeps_its_result(self):
        batch = self.abandoned(OPUS)
        self.recover(Gateway([DONE]))
        done = batches.detail(batch)
        self.assertEqual(
            (done["runs"][0]["state"], done["runs"][0]["result"]["calls"], done["state"]),
            ("finished", 7, "interrupted"),
        )

    def test_a_turn_hermes_does_not_end_stays_running_and_under_the_rules(self):
        batch = self.abandoned(OPUS)
        gateway = Gateway([{"status": "started"}])
        gateway.cancel = lambda *_ids: {"status": "started"}
        self.assertFalse(self.recover(gateway))
        self.assertEqual(batches.read(batch)["state"], "running")
        self.assertIsNotNone(sessions.session_of(["session-1"]))

    def test_a_stop_hermes_confirmed_is_recovered_as_stopped(self):
        batch = self.abandoned(OPUS, SOL)
        batches.update(batch, lambda body: body.update(stop=True))
        interrupted = {"status": "terminal", "outcome": "interrupted", "result": {"interrupted": True}}
        self.assertTrue(self.recover(Gateway([interrupted])))
        done = batches.detail(batch)
        self.assertEqual((done["state"], [run["state"] for run in done["runs"]]), ("stopped", ["stopped", "not_run"]))

    def test_a_session_whose_prompt_was_never_heard_of_is_asked_about_and_ended(self):
        batch = self.abandoned(OPUS)
        folder = batches.read(batch)["runs"][0]["folder"]
        batches.write_run(
            batch, folder, batches.RUN, {"session": "session-1", "submission": "s" * 32, "admission": None}
        )
        gateway = Gateway([{"status": "queued"}])
        gateway.holds = True
        self.assertTrue(self.recover(gateway))
        self.assertEqual((gateway.resubmitted, gateway.looked), ([], [("session-1", "s" * 32)]))  # nothing submitted
        self.assertEqual(gateway.cancelled, [("session-1", "admission-1")])
        done = batches.detail(batch)
        self.assertEqual(
            (done["runs"][0]["state"], done["runs"][0]["run"]["admission"]), ("interrupted", "admission-1")
        )

    def test_with_hermes_away_the_batch_is_left_as_it_is(self):
        batch = self.abandoned(OPUS)
        gateway = Gateway([DONE])

        def away(*_ids):
            raise driver.GatewayError("away")

        gateway.receipt = away
        self.assertFalse(self.recover(gateway))
        self.assertEqual(batches.read(batch)["state"], "running")

    def test_a_session_hermes_holds_no_prompt_for_is_ended_without_a_cancel(self):
        batch = self.abandoned(OPUS)
        folder = batches.read(batch)["runs"][0]["folder"]
        batches.write_run(batch, folder, batches.RUN, {"session": "session-1", "submission": "s" * 32})
        gateway = Gateway([DONE])
        self.assertTrue(self.recover(gateway))
        done = batches.detail(batch)
        self.assertEqual((gateway.cancelled, done["runs"][0]["state"]), ([], "interrupted"))
        self.assertEqual((gateway.resubmitted, len(gateway.looked)), ([], driver.ABSENT_LOOKS))
        self.assertEqual(sessions.session_of(["session-1"]).batch, batch)  # still its run's chat, should it run late
        self.assertFalse(done["runs"][0]["result"]["recorded"])

    def test_a_run_with_a_result_file_is_what_that_file_says(self):
        batch = self.abandoned(OPUS)
        folder = batches.read(batch)["runs"][0]["folder"]
        batches.write_run(batch, folder, batches.RESULT, {"version": 1, "state": "finished"})
        self.assertEqual(batches.read(batch)["runs"][0]["state"], "finished")
        gateway = Gateway([{"status": "started"}])
        self.recover(gateway)
        self.assertEqual((gateway.cancelled, batches.read(batch)["runs"][0]["state"]), ([], "finished"))


if __name__ == "__main__":
    unittest.main()
