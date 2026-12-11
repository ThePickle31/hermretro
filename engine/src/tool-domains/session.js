import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { inspectProject } from "../project/project-snapshot.js";
import { BLANK_PROJECT_GAME_TYPES, BLANK_PROJECT_COLOR_MODES, PROJECT_TEMPLATES } from "../project/project-session.js";
import { emptyInput, identifier } from "./schemas.js";
import { changeSession, createOnly, readOnly } from "./annotations.js";
import { boundedPath } from "./schemas.js";
import { inventoryProjectNormalized } from "../project/project-inventory-pages.js";

export function registerSessionTools(server, context) {
  const {
    session,
    emulator,
    webPreview,
    deviceCapture,
    chromatic,
    safely,
    ready,
    selectedProject,
    selectProject,
    createProject,
    runRead,
  } = context;
  server.registerTool(
    "session_status",
    {
      title: "Inspect native game session",
      description:
        "Report explicit project selection, authorized workspace identity, selection generation, and active emulator state without authorizing or modifying files.",
      inputSchema: z.object({ includeIndexStats: z.boolean().optional() }).strict(),
      annotations: readOnly,
    },
    async ({ includeIndexStats }) =>
      safely(async () => {
        await ready();
        return {
          selected: session.selectedProject !== undefined,
          ...(session.selectedProject === undefined
            ? {}
            : {
                projectPath: session.selectedProject.projectPath,
                projectRoot: session.selectedProject.projectRoot,
                format: session.selectedProject.format,
              }),
          ...(session.workspaceRoot === undefined ? {} : { workspaceRoot: session.workspaceRoot }),
          selectionGeneration: session.selectionGeneration,
          emulatorActive: emulator.active,
          webPreviewActive: webPreview.status() !== null,
          deviceCaptureActive: deviceCapture.busy,
          deviceOperationActive: chromatic.busy,
          ...(includeIndexStats === true ? { indexStats: session.indexStats() } : {}),
        };
      }),
  );
  server.registerTool(
    "project_discover",
    {
      title: "Discover native game project",
      description:
        "Inspect the explicitly selected native game project, or discover a supplied path inside the already authorized workspace without changing selection.",
      inputSchema: z.object({ projectPath: boundedPath.optional() }).strict(),
      annotations: readOnly,
    },
    async ({ projectPath }) =>
      safely(async () => {
        if (projectPath === undefined) return selectedProject();
        await ready();
        return session.discover(projectPath);
      }),
  );
  server.registerTool(
    "project_select",
    {
      title: "Select native game project",
      description:
        "Select the project to inspect or edit. Without a configured workspace, supply its absolute path; otherwise stay within the authorized workspace. The bundled starter requires allowStarter; active emulators or mutations prevent switching.",
      inputSchema: z.object({ projectPath: boundedPath, allowStarter: z.boolean().optional() }).strict(),
      annotations: changeSession,
    },
    async (input) => safely(() => emulator.perform(() => selectProject(input))),
  );
  server.registerTool(
    "project_create",
    {
      title: "Create an editable native game project",
      description:
        "Create an editable project from a bundled template, which is never modified: c, a game written in C (gbdk.json and src/main.c) that rom_build compiles, the template for a new game; or starter, a GB Studio game, when the user asks for GB Studio. With no workspace configured, use an absolute new destination under an existing canonical parent; otherwise stay within the workspace. Select only when requested.",
      inputSchema: z
        .object({
          name: utf16Max(z.string().trim().min(1), 200),
          destinationPath: boundedPath,
          template: z.enum(PROJECT_TEMPLATES),
          author: utf16Max(z.string().trim().min(1), 200).optional(),
          select: z.boolean().optional(),
        })
        .strict(),
      annotations: createOnly,
    },
    async (input) =>
      safely(() =>
        emulator.perform(() => createProject(() => session.create({ ...input, select: false }), input.select)),
      ),
  );
  server.registerTool(
    "project_create_blank",
    {
      title: "Create a blank game project",
      description:
        "Create a new editable GB Studio project, for a user who asks for GB Studio (a new game is otherwise written in C: project_create with template c), with one empty Start scene and original minimal resources, without sample quests, actors or triggers. Configure its native game type and color mode; defaults are TOPDOWN and color. The destination must be new: use an absolute path under an existing parent when no workspace is configured, otherwise stay within the authorized workspace. Select only when requested. No compiler or emulator is required.",
      inputSchema: z
        .object({
          name: utf16Max(z.string().trim().min(1), 200),
          destinationPath: boundedPath,
          author: utf16Max(z.string().trim().min(1), 200).optional(),
          gameType: z.enum(BLANK_PROJECT_GAME_TYPES).optional(),
          colorMode: z
            .enum(BLANK_PROJECT_COLOR_MODES)
            .optional()
            .describe("mono: monochrome; mixed: color with monochrome compatibility; color: color-only."),
          select: z.boolean().optional(),
        })
        .strict(),
      annotations: createOnly,
    },
    async (input) =>
      safely(() =>
        emulator.perform(() => createProject(() => session.createBlank({ ...input, select: false }), input.select)),
      ),
  );
  server.registerTool(
    "project_inspect",
    {
      title: "Inspect native game project",
      description:
        "Read the selected native game project's metadata, settings, format, and project health without changing files.",
      inputSchema: emptyInput,
      annotations: readOnly,
    },
    async () =>
      safely(() =>
        runRead((project, access) =>
          inspectProject(project.projectPath, { selectionGeneration: access.selectionGeneration }, access),
        ),
      ),
  );
  server.registerTool(
    "project_inventory",
    {
      title: "Find and inventory project resources",
      description:
        "Find scenes, actors, assets and other resources by name or stable ID, or list them with standard detail (up to 50 per page by default). Narrow by resource type; use nextCursor with the same filters for another page.",
      inputSchema: z
        .object({
          sceneId: identifier.optional(),
          resourceTypes: z
            .array(z.enum(["scene", "actor", "trigger", "palette", "asset", "variable", "diagnostic"]))
            .max(7)
            .optional(),
          assetTypes: z
            .array(z.enum(["background", "sprite", "tileset", "font", "avatar", "emote", "music", "sound", "ui"]))
            .max(9)
            .optional(),
          query: utf16Max(z.string().min(1), 128)
            .refine((value) => value.trim().length > 0, "Query must contain a non-whitespace character")
            .optional()
            .describe(
              "Case-insensitive literal substring of resource names, IDs, or asset filenames (not diagnostics). Applies before pagination; reuse with nextCursor. Normalized layout only.",
            ),
          detail: z
            .enum(["summary", "standard", "full"])
            .optional()
            .describe("Default standard. Use summary for IDs and names; full includes resource detail."),
          fields: z.array(identifier).max(32).optional(),
          includeSettings: z.boolean().optional(),
          includeReferencedResources: z.boolean().optional(),
          limit: z.number().int().min(1).max(250).optional(),
          cursor: utf16Max(z.string().min(1), 4096)
            .optional()
            .describe(
              "Pass the preceding result's nextCursor with the same filters. Reinspect if the cursor becomes stale.",
            ),
          layout: z.enum(["normalized", "legacy"]).optional(),
        })
        .strict(),
      annotations: readOnly,
    },
    async (input) =>
      safely(() =>
        runRead((project, access) =>
          inventoryProjectNormalized(project.projectPath, input, access.selectionGeneration, access),
        ),
      ),
  );
  server.registerTool(
    "project_refresh",
    {
      title: "Strongly refresh indexed project state",
      description:
        "Perform an explicitly requested authoritative authored-project verification and publish fresh indexed revision, semantic generation, and bounded telemetry without modifying project files.",
      inputSchema: z.object({ mode: z.literal("strong") }).strict(),
      annotations: readOnly,
    },
    async () =>
      safely(() =>
        runRead(async (_project, access) => {
          await access.strongRefresh();
          return {
            revision: access.revision,
            revisionAlgorithm: access.revisionAlgorithm,
            selectionGeneration: access.selectionGeneration,
            indexGeneration: access.indexGeneration,
            semanticGeneration: access.semanticGeneration,
            indexStats: access.stats(),
          };
        }),
      ),
  );
}
