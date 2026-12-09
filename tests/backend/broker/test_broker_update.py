import json
import shutil
import socket
import tempfile
import threading
import time
import unittest
from pathlib import Path
from unittest import mock

from backend.broker import client


class OlderCodeBroker:
    def __init__(self, state: Path):
        self.requests, self.socket_path = [], state / "broker.sock"
        state.mkdir(mode=0o700, parents=True, exist_ok=True)
        (state / "broker.token").write_text("token")
        self.server = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
        self.server.bind(str(self.socket_path))
        self.server.listen()
        self.thread = threading.Thread(target=self.serve, daemon=True)
        self.thread.start()

    def serve(self):
        try:
            while True:
                connection, _ = self.server.accept()
                with connection, connection.makefile("rwb") as stream:
                    for line in stream:
                        request = json.loads(line)
                        self.requests.append(request["op"])
                        if request["op"] != "hello":
                            continue
                        answer = {
                            "ok": True,
                            "loaded_code_fingerprint": "older",
                            "plugin_root": str(client.paths.PLUGIN_ROOT),
                        }
                        stream.write((json.dumps(answer) + "\n").encode())
                        stream.flush()
        except OSError:
            return  # closed by the test

    def close(self):
        self.server.close()
        self.socket_path.unlink(missing_ok=True)


class BrokerAfterUpdate(unittest.TestCase):
    def setUp(self):
        self.base = Path(tempfile.mkdtemp(prefix="hu-", dir="/tmp")).resolve()  # short: socket paths are capped
        self.state = self.base / "run"
        self.addCleanup(shutil.rmtree, self.base, ignore_errors=True)

    def test_a_broker_that_never_answers_hello_obeys_the_startup_deadline(self):
        self.state.mkdir()
        (self.state / "broker.token").write_text("token")
        with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as listener:
            listener.bind(str(self.state / "broker.sock"))
            listener.listen()
            began = time.monotonic()
            found, error = client.try_connect(self.state, deadline=began + 1.0)
            self.assertLess(time.monotonic() - began, 5.0)
        self.assertIsNone(found)
        self.assertIsInstance(error, client.BrokerUnavailable)
        self.assertNotIsInstance(error, client.BrokerNotRunning)

    def test_silent_hello_does_not_start_another_broker(self):
        self.state.mkdir()
        (self.state / "broker.token").write_text("token")
        with (
            socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as listener,
            mock.patch.object(client.node_discovery, "find_node", return_value={"ok": True, "path": "node"}),
            mock.patch.object(client, "spawn_broker") as spawn,
        ):
            listener.bind(str(self.state / "broker.sock"))
            listener.listen()
            began = time.monotonic()
            with self.assertRaisesRegex(client.BrokerUnavailable, "did not answer hello"):
                client.ensure_broker(self.state, wait=1.0)
            self.assertLess(time.monotonic() - began, 5.0)
        spawn.assert_not_called()

    def test_a_silent_shutdown_is_unconfirmed_and_obeys_the_startup_deadline(self):
        broker = OlderCodeBroker(self.state)
        self.addCleanup(broker.close)
        with (
            mock.patch.object(client.node_discovery, "find_node", return_value={"ok": True, "path": "node"}),
            mock.patch.object(client, "spawn_broker") as spawn,
        ):
            began = time.monotonic()
            # A second: the old broker's thread has to answer hello inside it, which took a slow runner over 50 ms.
            with self.assertRaisesRegex(client.BrokerUnavailable, "did not answer shutdown") as failure:
                client.ensure_broker(self.state, wait=1.0)
            self.assertLess(time.monotonic() - began, 5.0)
        self.assertNotIsInstance(failure.exception, client.OtherCopyBusy)
        self.assertEqual(broker.requests, ["hello", "shutdown"])
        spawn.assert_not_called()

    def test_install_start_has_a_control_deadline_and_engine_calls_keep_their_budget(
        self,
    ):
        connected = client.BrokerClient.__new__(client.BrokerClient)
        connected.startup_deadline = None
        connected.sock = mock.Mock()
        connected.sock.recv.side_effect = TimeoutError
        with self.assertRaisesRegex(client.BrokerUnavailable, "did not answer install_start"):
            connected.request({"op": "install_start", "admit_until": time.monotonic() + 60})
        wire = json.loads(connected.sock.sendall.call_args.args[0])
        self.assertGreater(wire["admit_until"], time.monotonic())
        self.assertLessEqual(wire["admit_until"], time.monotonic() + client.CONTROL_TIMEOUT)
        for deadline in connected.sock.settimeout.call_args_list:
            self.assertGreater(deadline.args[0], 0)
            self.assertLessEqual(deadline.args[0], client.CONTROL_TIMEOUT)

        connected.sock.recv.side_effect = None
        connected.sock.recv.return_value = b'{"ok":true}\n'
        connected.call(None, "chromatic_toolchain_prepare", timeout=900)
        connected.sock.settimeout.assert_called_with(None)
        self.assertEqual(json.loads(connected.sock.sendall.call_args.args[0])["timeout"], 900)

    def test_a_malformed_shutdown_cannot_authorize_replacement(self):
        connected = mock.Mock()
        connected.request.return_value = {"ok": False, "denied": "invalid reply"}
        with self.assertRaisesRegex(client.BrokerUnavailable, "did not confirm shutdown"):
            client._shutdown_for_replacement(connected)

    def assert_retry_uses_remaining_budget(self, connection):
        now = 0.0

        def connect(*args, **kwargs):
            nonlocal now
            now = max(now, 0.04)
            return connection

        def sleep(seconds):
            nonlocal now
            now += seconds

        clock = mock.Mock(monotonic=lambda: now, sleep=mock.Mock(side_effect=sleep))
        with (
            mock.patch.object(client, "time", clock),
            mock.patch.object(client.node_discovery, "find_node", return_value={"ok": True, "path": "node"}),
            mock.patch.object(client, "try_connect", side_effect=connect),
            mock.patch.object(client, "spawn_broker"),
            mock.patch.object(client, "_retire_stale_broker", return_value=True),
            self.assertRaises(client.BrokerUnavailable),
        ):
            client.ensure_broker(self.state, wait=0.05)
        clock.sleep.assert_called_once()
        self.assertAlmostEqual(clock.sleep.call_args.args[0], 0.01)

    def test_a_spawn_retry_uses_only_the_remaining_budget(self):
        self.assert_retry_uses_remaining_budget((None, client.BrokerNotRunning("missing socket")))

    def test_waiting_for_shutdown_uses_only_the_remaining_budget(self):
        self.assert_retry_uses_remaining_budget((mock.Mock(), None))

    def test_a_failed_connect_that_uses_the_remaining_budget_does_not_spawn(self):
        clock = mock.Mock()
        clock.monotonic.side_effect = (0.0, 0.0, 0.05)
        with (
            mock.patch.object(client, "time", clock),
            mock.patch.object(client.node_discovery, "find_node", return_value={"ok": True, "path": "node"}),
            mock.patch.object(client, "try_connect", return_value=(None, client.BrokerNotRunning("missing socket"))),
            mock.patch.object(client, "spawn_broker") as spawn,
            self.assertRaisesRegex(client.BrokerUnavailable, "deadline expired"),
        ):
            client.ensure_broker(self.state, deadline=0.05)
        spawn.assert_not_called()
        clock.sleep.assert_not_called()
