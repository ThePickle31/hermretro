// engine/src/emulator/emulator.js: what the emulator's inspection, recording review and clip tools check before they
// ask the worker, and what they send it when the checks pass (an inspection with a worker running, as in play). Each call's outcome (the refusal, or the request as it
// reached the stand-in worker, emulator-fixture.mjs) is compared with its expected copy in
// tests/engine/emulator-checks/ (expected.mjs).
import { writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { emulatorWithStandIn } from "./emulator-fixture.mjs";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./emulator-checks/", import.meta.url));
const SESSION = "0123456789abcdef0123456789abcdef";
const DIGEST = "a".repeat(64);
const PIN = { eventCount: 3, eventDigest: DIGEST, byteLength: 120, sha256: DIGEST };

/** What a call came to: its refusal, or what the worker was sent. The project's folder is written <root>. */
async function outcome(call, root) {
  let result;
  try {
    result = { sent: await call() };
  } catch (error) {
    result = { refused: `${error.name}: ${error.message}` };
  }
  return JSON.parse(JSON.stringify(result).split(JSON.stringify(root).slice(1, -1)).join("<root>"));
}

/** Every case's outcome as JSON, a case a line. */
async function listed(cases, root) {
  const lines = [];
  for (const [name, call] of cases) lines.push(`${JSON.stringify(name)}: ${JSON.stringify(await outcome(call, root))}`);
  return `{\n${lines.join(",\n")}\n}\n`;
}

test("an inspection is checked before it is sent", async (t) => {
  const { emulator, root } = await emulatorWithStandIn(t, { folders: ["ok"] });
  // A worker running (a recording's status starts one), so an inspection that passes its checks reaches it.
  await emulator.recordingStatus({ recordingPath: path.join(root, "ok") });
  const inspect = (options) => () => emulator.inspect(options);
  const memory = (extra) => inspect({ view: "memory", region: "wram", offset: 0, length: 16, ...extra });
  await matches(
    "inspect",
    await listed(
      [
        ["no options", inspect(null)],
        ["no view", inspect({})],
        ["an unknown view", inspect({ view: "tiles" })],
        ["oam", inspect({ view: "oam" })],
        ["oam limit 0", inspect({ view: "oam", limit: 0 })],
        ["oam limit 41", inspect({ view: "oam", limit: 41 })],
        ["oam limit 1.5", inspect({ view: "oam", limit: 1.5 })],
        ["oam limit 40, flags", inspect({ view: "oam", limit: 40, visibleOnly: true, includeScanlineSummary: false })],
        ["oam visibleOnly not boolean", inspect({ view: "oam", visibleOnly: "yes" })],
        ["oam includeScanlineSummary not boolean", inspect({ view: "oam", includeScanlineSummary: 1 })],
        ["memory without a region", inspect({ view: "memory", offset: 0, length: 1 })],
        ["memory of an unknown region", memory({ region: "rom" })],
        ["vram view of wram", inspect({ view: "vram", region: "wram", offset: 0, length: 1 })],
        ["vram view of vram", inspect({ view: "vram", region: "vram", offset: 0, length: 1 })],
        ["offset -1", memory({ offset: -1 })],
        ["offset 1.5", memory({ offset: 1.5 })],
        ["length 0", memory({ length: 0 })],
        ["length 2049", memory({ length: 2049 })],
        ["length 2048", memory({ region: "vram", length: 2048 })],
        ["past the oam region", memory({ region: "oam", offset: 150, length: 20 })],
        ["the whole hram region", memory({ region: "hram", offset: 0, length: 0x7f })],
        ["bank -1", memory({ bank: -1 })],
        ["bank of oam", memory({ region: "oam", bank: 0, length: 1 })],
        ["vram bank 2", memory({ region: "vram", bank: 2 })],
        ["vram bank 1", memory({ region: "vram", bank: 1 })],
        ["wram bank 8", memory({ bank: 8 })],
        ["wram bank 7", memory({ bank: 7 })],
        ["banked wram across 4 KiB", memory({ bank: 1, offset: 0x0f00, length: 0x200 })],
      ],
      root,
    ),
  );
});

test("a recording review is checked before it is sent", async (t) => {
  const { emulator, root } = await emulatorWithStandIn(t, { folders: ["artifacts/rec"] });
  const recordingPath = path.join(root, "artifacts/rec");
  const base = { recordingPath, sessionId: SESSION, branchId: "branch-0001", fromActionIndex: 0, toActionIndex: 10 };
  const review = (options) => () => emulator.recordingReview(options);
  await matches(
    "recording-review",
    await listed(
      [
        ["no options", review(null)],
        ["a list", review([])],
        ["an unknown option", review({ ...base, extra: 1 })],
        ["no session", review({ ...base, sessionId: undefined })],
        ["a session in capitals", review({ ...base, sessionId: SESSION.toUpperCase() })],
        ["no branch", review({ ...base, branchId: undefined })],
        ["a branch of three digits", review({ ...base, branchId: "branch-001" })],
        ["a branch too long", review({ ...base, branchId: `branch-${"1".repeat(100)}` })],
        ["fromActionIndex -1", review({ ...base, fromActionIndex: -1 })],
        ["toActionIndex before fromActionIndex", review({ ...base, fromActionIndex: 5, toActionIndex: 4 })],
        ["4097 actions", review({ ...base, fromActionIndex: 0, toActionIndex: 4097 })],
        ["4096 actions far from 0", review({ ...base, fromActionIndex: 100_000, toActionIndex: 104_096 })],
        ["fromFrame alone", review({ ...base, fromFrame: 0 })],
        ["frames out of order", review({ ...base, fromFrame: 9, toFrame: 8 })],
        ["frames too far apart", review({ ...base, fromFrame: 0, toFrame: 3601 })],
        ["frames past the recording limit", review({ ...base, fromFrame: 216_001, toFrame: 216_002 })],
        ["frames", review({ ...base, fromFrame: 10, toFrame: 20 })],
        ["a null pin", review({ ...base, prefixPin: null })],
        ["a pin missing a field", review({ ...base, prefixPin: (({ sha256: _, ...rest }) => rest)(PIN) })],
        ["a pin whose sha256 is no digest", review({ ...base, prefixPin: { ...PIN, sha256: "not-a-digest" } })],
        ["a pin with an extra field", review({ ...base, prefixPin: { ...PIN, extra: 1 } })],
        ["a pin of no events", review({ ...base, prefixPin: { ...PIN, eventCount: 0 } })],
        ["a pin too long", review({ ...base, prefixPin: { ...PIN, byteLength: 512 * 1024 * 1024 + 1 } })],
        ["a pin in capitals", review({ ...base, prefixPin: { ...PIN, eventDigest: DIGEST.toUpperCase() } })],
        ["a pin", review({ ...base, prefixPin: PIN })],
        ["0 images", review({ ...base, maxImages: 0 })],
        ["9 images", review({ ...base, maxImages: 9 })],
        ["8 images", review({ ...base, maxImages: 8 })],
        ["the fewest options", review(base)],
        ["a recording that is not a folder", review({ ...base, recordingPath: path.join(root, "nothing") })],
      ],
      root,
    ),
  );
});

test("a clip is checked before it is sent", async (t) => {
  const { emulator, root } = await emulatorWithStandIn(t, { folders: ["artifacts/rec", "artifacts/clips", "elsewhere"] });
  const recordingPath = path.join(root, "artifacts/rec");
  await writeFile(path.join(root, "artifacts/clips/taken.gif"), "");
  const out = path.join(root, "artifacts/clips/new.gif");
  const clip = (options) => () => emulator.clip({ recordingPath, outputPath: out, ...options });
  const cut = (startFrame, endFrame) => ({ startFrame, endFrame });
  await matches(
    "clip",
    await listed(
      [
        ["not a gif", clip({ outputPath: path.join(root, "artifacts/clips/new.png") })],
        ["a file that exists", clip({ outputPath: path.join(root, "artifacts/clips/taken.gif") })],
        ["outside the recording and the artifacts", clip({ outputPath: path.join(root, "elsewhere/new.gif") })],
        ["inside the recording", clip({ outputPath: path.join(recordingPath, "new.gif") })],
        ["startFrame -1", clip({ startFrame: -1 })],
        ["endFrame past the recording limit", clip({ endFrame: 216_001 })],
        ["endFrame before startFrame", clip({ startFrame: 10, endFrame: 9 })],
        ["maxFrames 0", clip({ maxFrames: 0 })],
        ["maxFrames 601", clip({ maxFrames: 601 })],
        ["a range", clip({ startFrame: 10, endFrame: 20, maxFrames: 600 })],
        ["cuts with a startFrame", clip({ cuts: [cut(0, 1)], startFrame: 0 })],
        ["cuts not a list", clip({ cuts: cut(0, 1) })],
        ["no cuts", clip({ cuts: [] })],
        ["17 cuts", clip({ cuts: Array.from({ length: 17 }, (_, i) => cut(i * 2, i * 2 + 1)) })],
        ["a cut with an extra field", clip({ cuts: [{ ...cut(0, 1), speed: 2 }] })],
        ["a null cut", clip({ cuts: [null] })],
        ["a cut that ends before it starts", clip({ cuts: [cut(5, 4)] })],
        ["cuts longer than 60 seconds", clip({ cuts: [cut(0, 3_000), cut(4_000, 7_000)] })],
        // 60 seconds of game time are 3583.6 frames: 3583 fit, 3584 do not.
        ["cuts of 3583 frames", clip({ cuts: [cut(0, 1_000), cut(2_000, 4_581)] })],
        ["cuts of 3584 frames", clip({ cuts: [cut(0, 1_000), cut(2_000, 4_582)] })],
        ["cuts", clip({ cuts: [cut(0, 10), cut(20, 30)] })],
        ["the fewest options", clip({})],
      ],
      root,
    ),
  );
});

test("an observation is checked as the worker answers it", async (t) => {
  const { emulator, root } = await emulatorWithStandIn(t, { folders: ["ok"] });
  await emulator.recordingStatus({ recordingPath: path.join(root, "ok") });
  // The stand-in answers with what it was sent, which is no observation: the check refuses it.
  await matches("observe", await listed([["an answer that is no observation", () => emulator.observe()]], root));
});
