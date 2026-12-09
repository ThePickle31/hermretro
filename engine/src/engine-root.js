// Stays at the top of src/: one folder below engine/ both here (the tests) and in dist/server.js (production).
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENGINE_URL = new URL("../", import.meta.url);

export const ENGINE_ROOT = path.resolve(fileURLToPath(ENGINE_URL));

export function engineUrl(relative) {
  return new URL(relative, ENGINE_URL);
}

export function enginePath(relative) {
  return fileURLToPath(engineUrl(relative));
}
