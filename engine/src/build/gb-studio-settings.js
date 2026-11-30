// Distributed settings resources are loaded from all three GB Studio source trees.
import { lstat, readdir, readFile } from "node:fs/promises";
import path from "node:path";

export const RESOURCE_TOPS = ["project", "assets", "plugins"];

export async function entries(directory) {
  return readdir(directory, { withFileTypes: true }).catch((error) => {
    if (error?.code === "ENOENT") return [];
    throw error;
  });
}

export async function readResource(file) {
  const info = await lstat(file);
  if (!info.isFile() || info.size > 8 * 1024 * 1024) throw new Error("Unverified GB Studio resource");
  // fs-extra's readJSON (used by GB Studio) accepts a BOM.
  return JSON.parse((await readFile(file, "utf8")).replace(/^\uFEFF/u, ""));
}

export async function* settingsResources(directory) {
  for (const entry of await entries(directory)) {
    if (entry.name.startsWith(".")) continue;
    const child = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* settingsResources(child);
    else if (entry.name.endsWith(".gbsres")) {
      const resource = await readResource(child);
      if (resource?._resourceType === "settings") yield resource;
    }
  }
}
