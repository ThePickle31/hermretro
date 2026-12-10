import importlib.util
import io
import json
import os
import shutil
import subprocess
import sys
import time
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from tests.support import isolated_home

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))
_spec = importlib.util.spec_from_file_location("studio", TOP / "tools" / "dev" / "studio.py")
studio = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(studio)

BROWSER = "node tools/dev/studio_browser.mjs /x"


class AliveTest(unittest.TestCase):
    def setUp(self):
        folder = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, folder, ignore_errors=True)
        self.processes = folder / "processes.json"
        patcher = mock.patch.object(studio, "PROCESSES", self.processes)
        patcher.start()
        self.addCleanup(patcher.stop)

    def record(self, started):
        self.processes.write_text(json.dumps({"browser": {"pid": 4242, "started": started}}))

    def running(self, started, command=BROWSER):
        return mock.patch.object(studio, "process", return_value=(started, command))

    def test_the_same_start_mark_and_command_is_ours(self):
        self.record("tick:1000")
        with self.running("tick:1000"):
            self.assertTrue(studio.alive("browser"))

    def test_a_command_line_read_empty_while_node_starts_is_still_ours(self):
        self.record("tick:1000")
        with self.running("tick:1000", ""):
            self.assertTrue(studio.alive("browser"))

    def test_another_process_with_the_pid_is_not_ours(self):
        self.record("tick:1000")
        with self.running("tick:1001"):  # a pid reused a moment later, with the same command
            self.assertFalse(studio.alive("browser"))
        with self.running("tick:1000", "vim notes.txt"):
            self.assertFalse(studio.alive("browser"))
        with self.running(None, ""):
            self.assertFalse(studio.alive("browser"), "gone")

    def test_a_zombie_is_gone(self):
        # An exited child nobody reaped yet keeps its start tick and reads an empty command line.
        child = subprocess.Popen([sys.executable, "-c", "pass"])
        self.addCleanup(child.wait)
        for _ in range(200):
            if studio.process(child.pid)[0] is None:
                break
            time.sleep(0.01)
        self.assertEqual(studio.process(child.pid), (None, ""))

    def test_a_record_from_before_exact_marks_needs_the_marker_seen(self):
        self.record("Sat Nov 21 20:59:43 2026")
        with (
            self.running("tick:1000", ""),
            mock.patch.object(studio, "legacy_started", return_value="Sat Nov 21 20:59:43 2026"),
        ):
            self.assertFalse(studio.alive("browser"), "a second-precision record and no command line is not enough")

    def test_a_record_from_before_exact_marks_is_compared_the_way_it_was_made(self):
        self.record("Sat Nov 21 20:59:43 2026")
        with (
            self.running("tick:1000"),
            mock.patch.object(studio, "legacy_started", return_value="Sat Nov 21 20:59:43 2026"),
        ):
            self.assertTrue(studio.alive("browser"))
        with (
            self.running("tick:1000"),
            mock.patch.object(studio, "legacy_started", return_value="Sat Nov 21 21:30:00 2026"),
        ):
            self.assertFalse(studio.alive("browser"))

    def test_one_started_from_other_code_is_stopped(self):
        self.processes.write_text(json.dumps({"browser": {"pid": 4242, "started": "tick:1000", "code": "older"}}))
        with self.running("tick:1000"), mock.patch.object(studio, "stop") as stop:
            studio.stop_older("browser", "older")
            stop.assert_not_called()
            studio.stop_older("browser", "newer")
            stop.assert_called_once_with("browser")

    def test_one_started_before_its_code_was_recorded_is_stopped(self):
        self.record("tick:1000")
        with self.running("tick:1000"), mock.patch.object(studio, "stop") as stop:
            studio.stop_older("browser", "newer")
        stop.assert_called_once_with("browser")

    def test_one_that_is_not_running_is_left(self):
        with mock.patch.object(studio, "stop") as stop:
            studio.stop_older("browser", "newer")
        stop.assert_not_called()

    def test_this_process_has_a_mark_and_a_gone_one_has_none(self):
        started, command = studio.process(os.getpid())
        self.assertTrue(started.startswith(("tick:", "lstart:")))
        self.assertIn("python", command.lower())
        self.assertEqual(studio.process(2**22 + 12345), (None, ""))


