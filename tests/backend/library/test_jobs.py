"""Jobs (backend/library/jobs.py): one admission per request id, the RPC's context carried to the job's thread, how a
failure ends a job, what the page is told, and which job a game shows.

Run alone: python -m unittest tests.backend.library.test_jobs
"""

import contextlib
import contextvars
import errno
import sys
import threading
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import jobs  # noqa: E402 - the repository root goes on sys.path first
from backend.library.installs import InstallError  # noqa: E402

PROFILE = contextvars.ContextVar("profile", default="none")


def settle():
    """Wait for every job thread started so far."""
    for thread in threading.enumerate():
        if thread.name == "hermretro-job":
            thread.join()


class Jobs(unittest.TestCase):
    def setUp(self):
        self.enterContext(mock.patch.dict(jobs._jobs, clear=True))

    def start(self, request="request-1", intent=None, run=lambda job: {"ok": True}, **options):
        return jobs.start(request, intent or {"kind": "update", "game": "g1"}, run, **options)

    def test_one_admission_per_request_id(self):
        runs = []
        first = self.start(run=lambda job: runs.append(1) or {"ok": True})
        again = self.start()  # a retry after a lost answer
        settle()
        self.assertEqual((first["id"], again["id"], runs), ("request-1", "request-1", [1]))
        self.assertEqual(self.start()["result"], {"ok": True})  # ended: answered with its result
        with self.assertRaises(jobs.JobError) as reused:
            self.start(intent={"kind": "go_back", "game": "g1"})
        self.assertEqual(reused.exception.code, "REQUEST_REUSED")

    def test_a_precondition_refused_records_nothing_and_is_asked_only_of_a_new_job(self):
        refuse = mock.Mock(side_effect=InstallError("NO_GAME", "gone"))
        with self.assertRaises(InstallError):
            self.start(check=refuse)
        self.assertEqual(jobs.status(), [])
        self.start()
        settle()
        self.start(check=refuse)  # the same job again: answered, not checked again
        refuse.assert_called_once()

    def test_the_job_runs_in_the_rpcs_context(self):
        seen = []
        PROFILE.set("hermretro")
        self.start(run=lambda job: seen.append(PROFILE.get()) or {})
        settle()
        self.assertEqual(seen, ["hermretro"])

    def test_how_each_failure_ends_a_job(self):
        cases = {
            "expected": (
                InstallError("GAME_BUSY", "open", kept="/x"),
                {"ok": False, "code": "GAME_BUSY", "error": "open", "kept": "/x"},
            ),
            "disk": (
                OSError(errno.ENOSPC, "No space left on device"),
                {"ok": False, "code": "IO_ERROR", "error": "No space left on device"},
            ),
            "bug": (KeyError("x"), {"ok": False, "code": "INTERNAL", "error": "KeyError: 'x'"}),
        }
        for index, (name, (error, expected)) in enumerate(cases.items()):
            with (
                self.subTest(name),
                self.assertLogs(jobs.logger, "ERROR") if name == "bug" else contextlib.nullcontext(),
            ):

                def run(job, error=error):
                    raise error

                self.start(f"request-{index}", run=run)
                settle()
                [record] = jobs.status({f"request-{index}"})
                self.assertEqual((record["state"], record["error"]), ("failed", expected))

    def test_a_choice_ends_the_job_with_what_it_is_bound_to(self):
        self.start(run=lambda job: {"needsChoice": True, "choices": ["keep_mine"], "expect": {"commit": "c"}})
        settle()
        [record] = jobs.status()
        self.assertEqual(
            (record["state"], record["choices"], record["expect"]), ("needsChoice", ["keep_mine"], {"commit": "c"})
        )

    def test_each_step_and_the_end_are_told_to_the_page(self):
        told = []

        def run(job):
            job.step("fetching")
            return {"ok": True}

        self.start(
            run=run,
            title="Space Game",
            broadcast=lambda event, payload: told.append((event, payload["state"], payload["step"])),
        )
        settle()
        self.assertEqual(told, [("job", "running", "fetching"), ("job", "succeeded", None)])
        self.assertEqual(jobs.status()[0]["title"], "Space Game")

    def test_a_game_shows_its_running_job_before_a_newer_refusal(self):
        release, refused = threading.Event(), threading.Event()

        def refuse(job):
            raise InstallError("GAME_BUSY", "busy")

        def ended(_event, payload):
            if payload["state"] == "failed":
                refused.set()

        self.start("running-1", run=lambda job: release.wait(5) and {})
        self.start("failed-1", intent={"kind": "go_back", "game": "g1"}, run=refuse, broadcast=ended)
        self.assertTrue(refused.wait(5))
        self.assertEqual(jobs.for_games()["g1"]["id"], "running-1")
        release.set()
        settle()
        self.assertEqual(jobs.for_games()["g1"]["id"], "failed-1")  # both ended: the newest

    def test_only_the_newest_ended_jobs_are_kept(self):
        with mock.patch.object(jobs, "MAX_ENDED", 2):
            for index in range(4):
                self.start(f"request-{index}", intent={"kind": "update", "game": f"g{index}"})
                settle()
        self.assertEqual([record["id"] for record in jobs.status()], ["request-3", "request-2"])


if __name__ == "__main__":
    unittest.main()
