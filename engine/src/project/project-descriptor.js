import { readdir } from "node:fs/promises";
import path from "node:path";
import { isSystemError } from "./project-io.js";

export const C_DESCRIPTOR = "gbdk.json";
const isStudioName = (name) => name.toLowerCase().endsWith(".gbsproj");
const isCName = (name) => name.toLowerCase() === C_DESCRIPTOR;

export function isDescriptor(file) {
  const name = path.basename(file);
  return isStudioName(name) || isCName(name);
}
export function isCDescriptor(file) {
  return isCName(path.basename(file));
}
/** A folder's project files, from its entry names: its .gbsproj files, or with none its gbdk.json. */
export function descriptorNames(names) {
  const studio = names.filter(isStudioName);
  return (studio.length > 0 ? studio : names.filter(isCName)).sort((left, right) => left.localeCompare(right));
}
export async function descriptorsIn(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (isSystemError(error, "ENOENT") || isSystemError(error, "ENOTDIR")) return [];
    throw error;
  }
  return descriptorNames(
    entries.filter((entry) => entry.isFile() || entry.isSymbolicLink()).map((entry) => entry.name),
  ).map((name) => path.join(directory, name));
}
