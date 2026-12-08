import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "ci"))

import flake_gate  # noqa: E402 - tools/ci goes on sys.path first

BEATS = "import sys, time\nwhile True:\n    open(sys.argv[1], 'a').write('.')\n    time.sleep(0.05)\n"
HANGS = (
    f"import subprocess, sys, time\nsubprocess.Popen([sys.executable, '-c', {BEATS!r}, sys.argv[1]])\ntime.sleep(60)\n"
)
ISOLATED = ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null"]


def result(code: int, said: str = "") -> subprocess.CompletedProcess:
    return subprocess.CompletedProcess([], code, said, "")


class ChangedTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.repo = Path(temp.name)
        self.git("init", "--quiet")

    def git(self, *args: str) -> str:
        done = subprocess.run(["git", *ISOLATED, *args], cwd=self.repo, capture_output=True, text=True)
        self.assertEqual(done.returncode, 0, done.stderr)
        return done.stdout.strip()

    def commit(self, files: dict) -> str:
        for name, text in files.items():
            (self.repo / name).parent.mkdir(parents=True, exist_ok=True)
            (self.repo / name).write_text(text)
        self.git("add", "-A")
        self.git("commit", "--quiet", "-m", "change")
        return self.git("rev-parse", "HEAD")

    def test_added_and_edited_test_files_are_found_and_nothing_else(self):
        old = self.commit({"tests/a/test_kept.py": "", "tests/a/test_edited.py": "", "tests/a/test_gone.py": ""})
        (self.repo / "tests/a/test_gone.py").unlink()
        new = self.commit({"tests/a/test_edited.py": "1", "tests/page/new.test.mjs": "", "backend/x.py": ""})
        self.assertEqual(
            flake_gate.changed_tests(old, new, self.repo), ["tests/a/test_edited.py", "tests/page/new.test.mjs"]
        )

    def test_a_revision_the_checkout_lacks_ends_with_a_fix_line(self):
        self.commit({"tests/a/test_kept.py": ""})
        with self.assertRaises(SystemExit) as stopped:
            flake_gate.changed_tests("0" * 40, "HEAD", self.repo)
        self.assertIn("FIX: the checkout needs both revisions", str(stopped.exception))


class Commands(unittest.TestCase):
    MODULES = {"tests.repo.test_flake_gate"}

    def test_each_kind_of_test_file_runs_as_its_check_runs_it(self):
        unit = flake_gate.command("tests/repo/test_flake_gate.py", self.MODULES)
        self.assertEqual(unit, [sys.executable, "-B", "-m", "unittest", "tests.repo.test_flake_gate"])
        engine = flake_gate.command("tests/engine/worker/step.test.mjs", self.MODULES)
        self.assertEqual(engine[-1], "tests/engine/worker/step.test.mjs")
        self.assertIn("./tests/engine/register.mjs", engine)
        self.assertNotIn("tests/engine/**/*.test.mjs", engine)
        page = flake_gate.command("tests/page/format.test.mjs", self.MODULES)
        self.assertEqual(page, ["node", "--test", "--test-reporter=spec", "tests/page/format.test.mjs"])

    def test_a_file_no_check_runs_alone_is_left_out(self):
        for path in ("tests/support.py", "tests/page/games-fixture.mjs", "tests/engine/expected.mjs"):
            with self.subTest(path=path):
                self.assertIsNone(flake_gate.command(path, self.MODULES))


class Rounds(unittest.TestCase):
    TESTS = {"tests/a/test_steady.py": ["steady"], "tests/a/test_timing.py": ["timing"]}

    def test_a_test_that_passes_every_time_runs_every_round(self):
        ran, failure = flake_gate.rounds(self.TESTS, lambda cmd: result(0), budget=60)
        self.assertEqual((ran, failure), (flake_gate.ROUNDS * len(self.TESTS), ""))

    def test_a_failure_in_a_later_round_is_named_and_nothing_starts_after_it(self):
        seen = []

        def third_time(cmd):
            seen.append(cmd)
            return result(int(cmd == ["timing"] and seen.count(cmd) == 3), "AssertionError: too slow")

        ran, failure = flake_gate.rounds(self.TESTS, third_time, budget=60)
        self.assertEqual(failure, "tests/a/test_timing.py failed in round 3:\nAssertionError: too slow")
        self.assertEqual((ran, seen.count(["timing"])), (len(seen), 3))
        self.assertLessEqual(seen.count(["steady"]), 3)

    def test_a_file_queued_behind_a_failure_does_not_start(self):
        seen = []
        tests = {"tests/a/test_timing.py": ["timing"], "tests/a/test_steady.py": ["steady"]}
        with mock.patch.object(flake_gate.os, "cpu_count", return_value=1):
            ran, failure = flake_gate.rounds(tests, lambda cmd: seen.append(cmd) or result(1, "slow"), budget=60)
        self.assertEqual((ran, seen), (1, [["timing"]]))
        self.assertEqual(failure, "tests/a/test_timing.py failed in round 1:\nslow")

    def test_a_file_queued_when_the_time_runs_out_does_not_start(self):
        clock, seen = [0.0], []

        def takes_100_s(cmd):
            seen.append(cmd)
            clock[0] += 100
            return result(0)

        tests = {name: [name] for name in ("tests/a/test_1.py", "tests/a/test_2.py", "tests/a/test_3.py")}
        with (
            mock.patch.object(flake_gate.os, "cpu_count", return_value=1),
            mock.patch.object(flake_gate, "time", SimpleNamespace(monotonic=lambda: clock[0])),
        ):
            ran, failure = flake_gate.rounds(tests, takes_100_s, budget=150)
        self.assertEqual((ran, failure, seen), (2, "", [["tests/a/test_1.py"], ["tests/a/test_2.py"]]))


class Load(unittest.TestCase):
    def test_the_busy_processes_run_only_during_the_rounds(self):
        with flake_gate.load(2) as burners:
            self.assertEqual([burner.poll() for burner in burners], [None, None])
        self.assertTrue(all(burner.returncode for burner in burners))


class RunAlone(unittest.TestCase):
    def test_a_unit_module_passes_alone_in_an_empty_home(self):
        cmd = flake_gate.command("tests/repo/test_version.py", {"tests.repo.test_version"})
        self.assertEqual(flake_gate.run_alone(cmd).returncode, 0)

    def test_a_test_that_hangs_is_stopped_with_its_children_and_fails(self):
        with tempfile.TemporaryDirectory() as folder:
            beats = Path(folder) / "beats"
            done = flake_gate.run_alone([sys.executable, "-c", HANGS, str(beats)], timeout=5)
            self.assertTrue(done.returncode)
            self.assertIn("did not end within 5 s", done.stdout)
            time.sleep(0.2)
            written = beats.stat().st_size
            time.sleep(0.5)
            self.assertEqual((written > 0, beats.stat().st_size), (True, written), "its child is stopped too")


if __name__ == "__main__":
    unittest.main()
