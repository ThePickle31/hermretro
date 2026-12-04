"""A running broker whose new workers cannot start is replaced when idle (real socket server in-process, no engine).

Every worker inherits the broker's Node.js and temporary folder. A versioned Node replaced at another path, or a
TMPDIR fixed and Hermes restarted, leaves a broker that survived the restart (Linux keeps it in its own scope)
failing every new worker: its handshake says so, and the client replaces it, after the work it still runs.
"""

import os
import shutil
import signal
import sys
import tempfile
import time
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.broker import client, lane, lifecycle, server  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.lane import Denied  # noqa: E402 - the repository root goes on sys.path first
from backend.system import paths  # noqa: E402 - the repository root goes on sys.path first
from backend.setup import copy_lease  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.broker.test_broker_fingerprint import Running, launched  # noqa: E402 - the repository root goes on sys.path first

POSIX = sys.platform.startswith("linux") or sys.platform == "darwin"


def executable(path: Path) -> Path:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("#!/bin/sh\necho v24.1.0\n")
    path.chmod(0o755)
    return path


@unittest.skipUnless(POSIX, "Linux and macOS only")
class StaleWorkerSetup(unittest.TestCase):
    def setUp(self):
        self.base = Path(tempfile.mkdtemp(prefix="hw-", dir="/tmp")).resolve()  # short: socket paths are capped
        self.addCleanup(shutil.rmtree, self.base, ignore_errors=True)
        self.state = self.base / "run"
        self.state.mkdir(mode=0o700)
        self.old_node = executable(self.base / "node-24.0.0" / "bin" / "node")
        self.new_node = executable(self.base / "node-24.1.0" / "bin" / "node")
        self.found = {"ok": True, "path": str(self.new_node)}
        self.temp_broken = False
        for patch in (
            mock.patch.dict(os.environ, {"HERMRETRO_HOME": str(self.base / "home"), "TMPDIR": str(self.base)}),
            mock.patch.object(paths, "verify_engine", lambda: {"verified": True}),
            mock.patch.object(paths, "find_node", lambda: self.found),
            mock.patch.object(lifecycle, "RETIRE_RECHECK", 0.05),
            # The broker reads its workers' environment (sanitized_environment), the client the one it would pass.
            mock.patch.object(server, "sanitized_environment", lambda: {"TMPDIR": "/broker-temp"}),
            mock.patch.object(
                server.host_os,
                "engine_temp_ready",
                lambda env: not (self.temp_broken and env.get("TMPDIR") == "/broker-temp"),
            ),
        ):
            patch.start()
            self.addCleanup(patch.stop)
        self.started: list[Running] = []

    def start(self, node: Path) -> Running:
        running = Running(self.state)
        running.broker.node = str(node)
        self.addCleanup(running.close)
        return running

    def spawn(self, _state, node, *, deadline):  # what ensure_broker starts: a broker of the Node it found now
        self.temp_broken = False  # a fresh broker inherits the client's (fixed) TMPDIR
        return launched(lambda: self.start(Path(node)), self.started)

    def connect(self) -> client.BrokerClient:
        with mock.patch.object(client, "spawn_broker", self.spawn):
            return client.ensure_broker(self.state, wait=10)

    def test_the_handshake_names_the_node_and_whether_temp_works(self):
        self.start(self.old_node)
        with client.BrokerClient(self.state) as connection:
            self.assertEqual(connection.hello["node"], str(self.old_node))
            self.assertIs(connection.hello["temp_ok"], True)

    def test_an_idle_broker_whose_node_was_removed_is_replaced_by_one_of_the_new_node(self):
        old = self.start(self.old_node)
        shutil.rmtree(self.old_node.parent.parent)  # the versioned install replaced at another path
        with self.connect() as connection:
            self.assertEqual(len(self.started), 1, "the broker of the deleted Node was kept")
            self.assertEqual(connection.hello["node"], str(self.new_node))
        self.assertTrue(old.stopped.wait(5))

    def test_a_broker_whose_node_is_still_installed_is_kept(self):
        old = self.start(self.old_node)  # an older Node still on disk works: no reason to replace it
        with self.connect() as connection:
            self.assertEqual(self.started, [])
            self.assertEqual(connection.hello["broker_generation"], old.broker.generation)

    def test_a_busy_broker_finishes_its_work_first_and_its_next_worker_says_what_to_do(self):
        old = self.start(self.old_node)
        shutil.rmtree(self.old_node.parent.parent)
        with old.broker.install_lock:
            old.broker.install["state"] = "running"  # busy: it is not stopped under the install
        with self.assertRaisesRegex(client.BrokerRestarting, "toolchain install"):
            self.connect()
        self.assertEqual(self.started, [])
        self.assertFalse(old.stopped.is_set())
        self.assertTrue(old.broker.retiring)  # it admits no new call meanwhile
        # A client of older code still uses it (it never asks it to make way): a new worker says what to do.
        with (
            mock.patch.object(
                paths, "select_engine", return_value={"check": {"verified": True}, "root": paths.ENGINE_ROOT}
            ),
            self.assertRaises(Denied) as denied,
        ):
            old.broker.new_engine("chromatic-studio-dev")
        self.assertEqual(denied.exception.code, "NODE_MISSING")
        self.assertIn(str(self.old_node), str(denied.exception))
        self.assertIn("close the chats that are running games", str(denied.exception))
        with old.broker.install_lock:
            old.broker.install["state"] = "done"
        self.assertTrue(old.stopped.wait(5), "it did not stop once the install had ended")

    def test_an_idle_broker_whose_temp_folder_cannot_work_is_replaced_once_the_clients_can(self):
        old = self.start(self.new_node)
        self.temp_broken = True  # TMPDIR fixed and Hermes restarted; the broker survived with the old one
        with client.BrokerClient(self.state) as probe:
            self.assertIs(probe.hello["temp_ok"], False)
        with self.connect() as connection:
            self.assertEqual(len(self.started), 1, "the broker with the unusable temp folder was kept")
            self.assertIs(connection.hello["temp_ok"], True)
        self.assertTrue(old.stopped.wait(5))

    def test_a_temp_folder_no_new_broker_could_fix_keeps_the_broker(self):
        old = self.start(self.new_node)
        self.temp_broken = True
        with mock.patch.object(client.host_os, "engine_temp_ready", return_value=False):  # the client's is bad too
            with self.connect() as connection:
                self.assertEqual(self.started, [])
                self.assertEqual(connection.hello["broker_generation"], old.broker.generation)


