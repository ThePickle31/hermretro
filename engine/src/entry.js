import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { withProjectMutation } from "./authoring/scene-batch.js";
import { ChromaticService } from "./device/chromatic.js";
import { createMcpPathPrivacy } from "./mcp-path-privacy.js";
import { ProjectSession } from "./project/project-session.js";
import { registerProjectDomains } from "./tool-domains/register.js";
import { registerChromaticTools } from "./tool-domains/chromatic.js";
import { registerSessionTools } from "./tool-domains/session.js";
import { registerEditingTools } from "./tool-domains/editing.js";
import { registerGraphicsTools } from "./tool-domains/graphics.js";
import { registerWebTools } from "./tool-domains/web.js";
import { registerBuildTools } from "./tool-domains/build.js";
import { registerEmulatorTools } from "./tool-domains/emulator.js";
import { registerEmulatorSmokeTools } from "./tool-domains/emulator-smoke.js";
import { registerPlaytestTools } from "./tool-domains/playtest.js";
import { registerTilemapTools } from "./tool-domains/tilemap.js";
import { WebPreviewService } from "./preview/web-preview.js";
import { NativeDeviceCaptureService } from "./device/native-device-capture.js";
import { enginePath } from "./engine-root.js";
import { EmulatorSession } from "./emulator/emulator-session.js";
import { createToolResults } from "./tool-domains/results.js";

const SERVER_NAME = "hermretro-engine";
const SERVER_TITLE = "hermretro engine";
// The protocol asks for one; the engine has none of its own.
const SERVER_VERSION = "1";
const DEVICE_ASSETS = process.env.CHROMATIC_DEVICE_SKINS
  ? path.resolve(process.env.CHROMATIC_DEVICE_SKINS)
  : enginePath("../player/skins/");
