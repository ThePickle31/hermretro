import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../project/project-creation.js";
import { isInside } from "./build-paths.js";

const DIRECTIVE = /(?:^|[\s:])\.(incbin|include)(?![\w$.])(.*)$/i;
const QUOTED = /^\s*"([^"]*)"/;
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

/** An assembler line's .incbin or .include, outside a comment: whether it includes, and its operand as written. */
export function assemblerDirective(line) {
  const match = DIRECTIVE.exec(line);
  if (!match || line.slice(0, match.index).includes(";")) return undefined;
  return { include: match[1].toLowerCase() === "include", operand: match[2].trim() };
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

async function outsideDependency(roots, source, dependencies, compiled) {
  const text = await readIfPresent(dependencies, compiled);
  for (const file of text === undefined ? [] : dependencyFiles(text)) {
    const real = await realOrResolved(path.resolve(roots.staging, file));
    if (!allowed(roots, real)) return { resourcePath: source, file: real };
  }
  return undefined;
}

// sdas tries a relative operand from its working directory (the staging root), then from the source's own folder.
async function outsideDirective(roots, file, place, seen) {
  if (seen.has(file)) return undefined;
  seen.add(file);
  const text = await readIfPresent(file, false);
  for (const [index, line] of (text ?? "").split(/\r?\n/).entries()) {
    const directive = assemblerDirective(line);
    if (!directive) continue;
    const where = place ?? { resourcePath: slashed(path.relative(roots.staging, file)), line: index + 1 };
    const named = QUOTED.exec(directive.operand)?.[1];
    if (named === undefined) return { ...where, file: directive.operand, literal: false };
    const bases = path.isAbsolute(named)
      ? [named]
      : [roots.staging, path.dirname(file)].map((base) => path.resolve(base, named));
    if (!path.isAbsolute(named) && bases.some((candidate) => !isInside(roots.staging, candidate)))
      return { ...where, file: named };
    for (const candidate of bases) {
      const real = await realOrResolved(candidate);
      if (!allowed(roots, real)) return { ...where, file: named };
      const nested =
        directive.include && isInside(roots.staging, real) && (await outsideDirective(roots, real, undefined, seen));
      if (nested) return nested;
    }
  }
  return undefined;
}

/** The first file the compile of `source` read from outside the staged game and GBDK, with where it was named: the
 * preprocessor's dependency list, then every .incbin and .include of the assembly lcc assembled. */
export async function readOutsideGame(roots, source, object, compiled) {
  if (source.endsWith(".s")) return outsideDirective(roots, path.join(roots.staging, source), undefined, new Set());
  const stem = path.join(roots.staging, object.replace(/\.o$/, ""));
  return (
    (await outsideDependency(roots, source, `${stem}.d`, compiled)) ??
    (await outsideDirective(roots, `${stem}.asm`, { resourcePath: source }, new Set()))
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
