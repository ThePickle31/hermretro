"""tools/check.py's unit run neither reads stale Python bytecode nor writes any.

Proving a regression test means running it against the old code and the new: a `git stash` and an edit of the
same size within the same second leave the .pyc's recorded size and time unchanged, so a run that reads
__pycache__ tests the code that was there before. -B and PYTHONDONTWRITEBYTECODE=1 only stop writes; the unit
check also gives its run a fresh, empty PYTHONPYCACHEPREFIX, so no earlier .pyc is ever read.
"""

import argparse
import os
import py_compile
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))

import check  # noqa: E402 - tools/check.py is imported from its own folder
import importlib.util
import re

PROBE = ["-c", "import probe; print(probe.WORD)"]
WHOLE = SimpleNamespace(unit_part=None)
OK = "Ran 1 test in 0.001s\n\nOK\n"


def seed_stale_bytecode(folder: Path) -> None:
    """probe.py says "fresh" while its __pycache__ .pyc, still matching its size and time, says "stale"."""
    source = folder / "probe.py"
    source.write_text('WORD = "stale"\n')
    stamp = source.stat()
    # Into the folder's own __pycache__ even when this run has a PYTHONPYCACHEPREFIX (the unit check gives it one).
    cached = folder / "__pycache__" / f"probe.{sys.implementation.cache_tag}.pyc"
    timestamp = py_compile.PycInvalidationMode.TIMESTAMP
    py_compile.compile(str(source), cfile=str(cached), invalidation_mode=timestamp, doraise=True)
    source.write_text('WORD = "fresh"\n')
    os.utime(source, ns=(stamp.st_atime_ns, stamp.st_mtime_ns))


class UnitCheckBytecodeTests(unittest.TestCase):
    def test_the_unit_run_runs_an_edit_that_kept_the_size_and_time_of_its_cached_bytecode(self):
        folder = Path(tempfile.mkdtemp(prefix="hermretro-pyc-test-"))
        self.addCleanup(shutil.rmtree, folder, ignore_errors=True)
        seed_stale_bytecode(folder)
        plain = {key: value for key, value in os.environ.items() if not key.startswith("PYTHON")}
        control = subprocess.run([sys.executable, *PROBE], cwd=folder, env=plain, text=True, capture_output=True)
        self.assertEqual(control.stdout.strip(), "stale", f"the probe must reuse its seeded .pyc\n{control.stderr}")
        seen, written = [], []

        def fake_run(cmd, **kwargs):  # the probe under exactly the interpreter flags and env the unit run gets
            flags, env = cmd[1 : cmd.index("-m")], kwargs["env"]
            seen.append(subprocess.run([cmd[0], *flags, *PROBE], cwd=folder, env=env, text=True, capture_output=True))
            # A process a test starts gets the env without the flags; the flags hold without the env's switch.
            subprocess.run([cmd[0], *PROBE], cwd=folder, env=env, capture_output=True)
            bare = {key: value for key, value in env.items() if key != "PYTHONDONTWRITEBYTECODE"}
            subprocess.run([cmd[0], *flags, *PROBE], cwd=folder, env=bare, capture_output=True)
            written.extend(path.name for path in Path(env["PYTHONPYCACHEPREFIX"]).rglob("*.pyc"))
            return subprocess.CompletedProcess(cmd, 0, "", OK)

        with mock.patch.object(check, "run", fake_run):
            check.check_unit(WHOLE)
        self.assertEqual(
            seen[0].stdout.strip(),
            "fresh",
            "tools/check.py's unit run read a stale .pyc (-B and PYTHONDONTWRITEBYTECODE only stop writes)\n"
            f"{seen[0].stderr}\nFIX: give the run a fresh, empty PYTHONPYCACHEPREFIX in check_unit",
        )
        self.assertEqual(
            written,
            [],
            "tools/check.py's unit run wrote bytecode\n"
            "FIX: run [sys.executable, '-B', '-m', 'unittest', ...] with PYTHONDONTWRITEBYTECODE=1 in its env",
        )


class UnitPartTests(unittest.TestCase):
    def test_a_part_is_a_machine_s_number_out_of_how_many_share_the_run(self):
        self.assertEqual(check.unit_part("2/3"), (2, 3))
        for text in ("0/2", "3/2", "2", "a/b", "1/0", "-1/2", ""):
            with self.subTest(text=text), self.assertRaises(argparse.ArgumentTypeError):
                check.unit_part(text)


