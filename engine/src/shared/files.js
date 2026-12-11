import { randomBytes } from "node:crypto";
import { mkdir } from "node:fs/promises";
import path from "node:path";

export function isSystemError(error, code) {
  return typeof error === "object" && error !== null && "code" in error && error.code === code;
}

export function sameFile(left, right) {
  return left.dev === right.dev && left.ino === right.ino;
}

// A private directory named in hex, which never spells `src` (GB Studio's build looks for the first one in a path).
export async function makeHexDirectory(parent, prefix) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const directory = path.join(parent, `${prefix}${randomBytes(3).toString("hex")}`);
    try {
      await mkdir(directory, { mode: 0o700 });
      return directory;
    } catch (error) {
      if (!isSystemError(error, "EEXIST")) throw error;
    }
  }
  throw new Error(`No free temporary directory name in ${parent}.`);
}
