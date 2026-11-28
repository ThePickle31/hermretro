// A project's inventory as both its builders make it: project.js's inventoryProject, which reads the project's files,
// and the world index's, which reads them from its census. Each gathers a distributed project's resources and its
// assets from where it reads them; the resources in a legacy descriptor and every check that follows are here, once.
import path from "node:path";
import { duplicateSymbolDiagnostics } from "../authoring/resource-rules.js";
import { decodeResourceBytes, ResourceCodecError } from "./resource-codec.js";
import { asNumber, asString, isObject } from "../shared/values.js";

export function materializeResource(resource, resourcePath) {
  return {
    ...resource,
    id: asString(resource.id),
    name: asString(resource.name),
    resourcePath,
  };
}

export function scriptSymbolRecord(script, resourcePath) {
  return { id: asString(script.id), name: asString(script.name), symbol: asString(script.symbol), resourcePath };
}

/** A legacy project's resources, all in its descriptor (at `descriptorPath` in the project). */
export function legacyResources(descriptor, descriptorPath) {
  const settings = isObject(descriptor.settings) ? descriptor.settings : {};
  const scripts = [];
  const scenes = [];
  const palettes = [];
  for (const candidate of Array.isArray(descriptor.customEvents) ? descriptor.customEvents : []) {
    if (isObject(candidate)) scripts.push(scriptSymbolRecord(candidate, descriptorPath));
  }
  for (const candidate of Array.isArray(descriptor.scenes) ? descriptor.scenes : []) {
    if (!isObject(candidate)) continue;
    scenes.push({
      ...materializeResource(candidate, descriptorPath),
      actors: (Array.isArray(candidate.actors) ? candidate.actors : [])
        .filter(isObject)
        .map((actor) => materializeResource(actor, descriptorPath)),
      triggers: (Array.isArray(candidate.triggers) ? candidate.triggers : [])
        .filter(isObject)
        .map((trigger) => materializeResource(trigger, descriptorPath)),
    });
  }
  for (const item of Array.isArray(descriptor.palettes) ? descriptor.palettes : []) {
    if (isObject(item)) palettes.push(materializeResource(item, descriptorPath));
  }
  return { settings, scripts, scenes, palettes };
}

/**
 * The inventory of a project its builder has gathered: the checks every inventory gets (missing backgrounds and
 * sprites, collision data, actors, triggers and the start outside their scene, the start scene and the player's
 * sprite, the project's version, symbols two resources emit), added to the gathered diagnostics, and its shape.
 * `descriptorPath` is the descriptor's path in the project, which a legacy project's settings are reported under.
 */
