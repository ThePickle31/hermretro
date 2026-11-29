// engine/src/emulator/emulator.js: the paths the emulator takes, a screenshot's, a timeline's, a recording's and a ROM's,
// each kept inside the project, refused when unsafe, redirected out of it or of the wrong kind (a recording's output
// also when it is already there), and the recording folders it selects. Each call's outcome (the refusal, or the request as it reached the stand-in worker,
// emulator-fixture.mjs) is compared with its expected copy in tests/engine/emulator-paths/ (expected.mjs).
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { emulatorWithStandIn } from "./emulator-fixture.mjs";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./emulator-paths/", import.meta.url));
const CHECKPOINT = `checkpoint-${"0".repeat(32)}`;

/** What a call came to: its refusal, or what the worker was sent, with the project's folder written <root>, the
 * folder outside it <outside> and the temporary folder both are in <tmp>. */
async function outcome(call, names) {
  let result;
  try {
    result = { sent: await call() };
  } catch (error) {
    result = { refused: `${error.name}: ${error.message}` };
  }
  let text = JSON.stringify(result);
  for (const [value, name] of names) text = text.split(JSON.stringify(value).slice(1, -1)).join(name);
  return JSON.parse(text);
}

/** Every case's outcome as JSON, a case a line. */
async function listed(cases, names) {
  const lines = [];
  for (const [name, call] of cases) lines.push(`${JSON.stringify(name)}: ${JSON.stringify(await outcome(call, names))}`);
  return `{\n${lines.join(",\n")}\n}\n`;
}

/** A project with a worker running (a recording's status starts one), a ROM, a recording, a folder that is another
 * recording, a file, and a link out to a folder beside the project. */
async function project(t) {
  const { emulator, root } = await emulatorWithStandIn(t, {
    folders: ["ok", "roms/folder.gb", "artifacts/rec", "artifacts/old-recording", "shots"],
  });
  const outside = await mkdtemp(path.join(tmpdir(), "hermretro-emulator-outside-"));
  t.after(() => rm(outside, { recursive: true, force: true }));
  await writeFile(path.join(root, "roms/game.gb"), "not really a ROM");
  await writeFile(path.join(outside, "game.gb"), "a ROM outside the project");
  await writeFile(path.join(root, "roms/notes.txt"), "a note");
  await writeFile(path.join(root, "artifacts/old-recording/recording.json"), "{}");
  await writeFile(path.join(root, "shots/taken.png"), "");
  await symlink(outside, path.join(root, "away"));
  await mkdir(path.join(root, "artifacts/existing-attempt"));
  await emulator.recordingStatus({ recordingPath: path.join(root, "ok") });
  // The folder the temporary ones are made in last: <root> and <outside> are inside it.
  return { emulator, root, outside, names: [[root, "<root>"], [outside, "<outside>"], [path.dirname(root), "<tmp>"]] };
}

test("a screenshot's and a timeline's paths stay inside the project and of their kind", async (t) => {
  const { emulator, root, names } = await project(t);
  const capture = (outputPath) => () => emulator.capture(outputPath);
  const timeline = (outputPath) => () => emulator.captureTimeline([{ actions: [{ type: "step", frames: 1 }], outputPath }]);
  await matches(
    "screenshots",
    await listed(
      [
        ["no path", capture(undefined)],
        ["an empty path", capture("")],
        ["a blank path", capture("   ")],
        ["a path with a NUL", capture("shot\0.png")],
        ["a path up and out", capture("../shot.png")],
        ["an absolute path outside", capture("/etc/shot.png")],
        ["through a link out", capture("away/shot.png")],
        ["not a png", capture("shot.jpg")],
        ["a png in a folder not yet made", capture("shots/new/later/shot.png")],
        ["a png that exists", capture("shots/taken.png")],
        ["a png given absolute", capture(path.join(root, "shot.png"))],
        ["a png", capture("shot.png")],
        ["a timeline path outside", timeline("../shot.png")],
        ["a timeline path not a png", timeline("shot.gif")],
        ["a timeline", timeline("shots/one.png")],
      ],
      names,
    ),
  );
});

test("a recording folder is selected inside the project, and must be a folder", async (t) => {
  const { emulator, root, names } = await project(t);
  const status = (recordingPath) => () => emulator.recordingStatus({ recordingPath });
  const restore = (options) => () => emulator.checkpointRestore({ checkpointId: CHECKPOINT, ...options });
  await matches(
    "recording-folders",
    await listed(
      [
        ["a recording given relative", status("artifacts/rec")],
        ["a recording given absolute", status(path.join(root, "artifacts/rec"))],
        ["a file", status("roms/notes.txt")],
        ["nothing there", status("artifacts/none")],
        ["outside the project", status("../elsewhere")],
        ["through a link out", status("away")],
        ["an unknown checkpoint ID", () => emulator.checkpointRestore({ checkpointId: "checkpoint-1" })],
        ["a checkpoint from a recording", restore({ recordingPath: "artifacts/rec" })],
        ["a checkpoint from a file", restore({ recordingPath: "roms/notes.txt" })],
        ["a checkpoint of no known recording", restore({})],
      ],
      names,
    ),
  );
});

test("a ROM must be a .gb or .gbc file in the project, and a recording's folder new and outside any other", async (t) => {
  const { emulator, outside, names } = await project(t);
  const run = (romPath, options) => () => emulator.run(romPath, options);
  const record = (recording) => run("roms/game.gb", { recording });
  await matches(
    "runs",
    await listed(
      [
        ["no ROM", run(undefined)],
        ["a ROM not there", run("roms/none.gb")],
        ["a ROM that is a folder", run("roms/folder.gb")],
        ["a ROM that is not .gb", run("roms/notes.txt")],
        ["a ROM outside", run(path.join(outside, "game.gb"))],
        ["a ROM through a link out", run("away/game.gb")],
        ["a recording that is not an object", record("yes")],
        ["a recording that is a list", record([])],
        ["an unknown recording option", record({ speed: 2 })],
        ["a recording under 64 KiB", record({ maxBytes: 1024 })],
        ["a recording sampled every 0 frames", record({ sampleEveryFrames: 0 })],
        ["a recording into a folder that exists", record({ outputPath: "artifacts/existing-attempt" })],
        ["a recording inside another", record({ outputPath: "artifacts/old-recording/inner" })],
        ["a recording into the access folder", record({ outputPath: "artifacts/.recording-access/attempt" })],
        ["a recording outside", record({ outputPath: "../attempt" })],
      ],
      names,
    ),
  );
});
