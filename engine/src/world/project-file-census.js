// The files a project's world index holds, as they were read and as they change: each observed file's category,
// identity, digest and parsed resource; the folders walked to find them; the revision tree over the public ones; and
// the dirty paths the watcher or a tool reported, read again into the paths that changed.
import { createHash } from "node:crypto";
import { lstat, readdir, readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { isPathWithinRoot } from "../platform.js";
import { assertWithinProject, projectRelativePath } from "../project/project-files.js";
import { ProjectRevisionTree, isPublicProjectRevisionPath } from "../project/project-revision.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { PNG_SIGNATURE } from "../shared/bytes.js";
import { isSystemError } from "../shared/files.js";
import { isObject } from "../shared/values.js";
export function category(relativePath, descriptorPath) {
  if (relativePath === descriptorPath) return "descriptor";
  if (relativePath === "project/settings.gbsres") return "settings";
  if (relativePath === "project/variables.gbsres") return "variables";
  if (relativePath.startsWith("plugins/")) return relativePath.endsWith(".js") ? "plugin-event" : "plugin-resource";
  if (relativePath.startsWith("assets/")) return relativePath.endsWith(".gbsres") ? "asset-metadata" : "asset";
  if (relativePath.startsWith("project/prefabs/actors/")) return "actor-prefab";
  if (relativePath.startsWith("project/prefabs/triggers/")) return "trigger-prefab";
  if (relativePath.startsWith("project/scripts/")) return "script";
  if (relativePath.startsWith("project/palettes/") && relativePath.endsWith(".gbsres")) return "palette";
  if (relativePath.endsWith("/scene.gbsres")) return "scene";
  if (relativePath.includes("/actors/") && relativePath.endsWith(".gbsres")) return "actor";
  if (relativePath.includes("/triggers/") && relativePath.endsWith(".gbsres")) return "trigger";
  return "other";
}
export class ProjectFileCensus {
  /** The indexed files by their path from the project's folder. */
  files = new Map();
  tree = new ProjectRevisionTree();
  /** The observed paths reported changed and not yet read again. */
  dirty = new Set();
  root;
  projectPath;
  #platform;
  #counters;
  #windowsPaths = new Map();
  constructor(root, projectPath, platform, counters) {
    this.root = root;
    this.projectPath = projectPath;
    this.#platform = platform;
    this.#counters = counters;
  }
  isObserved(relative) {
    if (!relative || relative.includes("\u0000") || relative === ".") return false;
    const observed = this.#platform === "win32" ? relative.toLowerCase() : relative;
    const descriptor =
      this.#platform === "win32" ? path.basename(this.projectPath).toLowerCase() : path.basename(this.projectPath);
    return (
      observed === descriptor ||
      observed.startsWith("project/") ||
      observed.startsWith("assets/") ||
      observed.startsWith("plugins/") ||
      observed === "project" ||
      observed === "assets" ||
      observed === "plugins"
    );
  }
  canonicalRelativePath(candidate) {
    const normalized = this.#platform === "win32" ? candidate.replace(/\\/g, "/") : candidate.split(path.sep).join("/");
    if (this.#platform !== "win32") return normalized;
    return this.#windowsPaths.get(normalized.toLowerCase()) ?? normalized;
  }
  pathsMatch(left, right) {
    if (left === right) return true;
    return (
      this.#platform === "win32" &&
      isPathWithinRoot(left, right, this.#platform) &&
      isPathWithinRoot(right, left, this.#platform)
    );
  }
  #set(relative, file) {
    this.files.set(relative, file);
    if (this.#platform === "win32") this.#windowsPaths.set(relative.toLowerCase(), relative);
  }
  #delete(relative) {
    this.files.delete(relative);
    if (this.#platform === "win32") this.#windowsPaths.delete(relative.toLowerCase());
  }
  async walk(directory, discovered) {
    let canonical;
    try {
      canonical = await realpath(directory);
    } catch (error) {
      if (isSystemError(error, "ENOENT") || isSystemError(error, "ENOTDIR")) return;
      throw error;
    }
    assertWithinProject(this.root, canonical, this.#platform);
    const entries = await readdir(canonical, { withFileTypes: true });
    this.#counters.directoryReads += 1;
    entries.sort((left, right) => left.name.localeCompare(right.name));
    for (const entry of entries) {
      const candidate = path.join(canonical, entry.name);
      if (entry.isSymbolicLink()) {
        let destination;
        try {
          destination = await realpath(candidate);
        } catch {
          throw new GameStudioProjectError(
            "UNSAFE_SYMLINK",
            `Project contains an unreadable symbolic link: ${candidate}`,
            candidate,
          );
        }
        assertWithinProject(this.root, destination, this.#platform);
        throw new GameStudioProjectError(
          "UNSAFE_SYMLINK",
          `Project contains an unsupported authored symbolic link: ${candidate}`,
          candidate,
        );
      } else if (entry.isDirectory()) {
        await this.walk(candidate, discovered);
      } else if (entry.isFile()) {
        const indexed = await this.readFile(candidate);
        discovered.set(indexed.relativePath, indexed);
      }
    }
  }
  async readFile(filename) {
    const canonical = await realpath(filename);
    assertWithinProject(this.root, canonical, this.#platform);
    if (!this.pathsMatch(canonical, filename)) {
      throw new GameStudioProjectError(
        "STALE_PROJECT",
        "An authored project resource changed during collection",
        filename,
      );
    }
    const info = await stat(canonical, { bigint: true });
    const bytes = await readFile(canonical);
    this.#counters.authoredFileReads += 1;
    this.#counters.authoredBytesRead += bytes.byteLength;
    const relativePath = projectRelativePath(this.root, canonical, this.#platform);
    const fileCategory = category(relativePath, path.basename(this.projectPath));
    const semanticResource = relativePath.endsWith(".gbsproj") || relativePath.endsWith(".gbsres");
    // Font mappings are useful cached projections, but arbitrary authored JSON
    // remains revision-significant even when it is opaque or malformed.
    const optionalJson = relativePath.endsWith(".json") && relativePath.startsWith("assets/fonts/");
    const parseJson = semanticResource || optionalJson;
    let json;
    if (parseJson) {
      try {
        const parsed = JSON.parse(bytes.toString("utf8"));
        if (!isObject(parsed)) throw new Error("Native project resource must contain a JSON object");
        json = parsed;
        this.#counters.resourceParses += 1;
      } catch (error) {
        if (optionalJson) json = undefined;
        else if (fileCategory === "asset-metadata") {
          const physical = filename.slice(0, -".gbsres".length);
          let hasPhysical = true;
          try {
            await lstat(physical);
          } catch (missing) {
            if (!isSystemError(missing, "ENOENT") && !isSystemError(missing, "ENOTDIR")) throw missing;
            hasPhysical = false;
          }
          if (hasPhysical) {
            throw new GameStudioProjectError(
              "INVALID_RESOURCE",
              `Could not parse native project resource ${relativePath}: ${error instanceof Error ? error.message : String(error)}`,
              filename,
            );
          }
          json = undefined;
        } else {
          throw new GameStudioProjectError(
            "INVALID_RESOURCE",
            `Could not parse native project resource ${relativePath}: ${error instanceof Error ? error.message : String(error)}`,
            filename,
          );
        }
      }
    }
    const pngHeader =
      relativePath.toLowerCase().endsWith(".png") && bytes.length >= 24 && bytes.subarray(0, 8).equals(PNG_SIGNATURE)
        ? { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) }
        : undefined;
    return {
      relativePath,
      category: fileCategory,
      identity: { dev: info.dev, ino: info.ino, size: info.size, mtimeNs: info.mtimeNs, ctimeNs: info.ctimeNs },
      sha256: createHash("sha256").update(bytes).digest("hex"),
      ...(json ? { json } : {}),
      ...(pngHeader ? { pngHeader } : {}),
    };
  }
  /** Every observed file read again from the project's folder: whether its plugin files differ from those before. */
  async readAll(root, descriptor) {
    const discovered = new Map();
    const descriptorFile = await this.readFile(descriptor);
    discovered.set(descriptorFile.relativePath, descriptorFile);
    for (const folder of ["project", "assets", "plugins"]) {
      await this.walk(path.join(root, folder), discovered);
    }
    const previousPluginHashes = new Map(
      [...this.files].filter(([name]) => name.startsWith("plugins/")).map(([name, item]) => [name, item.sha256]),
    );
    this.files.clear();
    this.#windowsPaths.clear();
    for (const [relative, item] of discovered) this.#set(relative, item);
    const descriptorRelative = path.basename(this.projectPath);
    this.tree = new ProjectRevisionTree(
      [...discovered.values()].filter((item) => isPublicProjectRevisionPath(item.relativePath, descriptorRelative)),
    );
    const nextPluginHashes = new Map(
      [...discovered].filter(([name]) => name.startsWith("plugins/")).map(([name, item]) => [name, item.sha256]),
    );
    return (
      previousPluginHashes.size !== nextPluginHashes.size ||
      [...nextPluginHashes].some(([name, digest]) => previousPluginHashes.get(name) !== digest)
    );
  }
  /** The dirty paths read again: the paths whose files changed, and whether a plugin file did. */
  async apply(dirty) {
    let semanticChange = false;
    const changedPaths = new Set();
    const descriptorRelative = path.basename(this.projectPath);
    for (const observed of new Set(dirty)) {
      this.dirty.delete(observed);
      let relative = this.canonicalRelativePath(observed);
      let absolute = path.join(this.root, relative);
      assertWithinProject(this.root, absolute, this.#platform);
      let entry;
      try {
        entry = await lstat(absolute, { bigint: true });
      } catch (error) {
        if (!isSystemError(error, "ENOENT") && !isSystemError(error, "ENOTDIR")) throw error;
        if (this.#drop(relative, () => false, changedPaths)) semanticChange = true;
        if (relative === descriptorRelative)
          throw new GameStudioProjectError("STALE_PROJECT", "The selected project descriptor was removed", absolute);
        continue;
      }
      if (entry.isSymbolicLink()) {
        const destination = await realpath(absolute).catch(() => {
          throw new GameStudioProjectError(
            "UNSAFE_SYMLINK",
            `Project contains an unreadable symbolic link: ${absolute}`,
            absolute,
          );
        });
        assertWithinProject(this.root, destination, this.#platform);
        throw new GameStudioProjectError(
          "UNSAFE_SYMLINK",
          `Project contains an unsupported authored symbolic link: ${absolute}`,
          absolute,
        );
      }
      if (this.#platform === "win32") {
        const canonical = await realpath(absolute);
        assertWithinProject(this.root, canonical, this.#platform);
        if (!this.pathsMatch(canonical, absolute)) {
          throw new GameStudioProjectError(
            "STALE_PROJECT",
            "An authored project resource changed during collection",
            absolute,
          );
        }
        absolute = canonical;
        relative = this.canonicalRelativePath(projectRelativePath(this.root, canonical, this.#platform));
      }
      if (entry.isDirectory()) {
        const descendants = new Map();
        await this.walk(absolute, descendants);
        if (this.#drop(relative, (existing) => descendants.has(existing), changedPaths)) semanticChange = true;
        for (const indexed of descendants.values()) {
          const previous = this.files.get(indexed.relativePath);
          if (previous?.sha256 === indexed.sha256) continue;
          this.#set(indexed.relativePath, indexed);
          if (isPublicProjectRevisionPath(indexed.relativePath, descriptorRelative))
            this.tree.upsert(indexed.relativePath, indexed.sha256);
          if (indexed.relativePath.startsWith("plugins/")) semanticChange = true;
          this.#counters.changedPaths += 1;
          changedPaths.add(indexed.relativePath);
        }
        continue;
      }
      if (this.#drop(relative, (existing) => existing === relative && entry.isFile(), changedPaths))
        semanticChange = true;
      if (!entry.isFile()) continue;
      const previous = this.files.get(relative);
      if (
        previous &&
        previous.identity.dev === entry.dev &&
        previous.identity.ino === entry.ino &&
        previous.identity.size === entry.size &&
        previous.identity.mtimeNs === entry.mtimeNs &&
        previous.identity.ctimeNs === entry.ctimeNs
      ) {
        const canonical = await realpath(absolute);
        assertWithinProject(this.root, canonical, this.#platform);
        if (!this.pathsMatch(canonical, absolute)) {
          throw new GameStudioProjectError(
            "STALE_PROJECT",
            "An authored project resource changed during collection",
            absolute,
          );
        }
        continue;
      }
      const indexed = await this.readFile(absolute);
      if (previous?.sha256 === indexed.sha256) {
        this.#set(relative, indexed);
        continue;
      }
      this.#set(relative, indexed);
      if (isPublicProjectRevisionPath(relative, descriptorRelative)) this.tree.upsert(relative, indexed.sha256);
      if (relative.startsWith("plugins/")) semanticChange = true;
      this.#counters.changedPaths += 1;
      changedPaths.add(relative);
    }
    return { changedPaths: [...changedPaths], semanticChange };
  }
  /**
   * Drop the indexed files at `relative` and below it that `keep` does not name: a changed path that is now gone, a
   * file or another folder leaves nothing of what was there before. Returns whether a plugin file went.
   */
  #drop(relative, keep, changedPaths) {
    const descriptorRelative = path.basename(this.projectPath);
    let pluginChanged = false;
    for (const existing of [...this.files.keys()]) {
      if ((existing !== relative && !existing.startsWith(`${relative}/`)) || keep(existing)) continue;
      this.#delete(existing);
      if (isPublicProjectRevisionPath(existing, descriptorRelative)) this.tree.remove(existing);
      if (existing.startsWith("plugins/")) pluginChanged = true;
      this.#counters.changedPaths += 1;
      changedPaths.add(existing);
    }
    return pluginChanged;
  }
}
