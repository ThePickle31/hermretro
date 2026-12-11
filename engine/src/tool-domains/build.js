import path from "node:path";
import { z } from "zod";
import { prepareToolchain } from "../build/toolchain-prepare.js";
import { readPlatformEnvironmentVariable } from "../platform.js";
import { inventoryProject } from "../project/project.js";
import { resolveProjectBuildInput, doctor, buildRom } from "../build/build.js";
import { buildCGame } from "../build/c-build.js";
import { authoringWarnings, authoringScripts } from "../events/event-catalog.js";
import { nativeRomRevision, rememberNativeRom } from "../build/web-build.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { reachOutside, readOnly, updateExisting } from "./annotations.js";
import { boundedPath } from "./schemas.js";
import { inspectRom } from "../build/rom-header.js";
import { directPlayerReceipt, prepareDirectPlayer } from "../build/direct-player.js";
import { spritePaletteWarnings } from "../graphics/sprite-analysis.js";
import { playerBoundsWarnings } from "../graphics/player-bounds.js";
import { compiledFont } from "../events/text-overflow.js";

function compactBuildDebug({ debugArtifacts, sourceDebug, ...result }) {
  return {
    ...result,
    ...(debugArtifacts ? { debugArtifacts: { directory: debugArtifacts.directory } } : {}),
    ...(sourceDebug ? { sourceDebug: sourceDebug.available ? { available: true } : sourceDebug } : {}),
  };
}

