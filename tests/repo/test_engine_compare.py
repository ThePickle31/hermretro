"""tools/engine/compare_bundles.mjs: two bundles hold the same program only when nothing but layout, grouping
parentheses and where imports stand differs; a difference that is only renamed bindings is named as such and is still
a difference; anything that changes what runs is a difference. Each case of two programs that run differently is run
in Node first, to show they really do."""

import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TOOLS = ROOT / "tools" / "engine"
NODE = shutil.which("node")
INSTALLED = (TOOLS / "npm" / "node_modules" / "acorn" / "package.json").is_file()

# A bundle as esbuild writes one: marked modules, imports at the head of the module that uses them.
BUNDLE = """// dist/a.js
import { basename as basename2, dirname } from "node:path";
var first = 1;
var second = 2;
function pick(value) {
  return { first, value: `level1:${basename2(value)}`, at: /v1/.test(value) ? dirname(value) : value };
}

// dist/b.js
var entry = { sha256: "x", first };
console.log(pick("/v1/a"), entry.sha256, second);
export {
  pick
};
"""
# Modules the programs below import.
HELPERS = {
    "a.mjs": 'console.log("a");\n',
    "b.mjs": 'console.log("b");\n',
    "star.mjs": 'const v = 5;\nexport { v as "*" };\nexport const k = 1;\n',
}
# Pairs of programs that differ in what they do, though a careless comparison would call them the same.
DIFFERENT = {
    "import order": ('import "./a.mjs";\nimport "./b.mjs";\n', 'import "./b.mjs";\nimport "./a.mjs";\n'),
    "a binding and a global": ("const a = 1;\nconsole.log(typeof a);\n", "const a = 1;\nconsole.log(typeof b);\n"),
    "a namespace and an export named *": (
        'import * as v from "./star.mjs";\nconsole.log(typeof v);\n',
        'import { "*" as v } from "./star.mjs";\nconsole.log(typeof v);\n',
    ),
    "a name eval reads": (
        'const a = 1;\nconsole.log(eval("typeof a"));\n',
        'const b = 1;\nconsole.log(eval("typeof a"));\n',
    ),
    "a function's own name": ("function f() {}\nconsole.log(f.name);\n", "function g() {}\nconsole.log(g.name);\n"),
    "a name given to an arrow": (
        "const f = () => 1;\nconsole.log(f.name);\n",
        "const g = () => 1;\nconsole.log(g.name);\n",
    ),
    "__proto__ in shorthand": (
        "const __proto__ = { value: 7 };\nconsole.log({ __proto__ }.value);\n",
        "const __proto__ = { value: 7 };\nconsole.log({ __proto__: __proto__ }.value);\n",
    ),
    "a parenthesised assignment target": (
        "let f;\nf = () => {};\nconsole.log(f.name);\n",
        "let f;\n(f) = () => {};\nconsole.log(f.name);\n",
    ),
    "an imported name eval reads": (
        'import { basename as aa } from "node:path";\nconsole.log(eval("typeof aa"));\n',
        'import { basename as bb } from "node:path";\nconsole.log(eval("typeof aa"));\n',
    ),
    "a name in an error message": (
        "try {\n  const first = first;\n} catch (error) {\n  console.log(error.message);\n}\n",
        "try {\n  const second = second;\n} catch (error) {\n  console.log(error.message);\n}\n",
    ),
    "private names": (
        "class A {\n  #x = 1;\n  #y = 2;\n  get v() {\n    return this.#x;\n  }\n}\nconsole.log(new A().v);\n",
        "class A {\n  #y = 1;\n  #x = 2;\n  get v() {\n    return this.#x;\n  }\n}\nconsole.log(new A().v);\n",
    ),
    "a template's raw text": ("console.log(String.raw`\\x61`);\n", "console.log(String.raw`a`);\n"),
    "a parenthesised target in a pattern": (
        "let f;\n[f = () => {}] = [];\nconsole.log(f.name);\n",
        "let f;\n[(f) = () => {}] = [];\nconsole.log(f.name);\n",
    ),
}
# Bundles that must compare the same as themselves.
VALID = {
    "an imported binding exported again": 'import { suffix } from "../scripts/helper.mjs";\nexport { suffix };\n',
    "a class that names itself": "class C {\n  static self = C;\n}\nexport { C };\n",
    "an exported pattern with a default": "export const { a = 1 } = {};\n",
    "a string like a separator": 'console.log("/*! hermretro-statement */");\n',
    "imports only": 'import "./a.mjs";\nimport { k } from "./star.mjs";\n',
    "a marker inside a template": "console.log(`\n// dist/c.js\nlevel1`);\n",
    "statements ended by a line break": 'foo()\nimport "./a.mjs"\n[bar()];\n',
}


