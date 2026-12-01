"""The emulator worker's protocol and limits have one definition on the engine's side, and the worker agrees with it.

`engine/src/emulator/emulator-limits.js` defines the limits the service checks, and `emulator-protocol.js` the methods it
sends; `scripts/emulator_worker.py` (one file, run with `python -I`, its own digest recorded in every recording) keeps
its own copy of those it enforces. Each limit the two share must have one value, and each JavaScript limit is either
shared, held inline by the worker (its comparison checked where the worker makes it), or named here as the service's
own. The service sends each method (`#request` and `#openSession` in `emulator/emulator.js`) by its name in
`WORKER_METHODS`, and compares a method only with those names, uses every name there, and those methods are the ones the worker's `dispatch` routes, no more and no
fewer.
The worker measures the text it bounds (checkpoint labels, outcome reasons) as the service does, in UTF-16 code units,
and the service cuts the reason a replay gives a recording's stop (`emulator_replay`'s finishRecording) as the worker
cuts its own, never through a character.

The JavaScript is read by Node: the limits by importing their module, the requests with the pinned parser
(tools/engine/npm), so a comment never counts."""

from __future__ import annotations

import ast
import json
import shutil
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from backend.system.paths import ENGINE_ROOT  # noqa: E402 - the repository root goes on sys.path first

WORKER = ENGINE_ROOT / "scripts" / "emulator_worker.py"
LIMITS = ENGINE_ROOT / "src" / "emulator" / "emulator-limits.js"
PROTOCOL = ENGINE_ROOT / "src" / "emulator" / "emulator-protocol.js"
SERVICE = ENGINE_ROOT / "src" / "emulator" / "emulator.js"
VALUES = ENGINE_ROOT / "src" / "shared" / "values.js"
REPLAY_TOOL = ENGINE_ROOT / "src" / "tool-domains" / "emulator.js"
ACORN = ROOT / "tools" / "engine" / "npm" / "node_modules" / "acorn" / "dist" / "acorn.mjs"

