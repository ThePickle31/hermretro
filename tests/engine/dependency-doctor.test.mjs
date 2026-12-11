import assert from "node:assert/strict";
import { chmod, mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { detectDependencies } from "../../engine/scripts/dependency-doctor.mjs";

/** A setup folder whose toolchain's GBDK holds its version header and these programs in bin/. */
async function setupWithGbdk(t, programs) {
  const setupRoot = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-doctor-")));
  t.after(() => rm(setupRoot, { recursive: true, force: true }));
  const gbdk = path.join(setupRoot, "toolchain", ".local", "gbdk");
  await mkdir(path.join(gbdk, "bin"), { recursive: true });
  await mkdir(path.join(gbdk, "include", "gbdk"), { recursive: true });
  await writeFile(path.join(gbdk, "include", "gbdk", "version.h"), "#define __GBDK_VERSION 450\n");
  for (const program of programs) {
    await writeFile(path.join(gbdk, "bin", program), "#!/bin/sh\n");
    await chmod(path.join(gbdk, "bin", program), 0o755);
  }
  return setupRoot;
}
const gbdk = async (setupRoot) =>
  (await detectDependencies({ setupRoot, tasks: ["cBuild"] })).components.find((item) => item.id === "gbdk");

test("the GBDK check a C build's doctor runs finds png2asset missing, as it finds lcc", async (t) => {
  const whole = await gbdk(await setupWithGbdk(t, ["lcc", "png2asset"]));
  assert.deepEqual([whole.status, whole.detectedVersion], ["ready", "4.5.0"]);
  for (const programs of [["lcc"], ["png2asset"]]) {
    const missing = await gbdk(await setupWithGbdk(t, programs));
    assert.notEqual(missing.status, "ready", programs.join());
    assert.ok(missing.nextSteps.length > 0, JSON.stringify(missing));
  }
});
