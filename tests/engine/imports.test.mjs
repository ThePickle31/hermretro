// The engine's modules import each other without cycles: a cycle ties modules together so none can be read, moved or
// tested alone. Any import inside a cycle fails here, a module importing itself included; modules that need the same
// code import it from a module that imports none of them. The imports are those Node resolves, written as a relative
// path: a module the player page loads by URL in the browser (web-annotations/player.js's capture client) is not one.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import * as acorn from "acorn";

const SRC = fileURLToPath(new URL("../../engine/src/", import.meta.url));

/** Each module (by its path under src/) and the modules under src/ it imports. */
function importGraph() {
  const graph = new Map();
  for (const entry of readdirSync(SRC, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".js")) continue;
    const file = path.join(entry.parentPath, entry.name);
    const tree = acorn.parse(readFileSync(file, "utf8"), { ecmaVersion: "latest", sourceType: "module" });
    const targets = new Set();
    // import ... from, export ... from, and import() of a relative path written in the code.
    const visit = (node) => {
      if (!node || typeof node.type !== "string") return;
      const source = node.source?.type === "Literal" ? node.source.value : undefined;
      if (typeof source === "string" && source.startsWith(".")) {
        const target = path
          .relative(SRC, path.resolve(path.dirname(file), source))
          .split(path.sep)
          .join("/");
        if (!target.startsWith("..")) targets.add(target);
      }
      for (const [key, value] of Object.entries(node))
        if (key !== "start" && key !== "end")
          for (const child of [value].flat()) if (child && typeof child === "object") visit(child);
    };
    visit(tree);
    graph.set(path.relative(SRC, file).split(path.sep).join("/"), targets);
  }
  return graph;
}

/** The groups of modules that import each other in a loop (strongly connected components of more than one). */
function cycles(graph) {
  const index = new Map(),
    low = new Map(),
    stack = [],
    onStack = new Set(),
    found = [];
  let next = 0;
  const visit = (node) => {
    index.set(node, next);
    low.set(node, next);
    next += 1;
    stack.push(node);
    onStack.add(node);
    for (const target of graph.get(node) ?? []) {
      if (!graph.has(target)) continue;
      if (!index.has(target)) {
        visit(target);
        low.set(node, Math.min(low.get(node), low.get(target)));
      } else if (onStack.has(target)) low.set(node, Math.min(low.get(node), index.get(target)));
    }
    if (low.get(node) === index.get(node)) {
      const group = [];
      let member;
      do {
        member = stack.pop();
        onStack.delete(member);
        group.push(member);
      } while (member !== node);
      if (group.length > 1) found.push(group.sort());
    }
  };
  for (const node of graph.keys()) if (!index.has(node)) visit(node);
  return found.sort((a, b) => a[0].localeCompare(b[0]));
}

/** Every import from one module to another inside the same cycle, and every import of a module by itself. */
function cycleImports(graph) {
  const group = new Map();
  for (const members of cycles(graph)) for (const member of members) group.set(member, members);
  const found = [];
  for (const [importer, targets] of graph) {
    for (const imported of targets) {
      if (imported === importer || (group.has(importer) && group.get(importer) === group.get(imported))) {
        found.push(`${importer} -> ${imported}`);
      }
    }
  }
  return found.sort();
}

test("the engine's modules import each other in no cycle", () => {
  assert.deepEqual(
    cycleImports(importGraph()),
    [],
    "FIX: break the cycle: move the code its modules share into a module that imports none of them, and import it from there",
  );
});