class StopTest(unittest.TestCase):
    """A process is asked to end, and killed only when it has not within ten seconds."""

    def setUp(self):
        self.sandbox = isolated_home(self).base / "sandbox"
        self.sandbox.mkdir()
        self.clock, self.ends_at, self.signals = 0.0, 0.0, []
        for owner, name, value in (
            (studio, "SANDBOX", self.sandbox),
            (studio, "PROCESSES", self.sandbox / "processes.json"),
            (studio, "process", self.process),
            (studio.os, "killpg", lambda pid, sent: self.signals.append((pid, sent))),
            (studio.time, "sleep", self.sleep),
            (studio.time, "monotonic", lambda: self.clock),
        ):
            self.enterContext(mock.patch.object(owner, name, value))
        studio.write_json(studio.PROCESSES, {"gateway": {"pid": 4242, "started": "tick:1"}})

    def process(self, pid):
        return (None, "") if self.clock >= self.ends_at else ("tick:1", "hermes gateway run")

    def sleep(self, seconds):
        self.clock += seconds

    def test_one_that_ends_when_asked_is_not_killed(self):
        self.ends_at = 0.3
        studio.stop("gateway")
        self.assertEqual(self.signals, [(4242, studio.signal.SIGTERM)])
        self.assertLess(self.clock, 0.5)
        self.assertEqual(studio.tracked(), {})

    def test_one_that_stays_is_killed_after_ten_seconds(self):
        self.ends_at = 60
        studio.stop("gateway")
        self.assertEqual(self.signals, [(4242, studio.signal.SIGTERM), (4242, studio.signal.SIGKILL)])
        self.assertAlmostEqual(self.clock, 10, delta=0.2)
        self.assertEqual(studio.tracked(), {})

    def test_one_that_is_gone_gets_no_signal(self):
        studio.stop("gateway")
        self.assertEqual(self.signals, [])
        self.assertEqual(studio.tracked(), {})


class UpTest(unittest.TestCase):
    """`up` with its processes faked: which of them it stops, starts and asks to reload."""

    def setUp(self):
        self.sandbox = isolated_home(self).base / "sandbox"
        self.sandbox.mkdir()
        (self.sandbox / "browser.port").write_text("1")
        self.stamps, self.moved, self.reload_fails, self.did, self.starts = {}, False, None, [], 0
        fakes = {
            "SANDBOX": self.sandbox,
            "PROCESSES": self.sandbox / "processes.json",
            "OLD": self.sandbox / "old",
            "settings": lambda: {"ports": {"model": 1, "webapp": 2}, "token": "token", "endpoint": studio.ENDPOINT},
            "link_checkout": lambda: None,
            "build_webapp": lambda desktop: None,
            "alive": lambda name, entry=None: name in studio.tracked(),
            "start": self.start,
            "stop": self.stop,
            "stop_broker": lambda: self.did.append("stop broker"),
            "wait_for": lambda check, what, timeout=90: None,
            "call": self.call,
        }
        for name, value in fakes.items():
            self.enterContext(mock.patch.object(studio, name, value))
        sync = studio.studio_sync
        self.enterContext(mock.patch.object(sync, "sync_checkout", lambda: self.moved))
        self.enterContext(mock.patch.object(sync, "stamp", lambda paths, desktop=None: self.stamps.get(paths, "same")))
        self.enterContext(mock.patch.object(sys, "stdout"))
        self.track(
            model={"code": "same"},
            gateway={"pid": 1, "started": "tick:1", "code": "same", "flags": studio.flags(), "borrows": "nothing"},
            browser={"pid": 2, "started": "tick:2", "code": "same", "gateway": "1 tick:1"},
        )

    def track(self, **entries):
        """The record is the file a new command reads, never a dictionary the test and `up` share."""
        studio.write_json(studio.PROCESSES, {**studio.tracked(), **entries})

    def gone(self, name):
        studio.write_json(studio.PROCESSES, {key: entry for key, entry in studio.tracked().items() if key != name})

    def start(self, name, argv, record=None, **extra):
        self.starts += 1
        mark = self.starts + 10
        self.track(**{name: {"pid": mark, "started": f"tick:{mark}", **(record or {})}})
        self.did.append(f"start {name}")
        if name == "browser":
            (self.sandbox / "browser.port").write_text("1")

    def stop(self, name):
        if name in studio.tracked():
            self.gone(name)
            self.did.append(f"stop {name}")

    def call(self, verb):
        if self.reload_fails:
            raise self.reload_fails
        self.did.append(verb)

    def test_nothing_changed_and_everything_running_is_left_alone(self):
        with mock.patch.object(studio, "write_json") as written:
            studio.up(TOP)
        self.assertEqual(self.did, [])
        written.assert_not_called()

    def test_a_gateway_started_while_it_could_reach_this_machines_logins_is_started_again(self):
        before = studio.tracked()["gateway"]
        del before["borrows"]
        self.track(gateway=before)
        studio.up(TOP)
        self.assertEqual(self.did, ["stop gateway", "stop broker", "start gateway", "reload"])
        self.assertEqual(studio.tracked()["gateway"]["borrows"], "nothing")

    def test_a_changed_backend_restarts_the_gateway_without_its_broker_and_reloads_the_page(self):
        self.stamps[studio.studio_sync.BACKEND] = "newer"
        studio.up(TOP)
        self.assertEqual(self.did, ["stop gateway", "stop broker", "start gateway", "reload"])
        self.assertEqual(studio.tracked()["gateway"]["code"], "newer")

    def test_a_gateway_that_died_is_started_without_the_broker_it_left_and_the_page_reloads(self):
        self.gone("gateway")
        studio.up(TOP)
        self.assertEqual(self.did, ["stop broker", "start gateway", "reload"])

    def test_the_webapp_is_built_before_the_gateway_that_serves_it_starts(self):
        self.gone("gateway")
        with mock.patch.object(studio, "build_webapp", lambda desktop: self.did.append(f"build {desktop.name}")):
            studio.up(TOP)
        self.assertEqual(self.did, [f"build {TOP.name}", "stop broker", "start gateway", "reload"])

    def test_a_browser_that_cannot_reload_the_page_is_replaced(self):
        for failure in (studio.StudioError("the page did not open"), ConnectionResetError()):
            with self.subTest(failure=failure):
                self.gone("gateway")
                self.reload_fails, self.did = failure, []
                studio.up(TOP)
                self.assertEqual(self.did, ["stop broker", "start gateway", "stop browser", "start browser"])

    def test_an_up_that_ended_waiting_for_the_gateway_leaves_the_reload_to_the_next(self):
        self.stamps[studio.studio_sync.BACKEND] = "newer"
        late = mock.patch.object(studio, "wait_for", side_effect=studio.StudioError("did not come up"))
        with late, self.assertRaises(studio.StudioError):
            studio.up(TOP)
        self.assertEqual(self.did, ["stop gateway", "stop broker", "start gateway"])
        self.did.clear()
        studio.up(TOP)
        self.assertEqual(self.did, ["reload"])
        self.did.clear()
        studio.up(TOP)
        self.assertEqual(self.did, [])

    def test_another_gateway_with_the_same_start_mark_reloads_the_page(self):
        self.track(gateway={**studio.tracked()["gateway"], "pid": 9})
        studio.up(TOP)
        self.assertEqual(self.did, ["reload"])

    def test_a_browser_left_before_it_was_ready_is_replaced(self):
        (self.sandbox / "browser.port").unlink()
        studio.up(TOP)
        self.assertEqual(self.did, ["stop browser", "start browser"])

    def test_a_checkout_that_moved_reloads_the_page_alone(self):
        self.moved = True
        studio.up(TOP)
        self.assertEqual(self.did, ["reload"])


