import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { displayPng, renderContactSheetPng } from "../graphics/contact-sheet.js";
import { emptyInput, pathSchema } from "./schemas.js";
import { emulatorSchemas, emulatorColorCorrection } from "./emulator-schemas.js";
import { changeSession, closeSession, readOnly, replaceSession } from "./annotations.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import { MAX_EMULATOR_BRANCH_ID_LENGTH, MAX_EMULATOR_OUTCOME_REASON_LENGTH } from "../emulator/emulator-limits.js";
import { utf16Prefix } from "../shared/values.js";
import { readCSymbol } from "../debug/c-symbols.js";

// Two instances: the SDK writes a schema used twice in a tool as a $ref, and the pinned contract has each in full.
const boundedPath = pathSchema();
const recordingPath = pathSchema();
const recordingOptionsSchema = z
  .object({
    outputPath: recordingPath
      .optional()
      .describe(
        "A new folder directly inside artifacts/playtests or artifacts/playtest-runs (the default is artifacts/playtests/session-<id>). It is removed once the game goes idle unless a check binds it, a kept result or accepted report names it, or it is archived.",
      ),
    sampleEveryFrames: z.number().int().min(1).max(3_600).optional(),
    recentFrameCount: z.number().int().min(1).max(64).optional().describe("Ignored."),
    maxBytes: z
      .number()
      .int()
      .min(65_536)
      .max(512 * 1024 * 1024)
      .optional(),
    maxFrames: z.number().int().min(1).max(216_000).optional(),
    maxWallTimeMs: z
      .number()
      .int()
      .min(1)
      .max(3_600_000)
      .optional()
      .describe(
        "The emulator's own execution time the recording may use, counted only while it runs frames: no deadline for the time between calls.",
      ),
  })
  .strict();
const MAX_REPLAY_EXPECTED_VARIABLES = 8;
const replayExpectSchema = z
  .object({
    frames: z
      .enum(["match", "ignore"])
      .optional()
      .describe(
        "match (default): a frame that differs from the recording fails; ignore: only the scene and variables decide (replay with onDivergence:'continue').",
      ),
    scene: utf16Max(z.string().trim().min(1), 256)
      .optional()
      .describe("The scene's name or symbol where the replay ends, read in source debug mode."),
    variables: z
      .record(utf16Max(z.string().trim().min(1), 256), z.number().int().min(-32_768).max(65_535))
      .optional()
      .describe(
        `Up to ${MAX_REPLAY_EXPECTED_VARIABLES} variable names or symbols and their values where the replay ends, read in source debug mode.`,
      ),
  })
  .strict();
const initialFrameCount = z.number().int().min(0).max(3600);
const SOURCE_EXPECT_UNREADABLE =
  "The scene and variables are read only on a ROM rom_build built in this session: rebuild it and replay again.";
const C_GAME_EXPECT_UNREADABLE =
  "This game is written in C: a replay reads no GB Studio scene or variables, and no rebuild changes that. Replay the same recording, branch and toActionIndex again with expect {frames:'match'} so the frames decide, and read a variable by its C name with emulator_inspect {view:'memory', symbol, length}.";
/** Said in a step's result when the emulator stopped during its debug read, so the step never reads as a plain success. */
function lostSession(observation) {
  const recorded = observation.recordingSpan !== undefined;
  return {
    status: "lost",
    recording: recorded ? "interrupted" : "none",
    recovery: recorded
      ? "The recording kept this step's inputs (recordingSpan) and ends interrupted: emulator_recording status reads it. emulator_run starts a new session."
      : "emulator_run starts a new session.",
  };
}

