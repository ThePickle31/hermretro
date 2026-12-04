"""tools/ci/acceptance_times.py: the acceptance suite's longest stretches for a CI run's summary page, from the
evidence the suite wrote, and nothing (never a failure) when there is none."""

import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "ci"))

import acceptance_times  # noqa: E402 - tools/ci/acceptance_times.py is imported from its own folder


def printed(path: Path) -> str:
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        code = acceptance_times.main([str(path)])
    assert code == 0
    return out.getvalue()


class Table(unittest.TestCase):
    def test_the_longest_stretches_come_first_under_the_total(self):
        checks = [{"id": f"C{n}", "title": f"check {n}", "seconds": float(n)} for n in range(1, 21)]
        lines = acceptance_times.table(checks, "Linux x86_64").splitlines()
        self.assertEqual(
            lines[0],
            "**Acceptance on Linux x86_64: 210 s up to the last of 20 checks.** The 15 longest stretches, each the "
            "time from the check before it:",
        )
        self.assertEqual(lines[4], "| 20.0 | C20 check 20 |")
        self.assertEqual(len(lines), 4 + acceptance_times.SLOWEST)

    def test_a_bar_in_a_title_stays_in_its_cell(self):
        text = acceptance_times.table([{"id": "A1", "title": "a | b", "seconds": 1}], "macOS")
        self.assertIn("| 1.0 | A1 a \\| b |", text)

    def test_evidence_from_before_the_times_prints_nothing(self):
        self.assertEqual(acceptance_times.table([{"id": "A1", "title": "old", "passed": True}], "macOS"), "")


class Evidence(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.file = Path(folder.name) / "broker-acceptance.json"

    def test_it_reads_the_checks_of_the_evidence(self):
        self.file.write_text(json.dumps({"checks": [{"id": "A1", "title": "one", "seconds": 2.5}]}))
        self.assertIn("| 2.5 | A1 one |", printed(self.file))

    def test_missing_or_broken_evidence_prints_nothing(self):
        self.assertEqual(printed(self.file), "")
        self.file.write_text("{not json")
        self.assertEqual(printed(self.file), "")
        self.file.write_text("[]")
        self.assertEqual(printed(self.file), "")


if __name__ == "__main__":
    unittest.main()
