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
    def finish(self, results=None, fixes=True, node="/usr/bin/node"):
        ran = []

        def run(cmd):
            ran.append(cmd)
            return (results or {}).get(cmd[1], done())

        out = io.StringIO()
        with (
            mock.patch.object(cli.shutil, "which", return_value=node),
            mock.patch.object(cli, "apply_fixes", return_value=fixes) as fixed,
            mock.patch.object(cli, "run", side_effect=run),
            mock.patch.object(cli, "main", side_effect=cli.main) as main,
            contextlib.redirect_stdout(out),
        ):
            code = cli.main(["finish"])
        self.assertEqual(main.call_count, 1, "finish runs no checks")
        return code, ran, out.getvalue(), fixed

    def test_it_fixes_first_then_rebuilds_each_generated_file(self):
        code, ran, said, fixed = self.finish()
        self.assertEqual(code, 0)
        fixed.assert_called_once_with()
        self.assertEqual(
            [cmd[1:] for cmd in ran],
            [["tools/bundle/bundle.mjs"], ["tools/engine/bundle.mjs"], ["tools/engine/manifest.py", "write"]],
        )
        self.assertIn("rebuilt", said)

    def test_a_build_that_fails_stops_it_and_says_how_to_fix_it(self):
        code, ran, said, _ = self.finish({"tools/engine/bundle.mjs": done(1, "SyntaxError: src/entry.js:3")})
        self.assertEqual(code, 1)
        self.assertEqual(len(ran), 2, "the manifest is not written over a bundle that did not build")
        self.assertIn("SyntaxError: src/entry.js:3", said)
        self.assertIn("FIX: node tools/engine/bundle.mjs", said)

    def test_a_build_that_names_its_own_fix_keeps_it(self):
        code, _, said, _ = self.finish(
            {"tools/bundle/bundle.mjs": done(1, "esbuild was not found\nFIX: python tools/dev setup")}
        )
        self.assertEqual(code, 1)
        self.assertEqual(said.count("FIX:"), 1)

    def test_fixes_that_could_not_run_build_nothing(self):
        code, ran, _, _ = self.finish(fixes=False)
        self.assertEqual((code, ran), (1, []))

    def test_without_node_nothing_is_changed(self):
        code, ran, said, fixed = self.finish(node=None)
        self.assertEqual((code, ran), (1, []))
        fixed.assert_not_called()
        self.assertIn("FIX:", said)


if __name__ == "__main__":
    unittest.main()
