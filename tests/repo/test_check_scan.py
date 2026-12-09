"""The scan runs where the scanner's packages are: behind an installed Hermes's bootstrap, else in this Python."""

import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))

import check  # noqa: E402 - tools/check.py is imported from its own folder

# A scanner that needs a package only the bootstrap puts on the path, as Hermes 1.0's does.
GUARD = """
import scanner_package
from types import SimpleNamespace
def scan_plugin(target):
    return SimpleNamespace(verdict=scanner_package.VERDICT, findings=[])
"""
# Hermes's bootstrap finishes an unfinished update unless it is told not to; this one fails where it would.
BOOTSTRAP = """
import os, sys
from pathlib import Path
assert os.environ.get("HERMES_DISABLE_LAZY_INSTALLS") == "1", "the bootstrap may install"
sys.path.append(str(Path(__file__).parent / "environment"))
"""


class ScanCommand(unittest.TestCase):
    def setUp(self):
        self.source = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.target = self.source / "plugin"
        self.target.mkdir()
        for name, text in (
            ("tools/plugin_guard.py", GUARD),
            ("hermes_bootstrap.py", BOOTSTRAP),
            ("environment/scanner_package.py", "VERDICT = 'safe'\n"),
        ):
            (self.source / name).parent.mkdir(exist_ok=True)
            (self.source / name).write_text(text, encoding="utf-8")

    def launcher(self, body: str) -> None:
        launcher = self.source / ".hermes" / "bin" / "hermes"
        launcher.parent.mkdir(parents=True)
        launcher.write_text(f"#!/bin/sh\n{body}\n", encoding="utf-8")
        launcher.chmod(0o755)

    def test_an_installed_hermes_is_scanned_behind_its_bootstrap(self):
        python = self.source / "hermes-python"
        python.symlink_to(sys.executable)
        command = json.dumps([str(python), "-I", "-c", "import hermes_bootstrap"])
        self.launcher(f"[ \"$1\" = --print-runtime-command ] && echo '{command}'")
        self.assertEqual(check.scan_command(self.source, self.target)[0], str(python))
        done = check.run_scan(self.source, self.target)
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(json.loads(done.stdout)["verdict"], "safe")

    def test_a_bare_checkout_is_scanned_with_this_python_alone(self):
        self.assertEqual(check.scan_command(self.source, self.target)[0], sys.executable)
        self.assertIn("No module named 'scanner_package'", check.run_scan(self.source, self.target).stderr)

    def test_a_launcher_that_does_not_start_says_how_to_fix_it(self):
        self.launcher("echo broken >&2; exit 3")
        with self.assertRaisesRegex(AssertionError, r"broken\nFIX: "):
            check.scan_command(self.source, self.target)


if __name__ == "__main__":
    unittest.main()
