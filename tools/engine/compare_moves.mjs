// Whether a reorganisation of the engine's modules only moved them: what shows that a move of modules into folders, or
// a rename of one, changed nothing they do.
//
//   node tools/engine/compare_moves.mjs <before> <after>    two src/ folders; exit 0 only when the modules only moved
//
// Each module after is paired with one module before: the one with the same code, its syntax tree with the paths it
// names left out (and without layout or a literal's spelling, but with a template's raw text, which a tag reads, and
// a number that is not finite). Where several modules have the same code, the one with the same file name is its
// pair. Any other file (a module's JSON) is paired the same way, by its bytes. Then every path a module names must
// reach, after, the pair of what it reached before: an import, a re-export and an import() of a relative path (a
// module or file in the folder, or a file of the engine outside it, compared by its path in the engine), and a file
// named by `engineUrl("src/…")` or `enginePath("src/…")` (a folder named so is compared by its path). So a module whose code changed, a module or file with no
// pair, and a path that reaches something else are each a difference, named in the report.
//
// It proves moves of whole modules only. A declaration moved from one module to another changes both modules' code,
// which it reports; such a move needs its own proof.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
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

function sha256(text) {
  return createHash("sha256").update(text).digest("hex");
}

function slash(relative) {
  return relative.split(path.sep).join("/");
}

/** A relative path written in a module: an import, a re-export or an import() of a literal, or an engine file. */
function isRelative(value) {
  return typeof value === "string" && value.startsWith(".");
}
function enginePathOf(node) {
  const argument = node.arguments?.[0];
  return node.type === "CallExpression" &&
    node.callee?.type === "Identifier" &&
    ENGINE_PATHS.has(node.callee.name) &&
    argument?.type === "Literal" &&
    typeof argument.value === "string" &&
    argument.value.startsWith("src/")
    ? argument.value
    : undefined;
}

/**
 * A module's code, with each path it names replaced by a placeholder, and the paths in the order it names them, each
 * as written and whether it is a module path or an engine path.
 */
function codeOf(tree) {
  const paths = [];
  const text = JSON.stringify(tree, function (key, value) {
    if (POSITION.has(key)) return undefined;
    // A literal's spelling is layout (0x10 is 16); a template's raw text is not: String.raw reads it.
    if (key === "raw" && this.type === "Literal") return undefined;
    if (typeof value === "bigint") return `${value}n`;
    if (key === "value" && this.type === "Literal" && typeof value === "number" && !Number.isFinite(value))
      return `number ${value}`;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      if (value.source?.type === "Literal" && isRelative(value.source.value)) {
        paths.push({ kind: "module", written: value.source.value });
        return { ...value, source: "(a path)" };
      }
      const engine = enginePathOf(value);
      if (engine !== undefined) {
        paths.push({ kind: "engine", written: engine });
        return { ...value, arguments: ["(an engine path)", ...value.arguments.slice(1)] };
      }
    }
    return value;
  });
  return { code: sha256(text), paths };
}

/** Every module and file of a src/ folder, by its path in the folder. */
export function inventory(folder, acorn = loadAcorn()) {
  const modules = new Map();
  const files = new Map();
  for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = path.join(entry.parentPath, entry.name);
    const where = slash(path.relative(folder, file));
    const bytes = readFileSync(file);
    if (entry.name.endsWith(".js")) modules.set(where, codeOf(acorn.parse(bytes.toString("utf8"), PARSE)));
    else files.set(where, { code: sha256(bytes), paths: [] });
  }
  return { modules, files };
}

