"""Pinning tool definitions must be repeatable and leave the baseline usable on refusal."""

import io
import json
import runpy
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest import mock


class ReconcileSchemas(unittest.TestCase):
    def setUp(self):
        self.directory = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.pin = self.directory / "tools.json"
        self.report = self.directory / "report.json"
        self.script = Path(__file__).resolve().parents[3] / "tools/engine/reconcile_schemas.py"
        with mock.patch.object(sys, "path", sys.path.copy()):
            self.main = runpy.run_path(str(self.script))["main"]

    def generate(self, names, ready=1.0):
        live = {
            "initialize": {"serverInfo": {"name": "engine", "version": "dynamic"}},
            "tools": [{"name": name} for name in names],
            "pages": 1,
            "ready_seconds": ready,
        }
        args = [str(self.script), "--write", str(self.pin), str(self.report)]
        with (
            mock.patch.object(sys, "argv", args),
            mock.patch.dict(self.main.__globals__, live_contracts=lambda _root: live),
            redirect_stdout(io.StringIO()),
            redirect_stderr(io.StringIO()),
        ):
            return self.main()

    def test_same_tools_give_identical_files(self):
        self.assertEqual(self.generate(["one", "two"]), 0)
        before = self.pin.read_bytes(), self.report.read_bytes()
        self.assertEqual(self.generate(["one", "two"], ready=2.0), 0)
        self.assertEqual(before, (self.pin.read_bytes(), self.report.read_bytes()))
        self.assertEqual(json.loads(before[0])["initialize"]["serverInfo"], {"name": "engine"})
        self.assertTrue(json.loads(before[1])["passed"])

    def test_empty_or_duplicate_live_lists_do_not_replace_existing_files(self):
        self.pin.write_text("previous")
        for names in ([], ["one", "one"]):
            with self.subTest(names=names):
                self.assertEqual(self.generate(names), 1)
                self.assertEqual(self.pin.read_text(), "previous")
                self.assertFalse(self.report.exists())
