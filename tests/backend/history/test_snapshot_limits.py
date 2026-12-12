"""Check the accepted size boundary and the default snapshot retention policy on disk."""

import unittest
from unittest import mock

from backend.history import snapshots
from tests.support import isolated_home


class SnapshotLimits(unittest.TestCase):
    def setUp(self):
        base = isolated_home(self).base
        self.store = base / "snapshots"
        self.project = base / "game"
        self.project.mkdir()
        self.source = self.project / "game.gbsproj"

    def test_default_snapshot_limits(self):
        self.assertEqual(snapshots.MAX_BYTES, 64 * 1024 * 1024)
        self.assertEqual(snapshots.MAX_FILES, 20_000)
        self.assertEqual(snapshots.KEEP, 30)

    def test_exact_limit_is_accepted_and_one_more_byte_or_file_is_skipped(self):
        with mock.patch.object(snapshots, "MAX_BYTES", 2), mock.patch.object(snapshots, "MAX_FILES", 1):
            self.source.write_bytes(b"{}")
            self.assertNotIn("skipped", snapshots.take(self.store, "game", self.project, now_ms=1000))
            self.source.write_bytes(b"{} ")
            self.assertIn("skipped", snapshots.take(self.store, "game", self.project, now_ms=1001))
            self.source.write_bytes(b"{}")
            (self.project / "next.json").touch()
            self.assertIn("skipped", snapshots.take(self.store, "game", self.project, now_ms=1002))
        self.assertEqual([s["id"] for s in snapshots.list_snapshots(self.store, "game")], ["1000"])

    def test_default_retention_retires_only_the_oldest_build(self):
        for index in range(31):
            self.source.write_text(str(index))
            snapshots.take(self.store, "game", self.project, now_ms=1000 + index)
        self.assertEqual(
            [s["id"] for s in snapshots.list_snapshots(self.store, "game")],
            [str(1000 + index) for index in range(30, 0, -1)],
        )
