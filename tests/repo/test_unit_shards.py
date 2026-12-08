"""tools/py/unit_shards.py: check.py unit runs the suite as several processes at once. Every test module runs in
exactly one of them, the dev CLI suite keeps its own (its package puts its modules on one thread pool), and
modules are dealt by recorded time so no process is left with most of the work.
"""

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "py"))

import unit_home  # noqa: E402 - tools/py/ goes on sys.path first
import unit_shards  # noqa: E402 - tools/py/ goes on sys.path first


class Groups(unittest.TestCase):
    def test_every_module_runs_in_exactly_one_process(self):
        modules = unit_home.test_modules(ROOT)
        for cpus in (1, 3, 4, 20):
            with self.subTest(cpus=cpus):
                found = unit_shards.groups(ROOT, modules, times={}, cpus=cpus)
                self.assertCountEqual([name for group in found for name in group], modules)
                self.assertLessEqual(len(found), unit_shards.MAX_SHARDS)

    def test_the_machines_that_share_a_run_have_every_module_once_between_them(self):
        modules = unit_home.test_modules(ROOT)
        for count in (1, 2, 3):
            with self.subTest(machines=count):
                parts = [unit_shards.part_modules(ROOT, modules, number, count) for number in range(1, count + 1)]
                self.assertCountEqual([name for part in parts for name in part], modules)
                self.assertTrue(all(parts), "no machine without work")
        self.assertEqual(unit_shards.part_modules(ROOT, modules[:1], 2, 2), [], "more machines than modules")

    def test_a_machine_s_part_is_the_same_whatever_times_it_has_recorded(self):
        sizes = {"tests.a.test_a": 400, "tests.a.test_b": 300, "tests.a.test_c": 200, "tests.a.test_d": 100}
        ran = []

        def fake_run(cmd, **_kwargs):
            ran.extend(name for name in cmd if name.startswith("tests."))
            return passed(cmd)

        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / "tests" / "a").mkdir(parents=True)
            for name, size in {"tests.__init__": 0, "tests.a.__init__": 0, **sizes}.items():
                (root / (name.replace(".", "/") + ".py")).write_text("#" * size)
            slow_small_ones = {
                "tests.a.test_a": 1.0,
                "tests.a.test_b": 1.0,
                "tests.a.test_c": 50.0,
                "tests.a.test_d": 50.0,
            }
            self.assertEqual(unit_shards.deal(slow_small_ones, 2)[0], ["tests.a.test_a", "tests.a.test_c"])
            unit_shards.save(root / unit_shards.TIMES, slow_small_ones)
            row, failure = unit_shards.run_suite(root, fake_run, tempfile.gettempdir(), (1, 2))
        self.assertEqual(failure, "")
        self.assertCountEqual(ran, ["tests.a.test_a", "tests.a.test_d"])
        self.assertRegex(row, r"processes, part 1 of 2\)")

    def test_recorded_times_spread_the_work(self):
        weights = {"a": 10.0, "b": 6.0, "c": 5.0, "d": 1.0}
        self.assertEqual(unit_shards.deal(weights, 2), [["a", "d"], ["b", "c"]])
        self.assertEqual(unit_shards.deal({"a": 1.0}, 3), [["a"]], "no empty process")