export function completeInventory(
  discovery,
  { settings, scenes, scripts, palettes, assets, diagnostics },
  descriptorPath,
) {
  const { descriptor, format } = discovery;
  const backgroundIds = new Set(assets.filter((asset) => asset.type === "background").map((asset) => asset.id));
  const spriteIds = new Set(assets.filter((asset) => asset.type === "sprite").map((asset) => asset.id));
  for (const scene of scenes) {
    const backgroundId = asString(scene.backgroundId);
    if (backgroundId && !backgroundIds.has(backgroundId))
      diagnostics.push({
        severity: "warning",
        code: "BACKGROUND_NOT_FOUND",
        message: `Scene ${scene.name || scene.id} references missing background ${backgroundId}`,
        resourcePath: scene.resourcePath,
      });
    const width = asNumber(scene.width);
    const height = asNumber(scene.height);
    if (typeof scene.collisions === "string" && width !== null && height !== null) {
      const tiles = width * height;
      if (Number.isSafeInteger(tiles) && tiles >= 0 && tiles <= 1_000_000) {
        try {
          decodeResourceBytes(scene.collisions, { maximumValues: tiles, allowImplicitZeroGrid: true });
        } catch (error) {
          if (!(error instanceof ResourceCodecError)) throw error;
          diagnostics.push({
            severity: "error",
            code: error.code === "RESOURCE_VALUE_LIMIT" ? "COLLISION_MAP_TOO_LARGE" : "INVALID_COLLISION_MAP",
            message: `Scene ${scene.name || scene.id} has invalid collision data: ${error.message}`,
            resourcePath: scene.resourcePath,
          });
        }
      }
    }
    for (const actor of scene.actors) {
      const spriteId = asString(actor.spriteSheetId);
      if (spriteId && !spriteIds.has(spriteId))
        diagnostics.push({
          severity: "warning",
          code: "SPRITE_NOT_FOUND",
          message: `Actor ${actor.name || actor.id} references missing sprite ${spriteId}`,
          resourcePath: actor.resourcePath,
        });
      const x = asNumber(actor.x),
        y = asNumber(actor.y);
      if (
        x !== null &&
        y !== null &&
        width !== null &&
        height !== null &&
        (x < 0 || y < 0 || x >= width || y >= height)
      ) {
        diagnostics.push({
          severity: "error",
          code: "ACTOR_OUT_OF_BOUNDS",
          message: `Actor ${actor.name || actor.id} is outside the ${width} by ${height} scene`,
          resourcePath: actor.resourcePath,
        });
      }
    }
    for (const trigger of scene.triggers) {
      const x = asNumber(trigger.x),
        y = asNumber(trigger.y);
      const triggerWidth = asNumber(trigger.width),
        triggerHeight = asNumber(trigger.height);
      if (
        x !== null &&
        y !== null &&
        triggerWidth !== null &&
        triggerHeight !== null &&
        width !== null &&
        height !== null &&
        (x < 0 ||
          y < 0 ||
          triggerWidth <= 0 ||
          triggerHeight <= 0 ||
          x + triggerWidth > width ||
          y + triggerHeight > height)
      ) {
        diagnostics.push({
          severity: "error",
          code: "TRIGGER_OUT_OF_BOUNDS",
          message: `Trigger ${trigger.name || trigger.id} extends outside the ${width} by ${height} scene`,
          resourcePath: trigger.resourcePath,
        });
      }
    }
  }
  const settingsPath = format === "distributed" ? "project/settings.gbsres" : descriptorPath;
  const startSceneId = asString(settings.startSceneId);
  const startScene = scenes.find((scene) => scene.id === startSceneId);
  if (startSceneId && !startScene)
    diagnostics.push({
      severity: "error",
      code: "START_SCENE_NOT_FOUND",
      message: `Project settings reference missing start scene ${startSceneId}`,
      resourcePath: settingsPath,
    });
  if (startScene) {
    const x = asNumber(settings.startX),
      y = asNumber(settings.startY);
    const width = asNumber(startScene.width),
      height = asNumber(startScene.height);
    if (
      x !== null &&
      y !== null &&
      width !== null &&
      height !== null &&
      (x < 0 || y < 0 || x >= width || y >= height)
    ) {
      diagnostics.push({
        severity: "error",
        code: "START_POSITION_OUT_OF_BOUNDS",
        message: `Player start position is outside the ${width} by ${height} start scene`,
        resourcePath: startScene.resourcePath,
      });
    }
    const mappings = isObject(settings.defaultPlayerSprites) ? settings.defaultPlayerSprites : {};
    const sceneType = asString(startScene.type, asString(settings.defaultSceneTypeId, "TOPDOWN"));
    const spriteId = asString(mappings[sceneType]);
    if (!spriteId || !spriteIds.has(spriteId))
      diagnostics.push({
        severity: "error",
        code: "PLAYER_SPRITE_NOT_FOUND",
        message: spriteId
          ? `Start scene type ${sceneType} references missing player sprite ${spriteId}`
          : `Start scene type ${sceneType} has no default player sprite`,
        resourcePath: settingsPath,
      });
  }
  if (!discovery.version)
    diagnostics.push({
      severity: "warning",
      code: "VERSION_MISSING",
      message: "Project descriptor does not declare a project _version",
    });
  else if (format === "distributed" && Number(discovery.version.split(".")[0]) < 4)
    diagnostics.push({
      severity: "warning",
      code: "UNEXPECTED_PROJECT_VERSION",
      message: `Distributed resources usually require project format version 4 or newer; project declares ${discovery.version}`,
    });
  diagnostics.push(...duplicateSymbolDiagnostics({ scenes, scripts }));
  const actors = scenes.flatMap((scene) => scene.actors);
  const triggers = scenes.flatMap((scene) => scene.triggers);
  return {
    ...discovery,
    name: asString(descriptor.name, path.basename(discovery.projectPath, ".gbsproj")),
    author: asString(descriptor.author),
    settings,
    scenes,
    actors,
    triggers,
    scripts,
    palettes,
    assets,
    diagnostics,
    counts: {
      scenes: scenes.length,
      actors: actors.length,
      triggers: triggers.length,
      palettes: palettes.length,
      assets: assets.length,
    },
  };
}
