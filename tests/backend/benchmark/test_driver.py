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
from tests.support import isolated_home  # noqa: E402

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
SOL = {"provider": "openai-codex", "model": "gpt-6.1-sol"}
DONE = {
    "status": "terminal",
    "outcome": "completed",
    "result": {
        "completed": True,
        "turn_exit_reason": "text_response(finish_reason=stop)",
        "model": "claude-opus-5-5",
        "provider": "anthropic",
        "input_tokens": 1200,
        "output_tokens": 340,
        "cache_read_tokens": 900,
        "api_calls": 7,
        "estimated_cost_usd": 0.42,
        "cost_status": "estimated",
        "messages": [{"role": "user", "content": "Make a game."}, {"role": "assistant", "content": "Done."}],
    },
}


class Gateway:
    """Hermes's gateway as the driver asks for it: each started chat answers the next of ``receipts`` (a list per
    run, the last one repeated), and a cancel makes the chat end interrupted."""

    def __init__(self, *receipts):
        self.receipts = [list(run) for run in receipts]
        self.started, self.cancelled, self.seen = [], [], []
        self.asked = 0
        self.on_created = lambda _session: None
        self.unreachable = set()

    def start(self, *, created, **launch):
        self.asked += 1
        number = self.asked
        if number in self.unreachable:
            raise driver.GatewayError("the gateway is away")
        session = f"session-{number}"
        self.on_created(session)
        created(session)  # may raise: nothing is submitted then
        self.started.append({**launch, "session": session})
        return {"session": session, "admission": f"admission-{number}"}

    def receipt(self, session, admission):
        number = int(session.rsplit("-", 1)[1])
        self.seen.append(session)
        if (session, admission) in self.cancelled:
            return {"status": "terminal", "outcome": "interrupted", "result": {"interrupted": True}}
        answers = self.receipts[number - 1]
        return answers.pop(0) if len(answers) > 1 else answers[0]

    def cancel(self, session, admission):
        self.cancelled.append((session, admission))
        return {"status": "terminal", "outcome": "interrupted"}


class DriverCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.events = []

    def batch(self, *models, turns=300):
        self.lock = batches.take_run_lock()
        made = batches.create("a" * 16, {"name": "Bolt", "text": "Make a game."}, list(models), "high", turns)
        batches.set_active(made["id"])
        return made["id"]

    def drive(self, batch, gateway):
        driver.drive(batch, self.lock, gateway, self.events.append, pause=lambda _seconds: None)
        return batches.detail(batch)

    def file(self, batch, folder, name):
        return self.home / "benchmark" / "batch" / batch / folder / name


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
        compacted = {
            "status": "terminal",
            "outcome": "completed",
            "result": {"completed": True, "compacted_in_place": True, "messages": []},
        }
        batch = self.batch(OPUS)
        done = self.drive(batch, Gateway([compacted]))
        transcript = json.loads(
            self.file(batch, done["runs"][0]["folder"], "transcript.json").read_text(encoding="utf-8")
        )
        self.assertTrue(transcript["partial"])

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

    def test_a_second_batch_is_refused_while_one_is_driven(self):
        held = batches.take_run_lock()
        self.addCleanup(__import__("os").close, held)
        with self.assertRaises(store.StoreError) as refused:
            driver.start(
                "c" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300, Gateway([DONE]), self.events.append
            )
        self.assertEqual((refused.exception.code, batches.listing()), ("BATCH_RUNNING", []))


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
        driver.recover_locked(gateway, pause=lambda _seconds: None)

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
        self.recover(gateway)
        self.assertEqual(batches.read(batch)["state"], "running")
        self.assertIsNotNone(sessions.session_of(["session-1"]))

    def test_with_hermes_away_the_batch_is_left_as_it_is(self):
        batch = self.abandoned(OPUS)
        gateway = Gateway([DONE])

        def away(*_ids):
            raise driver.GatewayError("away")

        gateway.receipt = away
        self.recover(gateway)
        self.assertEqual(batches.read(batch)["state"], "running")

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
