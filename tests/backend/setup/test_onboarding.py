import json
import re
import shutil
import tempfile
import threading
import time
import unittest
from pathlib import Path
from unittest import mock

from backend.broker import install as broker_install
from backend.toolchain import progress as onboarding
from tests.backend.broker.bare import bare_broker
from backend.broker.broker import Denied

ROOT = Path(__file__).resolve().parents[3]
CATALOG = (ROOT / "engine/scripts/dependency-catalog.mjs").read_text()


def pin(name: str) -> str:
    match = re.search(rf"\b{name}: \{{[^}}]*installVersion: \"([^\"]+)\"", CATALOG)
    assert match, name
    return match.group(1)


class Manifest(unittest.TestCase):
    def test_versions_match_the_engine_pins(self):
        items = {item["id"]: item for item in onboarding.MANIFEST}
        self.assertEqual(items["gbdk"]["version"], pin("gbdk"))
        self.assertEqual(items["gbstudio"]["version"], pin("cli"))
        self.assertEqual(items["uv"]["version"], pin("uv"))
        self.assertEqual(items["gbstudio"]["bytes"], 0)
        self.assertEqual(set(items), {"gbdk", "gbstudio", "uv", "emulator"})
        self.assertEqual(onboarding.manifest()["bytes"], 135_145_617)
        for part in (pin("python"), pin("pyboy"), pin("pillow")):
            self.assertIn(part, items["emulator"]["version"])

    def test_every_row_says_what_where_how_big_and_why(self):
        listed = onboarding.manifest()
        for item in listed["items"]:
            for field in ("name", "version", "source", "purpose", "component"):
                self.assertTrue(item[field], (item["id"], field))
            self.assertGreaterEqual(item["bytes"], 0)
            self.assertIn(item["component"], onboarding.COMPONENTS)
        self.assertEqual({item["component"] for item in listed["items"]}, set(onboarding.COMPONENTS))

    def test_sizes_are_exact_only_where_they_were_measured(self):
        estimated = {"emulator"}  # never one size: what the package managers fetch
        for target, exact in (("linux-x64", True), ("darwin-arm64", False), ("linux-arm64", False)):
            with self.subTest(target), mock.patch.object(onboarding, "host_target", return_value=target):
                listed = onboarding.manifest()
                self.assertEqual((listed["exact"], listed["measured_on"]), (exact, "linux-x64"))
                self.assertEqual(
                    {item["id"] for item in listed["items"] if item["approx"]},
                    estimated if exact else {item["id"] for item in listed["items"]},
                )


def write_run(root: Path, components: list[dict], status="running"):
    (root / "last-run.json").write_text(json.dumps({"runId": "r1", "status": status, "components": components}))


class Progress(unittest.TestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.root, ignore_errors=True)
        (self.root / "downloads").mkdir()

    def test_idle_reports_nothing_and_never_reads_an_old_run(self):
        write_run(self.root, [{"id": "gbdk", "status": "prepared"}], "complete")
        answer = onboarding.progress({"state": "idle"}, self.root)
        self.assertIsNone(answer["run"])
        self.assertEqual(answer["fraction"], 0)

    def test_running_component_progress_comes_from_bytes_on_disk(self):
        started = time.time()
        state = {"state": "running", "started_at": started, "baseline_bytes": 0}
        sizes = {
            name: sum(i["bytes"] for i in onboarding.MANIFEST if i["component"] == name)
            for name in onboarding.COMPONENTS
        }
        write_run(
            self.root,
            [
                {
                    "id": "gbdk",
                    "status": "prepared",
                    "version": "4.5.0",
                    "provenance": {"archive": "gbdk-linux64.tar.gz", "sha256": "d7857a5f" * 8, "cacheReused": False},
                },
                {"id": "cli", "status": "installing"},
            ],
        )
        (self.root / "downloads" / "blob").write_bytes(b"\0" * (sizes["gbdk"] + 1_000_000))
        answer = onboarding.progress(state, self.root)
        components = answer["run"]["components"]
        self.assertEqual(components["gbdk"]["state"], "done")
        self.assertEqual(components["gbdk"]["checks"][0]["file"], "gbdk-linux64.tar.gz")
        self.assertEqual(components["cli"]["state"], "running")
        self.assertEqual(answer["current"], "cli")
        total = sum(sizes.values())
        self.assertEqual(answer["fraction"], round(sizes["gbdk"] / total, 4))
        self.assertEqual(answer["downloaded_bytes"], sizes["gbdk"] + 1_000_000)

        write_run(
            self.root,
            [
                {"id": "gbdk", "status": "prepared"},
                {"id": "cli", "status": "prepared"},
                {"id": "uv", "status": "installing"},
            ],
        )
        downloaded = sizes["gbdk"] + 1_000_000
        (self.root / "downloads" / "blob").write_bytes(b"\0" * downloaded)
        answer = onboarding.progress(state, self.root)
        self.assertEqual(answer["downloaded_bytes"], downloaded)
        self.assertEqual(answer["fraction"], round(downloaded / total, 4))

    def test_failed_component_carries_its_error_and_done_is_whole(self):
        state = {"state": "failed", "started_at": time.time(), "baseline_bytes": 0}
        write_run(
            self.root, [{"id": "gbdk", "status": "failed", "error": {"message": "ENOTFOUND github.com"}}], "incomplete"
        )
        answer = onboarding.progress(state, self.root)
        self.assertEqual(answer["run"]["components"]["gbdk"]["error"], "ENOTFOUND github.com")
        self.assertEqual(onboarding.progress({"state": "done", "started_at": time.time()}, self.root)["fraction"], 1.0)

    def test_python_checks_name_the_interpreter_and_pinned_packages(self):
        checks = onboarding._checks(
            {
                "id": "emulator",
                "provenance": {
                    "pythonVersion": "3.13.12",
                    "pythonExecutableSha256": "a" * 64,
                    "requirementsSha256": "b" * 64,
                    "resolvedPackages": [{"name": "pyboy"}, {"name": "pillow"}, {"name": "numpy"}],
                },
            }
        )
        self.assertEqual([check["file"] for check in checks], ["python 3.13.12", "3 pinned PyPI packages"])


