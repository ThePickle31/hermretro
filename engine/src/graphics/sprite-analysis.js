// The sprites a scene shows, as the hardware draws them: which sprites its actors and scripts use, how many objects a
// scanline and a screen hold, and the sprite palettes left unused.
import { eventCatalog, COMPILER_EVENT_COMMANDS } from "../events/event-definitions.js";
import { isObject } from "../shared/values.js";
import { SCRIPT_KEYS } from "../events/native-script-events.js";
import { readProjectJson } from "../project/project-files.js";
import path from "node:path";
import { HARDWARE_PALETTE_SLOTS } from "./palettes.js";
export const MAX_OAM_OBJECTS = 40;
export const MAX_SCANLINE_OBJECTS = 10;
const OAM_COORDINATE_RANGE = 256;
const OAM_Y_BIAS = 16;
const HARDWARE_SCREEN_HEIGHT = 144;
export function nativeSpriteAnimationIndices(type, flipLeft) {
  const all = [0, 1, 2, 3, 4, 5, 6, 7];
  const multiMovement = flipLeft ? [0, 2, 3, 4, 6, 7] : all;
  // Match GB Studio's compiler animationMapBySpriteType, which maps eight
  // engine directions/states onto these authored source slots. Mirroring is
  // horizontal only, so a mirrored slot does not change vertical geometry.
  switch (type) {
    case "fixed":
      return { indices: [0], known: true };
    case "fixed_movement":
      return { indices: [0, 4], known: true };
    case "multi":
      return { indices: flipLeft ? [0, 2, 3] : [0, 1, 2, 3], known: true };
    case "multi_movement":
      return { indices: multiMovement, known: true };
    case "horizontal":
      return { indices: flipLeft ? [0] : [0, 1], known: true };
    case "horizontal_movement":
      return { indices: flipLeft ? [0, 4] : [0, 1, 4, 5], known: true };
    case "platform_player":
      return { indices: flipLeft ? [0, 2, 4, 6, 7] : all, known: true };
    case "cursor":
      return { indices: [0, 1], known: true };
    default:
      return { indices: multiMovement, known: false };
  }
}
function wrapOamScanline(value) {
  return ((value % OAM_COORDINATE_RANGE) + OAM_COORDINATE_RANGE) % OAM_COORDINATE_RANGE;
}
// GB Studio follows custom script calls this deep (MAX_NESTED_SCRIPT_DEPTH, then one more).
const SPRITE_SCRIPT_CALL_DEPTH = 6;
// The actors GB Studio builds a scene with (an actor made from a prefab takes the prefab's sprite and scripts, its
// overrides applied: applyPrefabs.ts) and the sprites its events use (compileData.ts): the sprite fields of every event
// its scripts and the custom scripts they call run, commented-out events skipped. `certain` is false when a sprite may
// be missing: a prefab or custom script that is not in `shared`, a call deeper than GB Studio follows, or an event the
// catalog does not describe (a plugin's).
function sceneSpriteReferences(scene, shared) {
  const { events: catalog } = eventCatalog();
  const eventSprites = new Set();
  let certain = true;
  function walk(events, overrides, callStack) {
    if (!Array.isArray(events)) return;
    for (const event of events) {
      if (!isObject(event) || typeof event.command !== "string") continue;
      const override = overrides?.[event.id];
      const args = { ...(isObject(event.args) ? event.args : {}), ...(isObject(override?.args) ? override.args : {}) };
      if (args.__comment) continue;
      const entry = catalog[event.command];
      if (!entry && !COMPILER_EVENT_COMMANDS.has(event.command)) certain = false;
      for (const field of entry?.fields ?? []) {
        if (field.type === "sprite" && typeof args[field.key] === "string" && args[field.key].length > 0)
          eventSprites.add(args[field.key]);
      }
      if (event.command === "EVENT_CALL_CUSTOM_EVENT") {
        const scriptId = typeof args.customEventId === "string" ? args.customEventId : "";
        const script = shared?.scripts.get(scriptId);
        if (scriptId && (!script || callStack.length >= SPRITE_SCRIPT_CALL_DEPTH)) certain = false;
        else if (script && !callStack.includes(script.id))
          walk(script.resource.script, undefined, [...callStack, script.id]);
        continue;
      }
      for (const branch of isObject(event.children) ? Object.values(event.children) : [])
        walk(branch, overrides, callStack);
    }
  }
  function owner(resource, prefabType) {
    if (typeof resource.prefabId !== "string" || resource.prefabId === "") return { resource };
    const prefab = shared?.prefabs.get(resource.prefabId);
    if (prefab?.type !== prefabType) {
      certain = false;
      return { resource };
    }
    return {
      resource: { ...resource, ...prefab.resource, _resourceType: resource._resourceType, id: resource.id },
      overrides: isObject(resource.prefabScriptOverrides) ? resource.prefabScriptOverrides : undefined,
    };
  }
  const actors = [];
  const owners = [{ resource: scene }];
  for (const actor of scene.actors ?? []) {
    const effective = owner(actor, "actorPrefab");
    actors.push(effective.resource);
    owners.push(effective);
  }
  for (const trigger of scene.triggers ?? []) owners.push(owner(trigger, "triggerPrefab"));
  for (const { resource, overrides } of owners) {
    for (const [key, events] of Object.entries(resource)) {
      if (SCRIPT_KEYS.test(key)) walk(events, overrides, []);
    }
  }
  return { actors, eventSprites, certain };
}
export function scenePlayerSprite(settings, scene, usable) {
  const defaults = settings.defaultPlayerSprites;
  const playerSprites =
    typeof defaults === "object" && defaults !== null && !Array.isArray(defaults) ? defaults : undefined;
  const defaultPlayerSprite = playerSprites?.[String(scene.type ?? "TOPDOWN")];
  const defaultPlayerSpriteId =
    typeof defaultPlayerSprite === "string" && defaultPlayerSprite.length > 0 ? defaultPlayerSprite : null;
  const scenePlayerSpriteId =
    typeof scene.playerSpriteSheetId === "string" && scene.playerSpriteSheetId.length > 0
      ? scene.playerSpriteSheetId
      : null;
  const candidate = scenePlayerSpriteId ?? defaultPlayerSpriteId;
  const id =
    candidate !== null && usable(candidate)
      ? candidate
      : scene.type !== "LOGO" && defaultPlayerSpriteId !== null && usable(defaultPlayerSpriteId)
        ? defaultPlayerSpriteId
        : null;
  return { candidate, id };
}
export async function analyzeSprites(context) {
  const spriteAssetCache = new Map();
  function spriteAsset(id) {
    if (spriteAssetCache.has(id)) return spriteAssetCache.get(id);
    const asset =
      context.access === undefined
        ? context.inventory.assets.find((candidate) => candidate.type === "sprite" && candidate.id === id)
        : context.access.asset({ assetId: id }).asset;
    const readableAsset = asset?.type === "sprite" && asset.metadataPath !== null ? asset : null;
    spriteAssetCache.set(id, readableAsset);
    return readableAsset;
  }
  const { candidate: firstPlayerCandidate, id: playerSpriteId } = scenePlayerSprite(
    context.inventory.settings,
    context.scene,
    (id) => spriteAsset(id) !== null,
  );
  const playerGeometryStatus =
    playerSpriteId !== null
      ? "authored-frame-count"
      : firstPlayerCandidate === null && context.scene.type === "LOGO"
        ? "not-configured"
        : "unresolved";
  const references = sceneSpriteReferences(context.scene, context.shared);
  const scriptReferences = references.eventSprites;
  const actorSpriteIds = references.actors
    .map((actor) => (typeof actor.spriteSheetId === "string" ? actor.spriteSheetId : ""))
    .filter(Boolean);
  const uniqueSpriteIds = new Set([...actorSpriteIds, ...scriptReferences]);
  if (playerSpriteId !== null) uniqueSpriteIds.add(playerSpriteId);
  const configuredDefaultSpriteMode = context.inventory.settings.spriteMode ?? "8x16";
  const configuredSpriteMode = context.scene.spriteMode ?? configuredDefaultSpriteMode;
  const spriteMode = configuredSpriteMode === "8x8" ? "8x8" : "8x16";
  const spriteModeKnown = configuredSpriteMode === "8x8" || configuredSpriteMode === "8x16";
  const spriteObjectHeight = spriteMode === "8x8" ? 8 : 16;
  const referencedSlots = new Set();
  const summaries = await Promise.all(
    Array.from(uniqueSpriteIds).map(async (id) => {
      const asset = spriteAsset(id);
      if (asset === null || asset.metadataPath === null) return null;
      const metadata = await readProjectJson(
        context.inventory.projectRoot,
        path.join(context.inventory.projectRoot, asset.metadataPath),
      );
      const slots = new Set();
      let maximumFrameObjects = 0;
      const maximumKnownObjectsByRelativeScanline = new Map();
      const maximumKnownObjectsByOamScanline = new Map();
      const configuredOriginY = metadata.canvasOriginY ?? 0;
      const originY =
        typeof configuredOriginY === "number" && Number.isSafeInteger(configuredOriginY) ? configuredOriginY : null;
      const configuredAssetMode = metadata.spriteMode ?? configuredDefaultSpriteMode;
      const assetModeKnown = configuredAssetMode === "8x8" || configuredAssetMode === "8x16";
      const modeMismatch = spriteModeKnown && assetModeKnown && configuredAssetMode !== spriteMode;
      const assetAnchor = configuredAssetMode === "8x8" ? 16 : 8;
      let geometryComplete = spriteModeKnown && assetModeKnown && originY !== null;
      function geometryRecords(value) {
        const records = asRecords(value);
        if (!Array.isArray(value) || records.length !== value.length) geometryComplete = false;
        return records;
      }
      for (const state of geometryRecords(metadata.states)) {
        const mappedAnimations = nativeSpriteAnimationIndices(state.animationType, Boolean(state.flipLeft));
        if (
          !mappedAnimations.known ||
          (!["fixed", "fixed_movement", "cursor"].includes(String(state.animationType)) &&
            typeof state.flipLeft !== "boolean")
        ) {
          geometryComplete = false;
        }
        if (!Array.isArray(state.animations)) {
          geometryComplete = false;
          continue;
        }
        for (const animationIndex of mappedAnimations.indices) {
          const entry = state.animations[animationIndex];
          // The official compiler emits no frames for an absent selected slot.
          if (entry === undefined) continue;
          const animation = geometryRecords([entry])[0];
          if (animation === undefined) continue;
          for (const frame of geometryRecords(animation.frames)) {
            const tiles = geometryRecords(frame.tiles);
            maximumFrameObjects = Math.max(maximumFrameObjects, tiles.length);
            const knownObjectsByRelativeScanline = new Map();
            const knownObjectsByOamScanline = new Map();
            for (const tile of tiles) {
              const slot = integer(tile.paletteIndex, integer(tile.palette));
              if (slot >= 0 && slot < HARDWARE_PALETTE_SLOTS) {
                slots.add(slot);
                referencedSlots.add(slot);
              }
              // Native tile and canvas-origin Y both grow upward. The asset mode
              // determines the compiled OAM anchor; the scene's hardware mode
              // determines the selected span, including transparent object pixels.
              if (
                !spriteModeKnown ||
                !assetModeKnown ||
                originY === null ||
                typeof tile.y !== "number" ||
                !Number.isSafeInteger(tile.y) ||
                !Number.isSafeInteger(assetAnchor - tile.y - originY) ||
                !Number.isSafeInteger(assetAnchor - tile.y - originY + spriteObjectHeight - 1)
              ) {
                geometryComplete = false;
                continue;
              }
              for (let row = 0; row < spriteObjectHeight; row += 1) {
                const relativeY = assetAnchor - tile.y - originY + row;
                knownObjectsByRelativeScanline.set(relativeY, (knownObjectsByRelativeScanline.get(relativeY) ?? 0) + 1);
                const oamY = wrapOamScanline(relativeY);
                knownObjectsByOamScanline.set(oamY, (knownObjectsByOamScanline.get(oamY) ?? 0) + 1);
              }
            }
            // One actor cannot display multiple frames at once. Keep the maximum
            // for each row so independently animated actors can later be combined.
            for (const [relativeY, count] of knownObjectsByRelativeScanline) {
              maximumKnownObjectsByRelativeScanline.set(
                relativeY,
                Math.max(maximumKnownObjectsByRelativeScanline.get(relativeY) ?? 0, count),
              );
            }
            for (const [oamY, count] of knownObjectsByOamScanline) {
              maximumKnownObjectsByOamScanline.set(
                oamY,
                Math.max(maximumKnownObjectsByOamScanline.get(oamY) ?? 0, count),
              );
            }
          }
        }
      }
      return {
        summary: {
          id,
          name: asset.name,
          tileCount:
            typeof metadata.numTiles === "number" && Number.isSafeInteger(metadata.numTiles) ? metadata.numTiles : null,
          maximumFrameObjects,
          referencedPaletteSlots: Array.from(slots).sort((left, right) => left - right),
          scriptReferenced: scriptReferences.has(id) && !actorSpriteIds.includes(id) && id !== playerSpriteId,
        },
        maximumKnownObjectsByRelativeScanline,
        maximumKnownObjectsByOamScanline,
        geometryComplete,
        modeMismatch,
      };
    }),
  );
  const spriteGeometries = summaries.filter((summary) => summary !== null);
  const sprites = spriteGeometries.map((sprite) => sprite.summary);
  const byId = new Map(spriteGeometries.map((sprite) => [sprite.summary.id, sprite]));
  const worldScanlineCounts = new Map();
  const pinnedScanlineCounts = new Map();
  let staticOamObjects = playerSpriteId === null ? 0 : (byId.get(playerSpriteId)?.summary.maximumFrameObjects ?? 0);
  let maximumWorldScanlineObjects = 0;
  let maximumPinnedScanlineObjects = 0;
  let pinnedActorInstances = 0;
  let actorInstancesWithIncompleteScanlineGeometry = 0;
  let actorInstancesWithMismatchedSpriteMode = 0;
  for (const actor of references.actors) {
    const spriteId = typeof actor.spriteSheetId === "string" ? actor.spriteSheetId : "";
    const sprite = byId.get(spriteId);
    staticOamObjects += sprite?.summary.maximumFrameObjects ?? 0;
    let geometryComplete = sprite?.geometryComplete === true;
    if (sprite?.modeMismatch === true) actorInstancesWithMismatchedSpriteMode += 1;
    const coordinateScale = actor.coordinateType === "pixels" ? 1 : 8;
    const actorY =
      typeof actor.y === "number" && Number.isSafeInteger(actor.y * coordinateScale) ? actor.y * coordinateScale : null;
    const pinned = actor.isPinned === true;
    if (pinned) pinnedActorInstances += 1;
    const scanlineCounts = pinned ? pinnedScanlineCounts : worldScanlineCounts;
    if (sprite !== undefined && actorY !== null) {
      const geometry = pinned ? sprite.maximumKnownObjectsByOamScanline : sprite.maximumKnownObjectsByRelativeScanline;
      for (const [relativeY, objects] of geometry) {
        const y = pinned ? wrapOamScanline(wrapOamScanline(actorY) + relativeY) - OAM_Y_BIAS : actorY + relativeY;
        if (pinned && (y < 0 || y >= HARDWARE_SCREEN_HEIGHT)) continue;
        if (!Number.isSafeInteger(y)) {
          geometryComplete = false;
          continue;
        }
        const count = (scanlineCounts.get(y) ?? 0) + objects;
        scanlineCounts.set(y, count);
        if (pinned) maximumPinnedScanlineObjects = Math.max(maximumPinnedScanlineObjects, count);
        else maximumWorldScanlineObjects = Math.max(maximumWorldScanlineObjects, count);
      }
    } else if (spriteId.length > 0) {
      geometryComplete = false;
    }
    if (!geometryComplete) actorInstancesWithIncompleteScanlineGeometry += 1;
  }
  return {
    sprites,
    playerSpriteId,
    playerGeometryStatus,
    actorInstanceCount: context.scene.actors.length,
    staticOamObjects,
    // Screen-pinned objects and world objects have different coordinate origins.
    // Their separate maxima can align for an unknown camera offset, but actual
    // runtime alignment or even co-visibility is not established.
    maximumScanlineObjects: maximumWorldScanlineObjects + maximumPinnedScanlineObjects,
    maximumWorldScanlineObjects,
    maximumPinnedScanlineObjects,
    pinnedActorInstances,
    spriteMode,
    actorInstancesWithIncompleteScanlineGeometry,
    actorInstancesWithMismatchedSpriteMode,
    referencedSlots,
    unreadableSpriteCount: summaries.length - spriteGeometries.length,
    // GB Studio draws a scene's player with the first sprite it finds when none is set; which one is not known here.
    spriteReferencesCertain: references.certain && (playerSpriteId !== null || context.scene.type === "LOGO"),
  };
}
// GB Studio colours a sprite tile from its own paletteIndex (actors have no palette of their own). Slot 7 also colours
// emote bubbles, so only slots 0-6 can be shown to be unused, and only when every sprite the scene can draw is known.
const EMOTE_SPRITE_PALETTE_SLOT = 7;
export function unusedSpritePaletteSlots(scene, colorMode, spriteAnalysis) {
  if (
    colorMode === "mono" ||
    spriteAnalysis.sprites.length === 0 ||
    spriteAnalysis.unreadableSpriteCount > 0 ||
    !spriteAnalysis.spriteReferencesCertain
  )
    return [];
  const assigned = Array.isArray(scene.spritePaletteIds)
    ? scene.spritePaletteIds.slice(0, EMOTE_SPRITE_PALETTE_SLOT)
    : [];
  return assigned.flatMap((paletteId, slot) =>
    typeof paletteId === "string" && paletteId.length > 0 && !spriteAnalysis.referencedSlots.has(slot) ? [slot] : [],
  );
}
export function unusedSpritePaletteDiagnostic(scene, unused, spriteAnalysis) {
  const used = Array.from(spriteAnalysis.referencedSlots).sort((left, right) => left - right);
  return {
    severity: "warning",
    code: "UNUSED_SPRITE_PALETTE_SLOTS",
    message: `Scene ${scene.name || scene.id} assigns sprite palette slot${unused.length === 1 ? "" : "s"} ${unused.join(", ")}, but no sprite tile in it uses ${unused.length === 1 ? "that slot" : "them"}; its sprites use slot${used.length === 1 ? "" : "s"} ${used.join(", ")}.`,
    suggestedAction:
      "Each sprite tile's paletteIndex picks its slot (an actor has no palette of its own). Import the sprite with asset_import sprite.paletteIndex set to the slot, or assign the palette to a slot the sprites use with palette_assign target sprite.",
    ...(typeof scene.resourcePath === "string" ? { resourcePath: scene.resourcePath } : {}),
  };
}
export async function spritePaletteWarnings(inventory, shared) {
  const colorMode = projectColorMode(inventory.settings);
  const warnings = [];
  for (const scene of inventory.scenes) {
    if (colorMode === "mono" || configuredOverrideCount(scene.spritePaletteIds) === 0) continue;
    const spriteAnalysis = await analyzeSprites({ inventory, scene, shared });
    const unused = unusedSpritePaletteSlots(scene, colorMode, spriteAnalysis);
    if (unused.length > 0) warnings.push(unusedSpritePaletteDiagnostic(scene, unused, spriteAnalysis));
  }
  return warnings;
}
export function integer(value, fallback = 0) {
  return typeof value === "number" && Number.isSafeInteger(value) ? value : fallback;
}
export function asRecords(value) {
  return Array.isArray(value)
    ? value.filter((entry) => typeof entry === "object" && entry !== null && !Array.isArray(entry))
    : [];
}
export function projectColorMode(settings) {
  return settings.colorMode === "color" || settings.colorMode === "mono" ? settings.colorMode : "mixed";
}
export function configuredOverrideCount(value) {
  return Array.isArray(value) ? value.filter((entry) => typeof entry === "string" && entry.length > 0).length : 0;
}
