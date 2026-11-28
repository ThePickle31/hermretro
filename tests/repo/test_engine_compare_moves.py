"""tools/engine/compare_moves.mjs: two src/ folders hold the same modules only moved when each module after is paired
with one of the same code before, and every path it names reaches the pair of what it reached: a module, a file of the
folder, or a file of the engine outside it. A module that changed, one with no pair and a path that reaches something
else are each a difference."""

import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "tools" / "engine" / "compare_moves.mjs"
NODE = shutil.which("node")
INSTALLED = (ROOT / "tools" / "engine" / "npm" / "node_modules" / "acorn" / "package.json").is_file()

MAIN = (
    'import { readFile } from "node:fs/promises";\n'
    'import { doctor } from "../scripts/doctor.mjs";\n'
    'import { helper } from "./helper.js";\n'
    'import { run } from "./wrap-a.js";\n'
    "export const LIMIT = 16;\n"
    'export const CATALOG = engineUrl("src/catalog.json");\n'
    "export const TEXT = String.raw`\\x61`;\n"
    "export const BIG = 1e999;\n"
    "export async function start(file) {\n  return helper(LIMIT) + run(1) + doctor() + (await readFile(file)).length;\n}\n"
)
# Two modules with the same code, each wrapping another conversion.
WRAP = 'import { convert } from "./CONVERSION.js";\nexport function run(value) {\n  return convert(value);\n}\n'
BEFORE = {
    "main.js": MAIN,
    "helper.js": (
        'export const SHARED = 1;\nexport function helper(value) {\n  return value * 2;\n}\nexport { LIMIT } from "./main.js";\n'
    ),
    "other.js": "export function helper(value) {\n  return value * 3;\n}\n",
    "wrap-a.js": WRAP.replace("CONVERSION", "double"),
    "wrap-b.js": WRAP.replace("CONVERSION", "triple"),
    "double.js": "export function convert(value) {\n  return value * 2;\n}\n",
    "triple.js": "export function convert(value) {\n  return value * 3;\n}\n",
    "catalog.json": '{"events": 1}\n',
    "other.json": '{"events": 2}\n',
}
# The same modules, moved into folders (and one renamed): only their paths change (and 0x10 is 16).
MOVED = {
    "area/main.js": MAIN.replace('"../scripts/doctor.mjs"', '"../../scripts/doctor.mjs"')
    .replace('"./helper.js"', '"../shared/helper.js"')
    .replace('"./wrap-a.js"', '"../wrap/wrap-a.js"')
    .replace("LIMIT = 16", "LIMIT = 0x10")
    .replace('"src/catalog.json"', '"src/area/catalog.json"'),
    "shared/helper.js": BEFORE["helper.js"].replace('"./main.js"', '"../area/main.js"'),
    "shared/other.js": BEFORE["other.js"],
    "wrap/wrap-a.js": WRAP.replace("CONVERSION", "../convert/double"),
    "wrap/wrap-c.js": WRAP.replace("CONVERSION", "../convert/triple"),
    "convert/double.js": BEFORE["double.js"],
    "convert/triple.js": BEFORE["triple.js"],
    "area/catalog.json": BEFORE["catalog.json"],
    "area/other.json": BEFORE["other.json"],
}
# Moves that change something, each its edits of MOVED: (file, text, replacement).
CHANGED = {
    "a changed literal": ("area/main.js", "LIMIT = 0x10", "LIMIT = 17"),
    "an export added": ("shared/helper.js", "export { LIMIT }", "export function extra() {}\nexport { LIMIT }"),
    "an import from another package": ("area/main.js", '"node:fs/promises"', '"node:fs"'),
    "an import from another module of the same name": ("area/main.js", '"../shared/helper.js"', '"../shared/other.js"'),
    "an import from a module with the same code": ("area/main.js", '"../wrap/wrap-a.js"', '"../wrap/wrap-c.js"'),
    "a file named as a folder": ("area/main.js", '"src/area/catalog.json"', '"src/area/catalog.json/"'),
    "a path out of src/ left as it was": ("area/main.js", '"../../scripts/doctor.mjs"', '"../scripts/doctor.mjs"'),
    "an engine file with other bytes": ("area/main.js", '"src/area/catalog.json"', '"src/area/other.json"'),
    "a template's raw text": ("area/main.js", "String.raw`\\x61`", "String.raw`a`"),
    "a number that is not finite": ("area/main.js", "BIG = 1e999", "BIG = null"),
    "a declaration moved to another module": [
        ("shared/helper.js", "export const SHARED = 1;\n", ""),
        ("shared/other.js", "export function helper", "export const SHARED = 1;\nexport function helper"),
    ],
    "a file's bytes": ("area/catalog.json", '{"events": 1}', '{"events": 3}'),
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

    def test_modules_moved_into_folders_are_the_same(self):
        result = self.compare(BEFORE, MOVED)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("0 differences", result.stdout)

    def test_a_move_with_a_change_is_a_difference(self):
        for case, edits in CHANGED.items():
            with self.subTest(case):
                after = dict(MOVED)
                for relative, old, new in edits if isinstance(edits, list) else [edits]:
                    self.assertIn(old, after[relative])
                    after[relative] = after[relative].replace(old, new)
                result = self.compare(BEFORE, after)
                self.assertEqual(result.returncode, 1, result.stdout)
                self.assertIn("differs", result.stdout)
                self.assertIn("FIX:", result.stdout)

    def test_missing_folders_end_with_a_fix(self):
        result = subprocess.run([NODE, str(SCRIPT)], capture_output=True, text=True, check=False)
        self.assertEqual(result.returncode, 2)
        self.assertIn("FIX:", result.stderr)

    def test_a_folder_it_cannot_read_ends_with_a_fix(self):
        with tempfile.TemporaryDirectory() as temporary:
            absent = str(Path(temporary, "absent"))
            result = subprocess.run([NODE, str(SCRIPT), absent, absent], capture_output=True, text=True, check=False)
        self.assertEqual(result.returncode, 2)
        self.assertIn("FIX:", result.stderr)


if __name__ == "__main__":
    unittest.main()
