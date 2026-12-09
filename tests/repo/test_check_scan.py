"""The scan runs in the Python that has the scanner's packages."""

import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))

import check  # noqa: E402 - tools/check.py is imported from its own folder


class ScannerPython(unittest.TestCase):
    def setUp(self):
        self.source = Path(self.enterContext(tempfile.TemporaryDirectory()))

    def launcher(self, body: str) -> None:
        launcher = self.source / ".hermes" / "bin" / "hermes"
        launcher.parent.mkdir(parents=True)
        launcher.write_text(f"#!/bin/sh\n{body}\n", encoding="utf-8")
        launcher.chmod(0o755)

    def test_a_bare_checkout_is_scanned_with_this_python(self):
        self.assertEqual(check.scanner_python(self.source), sys.executable)

    def test_an_installed_hermes_is_scanned_with_its_own_python(self):
        command = json.dumps(["/hermes/python3", "-I", "-c", "import hermes_bootstrap"])
        self.launcher(f"[ \"$1\" = --print-runtime-command ] && echo '{command}'")
        self.assertEqual(check.scanner_python(self.source), "/hermes/python3")

    def test_a_launcher_that_does_not_start_says_how_to_fix_it(self):
        self.launcher("echo broken >&2; exit 3")
        with self.assertRaisesRegex(AssertionError, r"broken\nFIX: "):
            check.scanner_python(self.source)


if __name__ == "__main__":
    unittest.main()
