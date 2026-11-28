// Whether a reorganisation of the engine's modules only moved code between files: what shows that a move of modules
// into folders, or of declarations between modules, changed nothing they do.
//
//   node tools/engine/compare_moves.mjs <before> <after>    two src/ folders; exit 0 only when the code only moved
//
// Every top-level statement of every module (a declaration, an export, any other statement) is compared as a syntax
// tree, without layout or how a literal is spelled, and must be in both folders the same number of times, wherever it
// stands. What a move changes is left out: where an import or a re-export comes from (its path), so the names each
// module imports are compared instead, as one list for the folder (`import a from` is `import { default as a }`).
// Any other file (a module's JSON) must be in both folders with the same bytes, under any path.
//
// It cannot see where a statement stands within its module, or which module an import names: the bundle built from
// the moved modules (python tools/check.py engine) and the tests do. A statement moved with a change, or a binding
// imported where none was, is a difference, named in the report.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { MISSING, runsAsScript, TOOLS } from "./bundle.mjs";

const POSITION = new Set(["start", "end", "raw", "loc", "range"]);

function loadAcorn() {
  try {
    return createRequire(path.join(TOOLS, "package.json"))("acorn");
  } catch {
    throw new Error(MISSING);
  }
}

/** A statement as text that holds what runs: its syntax tree without positions or a literal's spelling. */
function canonical(node) {
  return JSON.stringify(node, (key, value) =>
    POSITION.has(key) ? undefined : typeof value === "bigint" ? `${value}n` : value,
  );
}

function count(map, key, where) {
  const entry = map.get(key) ?? { count: 0, where: [] };
  entry.count += 1;
  entry.where.push(where);
  map.set(key, entry);
}

/** The folder's statements, imported names and other files, each counted. */
export function inventory(folder, acorn = loadAcorn()) {
  const statements = new Map();
  const imports = new Map();
  const files = new Map();
  for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = path.join(entry.parentPath, entry.name);
    const where = path.relative(folder, file).split(path.sep).join("/");
    const bytes = readFileSync(file);
    if (!entry.name.endsWith(".js")) {
      count(files, createHash("sha256").update(bytes).digest("hex"), where);
      continue;
    }
    const tree = acorn.parse(bytes.toString("utf8"), { ecmaVersion: "latest", sourceType: "module" });
    for (const node of tree.body) {
      if (node.type === "ImportDeclaration") {
        for (const specifier of node.specifiers) {
          const imported =
            specifier.type === "ImportDefaultSpecifier"
              ? "default"
              : specifier.type === "ImportNamespaceSpecifier"
                ? "*"
                : (specifier.imported.name ?? specifier.imported.value);
          count(imports, `${imported} as ${specifier.local.name}`, where);
        }
        if (node.specifiers.length === 0) count(imports, "(for its effects)", where);
        continue;
      }
      // A re-export names a module by its path, which a move changes: what it exports is compared, not from where.
      const statement = node.source ? { ...node, source: null } : node;
      count(statements, canonical(statement), where);
    }
  }
  return { statements, imports, files };
}

/** Each difference between two inventories: what one holds more often than the other, and where. */
export function differences(before, after) {
  const found = [];
  for (const kind of ["statements", "imports", "files"]) {
    const keys = new Set([...before[kind].keys(), ...after[kind].keys()]);
    for (const key of keys) {
      const was = before[kind].get(key) ?? { count: 0, where: [] };
      const now = after[kind].get(key) ?? { count: 0, where: [] };
      if (was.count === now.count) continue;
      found.push({ kind, key, before: was.where, after: now.where });
    }
  }
  return found;
}

/** How many statements moved to another module: those whose files are not the same before and after. */
export function moved(before, after) {
  let total = 0;
  for (const [key, was] of before.statements) {
    const now = after.statements.get(key);
    if (now && was.where.toSorted().join() !== now.where.toSorted().join()) total += 1;
  }
  return total;
}

if (runsAsScript(import.meta.url)) {
  const [beforeFolder, afterFolder] = process.argv.slice(2);
  if (!beforeFolder || !afterFolder) {
    console.error("usage: node tools/engine/compare_moves.mjs <before src/> <after src/>");
    process.exit(2);
  }
  const acorn = loadAcorn();
  const before = inventory(beforeFolder, acorn);
  const after = inventory(afterFolder, acorn);
  const found = differences(before, after);
  for (const difference of found) {
    const text = difference.key.length > 160 ? `${difference.key.slice(0, 160)}…` : difference.key;
    console.log(
      `differs (${difference.kind}): ${text}\n  before: ${difference.before.join(", ") || "none"}\n  after: ${difference.after.join(", ") || "none"}`,
    );
  }
  console.log(
    `${before.statements.size} statements, ${moved(before, after)} of them in another module, ${found.length} differences`,
  );
  process.exit(found.length ? 1 : 0);
}
