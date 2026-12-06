// The emulator service with a stand-in worker (fake-emulator-worker.mjs) started in place of Python, over a temporary
// project: no ROM runs and PyBoy is not needed.
import { chmod, mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { EmulatorService } from "../../engine/src/emulator/emulator.js";

const WORKER = fileURLToPath(new URL("./fake-emulator-worker.mjs", import.meta.url));

/** A path as one literal word for the shell: single quotes, each quote in it closed, escaped and reopened. */
const shellWord = (value) => `'${value.replaceAll("'", "'\\''")}'`;

/** A service whose "Python" starts the stand-in, over a new project with `folders` made in it; removed after the test. */
export async function emulatorWithStandIn(t, { folders = [], requestTimeoutMs = 5_000 } = {}) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-emulator-")));
  let emulator;
  // The service gives its recording lease back (a file in the project) as it closes: the project goes after, whatever
  // the close or the setup did.
  t.after(async () => {
    try {
      await emulator?.close();
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
  for (const name of folders) await mkdir(path.join(root, name), { recursive: true });
  emulator = new EmulatorService({ ...(await standInPython(root)), requestTimeoutMs });
  return { emulator, root };
}

export async function standInWorker(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-emulator-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  return standInPython(root);
}

async function standInPython(root) {
  const python = path.join(root, "python");
  await writeFile(python, `#!/bin/sh\nexec ${shellWord(process.execPath)} ${shellWord(WORKER)} "$@"\n`);
  await chmod(python, 0o700);
  return { projectRoot: root, pythonPath: python, workerPath: WORKER };
}