def bundle_with(**replacements: str) -> str:
    text = BUNDLE
    for old, new in replacements.items():
        assert old in text, old
        text = text.replace(old, new)
    return text


@unittest.skipUnless(NODE and INSTALLED, "node or tools/engine/npm is missing (npm ci --prefix tools/engine/npm)")
class EngineCompareTests(unittest.TestCase):
    def setUp(self):
        self.folder = Path(self.enterContext(tempfile.TemporaryDirectory()))

    def node(self, *args: str, cwd: Path = ROOT) -> subprocess.CompletedProcess:
        return subprocess.run([NODE, *args], cwd=cwd, capture_output=True, text=True, timeout=120)

    def compare(self, before: str, after: str) -> subprocess.CompletedProcess:
        (self.folder / "before.js").write_text(before)
        (self.folder / "after.js").write_text(after)
        return self.node(
            str(TOOLS / "compare_bundles.mjs"), str(self.folder / "before.js"), str(self.folder / "after.js")
        )

    def assertSame(self, before: str, after: str):
        done = self.compare(before, after)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)
        self.assertIn("the bundles hold the same program", done.stdout)

    def assertDifferent(self, before: str, after: str):
        done = self.compare(before, after)
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertEqual(done.stderr, "")

    def test_layout_grouping_and_where_imports_stand_do_not_count(self):
        # Layout changed, parentheses added, a shorthand written out, an import moved to another module and split.
        moved = bundle_with(
            **{
                'import { basename as basename2, dirname } from "node:path";\n': "",
                "var first = 1;": "var first   =   (1);",
                "{ first, value": "{ first: first, value",
                "// dist/b.js\n": (
                    '// dist/b.js\nimport { dirname } from "node:path";\n'
                    'import { basename as basename2 } from "node:path";\n'
                ),
            }
        )
        self.assertSame(BUNDLE, moved)

    def test_imports_and_grouping_that_do_the_same_are_the_same(self):
        same = {
            "a default import": (
                'import path from "node:path";\nconsole.log(path);\n',
                'import { default as path } from "node:path";\nconsole.log(path);\n',
            ),
            "an import for its effects that another request already makes": (
                'import "./h.mjs";\nimport { x } from "./h.mjs";\nconsole.log(x);\n',
                'import { x } from "./h.mjs";\nconsole.log(x);\n',
            ),
            "regular expression flags in another order": ("console.log(/a/gm);\n", "console.log(/a/mg);\n"),
            "parentheses around an operand": (
                "const major = 1n;\nconsole.log((major & 0xfffn) << 8n);\n",
                "const major = 1n;\nconsole.log(((major) & 0xfffn) << 8n);\n",
            ),
            # Prettier writes `a || (b || c)` as `a || b || c`: each of these operators evaluates its operands left
            # to right and stops at the same one however they are grouped.
            **{
                f"a chain of {op} grouped another way": (
                    f"const [a, b, c, d] = [0, 1, 2, 3];\nconsole.log(a {op} (b {op} c) {op} d);\n",
                    f"const [a, b, c, d] = [0, 1, 2, 3];\nconsole.log(((a {op} b) {op} c) {op} d);\n",
                )
                for op in ("||", "&&", "??")
            },
        }
        for case, (before, after) in same.items():
            with self.subTest(case=case):
                self.assertSame(before, after)

    def test_renamed_bindings_are_named_and_still_differ(self):
        done = self.compare(BUNDLE, BUNDLE.replace("basename2", "basename7"))
        self.assertEqual(done.returncode, 1)
        self.assertIn("differ only in the names of 1 bindings:\n  basename2 -> basename7", done.stdout)
        # Moving an import as well renumbers nothing else.
        moved = bundle_with(
            **{
                'import { basename as basename2, dirname } from "node:path";\nvar first = 1;\n': (
                    'var first = 1;\nimport { basename as basename7, dirname } from "node:path";\n'
                ),
                "basename2(": "basename7(",
            }
        )
        done = self.compare(BUNDLE, moved)
        self.assertIn("differ only in the names of 1 bindings:\n  basename2 -> basename7", done.stdout)
        # Removing one of two names for the same import is not a rename.
        both = 'import { basename as aa, basename as bb } from "node:path";\nconsole.log(aa);\n'
        done = self.compare(both, 'import { basename as aa } from "node:path";\nconsole.log(aa);\n')
        self.assertEqual(done.returncode, 1)
        self.assertNotIn("differ only in the names", done.stdout)
        self.assertIn("imported only by the first", done.stdout)
        # Using the other of two names for the same import is not a rename either: both names are still there.
        done = self.compare(both, both.replace("console.log(aa)", "console.log(bb)"))
        self.assertEqual(done.returncode, 1)
        self.assertNotIn("differ only in the names", done.stdout)

    def test_literals_compare_by_value_and_directives_by_spelling(self):
        self.assertSame("console.log({ 1: 1, 0x10: 2, A: 3 });\n", 'console.log({ "1": 1, 16: 2, "A": 3 });\n')
        self.assertDifferent("class C {\n  #A = 1;\n}\n", 'class C {\n  "#A" = 1;\n}\n')
        # "use\x20strict" is not the directive "use strict", so its spelling counts.
        self.assertDifferent('function f() {\n  "use strict";\n}\n', 'function f() {\n  "use\\x20strict";\n}\n')

    def test_every_change_to_what_runs_counts(self):
        changes = {
            "another import": {"? dirname(value)": "? basename2(value)"},
            "another binding": {"console.log(pick(": "console.log(pick(second, "},
            "a property name": {"entry.sha256": "entry.sha512"},
            "a regular expression": {"/v1/.test": "/v2/.test"},
            "template text": {"`level1:": "`level2:"},
            "an exported name": {"  pick\n};": "  pick as choose\n};"},
            "an imported name": {'dirname } from "node:path"': 'resolve as dirname } from "node:path"'},
        }
        for change, replacements in changes.items():
            with self.subTest(change=change):
                self.assertDifferent(BUNDLE, bundle_with(**replacements))

    def test_a_chain_of_two_logical_operators_grouped_another_way_differs(self):
        # `a || (b && c)` and `(a || b) && c` give different values (a = 1, c = 0): grouping counts across operators.
        prefix = "const [a, b, c] = [1, 1, 0];\n"
        self.assertDifferent(prefix + "console.log(a || (b && c));\n", prefix + "console.log((a || b) && c);\n")
        # `a ?? (b || c)` and `(a ?? b) || c` give 0 and 2 with these.
        nullish = "const [a, b, c] = [0, 1, 2];\n"
        self.assertDifferent(nullish + "console.log(a ?? (b || c));\n", nullish + "console.log((a ?? b) || c);\n")

    def test_a_regrouped_chain_that_differs_is_reported_at_the_operand_that_changed(self):
        done = self.compare(
            "const [a, b] = [0, 0];\nconsole.log(a || (b ||\n  1));\n",
            "const [a, b] = [0, 0];\nconsole.log(a || b ||\n  2);\n",
        )
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("1));", done.stdout)
        self.assertIn("2);", done.stdout)

    def test_modules_run_in_another_order_differ(self):
        a, b = BUNDLE.split("// dist/b.js\n")
        swapped = "// dist/b.js\n" + b.replace("export {\n  pick\n};\n", "") + a + "export {\n  pick\n};\n"
        done = self.compare(BUNDLE, swapped)
        self.assertEqual(done.returncode, 1)
        self.assertIn("first difference", done.stdout)

    def compare_unordered(self, before: str, after: str) -> subprocess.CompletedProcess:
        (self.folder / "before.js").write_text(before)
        (self.folder / "after.js").write_text(after)
        return self.node(
            str(TOOLS / "compare_bundles.mjs"),
            "--unordered",
            str(self.folder / "before.js"),
            str(self.folder / "after.js"),
        )

    def test_unordered_the_same_statements_under_other_modules_are_the_same(self):
        # A split: a declaration moved to another module stands elsewhere in the one scope a bundle holds.
        a, b = BUNDLE.split("// dist/b.js\n")
        moved = a.replace("var second = 2;\n", "") + "// dist/c.js\nvar second = 2;\n\n// dist/b.js\n" + b
        self.assertDifferent(BUNDLE, moved)
        done = self.compare_unordered(BUNDLE, moved)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)
        self.assertIn("the same statements, in any order", done.stdout)

    def test_unordered_a_changed_statement_differs_and_is_named(self):
        changed = BUNDLE.replace("var second = 2;", "var second = 3;")
        done = self.compare_unordered(BUNDLE, changed)
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("only in the first, in dist/a.js", done.stdout)
        self.assertIn("only in the second, in dist/a.js", done.stdout)
        self.assertIn("FIX:", done.stdout)

    def test_unordered_the_bundlers_numbering_is_the_same(self):
        # A split moves declarations, and the bundler numbers the names that would collide anew (path2 for path3).
        before = 'import path2 from "node:path";\n// src/a.js\nfunction join2(a) {\n  return path2.join(a, "x");\n}\nconsole.log(join2("y"));\n'
        after = 'import path3 from "node:path";\n// src/b.js\nfunction join3(a) {\n  return path3.join(a, "x");\n}\n// src/a.js\nconsole.log(join3("y"));\n'
        done = self.compare_unordered(before, after)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)

    def test_unordered_a_caller_of_another_binding_of_the_same_shape_differs(self):
        # Two wrappers of the same shape that wrap different conversions: calling the other one is a difference.
        common = (
            "function double(v) {\n  return v * 2;\n}\nfunction triple(v) {\n  return v * 3;\n}\n"
            "function run(v) {\n  return double(v);\n}\nfunction run2(v) {\n  return triple(v);\n}\n"
        )
        done = self.compare_unordered(
            common + "console.log(run(1), run2(1));\n", common + "console.log(run2(1), run2(1));\n"
        )
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("only in the first", done.stdout)

    def test_unordered_a_read_moved_to_another_map_differs(self):
        # Two maps declared alike: a read moved from one to the other is a difference, by their names or their uses.
        for names in (("a", "b"), ("cache", "cache2")):
            first, second = names
            common = f"var {first} = new Map();\nvar {second} = new Map();\n{first}.set(1, 1);\nfunction size() {{\n  return {second}.size;\n}}\n"
            with self.subTest(names=names):
                done = self.compare_unordered(
                    common + f"console.log({first}.get(1), size());\n",
                    common + f"console.log({second}.get(1), size());\n",
                )
                self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
                self.assertIn("only in the first", done.stdout)

    def test_unordered_bindings_alike_in_everything_are_reported(self):
        done = self.compare_unordered(
            "var x = new Map();\nvar x2 = new Map();\nconsole.log(x.size, x2.size);\n",
            "var x = new Map();\nvar x2 = new Map();\nconsole.log(x.size, x2.size);\n",
        )
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("in the first: x, x2", done.stdout)
        self.assertIn("in the second: x, x2", done.stdout)
        self.assertIn("FIX:", done.stdout)

    def test_unordered_two_bindings_alike_made_one_are_reported(self):
        # The first bundle's two bindings alike, the second's one: the first prints undefined, the second 1.
        done = self.compare_unordered(
            "var cache;\nvar cache2;\nfunction read() {\n  cache = 1;\n  return cache2;\n}\nconsole.log(read());\n",
            "var cache;\nvar cache;\nfunction read() {\n  cache = 1;\n  return cache;\n}\nconsole.log(read());\n",
        )
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertEqual(done.stderr, "")
        self.assertIn("in the first: cache, cache2", done.stdout)

    def test_unordered_a_binding_inside_a_statement_renamed_differs(self):
        # A local's name is what its function's .name gives.
        done = self.compare_unordered(
            "function read() {\n  const alpha = () => {};\n  return alpha.name;\n}\nconsole.log(read());\n",
            "function read() {\n  const beta = () => {};\n  return beta.name;\n}\nconsole.log(read());\n",
        )
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertEqual(done.stderr, "")
        self.assertIn("only in the first, in", done.stdout)

    def test_unordered_a_commonjs_package_imported_in_another_module_is_the_same(self):
        # A bundler writes `var import_x = __toESM(require_x(), 1)` in each module that imports a CommonJS package.
        helpers = "var require_png = () => ({ PNG: class {\n  static sync = 1;\n} });\nvar __toESM = (mod, isNodeMode) => mod;\n"
        before = (
            helpers
            + "// src/a.js\nvar import_pngjs = __toESM(require_png(), 1);\nfunction a() {\n  return new import_pngjs.PNG();\n}\nfunction b() {\n  return import_pngjs.PNG.sync + 1;\n}\nconsole.log(a(), b());\n"
        )
        after = (
            helpers
            + "// src/a.js\nvar import_pngjs = __toESM(require_png(), 1);\nfunction a() {\n  return new import_pngjs.PNG();\n}\n// src/b.js\nvar import_pngjs2 = __toESM(require_png(), 1);\nfunction b() {\n  return import_pngjs2.PNG.sync + 1;\n}\nconsole.log(a(), b());\n"
        )
        done = self.compare_unordered(before, after)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)
        other = after.replace(
            "var import_pngjs2 = __toESM(require_png(), 1);", "var import_pngjs2 = __toESM(require_png(), 0);"
        )
        done = self.compare_unordered(before, other)
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertEqual(done.stderr, "")

    def test_unordered_two_commonjs_packages_swapped_differ(self):
        # Two wrappers of the same name but different modules: their aliases are not interchangeable.
        common = (
            'var require_index = () => ({ value: "first" });\nvar require_index2 = () => ({ value: "second" });\n'
            "var __toESM = (mod) => mod;\nvar import_first = __toESM(require_index(), 1);\n"
            "var import_second = __toESM(require_index2(), 1);\n"
        )
        done = self.compare_unordered(
            common + "console.log(import_first.value, import_second.value);\n",
            common + "console.log(import_second.value, import_first.value);\n",
        )
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertEqual(done.stderr, "")

    def test_unordered_a_commonjs_namespace_object_used_is_compared_as_it_is(self):
        # Two aliases of one module are two objects: `===` tells them apart, so they are not merged.
        common = (
            'var require_index = () => ({ value: "first" });\nvar __toESM = (mod) => ({ default: mod });\n'
            "var import_first = __toESM(require_index(), 1);\nvar import_second = __toESM(require_index(), 1);\n"
        )
        done = self.compare_unordered(
            common + "console.log(import_first === import_second, import_second.default.value);\n",
            common + "console.log(import_first === import_first, import_second.default.value);\n",
        )
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertEqual(done.stderr, "")

    def test_unordered_a_commonjs_namespace_handed_on_is_compared_as_it_is(self):
        # A call of a namespace's member passes the namespace as `this`, and a write or delete changes it: two aliases
        # used so are told apart, however the use is spelled.
        common = (
            "var require_pkg = () => ({ value: 1, receiver() {\n  return this;\n} });\n"
            "var __toESM = (mod) => ({ ...mod });\nvar import_first = __toESM(require_pkg(), 1);\n"
            "var import_second = __toESM(require_pkg(), 1);\n"
        )
        # Each use, aimed at the second alias and then at the first: the output changes, so the comparison must fail.
        uses = {
            "call": "console.log(import_first.receiver() === {alias}.receiver());\n",
            "optional call": "console.log((import_first?.receiver)() === ({alias}?.receiver)());\n",
            "optional delete": "delete {alias}?.value;\n",
            "array destructuring": "[{alias}.value] = [2];\n",
            "object destructuring": "({{ value: {alias}.value }} = {{ value: 2 }});\n",
        }
        read = "console.log(import_first.value, import_second.value);\n"
        for name, use in uses.items():
            with self.subTest(name):
                done = self.compare_unordered(
                    common + use.format(alias="import_second") + read, common + use.format(alias="import_first") + read
                )
                self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
                self.assertEqual(done.stderr, "")

    def test_unordered_commonjs_aliases_told_apart_reach_their_users(self):
        # The wrappers differ, so the aliases do, and a round later their readers: the bundle is the same as itself.
        bundle = (
            'var require_index = () => ({ value: "first" });\nvar require_index2 = () => ({ value: "second" });\n'
            "var __toESM = (mod) => mod;\nvar import_first = __toESM(require_index(), 1);\n"
            "var import_second = __toESM(require_index2(), 1);\n"
            "function read() {\n  return import_first.value.length;\n}\nfunction read2() {\n  return import_second.value.length;\n}\n"
            "console.log(read());\nconsole.log(read2());\n"
        )
        done = self.compare_unordered(bundle, bundle)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)

    def test_unordered_a_binding_used_twice_is_told_from_one_used_once(self):
        bundle = "var cache = new Map();\nvar cache2 = new Map();\nconsole.log(cache);\nconsole.log(cache);\nconsole.log(cache2);\n"
        done = self.compare_unordered(bundle, bundle)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)

    def test_unordered_a_second_copy_of_a_statement_is_named_as_itself(self):
        done = self.compare_unordered('console.log("ready");\n', 'console.log("ready");\nconsole.log("ready");\n')
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("only in the second, in", done.stdout)
        self.assertNotIn("through a binding", done.stdout)

    def test_unordered_other_imports_differ(self):
        other = BUNDLE.replace(
            'import { basename as basename2, dirname } from "node:path";',
            'import { basename as basename2, dirname } from "node:path/posix";',
        )
        done = self.compare_unordered(BUNDLE, other)
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertIn("other modules are requested", done.stdout)

    def test_requests_in_another_order_differ(self):
        # The same module asked for with other attributes can be another module, so attributes are part of a request.
        first = 'import data from "./x.json" with { type: "json" };\nimport "./x.json";\nconsole.log(data);\n'
        second = 'import "./x.json";\nimport data from "./x.json" with { type: "json" };\nconsole.log(data);\n'
        done = self.compare(first, second)
        self.assertEqual(done.returncode, 1)
        self.assertIn("requested in another order", done.stdout)

    def test_the_report_names_the_module_and_line_that_differ(self):
        # A module whose file name has a space, and lines ended by a carriage return alone.
        before = "// dist/device helper.js\nvar a = 1;\rvar b = 2;\n"
        done = self.compare(before, before.replace("b = 2", "b = 3"))
        self.assertEqual(done.returncode, 1, done.stdout + done.stderr)
        self.assertEqual(done.stderr, "")
        self.assertIn("1 modules differ:\n  dist/device helper.js", done.stdout)
        self.assertIn("- 3: var b = 2;", done.stdout)
        # Inside a long declaration, the line that differs, not the declaration's first.
        before = "function f() {\n  const a = 1;\n  return a;\n}\n"
        done = self.compare(before, before.replace("return a;", "return a + 1;"))
        self.assertIn("- 3: return a;\n  + 3: return a + 1;", done.stdout)
        # A statement added inside a block: the report names it, not the block's first line on both sides.
        before = "function f() {\n  a();\n  b();\n}\n"
        done = self.compare(before, before.replace("  b();", "  c();\n  b();"))
        self.assertIn("- 3: b();\n  + 3: c();", done.stdout)
        # A key spelled another way is the same key: the report goes on to what differs.
        before = 'const flags = {\n  "enabled": () => {\n    return false;\n  },\n};\n'
        after = before.replace('"enabled"', "enabled").replace("return false", "return true")
        done = self.compare(before, after)
        self.assertIn("- 3: return false;\n  + 3: return true;", done.stdout)
        # Run through a link to it, the comparison still runs.
        linked = self.folder / "engine-tools"
        linked.symlink_to(TOOLS)
        ran = self.node(
            str(linked / "compare_bundles.mjs"), str(self.folder / "before.js"), str(self.folder / "after.js")
        )
        self.assertEqual(ran.returncode, 1, ran.stdout)

    def test_programs_that_run_differently_differ(self):
        for name, text in HELPERS.items():
            (self.folder / name).write_text(text)
        for case, (before, after) in DIFFERENT.items():
            with self.subTest(case=case):
                outputs = []
                for name, text in (("before.mjs", before), ("after.mjs", after)):
                    (self.folder / name).write_text(text)
                    ran = self.node(str(self.folder / name), cwd=self.folder)
                    outputs.append((ran.returncode, ran.stdout, ran.stderr.splitlines()[-1:]))
                self.assertNotEqual(outputs[0], outputs[1], "the two programs should run differently")
                self.assertDifferent(before, after)

    def test_valid_bundles_are_the_same_as_themselves(self):
        for case, text in VALID.items():
            with self.subTest(case=case):
                self.assertSame(text, text)
        self.assertDifferent(VALID["statements ended by a line break"], "foo()[bar()];\n")


if __name__ == "__main__":
    unittest.main()