class UnitCheckHomeTests(unittest.TestCase):
    def test_a_write_to_hermes_plugin_data_folder_fails_the_run(self):
        def fake_run(cmd, **kwargs):  # what Hermes's plugin_data_dir would do, from the env the run gets
            data = Path(kwargs["env"]["HERMES_HOME"]) / "plugin-data" / "hermretro" / "snapshots"
            data.mkdir(parents=True)
            return subprocess.CompletedProcess(cmd, 0, "", OK)

        with mock.patch.object(check, "run", fake_run), self.assertRaises(AssertionError) as caught:
            check.check_unit(WHOLE)
        self.assertIn(
            "plugin-data",
            str(caught.exception),
            "a write to Hermes's plugin data folder must fail the unit run\n"
            "FIX: point HERMES_HOME inside the empty HOME that check_unit watches",
        )

    def test_a_leak_names_the_test_module_that_wrote_there(self):
        calls = []

        def fake_run(cmd, **kwargs):  # the whole suite leaks; rerun alone, only one module does
            calls.append(cmd)
            if "tests.backend.library.test_build_report" in cmd:  # its process, then the module rerun alone
                (Path(kwargs["env"]["HOME"]) / ".hermes" / "hermretro").mkdir(parents=True, exist_ok=True)
            return subprocess.CompletedProcess(cmd, 0, "", OK)

        with mock.patch.object(check, "run", fake_run), self.assertRaises(AssertionError) as caught:
            check.check_unit(WHOLE)
        message = str(caught.exception)
        self.assertIn("written by: tests.backend.library.test_build_report (.hermes", message)
        self.assertNotIn("test_check_unit", message, "only the module that wrote there is named")
        self.assertIn("calls a real emitter", message)
        self.assertGreater(len(calls), 2, "each module was rerun on its own")

    def test_the_row_names_the_files_behind_layout_warnings(self):
        warned = (
            "layout warning: tests/page/big.test.mjs has 437 lines (warning above 400, failure above 600)\n"
            "layout warning: allowance backend/x.py:3 front-door: a reason\n" + OK
        )

        def fake_run(cmd, **kwargs):  # only the process that runs tests.repo.test_layout prints its warnings
            return subprocess.CompletedProcess(cmd, 0, "", warned if "tests.repo.test_layout" in cmd else OK)

        with mock.patch.object(check, "run", fake_run):
            row = check.check_unit(WHOLE)
        self.assertIn("2 layout warnings; over the size warning: tests/page/big.test.mjs (all: python -m unittest", row)

    def test_a_temp_folder_left_behind_fails_the_run_and_names_its_module(self):
        def fake_run(cmd, **kwargs):  # a tempfile.mkdtemp() without a cleanup, in the TMPDIR the run gets
            if "tests.backend.setup.test_onboarding" in cmd:  # its process, then the module rerun alone
                tempfile.mkdtemp(prefix="leaked-", dir=kwargs["env"]["TMPDIR"])
            return subprocess.CompletedProcess(cmd, 0, "", OK)

        with mock.patch.object(check, "run", fake_run), self.assertRaises(AssertionError) as caught:
            check.check_unit(WHOLE)
        message = str(caught.exception)
        self.assertRegex(message, r"left files in the temp folder: \S*hermretro-tmp-\w+/leaked-", "names the path")
        self.assertIn("left by: tests.backend.setup.test_onboarding (leaked-", message)
        self.assertIn("FIX: clean up with addCleanup / TemporaryDirectory", message)


class LayoutSummary(unittest.TestCase):
    def test_the_branch_s_own_big_files_are_named_first(self):
        spec = importlib.util.spec_from_file_location("unit_home_round_eighteen", ROOT / "tools/py/unit_home.py")
        unit_home = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(unit_home)
        lines = [f"layout warning: backend/f{n}.py has 450 lines (over 400)" for n in range(9)]
        note = unit_home.layout_note(lines, ["backend/f8.py", "docs/x.md"])
        self.assertTrue(re.search(r"over the size warning: backend/f8\.py, backend/f0\.py", note), note)
        self.assertIn("and 3 more", note)


if __name__ == "__main__":
    unittest.main()
