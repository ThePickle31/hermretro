import unittest
from types import SimpleNamespace
from unittest import mock

from backend.system import events


class Events(unittest.TestCase):
    def test_listeners_run_in_order_and_failures_are_counted(self):
        heard = []
        listeners = (
            lambda **payload: heard.append(("one", payload)),
            lambda **_payload: 1 / 0,
            lambda **payload: heard.append(("three", payload)),
            lambda **_payload: 1 / 0,
        )
        with mock.patch.object(events, "_listeners", {"test.happened": listeners}):
            self.assertEqual(events.emit("test.nobody_listens"), 0)
            with self.assertLogs(events.logger, "ERROR"):
                failed = events.emit("test.happened", game="g")
        self.assertEqual(heard, [("one", {"game": "g"}), ("three", {"game": "g"})])
        self.assertEqual(failed, 2)

    def test_a_failed_load_publishes_nothing_then_reuses_cached_modules_once(self):
        heard = []
        features = SimpleNamespace(FEATURES=("assets", "history"))
        cached = SimpleNamespace(first=events.on("test.happened")(lambda: heard.append("first")))
        retried = SimpleNamespace(second=events.on("test.happened")(lambda: heard.append("second")))
        sequence = [features, cached, ImportError("history"), features, cached, retried]
        with (
            mock.patch.object(events, "_listeners", None),
            mock.patch.object(events.importlib, "import_module", side_effect=sequence),
        ):
            with self.assertLogs(events.logger, "ERROR"):
                self.assertEqual(events.emit("test.happened"), 1)
            self.assertIsNone(events._listeners)
            self.assertEqual(heard, [])
            self.assertTrue(events.listeners_ready())
            self.assertEqual(events.emit("test.happened"), 0)
            self.assertEqual(heard, ["first", "second"])

    def test_the_first_emit_loads_every_features_listeners(self):
        with mock.patch.object(events, "_listeners", None):
            self.assertEqual(events.emit("test.nobody_listens"), 0)
            self.assertIn("library.build_reported", events._listeners)
