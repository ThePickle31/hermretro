// Whether a reorganisation of the engine's modules only moved code between files: what shows that a move of modules
// into folders, or of declarations between modules, changed nothing they do.
//
//   node tools/engine/compare_moves.mjs <before> <after>    two src/ folders; exit 0 only when the code only moved
//
// Every top-level statement of every module (a declaration, an export, any other statement) is compared as a syntax
// tree, without layout or how a literal is spelled (but with a template's raw text, which a tag reads, and a number
// that is not finite), and must be in both folders the same number of times, wherever it stands. What a move changes
// is a path, so a path is compared by what it reaches:
//
// - an import, a re-export or an import() of a module in the folder, by that module: its code, the statements it
//   holds apart from its imports. Each import is one entry for the folder: the importing module's code, the name
//   imported and the name given, and the module reached (`import a from` is `import { default as a }`); one from a
//   package keeps its name and attributes;
// - a file of the engine named by `engineUrl("src/…")` or `enginePath("src/…")`, by its bytes, when it is a file;
// - any other file in the folder (a module's JSON), by its bytes, under any path.
//
// It does not compare the order of the statements within a module, nor the order a module's imports run in: a move
// keeps both, and the tests and the real-engine run see them. A difference is named in the report, with where it was.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { MISSING, runsAsScript, TOOLS } from "./bundle.mjs";

const POSITION = new Set(["start", "end", "loc", "range"]);
const ENGINE_PATHS = new Set(["engineUrl", "enginePath"]);
const PARSE = { ecmaVersion: "latest", sourceType: "module" };

function loadAcorn() {
  try {
    return createRequire(path.join(TOOLS, "package.json"))("acorn");
  } catch {
    throw new Error(MISSING);
  }
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function count(map, key, where) {
  const entry = map.get(key) ?? { count: 0, where: [] };
  entry.count += 1;
  entry.where.push(where);
  map.set(key, entry);
}

function slash(relative) {
  return relative.split(path.sep).join("/");
}

/** Each module of the folder parsed, and each other file's bytes, by its path in the folder. */
function read(folder, acorn) {
  const modules = new Map();
  const files = new Map();
  for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = path.join(entry.parentPath, entry.name);
    const where = slash(path.relative(folder, file));
    const bytes = readFileSync(file);
    if (entry.name.endsWith(".js")) modules.set(where, acorn.parse(bytes.toString("utf8"), PARSE));
    else files.set(where, sha256(bytes));
  }
  return { modules, files };
}

