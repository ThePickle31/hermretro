import os
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "ci"))

import flake_gate  # noqa: E402 - tools/ci goes on sys.path first

HANGS = (
    "import pathlib, subprocess, sys, time\n"
    "child = subprocess.Popen([sys.executable, '-c', 'import time; time.sleep(60)'])\n"
    "pathlib.Path(sys.argv[1]).write_text(str(child.pid))\n"
    "time.sleep(60)\n"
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
        ran = []
        count, failure = flake_gate.rounds(self.TESTS, lambda cmd: ran.append(cmd) or result(0), budget=60)
        self.assertEqual((count, failure), (flake_gate.ROUNDS, ""))
        self.assertEqual(len(ran), flake_gate.ROUNDS * len(self.TESTS))

    def test_a_test_that_fails_in_a_later_round_is_named_with_what_it_said(self):
        seen = []

        def third_time(cmd):
            seen.append(cmd)
            return result(int(cmd == ["timing"] and seen.count(cmd) == 3), "AssertionError: too slow")

        count, failure = flake_gate.rounds(self.TESTS, third_time, budget=60)
        self.assertEqual(count, 3)
        self.assertEqual(failure, "tests/a/test_timing.py failed in round 3:\nAssertionError: too slow")

    def test_every_file_that_fails_in_a_round_is_named(self):
        count, failure = flake_gate.rounds(self.TESTS, lambda cmd: result(1, cmd[0]), budget=60)
        self.assertEqual(count, 1)
        self.assertEqual(
            failure,
            "tests/a/test_steady.py failed in round 1:\nsteady\ntests/a/test_timing.py failed in round 1:\ntiming",
        )

    def test_the_rounds_stop_when_the_time_is_spent(self):
        count, failure = flake_gate.rounds(self.TESTS, lambda cmd: result(0), budget=-1)
        self.assertEqual((count, failure), (1, ""))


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
            pid = Path(folder) / "pid"
            done = flake_gate.run_alone([sys.executable, "-c", HANGS, str(pid)], timeout=5)
            self.assertEqual(done.returncode, 1)
            self.assertIn("did not end within 5 s", done.stdout)
            with self.assertRaises(ProcessLookupError):
                for _ in range(100):
                    os.kill(int(pid.read_text()), 0)
                    time.sleep(0.05)


if __name__ == "__main__":
    unittest.main()
