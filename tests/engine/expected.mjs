// What a test compares with an expected copy kept in a folder beside it: the copy as it is, or, with
// HERMRETRO_WRITE_EXPECTED=1, written anew (after a change the output is meant to show, and only then).
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** A comparer for the copies in `folder` (a URL): `matches(name, text)` compares `text` with `<name>.json` there. */
export function expectedCopies(folder) {
  const directory = fileURLToPath(folder);
  return async function matches(name, text) {
    const file = path.join(directory, `${name}.json`);
    if (process.env.HERMRETRO_WRITE_EXPECTED === "1") {
      await mkdir(directory, { recursive: true });
      await writeFile(file, text);
      return;
    }
    assert.deepEqual(JSON.parse(text), JSON.parse(await readFile(file, "utf8")), `${name}: as expected`);
  };
}
