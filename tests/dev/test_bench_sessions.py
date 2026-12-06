"""tools/dev/bench_sessions.py: the report reads a copy of state.db taken while it did not change (what a game's
sessions and messages are: test_bench.py, through the report)."""

import sys
import unittest
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOP / "tools" / "dev"))

import bench_sessions  # noqa: E402 - tools/dev, put on the path just above
from tests.dev.test_bench import CliFixture  # noqa: E402 - after tools/dev, as test_bench imports bench


class SnapshotTest(CliFixture):
    def test_a_database_that_changes_while_it_is_copied_is_refused(self):
        with (
            mock.patch.object(bench_sessions, "stamp", side_effect=range(100)),  # a new size or time at every look
            self.assertRaisesRegex(bench_sessions.BenchError, "changed each time it was copied"),
            bench_sessions.snapshot(self.home / "state.db"),
        ):
            pass


if __name__ == "__main__":
    unittest.main()
