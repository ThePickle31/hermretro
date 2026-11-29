"""The emulator worker's protocol and limits have one definition on the engine's side, and the worker agrees with it.

`engine/src/emulator/emulator-limits.js` defines the limits the service checks, and `emulator-protocol.js` the methods it
sends; `scripts/emulator_worker.py` (one file,
run with `python -I`, its own digest recorded in every recording) keeps its own copy of those it enforces. Each limit
the two share must have one value, and each JavaScript limit is either shared or named here as the service's own. The
methods the service sends (`#request` and `#openSession` in `emulator/emulator.js`) must be the methods the worker
answers, no more and no fewer, and those `emulator-protocol.js` lists.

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
    "EMULATOR_BUTTONS": "BUTTONS",
}
# The service's own limits, which the worker does not hold, and why.
SERVICE_ONLY = {
    "MAX_EMULATOR_SAMPLE_BYTES": "the bytes of one sample image the service reads back",
    "MAX_EMULATOR_REPLAY_MS": "how long the service waits for a replay's answer",
    "MAX_EMULATOR_CLIP_CUTS": "the worker writes this one inline (`len(requested_cuts) <= 16`), checked below",
}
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
    if (!forwarded) methods.add(first?.type === "Literal" && typeof first.value === "string" ? first.value : "<not a literal>");
  }
  for (const [key, value] of Object.entries(node)) if (key !== "loc") for (const c of [value].flat()) if (c && typeof c === "object") walk(c, within);
})(tree);
console.log(JSON.stringify([...methods].sort()));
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
        self.assertEqual(set(self.limits), set(SHARED) | set(SERVICE_ONLY))

    def test_each_shared_limit_has_one_value(self) -> None:
        for javascript, python in SHARED.items():
            with self.subTest(javascript):
                ours = self.limits[javascript]
                theirs = self.worker[python]
                self.assertEqual(set(ours) if isinstance(ours, list) else ours, theirs)

    def test_the_worker_writes_the_clip_cut_limit_the_service_checks(self) -> None:
        self.assertIn(
            f"1 <= len(requested_cuts) <= {self.limits['MAX_EMULATOR_CLIP_CUTS']}", WORKER.read_text(encoding="utf-8")
        )

    def test_the_service_sends_exactly_the_methods_the_worker_answers(self) -> None:
        # The methods `dispatch` answers, the one place the worker reads a request's method.
        dispatch = next(
            node for node in ast.walk(self.tree) if isinstance(node, ast.FunctionDef) and node.name == "dispatch"
        )
        answered = set()
        for node in ast.walk(dispatch):
            if isinstance(node, ast.Compare) and isinstance(node.left, ast.Name) and node.left.id == "method":
                for comparator in node.comparators:
                    value = _value(comparator, {}) if isinstance(comparator, (ast.Constant, ast.Set)) else None
                    if isinstance(value, str):
                        answered.add(value)
                    elif isinstance(value, set):
                        answered |= value
        self.assertNotIn("<not a literal>", self.requested)
        self.assertEqual(self.requested, answered)
        self.assertEqual(set(self.protocol["WORKER_METHODS"]), answered)
        self.assertEqual(len(self.protocol["WORKER_METHODS"]), len(set(self.protocol["WORKER_METHODS"])))

    def test_the_opening_and_recording_methods_are_methods_the_worker_answers(self) -> None:
        methods = set(self.protocol["WORKER_METHODS"])
        self.assertLessEqual(set(self.protocol["OPENING_METHODS"]), methods)
        self.assertLessEqual(set(self.protocol["RECORDING_METHODS"]), methods)


if __name__ == "__main__":
    unittest.main()
