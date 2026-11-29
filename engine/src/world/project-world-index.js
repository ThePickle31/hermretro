import { lstat, realpath } from "node:fs/promises";
import path from "node:path";
import { PROJECT_REVISION_ALGORITHM } from "../project/project-access.js";
import { assertWithinProject, projectRelativePath } from "../project/project-files.js";
import { inspectProjectSnapshot } from "../project/project-snapshot.js";
import { discoverProject } from "../project/project.js";
import { materializeResource } from "../project/inventory.js";
import { watchProjectTree } from "../project/project-tree-watcher.js";
import { buildWorldScriptGraph } from "./world-script-graph.js";
import { observeReviewedCompiler } from "../build/reviewed-compiler.js";
import { REVIEWED_CUSTOM_EVENTS } from "./custom-event-dependencies.js";
import { isObject } from "../shared/values.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { inventoryProjectSnapshot } from "../project/project-inventory-pages.js";
import { ProjectFileCensus } from "./project-file-census.js";
import {
  ASSET_EXTENSIONS,
  buildIndexedInventory,
  detachedSnapshot,
  findAsset,
  health,
  replaceChangedOwners,
  resourceMaps,
  sceneSelection,
} from "./indexed-inventory.js";
import { WorldReferenceMaps, graphKey } from "./world-reference-maps.js";
const MAXIMUM_DIRTY_PATHS = 2_048;
const WATCH_RETRY_MS = 1_000;
const MAXIMUM_WATCH_RETRY_MS = 60_000;
const EMPTY_COVERAGE = { complete: true, limitations: [] };
/** One selected project's world index: its files (a ProjectFileCensus), kept fresh by a watcher and by the paths
 * tools report writing, and the inventory, snapshot, script graph and lookups published from them. */