class ChoosingTheEngine(unittest.TestCase):
    """The engine a worker starts from (lane._chosen_engine): every choice is verified, a retry's included."""

    def test_a_copy_removed_as_it_was_chosen_is_chosen_again_and_verified(self):
        copy = {"root": Path("/x/engine-2.0.2-a"), "prepared": True, "check": {"verified": True}}
        unverified = {"root": paths.ENGINE_ROOT, "prepared": False, "check": {"verified": False, "detail": "changed x"}}
        with (
            mock.patch.object(lane.setup, "select_engine", side_effect=[copy, unverified]),
            mock.patch.object(lane.setup, "hold_copy", side_effect=FileNotFoundError("gone")),
        ):
            with self.assertRaises(Denied) as raised:
                lane._chosen_engine(sys.executable)
        self.assertEqual(raised.exception.code, "ENGINE_NOT_VERIFIED")

    def test_a_copy_that_keeps_going_says_so(self):
        copy = {"root": Path("/x/engine-2.0.2-a"), "prepared": True, "check": {"verified": True}}
        with (
            mock.patch.object(lane.setup, "select_engine", return_value=copy),
            mock.patch.object(lane.setup, "hold_copy", side_effect=FileNotFoundError("gone")),
        ):
            with self.assertRaises(Denied) as raised:
                lane._chosen_engine(sys.executable)
        self.assertEqual(raised.exception.code, "ENGINE_COPY_GONE")


@unittest.skipUnless(paths.find_node()["ok"], "no usable Node.js")
class AWorkerHoldsItsCopy(unittest.TestCase):
    """A real worker started in a prepared copy, through the engine's own launcher and server, holds the copy's lease
    until it exits, after the broker has let go of its own descriptor."""

    def test_the_copy_is_in_use_until_the_worker_exits(self):
        isolated_home(self)
        with tempfile.TemporaryDirectory() as folder:
            copy = Path(folder) / "engine-2.0.2-0123456789ab"  # the bundled engine stands in for a prepared copy
            shutil.copytree(paths.ENGINE_ROOT, copy, ignore=shutil.ignore_patterns("contract", "CHANGES.md"))
            copy_lease.create(copy)
            chosen = {"root": copy, "prepared": True, "check": {"verified": True}}
            broker = mock.Mock(node=paths.find_node()["path"])
            with mock.patch.object(lane.setup, "select_engine", return_value=chosen):
                engine = lane.LaneMixin.new_engine(broker, "lease-test")
            try:
                with copy_lease.unused(copy) as unused:
                    self.assertFalse(unused, "the running worker holds the lease")
                launcher = engine._proc
                os.kill(launcher.pid, signal.SIGKILL)  # the launcher alone: its server lives on
                launcher.wait(10)
                with copy_lease.unused(copy) as unused:
                    self.assertFalse(unused, "the server the launcher started holds it too")
            finally:
                engine.close()  # reaps the whole session, the server with it
            # The lease goes when the last process's descriptors close. An Intel Mac has been seen to do that a
            # moment after the process group is gone, which is all close() can wait for.
            released = time.monotonic() + 10
            while True:
                with copy_lease.unused(copy) as unused:
                    if unused or time.monotonic() >= released:
                        break
                time.sleep(0.05)
            self.assertTrue(unused, "released once the worker has exited")


if __name__ == "__main__":
    unittest.main()