class BuildWebappTest(unittest.TestCase):
    """Hermes is asked for its Webapp once for each commit it is at."""

    def setUp(self):
        self.sandbox = isolated_home(self).base / "sandbox"
        self.sandbox.mkdir()
        self.commit, self.asked = "one\n", []
        self.enterContext(mock.patch.object(studio, "CONFIG", self.sandbox / "sandbox.json"))
        self.enterContext(mock.patch.object(studio, "run_hermes", lambda *args, **kwargs: self.asked.append(args)))
        git = mock.patch.object(studio.studio_sync, "git", side_effect=self.git)
        self.git_calls = self.enterContext(git)
        studio.write_settings({"token": "token"})

    def git(self, *args, cwd):
        return subprocess.CompletedProcess(args, 0 if self.commit else 128, stdout=self.commit, stderr="")

    def test_it_is_asked_once_and_again_when_hermes_moved(self):
        source = self.sandbox / "hermes-agent"
        studio.build_webapp(source / "apps" / "desktop")
        studio.build_webapp(source / "apps" / "desktop")
        self.assertEqual(self.asked, [("webapp", "--build-only")])
        self.assertEqual(studio.settings(), {"token": "token", "webapp": {"hermes": str(source), "commit": "one"}})
        self.git_calls.assert_called_with("rev-parse", "HEAD", cwd=source)
        self.commit = "two\n"
        studio.build_webapp(source / "apps" / "desktop")
        self.assertEqual(len(self.asked), 2)
        self.assertEqual(studio.settings()["webapp"]["commit"], "two")

    def test_another_hermes_folder_at_the_same_commit_is_asked(self):
        studio.build_webapp(self.sandbox / "hermes-agent" / "apps" / "desktop")
        studio.build_webapp(self.sandbox / "another" / "apps" / "desktop")
        self.assertEqual(len(self.asked), 2)
        self.assertEqual(studio.settings()["webapp"]["hermes"], str(self.sandbox / "another"))

    def test_a_build_that_failed_is_asked_for_again(self):
        failed = mock.patch.object(studio, "run_hermes", side_effect=studio.StudioError("the build failed"))
        with failed, self.assertRaises(studio.StudioError):
            studio.build_webapp(self.sandbox)
        studio.build_webapp(self.sandbox)
        self.assertEqual(len(self.asked), 1)

    def test_a_hermes_that_names_no_commit_is_asked_every_time(self):
        self.commit = ""
        studio.build_webapp(self.sandbox)
        studio.build_webapp(self.sandbox)
        self.assertEqual(len(self.asked), 2)
        self.assertEqual(studio.settings(), {"token": "token"})


