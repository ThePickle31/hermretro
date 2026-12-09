"""The scan runs where the scanner's packages are: behind an installed Hermes's bootstrap, else in this Python."""

import json
import subprocess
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
BOOTSTRAP = "import sys\nfrom pathlib import Path\nsys.path.append(str(Path(__file__).parent / 'environment'))\n"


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

    def scan(self) -> subprocess.CompletedProcess:
        return subprocess.run(check.scan_command(self.source, self.target), text=True, capture_output=True)

    def test_an_installed_hermes_is_scanned_behind_its_bootstrap(self):
        command = json.dumps([sys.executable, "-I", "-c", "import hermes_bootstrap"])
        self.launcher(f"[ \"$1\" = --print-runtime-command ] && echo '{command}'")
        done = self.scan()
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(json.loads(done.stdout)["verdict"], "safe")

    def test_a_bare_checkout_is_scanned_with_this_python_alone(self):
        self.assertEqual(check.scan_command(self.source, self.target)[0], sys.executable)
        self.assertIn("No module named 'scanner_package'", self.scan().stderr)

    def test_a_launcher_that_does_not_start_says_how_to_fix_it(self):
        self.launcher("echo broken >&2; exit 3")
        with self.assertRaisesRegex(AssertionError, r"broken\nFIX: "):
            check.scan_command(self.source, self.target)


if __name__ == "__main__":
    unittest.main()
