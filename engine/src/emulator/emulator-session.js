// The server's one emulator session: the PyBoy service bound to the authorized project, the queue its operations run
// in one at a time, its cancellation and closing, and what the session's builds left for it (source debug contexts and
// linker symbols, by ROM). The tools drive the emulator only through it.
import { createSourceDebugContext } from "../debug/source-debug.js";
import { compileReach } from "../debug/reach-goal.js";
import { compileStepWatch } from "../debug/step-watch.js";
import { EmulatorService } from "./emulator.js";
import { smoke, smokeWorker } from "./emulator-smoke.js";
import { PlaytestError } from "./playtest-errors.js";
import { SourceDebugError } from "../debug/source-debug-error.js";

export async function runWithSourceDebugState(current, setContext, operation) {
  setContext(undefined);
  try {
    const next = await operation.resolve();
    const running = await operation.run();
    if (next !== undefined && running.romSha256 !== next.identity.romSha256) {
      const mismatch = new PlaytestError(
        "SOURCE_DEBUG_ROM_MISMATCH",
        "The loaded emulator ROM does not match the authenticated build.",
      );
      if (operation.mismatched === undefined) throw mismatch;
      operation.mismatched(mismatch);
      return running;
    }
    setContext(next);
    return running;
  } catch (error) {
    if (current !== undefined && operation.isActive()) {
      try {
        const remaining = await operation.status();
        if (operation.isActive() && remaining.paused === true && remaining.romSha256 === current.identity.romSha256) {
          setContext(current);
        }
      } catch {
        // Restoring the previous context is best effort: the caller is given the original error.
      }
    }
    throw error;
  }
}

function sourceDebugUnavailable(error) {
  return { unavailable: { available: false, code: error.code, reason: error.message } };
}

export class EmulatorSession {
  #service;
  #serviceOptions;
  #session;
  #ready;
  #selectedProject;
  #errorResult;
  #sourceBuilds = new Map();
  // The linker symbols each official build captured with its ROM, by ROM SHA-256: the emulator worker places a ROM's
  // save signature only from these, so a checkpoint crosses only a verified rebuild.
  #buildSymbols = new Map();
  #activeSourceDebug;
  #tail = Promise.resolve();
  #generation = 0;
  #pending = 0;
  #controllers = new Set();
  #cancellation;
  #closing = false;

  /**
   * `session` is the project session that authorizes the emulator's root; `ready()` the server's initial selection;
   * `selectedProject()` the selected project, or its selection error; `errorResult` how a tool reports an error.
   */
  constructor({ projectRoot, serviceOptions, session, ready, selectedProject, errorResult }) {
    this.#serviceOptions = serviceOptions;
    this.#service = new EmulatorService({ projectRoot, ...serviceOptions });
    this.#session = session;
    this.#ready = ready;
    this.#selectedProject = selectedProject;
    this.#errorResult = errorResult;
  }

  /** The PyBoy service now bound: a project selection can replace it, so read it at each use. */
  get service() {
    return this.#service;
  }

  get active() {
    return this.#service.active;
  }

  /** "source" while a build's source debug context is attached to the running ROM, "rom" otherwise. */
  get debugMode() {
    return this.#activeSourceDebug === undefined ? "rom" : "source";
  }

  /** No new emulator work starts once the server is closing. */
  beginClosing() {
    this.#closing = true;
  }

