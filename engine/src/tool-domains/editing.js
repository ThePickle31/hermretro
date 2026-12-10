import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { analyzeDialogue } from "../authoring/dialogue.js";
import { analyzeGraphics } from "../graphics/graphics.js";
import { reducePictureFile } from "../assets/picture-reduce.js";
import { graphicsSchemas } from "./graphics-schemas.js";
import { customProperties, dimension, direction, identifier, revision, tileCoordinate } from "./schemas.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { createOnly, readOnly, updateExisting } from "./annotations.js";
import { boundedPath } from "./schemas.js";
import { createScene, updateScene, updateSettings } from "../authoring/scene-edits.js";
import { updateDialogue } from "../authoring/dialogue-edits.js";
import { createActor } from "../authoring/actors.js";

const position = z.number().int().min(-32768).max(32767);
const sceneDimension = z.number().int().min(1).max(255);
const dialogueMutationOptions = {
  validation: z.enum(["warn", "reject"]).optional(),
  wrap: z.enum(["none", "word"]).optional(),
  paginate: z.boolean().optional(),
};
const defaultPlayerSprites = z.preprocess(
  (value) =>
    value !== null && typeof value === "object" && !Array.isArray(value) && Object.hasOwn(value, "__proto__")
      ? null
      : value,
  z.record(z.string().regex(/^[A-Z][A-Z0-9_]{0,99}$/), identifier),
);
function boundedDialogueFit(analysis) {
  return {
    dialogueFit: {
      valid: analysis.valid,
      confidence: analysis.confidence,
      font: analysis.font,
      pageCount: analysis.pageCount,
      lineCount: analysis.lineCount,
      maximumMeasuredLinePx: analysis.maximumMeasuredLinePx,
      diagnosticCount: analysis.diagnosticCount,
      diagnosticCounts: analysis.diagnosticCounts,
    },
    fitWarnings: analysis.diagnostics.slice(0, 8),
  };
}
async function prepareDialogueMutation(projectPath, text, options, target, access) {
  const explicitlyRequested =
    options.validation !== undefined || options.wrap !== undefined || options.paginate !== undefined;
  let analysis;
  try {
    analysis = await analyzeDialogue(
      projectPath,
      {
        ...target,
        text,
        ...(options.wrap === undefined ? {} : { wrap: options.wrap }),
        ...(options.paginate === undefined ? {} : { paginate: options.paginate }),
        includeSuggestion: true,
      },
      access,
    );
  } catch (error) {
    if (!explicitlyRequested && error instanceof GameStudioProjectError && error.code === "FONT_NOT_FOUND") {
      return { text };
    }
    throw error;
  }
  if (options.validation === "reject" && !analysis.valid) {
    const overflowCodes = Object.keys(analysis.diagnosticCounts)
      .filter((code) => code === "LINE_OVERFLOW" || code === "PAGE_OVERFLOW")
      .join(", ");
    throw new GameStudioProjectError(
      "DIALOGUE_OVERFLOW",
      `The authored dialogue does not fit the selected ${analysis.font.name} layout (${overflowCodes || "overflow"}); request word wrapping or pagination explicitly.`,
    );
  }
  const transformed = options.wrap === "word" || options.paginate === true;
  return { text: transformed ? (analysis.suggestion?.text ?? text) : text, analysis };
}

