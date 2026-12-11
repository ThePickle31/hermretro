import { access, constants, readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../project/project-creation.js";
import { isInside } from "./build-paths.js";

const LABEL = /^\s*(?:[A-Za-z_.$][\w.$]*|\d+\$)\s*::?/;
const DIRECTIVE = /^\s*\.(incbin|include)(?![\w$.])(.*)$/i;
const QUOTED = /^\s*"([^"]*)"/;
const LOCATED = /^(.+?):\d+:/;
const slashed = (relative) => relative.split(path.sep).join("/");

/** The prerequisites of the one rule in a dependency file, unescaped as GCC's preprocessor writes them. */
export function dependencyFiles(text) {
  const body = text.replace(/\\\r?\n/g, " ");
  const prerequisites = body.slice(body.search(/:\s/) + 1);
  const files = [];
  let current = "";
  for (let index = 0; index < prerequisites.length; index += 1) {
    const [character, next] = [prerequisites[index], prerequisites[index + 1]];
    if ((character === "\\" && (next === " " || next === "#")) || (character === "$" && next === "$")) {
      current += next;
      index += 1;
    } else if (/\s/.test(character)) {
      if (current) files.push(current);
      current = "";
    } else {
      current += character;
    }
  }
  if (current) files.push(current);
  return files;
}

/** The files a compiler's messages are located in, each named at a line's start as `file:line:`. */
export function messageFiles(output) {
  return output.split(/\r?\n/).flatMap((line) => LOCATED.exec(line.trim())?.slice(1) ?? []);
}

/** An assembler statement's .incbin or .include after its labels: whether it includes, and its operand as written. */
export function assemblerDirective(line) {
  let statement = line;
  for (let label = LABEL.exec(statement); label; label = LABEL.exec(statement)) {
    statement = statement.slice(label[0].length);
  }
  const match = DIRECTIVE.exec(statement);
  return match ? { include: match[1].toLowerCase() === "include", operand: match[2].trim() } : undefined;
}

async function realOrResolved(file) {
  try {
    return await realpath(file);
  } catch (error) {
    if (isMissing(error)) return file;
    throw error;
  }
}

async function readIfPresent(file, required) {
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    if (isMissing(error) && !required) return undefined;
    throw error;
  }
}

const allowed = (roots, file) => isInside(roots.staging, file) || isInside(roots.gbdk, file);

// sdcc writes no dependency list when it stops before its preprocessor ends, as on a file that is not C: the files its
// messages name are what it read then.
async function outsideDependency(roots, source, dependencies, { ok, stdout, stderr }, halted) {
  const text = await readIfPresent(dependencies, ok);
  for (const file of text === undefined ? messageFiles(`${stdout}\n${stderr}`) : dependencyFiles(text)) {
    const stop = halted();
    if (stop) return { halted: stop };
    const real = await realOrResolved(path.resolve(roots.staging, file));
    if (!allowed(roots, real)) return { resourcePath: source, file: real };
  }
  return undefined;
}

async function readable(file) {
  try {
    await access(file, constants.R_OK);
    return true;
  } catch (error) {
    if (["ENOENT", "ENOTDIR", "EACCES", "EPERM", "ELOOP"].includes(error.code)) return false;
    throw error;
  }
}

// Measured with GBDK 4.5.0's sdasgb, alike for .incbin and .include: an absolute operand is opened as written; a
// relative one from the working directory (the staged copy), then, in the file lcc assembled, from that file's folder
// and then the -I folder lcc gives it (GBDK's lib/gb for a .s source, none for the assembly sdcc generates), and in a
// file it includes, from the working directory and then that -I folder. The first that opens is read, a folder as
// empty; a missing or unreadable one is passed over.
async function chosen(roots, named, search) {
  const candidates = path.isAbsolute(named)
    ? [named]
    : [roots.staging, ...search].map((base) => path.resolve(base, named));
  for (const candidate of candidates) if (await readable(candidate)) return realpath(candidate);
  return undefined;
}

async function outsideDirective(roots, file, { search, include }, place, { seen, halted }) {
  if (seen.has(file)) return undefined;
  const stop = halted();
  if (stop) return { halted: stop };
  seen.add(file);
  const text = await readIfPresent(file, false);
  for (const [index, line] of (text ?? "").split(/\r?\n/).entries()) {
    const directive = assemblerDirective(line);
    if (!directive) continue;
    const where = place ?? { resourcePath: slashed(path.relative(roots.staging, file)), line: index + 1 };
    const named = QUOTED.exec(directive.operand)?.[1];
    if (named === undefined) return { ...where, file: directive.operand, literal: false };
    const real = await chosen(roots, named, search);
    if (real === undefined) continue;
    if (!allowed(roots, real)) return { ...where, file: named };
    const nested =
      directive.include &&
      isInside(roots.staging, real) &&
      (await stat(real)).isFile() &&
      (await outsideDirective(roots, real, { search: include, include }, undefined, { seen, halted }));
    if (nested) return nested;
  }
  return undefined;
}

/** The first file the compile of `source`, ending in `outcome`, read from outside the staged game and GBDK, with where
 * it was named: the preprocessor's dependency list (without one, the files the compiler's messages name), then every
 * .incbin and .include of the assembly lcc assembled. Between files it stops with `{ halted }` once `halted()` names a
 * reason. */
export async function readOutsideGame(roots, source, object, outcome, halted) {
  const walk = { seen: new Set(), halted };
  if (source.endsWith(".s")) {
    const file = path.join(roots.staging, source);
    const include = [path.join(roots.gbdk, "lib", "gb")];
    return outsideDirective(roots, file, { search: [path.dirname(file), ...include], include }, undefined, walk);
  }
  const stem = path.join(roots.staging, object.replace(/\.o$/, ""));
  const assembly = { search: [path.dirname(stem)], include: [] };
  return (
    (await outsideDependency(roots, source, `${stem}.d`, outcome, halted)) ??
    (await outsideDirective(roots, `${stem}.asm`, assembly, { resourcePath: source }, walk))
  );
}

export function outsideGameDiagnostic({ resourcePath, line, file, literal }) {
  const where = line === undefined ? resourcePath : `${resourcePath}:${line}`;
  return {
    severity: "error",
    code: "C_SOURCE_OUTSIDE_GAME",
    message:
      literal === false
        ? `${where} includes ${file}, which is not a path in quotes, so what it reads cannot be checked. Nothing was replaced.`
        : `${where} reads ${file}, which is outside the game's src/ and assets/ and GBDK. Nothing was replaced.`,
    resourcePath,
    ...(line === undefined ? {} : { line }),
    file,
    suggestedAction:
      "Copy the file into src/ or assets/ and name it there by a path in quotes, from the game's folder, then rebuild.",
  };
}
