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

test("a recording's new output path is a folder directly inside artifacts/playtests or artifacts/playtest-runs", async (t) => {
  const { emulator, root, names } = await project(t);
  const record = (outputPath) => () => emulator.run("roms/game.gb", { recording: { outputPath } });
  await matches(
    "outputs",
    await listed(
      [
        ["an empty path", record("")],
        ["a blank path", record("   ")],
        ["a path with a NUL", record("attempt\0")],
        ["a path up and out", record("../attempt")],
        ["an absolute path outside", record("/etc/attempt")],
        ["through a link out", record("away/attempt")],
        ["in a folder not yet made", record("artifacts/playtests/attempt")],
        ["given absolute", record(path.join(root, "artifacts/playtest-runs/attempt"))],
        ["elsewhere in the artifacts", record("artifacts/attempt")],
        ["a folder deeper in the playtests", record("artifacts/playtests/later/attempt")],
        ["beside the artifacts", record("shots/attempt")],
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
