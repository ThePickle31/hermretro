from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path

WORKER_PATH = Path(__file__).resolve().parents[3] / "engine" / "scripts" / "emulator_worker.py"
spec = importlib.util.spec_from_file_location("emulator_worker_under_test", WORKER_PATH)
worker_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker_module)


class RecordingLimitsTests(unittest.TestCase):
    def test_a_recording_kept_with_a_recent_frame_count_reads_without_it(self):
        stored = {
            "sampleEveryFrames": 2,
            "recentFrameCount": 12,
            "maxBytes": 65536,
            "maxFrames": 100,
            "maxWallTimeMs": 1000,
        }
        self.assertEqual(
            worker_module.recording_limits(stored),
            {"sampleEveryFrames": 2, "maxBytes": 65536, "maxFrames": 100, "maxWallTimeMs": 1000},
        )

    def test_a_recording_option_nothing_knows_is_refused(self):
        with self.assertRaisesRegex(ValueError, "^Unknown recording options: speed$"):
            worker_module.recording_limits({"speed": 2})


if __name__ == "__main__":
    unittest.main()
