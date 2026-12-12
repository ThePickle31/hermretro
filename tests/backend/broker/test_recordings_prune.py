"""The broker prunes a game's recordings once no chat has used the game for lane_idle and no worker of its holds it
(control.py, prune_idle_games); the prune itself is tests/backend/library/test_recordings.py."""

import os
import threading
import time
import unittest
from unittest import mock

from backend.broker import client
from backend.broker.broker import Lane
from backend.hermes import host as hermes_host
from backend.catalog import recordings
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.backend.library.recording_fakes import attempt, identified_game
from tests.support import isolated_home

PROFILE = "/profiles/studio"
IDLE = 300
ACTIVE = ("emulatorActive", "webPreviewActive", "deviceCaptureActive", "deviceOperationActive")


class Worker(EngineStub):
    pid = 0

    def __init__(self, root):
        super().__init__(root)
        self.called = threading.Event()

    def call_tool(self, tool, arguments, timeout=None, *, meta=None):
        if tool == "session_status":  # the idle probe: nothing open
            return {"structuredContent": dict.fromkeys(ACTIVE, False)}
        self.called.set()
        return super().call_tool(tool, arguments, timeout)

    def alive(self):
        return not self.closed

    def unconfirmed(self):
        return False


class IdleGames(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.root = identified_game(home)
        self.key = os.path.realpath(self.root)
        self.broker = bare_broker(
            games=hermes_host.registry(),
            lane_idle=IDLE,
            tools={"emulator_status"},
            read_only=frozenset({"emulator_status"}),
            connections=1,
            broker_idle=600,
            last_activity=time.monotonic(),
        )
        self.broker.owner_of = lambda request: (PROFILE, request["conversation"])
        self.loose = attempt(self.root / "artifacts" / "playtests" / "loose")

    def lane(self, chat="chat", *, live=True) -> Lane:
        lane = Lane((PROFILE, chat))
        lane.selected_root = self.key
        lane.engine = Worker(self.root)
        lane.engine.closed = not live
        self.broker.lanes.by_owner[lane.owner] = lane
        return lane

    def call(self, chat="chat", **request):
        return self.broker.call({"conversation": chat, "tool": "emulator_status", "recordingsLock": True, **request})

    def used(self, seconds_ago: float) -> None:
        self.broker.controller.idle_games[self.key] = time.monotonic() - seconds_ago

    def test_a_game_is_pruned_once_idle_for_lane_idle_and_not_before(self):
        self.lane()
        self.call()
        self.broker.lanes.by_owner[(PROFILE, "chat")].engine.close()
        self.broker.controller.housekeeping()
        self.assertTrue(self.loose.is_dir(), "used a moment ago")
        self.used(IDLE + 1)
        self.broker.controller.housekeeping()
        self.assertFalse(self.loose.exists())
        self.assertNotIn(self.key, self.broker.controller.idle_games)

    def test_a_worker_or_a_call_on_the_game_keeps_it(self):
        lane = self.lane()
        self.used(IDLE + 1)
        self.broker.controller.prune_idle_games()
        self.assertTrue(self.loose.is_dir(), "its worker is live")
        lane.engine.close()
        lane.inflight = 1
        self.broker.controller.prune_idle_games()
        self.assertTrue(self.loose.is_dir(), "a call is in flight")
        lane.inflight = 0
        self.broker.controller.prune_idle_games()
        self.assertFalse(self.loose.exists())

    def test_a_worker_closed_by_the_idle_cap_leaves_its_game_to_be_pruned_once_idle(self):
        lane = self.lane()
        self.call()
        self.broker.controller.pressure_idle = 60
        lane.last_used = time.monotonic() - 90
        self.used(90)
        self.assertTrue(self.broker.controller.close_lane_if_idle(lane, pressure=True))
        self.broker.controller.housekeeping()
        self.assertTrue(self.loose.is_dir(), "an idle cap is no idle game")
        self.used(IDLE + 1)
        self.broker.controller.housekeeping()
        self.assertFalse(self.loose.exists())

    def test_a_newer_call_from_another_chat_keeps_the_game_from_an_older_chats_idle_close(self):
        old = self.lane("old")
        old.last_used = time.monotonic() - IDLE - 60
        new = self.lane("new")
        self.call("new")
        new.engine.close()  # its worker gone (a crash, an idle cap), its call a moment ago
        self.broker.controller.housekeeping()
        self.assertTrue(old.engine.closed, "the older chat's worker went at its idle close")
        self.assertTrue(self.loose.is_dir())

    def test_a_skipped_prune_is_tried_again(self):
        self.lane(live=False)
        self.used(IDLE + 1)
        with recordings.lock(self.root):
            self.broker.controller.housekeeping()
        self.assertTrue(self.loose.is_dir())
        self.assertIn(self.key, self.broker.controller.idle_games)
        self.broker.controller.housekeeping()
        self.assertFalse(self.loose.exists())

    def test_a_stopping_broker_prunes_only_games_already_idle(self):
        self.lane()
        self.call()
        self.broker.installer.close_install_worker = self.broker.device_flash.close_worker = lambda: None
        self.broker.controller.close_all()
        self.assertTrue(self.loose.is_dir(), "a stop between two calls of a turn")
        self.used(IDLE + 1)
        self.broker.controller.close_all()
        self.assertFalse(self.loose.exists())

    def test_a_game_a_client_without_the_recordings_lock_used_is_never_pruned(self):
        self.lane()
        self.call(recordingsLock=None)
        self.call()
        self.assertIsNone(self.broker.controller.idle_games[self.key])
        self.broker.lanes.by_owner[(PROFILE, "chat")].engine.close()
        self.broker.controller.housekeeping()
        self.assertTrue(self.loose.is_dir())

    def test_a_call_on_a_game_being_pruned_waits_for_the_prune(self):
        lane = self.lane()
        self.used(IDLE + 1)
        lane.engine.close()
        lane.engine = Worker(self.root)
        lane.engine.closed = True
        started, release = threading.Event(), threading.Event()

        def held_prune(*_args):
            started.set()
            release.wait(10)
            return {"outcome": "done", "removed": 0}

        with mock.patch.object(recordings, "prune", held_prune):
            pruning = threading.Thread(target=self.broker.controller.prune_idle_games)
            pruning.start()
            self.assertTrue(started.wait(10))
            lane.engine.closed = False
            calling = threading.Thread(target=self.call)
            calling.start()
            self.assertFalse(lane.engine.called.wait(0.3), "the engine call waits for the prune")
            release.set()
            pruning.join(10)
            calling.join(10)
        self.assertTrue(lane.engine.called.is_set())

    def test_every_call_from_this_client_says_it_takes_the_recordings_lock(self):
        sent = []
        broker_client = client.BrokerClient.__new__(client.BrokerClient)
        broker_client.request = lambda request: sent.append(request) or {}
        broker_client.call({"profile": "p", "conversation_id": "c"}, "emulator_status")
        self.assertIs(sent[0]["recordingsLock"], True)


if __name__ == "__main__":
    unittest.main()
