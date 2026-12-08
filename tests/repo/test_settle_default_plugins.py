"""The install checks' wait for Hermes's own default plugins (tools/ci/update_inside.py settle_default_plugins): Hermes
installs them detached in a new home and a new profile, and a plugin command beside that install is refused."""

import json
import subprocess
import sys
import tempfile
import types
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "ci"))

import update_inside  # noqa: E402 - tools/ci goes on sys.path first


class DefaultPlugins(unittest.TestCase):
    def settle(self, tmp: Path, run):
        args = mock.Mock(hermes_python="python3")
        with mock.patch.object(update_inside.subprocess, "run", side_effect=run), mock.patch("builtins.print"):
            update_inside.settle_default_plugins(args, tmp, tmp)

    def test_the_wait_runs_the_defaults_phase_in_the_throwaway_home(self):
        seen = []
        with tempfile.TemporaryDirectory() as folder:
            tmp = Path(folder)

            def run(command, **options):
                seen.append((command[-3:], options["env"]["HERMES_HOME"]))
                (tmp / "defaults.json").write_text(json.dumps({"installed": ["x"], "owed": []}))
                return subprocess.CompletedProcess(command, 0, "", "")

            self.settle(tmp, run)
        self.assertEqual(seen, [(["--inside", "defaults", str(tmp / "defaults.json")], str(tmp))])

    def test_a_wait_that_reports_nothing_stops_the_check_whatever_an_earlier_one_left(self):
        with tempfile.TemporaryDirectory() as folder:
            tmp = Path(folder)
            (tmp / "defaults.json").write_text(json.dumps({"installed": [], "owed": []}))
            with self.assertRaises(SystemExit) as stopped:
                self.settle(tmp, lambda command, **_: subprocess.CompletedProcess(command, 1, "", "no hermes_cli"))
        self.assertIn("no hermes_cli", str(stopped.exception))
        self.assertIn("FIX:", str(stopped.exception))

    def test_the_phase_reports_what_hermes_installed_and_what_it_still_owes(self):
        hermes = types.ModuleType("hermes_cli.default_plugins")
        hermes.install_and_record = lambda: {"installed": ["a"], "owed": ["b"], "raced": ["b"]}
        modules = {"hermes_cli": types.ModuleType("hermes_cli"), "hermes_cli.default_plugins": hermes}
        with tempfile.TemporaryDirectory() as folder, mock.patch.dict(sys.modules, modules):
            out = Path(folder) / "defaults.json"
            update_inside.inside("defaults", str(out))
            self.assertEqual(json.loads(out.read_text()), {"installed": ["a"], "owed": ["b"]})


if __name__ == "__main__":
    unittest.main()
