import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdir, realpath, rm, stat } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { createIsolatedBuildDirectory, removeIsolatedBuildDirectory } from "../../engine/src/build/build-directories.js";
import {
  createIsolatedCompilerDirectory,
  removeIsolatedCompilerDirectory,
} from "../../engine/src/build/web-build-output.js";

const builds = {
  "GB Studio build": {
    prefix: "gbs-",
    async create(project) {
      const directory = await createIsolatedBuildDirectory(project);
      return { directory, remove: () => removeIsolatedBuildDirectory(directory, project) };
    },
  },
  "web build": {
    prefix: "gbs-web-",
    async create(project) {
      const runtime = { platform: process.platform };
      const resources = { allocations: [] };
      const { directory, parent } = await createIsolatedCompilerDirectory(project, runtime, resources);
      return { directory, remove: () => removeIsolatedCompilerDirectory(directory, parent, runtime, resources.temporary) };
    },
  },
};

async function createUnder(t, build, parentName) {
  const base = path.join(await realpath("/tmp"), `hr-${randomBytes(4).toString("hex")}`);
  await mkdir(base, { mode: 0o700 });
  t.after(() => rm(base, { recursive: true, force: true }));
  const parent = path.join(base, parentName);
  const project = path.join(base, "project");
  await mkdir(parent, { mode: 0o700 });
  await mkdir(project);
  const inherited = process.env.TMPDIR;
  process.env.TMPDIR = parent;
  t.after(() => (inherited === undefined ? delete process.env.TMPDIR : (process.env.TMPDIR = inherited)));
  const created = await build.create(project);
  t.after(() => rm(created.directory, { recursive: true, force: true }));
  return { parent, ...created };
}

for (const [name, build] of Object.entries(builds)) {
  test(`a ${name} folder is its prefix and hex, private, in the inherited temporary parent`, async (t) => {
    const { parent, directory, remove } = await createUnder(t, build, "tmp");
    assert.equal(path.dirname(directory), parent);
    assert.match(path.basename(directory), new RegExp(`^${build.prefix}[0-9a-f]{6}$`));
    assert.equal((await stat(directory)).mode & 0o777, 0o700);
    await remove();
  });

  test(`a ${name} skips a temporary parent whose path holds src for /tmp`, async (t) => {
    const { directory, remove } = await createUnder(t, build, "src");
    assert.equal(path.dirname(directory), await realpath("/tmp"));
    assert.doesNotMatch(directory, /src/);
    await remove();
  });
}

test("a GB Studio build folder an earlier engine made under a parent holding src is still removed", async (t) => {
  const base = path.join(await realpath("/tmp"), `hr-${randomBytes(4).toString("hex")}`);
  await mkdir(base, { mode: 0o700 });
  t.after(() => rm(base, { recursive: true, force: true }));
  const directory = path.join(base, "src", "gbs-aZ109x");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await removeIsolatedBuildDirectory(directory, path.join(base, "project"));
  await assert.rejects(stat(directory), { code: "ENOENT" });
});