/** Pairs each entry after with one before of the same code, by file name where several have it; the rest unpaired. */
function pair(before, after) {
  const pairs = new Map();
  const byCode = (entries) => {
    const groups = new Map();
    for (const [where, { code }] of entries) groups.set(code, [...(groups.get(code) ?? []), where]);
    return groups;
  };
  const was = byCode(before);
  const now = byCode(after);
  const unpaired = { before: [], after: [] };
  for (const [code, afterPaths] of now) {
    const candidates = [...(was.get(code) ?? [])];
    const left = [];
    // Those of the same code and file name first; then one left on each side is a pair whatever its name.
    for (const where of afterPaths) {
      const index = candidates.findIndex((candidate) => path.posix.basename(candidate) === path.posix.basename(where));
      if (index < 0) left.push(where);
      else pairs.set(where, candidates.splice(index, 1)[0]);
    }
    if (left.length === 1 && candidates.length === 1) pairs.set(left[0], candidates.pop());
    else unpaired.after.push(...left);
    unpaired.before.push(...candidates);
  }
  for (const [code, beforePaths] of was) if (!now.has(code)) unpaired.before.push(...beforePaths);
  return { pairs, unpaired };
}

/** What a path written in the module at `where` reaches: an entry of the folder, or a file of the engine outside it. */
function reached(where, { kind, written }, entries) {
  const target = kind === "engine" ? written.slice("src/".length) : path.posix.join(path.posix.dirname(where), written);
  const normal = path.posix.normalize(target);
  // A path that ends in / names a folder, and one that does not a file: each must reach what it names.
  const folder = normal.endsWith("/") || normal === "." ? normal.replace(/^\.\/?$/, "") : undefined;
  if (normal.startsWith("../")) return { outside: path.posix.normalize(`src/${normal}`) };
  if (folder === undefined) return entries.has(normal) ? { inside: normal } : { missing: normal };
  // A folder of the engine (src/ itself, web-annotations/): compared by its path, as the files under it are paired.
  return [...entries.keys()].some((entry) => entry.startsWith(folder)) ? { outside: `src/${folder}` } : { missing: normal };
}

/** Each difference between two folders: an entry with no pair, and a path that reaches something else than before. */
export function differences(before, after) {
  const all = (inventory) => new Map([...inventory.modules, ...inventory.files]);
  const was = all(before);
  const now = all(after);
  const { pairs, unpaired } = pair(was, now);
  const found = [];
  for (const where of unpaired.before) found.push(`${where} (before) has no module or file after with its code`);
  for (const where of unpaired.after) found.push(`${where} (after) has no module or file before with its code`);
  for (const [where, from] of pairs) {
    const paths = now.get(where).paths;
    const earlier = was.get(from).paths;
    paths.forEach((written, index) => {
      const then = reached(from, earlier[index], was);
      const target = reached(where, written, now);
      const same =
        (then.outside !== undefined && then.outside === target.outside) ||
        (then.inside !== undefined && target.inside !== undefined && pairs.get(target.inside) === then.inside);
      if (!same)
        found.push(
          `${where}: "${written.written}" reaches ${target.inside ?? target.outside ?? `nothing (${target.missing})`}; ` +
            `before, ${from}'s "${earlier[index].written}" reached ${then.inside ?? then.outside ?? `nothing (${then.missing})`}`,
        );
    });
  }
  return { found, moved: [...pairs].filter(([where, from]) => where !== from).length, compared: pairs.size };
}

if (runsAsScript(import.meta.url)) {
  const [beforeFolder, afterFolder] = process.argv.slice(2);
  if (!beforeFolder || !afterFolder) {
    console.error("usage: node tools/engine/compare_moves.mjs <before src/> <after src/>");
    console.error("FIX: give the engine's src/ folder before the change and after it (git archive puts one in a folder)");
    process.exit(2);
  }
  let result;
  try {
    const acorn = loadAcorn();
    result = differences(inventory(beforeFolder, acorn), inventory(afterFolder, acorn));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error(
      error instanceof Error && error.message === MISSING
        ? "FIX: python tools/dev setup"
        : "FIX: give two src/ folders that can be read, whose modules parse",
    );
    process.exit(2);
  }
  for (const difference of result.found) console.log(`differs: ${difference}`);
  console.log(`${result.compared} modules and files paired, ${result.moved} of them moved, ${result.found.length} differences`);
  if (result.found.length) {
    console.log("FIX: a reorganisation only moves modules: undo each change listed, or make it in a change of its own");
    process.exit(1);
  }
}