class Times(unittest.TestCase):
    STDERR = (
        "Slowest test durations\n"
        "1.500s     test_one (tests.repo.test_x.Case.test_one)\n"
        "0.500s     test_two (tests.repo.test_x.Case.test_two)\n"
        "0.250s     test_three (tests.backend.a.test_y.Other.test_three)\n"
    )

    def test_durations_are_summed_per_module_and_the_slowest_named(self):
        self.assertEqual(
            unit_shards.module_times(self.STDERR), {"tests.repo.test_x": 2.0, "tests.backend.a.test_y": 0.25}
        )
        self.assertEqual(unit_shards.slowest(self.STDERR, 2), [(1.5, "test_one"), (0.5, "test_two")])

    def test_times_are_kept_for_the_next_run_and_an_empty_run_keeps_nothing(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / ".dev" / "unit-times.json"
            unit_shards.save(path, {})
            self.assertFalse(path.exists(), "a run without durations (a fake, Python 3.11) writes nothing")
            unit_shards.save(path, {"tests.repo.test_x": 2.0})
            self.assertEqual(unit_shards.load(path), {"tests.repo.test_x": 2.0})
            path.write_text("not json")
            self.assertEqual(unit_shards.load(path), {})


def passed(cmd, **_kwargs):
    return subprocess.CompletedProcess(cmd, 0, "", "Ran 1 test in 0.001s\n\nOK\n")


class Discovery(unittest.TestCase):
    def test_the_processes_run_every_module_unittest_discovery_finds(self):
        # A module discovery finds but no process names (testcoverage.py: test*.py, not test_*.py) would never run.
        probe = (
            "import json, unittest\n"
            "def ids(suite):\n"
            "    for item in suite:\n"
            "        yield from ids(item) if isinstance(item, unittest.BaseTestSuite) else [item.id()]\n"
            "loader = unittest.TestLoader()\n"
            "suite = loader.discover('tests', top_level_dir='.')\n"
            "assert not loader.errors, loader.errors\n"
            "print(json.dumps(sorted({i.rsplit('.', 2)[0] for i in ids(suite)})))\n"
        )
        found = subprocess.run([sys.executable, "-B", "-c", probe], cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(found.returncode, 0, found.stderr)
        discovered = {name for name in json.loads(found.stdout) if name.startswith("tests.")}
        groups = unit_shards.groups(ROOT, unit_home.test_modules(ROOT), times={}, cpus=4)
        self.assertEqual(discovered - {name for group in groups for name in group}, set())

    def test_the_module_list_follows_discovery_s_rules(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            for name in (
                "tests/__init__.py",
                "tests/a/__init__.py",
                "tests/a/testcoverage.py",
                "tests/a/test_x.py",
                "tests/a/test-bad.py",
                "tests/loose/test_y.py",
                "tests/a/helper.py",
            ):
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                (root / name).write_text("")
            self.assertEqual(unit_home.test_modules(root), ["tests.a.test_x", "tests.a.testcoverage"])


class Reports(unittest.TestCase):
    def test_the_row_says_how_many_tests_were_skipped_across_the_processes(self):
        # A class skipped in every run (no HERMES_SOURCE) went unseen: the row gave only the number run.
        last_lines = {
            "tests.repo.test_a": "\x1b[32mOK\x1b[0m (\x1b[33mskipped=2\x1b[0m)",  # as Python 3.14 colours it
            "tests.repo.test_b": "OK (skipped=3, expected failures=1)",
        }

        def fake_run(cmd, **_kwargs):
            last = next((line for module, line in last_lines.items() if module in cmd), "OK")
            return subprocess.CompletedProcess(cmd, 0, "", f"Ran 4 tests in 0.001s\n\n{last}\n")

        def row_of(modules):
            with (
                mock.patch.object(unit_home, "test_modules", return_value=modules),
                mock.patch.object(unit_shards.os, "cpu_count", return_value=4),
                mock.patch.object(unit_shards, "weights", return_value=dict.fromkeys(modules, 1.0)),
                mock.patch.object(unit_shards, "save"),
            ):
                row, failure = unit_shards.run_suite(ROOT, fake_run, tempfile.gettempdir())
            self.assertEqual(failure, "")
            return row

        self.assertRegex(
            row_of([*last_lines, "tests.repo.test_c"]), r"^Ran 12 tests in \S+ \(3 processes\), 5 skipped$"
        )
        self.assertRegex(row_of(["tests.repo.test_c"]), r"^Ran 4 tests in \S+ \(1 processes\)$")

    def test_a_failure_keeps_its_traceback_above_the_timing_rows(self):
        rows = "".join(f"0.{i:03d}s     test_{i} (tests.repo.test_x.Case.test_{i})\n" for i in range(60))
        stderr = (
            "FAIL: test_one (tests.repo.test_x.Case.test_one)\nTraceback (most recent call last):\n"
            "AssertionError: the reason it failed\n\nSlowest test durations\n"
            + "-" * 70
            + "\n"
            + rows
            + "\n(durations < 0.001s were hidden; use -v to show these durations)\nRan 60 tests in 1s\n\n"
            "FAILED (failures=1)\n"
        )
        failing = lambda cmd, **_kwargs: subprocess.CompletedProcess(cmd, 1, "", stderr)  # noqa: E731 - one-line fake
        row, failure = unit_shards.run_suite(ROOT, failing, tempfile.gettempdir())
        self.assertEqual(row, "")
        self.assertIn("AssertionError: the reason it failed", failure)
        self.assertNotIn("test_59 (", failure)

    def test_a_failure_keeps_what_a_server_printed_far_above_its_tail(self):
        # A request the server dropped: its handler's traceback is printed long before the test's own failure.
        dropped = (
            "-" * 40 + "\nException occurred during processing of request from ('127.0.0.1', 5000)\n"
            "Traceback (most recent call last):\n  File \"server.py\", line 9, in do_GET\n"
            "OSError: the reason the server gave no answer\n" + "-" * 40 + "\n"
        )
        stderr = dropped + "ok\n" * 80 + "ERROR: test_fetch (tests.repo.test_x.Case.test_fetch)\nRemoteDisconnected\n"
        failing = lambda cmd, **_kwargs: subprocess.CompletedProcess(cmd, 1, "", stderr)  # noqa: E731 - one-line fake
        _row, failure = unit_shards.run_suite(ROOT, failing, tempfile.gettempdir())
        self.assertIn("printed by a server or thread during the run:", failure)
        self.assertIn("OSError: the reason the server gave no answer", failure)
        self.assertIn("RemoteDisconnected", failure)

    def test_a_failure_keeps_the_line_a_server_logged_on_dropping_a_connection(self):
        stderr = "hermretro player server: Request timed out: TimeoutError()\n" + "ok\n" * 80 + "ERROR: test_fetch\n"
        failing = lambda cmd, **_kwargs: subprocess.CompletedProcess(cmd, 1, "", stderr)  # noqa: E731 - one-line fake
        _row, failure = unit_shards.run_suite(ROOT, failing, tempfile.gettempdir())
        self.assertIn(
            "printed by a server or thread during the run:\nhermretro player server: Request timed out", failure
        )

    def failure_when(self, failed: list[str], alone, header: str = "FAIL: {name} ({test})\n") -> tuple[str, list]:
        stderr = "".join(header.format(name=test.rsplit(".", 1)[-1], test=test) for test in failed) or header
        reruns = []

        def fake_run(cmd, **kwargs):
            if "timeout" not in kwargs:
                return subprocess.CompletedProcess(cmd, 1, "", stderr)
            reruns.append(cmd[-1])
            return subprocess.CompletedProcess(cmd, *alone(cmd[-1], kwargs))

        return unit_shards.run_suite(ROOT, fake_run, tempfile.gettempdir())[1], reruns

    PASSED = (0, "", "Ran 1 test in 0.001s\n\nOK\n")
    FAILED = (1, "", "Ran 1 test in 0.001s\n\nFAILED (failures=1)\n")
    SKIPPED = (0, "", "Ran 1 test in 0.001s\n\nOK (skipped=1)\n")

    def test_a_failure_that_passes_when_run_again_alone_is_called_flaky(self):
        slow, broken = "tests.repo.test_x.Case.test_slow", "tests.repo.test_x.Case.test_broken"
        failure, reruns = self.failure_when(
            [slow, broken], lambda test, _kwargs: self.FAILED if test == broken else self.PASSED
        )
        self.assertEqual(reruns, [broken, slow], "each alone, in a run of its own")
        self.assertIn(f"\nflaky: failed in the suite and passed when run again alone: {slow}\nFIX: ", failure)

    def test_a_coloured_failure_is_run_again_too(self):
        test = "tests.repo.test_x.Case.test_slow"
        coloured = (0, "", "Ran 1 test in 0.001s\n\n\x1b[32mOK\x1b[0m\n")
        failure, reruns = self.failure_when(
            [test], lambda _test, _kwargs: coloured, "\x1b[31mFAIL: {name} ({test})\x1b[0m\n"
        )
        self.assertEqual(reruns, [test])
        self.assertIn(f"again alone: {test}\n", failure)

    def test_a_failure_that_fails_skips_or_hangs_alone_is_not_called_flaky(self):
        test = "tests.repo.test_x.Case.test_one"

        def hangs(_test, kwargs):
            raise subprocess.TimeoutExpired("unittest", kwargs["timeout"])

        for alone in (lambda _test, _kwargs: self.FAILED, lambda _test, _kwargs: self.SKIPPED, hangs):
            failure, reruns = self.failure_when([test], alone)
            self.assertEqual(reruns, [test])
            self.assertNotIn("flaky", failure)
            self.assertIn(f"FAIL: test_one ({test})", failure)

    def test_a_fixture_that_failed_is_not_run_again(self):
        fixture = "ERROR: setUpClass (tests.repo.test_x.Case)\nERROR: tearDownModule (tests.repo.test_x)\n"
        failure, reruns = self.failure_when([], lambda _test, _kwargs: self.PASSED, fixture)
        self.assertEqual(reruns, [])
        self.assertNotIn("flaky", failure)

    def test_a_rerun_that_ran_more_than_the_one_test_is_not_called_flaky(self):
        test = "tests.repo.test_x.Case.test_one"
        several = (0, "", "Ran 5 tests in 0.001s\n\nOK\n")
        failure, _reruns = self.failure_when([test], lambda _test, _kwargs: several)
        self.assertNotIn("flaky", failure)

    def test_many_failures_are_not_run_again(self):
        tests = [f"tests.repo.test_x.Case.test_{n}" for n in range(unit_shards.MOST_RERUN + 1)]
        failure, reruns = self.failure_when(tests, lambda _test, _kwargs: self.PASSED)
        self.assertEqual(reruns, [])
        self.assertNotIn("flaky", failure)

    def test_only_the_last_background_tracebacks_are_kept_each_ending_at_its_exception(self):
        died = "Exception in thread worker:\nTraceback (most recent call last):\n  File \"x.py\", line 1\nValueError: {}\nafter\n"
        blocks = unit_shards.background_errors("".join(died.format(n) for n in range(5)))
        self.assertEqual(
            [block.splitlines()[-1] for block in blocks], ["ValueError: 2", "ValueError: 3", "ValueError: 4"]
        )

    def test_each_leaking_process_names_its_own_leftovers_and_modules(self):
        home_writer, tmp_writer = "tests.repo.test_layout", "tests.repo.test_docs"

        def fake_run(cmd, **kwargs):
            env = kwargs["env"]
            if home_writer in cmd:
                (Path(env["HOME"]) / "from-home-writer").touch()
            if tmp_writer in cmd:
                (Path(env["TMPDIR"]) / "from-tmp-writer").touch()
            return passed(cmd)

        with (
            mock.patch.object(unit_home, "test_modules", return_value=[home_writer, tmp_writer]),
            mock.patch.object(unit_shards.os, "cpu_count", return_value=4),
        ):
            row, failure = unit_shards.run_suite(ROOT, fake_run, tempfile.gettempdir())
        self.assertEqual(row, "")
        self.assertIn(f"from-home-writer\nwritten by: {home_writer} (from-home-writer)", failure)
        self.assertIn(f"left by: {tmp_writer} (from-tmp-writer)", failure)
        self.assertNotIn(f"written by: {home_writer} (from-home-writer); ", failure)


if __name__ == "__main__":
    unittest.main()
