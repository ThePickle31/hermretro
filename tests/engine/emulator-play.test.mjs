// engine/src/emulator/emulator.js: the emulator as a session is played. How a service is made (its project, Python,
// worker and request timeout), a ROM opened with the stand-in worker (emulator-fixture.mjs) and opened again, the input
// and replay checks, and what a step that failed tells of its execution and its images. Each outcome is compared with
// its expected copy in tests/engine/emulator-play/ (expected.mjs).
import { chmod, mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { EmulatorService } from "../../engine/src/emulator/emulator.js";
import { emulatorWithStandIn } from "./emulator-fixture.mjs";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./emulator-play/", import.meta.url));
const WORKER = fileURLToPath(new URL("./fake-emulator-worker.mjs", import.meta.url));
const SESSION = "0123456789abcdef0123456789abcdef";

/** What a call came to: its refusal with what it carries, or what it returned, the given folders written by name. */
async function outcome(call, names) {
  let result;
  try {
    result = { returned: await call() };
  } catch (error) {
    result = {
      refused: `${error.name}: ${error.message}`,
      ...(error.execution === undefined ? {} : { execution: error.execution }),
      ...(error.imageDelivery === undefined ? {} : { imageDelivery: error.imageDelivery }),
      ...(error.cleanup === undefined ? {} : { cleanup: error.cleanup }),
    };
  }
  let text = JSON.stringify(result);
  for (const [value, name] of names) text = text.split(JSON.stringify(value).slice(1, -1)).join(name);
  return JSON.parse(text);
}

/** Every case's outcome as JSON, a case a line, each case run after the one before. */
async function listed(cases, names) {
  const lines = [];
  for (const [name, call] of cases) lines.push(`${JSON.stringify(name)}: ${JSON.stringify(await outcome(call, names))}`);
  return `{\n${lines.join(",\n")}\n}\n`;
}

test("a service is made from its project, Python, worker and request timeout", async (t) => {
  // The service falls back on these when not told: none of them here, whatever the machine running the test sets.
  for (const name of ["GB_STUDIO_PROJECT_ROOT", "GB_STUDIO_TOOLCHAIN_ROOT", "GB_STUDIO_PYTHON"]) {
    const value = process.env[name];
    delete process.env[name];
    t.after(() => {
      if (value !== undefined) process.env[name] = value;
    });
  }
  // As the service keeps its project: the real path (on macOS the temporary folder is reached through a link).
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-emulator-made-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(path.join(root, "not-a-folder"), "");
  const python = path.join(root, "python");
  await writeFile(python, "#!/bin/sh\n");
  await chmod(python, 0o700);
  await writeFile(path.join(root, "python-not-executable"), "");
  await mkdir(path.join(root, "toolchain"));
  await mkdir(path.join(root, "rec"));
  const made = (options) => () => {
    const emulator = new EmulatorService({ projectRoot: root, pythonPath: python, workerPath: WORKER, ...options });
    return { projectRoot: emulator.projectRoot, active: emulator.active };
  };
  // A service that starts its worker: the worker's or Python's own refusal, before any request is sent.
  const started = (options) => async () => {
    const emulator = new EmulatorService({ projectRoot: root, ...options });
    try {
      return await emulator.recordingStatus({ recordingPath: path.join(root, "rec") });
    } finally {
      await emulator.close();
    }
  };
  await matches(
    "made",
    await listed(
      [
        ["a project", made({})],
        ["a project that is not there", made({ projectRoot: path.join(root, "none") })],
        ["a project that is a file", made({ projectRoot: path.join(root, "not-a-folder") })],
        ["a relative Python", made({ pythonPath: "python3" })],
        ["a toolchain that is a file", made({ pythonPath: undefined, toolchainRoot: path.join(root, "not-a-folder") })],
        ["a toolchain not there yet", made({ toolchainRoot: path.join(root, "later") })],
        ["a toolchain", made({ toolchainRoot: path.join(root, "toolchain") })],
        ["a request timeout of 0", made({ requestTimeoutMs: 0 })],
        ["a request timeout of 1.5", made({ requestTimeoutMs: 1.5 })],
        ["a worker not there", started({ pythonPath: python, workerPath: path.join(root, "none.py") })],
        ["a Python that does not run", started({ pythonPath: path.join(root, "python-not-executable"), workerPath: WORKER })],
      ],
      [[root, "<root>"]],
    ),
  );
});

/** The stand-in's project with a ROM in it, and the session it is opened in. */
async function opened(t) {
  const { emulator, root } = await emulatorWithStandIn(t, { folders: ["roms", "artifacts/rec"] });
  await writeFile(path.join(root, "roms/game.gb"), "a ROM the stand-in plays");
  return { emulator, root, names: [[root, "<root>"]] };
}

test("a ROM opens a session, and opens it again only when asked or changed", async (t) => {
  const { emulator, names } = await opened(t);
  await matches(
    "open",
    await listed(
      [
        ["a step with no session", () => emulator.playStep({ buttons: [], frames: 1 })],
        ["active before", () => emulator.active],
        ["a ROM", () => emulator.run("roms/game.gb")],
        ["active after", () => emulator.active],
        ["the same ROM again", () => emulator.run("roms/game.gb")],
        ["the same ROM restarted", () => emulator.run("roms/game.gb", { restart: true })],
        ["the same ROM in color", () => emulator.run("roms/game.gb", { cgb: true, initialFrames: 30 })],
        ["initialFrames -1", () => emulator.run("roms/game.gb", { initialFrames: -1 })],
        ["cgb not a boolean", () => emulator.run("roms/game.gb", { cgb: "yes" })],
        ["restart not a boolean", () => emulator.run("roms/game.gb", { restart: 1 })],
        ["a cancelled open", () => emulator.run("roms/game.gb", {}, AbortSignal.abort())],
        ["closed", () => emulator.close()],
        ["active once closed", () => emulator.active],
      ],
      names,
    ),
  );
});

test("an input is checked before it is sent", async (t) => {
  const { emulator, names } = await opened(t);
  await emulator.run("roms/game.gb");
  await matches(
    "input",
    await listed(
      [
        ["an unknown button", () => emulator.input("turbo", "press")],
        ["an unknown action", () => emulator.input("a", "hold")],
        ["frames 0", () => emulator.input("a", "tap", 0)],
        ["frames for a press", () => emulator.input("a", "press", 3)],
        ["a press", () => emulator.input("a", "press")],
        ["a release", () => emulator.input("b", "release")],
        ["a tap", () => emulator.input("start", "tap")],
        ["a tap of 4 frames", () => emulator.input("select", "tap", 4)],
      ],
      names,
    ),
  );
});

test("a replay's options are checked before it is sent", async (t) => {
  const { emulator, root, names } = await opened(t);
  const recordingPath = path.join(root, "artifacts/rec");
  const replay = (options, signal) => () => emulator.replay("roms/game.gb", { recordingPath, ...options }, signal);
  await matches(
    "replay",
    await listed(
      [
        ["no options", () => emulator.replay("roms/game.gb", null)],
        ["a list", () => emulator.replay("roms/game.gb", [])],
        ["an unknown option", replay({ speed: 2 })],
        ["a session in capitals", replay({ sessionId: SESSION.toUpperCase() })],
        ["a ROM not there", () => emulator.replay("roms/none.gb", { recordingPath })],
        ["toActionIndex -1", replay({ toActionIndex: -1 })],
        ["an unknown onDivergence", replay({ onDivergence: "skip" })],
        ["a cancelled replay", replay({}, AbortSignal.abort())],
        ["a replay the worker answers with no replay", replay({ sessionId: SESSION, toActionIndex: 3, onDivergence: "stop" })],
        ["a replay whose image is no PNG", replay({ toActionIndex: 4 })],
        ["active after", () => emulator.active],
      ],
      names,
    ),
  );
});

test("a step that fails tells what of it ran and what of its images to expect", async (t) => {
  const { emulator, names } = await opened(t);
  await emulator.run("roms/game.gb");
  const step = (frames) => () => emulator.playStep({ buttons: ["a"], frames });
  await matches(
    "step-failures",
    await listed(
      [
        ["a step refused by its checks", () => emulator.playStep({ buttons: ["a"], frames: 0 })],
        ["a step stopped part way", step(5)],
        ["a step stopped at its end", step(6)],
        ["a step of unknown execution", step(7)],
        ["a step refused before it ran", step(8)],
        ["a step that failed", step(9)],
        ["a step answered with no observation", step(10)],
        ["a step that ran, with no image for it", step(12)],
        ["inputs stopped at the second", () => emulator.playStep({ inputs: [{ buttons: [], frames: 5 }, { buttons: ["b"], frames: 6 }] })],
        ["a cancelled step", () => emulator.playStep({ buttons: ["a"], frames: 1 }, AbortSignal.abort())],
      ],
      names,
    ),
  );
});