class FakeEngine:
    def __init__(self, answer, gate=None):
        self.answer, self.gate, self.closed, self.calls = answer, gate, False, []

    def call_tool(self, tool, arguments, timeout, cancel=None):
        self.calls.append((tool, arguments))
        if self.gate:
            self.gate.wait(5)
        return self.answer

    def close(self, grace=None):
        self.closed = True


def install_broker(engine):
    return bare_broker(
        new_engine=lambda name: engine,
        last_activity=0,
    )


class BrokerInstall(unittest.TestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp()) / "toolchain"
        self.addCleanup(shutil.rmtree, self.root.parent, ignore_errors=True)
        patches = [
            mock.patch.object(broker_install.paths, "setup_root", return_value=self.root),
            mock.patch.object(broker_install.toolchain, "seed_toolchain_cache", return_value={"seeded": False}),
            # The journal (recovery.py) goes beside the toolchain, in this test's folder; any disk has room.
            mock.patch.object(broker_install.paths, "DEPS_ROOT", self.root.parent / ".cache"),
            mock.patch.object(broker_install.toolchain, "free_space", return_value={"enough": True}),
        ]
        for item in patches:
            item.start()
            self.addCleanup(item.stop)

    def wait_finished(self, broker):
        for _ in range(200):
            if not broker.installer.install_running():
                return
            time.sleep(0.01)
        self.fail("install did not finish")

    def test_runs_toolchain_prepare_for_build_and_emulator_without_a_chat(self):
        gate = threading.Event()
        engine = FakeEngine({"structuredContent": {"success": True, "stage": "ready"}}, gate)
        broker = install_broker(engine)
        self.assertEqual(broker.installer.start_install()["state"], "running")
        self.assertTrue(broker.installer.install_running())
        self.assertEqual(
            broker.installer.start_install()["state"], "running", "a second start joins the running install"
        )
        gate.set()
        self.wait_finished(broker)
        self.assertEqual(engine.calls, [("toolchain_prepare", {"components": ["build", "emulator"]})])
        self.assertTrue(engine.closed)
        self.assertEqual(broker.installer.state["state"], "done")
        self.assertFalse(broker.installer.prepare_lock.locked(), "the setup lock is released")

    def test_a_failed_prepare_reports_the_component_error(self):
        engine = FakeEngine(
            {
                "isError": False,
                "structuredContent": {
                    "success": False,
                    "stage": "incomplete",
                    "result": {
                        "components": [
                            {"id": "gbdk", "status": "prepared"},
                            {
                                "id": "cli",
                                "status": "failed",
                                "error": {"message": "yarn: ENOTFOUND registry.npmjs.org"},
                            },
                        ]
                    },
                },
            }
        )
        broker = install_broker(engine)
        broker.installer.start_install()
        self.wait_finished(broker)
        self.assertEqual(broker.installer.state["state"], "failed")
        # An unreachable download source is named as such, with what to do about it.
        self.assertEqual(broker.installer.state["code"], "NETWORK")
        self.assertEqual(broker.installer.state["error"], "cli: yarn: ENOTFOUND registry.npmjs.org")
        self.assertIn("internet connection", broker.installer.state["hint"])

    def test_refused_while_a_chat_is_preparing(self):
        broker = install_broker(FakeEngine({}))
        broker.installer.prepare_lock.acquire()
        with self.assertRaises(Denied) as refused:
            broker.installer.start_install()
        self.assertEqual(refused.exception.code, "OPERATION_IN_PROGRESS")
        self.assertEqual(broker.installer.state["state"], "idle")

    def test_a_thread_that_cannot_start_releases_the_lock(self):
        broker = install_broker(FakeEngine({}))
        with mock.patch.object(broker_install.threading, "Thread", side_effect=RuntimeError("can't start new thread")):
            with self.assertRaises(RuntimeError):
                broker.installer.start_install()
        self.assertFalse(broker.installer.prepare_lock.locked())
        self.assertFalse(broker.installer.install_running())
        self.assertEqual(broker.installer.state["state"], "failed")

    def test_a_stopping_broker_closes_the_install_worker(self):
        gate = threading.Event()
        engine = FakeEngine({"structuredContent": {"success": True}}, gate)
        broker = install_broker(engine)
        broker.installer.start_install()
        for _ in range(200):
            if broker.installer.engine is not None:
                break
            time.sleep(0.01)
        broker.controller.close_all()
        self.assertTrue(engine.closed)
        gate.set()
        self.wait_finished(broker)
        self.assertIsNone(broker.installer.engine)

    def test_a_running_install_keeps_the_broker_alive(self):
        gate = threading.Event()
        broker = install_broker(FakeEngine({"structuredContent": {"success": True}}, gate))
        broker.lifecycle.stopping = threading.Event()
        broker.installer.start_install()
        with self.assertRaises(Denied):
            broker.control({"op": "shutdown"})
        self.assertFalse(broker.lifecycle.stopping.is_set())
        gate.set()
        self.wait_finished(broker)
