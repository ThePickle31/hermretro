import path from "node:path";
import { authoringScripts } from "../events/event-catalog.js";
import { analyzeGraphics } from "./graphics.js";
import { HARDWARE_PALETTE_SLOTS, resolvePaletteSlots, resolveUiPalette } from "./palettes.js";
import { inventoryProject } from "../project/project.js";
import { readProjectJson } from "../project/project-files.js";
import { GameStudioProjectError } from "../project/project-error.js";
import {
  MAX_OAM_OBJECTS,
  MAX_SCANLINE_OBJECTS,
  analyzeSprites,
  unusedSpritePaletteSlots,
  unusedSpritePaletteDiagnostic,
  integer,
  projectColorMode,
  configuredOverrideCount,
} from "./sprite-analysis.js";
import { decodeBackgroundPaletteTiles } from "./background-palettes.js";
const MAX_TILE_DETAILS = 512;
const DEFAULT_TILE_DETAILS = 64;
export const MAX_PREVIEW_PIXELS = 4_194_304;
export const FIXED_SOURCE_SHADES = new Map([
  ["071821", 3],
  ["306850", 2],
  ["86C06C", 1],
  ["E0F8CF", 0],
]);
export async function loadSceneGraphicsContext(projectPath, sceneId, access) {
  if (access !== undefined) await access.ensureFresh();
  const inventory =
    access === undefined
      ? await inventoryProject(projectPath)
      : {
          projectPath: access.projectPath,
          projectRoot: access.projectRoot,
          settings: access.settings?.() ?? access.projectInspection().settings,
          palettes: [],
          assets: [],
        };
  const scene =
    access === undefined ? inventory.scenes.find((candidate) => candidate.id === sceneId) : access.scene(sceneId);
  if (scene === undefined) {
    throw new GameStudioProjectError("SCENE_NOT_FOUND", `No scene exists with id ${sceneId}.`);
  }
  const background =
    access === undefined
      ? inventory.assets.find((asset) => asset.type === "background" && asset.id === scene.backgroundId)
      : access.asset({ assetId: typeof scene.backgroundId === "string" ? scene.backgroundId : "" }).asset;
  if (background === undefined || background.type !== "background" || background.metadataPath === null) {
    throw new GameStudioProjectError(
      "BACKGROUND_NOT_FOUND",
      `Scene ${scene.name} has no readable native background asset.`,
    );
  }
  const metadata = await readProjectJson(
    inventory.projectRoot,
    path.join(inventory.projectRoot, background.metadataPath),
  );
  const width = integer(metadata.width, Math.ceil((background.width ?? 0) / 8));
  const height = integer(metadata.height, Math.ceil((background.height ?? 0) / 8));
  const totalTiles = width * height;
  if (width < 1 || height < 1 || !Number.isSafeInteger(totalTiles) || totalTiles > MAX_PREVIEW_PIXELS / 64) {
    throw new GameStudioProjectError(
      "INVALID_TILE_COLOR_GRID",
      "The background has invalid or unreasonably large tile dimensions.",
    );
  }
  return {
    inventory,
    scene,
    background,
    metadata,
    tileColors: decodeBackgroundPaletteTiles(metadata, totalTiles),
    width,
    height,
    colorMode: projectColorMode(inventory.settings),
    backgroundPalettes: resolvePaletteSlots(inventory, scene, "background", access),
    objectPalettes: resolvePaletteSlots(inventory, scene, "sprite", access),
    ...(access === undefined ? {} : { access }),
  };
}
function paletteHistogram(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return Object.fromEntries(Array.from(counts).sort(([left], [right]) => left - right));
}
export async function analyzeSceneGraphics(projectPath, input, access) {
  if (input.detail !== undefined && input.detail !== "summary" && input.detail !== "tiles") {
    throw new GameStudioProjectError("INVALID_GRAPHICS_DETAIL", "Scene graphics detail must be summary or tiles.");
  }
  if (input.tileOffset !== undefined && (!Number.isSafeInteger(input.tileOffset) || input.tileOffset < 0)) {
    throw new GameStudioProjectError("INVALID_TILE_PAGE", "Tile offsets must be nonnegative safe integers.");
  }
  if (
    input.tileLimit !== undefined &&
    (!Number.isSafeInteger(input.tileLimit) || input.tileLimit < 1 || input.tileLimit > MAX_TILE_DETAILS)
  ) {
    throw new GameStudioProjectError(
      "INVALID_TILE_PAGE",
      `Tile limits must be integers between 1 and ${MAX_TILE_DETAILS}.`,
    );
  }
  const context = await loadSceneGraphicsContext(projectPath, input.sceneId, access);
  const allowFlips =
    context.colorMode === "color" &&
    context.inventory.settings.autoTileFlipEnabled === true &&
    context.scene.autoTileFlipEnabled !== false &&
    context.metadata.autoTileFlipEnabled !== false;
  const analysis = await analyzeGraphics(context.inventory.projectRoot, context.background.resourcePath, {
    kind: "background",
    colorMode: context.colorMode,
    allowFlipDeduplication: allowFlips,
  });
  const metrics = analysis.metrics;
  const uniqueTiles = metrics?.tiles?.unique ?? analysis.uniqueTiles;
  const uniqueTilesWithFlips = metrics?.tiles?.uniqueWithFlips ?? analysis.uniqueTilesWithFlips;
  const metricsStatus = metrics?.tiles?.status ?? "exact";
  const effectiveUniqueTiles = metricsStatus === "unknown" ? null : allowFlips ? uniqueTilesWithFlips : uniqueTiles;
  const backgroundLimit = context.colorMode === "color" ? 384 : 192;
  const spriteAvailability =
    context.colorMode === "color" ? { minimum: 128, maximum: 192 } : { minimum: 64, maximum: 96 };
  const spriteAnalysis = await analyzeSprites({ ...context, shared: await authoringScripts(context.inventory) });
  const spriteTileUsageUnknown = spriteAnalysis.sprites.some((sprite) => sprite.tileCount === null);
  const spriteTileUsage = spriteTileUsageUnknown
    ? null
    : spriteAnalysis.sprites.reduce((total, sprite) => total + (sprite.tileCount ?? 0), 0);
  const histogram = paletteHistogram(context.tileColors);
  const usedTileSlots = Object.keys(histogram)
    .map(Number)
    .filter((slot) => slot < HARDWARE_PALETTE_SLOTS);
  const uiPalette = resolveUiPalette(context.inventory, access);
  const diagnostics = analysis.violations.map(({ severity, code, message }) => ({ severity, code, message }));
  const unusedSpriteSlots = unusedSpritePaletteSlots(context.scene, context.colorMode, spriteAnalysis);
  if (unusedSpriteSlots.length > 0)
    diagnostics.push(unusedSpritePaletteDiagnostic(context.scene, unusedSpriteSlots, spriteAnalysis));
  if (context.metadata.autoColor === true) {
    diagnostics.push({
      severity: "warning",
      code: "AUTOMATIC_COLORIZATION_UNVERIFIED",
      message:
        "Automatic colorization is not reconstructed; authored palette assignments may not predict runtime colors.",
    });
  }
  for (const slot of Object.keys(histogram)
    .map(Number)
    .filter((value) => value >= HARDWARE_PALETTE_SLOTS)) {
    diagnostics.push({
      severity: "warning",
      code: "OPAQUE_TILE_COLOR_ATTRIBUTES",
      message: `Tile attribute byte ${slot} contains unverified non-palette bits and cannot be interpreted as a displayed palette slot.`,
    });
  }
  for (const slot of usedTileSlots) {
    if (context.backgroundPalettes[slot] === null) {
      diagnostics.push({
        severity: "warning",
        code: "UNRESOLVED_BACKGROUND_PALETTE",
        message: `Displayed background palette slot ${slot} has no resolvable authored project palette.`,
      });
    }
  }
  // Stored numTiles can outlive compiler removal/reuse of sprite content. It
  // also does not establish sprite-mode normalization, dynamic reservations
  // or the final VRAM layout.
  const spriteEstimateExceedsMaximum = spriteTileUsage === null ? null : spriteTileUsage > spriteAvailability.maximum;
  if (spriteEstimateExceedsMaximum === true) {
    diagnostics.push({
      severity: "warning",
      code: "SPRITE_TILE_ALLOCATION_UNVERIFIED",
      message: `Stored sprite metadata (numTiles) totals ${spriteTileUsage}, above the nominal ${spriteAvailability.minimum}-${spriteAvailability.maximum} 8x16-pair ${context.colorMode} range. This metadata comparison is not normalized for sprite mode; compiler removal/reuse and dynamic reservations are unverified. Check compiled allocation before reducing art.`,
    });
  }
  if (input.includeStaticOam === true && spriteAnalysis.staticOamObjects > MAX_OAM_OBJECTS) {
    diagnostics.push({
      severity: "warning",
      code: "STATIC_OAM_OBJECT_LIMIT_EXCEEDED",
      message: `The authored static estimate allows ${spriteAnalysis.staticOamObjects} sprite objects across placed actors${spriteAnalysis.playerGeometryStatus === "authored-frame-count" ? " and the resolved player" : spriteAnalysis.playerGeometryStatus === "unresolved" ? " (player sprite unresolved)" : ""}, above the ${MAX_OAM_OBJECTS}-object hardware OAM limit. Reduce object counts in sprite frames or the number of sprites visible together, then check the affected scene in an emulator. Runtime visibility or flicker was not measured.`,
    });
  }
  if (input.includeStaticOam === true && spriteAnalysis.maximumScanlineObjects > MAX_SCANLINE_OBJECTS) {
    diagnostics.push({
      severity: "warning",
      code: "STATIC_OAM_SCANLINE_LIMIT_EXCEEDED",
      message: `The authored static estimate allows ${spriteAnalysis.maximumScanlineObjects} placed-actor sprite objects on one scanline, above the ${MAX_SCANLINE_OBJECTS}-object hardware limit, if each actor independently displays a compiler-selected authored frame with that overlap.${spriteAnalysis.maximumPinnedScanlineObjects > 0 && spriteAnalysis.maximumWorldScanlineObjects > 0 ? " World and screen-pinned actor maxima may align only at an unverified camera offset." : ""} Stagger actor heights or simplify sprite frames, then check the affected rows in an emulator. Player overlap, runtime visibility, or flicker was not measured.`,
    });
  }
  const diagnosticCounts = diagnostics.reduce((counts, diagnostic) => {
    counts[diagnostic.code] = (counts[diagnostic.code] ?? 0) + 1;
    return counts;
  }, {});
  const offset = input.tileOffset ?? 0;
  const limit = input.tileLimit ?? DEFAULT_TILE_DETAILS;
  const tiles =
    input.detail === "tiles"
      ? Array.from(context.tileColors.slice(offset, offset + limit), (slot, index) => ({
          index: offset + index,
          x: (offset + index) % context.width,
          y: Math.floor((offset + index) / context.width),
          slot,
          paletteId: context.backgroundPalettes[slot]?.id ?? null,
        }))
      : undefined;
  const backgroundBudget = {
    status: effectiveUniqueTiles === null ? "unknown" : "exact",
    mode: context.colorMode,
    limit: backgroundLimit,
    used: effectiveUniqueTiles,
    remaining: effectiveUniqueTiles === null ? null : backgroundLimit - effectiveUniqueTiles,
    exceeded: effectiveUniqueTiles === null ? null : effectiveUniqueTiles > backgroundLimit,
    flipDeduplicationApplied: allowFlips,
  };
  let returnedSprites = spriteAnalysis.sprites;
  if (access !== undefined) {
    returnedSprites = [];
    let spriteResponseBytes = 0;
    for (const sprite of spriteAnalysis.sprites) {
      const entryBytes = Buffer.byteLength(JSON.stringify(sprite));
      if (entryBytes > 24 * 1024) {
        if (returnedSprites.length > 0) break;
        throw new GameStudioProjectError(
          "SPRITE_RESPONSE_TOO_LARGE",
          "One referenced sprite exceeds the bounded scene-graphics response; inspect its asset directly.",
        );
      }
      if (returnedSprites.length >= 200 || spriteResponseBytes + entryBytes > 24 * 1024) break;
      spriteResponseBytes += entryBytes;
      returnedSprites.push(sprite);
    }
  }
  const spritesTruncated = returnedSprites.length < spriteAnalysis.sprites.length;
  return {
    projectPath: context.inventory.projectPath,
    projectRoot: context.inventory.projectRoot,
    sceneId: context.scene.id,
    sceneName: context.scene.name,
    background: {
      id: context.background.id,
      resourcePath: context.background.resourcePath,
      totalTiles: context.tileColors.length,
      width: context.width,
      height: context.height,
      uniqueTiles: metricsStatus === "unknown" ? null : uniqueTiles,
      uniqueTilesWithFlips: metricsStatus === "unknown" ? null : uniqueTilesWithFlips,
      effectiveUniqueTiles,
      metricStatus: metricsStatus,
      flipDeduplicationApplied: allowFlips,
    },
    palettes: {
      background: {
        configuredOverrideCount: configuredOverrideCount(context.scene.paletteIds),
        resolvedSlotCount: context.backgroundPalettes.filter((palette) => palette !== null).length,
        usedTileSlotCount: usedTileSlots.length,
        tileSlotHistogram: histogram,
        reservedUiSlot: uiPalette.slot,
        usedSlots: usedTileSlots.map((slot) => ({
          slot,
          paletteId: context.backgroundPalettes[slot]?.id ?? null,
          tileCount: histogram[String(slot)],
          colors: context.backgroundPalettes[slot]?.colors ?? null,
        })),
      },
      objects: {
        configuredOverrideCount: configuredOverrideCount(context.scene.spritePaletteIds),
        resolvedSlotCount: context.objectPalettes.filter((palette) => palette !== null).length,
        referencedSlotCount: spriteAnalysis.referencedSlots.size,
        referencedSlots: Array.from(spriteAnalysis.referencedSlots).sort((left, right) => left - right),
      },
    },
    sprites: {
      playerSpriteId: spriteAnalysis.playerSpriteId,
      uniqueAssetCount: spriteAnalysis.sprites.length,
      actorInstanceCount: spriteAnalysis.actorInstanceCount,
      assets: returnedSprites,
      ...(spritesTruncated
        ? { spriteAssetCount: spriteAnalysis.sprites.length, returnedSpriteAssetCount: returnedSprites.length }
        : {}),
    },
    budgets: {
      engine: {
        background: backgroundBudget,
        sprites: {
          status: spriteTileUsage === null ? "unknown" : "metadata-estimate",
          provenance: "stored-sprite-numTiles",
          units: "stored-numTiles",
          used: spriteTileUsage,
          available: spriteAvailability,
          availableUnits: "8x16-tile-pairs",
          comparison: "unnormalized-metadata",
          remaining:
            spriteTileUsage === null
              ? null
              : {
                  minimum: spriteAvailability.minimum - spriteTileUsage,
                  maximum: spriteAvailability.maximum - spriteTileUsage,
                },
          estimateExceedsMaximum: spriteEstimateExceedsMaximum,
          exceeded: null,
          allocation:
            "remaining and estimateExceedsMaximum compare raw metadata with the nominal 8x16-pair range. Sprite-mode normalization, compiled payloads, dynamic reservations and compiler banking are not established.",
        },
        actors: { used: spriteAnalysis.actorInstanceCount, limit: null, status: "unknown" },
      },
      hardware: {
        backgroundPaletteSlots: { limit: HARDWARE_PALETTE_SLOTS, used: usedTileSlots.length },
        objectPaletteSlots: { limit: HARDWARE_PALETTE_SLOTS, used: spriteAnalysis.referencedSlots.size },
        oamObjects:
          input.includeStaticOam === true
            ? {
                limit: MAX_OAM_OBJECTS,
                estimate: spriteAnalysis.staticOamObjects,
                exceeded: spriteAnalysis.staticOamObjects > MAX_OAM_OBJECTS,
                playerGeometry: spriteAnalysis.playerGeometryStatus,
                scope:
                  "Maximum compiler-selected authored frame objects for each placed actor and any resolved player sprite; compiler removal, simultaneous visibility, runtime sprite changes or culling are unverified.",
                provenance: "authored-static-estimate",
                runtimeMeasured: false,
              }
            : { limit: MAX_OAM_OBJECTS, estimate: null, provenance: "not-measured", runtimeMeasured: false },
        scanlines:
          input.includeStaticOam === true
            ? {
                objectsPerScanlineLimit: MAX_SCANLINE_OBJECTS,
                maximumStaticEstimate: spriteAnalysis.maximumScanlineObjects,
                maximumWorldActorEstimate: spriteAnalysis.maximumWorldScanlineObjects,
                maximumScreenPinnedActorEstimate: spriteAnalysis.maximumPinnedScanlineObjects,
                screenPinnedActorInstances: spriteAnalysis.pinnedActorInstances,
                spriteMode: spriteAnalysis.spriteMode,
                estimateKind: "maximum-over-independently-possible-authored-animation-frames",
                animationSelection: "native-compiler-mapped-state-slots",
                geometryStatus:
                  spriteAnalysis.actorInstancesWithIncompleteScanlineGeometry === 0
                    ? "complete"
                    : "partial-known-object-offsets-only",
                actorInstancesWithIncompleteGeometry: spriteAnalysis.actorInstancesWithIncompleteScanlineGeometry,
                actorInstancesWithMismatchedSpriteMode: spriteAnalysis.actorInstancesWithMismatchedSpriteMode,
                scope:
                  "Placed actors in compiler-selected frames. Screen-pinned objects are clipped to the 144 hardware display rows; their maximum is added conservatively to the world maximum. The compiler may omit transparent or obscured objects; camera alignment, horizontal visibility, player, movement, animation synchronization, and runtime sprite changes or culling are unverified.",
                provenance: "authored-static-estimate",
                runtimeMeasured: false,
              }
            : { objectsPerScanlineLimit: MAX_SCANLINE_OBJECTS, maximumStaticEstimate: null, runtimeMeasured: false },
      },
    },
    ...(tiles === undefined ? {} : { tiles }),
    diagnostics,
    diagnosticCounts,
    truncation: {
      tiles: tiles !== undefined && offset + tiles.length < context.tileColors.length,
      diagnostics: analysis.truncation.violations,
      ...(spritesTruncated ? { sprites: true } : {}),
    },
  };
}