  authorizedRoot() {
    const root = this.#session.authorizedOperationRoot();
    if (this.#service.projectRoot !== root)
      throw new Error("The emulator workspace binding is changing; select the intended project before continuing.");
    return root;
  }

  performAuthorized(action) {
    return this.perform(async () => {
      await this.#ready();
      this.authorizedRoot();
      return action();
    });
  }

  #assertIdle() {
    if (this.#closing)
      throw new PlaytestError("EMULATOR_OPERATION_CANCELLED", "The plugin is closing; no new emulator work can start.");
    if (this.#cancellation !== undefined) {
      throw new PlaytestError(
        "EMULATOR_BUSY",
        "The emulator is still closing. Wait for cleanup before starting another operation.",
      );
    }
  }

  perform(action, parentSignal) {
    this.#assertIdle();
    const generation = this.#generation;
    const controller = new AbortController();
    const cancel = () => controller.abort();
    parentSignal?.addEventListener("abort", cancel, { once: true });
    if (parentSignal?.aborted) controller.abort();
    this.#controllers.add(controller);
    this.#pending += 1;
    const operation = this.#tail.then(async () => {
      if (this.#closing || generation !== this.#generation || controller.signal.aborted) {
        throw new PlaytestError("EMULATOR_OPERATION_CANCELLED", "The queued emulator operation was cancelled.");
      }
      return action(controller.signal);
    });
    const settled = operation.finally(() => {
      this.#pending -= 1;
      this.#controllers.delete(controller);
      parentSignal?.removeEventListener("abort", cancel);
    });
    this.#tail = settled.then(
      () => undefined,
      () => undefined,
    );
    return settled;
  }

  async cancel() {
    if (this.#cancellation !== undefined) return this.#cancellation;
    this.#generation += 1;
    for (const controller of this.#controllers) controller.abort();
    const pending = this.#tail;
    const cancellation = (async () => {
      try {
        return await this.#service.control({ action: "cancel" });
      } finally {
        await pending;
        await this.#service.close();
        this.#activeSourceDebug = undefined;
      }
    })();
    this.#cancellation = cancellation;
    try {
      return await cancellation;
    } finally {
      if (this.#cancellation === cancellation) this.#cancellation = undefined;
    }
  }

  async close() {
    if (this.#cancellation !== undefined) {
      await this.#cancellation;
      return;
    }
    if (this.#pending > 0) {
      await this.cancel();
      return;
    }
    this.#generation += 1;
    const closing = (async () => {
      await this.#service.close();
      this.#activeSourceDebug = undefined;
    })();
    this.#cancellation = closing;
    try {
      await closing;
    } finally {
      if (this.#cancellation === closing) this.#cancellation = undefined;
    }
  }

  /** Binds a new service when the authorized root for `projectRoot` is not the one the service has. */
  async rebind(projectRoot) {
    const emulatorRoot = this.#session.authorizedOperationRoot(projectRoot);
    if (this.#service.projectRoot !== emulatorRoot) {
      await this.#service.close();
      this.#service = new EmulatorService({ projectRoot: emulatorRoot, ...this.#serviceOptions });
    }
  }

  /** Forgets what the last project's builds left: another project is selected. */
  forgetProject() {
    this.#sourceBuilds.clear();
    this.#buildSymbols.clear();
    this.#activeSourceDebug = undefined;
  }

  async rememberSourceBuild(result, projectPath, access) {
    if (!result.success || result.debugArtifacts === undefined) return result;
    try {
      const context = await createSourceDebugContext({ build: result, projectPath, access });
      this.#sourceBuilds.delete(context.identity.romSha256);
      this.#sourceBuilds.set(context.identity.romSha256, context);
      while (this.#sourceBuilds.size > 8) this.#sourceBuilds.delete(this.#sourceBuilds.keys().next().value);
      return { ...result, sourceDebug: { available: true, identity: context.identity } };
    } catch (error) {
      return {
        ...result,
        sourceDebug: {
          available: false,
          code: error instanceof Error && "code" in error ? error.code : "SOURCE_DEBUG_UNAVAILABLE",
          reason: error instanceof Error ? error.message : String(error),
        },
      };
    }
  }

  rememberBuildSymbols({ romSha256, noiPath, noiSha256 }) {
    this.#buildSymbols.delete(romSha256);
    this.#buildSymbols.set(romSha256, { romSha256, path: noiPath, sha256: noiSha256 });
    while (this.#buildSymbols.size > 8) this.#buildSymbols.delete(this.#buildSymbols.keys().next().value);
  }

  #withBuildSymbols(romPath, options) {
    const symbols = this.#buildSymbols.get(this.#service.romSha256(romPath));
    return symbols === undefined ? options : { ...options, symbols };
  }

  async #sourceContextForRom(romPath) {
    this.authorizedRoot();
    const digest = this.#service.romSha256(romPath);
    const context = this.#sourceBuilds.get(digest);
    if (context === undefined || context.projectPath !== (await this.#selectedProject()).projectPath) {
      throw new PlaytestError(
        "SOURCE_DEBUG_UNAVAILABLE",
        "No build in this session captured debug artifacts for this ROM in the selected project. Rebuild it with rom_build (it captures them unless captureDebugArtifacts is false) and run the ROM it returns.",
      );
    }
    await context.assertCompatibleRom(digest);
    return context;
  }

  async #automaticSourceContext(romPath) {
    try {
      return { context: await this.#sourceContextForRom(romPath) };
    } catch (error) {
      if (
        !(error instanceof PlaytestError || error instanceof SourceDebugError) ||
        !error.code.startsWith("SOURCE_DEBUG_")
      )
        throw error;
      return sourceDebugUnavailable(error);
    }
  }

  async run(romPath, options, debugMode, signal) {
    return this.#open(romPath, debugMode, signal, () =>
      this.#service.run(romPath, this.#withBuildSymbols(romPath, options), signal),
    );
  }

  async replay(romPath, options, debugMode, signal) {
    return this.#open(romPath, debugMode, signal, () =>
      this.#service.replay(romPath, this.#withBuildSymbols(romPath, options), signal),
    );
  }

  async #open(romPath, debugMode, signal, open) {
    await this.#ready();
    this.authorizedRoot();
    let chosen = { context: undefined };
    const running = await runWithSourceDebugState(
      this.#activeSourceDebug,
      (source) => {
        this.#activeSourceDebug = source;
      },
      {
        resolve: async () => {
          chosen =
            debugMode === "rom"
              ? { context: undefined }
              : debugMode === "source"
                ? { context: await this.#sourceContextForRom(romPath) }
                : await this.#automaticSourceContext(romPath);
          return chosen.context;
        },
        ...(debugMode === undefined
          ? {
              mismatched: (error) => {
                chosen = sourceDebugUnavailable(error);
              },
            }
          : {}),
        run: async () => {
          if (signal?.aborted)
            throw new PlaytestError(
              "EMULATOR_OPERATION_CANCELLED",
              "The emulator open request was cancelled before execution.",
            );
          return open();
        },
        isActive: () => signal?.aborted !== true && this.#cancellation === undefined && this.#service.active,
        status: () => this.#service.status(),
      },
    );
    const fallback = chosen.unavailable?.code === "SOURCE_DEBUG_UNAVAILABLE" ? undefined : chosen.unavailable;
    return {
      ...running,
      debugMode: chosen.context === undefined ? "rom" : "source",
      ...(fallback ? { sourceDebug: fallback } : {}),
    };
  }

  async inspectSource(input, reads = this.#service) {
    return this.#sourceDebug().inspect(reads, input);
  }

  async stepWatch(request) {
    return compileStepWatch(request, await this.#watchSymbols());
  }

  async reachGoal(request) {
    return compileReach(request, await this.#watchSymbols());
  }

  async smoke(request, signal) {
    await this.#ready();
    const projectRoot = this.authorizedRoot();
    const romSha256 = this.#service.romSha256(request.romPath);
    const { context, unavailable } = await this.#automaticSourceContext(request.romPath);
    const source =
      context === undefined
        ? { romSha256, reason: unavailable.reason }
        : { romSha256, symbols: context.watchSymbols() };
    return smoke(request, source, (plan) => smokeWorker({ ...this.#serviceOptions, projectRoot }, plan, signal));
  }

  async #watchSymbols() {
    const context = this.#sourceDebug();
    await context.assertCompatibleRom((await this.#service.status()).romSha256 ?? "");
    return context.watchSymbols();
  }

  #sourceDebug() {
    if (this.#activeSourceDebug === undefined) {
      throw new PlaytestError(
        "SOURCE_DEBUG_DISABLED",
        "This emulator session runs without source debugging. Rebuild with rom_build (it captures debug artifacts unless captureDebugArtifacts is false) and start the ROM it returns with emulator_run.",
      );
    }
    return this.#activeSourceDebug;
  }

  /**
   * A step's debug request, read on the step's last frame inside the same emulator operation. Variables are only the
   * named ones, and a refusal is returned as data: the step has already run, so it is never an error to retry. The
   * read never ends the session itself (a timeout fails only the read); its error text is bounded like the
   * engine's other reported failures.
   */
  async stepLiveState({ variableIds, variableNames, ...query }) {
    const reads = {
      status: () => this.#service.status({ keepSession: true }),
      inspect: (view) => this.#service.inspect(view, { keepSession: true }),
    };
    try {
      this.authorizedRoot();
      const named =
        variableIds === undefined && variableNames === undefined ? { variableIds: [] } : { variableIds, variableNames };
      const { scene, live, variables, limitations } = await this.inspectSource(
        { ...query, ...named, referenceLimit: 0 },
        reads,
      );
      return {
        ...(scene ? { scene: { id: scene.id, name: scene.name, type: scene.type } } : {}),
        ...(live ? { live } : {}),
        ...(variables.length > 0 ? { variables: variables.map(({ id, name, value }) => ({ id, name, value })) } : {}),
        ...(limitations ? { limitations } : {}),
      };
    } catch (cause) {
      const { error, code } = this.#errorResult(cause).structuredContent;
      return { error: error.slice(0, 2_000), code };
    }
  }
}
