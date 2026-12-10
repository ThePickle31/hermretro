import sys
import unittest
from pathlib import Path
from unittest import mock

from tests.support import isolated_home

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import studio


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