// The server's tools, by domain, in the order tools/list gives them: engine/contract/tools.json pins it.
const TOOL_DOMAINS = [
  registerSessionTools,
  registerEditingTools,
  registerGraphicsTools,
  registerWebTools,
  registerBuildTools,
  registerEmulatorTools,
  registerEmulatorSmokeTools,
  registerPlaytestTools,
  registerTilemapTools,
  registerProjectDomains,
  registerChromaticTools,
];
function createGbStudioServer(options = {}) {
  const configuredToolchain = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
  const session = new ProjectSession({
    ...options,
    ...(configuredToolchain === undefined ? {} : { toolchainRoot: configuredToolchain }),
    isEmulatorActive: () => emulator.active,
    isProjectBusy: () => deviceCapture.busy,
  });
  const emulatorOptions = configuredToolchain === undefined ? {} : { toolchainRoot: configuredToolchain };
  const redactPaths = createMcpPathPrivacy({
    visibility: process.env.GB_STUDIO_MCP_PATH_VISIBILITY,
    workspaceRoot: () => session.workspaceRoot,
    workspaceAliases: [options.workspaceRoot, process.env.GB_STUDIO_WORKSPACE_ROOT],
    runtimeRoot: session.runtimeRoot,
    toolchainRoot: configuredToolchain,
    pythonPath: process.env.GB_STUDIO_PYTHON,
    home: os.homedir() || process.env.USERPROFILE || process.env.HOME,
    homeAliases: [process.env.HOME, process.env.USERPROFILE],
  });
  const { toolResult, errorResult, safely } = createToolResults(redactPaths);
  const emulator = new EmulatorSession({
    projectRoot: session.workspaceRoot ?? session.runtimeRoot,
    serviceOptions: emulatorOptions,
    session,
    ready: () => initialized,
    selectedProject: () => selectedProject(),
    errorResult,
  });
  let closePromise;
  const chromatic = new ChromaticService({ root: session.runtimeRoot, ...options.chromatic });
  const webPreview = new WebPreviewService({
    assetsRoot: enginePath("src/web-annotations/"),
    chromatic,
    isProjectSelected: (projectRoot) => session.selectedProject?.projectRoot === projectRoot,
    deviceCaptureAvailability: () => deviceCapture.availability(),
    serveDeviceView: (request, response, projectRoot, route, origin) =>
      deviceCapture.servePreview(request, response, projectRoot, session.selectionGeneration, route, origin),
  });
  const deviceCapture = new NativeDeviceCaptureService({
    ...options.deviceCapture,
    helperManifest: enginePath("native/capture/macos/manifest.json"),
    linuxHelperManifest: enginePath("native/capture/linux/manifest.json"),
    deviceAssetsRoot: DEVICE_ASSETS,
    assetsRoot: enginePath("src/"),
    isSelected: (root, generation) =>
      session.selectedProject?.projectRoot === root && session.selectionGeneration === generation,
  });
  let initialSelectionError;
  const initialized = session
    .initialize()
    .then(async (project) => {
      if (project !== undefined) await emulator.rebind(project.projectRoot);
      return project;
    })
    .catch((error) => {
      initialSelectionError = error;
      return undefined;
    });
  const ready = () => initialized;
  const server = new McpServer(
    { name: SERVER_NAME, title: SERVER_TITLE, version: SERVER_VERSION },
    {
      instructions:
        "Use project_create with template c for a new game, a game written in C; project_create_blank, or project_create with template starter, only for a GB Studio game the user asked for. Select the project before editing. In Hermes, show a successful playable build to the user early with chromatic_present_game (the hermretro emulator beside the chat); if the user cannot see that emulator, open studio.playerUrl from its result with desktop_preview, never web_preview URLs. Defer updates that could interrupt human play, saves or recordings; resolve unknown outcomes first. Do not arbitrarily reload or autoplay. Continue gameplay headlessly with public PyBoy emulator_run on the intended exact ROM, then emulator_step and emulator_observe; use emulator_review for retained evidence. Browser access is not a prerequisite for gameplay checks. If PyBoy is missing, follow the setup skill for the emulator component within existing authorization. Keep denials and uncertain actions scoped; never replay them. Native gameplay does not verify browser UI, annotations or physical capture. Use device_capture to watch physical play beside the chat in Hermes Desktop; emulator controls cannot drive hardware. Inspect the exact ROM before an approved device action. Close only temporary sessions you own when no longer needed, preserving user play and recordings.",
    },
  );
  async function readySelection() {
    await ready();
    if (initialSelectionError !== undefined && session.selectedProject === undefined) {
      throw initialSelectionError;
    }
  }
  async function selectedProject() {
    await readySelection();
    return session.requireSelectedProject();
  }
  async function runActivity(action) {
    await ready();
    return session.withActivity(action);
  }
  async function runRead(action) {
    await readySelection();
    return session.withSelectedProjectAccess(action);
  }
  async function runProjectArtifact(action) {
    await readySelection();
    return session.withSelectedProject((project) =>
      withProjectMutation(project.projectRoot, () => action(project), { authoredWrite: false }),
    );
  }
  async function runProjectRead(action) {
    await readySelection();
    return session.withSelectedProject(action);
  }
  async function runProjectMutation(action) {
    await readySelection();
    return session.withSelectedProject((project) => withProjectMutation(project.projectRoot, () => action(project)));
  }
  async function runMutation(action) {
    return performQueuedProjectOperation(action, true);
  }
  async function runArtifact(action) {
    return performQueuedProjectOperation(action, false);
  }
  async function performQueuedProjectOperation(action, authoredWrite) {
    return runRead((project, access) =>
      withProjectMutation(
        project.projectRoot,
        async () => {
          await access.ensureFresh();
          return action(project, access);
        },
        { authoredWrite },
      ),
    );
  }
  async function runTransaction(action) {
    return runRead(action);
  }
  async function selectProject(input) {
    await ready();
    const previousProjectRoot = session.selectedProject?.projectRoot;
    const candidate = previousProjectRoot === undefined ? undefined : await session.discover(input.projectPath);
    if (candidate && candidate.projectRoot !== previousProjectRoot) await webPreview.stop();
    const discovered = await session.select(input);
    if (previousProjectRoot !== undefined && previousProjectRoot !== discovered.projectRoot) {
      emulator.forgetProject();
    }
    initialSelectionError = undefined;
    await emulator.rebind(discovered.projectRoot);
    return discovered;
  }
  async function createProject(create, select = false) {
    await ready();
    const previousProjectRoot = session.selectedProject?.projectRoot;
    const project = await create();
    if (select) {
      if (previousProjectRoot !== undefined && previousProjectRoot !== project.projectRoot) {
        await webPreview.stop();
        emulator.forgetProject();
      }
      await session.select({ projectPath: project.projectPath, allowStarter: true });
      initialSelectionError = undefined;
    }
    await emulator.rebind(session.selectedProject?.projectRoot ?? project.projectRoot);
    return project;
  }
  const context = {
    session,
    emulator,
    webPreview,
    deviceCapture,
    chromatic,
    configuredToolchain,
    deviceAssetsRoot: DEVICE_ASSETS,
    toolResult,
    errorResult,
    safely,
    ready,
    selectedProject,
    selectProject,
    createProject,
    runActivity,
    runRead,
    runMutation,
    runArtifact,
    runProjectArtifact,
    runProjectRead,
    runProjectMutation,
    runTransaction,
  };
  for (const register of TOOL_DOMAINS) register(server, context);
  return {
    server,
    close: () => {
      emulator.beginClosing();
      return (closePromise ??= (async () => {
        const outcomes = await Promise.allSettled([
          chromatic.close(),
          webPreview.dispose(),
          deviceCapture.dispose(),
          emulator.close(),
        ]);
        session.close();
        await server.close();
        const failures = outcomes.filter((outcome) => outcome.status === "rejected").map((outcome) => outcome.reason);
        if (failures.length) throw new AggregateError(failures, "One or more plugin services did not close cleanly");
      })());
    },
  };
}
async function main() {
  const { server, close } = createGbStudioServer();
  const transport = new StdioServerTransport();
  let stopping = false;
  const shutdown = () => {
    if (stopping) return;
    stopping = true;
    void close().catch((error) => {
      const message = error instanceof Error ? error.message : String(error);
      process.stderr.write(`${SERVER_NAME}: ${message}\n`);
      process.exitCode = 1;
    });
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
  process.on("SIGHUP", shutdown);
  process.stdin.once("end", shutdown);
  process.stdin.once("close", shutdown);
  await server.connect(transport);
}
const entrypoint = process.argv[1];
if (entrypoint && import.meta.url === pathToFileURL(path.resolve(entrypoint)).href) {
  main().catch((error) => {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`${SERVER_NAME}: ${message}\n`);
    process.exitCode = 1;
  });
}
export { createGbStudioServer };
