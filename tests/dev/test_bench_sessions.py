"""tools/dev/bench_sessions.py: the report reads a copy of state.db taken while it did not change, and a tool result
however Hermes stored it (what a game's sessions and messages are: test_bench.py, through the report)."""

import json
import sys
import unittest
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOP / "tools" / "dev"))

import bench  # noqa: E402 - tools/dev, put on the path just above
import bench_sessions  # noqa: E402 - tools/dev, put on the path just above
from tests.dev.test_bench import OLD_ROM, SESSION, CliFixture, Fixture, built, replayed  # noqa: E402 - after tools/dev


class SnapshotTest(CliFixture):
    def test_a_database_that_changes_while_it_is_copied_is_refused(self):
        with (
            mock.patch.object(bench_sessions, "stamp", side_effect=range(100)),  # a new size or time at every look
            self.assertRaisesRegex(bench_sessions.BenchError, "changed each time it was copied"),
            bench_sessions.snapshot(self.home / "state.db"),
        ):
            pass


class ToolResultTest(Fixture):
    def test_a_playtest_stored_with_its_frames_or_as_its_parts_counts(self):
        self.session(ended=1100.0, reason="cli_close", cost=1.0)
        self.db.execute("INSERT INTO session_model_usage VALUES (?, '', 4, 1.0)", (SESSION,))
        self.tool("chromatic_rom_build", built(OLD_ROM))
        framed = json.dumps(replayed(OLD_ROM, T1="failed", F1="passed")) + "\n[screenshot]\n[screenshot]"
        parts = [
            {"type": "text", "text": json.dumps(replayed(OLD_ROM, T1="passed"))},
            {"type": "image", "data": "AA=="},
        ]
        for content in (framed, "\x00json:" + json.dumps(parts)):
            self.message("tool", tool_name="chromatic_playtest", content=content)
        self.assertEqual(bench.reports(self.home, ids=[SESSION])[SESSION[:14]].checked(), "yes")


if __name__ == "__main__":
    unittest.main()
