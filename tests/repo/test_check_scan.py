"""The scan runs in the Python that has the scanner's packages, without starting Hermes."""

import json
import subprocess
import sys
import tempfile
import unittest
import venv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))

import check  # noqa: E402 - tools/check.py is imported from its own folder

# A scanner that needs a package only Hermes's environment has, as Hermes 1.0's does.
GUARD = """
import scanner_package
from types import SimpleNamespace
def scan_plugin(target):
    return SimpleNamespace(verdict=scanner_package.VERDICT, findings=[])
"""
# What the scan reads of Hermes's package manager: the environment it recorded for this install, if any.
ENVIRONMENTS = """
from pathlib import Path
def committed_venv(root):
    recorded = root / "recorded"
    if recorded.read_text() == "broken":
        raise RuntimeError("cannot read dependency environment")
    return Path(recorded.read_text()) if recorded.read_text() else None
def venv_python(environment):
    return environment / "bin" / "python"
"""


class ScannerPython(unittest.TestCase):
    def setUp(self):
        self.source = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.target = self.source / "plugin"
        self.target.mkdir()
        for name, text in (
            ("tools/plugin_guard.py", GUARD),
            ("pm/environments.py", ENVIRONMENTS),
            # Starting Hermes can repair or update the install: the scan never does.
            ("hermes_bootstrap.py", "raise SystemExit('the scan started Hermes')\n"),
            ("recorded", ""),
        ):
            (self.source / name).parent.mkdir(exist_ok=True)
            (self.source / name).write_text(text, encoding="utf-8")

    def scan(self) -> subprocess.CompletedProcess:
        command = [check.scanner_python(self.source), "-I", "-c", check.SCAN, str(self.source), str(self.target)]
        return subprocess.run(command, text=True, capture_output=True)

    def test_an_installed_hermes_is_scanned_in_its_recorded_environment(self):
        environment = self.source / "environment"
        venv.create(environment)
        packages = next(environment.glob("lib/python*/site-packages"))
        (packages / "scanner_package.py").write_text("VERDICT = 'safe'\n", encoding="utf-8")
        (self.source / "recorded").write_text(str(environment), encoding="utf-8")
        self.assertEqual(check.scanner_python(self.source), str(environment / "bin" / "python"))
        done = self.scan()
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(json.loads(done.stdout)["verdict"], "safe")

    def test_a_checkout_with_no_recorded_environment_is_scanned_with_this_python(self):
        self.assertEqual(check.scanner_python(self.source), sys.executable)
        self.assertIn("No module named 'scanner_package'", self.scan().stderr)

    def test_a_checkout_older_than_the_package_manager_is_scanned_with_this_python(self):
        (self.source / "pm" / "environments.py").unlink()
        self.assertEqual(check.scanner_python(self.source), sys.executable)

    def test_an_environment_that_cannot_be_read_says_how_to_fix_it(self):
        (self.source / "recorded").write_text("broken", encoding="utf-8")
        with self.assertRaisesRegex(AssertionError, r"cannot read dependency environment\nFIX: "):
            check.scanner_python(self.source)


if __name__ == "__main__":
    unittest.main()