class LoginsTest(unittest.TestCase):
    """The sandbox's Hermes finds no Claude Code or Codex login of the machine it runs on."""

    def setUp(self):
        self.sandbox = isolated_home(self).base / "sandbox"
        for name, value in (
            ("SANDBOX", self.sandbox),
            ("PROCESSES", self.sandbox / "processes.json"),
            ("alive", lambda name, entry=None: name in studio.tracked()),
        ):
            self.enterContext(mock.patch.object(studio, name, value))

    def test_its_processes_look_for_them_where_there_are_none_and_hermes_is_told_to_borrow_none(self):
        elsewhere = {"CLAUDE_CONFIG_DIR": str(self.sandbox / ".claude"), "CODEX_HOME": str(self.sandbox / ".codex")}
        with mock.patch.dict(os.environ, elsewhere):
            given = studio.environment()
        self.assertEqual({given["CLAUDE_CONFIG_DIR"], given["CODEX_HOME"]}, {str(self.sandbox / "no-logins")})
        self.assertFalse((self.sandbox / "no-logins").exists())
        policy = self.sandbox / "managed" / "config.yaml"
        self.assertEqual(given["HERMES_MANAGED_DIR"], str(policy.parent))
        self.assertEqual(policy.read_text(encoding="utf-8"), "auth:\n  adopt_external_logins: false\n")

    def test_the_managed_layer_is_put_back_for_the_next_process_when_it_is_gone_or_changed(self):
        policy = self.sandbox / "managed" / "config.yaml"
        studio.environment()
        policy.write_text("auth:\n  adopt_external_logins: true\n")
        studio.environment()
        self.assertEqual(policy.read_text(encoding="utf-8"), studio.POLICY)
        shutil.rmtree(self.sandbox / "managed")
        studio.environment()
        self.assertEqual(policy.read_text(encoding="utf-8"), studio.POLICY)

    def test_a_gateway_started_while_it_could_reach_them_is_not_reloaded(self):
        self.sandbox.mkdir()
        studio.write_json(studio.PROCESSES, {"gateway": {"pid": 1, "started": "tick:1", "code": "same"}})
        asked = self.enterContext(mock.patch.object(studio.hermes, "reload"))
        with self.assertRaises(studio.StudioError) as refused:
            studio.reload()
        self.assertEqual(
            str(refused.exception),
            "the sandbox's gateway can reach this machine's logins\nFIX: python tools/dev studio up",
        )
        asked.assert_not_called()

    def test_one_started_since_and_one_that_is_not_running_are_not_refused(self):
        self.sandbox.mkdir()
        studio.sealed()
        studio.write_json(studio.PROCESSES, {"gateway": {"pid": 1, "started": "tick:1", "borrows": "nothing"}})
        studio.sealed()


class ReloadTest(unittest.TestCase):
    def test_a_backend_reload_asks_the_profiles_that_are_there_then_the_page(self):
        home = isolated_home(self).base / "hermes"
        did = []
        for name, value in (
            ("HOME", home),
            ("PROFILE", home / "profiles" / "hermretro"),
            ("PROCESSES", home.parent / "processes.json"),
            ("call", lambda verb: did.append(f"page {verb}")),
        ):
            self.enterContext(mock.patch.object(studio, name, value))
        self.enterContext(mock.patch.object(studio.hermes, "reload", lambda root, profile: did.append(profile)))
        studio.reload()
        self.assertEqual(did, ["default", "page reload"], "before Setup has run there is no studio profile")
        (home / "profiles" / "hermretro").mkdir(parents=True)
        del did[:]
        studio.reload()
        self.assertEqual(did, ["default", "hermretro", "page reload"])


class AnswersTest(unittest.TestCase):
    def answer(self, outcome):
        with mock.patch.object(studio.urllib.request, "urlopen", side_effect=outcome):
            return studio.answers("http://127.0.0.1:1/")

    def error(self, code):
        error = studio.urllib.error.HTTPError("http://127.0.0.1:1/", code, "", None, io.BytesIO())
        self.addCleanup(error.close)
        return error

    def test_a_gateway_that_is_still_starting_has_not_answered(self):
        self.assertFalse(self.answer(self.error(503)))

    def test_a_gateway_that_asks_for_a_sign_in_has_answered(self):
        self.assertTrue(self.answer(self.error(401)))

    def test_a_port_nothing_listens_on_has_not_answered(self):
        self.assertFalse(self.answer(ConnectionRefusedError()))
