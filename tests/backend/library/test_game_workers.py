"""The broker's side of an installed game's update (backend/library/game_workers.py).

Run alone: python -m unittest tests.backend.library.test_game_workers
"""

import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import game_workers  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402


class Client:
    def __init__(self, answer):
        self.answer, self.requests = answer, []

    def __enter__(self):
        return self

    def __exit__(self, *_):
        return False

    def request(self, request):
        self.requests.append(request)
        return self.answer


class Workers(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)

    def test_a_hold_reaches_a_broker_started_for_it_and_a_release_needs_none(self):
        client = Client({"ok": True})
        with mock.patch.object(game_workers.host, "ensure_broker", return_value=client) as started:
            game_workers.BrokerWorkers().hold(self.home.base)
        started.assert_called_once_with()  # a broker that starts meanwhile still finds the game held
        with mock.patch.object(game_workers.host, "try_connect", return_value=(None, None)):
            game_workers.BrokerWorkers().release(self.home.base)  # no broker: no hold left to release
        with mock.patch.object(game_workers.host, "try_connect", return_value=(client, None)):
            game_workers.BrokerWorkers().release(self.home.base)
        self.assertEqual([r["op"] for r in client.requests], ["hold_game", "release_game"])

    def test_a_busy_game_and_an_unreachable_broker_are_refused(self):
        busy = Client({"ok": False, "denied": {"code": "GAME_BUSY", "message": "open"}})
        with (
            mock.patch.object(game_workers.host, "ensure_broker", return_value=busy),
            self.assertRaises(game_workers.WorkersBusy) as refused,
        ):
            game_workers.BrokerWorkers().hold(self.home.base)
        self.assertEqual((refused.exception.code, refused.exception.message), ("GAME_BUSY", "open"))
        with (
            mock.patch.object(game_workers.host, "ensure_broker", side_effect=game_workers.host.BrokerUnavailable("x")),
            self.assertRaises(game_workers.WorkersBusy) as refused,
        ):
            game_workers.BrokerWorkers().hold(self.home.base)
        self.assertEqual(refused.exception.code, "BROKER")


if __name__ == "__main__":
    unittest.main()
