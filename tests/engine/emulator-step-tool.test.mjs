// engine/src/tool-domains/emulator.js: emulator_step's compact result names each sample's frame and the recorded
// actions by session, branch and indices; detail:"full" adds the hashes, the recording's path, the span's frames and
// pins, and a contact sheet's layout. The tool is registered on a stand-in server, its emulator a stand-in whose step
// returns two genuine-looking samples.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { PNG } from "pngjs";

const { registerEmulatorTools } = await import("../../engine/src/tool-domains/emulator.js");
const { createToolResults } = await import("../../engine/src/tool-domains/results.js");

const SPAN = {
  recordingPath: "/game/artifacts/playtests/session-1",
  sessionId: "a".repeat(32),
  branchId: "branch-0001",
  fromActionIndex: 4,
  toActionIndex: 8,
  fromFrame: 100,
  toFrame: 130,
  fromPrefixPin: { eventCount: 4 },
  prefixPin: { eventCount: 8 },
  emptyInterval: false,
};

/** A sample of frame `frame`: a blank frame with its first pixel set to the frame number, and its real hash. */
function sample(frame, inputIndex) {
  const image = new PNG({ width: 160, height: 144 });
  image.data[0] = frame;
  const png = PNG.sync.write(image);
  return {
    frame,
    inputIndex,
    sha256: createHash("sha256").update(png).digest("hex"),
    sampledButtons: [],
    pngBase64: png.toString("base64"),
  };
}

/** The step tool, its stand-in step ending at frame 130 with samples at 115 and 130 and the recording span `span`. */
function stepTool(span = SPAN) {
  const handlers = new Map();
  const observation = {
    frame: 130,
    startFrame: 100,
    advancedFrames: 30,
    activeButtons: [],
    appliedButtons: [],
    sampledButtons: [],
    samples: [sample(115, 0), sample(130, 1)],
    ...(span === undefined ? {} : { recordingSpan: span }),
  };
  const emulator = {
    perform: (action) => action(new AbortController().signal),
    service: { playStep: async () => observation },
  };
  registerEmulatorTools(
    { registerTool: (name, _config, handler) => handlers.set(name, handler) },
    { emulator, ...createToolResults((value) => value) },
  );
  return (input) =>
    handlers.get("emulator_step")(
      { inputs: [{ buttons: ["right"], frames: 30, sample: true }], ...input },
      { signal: new AbortController().signal },
    );
}

test("a compact step names each sample's frame and the recorded actions by session, branch and indices", async () => {
  const result = await stepTool()({ includeImages: false });
  assert.notEqual(result.isError, true, JSON.stringify(result.structuredContent));
  assert.deepEqual(result.structuredContent.samples, [
    { frame: 115, inputIndex: 0 },
    { frame: 130, inputIndex: 1 },
  ]);
  assert.deepEqual(result.structuredContent.recordingSpan, {
    sessionId: SPAN.sessionId,
    branchId: SPAN.branchId,
    fromActionIndex: 4,
    toActionIndex: 8,
  });
});

test("a compact step keeps a span's emptyInterval and drops its path, frames and pins", async () => {
  const result = await stepTool({ ...SPAN, toActionIndex: 4, emptyInterval: true })({ includeImages: false });
  assert.deepEqual(result.structuredContent.recordingSpan, {
    sessionId: SPAN.sessionId,
    branchId: SPAN.branchId,
    fromActionIndex: 4,
    toActionIndex: 4,
    emptyInterval: true,
  });
});

test("a compact contact sheet says only that it came or why not; full detail gives its layout and every hash", async () => {
  const step = stepTool();
  const compact = await step({ imageLayout: "contact-sheet" });
  assert.deepEqual(compact.structuredContent.contactSheet, { status: "available" });
  assert.equal(compact.content.filter((block) => block.type === "image").length, 1);
  const omitted = await step({ imageLayout: "contact-sheet", includeImages: false });
  assert.deepEqual(omitted.structuredContent.contactSheet, { status: "omitted", reason: "includeImages:false" });

  const full = await step({ imageLayout: "contact-sheet", detail: "full" });
  const sheet = full.structuredContent.contactSheet;
  assert.equal(sheet.provenance, "emulator-sample-contact-sheet");
  assert.deepEqual(
    sheet.tiles.map((tile) => tile.sha256),
    [sample(115).sha256, sample(130).sha256],
  );
  assert.deepEqual(sheet.sampleIndices, [0, 1]);
  assert.deepEqual(
    full.structuredContent.samples.map((item) => item.sha256),
    [sample(115).sha256, sample(130).sha256],
  );
  assert.deepEqual(full.structuredContent.recordingSpan, SPAN);
});