export class ProjectWorldIndex {
  projectPath;
  projectRoot;
  selectionGeneration;
  revisionAlgorithm = PROJECT_REVISION_ALGORITHM;
  indexGeneration = 0;
  semanticGeneration = 0;
  revision = "";
  coverage = EMPTY_COVERAGE;
  #requestedPath;
  #watcherFactory;
  #platform;
  #reviewedCustomEvents;
  #toolchainRoot;
  #compilerObservation;
  #compilerRefresh;
  #state = "initializing";
  #watcher;
  #watchFailures = 0;
  #watchRetryAt = 0;
  #rootIdentity;
  #bootstrap;
  #refresh;
  #degraded = false;
  #inAuthoritativeRebuild = false;
  #discovery;
  #inventory;
  #snapshot;
  #detachedSnapshot;
  #graph;
  #census;
  #maps = resourceMaps();
  #references = new WorldReferenceMaps();
  #counters = {
    fullInventoryBuilds: 0,
    fullHashPasses: 0,
    authoredFileReads: 0,
    authoredBytesRead: 0,
    directoryReads: 0,
    resourceParses: 0,
    cacheHits: 0,
    dirtyEvents: 0,
    changedPaths: 0,
    fallbackFullRebuilds: 0,
  };
  constructor(projectPath, selectionGeneration = 0, options = {}) {
    this.#requestedPath = path.resolve(projectPath);
    this.#watcherFactory = options.watcherFactory ?? watchProjectTree;
    this.#platform = options.platform ?? process.platform;
    this.#reviewedCustomEvents = options.reviewedCustomEvents ?? REVIEWED_CUSTOM_EVENTS;
    this.#toolchainRoot = options.toolchainRoot;
    this.projectPath = this.#requestedPath;
    this.projectRoot = this.#requestedPath.toLowerCase().endsWith(".gbsproj")
      ? path.dirname(this.#requestedPath)
      : this.#requestedPath;
    this.selectionGeneration = selectionGeneration;
    this.#census = new ProjectFileCensus(this.projectRoot, this.projectPath, this.#platform, this.#counters);
  }
  async ensureFresh() {
    if (this.#state === "disposed")
      throw new GameStudioProjectError("STALE_PROJECT", "The selected project index was disposed");
    if (!this.#bootstrap) {
      this.#bootstrap = this.#initialize().catch((error) => {
        this.#bootstrap = undefined;
        this.#watcher?.close();
        this.#watcher = undefined;
        throw error;
      });
    }
    await this.#bootstrap;
    if (await this.#rootReplaced()) this.invalidate("The project folder was moved or replaced");
    if (this.#degraded || this.#state === "invalidated") {
      await this.strongRefresh();
    } else if (this.#census.dirty.size > 0) {
      await this.#refreshDirty();
    } else {
      this.#counters.cacheHits += 1;
      await this.#refreshCompiler();
    }
  }
  async strongRefresh() {
    if (!this.#bootstrap) {
      await this.ensureFresh();
      return;
    }
    await this.#bootstrap;
    if (this.#refresh) {
      await this.#refresh;
      return;
    }
    const pending = this.#rebuild(true);
    this.#refresh = pending;
    try {
      await pending;
    } catch (error) {
      this.invalidate("The authoritative authored refresh failed");
      throw error;
    } finally {
      this.#refresh = undefined;
    }
  }
  projectInspection() {
    this.#hit();
    return inspectProjectSnapshot(this.#requiredSnapshot());
  }
  normalizedInventory(options = {}) {
    this.#hit();
    const snapshot = this.#requiredSnapshot();
    const selected =
      options.sceneId && options.layout !== "legacy" ? sceneSelection(snapshot, this.#maps, options) : snapshot;
    const result = inventoryProjectSnapshot(selected, options);
    if (!("revision" in result)) {
      throw new GameStudioProjectError("INVALID_INPUT", "Use explicit legacyInventory for full legacy layout");
    }
    return result;
  }
  async snapshot() {
    this.#hit();
    if (this.#detachedSnapshot?.revision === this.revision) return this.#detachedSnapshot;
    this.#detachedSnapshot = detachedSnapshot(this.#requiredSnapshot());
    return this.#detachedSnapshot;
  }
  async legacyInventory() {
    this.#hit();
    return this.#requiredInventory();
  }
  settings() {
    this.#hit();
    return this.#requiredInventory().settings;
  }
  authoredFile(relativePath) {
    this.#hit();
    return this.#census.files.get(this.#census.canonicalRelativePath(relativePath));
  }
  sceneForResource(resourcePath) {
    this.#hit();
    const sceneId = this.#maps.sceneIdsByResource.get(resourcePath);
    return sceneId ? this.#requiredSnapshot().scenesById.get(sceneId) : undefined;
  }
  scene(sceneId) {
    this.#hit();
    return this.#requiredSnapshot().scenesById.get(sceneId);
  }
  actor(sceneId, actorId) {
    this.#hit();
    return this.#maps.actors.get(`${sceneId}\u0000${actorId}`);
  }
  trigger(sceneId, triggerId) {
    this.#hit();
    return this.#maps.triggers.get(`${sceneId}\u0000${triggerId}`);
  }
  asset(query) {
    this.#hit();
    return findAsset(this.#maps, query);
  }
  variable(variableId) {
    this.#hit();
    return this.#requiredSnapshot().variablesById.get(variableId);
  }
  palette(paletteId) {
    this.#hit();
    return this.#requiredSnapshot().palettesById.get(paletteId);
  }
  resource(identity) {
    this.#hit();
    const snapshot = this.#requiredSnapshot();
    switch (identity.type) {
      case "scene":
        return snapshot.scenesById.get(identity.id);
      case "actor":
        return identity.sceneId
          ? this.#maps.actors.get(`${identity.sceneId}\u0000${identity.id}`)
          : snapshot.actorsById.get(identity.id);
      case "trigger":
        return identity.sceneId
          ? this.#maps.triggers.get(`${identity.sceneId}\u0000${identity.id}`)
          : snapshot.triggersById.get(identity.id);
      case "asset":
        return snapshot.assetsById.get(identity.id);
      case "palette":
        return snapshot.palettesById.get(identity.id);
      case "variable":
        return snapshot.variablesById.get(identity.id);
      default:
        return undefined;
    }
  }
  resourcesByKind(kind) {
    this.#hit();
    return this.#maps.kind.get(kind) ?? [];
  }
  resourcesByScene(sceneId) {
    this.#hit();
    const scene = this.#requiredSnapshot().scenesById.get(sceneId);
    return scene ? [scene, ...scene.actors, ...scene.triggers] : [];
  }
  assetUsers(assetId) {
    return this.effectiveReferences({ type: "asset", id: assetId });
  }
  effectiveReferences(target) {
    this.#hit();
    const refs = this.#references.incoming.get(graphKey(target)) ?? [];
    return target.sceneId ? refs.filter((item) => item.target.sceneId === target.sceneId) : refs;
  }
  effectiveOutgoingReferences(owner) {
    this.#hit();
    const refs = this.#references.outgoing.get(graphKey(owner)) ?? [];
    return owner.sceneId ? refs.filter((item) => item.owner.sceneId === owner.sceneId) : refs;
  }
  structuralReferences(target) {
    this.#hit();
    const refs = this.#references.structural.get(graphKey(target)) ?? [];
    return target.sceneId ? refs.filter((item) => item.target.sceneId === target.sceneId) : refs;
  }
  async noteCommittedPaths(paths) {
    await this.ensureFresh();
    for (const candidate of paths) {
      assertWithinProject(this.projectRoot, candidate, this.#platform);
      const platformCandidate = this.#platform === "win32" ? candidate.replace(/\\/g, path.sep) : candidate;
      const absolute = path.isAbsolute(platformCandidate)
        ? platformCandidate
        : path.join(this.projectRoot, platformCandidate);
      assertWithinProject(this.projectRoot, absolute, this.#platform);
      const relative = this.#census.canonicalRelativePath(
        projectRelativePath(this.projectRoot, absolute, this.#platform),
      );
      if (this.#census.isObserved(relative)) this.#census.dirty.add(relative);
    }
    if (this.#census.dirty.size > 0) await this.#refreshDirty();
  }
  invalidate(_reason) {
    if (this.#state !== "disposed") {
      this.#state = "invalidated";
      this.#degraded = true;
    }
  }
  stats() {
    return {
      state: this.#state,
      selectionGeneration: this.selectionGeneration,
      indexGeneration: this.indexGeneration,
      semanticGeneration: this.semanticGeneration,
      ...this.#counters,
    };
  }
  dispose() {
    this.#state = "disposed";
    this.#census.dirty.clear();
    this.#watcher?.close();
    this.#watcher = undefined;
  }
  #hit() {
    this.#counters.cacheHits += 1;
  }
  #requiredInventory() {
    if (!this.#inventory)
      throw new GameStudioProjectError("STALE_PROJECT", "The project world index has not been initialized");
    return this.#inventory;
  }
  #requiredSnapshot() {
    if (!this.#snapshot)
      throw new GameStudioProjectError("STALE_PROJECT", "The project world index has not been initialized");
    return this.#snapshot;
  }
  async #initialize() {
    let discovery = await discoverProject(this.#requestedPath);
    this.projectRoot = discovery.projectRoot;
    if (this.#platform === "win32") {
      const canonicalDescriptor = await realpath(discovery.projectPath);
      assertWithinProject(this.projectRoot, canonicalDescriptor, this.#platform);
      if (!this.#census.pathsMatch(canonicalDescriptor, discovery.projectPath)) {
        throw new GameStudioProjectError(
          "STALE_PROJECT",
          "The selected native game project descriptor changed during collection",
          discovery.projectPath,
        );
      }
      discovery = { ...discovery, projectPath: canonicalDescriptor };
    }
    this.#discovery = discovery;
    this.projectPath = discovery.projectPath;
    this.#census.root = this.projectRoot;
    this.#census.projectPath = this.projectPath;
    await this.#rebuild(false);
    if (this.#census.dirty.size > 0) await this.#applyDirty([...this.#census.dirty]);
  }
  /** Start the project watch, or after a failed one wait (doubling from 1 s to 1 min) before trying again. */
  #startWatcher() {
    if (Date.now() < this.#watchRetryAt) return;
    try {
      const watcher = this.#watcherFactory(
        this.projectRoot,
        { recursive: true, persistent: false },
        (_event, filename) => {
          if (this.#state === "disposed") return;
          if (!filename) {
            this.#degraded = true;
            this.#state = "invalidated";
            return;
          }
          const relative = this.#census.canonicalRelativePath(filename.toString());
          if (!this.#census.isObserved(relative)) return;
          this.#counters.dirtyEvents += 1;
          this.#census.dirty.add(relative);
          if (this.#census.dirty.size > MAXIMUM_DIRTY_PATHS) {
            this.#degraded = true;
            this.#state = "invalidated";
          } else if (this.#state === "ready") this.#state = "dirty";
        },
      );
      this.#watcher = watcher;
      watcher.on("error", () => {
        watcher.close();
        if (this.#watcher === watcher) this.#watcher = undefined;
        if (this.#state !== "disposed") {
          this.#watchFailed();
          this.#state = "invalidated";
        }
      });
    } catch {
      this.#watchFailed();
    }
  }
  #watchFailed() {
    this.#degraded = true;
    this.#watchFailures += 1;
    this.#watchRetryAt = Date.now() + Math.min(WATCH_RETRY_MS * 2 ** (this.#watchFailures - 1), MAXIMUM_WATCH_RETRY_MS);
  }
  /** Whether the project folder is no longer the folder the last full read found (moved, removed or replaced). */
  async #rootReplaced() {
    if (!this.#rootIdentity || this.#state === "disposed") return false;
    const current = await lstat(this.projectRoot, { bigint: true }).catch(() => undefined);
    return current?.dev !== this.#rootIdentity.dev || current?.ino !== this.#rootIdentity.ino;
  }
  async #rebuild(fallback) {
    const discovery = this.#discovery;
    if (!discovery) throw new GameStudioProjectError("STALE_PROJECT", "The project selection is unavailable");
    const root = await realpath(this.projectRoot);
    if (!this.#census.pathsMatch(root, this.projectRoot)) {
      throw new GameStudioProjectError("STALE_PROJECT", "The selected project root changed", root);
    }
    const descriptor = await realpath(this.projectPath);
    if (!this.#census.pathsMatch(descriptor, this.projectPath)) {
      throw new GameStudioProjectError("STALE_PROJECT", "The selected project descriptor changed", descriptor);
    }
    const rootIdentity = await lstat(root, { bigint: true });
    if (
      this.#rootIdentity &&
      (rootIdentity.dev !== this.#rootIdentity.dev || rootIdentity.ino !== this.#rootIdentity.ino)
    ) {
      this.#watcher?.close();
      this.#watcher = undefined;
    }
    this.#rootIdentity = { dev: rootIdentity.dev, ino: rootIdentity.ino };
    if (!this.#watcher && this.#state !== "disposed") this.#startWatcher();
    const pluginsChanged = await this.#census.readAll(root, descriptor);
    this.#counters.fullHashPasses += 1;
    this.#counters.fullInventoryBuilds += 1;
    if (fallback) this.#counters.fallbackFullRebuilds += 1;
    if (this.semanticGeneration === 0 || pluginsChanged) this.semanticGeneration += 1;
    this.#inAuthoritativeRebuild = true;
    try {
      await this.#publish();
    } finally {
      this.#inAuthoritativeRebuild = false;
    }
    // An editor can save while the cold census or verification is underway. Do
    // not discard those watcher events: reconcile them against their final
    // authored bytes before advertising a coherent generation.
    if (this.#census.dirty.size > 0) await this.#applyDirty([...this.#census.dirty]);
    // A completed authoritative scan already reconciles a watcher that failed
    // during that same scan. Retain its unavailability separately: callers can
    // explicitly request another strong verification without duplicating the
    // cold census or turning every cache hit into a project-wide scan.
    this.#degraded = !this.#watcher;
    if (this.#watcher) this.#watchFailures = 0;
    this.#state = this.#degraded ? "invalidated" : "ready";
  }
  async #refreshDirty() {
    if (this.#refresh) {
      await this.#refresh;
      return;
    }
    const dirty = [...this.#census.dirty];
    this.#census.dirty.clear();
    const pending = this.#applyDirty(dirty);
    this.#refresh = pending;
    try {
      await pending;
    } catch (error) {
      this.invalidate("The authored project changed ambiguously");
      throw error;
    } finally {
      this.#refresh = undefined;
    }
  }
  async #applyDirty(dirty) {
    const { changedPaths, semanticChange } = await this.#census.apply(dirty);
    if (semanticChange) this.semanticGeneration += 1;
    if (changedPaths.length > 0) await this.#publish(changedPaths);
    this.#state = "ready";
  }
  async #publish(changedPaths = []) {
    const discovery = this.#discovery;
    if (!discovery) throw new GameStudioProjectError("STALE_PROJECT", "The project selection is unavailable");
    const descriptorFile = this.#census.files.get(path.basename(this.projectPath));
    if (!descriptorFile?.json)
      throw new GameStudioProjectError("STALE_PROJECT", "The selected project descriptor is unavailable");
    const descriptor = descriptorFile.json;
    const format = Array.isArray(descriptor.scenes) ? "legacy" : "distributed";
    const currentDiscovery = {
      projectPath: this.projectPath,
      projectRoot: this.projectRoot,
      descriptor,
      version: typeof descriptor._version === "string" ? descriptor._version : null,
      format,
    };
    this.#discovery = currentDiscovery;
    if (await this.#publishChangedOwners(currentDiscovery, changedPaths)) return;
    if (changedPaths.length > 0 && !this.#inAuthoritativeRebuild) {
      this.#counters.fullInventoryBuilds += 1;
    }
    const inventory = buildIndexedInventory(this.#census.files, currentDiscovery, path.basename(this.projectPath));
    const variablesFile = format === "legacy" ? descriptorFile : this.#census.files.get("project/variables.gbsres");
    const entries = variablesFile?.json?.variables;
    const variables = (Array.isArray(entries) ? entries : [])
      .filter(isObject)
      .map((item) => materializeResource(item, variablesFile?.relativePath ?? "project/variables.gbsres"));
    const map = (values) => new Map(values.filter((item) => item.id).map((item) => [item.id, item]));
    this.revision = this.#census.tree.revision();
    this.#inventory = inventory;
    this.#snapshot = {
      projectPath: this.projectPath,
      projectRoot: this.projectRoot,
      revision: this.revision,
      revisionAlgorithm: PROJECT_REVISION_ALGORITHM,
      selectionGeneration: this.selectionGeneration,
      descriptor,
      settings: inventory.settings,
      scenesById: map(inventory.scenes),
      actorsById: map(inventory.actors),
      triggersById: map(inventory.triggers),
      assetsById: map(inventory.assets),
      palettesById: map(inventory.palettes),
      variablesById: map(variables),
      diagnostics: inventory.diagnostics,
      counts: { ...inventory.counts, variables: variables.length },
      health: health(inventory.diagnostics),
      inventory,
    };
    this.#maps = resourceMaps(inventory, variables);
    await this.#publishGraph(inventory, changedPaths);
    this.indexGeneration += 1;
  }
  async #publishChangedOwners(discovery, changedPaths) {
    const inventory = this.#inventory;
    const previousSnapshot = this.#snapshot;
    if (!inventory || !previousSnapshot || discovery.format !== "distributed" || changedPaths.length === 0)
      return false;
    // Opaque project/assets files can be reviewed helper inputs. Their warm
    // updates must publish coverage and semantic freshness, not only revision.
    if (
      !this.#reviewedCustomEvents.needsDependencyRefresh(this.#census.files, changedPaths) &&
      changedPaths.every((relative) => {
        const file = this.#census.files.get(relative);
        return file
          ? file.category === "other"
          : !relative.endsWith(".gbsres") && !ASSET_EXTENSIONS.has(path.extname(relative).toLowerCase());
      })
    ) {
      this.revision = this.#census.tree.revision();
      this.#snapshot = { ...previousSnapshot, revision: this.revision };
      this.indexGeneration += 1;
      return true;
    }
    const diagnostics = replaceChangedOwners(inventory, previousSnapshot, this.#census.files, this.#maps, changedPaths);
    if (!diagnostics) return false;
    this.revision = this.#census.tree.revision();
    this.#snapshot = {
      ...previousSnapshot,
      revision: this.revision,
      diagnostics,
      health: health(diagnostics),
      inventory,
    };
    await this.#publishGraph(inventory, changedPaths);
    this.indexGeneration += 1;
    return true;
  }
  async #observeCompiler() {
    const profiles = this.#reviewedCustomEvents.activeCompilerProfiles(this.#census.files);
    return profiles.length
      ? observeReviewedCompiler(
          this.projectRoot,
          profiles,
          this.#toolchainRoot,
          this.#reviewedCustomEvents.activeCompilerDependencies(this.#census.files),
        )
      : undefined;
  }
  async #refreshCompiler() {
    if (!this.#reviewedCustomEvents.activeCompilerProfiles(this.#census.files).length) return;
    if (this.#compilerRefresh) return this.#compilerRefresh;
    const pending = (async () => {
      const next = await this.#observeCompiler();
      if (next?.fingerprint === this.#compilerObservation?.fingerprint) return;
      if (this.#state === "disposed" || !this.#inventory)
        throw new GameStudioProjectError("STALE_PROJECT", "The selected project index is unavailable");
      await this.#publishGraph(this.#inventory, [], next);
      this.indexGeneration += 1;
    })();
    this.#compilerRefresh = pending;
    try {
      await pending;
    } finally {
      this.#compilerRefresh = undefined;
    }
  }
  async #publishGraph(inventory, changedPaths, compiler) {
    this.#compilerObservation = compiler ?? (await this.#observeCompiler());
    const previousGraph = this.#graph;
    this.#graph = await buildWorldScriptGraph(this.projectRoot, {
      inventory,
      filesByPath: this.#census.files,
      changedPaths,
      reviewedCustomEvents: this.#reviewedCustomEvents,
      ...(this.#compilerObservation ? { reviewedCompiler: this.#compilerObservation } : {}),
      ...(previousGraph ? { previousGraph } : {}),
    });
    if (previousGraph && previousGraph.customEventFingerprint !== this.#graph.customEventFingerprint) {
      // Required definitions can be public resources as well as plugin files.
      // Their semantic binding changes even when the handler bytes do not.
      this.semanticGeneration += 1;
    }
    this.coverage = this.#graph.coverage;
    if (
      !this.#reviewedCustomEvents.needsDependencyRefresh(this.#census.files, changedPaths) &&
      previousGraph &&
      changedPaths.length > 0 &&
      changedPaths.every((relative) => {
        const file = this.#census.files.get(relative);
        return file?.category === "actor" || file?.category === "trigger";
      })
    ) {
      this.#references.replaceOwners(this.#graph, changedPaths);
      return;
    }
    this.#references.rebuild(this.#graph);
  }
}
