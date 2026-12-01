// engine/src/tool-domains/emulator.js: emulator_replay with finishRecording stops the replay's recording with the
// verdict's outcome and its problems, joined, as the reason: cut to the bound, and never through a character. The tool
// is registered on a stand-in server, its emulator a stand-in whose replay ends in a scene the expectation does not name.
import assert from "node:assert/strict";
import test from "node:test";

const { registerEmulatorTools } = await import("../../engine/src/tool-domains/emulator.js");
const { createToolResults } = await import("../../engine/src/tool-domains/results.js");
const { MAX_EMULATOR_OUTCOME_REASON_LENGTH } = await import("../../engine/src/emulator/emulator-limits.js");

/** The replay tool, its replay ending in the scene `scene`, and the recording stops it asked for. */
function replayTool(scene) {
  const handlers = new Map();
  const stops = [];
  const emulator = {
    perform: (action) => action(new AbortController().signal),
    replay: async () => ({
      romSha256: "a".repeat(64),
      frame: 60,
      activeButtons: [],
      debugMode: "source",
      replay: { status: "completed", replayedActions: 1, toActionIndex: 1 },
      recording: { recordingPath: "/recording", sessionId: "session", branchId: "replay" },
      samples: [],
    }),
    inspectSource: async () => ({ scene: { name: scene, symbol: "scene_1" }, variables: [] }),
    service: {
      recordingStop: async (options) => {
        stops.push(options);
        return { status: "failed", outcome: options.outcome };
      },
    },
  };
  registerEmulatorTools(
    { registerTool: (name, _config, handler) => handlers.set(name, handler) },
    { emulator, ...createToolResults((value) => value) },
  );
  const replay = (input) => handlers.get("emulator_replay")(input, { signal: new AbortController().signal });
  return { replay, stops };
}

test("a replay stops its recording with its problems, cut to the bound before a character they would split", async () => {
  const problem = 'The replay ended in scene "';
  // The emoji's two halves fall on either side of the bound.
  const kept = problem + "x".repeat(MAX_EMULATOR_OUTCOME_REASON_LENGTH - problem.length - 1);
  const { replay, stops } = replayTool(`${kept.slice(problem.length)}😀 and on`);
  const result = await replay({ romPath: "game.gb", expect: { scene: "Title" }, finishRecording: true, includeImages: false });
  assert.notEqual(result.isError, true, JSON.stringify(result.structuredContent));
  assert.deepEqual(stops, [{ outcome: "failed", reason: kept }]);
  assert.equal(result.structuredContent.recording.outcome, "failed");
});

test("a reason within the bound is sent whole", async () => {
  const { replay, stops } = replayTool("Cave 😀");
  await replay({ romPath: "game.gb", expect: { scene: "Title" }, finishRecording: true, includeImages: false });
  assert.deepEqual(stops, [{ outcome: "failed", reason: 'The replay ended in scene "Cave 😀", not "Title".' }]);
});