export function registerEditingTools(server, context) {
  const { safely, runRead, runMutation } = context;
  server.registerTool(
    "scene_create",
    {
      title: "Create native game scene",
      description: "Create one native scene in the selected distributed or legacy native game project.",
      inputSchema: z
        .object({
          name: utf16Max(z.string().trim().min(1), 200),
          id: identifier.optional(),
          type: utf16Max(z.string().trim().min(1), 100).optional(),
          width: sceneDimension.optional(),
          height: sceneDimension.optional(),
          x: position.optional(),
          y: position.optional(),
          backgroundId: identifier.optional(),
          symbol: utf16Max(z.string().trim().min(1), 100).optional(),
          properties: customProperties.optional(),
        })
        .strict(),
      annotations: createOnly,
    },
    async (input) => safely(() => runMutation((project, access) => createScene(project.projectPath, input, access))),
  );
  server.registerTool(
    "scene_update",
    {
      title: "Update native game scene",
      description: "Update an existing scene by stable scene ID while preserving other project resources.",
      inputSchema: z
        .object({
          sceneId: identifier,
          name: utf16Max(z.string().trim().min(1), 200).optional(),
          type: utf16Max(z.string().trim().min(1), 100).optional(),
          width: sceneDimension.optional(),
          height: sceneDimension.optional(),
          x: position.optional(),
          y: position.optional(),
          backgroundId: identifier.optional(),
          properties: customProperties.optional(),
        })
        .strict(),
      annotations: updateExisting,
    },
    async (input) => safely(() => runMutation((project, access) => updateScene(project.projectPath, input, access))),
  );
  server.registerTool(
    "actor_create",
    {
      title: "Create native game actor",
      description:
        "Create an actor in an existing scene, optionally assigning a sprite, facing direction, tile position within the scene, and dialogue.",
      inputSchema: z
        .object({
          sceneId: identifier,
          name: utf16Max(z.string().trim().min(1), 200),
          id: identifier.optional(),
          spriteSheetId: identifier.optional(),
          x: tileCoordinate.optional().describe("Tile X coordinate inside the selected scene."),
          y: tileCoordinate.optional().describe("Tile Y coordinate inside the selected scene."),
          direction: direction.optional(),
          dialogue: utf16Max(z.string(), 10_000).optional(),
          properties: customProperties.optional(),
          ...dialogueMutationOptions,
        })
        .strict(),
      annotations: createOnly,
    },
    async ({ validation, wrap, paginate, ...input }) =>
      safely(() =>
        runMutation(async (project, access) => {
          if (input.dialogue === undefined) {
            if (validation !== undefined || wrap !== undefined || paginate !== undefined) {
              throw new GameStudioProjectError(
                "INVALID_DIALOGUE_LAYOUT",
                "Actor dialogue validation, wrapping, and pagination require authored dialogue text.",
              );
            }
            return createActor(project.projectPath, input, access);
          }
          const prepared = await prepareDialogueMutation(
            project.projectPath,
            input.dialogue,
            { validation, wrap, paginate },
            { sceneId: input.sceneId },
            access,
          );
          const actorText = typeof prepared.text === "string" ? prepared.text : prepared.text[0];
          if (actorText === undefined) {
            throw new GameStudioProjectError(
              "INVALID_DIALOGUE_LAYOUT",
              "Actor dialogue must include at least one authored page.",
            );
          }
          const created = await createActor(project.projectPath, { ...input, dialogue: actorText }, access);
          if (Array.isArray(prepared.text)) {
            const updated = await updateDialogue(
              project.projectPath,
              {
                sceneId: input.sceneId,
                actorId: String(created.actor.id),
                text: prepared.text,
              },
              access,
            );
            const script = Array.isArray(created.actor.script) ? created.actor.script : [];
            created.actor = {
              ...created.actor,
              script: script.map((event) => {
                if (typeof event !== "object" || event === null || !("id" in event) || event.id !== updated.event.id)
                  return event;
                return updated.event;
              }),
            };
          }
          return prepared.analysis === undefined ? created : { ...created, ...boundedDialogueFit(prepared.analysis) };
        }),
      ),
  );
  server.registerTool(
    "dialogue_update",
    {
      title: "Update scene, actor, or trigger dialogue",
      description:
        "Update scene, actor, or trigger dialogue; omit actorId and triggerId for the scene. Without eventId, updates the first recursive EVENT_TEXT or creates one. Use expectedRevision from script_inspect to guard the owner resource.",
      inputSchema: z
        .object({
          sceneId: identifier,
          actorId: identifier.optional(),
          triggerId: identifier.optional(),
          eventId: identifier
            .optional()
            .describe(
              "Exact dialogue event ID; omit to update the first recursive EVENT_TEXT or create one if none exists.",
            ),
          text: z.union([utf16Max(z.string(), 10_000), z.array(utf16Max(z.string(), 10_000)).min(1).max(100)]),
          scriptKey: utf16Max(z.string().trim().min(1), 100).optional(),
          expectedRevision: revision
            .optional()
            .describe(
              "Exact owner-resource revision from script_inspect for this scene, actor, or trigger; use the result revision to guard another update.",
            ),
          ...dialogueMutationOptions,
        })
        .strict(),
      annotations: updateExisting,
    },
    async ({ validation, wrap, paginate, ...input }) =>
      safely(async () => {
        if (input.actorId && input.triggerId) {
          throw new Error("Specify either actorId or triggerId, not both.");
        }
        return runMutation(async (project, access) => {
          const prepared = await prepareDialogueMutation(
            project.projectPath,
            input.text,
            { validation, wrap, paginate },
            {
              sceneId: input.sceneId,
              ...(input.actorId === undefined ? {} : { actorId: input.actorId }),
              ...(input.triggerId === undefined ? {} : { triggerId: input.triggerId }),
              ...(input.eventId === undefined ? {} : { eventId: input.eventId }),
              ...(input.scriptKey === undefined ? {} : { scriptKey: input.scriptKey }),
            },
            access,
          );
          const updated = await updateDialogue(project.projectPath, { ...input, text: prepared.text }, access);
          return prepared.analysis === undefined ? updated : { ...updated, ...boundedDialogueFit(prepared.analysis) };
        });
      }),
  );
  server.registerTool(
    "settings_update",
    {
      title: "Update game settings",
      description:
        "Update project color, cartridge, music, player start position, direction and move speed, player sprite, palette, or compiler settings. Optional expectedRevision checks the current project before writing.",
      inputSchema: z
        .object({
          settings: z
            .object({
              colorMode: z.enum(["mono", "mixed", "color"]).optional(),
              startSceneId: identifier.optional(),
              startX: position.optional(),
              startY: position.optional(),
              startDirection: direction.optional(),
              startMoveSpeed: z
                .number()
                .min(1 / 32)
                .max(255 / 32)
                .optional()
                .describe(
                  "Player move speed in pixels per frame in TOPDOWN, SHMUP and POINTNCLICK scenes: GB Studio offers 0.25, 0.5, 1 (default), 2, 3 and 4. PLATFORM scenes use the plat_* engine fields and ADVENTURE scenes adv_walk_vel and adv_run_vel (engine_field_update).",
                ),
              defaultSceneTypeId: identifier.optional(),
              cartType: utf16Max(z.string().trim().min(1), 100).optional(),
              musicDriver: utf16Max(z.string().trim().min(1), 100).optional(),
              compilerPreset: z
                .union([z.literal(1_000), z.literal(3_000), z.literal(50_000), z.literal(100_000)])
                .optional(),
              defaultFontId: identifier.optional(),
              playerSpriteSheetId: identifier.optional(),
              defaultPlayerSprites: defaultPlayerSprites.optional(),
              defaultBackgroundPaletteIds: z.array(identifier).max(8).optional(),
              defaultSpritePaletteIds: z.array(identifier).max(8).optional(),
              defaultSpritePaletteId: identifier.optional(),
              customColorsEnabled: z.boolean().optional(),
            })
            .strict()
            .refine((settings) => Object.keys(settings).length > 0, {
              message: "Provide at least one setting to update.",
            }),
          expectedRevision: z
            .string()
            .regex(/^[a-f0-9]{64}$/)
            .optional(),
        })
        .strict(),
      annotations: updateExisting,
    },
    async ({ settings, expectedRevision }) =>
      safely(() =>
        runMutation(async (project, access) => {
          if (expectedRevision !== undefined) {
            await access.strongRefresh();
            if (access.revision !== expectedRevision) {
              throw new GameStudioProjectError(
                "STALE_PROJECT_REVISION",
                `Expected project revision ${expectedRevision}, but the current revision is ${access.revision}`,
              );
            }
          }
          if (settings.defaultFontId !== undefined) {
            const selectedFont = access.asset({ assetId: settings.defaultFontId }).asset;
            if (selectedFont?.type !== "font") {
              throw new GameStudioProjectError(
                "FONT_NOT_FOUND",
                `The selected default dialogue font does not exist: ${settings.defaultFontId}`,
              );
            }
          }
          const result = await updateSettings(project.projectPath, settings, access);
          return { ...result, revision: access.revision };
        }),
      ),
  );
  server.registerTool(
    "graphics_analyze",
    {
      title: "Analyze Game Boy pixel art",
      description:
        "Inspect a real project PNG for dimensions, distinct/flipped tiles, 15-bit GBC colors, palette families, quantization, viewport usage, hardware budgets, and precise violations.",
      inputSchema: z
        .object({
          assetPath: boundedPath,
          kind: z.enum(["background", "sprite", "tileset"]).optional(),
          colorMode: z.enum(["mono", "mixed", "color"]).optional(),
          allowFlipDeduplication: z.boolean().optional(),
          viewportWidth: dimension.optional(),
          viewportHeight: dimension.optional(),
        })
        .strict(),
      annotations: readOnly,
    },
    async ({ assetPath, ...options }) =>
      safely(() => runRead((project) => analyzeGraphics(project.projectRoot, assetPath, options))),
  );
  server.registerTool(
    "graphics_reduce",
    {
      title: "Fit a picture to the Game Boy Color",
      description:
        "Redraw a picture (a painting, a photo, a large drawing) as a new PNG that imports as a background with automatic palettes: cropped to the target's shape and scaled, every 8 x 8 tile in at most four colors, palettes as GB Studio groups them, and the tile budget met by redrawing the tiles cheapest to lose as their nearest neighbors. Nothing is written over. Returns the import's analysis of the result. The same picture always gives the same result. Not for sprites, and not for a monochrome project.",
      inputSchema: graphicsSchemas.graphicsReduce,
      annotations: updateExisting,
    },
    async (input) =>
      safely(() => runMutation((project, access) => reducePictureFile(project.projectRoot, input, access))),
  );
}