export function registerEmulatorTools(server, context) {
  const { emulator, toolResult, errorResult, safely, selectedProject } = context;
  async function readSymbol({ view, symbol, region, offset, bank, length }) {
    if (
      view !== "memory" ||
      region !== undefined ||
      offset !== undefined ||
      bank !== undefined ||
      length === undefined
    ) {
      throw new Error("A read by symbol is the memory view with symbol and length, and no region, offset or bank.");
    }
    return readCSymbol(emulator.service, await selectedProject(), symbol, length);
  }
  server.registerTool(
    "emulator_run",
    {
      title: "Run an actual GB/GBC ROM",
      description:
        "Start or reuse an isolated headless PyBoy session for the intended genuine ROM. Use it for gameplay checks even when the browser is unavailable, locked or unreachable; no browser session is required. If PyBoy is missing, follow the setup skill's emulator component. Continue with emulator_step/emulator_observe and use emulator_review for retained evidence. Unchanged ROMs retain their live frame and controller state; recording starts a clean bounded recorded boot. Source debugging (emulator_debug) is on when rom_build captured debug artifacts for this exact ROM in this session. This does not verify browser UI or drive physical hardware.",
      inputSchema: z
        .object({
          romPath: boundedPath.describe("Use the exact cartridge path returned by rom_build or rom_inspect."),
          cgb: z
            .boolean()
            .optional()
            .describe(
              "On a fresh boot, omit to follow the cartridge default; false forces monochrome DMG, true requests color hardware.",
            ),
          initialFrames: initialFrameCount
            .optional()
            .describe(
              "Frames to advance on a fresh boot only; defaults to 120. Reusing a running ROM does not advance it.",
            ),
          restart: z
            .boolean()
            .optional()
            .describe(
              "Set true for an intentional fresh boot; otherwise an unchanged ROM reuses its current frame and inputs.",
            ),
          recording: z
            .union([z.literal(false), recordingOptionsSchema])
            .optional()
            .describe(
              "Use an options object (including {}) for a fresh recorded boot; omit or use false to leave recording off for a new boot.",
            ),
          debugMode: z
            .enum(["rom", "source"])
            .optional()
            .describe(
              "Omit for source when rom_build captured debug artifacts for this exact cartridge in this session, else rom; source requires them; rom turns source debugging off.",
            ),
        })
        .strict(),
      annotations: replaceSession,
    },
    async ({ romPath, debugMode, ...options }, extra) =>
      safely(() => emulator.perform((signal) => emulator.run(romPath, options, debugMode, signal), extra.signal)),
  );
  server.registerTool(
    "emulator_replay",
    {
      title: "Replay a recorded attempt on a ROM",
      description:
        "Boot a ROM, usually one rom_build just rebuilt, the way a recorded attempt booted and play that attempt's inputs again in one call, comparing every frame with the attempt's (coverage:'retained-frames' when an older recording kept only its sampled images). Use it after each rebuild instead of replaying a route by hand. By default the replay stops at the first frame that differs and returns the recorded and replayed images; onDivergence:'continue' plays every input and reports the first difference; toActionIndex replays only up to that action (a recordingSpan's toActionIndex). A replay that starts ends the current session (a refused one leaves it running); the new session stays open where the replay ended, with the last recorded buttons still held, and is recorded as a new attempt (recording:false records nothing), so emulator_step, checkpoints and review continue from there. A cartridge with a real-time clock replays best effort (deterministic:false). Images are the source's retained frame (expected, when it kept one there), the replay's frame at the difference (actual) and the final frame (end). replay.endedSession names the session it ended (with its recording, which it finished when still recording). expect asks for a verdict in the same call (passed, failed, or needs-review when the scene or variables could not be read), and finishRecording stops the replay's recording with that verdict as its outcome, also in the same call, so no other call can come between.",
      inputSchema: z
        .object({
          romPath: boundedPath.describe(
            "The ROM to replay on: the exact cartridge path returned by rom_build or rom_inspect.",
          ),
          recordingPath: boundedPath
            .optional()
            .describe(
              "The recorded attempt to replay; defaults to the source of a replay that stopped before the end of its route, else the current or most recent recording.",
            ),
          sessionId: z
            .string()
            .regex(/^[0-9a-f]{32}$/u)
            .optional()
            .describe(
              "The attempt's sessionId: the replay is refused, leaving the current session running, when recordingPath holds another attempt.",
            ),
          branchId: utf16Max(z.string(), MAX_EMULATOR_BRANCH_ID_LENGTH)
            .regex(/^branch-[0-9]{4,}$/u)
            .optional()
            .describe("The attempt's branch to replay; defaults to its current branch."),
          toActionIndex: z
            .number()
            .int()
            .min(0)
            .max(Number.MAX_SAFE_INTEGER)
            .optional()
            .describe(
              "Replay the attempt's actions up to and including this index, such as a recordingSpan's toActionIndex; defaults to all of them.",
            ),
          onDivergence: z
            .enum(["stop", "continue"])
            .optional()
            .describe(
              "stop (default) ends the replay at the first frame that differs; continue plays every input anyway.",
            ),
          recording: z
            .union([z.literal(false), recordingOptionsSchema])
            .optional()
            .describe(
              "The replay is recorded with the source attempt's limits; an options object overrides them; false records nothing.",
            ),
          expect: replayExpectSchema
            .optional()
            .describe("What the replay must end in; the result's verdict judges it."),
          finishRecording: z
            .boolean()
            .optional()
            .describe(
              "true stops the replay's recording where it ended, with the verdict as its outcome; needs a recorded replay.",
            ),
          debugMode: z
            .enum(["rom", "source"])
            .optional()
            .describe(
              "Omit for source when rom_build captured debug artifacts for this exact cartridge in this session, else rom; source requires them; rom turns source debugging off.",
            ),
          includeImages: z.boolean().optional().describe("Set false to receive the report without images."),
          scale: z
            .number()
            .int()
            .min(1)
            .max(4)
            .optional()
            .describe("Enlarge returned images 1–4× with square pixels; image hashes stay those of the native frames."),
          colorCorrection: emulatorColorCorrection.optional(),
        })
        .strict(),
      annotations: replaceSession,
    },
    async (
      { romPath, debugMode, includeImages = true, scale, colorCorrection, expect, finishRecording = false, ...options },
      extra,
    ) => {
      try {
        if (finishRecording && options.recording === false)
          throw new EmulatorError("finishRecording stops the replay's recording; leave recording on");
        if (expect?.frames === "ignore" && expect.scene === undefined && expect.variables === undefined)
          throw new EmulatorError("expect checks nothing: give a scene or variables, or leave frames as match");
        if (
          expect?.variables !== undefined &&
          !(
            Object.keys(expect.variables).length >= 1 &&
            Object.keys(expect.variables).length <= MAX_REPLAY_EXPECTED_VARIABLES
          )
        )
          throw new EmulatorError(`expect.variables names 1 to ${MAX_REPLAY_EXPECTED_VARIABLES} variables`);
        return await emulator.perform(async (signal) => {
          const replayed = await emulator.replay(romPath, options, debugMode, signal);
          const colors = frameColors(replayed, colorCorrection);
          const verdict =
            expect === undefined && !finishRecording ? undefined : await replayVerdict(replayed, expect ?? {});
          let recording =
            replayed.recording === undefined
              ? undefined
              : {
                  recordingPath: replayed.recording.recordingPath,
                  sessionId: replayed.recording.sessionId,
                  branchId: replayed.recording.branchId,
                };
          if (finishRecording && recording !== undefined) {
            const reason = utf16Prefix(
              [...verdict.problems, ...(verdict.unreadable === undefined ? [] : [verdict.unreadable])].join(" "),
              MAX_EMULATOR_OUTCOME_REASON_LENGTH,
            );
            try {
              const stopped = await emulator.service.recordingStop({
                outcome: verdict.outcome,
                ...(reason ? { reason } : {}),
              });
              recording = { ...recording, status: stopped.status, outcome: stopped.outcome };
            } catch (error) {
              recording = { ...recording, finishError: error instanceof Error ? error.message : String(error) };
            }
          }
          const result = toolResult({
            romSha256: replayed.romSha256,
            frame: replayed.frame,
            activeButtons: replayed.activeButtons,
            debugMode: replayed.debugMode,
            ...(replayed.sourceDebug === undefined ? {} : { sourceDebug: replayed.sourceDebug }),
            replay: replayed.replay,
            ...(verdict === undefined ? {} : { verdict }),
            ...(recording === undefined ? {} : { recording }),
            images: replayed.samples.map(({ role, frame, sha256 }) => ({ role, frame, sha256 })),
            imageDelivery: {
              status: includeImages ? "available" : "omitted",
              ...(includeImages && scale !== undefined ? { scale } : {}),
              ...(includeImages && colorCorrection !== undefined ? { colorCorrection: colors } : {}),
            },
          });
          if (includeImages) {
            for (const sample of replayed.samples)
              result.content.push({
                type: "image",
                data: framePng(sample, colors, scale).toString("base64"),
                mimeType: "image/png",
              });
          }
          return result;
        }, extra.signal);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
  async function replayVerdict(replayed, expect) {
    const { replay } = replayed;
    const problems = [];
    if ((expect.frames ?? "match") === "match" && replay.status === "diverged") {
      const at = replay.divergence;
      problems.push(
        `Frame ${at.frame} (action ${at.actionIndex}) differs from the recording; the last matching frame was ${at.lastMatchedFrame}.`,
      );
    } else if (replay.replayedActions !== replay.toActionIndex) {
      problems.push(`The replay played ${replay.replayedActions} of ${replay.toActionIndex} actions.`);
    }
    const names = Object.keys(expect.variables ?? {});
    const judged = (unreadable, observed) => ({
      outcome: problems.length ? "failed" : unreadable === undefined ? "passed" : "needs-review",
      problems,
      ...(unreadable === undefined ? {} : { unreadable }),
      ...(observed === undefined ? {} : { observed }),
    });
    if (expect.scene === undefined && names.length === 0) return judged();
    if (replayed.debugMode !== "source") {
      const project = await selectedProject().catch(() => undefined);
      return judged(project?.format === "c" ? C_GAME_EXPECT_UNREADABLE : SOURCE_EXPECT_UNREADABLE);
    }
    let state;
    try {
      state = await emulator.inspectSource({
        includeScene: expect.scene !== undefined,
        referenceLimit: 0,
        ...(names.length ? { variableNames: names } : { variableIds: [] }),
      });
    } catch (error) {
      return judged(error instanceof Error ? error.message : String(error));
    }
    const observed = {};
    if (expect.scene !== undefined) {
      observed.scene = state.scene?.name ?? null;
      if (expect.scene !== state.scene?.name && expect.scene !== state.scene?.symbol)
        problems.push(
          `The replay ended in scene ${JSON.stringify(observed.scene)}, not ${JSON.stringify(expect.scene)}.`,
        );
    }
    if (names.length) {
      if (state.variables.length !== names.length)
        return judged("expect.variables names one variable twice: name it once.", observed);
      observed.variables = {};
      names.forEach((name, index) => {
        const variable = state.variables[index];
        observed.variables[name] = variable.value;
        if (expect.variables[name] !== variable.value && expect.variables[name] !== variable.unsignedValue)
          problems.push(`${name} is ${variable.value} where the replay ended, not ${expect.variables[name]}.`);
      });
    }
    return judged(undefined, observed);
  }
  function compactObservation(observation) {
    return {
      frame: observation.frame,
      startFrame: observation.startFrame,
      advancedFrames: observation.advancedFrames,
      activeButtons: observation.activeButtons,
      sampledButtons: observation.sampledButtons,
      samples: observation.samples.map(({ frame, inputIndex }) => ({
        frame,
        ...(inputIndex === undefined ? {} : { inputIndex }),
      })),
      ...(observation.recordingSpan === undefined ? {} : { recordingSpan: compactSpan(observation.recordingSpan) }),
    };
  }
  function compactSpan({ sessionId, branchId, fromActionIndex, toActionIndex, emptyInterval }) {
    return { sessionId, branchId, fromActionIndex, toActionIndex, ...(emptyInterval ? { emptyInterval } : {}) };
  }
  function frameColors(observation, colorCorrection) {
    return colorCorrection === "chromatic" && observation.cgb === true ? "chromatic" : "none";
  }
  function framePng(sample, colors, scale) {
    return displayPng(Buffer.from(sample.pngBase64, "base64"), { colorCorrection: colors, magnification: scale ?? 1 });
  }
  function observationImages(observation, imageLayout, scale, colors, signal) {
    try {
      if (imageLayout !== "contact-sheet") {
        return { pngs: observation.samples.map((sample) => framePng(sample, colors, scale)) };
      }
      const { png, ...sheet } = renderContactSheetPng({
        signal,
        ...(scale === undefined ? {} : { magnification: scale }),
        colorCorrection: colors,
        title: "RUNTIME SAMPLES / GAPS NOT SHOWN",
        subtitle: `FRAMES ${observation.startFrame}-${observation.frame} / ${observation.samples.length} SAMPLES / NO EXTRA STEPS`,
        images: observation.samples.map((sample) => ({
          png: Buffer.from(sample.pngBase64, "base64"),
          sha256: sample.sha256,
          label: `FRAME ${sample.frame}`,
          caption: `INPUT ${sample.sampledButtons.length ? sample.sampledButtons.join(" + ") : "NONE"}`,
        })),
      });
      return { pngs: [png], sheet };
    } catch (cause) {
      const error = new EmulatorError(
        `Image delivery failed: ${cause instanceof Error ? cause.message : "unknown composition failure"}. Recover with observe or recorded review, not another step.`,
        { cause },
      );
      error.execution = observation.execution ?? {
        status: "completed",
        startFrame: observation.startFrame,
        frame: observation.frame,
        advancedFrames: observation.advancedFrames,
        appliedButtons: observation.appliedButtons,
        sampledButtons: observation.sampledButtons,
      };
      error.imageDelivery = {
        status: "failed",
        recovery:
          "Use emulator_observe or emulator_review with individual native images. Do not repeat delivered input.",
      };
      throw error;
    }
  }
  // The sheet's labels already name each tile's frame and input, so the compact result says only that it came.
  function contactSheetResult(observation, sheet, detail) {
    if (sheet === undefined) return { status: "omitted", reason: "includeImages:false" };
    if (detail !== "full") return { status: "available" };
    return {
      status: "available",
      provenance: "emulator-sample-contact-sheet",
      ...sheet,
      sampleIndices: observation.samples.map((_, index) => index),
      extraFramesAdvanced: 0,
    };
  }
  function observationResult(
    observation,
    {
      includeImages = true,
      imageLayout = "individual",
      scale,
      colorCorrection,
      detail = "compact",
      liveState,
      session,
      watchResult,
    },
    signal,
  ) {
    const colors = frameColors(observation, colorCorrection);
    const images = includeImages ? observationImages(observation, imageLayout, scale, colors, signal) : { pngs: [] };
    const result = toolResult({
      ...(detail === "full"
        ? {
            ...observation,
            samples: observation.samples.map(({ pngBase64: _bytes, ...sample }) => sample),
            genuineEmulatorFrames: true,
          }
        : compactObservation(observation)),
      ...watchResult,
      ...(liveState === undefined ? {} : { debug: liveState }),
      ...(session === undefined ? {} : { session }),
      imageDelivery: {
        status: includeImages ? "available" : "omitted",
        sampleCount: observation.samples.length,
        ...(includeImages && imageLayout === "individual" && scale !== undefined ? { scale } : {}),
        ...(includeImages && colorCorrection !== undefined ? { colorCorrection: colors } : {}),
      },
      ...(imageLayout === "contact-sheet"
        ? { contactSheet: contactSheetResult(observation, images.sheet, detail) }
        : {}),
    });
    for (const png of images.pngs)
      result.content.push({ type: "image", data: png.toString("base64"), mimeType: "image/png" });
    return result;
  }
  server.registerTool(
    "emulator_step",
    {
      title: "Play exact frames and observe the result",
      description:
        "Hold exact button sets for exact native frames and return genuine sampled PNGs. Give buttons and frames for one held set, or inputs for an ordered sequence run in this one call (at most 64 inputs, 3,600 frames and 8 samples in all): send a press, wait and press again as one inputs list, not as repeated identical calls. Each set is complete: buttons persist after the call, the same set does not release/repress them, and [] is neutral. Nothing advances between calls. By default the last frame is sampled and the result is compact; ask for more samples with sampleCount or sample:true, larger images with scale, or every field with detail:'full'. Optional imageLayout:'contact-sheet' lays out the SAME samples with frame/input labels, adding no steps or captures. To see the player, actors, dialogue or variables after the inputs, add debug (emulator_debug's selectors) instead of calling emulator_debug after the step. To play until something happens (a scene starts, a text box shows, a variable or the player's position crosses a value), give until with long inputs instead of stepping a few frames at a time; watch reports the scene and variable changes with their frames. Errors separate confirmed execution from image delivery: never repeat input merely to recover an image. To look without advancing, use emulator_observe. After emulator_recording stop, steps are refused until emulator_run boots again or emulator_replay, given the recordingPath and branchId stop returned, continues from the recording. colorCorrection:'chromatic' shows color-hardware frames as the Chromatic does.",
      inputSchema: emulatorSchemas.emulatorStep,
      annotations: changeSession,
    },
    async ({ includeImages, imageLayout, scale, colorCorrection, detail, debug, until, watch, ...options }, extra) => {
      try {
        return await emulator.perform(async (signal) => {
          const watched =
            until === undefined && watch === undefined ? undefined : await emulator.stepWatch({ until, watch });
          const { watch: answer, ...observation } = await emulator.service.playStep(options, signal, watched?.plan);
          const liveState = debug === undefined ? undefined : await emulator.stepLiveState(debug);
          const session = liveState?.error !== undefined && !emulator.active ? lostSession(observation) : undefined;
          const watchResult = watched?.describe(answer);
          return observationResult(
            observation,
            { includeImages, imageLayout, scale, colorCorrection, detail, liveState, session, watchResult },
            signal,
          );
        }, extra.signal);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
  server.registerTool(
    "emulator_observe",
    {
      title: "Observe the current genuine framebuffer",
      description:
        "Return the current real 160×144 framebuffer and frame/input metadata without advancing frames, changing controller state, writing files, or appending recording events. Optional scale enlarges the image; imageLayout:'contact-sheet' labels that same image in memory; the individual PNG remains the default. The result is compact unless detail:'full'. It accepts no actions. Applied input and last-sampled input are reported separately. colorCorrection:'chromatic' shows color-hardware frames as the Chromatic does. Use emulator_step to play.",
      inputSchema: emulatorSchemas.emulatorObserve,
      annotations: readOnly,
    },
    async (options, extra) => {
      try {
        return await emulator.perform(
          async (signal) => observationResult(await emulator.service.observe(), options, signal),
          extra.signal,
        );
      } catch (error) {
        return errorResult(error);
      }
    },
  );
  server.registerTool(
    "emulator_inspect",
    {
      title: "Inspect bounded emulator state",
      description:
        "Read hardware OAM or bounded memory (up to 2,048 bytes) without advancing frames. The memory and vram views require region, offset and length; vram accepts only region:'vram'. visibleOnly, limit and includeScanlineSummary apply only to the oam view. In a game written in C, the memory view reads a variable by its C name with symbol and length. For a GB Studio game's variables, scene names, actor positions or dialogue state, use emulator_debug.",
      inputSchema: emulatorSchemas.emulatorInspect,
      annotations: readOnly,
    },
    async (input) =>
      safely(() =>
        emulator.perform(async () => {
          if (input.symbol !== undefined) return readSymbol(input);
          let inspection;
          switch (input.view) {
            case "oam":
              inspection = {
                view: "oam",
                ...(input.visibleOnly === undefined ? {} : { visibleOnly: input.visibleOnly }),
                ...(input.limit === undefined ? {} : { limit: input.limit }),
                ...(input.includeScanlineSummary === undefined
                  ? {}
                  : { includeScanlineSummary: input.includeScanlineSummary }),
              };
              break;
            case "memory":
            case "vram":
              if (input.region === undefined || input.offset === undefined || input.length === undefined) {
                throw new Error("Memory inspection requires a named region, offset, and bounded byte length.");
              }
              inspection = {
                view: input.view,
                region: input.region,
                offset: input.offset,
                length: input.length,
                ...(input.bank === undefined ? {} : { bank: input.bank }),
              };
              break;
          }
          return emulator.service.inspect(inspection);
        }),
      ),
  );
  server.registerTool(
    "emulator_audio",
    {
      title: "Check which sound channels the game drives",
      description:
        "Read the Game Boy sound hardware's registers on the current frame without advancing. active is true when the sound hardware is on and a channel (pulse1, pulse2, wave, noise) is enabled, its DAC on and sent to a speaker; each channel reports active, enabled, dac, panned, and startVolume (pulse and noise envelope start, 0–15) or outputLevel (wave). Registers show what the game drives, not what comes out: a pulse or noise note whose envelope has faded stays active until the next note or cut. This is one frame: check a short sound effect on the frames just after it starts. A song keeps its channels active between notes.",
      inputSchema: emptyInput,
      annotations: readOnly,
    },
    async () => safely(() => emulator.perform(() => emulator.service.audio())),
  );
  server.registerTool(
    "emulator_status",
    {
      title: "Inspect active emulator state",
      description:
        "With a ROM open, report its identity, native frame count, paused clock, execution time, recording limits, screen size, and held buttons without advancing. To check whether an emulator is active without starting a worker, use session_status and read emulatorActive.",
      inputSchema: emptyInput,
      annotations: readOnly,
    },
    async () =>
      safely(async () => ({
        ...(await emulator.service.status()),
        debugMode: emulator.debugMode,
      })),
  );
  server.registerTool(
    "emulator_close",
    {
      title: "Close active emulator session",
      description:
        "Cancel queued or in-flight play/build work, retain recording evidence, stop the isolated worker, and wait for cleanup. Safe to repeat; never deletes prior attempts.",
      inputSchema: emptyInput,
      annotations: closeSession,
    },
    async () =>
      safely(async () => {
        await emulator.close();
        return { closed: true };
      }),
  );
}
