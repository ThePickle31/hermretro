"""tools/engine/compare_moves.mjs: two src/ folders hold the same code only moved when every top-level statement, every
imported name and every other file is in both, wherever it stands; an import's path may change, nothing else."""

import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "tools" / "engine" / "compare_moves.mjs"
NODE = shutil.which("node")
INSTALLED = (ROOT / "tools" / "engine" / "npm" / "node_modules" / "acorn" / "package.json").is_file()

BEFORE = {
    "main.js": 'import { helper } from "./helper.js";\nexport const LIMIT = 16;\nexport function run() {\n  return helper(LIMIT);\n}\n',
    "helper.js": 'export function helper(value) {\n  return value * 2;\n}\nexport { LIMIT } from "./main.js";\n',
    "catalog.json": '{"events": 1}\n',
}
# The same code, moved into folders: only where the imports come from changes (and 0x10 is 16).
MOVED = {
    "area/main.js": 'import { helper } from "../shared/helper.js";\nexport const LIMIT = 0x10;\nexport function run() {\n  return helper(LIMIT);\n}\n',
    "shared/helper.js": 'export function helper(value) {\n  return value * 2;\n}\nexport { LIMIT } from "../area/main.js";\n',
    "area/catalog.json": '{"events": 1}\n',
}
# Moves that change something, each one way from MOVED.
CHANGED = {
    "a changed literal": ("area/main.js", "export const LIMIT = 0x10;", "export const LIMIT = 17;"),
    "an export added": ("shared/helper.js", "export { LIMIT }", "export function extra() {}\nexport { LIMIT }"),
    "a binding imported in another name": (
        "area/main.js",
        'import { helper } from "../shared/helper.js";',
        'import { helper as help } from "../shared/helper.js";\nconst helper = help;',
    ),
    "a file's bytes": ("area/catalog.json", '{"events": 1}', '{"events": 2}'),
}


@unittest.skipUnless(NODE and INSTALLED, "node and the engine tools (python tools/dev setup)")
class CompareMoves(unittest.TestCase):
    def compare(self, before, after):
        with tempfile.TemporaryDirectory() as temporary:
            folders = []
            for name, files in (("before", before), ("after", after)):
                for relative, text in files.items():
                    path = Path(temporary, name, relative)
                    path.parent.mkdir(parents=True, exist_ok=True)
                    path.write_text(text)
                folders.append(str(Path(temporary, name)))
            return subprocess.run([NODE, str(SCRIPT), *folders], capture_output=True, text=True, check=False)

    def test_code_moved_into_folders_is_the_same(self):
        result = self.compare(BEFORE, MOVED)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("0 differences", result.stdout)

    def test_a_move_with_a_change_is_a_difference(self):
        for case, (relative, old, new) in CHANGED.items():
            with self.subTest(case):
                after = dict(MOVED)
                self.assertIn(old, after[relative])
                after[relative] = after[relative].replace(old, new)
                result = self.compare(BEFORE, after)
                self.assertEqual(result.returncode, 1, result.stdout)
                self.assertIn("differs", result.stdout)


if __name__ == "__main__":
    unittest.main()
