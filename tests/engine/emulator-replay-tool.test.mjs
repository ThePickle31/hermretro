// The tool is registered on a stand-in server, its emulator a stand-in whose replay ends in a scene the expectation
// does not name.
import assert from "node:assert/strict";
import test from "node:test";

const { registerEmulatorTools } = await import("../../engine/src/tool-domains/emulator.js");
const { toolResults } = await import("../../engine/src/tool-domains/results.js");
const { MAX_EMULATOR_OUTCOME_REASON_LENGTH } = await import("../../engine/src/emulator/emulator-limits.js");

/** The replay tool, its replay ending in the scene `scene` in `debugMode` with the selected game of `format`, and the
 * recording stops it asked for. */
function replayTool(scene, { debugMode = "source", format = "gbstudio" } = {}) {
  const handlers = new Map();
  const stops = [];
  const emulator = {
    perform: (action) => action(new AbortController().signal),
    replay: async () => ({
      romSha256: "a".repeat(64),
      frame: 60,
      activeButtons: [],
      debugMode,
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
    { emulator, selectedProject: async () => ({ format }), ...toolResults },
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

test("a scene or variables unread in ROM debug mode name the rebuild for a GB Studio game, and a C game's real cause", async () => {
  for (const [format, unreadable] of [
    ["gbstudio", /^The scene and variables are read only on a ROM rom_build built in this session: rebuild it/],
    ["c", /^This game is written in C: a replay reads no GB Studio scene or variables, and no rebuild changes that\. Replay this result's replay\.source\.recordingPath and branchId again with expect \{frames:'match'\} so the frames decide, and read a variable by its C name with emulator_inspect \{view:'memory', symbol, length\}\.$/],
  ]) {
    const { replay } = replayTool("Title", { debugMode: "rom", format });
    const result = await replay({ romPath: "game.gb", expect: { variables: { steps: 30 } }, includeImages: false });
    assert.equal(result.structuredContent.verdict.outcome, "needs-review", format);
    assert.match(result.structuredContent.verdict.unreadable, unreadable, format);
  }
});
