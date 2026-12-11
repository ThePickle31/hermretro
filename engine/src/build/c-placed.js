import { readFile } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../project/project-creation.js";
import { debugArguments } from "./c-game-settings.js";

const EQUATE = /^_\w+\s*=\s*0x[0-9a-f]+\s*$/im;
const DEBUG_EQUATE = /^(\S+)\s*==\s*0x([0-9a-f]+)\s*$/gim;
const DEBUG_SIZE = /^S:(\S+?)\(\{(\d+)\}/gm;

/** The variables a C source places by address (C's __at), from its assembly and debug information as sdcc writes them
 * with --debug: name, as C spells it, address and size in bytes. */
export function placedVariables(assembly, information) {
  const sizes = new Map([...information.matchAll(DEBUG_SIZE)].map(([, key, size]) => [key, Number(size)]));
  return [...assembly.matchAll(DEBUG_EQUATE)].flatMap(([, key, address]) =>
    sizes.has(key) ? [{ name: key.split("$")[1], address: Number.parseInt(address, 16), size: sizes.get(key) }] : [],
  );
}

async function placesByAddress(assembly) {
  try {
    return EQUATE.test(await readFile(assembly, "utf8"));
  } catch (error) {
    if (isMissing(error)) return false;
    throw error;
  }
}

// sdcc gives a variable placed by address no size in the object or the linker's map, only in its debug information,
// which would also fill the ROM's symbol files: each source whose assembly places one is compiled again, apart.
/** What the C sources among `sources` place by address, with the file each is in; `failed`, the outcome of a compile
 * for sizes that did not finish. */
export async function measurePlaced(staging, sources, objects, run) {
  const placed = [];
  for (const [index, source] of sources.entries()) {
    const stem = objects[index].replace(/\.o$/, "");
    if (!source.endsWith(".c") || !(await placesByAddress(path.join(staging, `${stem}.asm`)))) continue;
    const outcome = await run(debugArguments(source, `${stem}.sizes.asm`));
    if (!outcome.ok) return { failed: outcome };
    const [assembly, information] = await Promise.all(
      ["asm", "adb"].map((extension) => readFile(path.join(staging, `${stem}.sizes.${extension}`), "utf8")),
    );
    placed.push(...placedVariables(assembly, information).map((variable) => ({ ...variable, resourcePath: source })));
  }
  return { placed };
}
