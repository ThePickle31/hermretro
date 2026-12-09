import assert from "node:assert/strict";
import test from "node:test";

import { recordingLimits } from "../../engine/src/recording/recording-common.js";

test("a recording kept with a recentFrameCount reads without it", () => {
  assert.deepEqual(recordingLimits({ sampleEveryFrames: 2, recentFrameCount: 12, maxFrames: 100 }), {
    sampleEveryFrames: 2,
    maxBytes: 64 * 1024 * 1024,
    maxFrames: 100,
    maxWallTimeMs: 900_000,
  });
});

test("a recording option nothing knows is refused", () => {
  assert.throws(() => recordingLimits({ speed: 2 }), /^Error: Unknown recording options: speed$/);
});
