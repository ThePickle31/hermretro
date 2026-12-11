import { access, constants, readFile, realpath, rm, stat } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../project/project-creation.js";
import { isInside } from "./build-paths.js";

const LABEL = /^\s*(?:[A-Za-z_.$][\w.$]*|\d+\$)\s*::?/;
const DIRECTIVE = /^\s*\.(incbin|include)(?![\w$.])(.*)$/i;
const QUOTED = /^\s*"([^"]*)"/;
const slashed = (relative) => relative.split(path.sep).join("/");
const PREPROCESSED = path.join("build", "preprocessed.d");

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

/** An assembler statement's .incbin or .include after its labels: whether it includes, and its operand as written. */
export function assemblerDirective(line) {
  let statement = line;
  for (let label = LABEL.exec(statement); label; label = LABEL.exec(statement)) {
    statement = statement.slice(label[0].length);
  }
  const match = DIRECTIVE.exec(statement);
  return match ? { include: match[1].toLowerCase() === "include", operand: match[2].trim() } : undefined;
}

async function realIfPresent(file) {
  try {
    return await realpath(file);
  } catch (error) {
    if (isMissing(error)) return undefined;
    throw error;
  }
}

async function readIfPresent(file) {
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    if (isMissing(error)) return undefined;
    throw error;
  }
}

const allowed = (roots, file) => isInside(roots.staging, file) || isInside(roots.gbdk, file);

// sdcc writes its dependency list when its preprocessor ends, which a compile that stops first, as on a file that is
// not C, never lets it do; its preprocessor alone (`preprocess`) ends on any file.
async function dependencyList(roots, stem, preprocess) {
  const text = await readIfPresent(`${stem}.d`);
  if (text !== undefined) return { text };
  const listed = path.join(roots.staging, PREPROCESSED);
  await rm(listed, { force: true });
  const stop = await preprocess(PREPROCESSED);
  if (stop) return { halted: stop };
  const generated = await readIfPresent(listed);
  return generated === undefined ? { unlisted: true } : { text: generated, generated: true };
}

// A list from the preprocessor alone (`generated`) names each file it opened by its absolute path and a header it could
// not find as the source spells it: a relative one, or one not there, was not read.
async function outsideDependency(roots, source, { text, generated }, halted) {
  for (const file of dependencyFiles(text)) {
    const stop = halted();
    if (stop) return { halted: stop };
    if (generated && !path.isAbsolute(file)) continue;
    const resolved = path.resolve(roots.staging, file);
    const real = (await realIfPresent(resolved)) ?? (generated ? undefined : resolved);
    if (real !== undefined && !allowed(roots, real)) return { resourcePath: source, file: real };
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
  const text = await readIfPresent(file);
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

/** The first file the compile of `source` read from outside the staged game and GBDK, with where it was named: the
 * preprocessor's dependency list (the compile's, else one from `preprocess(file)`, which runs the preprocessor alone
 * to write it and gives a reason when stopped), then every .incbin and .include of the assembly lcc assembled. Between
 * files it stops with `{ halted }` once `halted()` names a reason; `{ unlisted: true }` when neither list was written. */
export async function readOutsideGame(roots, source, object, { preprocess, halted }) {
  const walk = { seen: new Set(), halted };
  if (source.endsWith(".s")) {
    const file = path.join(roots.staging, source);
    const include = [path.join(roots.gbdk, "lib", "gb")];
    return outsideDirective(roots, file, { search: [path.dirname(file), ...include], include }, undefined, walk);
  }
  const stem = path.join(roots.staging, object.replace(/\.o$/, ""));
  const assembly = { search: [path.dirname(stem)], include: [] };
  const listed = await dependencyList(roots, stem, preprocess);
  if (listed.text === undefined) return listed;
  return (
    (await outsideDependency(roots, source, listed, halted)) ??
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
