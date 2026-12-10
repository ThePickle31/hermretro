import contextlib
import io
import subprocess
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import cli


def done(code: int = 0, said: str = "") -> subprocess.CompletedProcess:
    return subprocess.CompletedProcess([], code, stdout=said, stderr="")


class Finish(unittest.TestCase):
    def finish(self, results=None, missing=(), node="/usr/bin/node"):
        ran = []

        def run(cmd):
            ran.append(cmd[1:])
            return (results or {}).get(cmd[1], done())

        out = io.StringIO()
        with (
            mock.patch.object(cli.shutil, "which", return_value=node),
            mock.patch.object(cli, "lint_tools_missing", return_value=list(missing)),
            mock.patch.object(cli, "apply_fixes", side_effect=lambda: ran.append(["the fixes"]) or True),
            mock.patch.object(cli, "run", side_effect=run),
            mock.patch.object(cli, "main", side_effect=cli.main) as main,
            contextlib.redirect_stdout(out),
        ):
            code = cli.main(["finish"])
        self.assertEqual(main.call_count, 1, "finish runs no checks")
        return code, ran, out.getvalue()

    def test_it_fixes_first_then_rebuilds_each_generated_file(self):
        code, ran, said = self.finish()
        self.assertEqual(code, 0)
        self.assertEqual(
            ran,
            [
                ["the fixes"],
                ["tools/bundle/bundle.mjs"],
                ["tools/engine/bundle.mjs"],
                ["tools/engine/manifest.py", "write"],
            ],
        )
        self.assertIn("rebuilt", said)

    def test_a_build_that_fails_stops_it_and_says_how_to_fix_it(self):
        code, ran, said = self.finish({"tools/engine/bundle.mjs": done(1, "SyntaxError: src/entry.js:3")})
        self.assertEqual(code, 1)
        self.assertEqual(
            ran,
            [["the fixes"], ["tools/bundle/bundle.mjs"], ["tools/engine/bundle.mjs"]],
            "the manifest is not written over a failed bundle",
        )
        self.assertIn("SyntaxError: src/entry.js:3", said)
        self.assertIn("FIX: node tools/engine/bundle.mjs", said)

    def test_a_build_that_names_its_own_fix_keeps_it(self):
        code, _, said = self.finish(
            {"tools/bundle/bundle.mjs": done(1, "esbuild was not found\nFIX: python tools/dev setup")}
        )
        self.assertEqual(code, 1)
        self.assertEqual(said.count("FIX:"), 1)

    def test_a_missing_lint_tool_changes_nothing(self):
        code, ran, said = self.finish(missing=["eslint is not installed (tools/npm/node_modules)"])
        self.assertEqual((code, ran), (1, []))
        self.assertIn("eslint is not installed", said)
        self.assertIn("FIX:", said)

    def test_without_node_nothing_is_changed(self):
        code, ran, said = self.finish(node=None)
        self.assertEqual((code, ran), (1, []))
        self.assertIn("FIX:", said)


if __name__ == "__main__":
    unittest.main()