/** The folder's statements, imports and other files, each counted, with the paths in them replaced by what they reach. */
export function inventory(folder, acorn = loadAcorn()) {
  const { modules, files } = read(folder, acorn);
  // What a path written in `where` reaches: a module of the folder by its code, a file by its bytes, else the path.
  let code = new Map();
  const reach = (where, specifier) => {
    if (!specifier.startsWith(".")) return specifier;
    const target = slash(path.join(path.dirname(where), specifier));
    if (code.has(target)) return `module ${code.get(target)}`;
    if (files.has(target)) return `file ${files.get(target)}`;
    return `missing ${specifier}`;
  };
  const engineFile = (relative) => {
    const target = path.join(folder, relative.slice("src/".length));
    try {
      return statSync(target).isFile() ? `engine file ${sha256(readFileSync(target))}` : undefined;
    } catch {
      return undefined;
    }
  };
  const canonical = (node, where) =>
    JSON.stringify(node, function (key, value) {
      if (POSITION.has(key)) return undefined;
      // A literal's spelling is layout (0x10 is 16); a template's raw text is not: String.raw reads it.
      if (key === "raw" && this.type === "Literal") return undefined;
      if (typeof value === "bigint") return `${value}n`;
      if (key === "value" && this.type === "Literal" && typeof value === "number" && !Number.isFinite(value))
        return `number ${value}`;
      if (value && typeof value === "object" && !Array.isArray(value)) {
        // A module's own code (no `where`) leaves out the paths it names; a statement reaches them.
        const source = value.source;
        if (source?.type === "Literal" && typeof source.value === "string") {
          if (!source.value.startsWith(".")) return { ...value, source: source.value };
          return { ...value, source: where ? reach(where, source.value) : null };
        }
        if (
          value.type === "CallExpression" &&
          value.callee?.type === "Identifier" &&
          ENGINE_PATHS.has(value.callee.name) &&
          value.arguments[0]?.type === "Literal" &&
          typeof value.arguments[0].value === "string" &&
          value.arguments[0].value.startsWith("src/")
        ) {
          const reached = engineFile(value.arguments[0].value);
          if (reached) return { ...value, arguments: [reached, ...value.arguments.slice(1)] };
        }
      }
      return value;
    });
  // A module's code: its statements apart from its imports, with no path in them (so it is the same wherever it is).
  const bodies = new Map();
  for (const [where, tree] of modules)
    bodies.set(where, tree.body.filter((node) => node.type !== "ImportDeclaration"));
  code = new Map(
    [...bodies].map(([where, body]) => [where, sha256(body.map((node) => canonical(node)).join("\n")).slice(0, 16)]),
  );
  const statements = new Map();
  const imports = new Map();
  for (const [where, tree] of modules) {
    const own = code.get(where);
    for (const node of tree.body) {
      if (node.type !== "ImportDeclaration") {
        count(statements, canonical(node, where), where);
        continue;
      }
      const from = `${reach(where, node.source.value)}${node.attributes?.length ? ` with ${canonical(node.attributes)}` : ""}`;
      if (node.specifiers.length === 0) count(imports, `module ${own} runs ${from}`, where);
      for (const specifier of node.specifiers) {
        const imported =
          specifier.type === "ImportDefaultSpecifier"
            ? "default"
            : specifier.type === "ImportNamespaceSpecifier"
              ? "*"
              : (specifier.imported.name ?? specifier.imported.value);
        count(imports, `module ${own} imports ${imported} as ${specifier.local.name} from ${from}`, where);
      }
    }
  }
  const other = new Map();
  for (const [where, digest] of files) count(other, digest, where);
  return { statements, imports, files: other };
}

/** Each difference between two inventories: what one holds more often than the other, and where. */
export function differences(before, after) {
  const found = [];
  for (const kind of ["statements", "imports", "files"]) {
    const keys = new Set([...before[kind].keys(), ...after[kind].keys()]);
    for (const key of keys) {
      const was = before[kind].get(key) ?? { count: 0, where: [] };
      const now = after[kind].get(key) ?? { count: 0, where: [] };
      if (was.count !== now.count) found.push({ kind, key, before: was.where, after: now.where });
    }
  }
  return found;
}

/** How many statements are in another module than before. */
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
    console.error("FIX: give the engine's src/ folder before the change and after it (git archive puts one in a folder)");
    process.exit(2);
  }
  let before;
  let after;
  try {
    const acorn = loadAcorn();
    before = inventory(beforeFolder, acorn);
    after = inventory(afterFolder, acorn);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error(
      error instanceof Error && error.message === MISSING
        ? "FIX: python tools/dev setup"
        : "FIX: give two src/ folders whose modules parse",
    );
    process.exit(2);
  }
  const found = differences(before, after);
  for (const difference of found) {
    const text = difference.key.length > 200 ? `${difference.key.slice(0, 200)}…` : difference.key;
    console.log(
      `differs (${difference.kind}): ${text}\n  before: ${difference.before.join(", ") || "none"}\n  after: ${difference.after.join(", ") || "none"}`,
    );
  }
  console.log(
    `${before.statements.size} statements, ${moved(before, after)} of them in another module, ${found.length} differences`,
  );
  if (found.length) {
    console.log("FIX: a reorganisation only moves code: undo each change listed, or make it in a change of its own");
    process.exit(1);
  }
}