# Each JavaScript limit and the worker's name for the same limit.
SHARED = {
    "MAX_EMULATOR_FRAMES": "MAX_FRAMES",
    "MAX_EMULATOR_TIMELINE_ACTIONS": "MAX_TIMELINE_ACTIONS",
    "MAX_EMULATOR_TIMELINE_CHECKPOINTS": "MAX_TIMELINE_CHECKPOINTS",
    "MAX_EMULATOR_INSPECTION_BYTES": "MAX_INSPECTION_BYTES",
    "MAX_EMULATOR_OAM_OBJECTS": "MAX_OAM_OBJECTS",
    "EMULATOR_CLOCK_HZ": "GB_HZ",
    "EMULATOR_DOTS_PER_FRAME": "FRAME_DOTS",
    "MAX_EMULATOR_RECORDING_BYTES": "MAX_RECORDING_BYTES",
    "MAX_EMULATOR_RECORDING_FRAMES": "MAX_RECORDING_FRAMES",
    "MAX_EMULATOR_RECORDING_WALL_MS": "MAX_RECORDING_WALL_MS",
    "MAX_EMULATOR_RECENT_FRAMES": "MAX_RECENT_FRAMES",
    "MAX_EMULATOR_CLIP_FRAMES": "MAX_CLIP_FRAMES",
    "MAX_EMULATOR_RECORDING_EVENTS": "MAX_RECORDING_EVENTS",
    "MAX_EMULATOR_REVIEW_ACTIONS": "MAX_REVIEW_ACTIONS",
    "MAX_EMULATOR_REVIEW_IMAGES": "MAX_REVIEW_IMAGES",
    "MAX_EMULATOR_REVIEW_METADATA_BYTES": "MAX_REVIEW_METADATA_BYTES",
    "MAX_EMULATOR_STEP_SAMPLES": "MAX_STEP_SAMPLES",
    "MAX_EMULATOR_STEP_INPUTS": "MAX_STEP_INPUTS",
    "MAX_EMULATOR_MONTAGE_SECONDS": "MAX_MONTAGE_SECONDS",
    "MAX_EMULATOR_BRANCH_ID_LENGTH": "MAX_BRANCH_ID_LENGTH",
    "MAX_EMULATOR_CHECKPOINT_LABEL_LENGTH": "MAX_CHECKPOINT_LABEL_LENGTH",
    "MAX_EMULATOR_OUTCOME_REASON_LENGTH": "MAX_OUTCOME_REASON_LENGTH",
    "EMULATOR_BUTTONS": "BUTTONS",
}
# The service's own limits, which the worker does not hold, and why.
SERVICE_ONLY = {
    "MAX_EMULATOR_SAMPLE_BYTES": "the bytes of one sample image the service reads back",
    "MAX_EMULATOR_REPLAY_MS": "how long the service waits for a replay's answer",
}
# The limits the worker writes inline: the function it checks the limit in, and the list it bounds there
# (`1 <= len(<list>) <= <limit>`).
INLINE = {
    "MAX_EMULATOR_CLIP_CUTS": ("clip", "requested_cuts"),
}
# The worker's bounds on text: it measures the text as JavaScript does, in UTF-16 code units.
TEXT_BOUNDS = {"MAX_CHECKPOINT_LABEL_LENGTH", "MAX_OUTCOME_REASON_LENGTH"}
TEXT_SAMPLES = ["", "label", "é", "日本語", "😀", "a😀b", "😀" * 81, "\ud83d", "\ude00a", "\ud83dx"]
REQUESTS = r"""
import { readFileSync } from "node:fs";
const acorn = await import(process.argv[1]);
const tree = acorn.parse(readFileSync(process.argv[2], "utf8"), { ecmaVersion: "latest", sourceType: "module" });
const methods = new Set();
(function walk(node, within) {
  if (!node || typeof node.type !== "string") return;
  if (node.type === "MethodDefinition") within = node.key.name;
  if (node.type === "CallExpression" && node.callee.type === "MemberExpression" && node.callee.object.type === "ThisExpression"
      && node.callee.property.type === "PrivateIdentifier" && ["request", "openSession"].includes(node.callee.property.name)) {
    const [first] = node.arguments;
    // #openSession hands on the method it was given (open or replay, each counted where it is given).
    const forwarded = within === "openSession" && first?.type === "Identifier" && first.name === "method";
    const named = first?.type === "MemberExpression" && !first.computed && first.object.type === "Identifier"
      && first.object.name === "WORKER_METHODS" && first.property.type === "Identifier";
    if (!forwarded) methods.add(named ? first.property.name : "<not a WORKER_METHODS name>");
  }
  // A method compared with a literal names it a second time.
  if (node.type === "BinaryExpression" && ["===", "!=="].includes(node.operator)
      && [node.left, node.right].some((side) => side.type === "Identifier" && side.name === "method")
      && [node.left, node.right].some((side) => side.type === "Literal" && typeof side.value === "string"))
    methods.add("<not a WORKER_METHODS name>");
  for (const [key, value] of Object.entries(node)) if (key !== "loc") for (const c of [value].flat()) if (c && typeof c === "object") walk(c, within);
})(tree);
console.log(JSON.stringify([...methods].sort()));
"""
# Each `reason` the replay tool declares: the function its value is cut with, and the bound it is cut to.
REASONS = r"""
import { readFileSync } from "node:fs";
const acorn = await import(process.argv[1]);
const tree = acorn.parse(readFileSync(process.argv[2], "utf8"), { ecmaVersion: "latest", sourceType: "module" });
const reasons = [];
(function walk(node) {
  if (!node || typeof node.type !== "string") return;
  if (node.type === "VariableDeclarator" && node.id.type === "Identifier" && node.id.name === "reason") {
    const call = node.init?.type === "CallExpression" ? node.init : undefined;
    reasons.push([call?.callee.name ?? null, call?.arguments[1]?.name ?? null]);
  }
  for (const [key, value] of Object.entries(node)) if (key !== "loc") for (const c of [value].flat()) if (c && typeof c === "object") walk(c);
})(tree);
console.log(JSON.stringify(reasons));
"""


def _node() -> str:
    node = shutil.which("node")
    if node is None:
        raise unittest.SkipTest("Node is not installed")
    return node


def _value(node: ast.AST, names: dict) -> object:
    """A module-level constant's value: numbers, the arithmetic between them, earlier names, and sets of strings."""
    if isinstance(node, ast.Constant):
        return node.value
    if isinstance(node, ast.Name):
        return names[node.id]
    if isinstance(node, ast.BinOp) and isinstance(node.op, (ast.Mult, ast.Add)):
        left, right = _value(node.left, names), _value(node.right, names)
        return left * right if isinstance(node.op, ast.Mult) else left + right
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == "frozenset":
        return frozenset(_value(node.args[0], names))
    if isinstance(node, ast.Set):
        return {_value(item, names) for item in node.elts}
    raise ValueError(ast.dump(node))


class EmulatorProtocolTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        node = _node()
        cls.limits = json.loads(
            subprocess.run(
                [
                    node,
                    "--input-type=module",
                    "-e",
                    f"console.log(JSON.stringify(await import({json.dumps(LIMITS.as_uri())})))",
                ],
                check=True,
                capture_output=True,
                text=True,
            ).stdout
        )
        cls.protocol = json.loads(
            subprocess.run(
                [
                    node,
                    "--input-type=module",
                    "-e",
                    f"console.log(JSON.stringify(await import({json.dumps(PROTOCOL.as_uri())})))",
                ],
                check=True,
                capture_output=True,
                text=True,
            ).stdout
        )
        cls.requested = set(
            json.loads(
                subprocess.run(
                    [node, "--input-type=module", "-e", REQUESTS, ACORN.as_uri(), str(SERVICE)],
                    check=True,
                    capture_output=True,
                    text=True,
                ).stdout
            )
        )
        cls.tree = ast.parse(WORKER.read_text(encoding="utf-8"))
        cls.worker = {}
        for statement in cls.tree.body:
            if (
                isinstance(statement, ast.Assign)
                and len(statement.targets) == 1
                and isinstance(statement.targets[0], ast.Name)
            ):
                try:
                    cls.worker[statement.targets[0].id] = _value(statement.value, cls.worker)
                except (KeyError, ValueError):
                    continue

    def test_every_javascript_limit_is_shared_or_the_services_own(self) -> None:
        self.assertEqual(set(self.limits), set(SHARED) | set(INLINE) | set(SERVICE_ONLY))

    def test_each_shared_limit_has_one_value(self) -> None:
        for javascript, python in SHARED.items():
            with self.subTest(javascript):
                ours = self.limits[javascript]
                theirs = self.worker[python]
                self.assertEqual(set(ours) if isinstance(ours, list) else ours, theirs)

    def test_each_inline_limit_is_the_one_the_worker_compares_with(self) -> None:
        for javascript, (function, bounded) in INLINE.items():
            with self.subTest(javascript):
                definition = self._function(function)
                bounds = [
                    node.comparators[1].value
                    for node in ast.walk(definition)
                    if isinstance(node, ast.Compare)
                    and isinstance(node.left, ast.Constant)
                    and node.left.value == 1
                    and [type(op) for op in node.ops] == [ast.LtE, ast.LtE]
                    and isinstance(node.comparators[0], ast.Call)
                    and ast.unparse(node.comparators[0]) == f"len({bounded})"
                    and isinstance(node.comparators[1], ast.Constant)
                ]
                self.assertEqual(bounds, [self.limits[javascript]])

    def test_the_worker_measures_text_as_javascript_does(self) -> None:
        names: dict = {}
        exec(
            compile(
                ast.Module([self._function("utf16_length"), self._function("utf16_prefix")], []), str(WORKER), "exec"
            ),
            names,
        )
        lengths, prefixes = json.loads(
            subprocess.run(
                [
                    _node(),
                    "--input-type=module",
                    "-e",
                    "const { utf16Prefix } = await import(process.argv[1]);"
                    "const samples = JSON.parse(process.argv[2]);"
                    "console.log(JSON.stringify([samples.map((text) => text.length),"
                    " samples.map((text) => Array.from({ length: text.length + 2 }, (_, limit) => utf16Prefix(text, limit)))]))",
                    VALUES.as_uri(),
                    json.dumps(TEXT_SAMPLES),
                ],
                check=True,
                capture_output=True,
                text=True,
            ).stdout
        )
        self.assertEqual([names["utf16_length"](text) for text in TEXT_SAMPLES], lengths)
        # The service's cut (`utf16Prefix`) and the worker's agree at every limit.
        self.assertEqual(
            [
                [names["utf16_prefix"](text, limit) for limit in range(len(cut))]
                for text, cut in zip(TEXT_SAMPLES, prefixes, strict=True)
            ],
            prefixes,
        )
        # A prefix ends before a character it would split.
        self.assertEqual(names["utf16_prefix"]("a😀b", 2), "a")
        self.assertEqual(names["utf16_prefix"]("a😀b", 3), "a😀")
        self.assertEqual(names["utf16_prefix"]("a😀b", 4), "a😀b")

    def test_the_worker_bounds_text_by_its_javascript_length(self) -> None:
        compared = set()
        for node in ast.walk(self.tree):
            if isinstance(node, ast.Compare):
                bounds = {side.id for side in node.comparators if isinstance(side, ast.Name)} & TEXT_BOUNDS
                if bounds:
                    self.assertRegex(ast.unparse(node.left), r"^utf16_length\(", ast.unparse(node))
                    compared |= bounds
            if isinstance(node, ast.Slice) and isinstance(node.upper, ast.Name) and node.upper.id in TEXT_BOUNDS:
                self.fail(f"a slice cuts text by code points, not by its JavaScript length: [:{node.upper.id}]")
        self.assertEqual(compared, TEXT_BOUNDS)

    def test_a_replay_cuts_the_reason_it_stops_a_recording_with_to_the_bound(self) -> None:
        """A replay's reason (its problems, joined) is cut to the bound without splitting a character: the recording
        would keep half of it, which is not text."""
        reasons = json.loads(
            subprocess.run(
                [_node(), "--input-type=module", "-e", REASONS, ACORN.as_uri(), str(REPLAY_TOOL)],
                check=True,
                capture_output=True,
                text=True,
            ).stdout
        )
        self.assertEqual(reasons, [["utf16Prefix", "MAX_EMULATOR_OUTCOME_REASON_LENGTH"]])

    def test_every_reason_a_recording_keeps_is_within_its_bound(self) -> None:
        """Each reason given to a recording's finish is a short literal, the stop's own reason (checked above), or a
        message cut to the bound."""
        limit = self.worker["MAX_OUTCOME_REASON_LENGTH"]
        reasons = [
            keyword.value
            for node in ast.walk(self.tree)
            if isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute) and node.func.attr == "finish"
            for keyword in node.keywords
            if keyword.arg == "reason"
        ]
        self.assertTrue(reasons)
        for reason in reasons:
            with self.subTest(ast.unparse(reason)):
                literal = isinstance(reason, ast.Constant) and len(reason.value) <= limit
                checked = isinstance(reason, ast.Name) and reason.id == "reason"
                cut = ast.unparse(reason).startswith("utf16_prefix(") and ast.unparse(reason).endswith(
                    ", MAX_OUTCOME_REASON_LENGTH)"
                )
                self.assertTrue(literal or checked or cut)

    def _function(self, name: str) -> ast.FunctionDef:
        return next(node for node in ast.walk(self.tree) if isinstance(node, ast.FunctionDef) and node.name == name)

    def _answered(self) -> set[str]:
        """The methods `dispatch` routes: each `if method == "x"` branch that returns, and each `if method in {...}`
        branch whose handler table, `{...}[method]`, has exactly those keys."""
        answered = set()
        for statement in self._function("dispatch").body:
            if not isinstance(statement, ast.If):
                continue
            test = statement.test
            self.assertTrue(
                isinstance(test, ast.Compare)
                and isinstance(test.left, ast.Name)
                and test.left.id == "method"
                and len(test.ops) == 1,
                f"dispatch tests something other than one comparison of its method: {ast.unparse(test)}",
            )
            self.assertTrue(
                any(isinstance(node, ast.Return) for node in ast.walk(statement)),
                f"dispatch's branch for {ast.unparse(test)} returns no answer",
            )
            value = _value(test.comparators[0], {})
            if isinstance(test.ops[0], ast.Eq) and isinstance(value, str):
                answered.add(value)
            elif isinstance(test.ops[0], ast.In) and isinstance(value, set):
                tables = [
                    node.value
                    for node in ast.walk(statement)
                    if isinstance(node, ast.Subscript)
                    and isinstance(node.slice, ast.Name)
                    and node.slice.id == "method"
                    and isinstance(node.value, ast.Dict)
                ]
                self.assertEqual(len(tables), 1, f"dispatch's branch for {ast.unparse(test)} has no one handler table")
                self.assertEqual({_value(key, {}) for key in tables[0].keys}, value)
                answered |= value
            else:
                self.fail(f"dispatch compares its method in a way this test does not read: {ast.unparse(test)}")
        return answered

    def test_the_service_sends_each_method_by_its_protocol_name(self) -> None:
        self.assertNotIn("<not a WORKER_METHODS name>", self.requested)
        self.assertEqual(self.requested, set(self.protocol["WORKER_METHODS"]))

    def test_the_protocol_names_exactly_the_methods_the_worker_answers(self) -> None:
        methods = list(self.protocol["WORKER_METHODS"].values())
        self.assertEqual(len(methods), len(set(methods)))
        self.assertEqual(set(methods), self._answered())

    def test_the_opening_and_recording_methods_are_methods_the_worker_answers(self) -> None:
        methods = set(self.protocol["WORKER_METHODS"].values())
        self.assertLessEqual(set(self.protocol["OPENING_METHODS"]), methods)
        self.assertLessEqual(set(self.protocol["RECORDING_METHODS"]), methods)


if __name__ == "__main__":
    unittest.main()
