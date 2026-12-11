// No ROM runs here: the PyBoy worker is never started.
import assert from "node:assert/strict";
import { mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { EmulatorSession } from "../../engine/src/emulator/emulator-session.js";

async function emulatorSession(t, authorized = (root) => root, projectFile = "project.gbsproj") {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-emulator-session-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  const session = { authorizedOperationRoot: (projectRoot = root) => authorized(projectRoot) };
  const emulator = new EmulatorSession({
    projectRoot: root,
    serviceOptions: {},
    session,
    ready: async () => undefined,
    selectedProject: async () => ({
      projectRoot: root,
      projectPath: path.join(root, projectFile),
      format: projectFile === "gbdk.json" ? "c" : "distributed",
    }),
    errorResult: (error) => ({ structuredContent: { error: error.message, code: error.code } }),
  });
  t.after(() => emulator.close());
  return { emulator, root };
}

function deferred() {
  let resolve;
  const promise = new Promise((done) => (resolve = done));
  return { promise, resolve };
}

test("operations run one at a time, in the order they came", async (t) => {
  const { emulator } = await emulatorSession(t);
  const first = deferred();
  const order = [];
  const one = emulator.perform(async () => {
    order.push("one starts");
    await first.promise;
    order.push("one ends");
    return 1;
  });
  const two = emulator.perform(async () => {
    order.push("two");
    return 2;
  });
  try {
    await new Promise((done) => setImmediate(done));
    assert.deepEqual(order, ["one starts"]);
  } finally {
    first.resolve();
  }
  assert.deepEqual(await Promise.all([one, two]), [1, 2]);
  assert.deepEqual(order, ["one starts", "one ends", "two"]);
});

test("a cancellation aborts the running operation and drops the waiting ones", async (t) => {
  const { emulator } = await emulatorSession(t);
  const running = deferred();
  let signal;
  const one = emulator.perform(async (given) => {
    signal = given;
    await running.promise;
    return "ran";
  });
  const waiting = emulator.perform(async () => "never");
  let cancelled;
  try {
    await new Promise((done) => setImmediate(done));
    cancelled = emulator.cancel();
    assert.equal(signal.aborted, true);
    assert.throws(() => emulator.perform(async () => "during"), { code: "EMULATOR_BUSY" });
  } finally {
    // Released whatever the assertions found, so the teardown's close is not left waiting on it.
    running.resolve();
  }
  assert.equal(await one, "ran");
  await assert.rejects(waiting, { code: "EMULATOR_OPERATION_CANCELLED" });
  assert.deepEqual(await cancelled, { cancelled: true, closed: true });
  assert.equal(await emulator.perform(async () => "after"), "after");
});

test("a closing server starts no emulator work", async (t) => {
  const { emulator } = await emulatorSession(t);
  emulator.beginClosing();
  assert.throws(() => emulator.perform(async () => "late"), { code: "EMULATOR_OPERATION_CANCELLED" });
});

test("the emulator is driven only on the root the session authorizes", async (t) => {
  let authorized;
  const { emulator, root } = await emulatorSession(t, (projectRoot) => authorized ?? projectRoot);
  assert.equal(emulator.authorizedRoot(), root);
  authorized = path.join(root, "elsewhere");
  assert.throws(() => emulator.authorizedRoot(), /The emulator workspace binding is changing/);
  await assert.rejects(() => emulator.performAuthorized(async () => "unauthorized"), /binding is changing/);
});

test("without a build's source context the session debugs the ROM only", async (t) => {
  const { emulator, root } = await emulatorSession(t);
  assert.equal(emulator.debugMode, "rom");
  await writeFile(path.join(root, "game.gbc"), Buffer.alloc(32 * 1024));
  await assert.rejects(() => emulator.run(path.join(root, "game.gbc"), {}, "source"), {
    code: "SOURCE_DEBUG_UNAVAILABLE",
    message: /^No build in this session captured debug artifacts for this ROM in the selected project\. Rebuild it/,
  });
  await assert.rejects(() => emulator.inspectSource({}), { code: "SOURCE_DEBUG_DISABLED" });
  // A step's debug read reports the refusal as data: the step has already run.
  const live = await emulator.stepLiveState({});
  assert.equal(live.code, "SOURCE_DEBUG_DISABLED");
  assert.match(live.error, /runs without source debugging/);
});

test("a game written in C is told GB Studio's source debugging does not apply to it, and what does", async (t) => {
  const { emulator, root } = await emulatorSession(t, undefined, "gbdk.json");
  await writeFile(path.join(root, "game.gbc"), Buffer.alloc(32 * 1024));
  const told = { message: /^This game is written in C: GB Studio's source debugging .* no rebuild changes that\. Read a variable by its C name with emulator_inspect .* while the emulator runs the selected game's default build, build\/game\.gbc \(rom_build without outputPath\)/ };
  await assert.rejects(() => emulator.run(path.join(root, "game.gbc"), {}, "source"), { code: "SOURCE_DEBUG_UNAVAILABLE", ...told });
  await assert.rejects(() => emulator.inspectSource({}), { code: "SOURCE_DEBUG_DISABLED", ...told });
  await assert.rejects(() => emulator.stepWatch({ until: {} }), { code: "SOURCE_DEBUG_DISABLED", ...told });
  const live = await emulator.stepLiveState({});
  assert.equal(live.code, "SOURCE_DEBUG_DISABLED");
  assert.match(live.error, told.message);
});
