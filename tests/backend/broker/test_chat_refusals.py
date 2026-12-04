"""Two refusals a chat's tool call meets before any work: the hardware tools while the user's ``hardware_enabled`` is
off (Broker.call, and the setting the tool handler sends it), and a worker whose live tool contracts differ from the
pinned ones (ENGINE_PIN_MISMATCH, lane.py and installed.py). Hardware is never run: the engine here is a stub, and
each test shows it was not reached.

Run alone: python -m unittest tests.backend.broker.test_chat_refusals
"""

import json
import os
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.broker.broker import Denied  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.lane import canonical_hash  # noqa: E402 - the repository root goes on sys.path first
from backend.hermes import host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import install_build  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.broker import test_installed_chat as shared  # noqa: E402 - the repository root goes on sys.path first
from tests.support import FakeBrokerClient, make_installed_game  # noqa: E402 - the repository root goes on sys.path first

HARDWARE_TOOLS = ("device", "setup", "flash", "play", "device_capture")


class HardwareOff(shared.Base):
    def test_every_hardware_tool_is_refused_before_a_worker_or_a_lane_exists(self):
        for tool in HARDWARE_TOOLS:
            for policy in ({}, {"hardware_enabled": False}):
                with self.subTest(tool=tool, policy=policy):
                    self.refused("HARDWARE_DISABLED", "chat", tool, **policy)
        self.assertEqual(self.started, [])
        self.assertEqual(self.broker.lanes, {})
        self.assertFalse(self.broker.hardware_lock.locked())

    def test_a_chat_with_a_running_worker_is_refused_without_reaching_it(self):
        self.assertTrue(self.call("chat", "session_status")["ok"])
        engine = self.broker.lanes[(host._profile_identity(), "chat")].engine
        for tool in HARDWARE_TOOLS:
            self.refused("HARDWARE_DISABLED", "chat", tool)
        self.assertEqual([tool for tool, _arguments in engine.calls], ["session_status"])
        self.assertEqual(len(self.started), 1)


class HandlerHardwareOff(shared.Base):
    """The tool handler reads the setting at each call and the broker applies it: what the agent is told."""

    def setUp(self):
        super().setUp()
        self.setting = {}
        self.ctx = mock.Mock()
        self.ctx.get_config = lambda key, default=None: self.setting.get(key, default)
        self.broker.owner_of = lambda request: (request["owner"]["profile"], request["owner"]["conversation_id"])
        client = FakeBrokerClient(self.served)
        self.enterContext(mock.patch.object(host, "ensure_broker", lambda **_: client))

    def served(self, owner, tool, arguments, origin, policy):
        request = {"owner": owner, "tool": tool, "arguments": arguments, "origin": origin, "policy": policy}
        try:
            return self.broker.call(request)
        except Denied as denial:  # the socket server's answer to a refusal (server.py)
            return {"ok": False, "dispatched": False, "denied": {"code": denial.code, "message": str(denial)}}

    def ask(self, tool):
        handler = host.make_tool_handler(self.ctx, {"name": tool})
        return json.loads(handler({}, conversation_id="chat", session_id="chat"))

    def test_the_agent_is_told_hardware_is_off_and_nothing_starts(self):
        for setting in ({}, {"hardware_enabled": False}):
            self.setting = setting
            for tool in HARDWARE_TOOLS:
                with self.subTest(tool=tool, setting=setting):
                    answer = self.ask(tool)
                    self.assertEqual((answer.get("code"), answer.get("dispatched")), ("HARDWARE_DISABLED", False))
                    self.assertIn("hardware_enabled", answer.get("error", ""))
        self.assertEqual(self.started, [])
        self.assertEqual(self.broker.lanes, {})


class Engine(shared.Engine):
    live = shared.PINNED

    def list_tools(self):
        return self.live, []


class EnginePin(shared.Base):
    """A worker runs a call only while the tools it lists are the pinned ones, byte for byte."""

    def setUp(self):
        super().setUp()
        self.broker.pinned_hash = canonical_hash(shared.PINNED)
        self.engines = []
        changed = {**shared.PINNED[0], "description": "changed"}
        self.drifts = {
            "a tool changed": [changed, *shared.PINNED[1:]],
            "a tool added": [*shared.PINNED, {"name": "added_later"}],
            "a tool missing": shared.PINNED[1:],
        }

    def new_engine(self, _name, workspace=None):
        self.started.append(workspace)
        self.engines.append(Engine(workspace or self.home.base, workspace))
        return self.engines[-1]

    def test_a_worker_listing_the_pinned_tools_runs_the_call(self):
        self.assertTrue(self.call("chat", "session_status")["ok"])
        self.assertFalse(self.engines[0].closed)

    def test_a_worker_listing_anything_else_is_closed_and_runs_nothing(self):
        for name, live in self.drifts.items():
            with self.subTest(name), mock.patch.object(Engine, "live", live):
                self.refused("ENGINE_PIN_MISMATCH", "chat", "session_status")
                engine = self.engines[-1]
                self.assertTrue(engine.closed)
                self.assertEqual(engine.calls, [])
                self.assertIsNone(self.broker.lanes[(host._profile_identity(), "chat")].engine)
        self.assertEqual(len(self.engines), len(self.drifts))

    def test_the_test_build_of_an_installed_game_is_refused_the_same_way(self):
        _game, root = make_installed_game(self.home, source=True, chat="st-src")
        install_build.allow(root)
        with mock.patch.object(Engine, "live", self.drifts["a tool changed"]), self.assertRaises(Denied) as refused:
            self.broker.test_build({"root": os.path.realpath(root)})
        self.assertEqual(refused.exception.code, "ENGINE_PIN_MISMATCH")
        self.assertTrue(self.engines[-1].closed)
        self.assertEqual(self.engines[-1].calls, [])
        self.assertEqual(self.broker._live_holds(), {})


if __name__ == "__main__":
    unittest.main()
