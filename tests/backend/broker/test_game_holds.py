"""Holding a game while an installed game's files are replaced (backend/broker/holds.py).

Run alone: python -m unittest tests.backend.broker.test_game_holds
"""

import os
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.broker.broker import Denied, Lane  # noqa: E402 - the repository root goes on sys.path first
from backend.broker import holds, lifecycle  # noqa: E402
from tests.backend.broker.bare import bare_broker  # noqa: E402
from tests.support import isolated_home  # noqa: E402

PROFILE = "/profiles/studio"


class Engine:
    def __init__(self, alive=True):
        self.living = alive
        self.unanswered = False

    def alive(self):
        return self.living

    def unconfirmed(self):
        return self.unanswered


class Holds(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = os.path.realpath(self.base / "Space Game")
        os.makedirs(self.root)
        self.closed = []
        self.broker = bare_broker()
        self.broker.close_lane_engine = lambda lane, reason: self.closed.append((lane.owner, reason))

    def lane(self, name, *, selected=True, engine=None, inflight=0):
        lane = Lane((PROFILE, name))
        lane.selected_root = self.root if selected else None
        lane.engine, lane.inflight = engine, inflight
        self.broker.lanes[lane.owner] = lane
        if selected:
            self.broker.writer_leases[self.root] = lane.owner
        return lane

    def op(self, op):
        return self.broker.control({"op": op, "root": self.root})

    def test_a_game_open_in_a_conversation_is_not_held(self):
        for engine, inflight in ((Engine(), 0), (None, 1)):
            with self.subTest(engine=engine, inflight=inflight):
                self.broker.lanes.clear()
                self.lane("chat", engine=engine, inflight=inflight)
                with self.assertRaises(Denied) as refused:
                    self.op("hold_game")
                self.assertEqual(refused.exception.code, "GAME_BUSY")

    def test_a_hold_forgets_a_gone_workers_selection_and_refuses_calls_until_released(self):
        gone = self.lane("gone", engine=Engine(alive=False))
        self.assertEqual(self.op("hold_game"), {"ok": True})
        self.assertIsNone(gone.selected_root)
        self.assertNotIn(self.root, self.broker.writer_leases)
        other = self.lane("other")
        with self.assertRaises(Denied) as refused:
            self.broker.refuse_held(other, None)
        self.assertEqual(refused.exception.code, "GAME_BUSY")
        with self.assertRaises(Denied):
            self.broker.refuse_held(self.lane("opener", selected=False), self.root)
        self.op("release_game")
        self.broker.refuse_held(self.lane("later", selected=False), self.root)
        self.assertIsNone(other.selected_root)  # it opened the game meanwhile: its worker has the old files
        self.assertIn(other.owner, [owner for owner, _ in self.closed])

    def test_a_hold_ends_on_its_own(self):
        self.op("hold_game")
        with mock.patch.object(holds.time, "monotonic", return_value=holds.time.monotonic() + holds.HOLD_SECONDS + 1):
            self.broker.refuse_held(self.lane("later", selected=False), self.root)

    def test_a_parked_selection_does_not_block_update_and_remains_protected_during_the_hold(self):
        parked = self.lane("chat", engine=Engine())
        parked.selection_pending = True
        self.assertEqual(self.op("hold_game"), {"ok": True})
        self.assertEqual(parked.selected_root, self.root)
        with self.assertRaises(Denied) as refused:
            self.broker.refuse_held(parked, None)
        self.assertEqual(refused.exception.code, "GAME_BUSY")

        parked.inflight = 1  # a call has reserved the lane and is waiting for the held-root check
        self.assertEqual(self.op("release_game"), {"ok": True})
        self.assertIsNone(parked.selected_root)
        self.assertFalse(parked.selection_pending)
        self.assertEqual(self.closed, [], "the diagnostic worker never opened the old files")

    def test_a_parked_workers_unconfirmed_diagnostic_blocks_the_hold(self):
        parked = self.lane("chat", engine=Engine())
        parked.selection_pending = True
        parked.engine.unanswered = True
        with self.assertRaises(Denied) as refused:
            self.op("hold_game")
        self.assertEqual(refused.exception.code, "GAME_BUSY")
        parked.engine.unanswered = False
        self.assertEqual(self.op("hold_game"), {"ok": True})

    def test_a_live_hold_keeps_the_broker_from_stopping(self):
        self.broker.install_busy = lambda: False
        self.broker.connections, self.broker.broker_idle, self.broker.lane_idle, self.broker.last_activity = 0, 0, 60, 0
        self.op("hold_game")
        with self.assertRaises(Denied) as refused:
            self.broker.shutdown(force=False)  # Setup's Remove downloaded tools, another copy of the plugin
        self.assertEqual(refused.exception.code, "BUSY")
        self.broker.housekeeping()
        self.assertFalse(self.broker.stopping.is_set(), "the idle exit waits for the hold")
        self.enterContext(mock.patch.object(lifecycle, "RETIRE_RECHECK", 0.01))
        with self.assertRaises(Denied) as retiring:
            self.broker.retire()  # a client of newer code: it waits for the hold
        self.assertEqual(retiring.exception.code, "RETIRING")
        self.assertFalse(self.broker.stopping.wait(0.1))
        with self.assertRaises(Denied) as restarting:
            self.op("hold_game")  # a retiring broker takes no new hold
        self.assertEqual(restarting.exception.code, "RESTARTING")
        self.op("release_game")
        self.assertTrue(self.broker.stopping.wait(5))

    def test_a_relative_root_is_refused(self):
        with self.assertRaises(Denied) as refused:
            self.broker.control({"op": "hold_game", "root": "games/x"})
        self.assertEqual(refused.exception.code, "INVALID_ARGUMENTS")


if __name__ == "__main__":
    unittest.main()
