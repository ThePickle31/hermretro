"""Snapshot cap constants stay positive and consistent."""

import unittest

from backend.history import snapshots


class SnapshotLimits(unittest.TestCase):
    def test_caps_are_positive(self):
        self.assertGreater(snapshots.MAX_BYTES, 0)
        self.assertGreater(snapshots.MAX_FILES, 0)
        self.assertGreater(snapshots.KEEP, 0)
