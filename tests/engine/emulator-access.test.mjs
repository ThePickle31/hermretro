// engine/src/emulator/emulator.js: the recording access lease. The service holds it from the start of a worker until
// the worker's transport has closed, reports it (with its local transports) in its diagnostic, refuses maintenance
// while a worker or the lease is held, and when a worker stops in a recorded session, leaves a line in the recording's
// worker journal. The worker is the stand-in (emulator-fixture.mjs). Each outcome is compared with its expected copy in
// tests/engine/emulator-access/ (expected.mjs).
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { emulatorWithStandIn } from "./emulator-fixture.mjs";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./emulator-access/", import.meta.url));

/** A diagnostic's parts that are the same on every run: not its times, IDs, process or lease digest. */
function stable(diagnostic) {
  const { lease, localService, localTransports } = diagnostic;
  return {
    lease: { status: lease.status, ...(lease.missing ? { missing: lease.missing } : {}), ...(lease.relation ? { relation: lease.relation } : {}) },
    leaseCapabilityRetained: localService.leaseCapabilityRetained,
    maintenanceIncomplete: localService.maintenanceIncomplete,
    localTransports,
  };
}

/** What a call came to: its refusal (with the error's own code, which a tool result would carry) or what it
 * returned, the project's folder written <root>. */
async function outcome(call, root) {
  let result;
  try {
    result = { returned: await call() };
  } catch (error) {
    result = { refused: `${error.name}: ${error.message}`, ...(error.code ? { code: error.code } : {}) };
  }
  return JSON.parse(JSON.stringify(result).split(JSON.stringify(root).slice(1, -1)).join("<root>"));
}

async function listed(cases, root) {
  const lines = [];
  for (const [name, call] of cases) lines.push(`${JSON.stringify(name)}: ${JSON.stringify(await outcome(call, root))}`);
  return `{\n${lines.join(",\n")}\n}\n`;
}

test("the lease is held from a worker's start until its transport closes, and maintenance waits for it", async (t) => {
  const { emulator, root } = await emulatorWithStandIn(t, { folders: ["ok", "artifacts/rec"] });
  const diagnostic = () => stable(emulator.recordingAccessDiagnostic());
  await matches(
    "lease",
    await listed(
      [
        ["before any worker", diagnostic],
        ["maintenance of an unknown kind", () => emulator.recordingMaintain({ action: "erase" })],
        ["a worker started", () => emulator.recordingStatus({ recordingPath: path.join(root, "ok") })],
        ["with a worker", diagnostic],
        ["maintenance with a worker", () => emulator.recordingMaintain({ action: "archive", recordingPath: "artifacts/rec" })],
        ["closed", () => emulator.close()],
        ["after closing", diagnostic],
        ["maintenance of a folder that is no recording", () => emulator.recordingMaintain({ action: "archive", recordingPath: "artifacts/rec" })],
        ["a manifest written, with no event log", () =>
          writeFile(path.join(root, "artifacts/rec/recording.json"), JSON.stringify({ schemaVersion: 1, kind: "gb-studio-playtest", status: "stopped", limits: {} }))],
        ["maintenance of a recording with no event log", () => emulator.recordingMaintain({ action: "archive", recordingPath: "artifacts/rec" })],
        ["after maintenance", diagnostic],
      ],
      root,
    ),
  );
});

test("a worker that stops in a recorded session leaves a line in its journal and the lease held, and a closed one neither", async (t) => {
  const { emulator, root } = await emulatorWithStandIn(t, { folders: ["roms"] });
  await writeFile(path.join(root, "roms/game.gb"), "a ROM the stand-in plays");
  const journal = async (folder) =>
    (await readFile(path.join(root, folder, "worker-failures.jsonl"), "utf8").catch(() => ""))
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line).message);
  await matches(
    "journal",
    await listed(
      [
        ["a recorded session", () => emulator.run("roms/game.gb", { recording: { outputPath: "artifacts/attempt" } })],
        ["a step the worker stops in", () => emulator.playStep({ buttons: ["a"], frames: 13 })],
        ["the attempt's journal", () => journal("artifacts/attempt")],
        // The worker is gone and the lease still held, until a close gives it back.
        ["with only the lease", () => stable(emulator.recordingAccessDiagnostic())],
        ["maintenance with only the lease", () => emulator.recordingMaintain({ action: "archive", recordingPath: "artifacts/attempt" })],
        ["closed after the stop", () => emulator.close()],
        ["after that close", () => stable(emulator.recordingAccessDiagnostic())],
        ["another recorded session", () => emulator.run("roms/game.gb", { recording: { outputPath: "artifacts/again" } })],
        ["closed", () => emulator.close()],
        ["the closed attempt's journal", () => journal("artifacts/again")],
      ],
      root,
    ),
  );
});