export function registerBuildTools(server, context) {
  const {
    session,
    emulator,
    configuredToolchain,
    safely,
    selectedProject,
    runActivity,
    runArtifact,
    runProjectArtifact,
  } = context;
  function buildSelectedCGame(input, meta) {
    return runProjectArtifact(async (project) => {
      if (project.format !== "c") {
        throw new GameStudioProjectError("PROJECT_BUSY", "The selected project changed while the build started.");
      }
      const { result, sourcesDigest } = await buildCGame(project, input);
      if (result.success) meta["hermretro/build-sources"] = sourcesDigest;
      return result;
    });
  }
  async function buildSelectedRom({ detail = "compact", ...input }, meta) {
    if (input.sourcePath) {
      if (input.projectPath) throw new Error("Provide either projectPath or sourcePath, not both.");
      return runActivity(() => buildRom({ ...input, projectRoot: emulator.authorizedRoot(), projectPath: undefined }));
    }
    if ((await selectedProject()).format === "c") return buildSelectedCGame(input, meta);
    return runArtifact(async (project, access) => {
      const projectPath = input.projectPath ?? project.projectPath;
      const selected = path.resolve(project.projectRoot, projectPath) === path.resolve(project.projectPath);
      const before = selected
        ? await nativeRomRevision(project.projectRoot, project.projectPath).catch(() => null)
        : null;
      if (selected) await access.strongRefresh();
      const inventory = selected
        ? await access.legacyInventory()
        : await inventoryProject(await resolveProjectBuildInput(project.projectRoot, projectPath));
      const duplicates = inventory.diagnostics.filter((diagnostic) => diagnostic.code === "DUPLICATE_SYMBOL");
      if (duplicates.length > 0)
        throw new GameStudioProjectError(
          "DUPLICATE_SYMBOL",
          duplicates.map((diagnostic) => diagnostic.message).join(". "),
          duplicates[0].resourcePath,
        );
      const shared = await authoringScripts(inventory);
      const authored = authoringWarnings(inventory, {
        ...shared,
        font: await compiledFont(inventory).catch(() => undefined),
      });
      const direct = before
        ? await prepareDirectPlayer(before, project.projectPath, input.outputPath, configuredToolchain).catch(
            () => null,
          )
        : null;
      const result = await buildRom({
        ...input,
        captureDebugArtifacts: input.captureDebugArtifacts ?? true,
        debugArtifactsOptional: input.captureDebugArtifacts === undefined,
        projectRoot: project.projectRoot,
        projectPath,
        authoringWarnings: [
          ...authored.warnings,
          ...(await spritePaletteWarnings(inventory, shared)),
          ...(await playerBoundsWarnings(inventory, authored.untouchedPlayerScenes)),
          ...authored.textOverflows,
        ],
      });
      if (before && result.success && result.rom) {
        const sameSources = await rememberNativeRom(
          before,
          project.projectPath,
          { path: result.outputPath, sha256: result.rom.sha256 },
          configuredToolchain,
        ).catch(() => false);
        if (sameSources && direct) {
          const receipt = await directPlayerReceipt(direct, result, configuredToolchain).catch(() => null);
          if (receipt) meta["hermretro/direct-player"] = receipt;
        }
      }
      const relative = path.relative(project.projectRoot, result.outputPath).split(path.sep).join("/");
      if (relative.startsWith("project/") || relative.startsWith("assets/"))
        await access.noteCommittedPaths([result.outputPath]);
      if (result.success && result.debugArtifacts) emulator.rememberBuildSymbols(result.debugArtifacts);
      const remembered = await emulator.rememberSourceBuild(result, project.projectPath, access);
      return detail === "full" ? remembered : compactBuildDebug(remembered);
    });
  }
  server.registerTool(
    "rom_build",
    {
      title: "Build an actual Game Boy ROM",
      description:
        "Build the selected game: a GB Studio project with the official CLI, or a game written in C (gbdk.json) with GBDK, compiling every .c and .s under its src/ (its assets/ for any file a source includes) into build/game.gbc with its symbols beside it; or compile one standalone C file with sourcePath. Supply only one input path. A C build whose linker-placed code, data or variables overfill a ROM bank or work RAM, or that gives a variable an address in the stack's 18 bytes below 0xE000, fails, replacing nothing, and its diagnostics name the cause, the compiler's warnings among them; a variable given its address must end by 0xDFEE, as its size is not checked. A GB Studio build also captures the debug artifacts emulator_run uses for source debugging, so emulator_debug works on the ROM it returns; pass the returned outputPath to rom_inspect or emulator_run.",
      inputSchema: z
        .object({
          projectPath: boundedPath
            .optional()
            .describe(
              "Omit to build the selected project. A GB Studio override must stay within that project; a C game builds only its own gbdk.json. Do not combine with sourcePath.",
            ),
          sourcePath: boundedPath
            .optional()
            .describe(
              "Standalone .c source inside the authorized workspace; incompatible with projectPath and debug artifact capture.",
            ),
          outputPath: boundedPath
            .optional()
            .describe(
              "Optional .gb or .gbc output, relative to the selected project for project builds (a .gbc for a C game, build/game.gbc by default) or to the authorized workspace for standalone C.",
            ),
          colorMode: z
            .enum(["dmg", "gbc", "gbc-only"])
            .optional()
            .describe("Not for a game written in C: its gbdk.json sets its color mode."),
          timeoutMs: z.number().int().min(1_000).max(600_000).optional(),
          captureDebugArtifacts: z
            .boolean()
            .optional()
            .describe(
              "GB Studio builds default to true: matching symbols (about 30 KB in build/<rom>.debug) for emulator_run's source debugging; false skips them. Not for C: a C game's build always keeps its symbols.",
            ),
          detail: z
            .enum(["compact", "full"])
            .optional()
            .describe(
              "compact (default) reports the debug artifacts' folder and whether source debugging is available; full adds their files, hashes and the build identity.",
            ),
        })
        .strict(),
      annotations: updateExisting,
    },
    async (input, extra) => {
      const meta = {};
      const result = await safely(() =>
        emulator.perform((signal) => buildSelectedRom({ ...input, signal }, meta), extra.signal),
      );
      if (Object.keys(meta).length > 0 && !result.isError) result._meta = { ...result._meta, ...meta };
      return result;
    },
  );
  server.registerTool(
    "rom_inspect",
    {
      title: "Inspect a real cartridge ROM",
      description:
        "Inspect a .gb or .gbc file, including standalone ROMs inside an authorized workspace; no native game project is required when GB_STUDIO_WORKSPACE_ROOT is configured. Read its exact size and SHA-256, cartridge header, title, color support, mapper, ROM/RAM capacities, Nintendo logo, checksums, and validation status. Use the returned path, sizeBytes, and sha256 to bind Chromatic play or flash to this exact ROM.",
      inputSchema: z
        .object({
          romPath: boundedPath.describe(
            "Relative to the authorized workspace, or an absolute path inside it. Without a workspace, select the containing native game project first. Never select a standalone ROM as a project.",
          ),
        })
        .strict(),
      annotations: readOnly,
    },
    async ({ romPath }) => safely(() => inspectRom(romPath, emulator.authorizedRoot())),
  );
  server.registerTool(
    "toolchain_prepare",
    {
      title: "Prepare missing game tools",
      description:
        "Prepare compiler or local emulator dependencies using the installed plugin's managed setup. Use for an authorized build/play request when toolchain_doctor reports missing dependencies. Does not install or register plugins, install device drivers, or activate hardware. Reuses setup-owned components and preserves configured roots and installer locks. Inspect an incomplete result; never blindly retry a refusal. After success continue the original build/preview in this session.",
      inputSchema: z
        .object({
          components: z
            .array(z.enum(["build", "emulator"]))
            .min(1)
            .max(2),
        })
        .strict(),
      annotations: reachOutside,
    },
    async ({ components }, extra) => {
      const result = await safely(() => prepareToolchain(session.runtimeRoot, components, { signal: extra.signal }));
      if (result.structuredContent?.stage === "blocked") result.content[0].text = result.structuredContent.message;
      return result;
    },
  );
  server.registerTool(
    "toolchain_doctor",
    {
      title: "Check local game tooling",
      description:
        "Passively inspect compatible dependency metadata and task readiness for the bound runtime/toolchain. Optional named probes explicitly execute CLI --version, GBDK -v, or isolated emulator imports; no ROM is loaded and metadata readiness is separate from probe health.",
      inputSchema: z
        .object({
          tasks: z
            .array(z.enum(["authoring", "projectBuild", "cBuild", "play", "desktop"]))
            .min(1)
            .max(5)
            .optional()
            .describe("Optional readiness filters; omit for the default task set."),
          probes: z
            .array(z.enum(["cli-version", "gbdk-version", "emulator-import"]))
            .min(1)
            .max(3)
            .optional()
            .describe("Omit for passive metadata only; each named probe explicitly runs a local dependency check."),
        })
        .strict(),
      annotations: readOnly,
    },
    async (input, extra) =>
      safely(() =>
        doctor(session.workspaceRoot ?? session.runtimeRoot, {
          ...input,
          runtimeRoot: session.runtimeRoot,
          signal: extra.signal,
          toolchainRoot:
            readPlatformEnvironmentVariable(process.env, "GB_STUDIO_TOOLCHAIN_ROOT") ?? session.runtimeRoot,
          nodeExecutable: process.execPath,
          pythonPath: readPlatformEnvironmentVariable(process.env, "GB_STUDIO_PYTHON"),
        }),
      ),
  );
}
