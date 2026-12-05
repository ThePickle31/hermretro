// The inputs of the tools that read and edit a game's world: its scenes, actors, triggers and collisions, and what
// depends on what.
import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import {
  boundedName,
  customProperties,
  dimension,
  direction,
  identifier,
  revision,
  scriptEventTarget,
  tileCoordinate,
} from "./schemas.js";
const coordinate = z.number().int().min(0).max(65_535);
const collisionEdit = z
  .object({
    shape: z.enum(["tile", "rectangle"]),
    x: tileCoordinate,
    y: tileCoordinate,
    width: z.number().int().min(1).max(255).optional(),
    height: z.number().int().min(1).max(255).optional(),
    value: z.number().int().min(0).max(255),
    operation: z.enum(["replace", "or", "andNot"]).optional(),
  })
  .strict();
const sceneBatchOperation = z
  .object({
    type: z.enum([
      "actor.create",
      "actor.update",
      "actor.delete",
      "actor_create",
      "actor_update",
      "actor_delete",
      "trigger.create",
      "trigger.update",
      "trigger.delete",
      "trigger_create",
      "trigger_update",
      "trigger_delete",
      "event.edit",
      "script.edit",
      "script_edit",
      "event_edit",
      "scene.transition",
      "scene_transition",
      "scene.update",
      "scene_update",
      "collision.edit",
      "collision_edit",
      "variable.upsert",
      "variable.delete",
      "variable.update",
      "variable_update",
    ]),
    clientId: identifier.optional(),
    input: customProperties.optional(),
    id: identifier.optional(),
    sceneId: identifier.optional(),
    actorId: identifier.optional(),
    triggerId: identifier.optional(),
    variableId: identifier.optional(),
    name: boundedName.optional(),
    x: coordinate.optional(),
    y: coordinate.optional(),
    width: dimension.optional(),
    height: dimension.optional(),
    direction: direction.optional(),
    spriteSheetId: identifier.optional(),
    backgroundId: identifier.optional(),
    properties: customProperties.optional(),
    action: z.enum(["insert", "update", "delete", "move", "upsert"]).optional(),
    target: scriptEventTarget.optional(),
    eventId: identifier.optional(),
    event: customProperties.optional(),
    patch: customProperties.optional(),
    index: z.number().int().min(0).max(10_000).optional(),
    beforeEventId: identifier.optional(),
    afterEventId: identifier.optional(),
    destinationSceneId: identifier.optional(),
    fadeSpeed: z.union([utf16Max(z.string(), 32), z.number().int().min(0).max(255)]).optional(),
    edits: z.array(collisionEdit).max(1_024).optional(),
    resetInvalid: z.boolean().optional(),
    symbol: identifier.optional(),
    expectedRevision: revision.optional(),
  })
  .strict();
export const worldSchemas = {
  actorInspect: z.object({ sceneId: identifier, actorId: identifier }).strict(),
  actorUpdate: z
    .object({
      sceneId: identifier,
      actorId: identifier,
      name: boundedName.optional(),
      x: tileCoordinate.optional(),
      y: tileCoordinate.optional(),
      direction: direction.optional(),
      spriteSheetId: identifier.optional(),
      properties: customProperties.optional(),
      expectedRevision: revision.optional(),
    })
    .strict(),
  actorDelete: z.object({ sceneId: identifier, actorId: identifier, expectedRevision: revision.optional() }).strict(),
  triggerInspect: z.object({ sceneId: identifier, triggerId: identifier }).strict(),
  triggerCreate: z
    .object({
      sceneId: identifier,
      name: boundedName,
      id: identifier.optional(),
      x: tileCoordinate,
      y: tileCoordinate,
      width: z.number().int().min(1).max(255).optional(),
      height: z.number().int().min(1).max(255).optional(),
      properties: customProperties.optional(),
      expectedRevision: revision
        .optional()
        .describe("Exact scene resource revision: use scene_inspect.sceneRevision, not its whole-project revision."),
    })
    .strict(),
  triggerUpdate: z
    .object({
      sceneId: identifier,
      triggerId: identifier,
      name: boundedName.optional(),
      x: tileCoordinate.optional(),
      y: tileCoordinate.optional(),
      width: z.number().int().min(1).max(255).optional(),
      height: z.number().int().min(1).max(255).optional(),
      properties: customProperties.optional(),
      expectedRevision: revision.optional(),
    })
    .strict(),
  triggerDelete: z
    .object({ sceneId: identifier, triggerId: identifier, expectedRevision: revision.optional() })
    .strict(),
  sceneInspect: z
    .object({
      sceneId: identifier,
      includeScripts: z.boolean().optional(),
      maxActors: z.number().int().min(1).max(100).optional(),
      maxTriggers: z.number().int().min(1).max(100).optional(),
      maxEvents: z.number().int().min(1).max(250).optional(),
    })
    .strict(),
  sceneDelete: z
    .object({
      sceneId: identifier,
      expectedRevision: revision
        .optional()
        .describe("Whole-project revision from scene_inspect.revision or project_inspect.revision."),
      dryRun: z.boolean().optional(),
    })
    .strict(),
  sceneApply: z
    .object({
      sceneId: identifier,
      operations: z.array(sceneBatchOperation).min(1).max(100),
      dryRun: z.boolean().optional(),
      expectedRevision: revision
        .optional()
        .describe(
          "Whole-project revision from scene_inspect.revision or project_inspect.revision; resource revisions are not interchangeable.",
        ),
    })
    .strict(),
  collisionInspect: z
    .object({
      sceneId: identifier,
      x: tileCoordinate.optional(),
      y: tileCoordinate.optional(),
      width: z.number().int().min(1).max(255).optional(),
      height: z.number().int().min(1).max(255).optional(),
      maxCells: z.number().int().min(1).max(4_096).optional(),
    })
    .strict(),
  collisionEdit: z
    .object({
      sceneId: identifier,
      edits: z.array(collisionEdit).min(1).max(1_024),
      resetInvalid: z.boolean().optional(),
      expectedRevision: revision.optional(),
    })
    .strict(),
  worldDependencies: z
    .object({
      node: z
        .object({
          type: z.enum([
            "scene",
            "actor",
            "trigger",
            "asset",
            "palette",
            "variable",
            "script",
            "actorPrefab",
            "triggerPrefab",
            "settings",
          ]),
          id: identifier,
        })
        .strict(),
      direction: z.enum(["incoming", "outgoing", "both"]).optional(),
      relations: z
        .array(utf16Max(z.string().trim().min(1), 64))
        .max(32)
        .optional(),
      sceneId: identifier.optional(),
      depth: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
      limit: z.number().int().min(1).max(250).optional(),
      cursor: utf16Max(z.string().min(1), 2_048).optional(),
      coverageCursor: utf16Max(z.string().min(1), 2_048).optional(),
    })
    .strict(),
};
