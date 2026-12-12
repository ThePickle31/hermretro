import { z } from "zod";
import { paintBackgroundPalette } from "../graphics/background-palettes.js";
import { assignScenePalette, createPalette, inspectPalettes, updatePalette } from "../graphics/palettes.js";
import { analyzeSceneGraphics } from "../graphics/scene-graphics.js";
import { previewSceneContactSheet, previewSceneGraphics } from "../graphics/scene-render.js";
import { utf16Max } from "../zod-validation.js";
import { createOnly, readOnly, updateExisting } from "./annotations.js";
import { makeDomainHelpers } from "./domain-helpers.js";
import { graphicsSchemas } from "./graphics-schemas.js";

export function registerPaletteSceneTools(server, context) {
  const { inspect, mutate, authoredOutput } = makeDomainHelpers(context);
  server.registerTool(
    "palette_inspect",
    {
      title: "Inspect project palettes",
      description:
        "Read one project-global four-color palette by paletteId, or list a bounded page. Returns the reserved UI palette and affected scene counts. Follow nextCursor to continue; if the project changes, restart without cursor.",
      inputSchema: z
        .object({
          paletteId: utf16Max(z.string().trim().min(1), 256)
            .optional()
            .describe("Exact palette ID. Returns one item in palettes; omit limit and cursor."),
          limit: z
            .number()
            .int()
            .min(1)
            .max(250)
            .optional()
            .describe(
              "Maximum palettes to list per page (default 250); the response byte limit can return fewer. Omit with paletteId.",
            ),
          cursor: utf16Max(z.string().min(1), 2048)
            .optional()
            .describe(
              "Use the prior nextCursor to continue the same project listing. Omit with paletteId; restart without cursor after a project change.",
            ),
        })
        .strict(),
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectPalettes(project.projectPath, access, input)),
  );
  server.registerTool(
    "palette_create",
    {
      title: "Create a color palette",
      description:
        "Create one genuine project-global Game Boy Color palette: four RGB colors, or three for a sprite palette.",
      inputSchema: graphicsSchemas.paletteCreate,
      annotations: createOnly,
    },
    async (input) =>
      mutate(
        (project, access) => createPalette(project.projectPath, input, access),
        (result) => [result.resourcePath],
      ),
  );
  server.registerTool(
    "palette_update",
    {
      title: "Update a color palette",
      description:
        "Update an existing shared palette while preserving authored default colors unless explicitly requested.",
      inputSchema: graphicsSchemas.paletteUpdate,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => updatePalette(project.projectPath, input, access),
        (result) => [result.resourcePath],
      ),
  );
  server.registerTool(
    "palette_assign",
    {
      title: "Assign scene palette",
      description:
        "Assign one actual background or object palette slot while protecting the reserved UI slot by default. A sprite slot returns the three colors sprites show and warns when entry 2 holds a color they never draw.",
      inputSchema: graphicsSchemas.scenePaletteAssign,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => assignScenePalette(project.projectPath, input, access),
        (result) => [result.resourcePath],
      ),
  );
  server.registerTool(
    "palette_paint",
    {
      title: "Paint background palette tiles",
      description:
        "Change native tile-color assignments on an unbound background without rewriting PNG pixels. For a background bound to a tilemap recipe, use tilemap_inspect then tilemap_edit replace_cells with unchanged pixel hashes; this direct tool does not update the recipe.",
      inputSchema: graphicsSchemas.backgroundPalettePaint,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => paintBackgroundPalette(project.projectPath, input, access),
        (result) => [result.resourcePath],
      ),
  );
  server.registerTool(
    "graphics_analyze_scene",
    {
      title: "Analyze scene graphics budgets",
      description:
        "Analyze authored background tiles, palette slots, sprite metadata, and engine/hardware budgets. Sprite usage estimates do not establish compiled allocation. Static actor scanline estimates exclude the player and do not establish simultaneous visibility; use emulator frames for runtime evidence.",
      inputSchema: graphicsSchemas.sceneGraphicsAnalyze,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => analyzeSceneGraphics(project.projectPath, input, access)),
  );
  server.registerTool(
    "graphics_preview_scene",
    {
      title: "Preview authored scene colors",
      description:
        "Write a static background color projection for sceneId, or an ordered contact sheet for 1–16 distinct sceneIds. Supply one form and a new PNG path; neither mode overwrites files. Output is enlarged 2x by default (magnification 1–4); columns apply only to sheets. colorCorrection chromatic approximates the Chromatic's display. Actors, UI, camera motion, and runtime gameplay are not shown.",
      inputSchema: graphicsSchemas.sceneGraphicsPreview,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => {
          const { sceneId, sceneIds, columns, ...options } = input;
          if (sceneIds !== undefined) {
            if (sceneId !== undefined) throw new Error("Supply sceneId or sceneIds, not both.");
            return previewSceneContactSheet(project.projectPath, { ...options, sceneIds, columns }, access);
          }
          if (sceneId === undefined || columns !== undefined) {
            throw new Error("Supply sceneId for a single preview, or sceneIds for contact-sheet layout options.");
          }
          return previewSceneGraphics(project.projectPath, { ...options, sceneId }, access);
        },
        (result, project) =>
          typeof result.outputPath === "string" ? authoredOutput({ outputPath: result.outputPath }, project) : [],
      ),
  );
}
