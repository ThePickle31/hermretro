// A successful debug build's view of the running game in its authored terms (SourceDebugContext): the build's
// captured artifacts checked, then inspect() answering which scene, actors, variables and collisions the game is at.
import { realpath } from "node:fs/promises";
import path from "node:path";
import {
  authenticatedSourceBuild,
  captureBuildSourceProvenance,
  sameBuildSourceProvenance,
} from "../build/build-provenance.js";
import {
  createDebugManifest,
  DebugSymbolsError,
  decodeCurrentScene,
  parseGlobalsDefinitions,
  parseNoiDefinitions,
  validateDebugManifest,
} from "./debug-symbols.js";
import { PROJECT_RESPONSE_LIMITS } from "../project/project-access.js";
import { loadProjectSnapshot } from "../project/project-snapshot.js";
import { worldDependencies } from "../world/world-queries.js";
import { fail } from "./source-debug-error.js";
import { samePath, authenticatedFile } from "./source-debug-artifacts.js";
import {
  WRAM_BASE,
  WRAM_BANKED_BASE,
  LIVE_ACTOR_BYTES,
  LIVE_ACTOR_SLOTS,
  LIVE_SCENE_ACTORS,
  LIVE_SYMBOLS,
  LIVE_PLATFORM_SYMBOLS,
  liveActor,
  livePlayer,
  liveScripts,
  liveStateMapping,
} from "./live-state.js";
import {
  MAX_SOURCE_DEBUG_VARIABLES,
  MAX_SOURCE_DEBUG_REFERENCES,
  validSelector,
  variableSummary,
  sourceScene,
  collisionRegion,
  readWramRanges,
  authoredActorsSelected,
  actorIdentity,
  actorElsewhere,
  variableLabel,
  boundedList,
  lowerCase,
  shortVariableSymbol,
} from "./source-debug-queries.js";
const SCENE_SYMBOL = /^scene_[A-Za-z0-9_]+$/;
const VARIABLE_SYMBOL = /^var_[A-Za-z0-9_]+$/;
export class SourceDebugContext {
  identity;
  projectPath;
  #receipt;
  #snapshot;
  #manifest;
  #variables;
  #unavailable;
  #limitations;
  #access;
  #live;
  constructor(receipt, snapshot, manifest, unavailable, limitations, access, live) {
    this.#receipt = receipt;
    this.#snapshot = snapshot;
    this.#manifest = manifest;
    this.#variables = new Map((manifest.variables ?? []).map((variable) => [variable.variableId, variable]));
    this.#unavailable = unavailable;
    this.#limitations = limitations;
    this.#access = access;
    this.#live = live;
    this.projectPath = receipt.source.projectPath;
    this.identity = Object.freeze({
      romSha256: manifest.romSha256,
      projectRevision: manifest.projectRevision,
      sourceFingerprint: receipt.source.sourceFingerprint,
      compilerSha256: receipt.source.compilerSha256,
      engineAbiVersion: manifest.engineAbiVersion,
    });
  }
  static async create(options) {
    const receipt = authenticatedSourceBuild(options.build);
    if (!receipt)
      fail(
        "SOURCE_DEBUG_UNAVAILABLE",
        "Source debugging requires a successful official captureDebugArtifacts build retained by this MCP session. A supplied ROM or copied manifest is ROM-only.",
      );
    if (!receipt.abi)
      fail(
        "SOURCE_DEBUG_ABI_UNSUPPORTED",
        receipt.artifacts.sourceDebugUnavailableReason ??
          "The same-build engine layout is unsupported for source debugging.",
      );
    if (
      options.projectPath &&
      !samePath(
        await realpath(path.resolve(path.dirname(receipt.source.projectPath), options.projectPath)),
        receipt.source.projectPath,
      )
    ) {
      fail("SOURCE_DEBUG_PROJECT_MISMATCH", "The captured build belongs to a different selected project.");
    }
    if (options.access) {
      if (!samePath(options.access.projectPath, receipt.source.projectPath))
        fail("SOURCE_DEBUG_PROJECT_MISMATCH", "The selected world index belongs to a different project.");
      await options.access.strongRefresh();
    }
    const snapshot = await loadProjectSnapshot(receipt.source.projectPath, {}, options.access);
    if (
      snapshot.inventory.scenes.length !== snapshot.scenesById.size ||
      snapshot.counts.variables !== snapshot.variablesById.size
    ) {
      fail(
        "SOURCE_DEBUG_SYMBOLS_UNAVAILABLE",
        "Authored scenes or global variables have missing or duplicate IDs; source-debug mappings would be ambiguous.",
      );
    }
    const current = await captureBuildSourceProvenance(receipt.source.projectPath, receipt.compilerPath);
    if (snapshot.revision !== receipt.source.projectRevision || !sameBuildSourceProvenance(receipt.source, current)) {
      fail(
        "SOURCE_DEBUG_STALE_SOURCE",
        "Authored sources or project plugins changed after this build. Rebuild before enabling source-aware debugging.",
      );
    }
    const root = path.dirname(receipt.source.projectPath);
    const [rom, noi, globals] = await Promise.all([
      authenticatedFile(root, receipt.outputPath, receipt.artifacts.romSha256),
      authenticatedFile(root, receipt.artifacts.noiPath, receipt.artifacts.noiSha256),
      authenticatedFile(root, receipt.artifacts.globalsPath, receipt.artifacts.globalsSha256),
    ]);
    const definitions = parseNoiDefinitions(noi.toString("utf8"));
    const globalDefinitions = parseGlobalsDefinitions(globals.toString("utf8"));
    const scenes = [];
    let unavailableScenes = 0;
    for (const scene of snapshot.scenesById.values()) {
      if (
        typeof scene.symbol !== "string" ||
        !SCENE_SYMBOL.test(scene.symbol) ||
        !definitions.has(`_${scene.symbol}`) ||
        !definitions.has(`___bank_${scene.symbol}`)
      ) {
        unavailableScenes++;
        continue;
      }
      scenes.push({ id: scene.id, symbol: scene.symbol });
    }
    if (scenes.length === 0)
      fail("SOURCE_DEBUG_SYMBOLS_UNAVAILABLE", "No exact authored scene symbols occur in this build's linker sidecar.");
    const variables = [];
    const unavailable = [];
    for (const variable of snapshot.variablesById.values()) {
      if (typeof variable.symbol !== "string" || !VARIABLE_SYMBOL.test(variable.symbol)) {
        unavailable.push(variableSummary(variable, "No supported exact authored variable symbol."));
      } else if (!globalDefinitions.has(variable.symbol.toUpperCase())) {
        unavailable.push(
          variableSummary(variable, "Not allocated in this build's globals.i; it may be unused or optimized out."),
        );
      } else variables.push({ id: variable.id, symbol: variable.symbol });
    }
    const engineAbiVersion = `${receipt.abi.layout}:${receipt.abi.sha256}`;
    const manifest = createDebugManifest({
      rom,
      noi: noi.toString("utf8"),
      globals: globals.toString("utf8"),
      scenes,
      variables,
      projectRevision: receipt.source.projectRevision,
      engineAbiVersion,
      globalHeapWords: receipt.globalHeapWords,
    });
    validateDebugManifest(manifest, rom, {
      projectRevision: receipt.source.projectRevision,
      engineAbiVersion,
      globalHeapWords: receipt.globalHeapWords,
    });
    const limitations = [
      "Authored collision grids and event references describe source, not the currently executing VM instruction or dynamically modified collision state.",
    ];
    if (unavailableScenes)
      limitations.push(`${unavailableScenes} authored scene(s) have no exact compiled mapping in this build.`);
    if (!options.access) limitations.push("Authored event links require the selected project's existing world index.");
    return new SourceDebugContext(
      receipt,
      snapshot,
      manifest,
      unavailable,
      limitations,
      options.access,
      liveStateMapping(receipt, snapshot, definitions, rom, scenes),
    );
  }
  async #validateSource() {
    let current;
    try {
      current = await captureBuildSourceProvenance(this.projectPath, this.#receipt.compilerPath);
    } catch {
      fail(
        "SOURCE_DEBUG_STALE_SOURCE",
        "The source or compiler identity is no longer readable. Rebuild before using source-aware debugging.",
      );
    }
    if (!sameBuildSourceProvenance(this.#receipt.source, current)) {
      fail(
        "SOURCE_DEBUG_STALE_SOURCE",
        "Authored sources, project plugins, or the compiler changed after this build. Rebuild before using source-aware debugging.",
      );
    }
  }
  /** Called when source mode is explicitly enabled for a worker-authenticated ROM. */
  async assertCompatibleRom(romSha256) {
    if (typeof romSha256 !== "string" || romSha256 !== this.identity.romSha256) {
      fail(
        "SOURCE_DEBUG_ROM_MISMATCH",
        "The running emulator does not contain the exact ROM bytes from this source-debug build.",
      );
    }
    await this.#validateSource();
    const root = path.dirname(this.projectPath);
    await Promise.all([
      authenticatedFile(root, this.#receipt.outputPath, this.#receipt.artifacts.romSha256),
      authenticatedFile(root, this.#receipt.artifacts.noiPath, this.#receipt.artifacts.noiSha256),
      authenticatedFile(root, this.#receipt.artifacts.globalsPath, this.#receipt.artifacts.globalsSha256),
    ]);
  }
  #selectedVariables(query) {
    const ids = query.variableIds ?? [];
    const names = query.variableNames ?? [];
    if (
      !Array.isArray(ids) ||
      !Array.isArray(names) ||
      ids.length + names.length > MAX_SOURCE_DEBUG_VARIABLES ||
      [...ids, ...names].some((value) => !validSelector(value))
    ) {
      fail(
        "SOURCE_DEBUG_INVALID_QUERY",
        `Select at most ${MAX_SOURCE_DEBUG_VARIABLES} variables by bounded ID, name or symbol.`,
      );
    }
    if (query.variableIds === undefined && query.variableNames === undefined) {
      const available = [...this.#variables.keys()];
      return {
        ids: available.slice(0, MAX_SOURCE_DEBUG_VARIABLES),
        truncated: available.length > MAX_SOURCE_DEBUG_VARIABLES,
      };
    }
    const selected = new Set(ids);
    for (const name of names) {
      const matches = this.#variablesNamed(name);
      if (matches.length > 1)
        fail(
          "SOURCE_DEBUG_VARIABLE_UNAVAILABLE",
          `Variable name ${JSON.stringify(name)} is ambiguous; select one by ID: ${boundedList(matches.map(variableLabel))}.`,
        );
      if (matches.length === 0)
        fail(
          "SOURCE_DEBUG_VARIABLE_UNAVAILABLE",
          `No authored variable is named ${JSON.stringify(name)}. Authored variables: ${this.#authoredVariables()}.`,
        );
      selected.add(matches[0].id);
    }
    for (const id of selected) {
      if (!this.#variables.has(id)) {
        const unavailable = this.#unavailable.find((variable) => variable.id === id);
        fail(
          "SOURCE_DEBUG_VARIABLE_UNAVAILABLE",
          unavailable
            ? `${unavailable.name || id}: ${unavailable.reason}`
            : `No authored global variable with ID ${JSON.stringify(id)} exists in this build. Authored variables: ${this.#authoredVariables()}.`,
        );
      }
    }
    return { ids: [...selected], truncated: false };
  }
  #variablesNamed(selector) {
    const variables = [...this.#snapshot.variablesById.values()];
    const folded = selector.toLowerCase();
    const tiers = [
      (variable) => variable.name === selector || variable.symbol === selector,
      (variable) => lowerCase(variable.name) === folded || lowerCase(variable.symbol) === folded,
      (variable) => shortVariableSymbol(variable.symbol) === shortVariableSymbol(selector),
    ];
    for (const matches of tiers) {
      const found = variables.filter(matches);
      if (found.length > 0) return found;
    }
    return [];
  }
  /** What a step's watch reads (step-watch.js): the scene pointer and where each scene is, the variables selected as
   *  emulator_debug selects them (by ID, name or symbol), and the live symbols, or why this build has none. */
  watchSymbols() {
    return {
      sceneAddress: this.#manifest.currentSceneAddress,
      scenes: this.#manifest.scenes.map(({ sceneId, sceneSymbol: symbol, bank, address }) => ({
        name: this.#snapshot.scenesById.get(sceneId)?.name,
        symbol,
        bank,
        address,
      })),
      variable: (selector) => {
        const query = this.#variables.has(selector) ? { variableIds: [selector] } : { variableNames: [selector] };
        const [id] = this.#selectedVariables(query).ids;
        const { name, symbol } = this.#snapshot.variablesById.get(id);
        return { name, symbol, address: this.#variables.get(id).address };
      },
      live: this.#live.reason === undefined ? this.#live.addresses : undefined,
      liveReason: this.#live.reason,
    };
  }
  #authoredVariables() {
    return boundedList([...this.#snapshot.variablesById.values()].map(variableLabel));
  }
  #liveActorSelection(query, sceneId) {
    if (query.actors === undefined || this.#live.reason !== undefined) return undefined;
    const mapping = this.#live.actorsByScene.get(sceneId);
    const unmapped =
      mapping === undefined || mapping.reason !== undefined
        ? (mapping?.reason ?? "The current scene has no compiled actor mapping in this build.")
        : undefined;
    if (unmapped !== undefined && (sceneId === undefined || query.actors === "all")) return { unavailable: unmapped };
    const ambiguous = mapping?.actors.filter((actor) => actor.ambiguous) ?? [];
    const ambiguity =
      ambiguous.length === 0
        ? undefined
        : `Actors ${boundedList(ambiguous.map(variableLabel))} share an _index, start position, direction and sprite, so their runtime slots cannot be told apart.`;
    if (query.actors === "all")
      return {
        sceneActors: mapping.actors.length,
        actors: mapping.actors.filter((actor) => !actor.ambiguous),
        ...(ambiguity ? { limitation: ambiguity } : {}),
      };
    const actors = query.actors.map((selector) =>
      this.#selectedActor(selector, sceneId, unmapped === undefined ? mapping : undefined, ambiguity),
    );
    return unmapped === undefined ? { sceneActors: mapping.actors.length, actors } : { unavailable: unmapped, actors };
  }
  /** Finds the actor in the authored project first, so one in another scene is reported even when the current scene's live slots are not mapped (mapping is then undefined). */
  #selectedActor(selector, sceneId, mapping, ambiguity) {
    const placed = authoredActorsSelected(this.#snapshot, selector);
    const here = placed.filter(({ scene }) => scene.id === sceneId);
    if (placed.length === 0) {
      const sceneActors = this.#snapshot.scenesById.get(sceneId)?.actors;
      const known = boundedList(
        (Array.isArray(sceneActors) ? sceneActors : []).map((actor) => variableLabel(actorIdentity(actor))),
      );
      fail(
        "SOURCE_DEBUG_ACTOR_UNAVAILABLE",
        `No scene has an actor ${JSON.stringify(selector)}. The current scene's actors: ${known}; the player is always reported.`,
      );
    }
    if (here.length === 0) return actorElsewhere(selector, placed);
    if (here.length > 1)
      fail(
        "SOURCE_DEBUG_ACTOR_UNAVAILABLE",
        `Actor name ${JSON.stringify(selector)} is ambiguous in the current scene; select one by ID: ${boundedList(here.map(({ actor }) => variableLabel(actorIdentity(actor))))}.`,
      );
    const authored = actorIdentity(here[0].actor);
    if (mapping === undefined) return authored;
    const mapped = mapping.actors.find((actor) => actor.id === authored.id);
    if (mapped === undefined)
      return {
        ...authored,
        unavailable: `not read live (only the current scene's first ${LIVE_SCENE_ACTORS} actors with a sprite are)`,
      };
    if (mapped.ambiguous) fail("SOURCE_DEBUG_ACTOR_UNAVAILABLE", ambiguity);
    return mapped;
  }
  #readLive(read, selection, sceneType) {
    const { addresses, rom } = this.#live;
    const scripts = liveScripts(read, addresses, rom);
    if (read(addresses.exceptionCode, 1)[0] !== 0 && read(addresses.firstContext, 2).readUInt16LE(0) === 0) {
      return {
        live: { sceneLoading: true, ...scripts },
        limitations: [
          "The scene is still loading, so the player and actors are withheld; step a few frames and retry.",
        ],
      };
    }
    const actorBytes = read(addresses.actors, LIVE_ACTOR_BYTES * LIVE_ACTOR_SLOTS);
    const player = livePlayer(read, this.#live, actorBytes, sceneType, scripts.scripts.locked);
    let unavailable = selection?.unavailable;
    if (
      selection !== undefined &&
      unavailable === undefined &&
      read(addresses.actorsLength, 1)[0] !== Math.min(selection.sceneActors + 1, LIVE_ACTOR_SLOTS)
    ) {
      unavailable = "The loaded actors do not match the current scene yet; step a few frames and retry.";
    }
    const reported =
      unavailable === undefined
        ? selection?.actors
        : selection.actors?.filter((actor) => actor.unavailable !== undefined);
    const actors =
      reported === undefined || (unavailable !== undefined && reported.length === 0)
        ? undefined
        : reported.map((actor) =>
            actor.unavailable !== undefined
              ? actor
              : { id: actor.id, name: actor.name, symbol: actor.symbol, ...liveActor(actorBytes, actor.slot) },
          );
    return {
      live: { sceneLoading: false, player, ...(actors ? { actors } : {}), ...scripts },
      limitations: [...(unavailable ? [unavailable] : []), ...(selection?.limitation ? [selection.limitation] : [])],
    };
  }
  async inspect(emulator, query = {}) {
    if (
      !query ||
      typeof query !== "object" ||
      (query.includeScene !== undefined && typeof query.includeScene !== "boolean")
    ) {
      fail("SOURCE_DEBUG_INVALID_QUERY", "Source debugging requires a bounded query.");
    }
    if (
      query.actors !== undefined &&
      query.actors !== "all" &&
      (!Array.isArray(query.actors) ||
        query.actors.length < 1 ||
        query.actors.length > LIVE_SCENE_ACTORS ||
        !query.actors.every(validSelector))
    ) {
      fail("SOURCE_DEBUG_INVALID_QUERY", `Select "all" actors or 1 to ${LIVE_SCENE_ACTORS} by name, ID or symbol.`);
    }
    const full = query.detail === "full";
    const referenceLimit = query.referenceLimit ?? (full ? 16 : 0);
    if (!Number.isInteger(referenceLimit) || referenceLimit < 0 || referenceLimit > MAX_SOURCE_DEBUG_REFERENCES) {
      fail("SOURCE_DEBUG_INVALID_QUERY", `referenceLimit must be between 0 and ${MAX_SOURCE_DEBUG_REFERENCES}.`);
    }
    const selected = this.#selectedVariables(query);
    const initial = await emulator.status();
    await this.assertCompatibleRom(initial.romSha256 ?? "");
    if (initial.paused !== true)
      fail("SOURCE_DEBUG_REQUIRES_PAUSE", "Pause the emulator before reading a coherent source-debug snapshot.");
    const readBank = async (address, length, bank) => {
      const offset = address - (bank === 1 ? WRAM_BANKED_BASE : WRAM_BASE);
      const result = await emulator.inspect({
        view: "memory",
        region: "wram",
        offset,
        length,
        ...(bank === undefined ? {} : { bank }),
      });
      if (result.frame !== initial.frame)
        fail("SOURCE_DEBUG_FRAME_CHANGED", "The emulator advanced during source inspection; pause and retry.");
      if (
        result.view !== "memory" ||
        result.region !== "wram" ||
        result.offset !== offset ||
        result.length !== length ||
        result.bank !== bank ||
        !new RegExp(`^[a-fA-F0-9]{${length * 2}}$`).test(result.hex)
      ) {
        fail(
          "SOURCE_DEBUG_INVALID_MEMORY",
          "The emulator did not return the exact bounded WRAM bytes requested by authenticated symbols.",
        );
      }
      return Buffer.from(result.hex, "hex");
    };
    const readWram = async (address, length) => {
      if (initial.cgb !== true) return readBank(address, length);
      const split = Math.min(Math.max(address, WRAM_BANKED_BASE), address + length);
      return Buffer.concat([
        ...(split > address ? [await readBank(address, split - address, 0)] : []),
        ...(address + length > split ? [await readBank(split, address + length - split, 1)] : []),
      ]);
    };
    let scene;
    let authoredScene;
    const sceneRequired = query.includeScene !== false || query.collisions || query.actors !== undefined;
    if (sceneRequired || this.#live.reason === undefined) {
      try {
        const mapping = decodeCurrentScene(this.#manifest, await readWram(this.#manifest.currentSceneAddress, 3));
        authoredScene = this.#snapshot.scenesById.get(mapping.sceneId);
        scene = sourceScene(authoredScene, mapping.sceneSymbol);
      } catch (error) {
        if (sceneRequired || !(error instanceof DebugSymbolsError)) throw error;
      }
    }
    const actorSelection = this.#liveActorSelection(query, scene?.id);
    const mappings = selected.ids.map((id) => this.#variables.get(id));
    const liveSymbols =
      this.#live.reason !== undefined
        ? []
        : [
            [LIVE_SYMBOLS, this.#live.addresses],
            ...(authoredScene?.type === "PLATFORM" && this.#live.platform
              ? [[LIVE_PLATFORM_SYMBOLS, this.#live.platform]]
              : []),
          ];
    const liveRanges = liveSymbols.flatMap(([symbols, addresses]) =>
      Object.entries(symbols).map(([key, [, length]]) => ({ address: addresses[key], length })),
    );
    const read = await readWramRanges(readWram, [
      ...mappings.map((mapping) => ({ address: mapping.address, length: 2 })),
      ...liveRanges,
    ]);
    const values = new Map();
    for (const mapping of mappings) {
      const resource = this.#snapshot.variablesById.get(mapping.variableId);
      const bytes = read(mapping.address, 2);
      values.set(resource.id, {
        id: resource.id,
        variableId: resource.id,
        name: resource.name,
        symbol: mapping.variableSymbol,
        value: bytes.readInt16LE(0),
        unsignedValue: bytes.readUInt16LE(0),
        resourcePath: resource.resourcePath,
      });
    }
    const live =
      this.#live.reason === undefined ? this.#readLive(read, actorSelection, authoredScene?.type) : undefined;
    const references = [];
    let referencesTruncated = false;
    if (this.#access && referenceLimit > 0) {
      await this.#access.strongRefresh();
      if (this.#access.revision !== this.identity.projectRevision)
        fail("SOURCE_DEBUG_STALE_SOURCE", "The selected project changed during source inspection.");
      const seen = new Set();
      const nodes = [
        ...selected.ids.map((id) => ({ type: "variable", id })),
        ...(scene ? [{ type: "scene", id: scene.id }] : []),
      ];
      for (const node of nodes) {
        if (references.length >= referenceLimit) {
          referencesTruncated = true;
          break;
        }
        const related = await worldDependencies(this.#access, {
          node,
          direction: "both",
          depth: 1,
          limit: referenceLimit,
        });
        for (const reference of related.references) {
          const key = JSON.stringify(reference);
          if (seen.has(key)) continue;
          seen.add(key);
          if (references.length >= referenceLimit) {
            referencesTruncated = true;
            break;
          }
          references.push(reference);
        }
        if (related.nextCursor) referencesTruncated = true;
      }
    }
    const collisions = query.collisions && authoredScene ? collisionRegion(authoredScene, query.collisions) : undefined;
    await this.#validateSource();
    const final = await emulator.status();
    if (final.romSha256 !== this.identity.romSha256)
      fail("SOURCE_DEBUG_ROM_MISMATCH", "The emulator ROM changed during source inspection.");
    if (final.paused !== true || final.frame !== initial.frame)
      fail("SOURCE_DEBUG_FRAME_CHANGED", "The emulator advanced during source inspection; pause and retry.");
    const limitations = [...(full ? this.#limitations : []), ...(live ? live.limitations : [this.#live.reason])];
    const result = {
      mode: "source",
      ...(full ? { identity: this.identity } : {}),
      frame: initial.frame,
      ...(scene && query.includeScene !== false ? { scene } : {}),
      ...(live ? { live: live.live } : {}),
      variables: selected.ids.map((id) => values.get(id)),
      variablesTruncated: selected.truncated,
      unavailableVariables: this.#unavailable.slice(0, MAX_SOURCE_DEBUG_VARIABLES),
      unavailableVariableCount: this.#unavailable.length,
      ...(collisions ? { collisions } : {}),
      references,
      referencesTruncated,
      ...(limitations.length > 0 ? { limitations } : {}),
    };
    while (
      Buffer.byteLength(JSON.stringify(result)) > PROJECT_RESPONSE_LIMITS.semanticQueryBytes &&
      result.references.length > 0
    ) {
      result.references.pop();
      result.referencesTruncated = true;
    }
    while (
      Buffer.byteLength(JSON.stringify(result)) > PROJECT_RESPONSE_LIMITS.semanticQueryBytes &&
      result.unavailableVariables.length > 0
    ) {
      result.unavailableVariables.pop();
    }
    if (Buffer.byteLength(JSON.stringify(result)) > PROJECT_RESPONSE_LIMITS.semanticQueryBytes) {
      fail(
        "SOURCE_DEBUG_RESPONSE_TOO_LARGE",
        "Source diagnostics exceed the bounded response size; request fewer variables or a smaller collision window.",
      );
    }
    return result;
  }
}
export async function createSourceDebugContext(options) {
  return SourceDebugContext.create(options);
}
