// engine/src/build/web-build.js: what a web build keeps from the compiler that made it. The compiler is a stand-in
// CLI (a script that writes a small export: a page, a script, an emulator and a ROM) in a toolchain folder beside the
// project, so each build here runs the real export path and no GB Studio. A cached export and a native ROM's receipt
// are signed for the compiler by content (its CLI and its build worker): once either file is replaced, neither is
// reused.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { appendFile, mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { buildWeb, nativeRomRevision, rememberNativeRom } from "../../engine/src/build/web-build.js";

const LOGO = Buffer.from(
  "ceed6666cc0d000b03730083000c000d0008111f8889000edccc6ee6ddddd999bbbb67636e0eecccdddc999fbbb9333e",
  "hex",
);

/** A ROM the boot ROM would take: the logo, a title and its header checksum. */
function rom(title) {
  const bytes = Buffer.alloc(0x8000);
  LOGO.copy(bytes, 0x104);
  bytes.write(title, 0x134, "ascii");
  let checksum = 0;
  for (let index = 0x134; index <= 0x14c; index += 1) checksum = (checksum - bytes[index] - 1) & 0xff;
  bytes[0x14d] = checksum;
  return bytes;
}
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const EXPORTED = rom("EXPORTED");
const NATIVE = rom("NATIVE");

/** The stand-in compiler: `make:web <project> <folder>` writes an export whose ROM is EXPORTED. */
const CLI = `
const { mkdirSync, writeFileSync } = require("node:fs");
const path = require("node:path");
const folder = process.argv[4];
mkdirSync(path.join(folder, "rom"), { recursive: true });
writeFileSync(path.join(folder, "index.html"), "<!doctype html>");
writeFileSync(path.join(folder, "player.js"), "// player");
writeFileSync(path.join(folder, "player.wasm"), Buffer.from("0061736d01000000", "hex"));
writeFileSync(path.join(folder, "rom", "game.gb"), Buffer.from("${EXPORTED.toString("hex")}", "hex"));
`;

/** A project and, beside it, a toolchain whose compiler is the stand-in with a build worker. */
async function fixture(t) {
  const base = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-web-build-")));
  t.after(() => rm(base, { recursive: true, force: true }));
  const projectRoot = path.join(base, "game");
  const toolchainRoot = path.join(base, "toolchain");
  const compiler = path.join(toolchainRoot, ".local", "vendor", "gb-studio", "out", "cli");
  await mkdir(projectRoot);
  await mkdir(compiler, { recursive: true });
  await writeFile(path.join(projectRoot, "project.gbsproj"), JSON.stringify({ _resourceType: "project", name: "A Game" }));
  await writeFile(path.join(compiler, "gb-studio-cli.js"), CLI);
  await writeFile(path.join(compiler, "buildWorker.js"), "// compiler\n");
  return {
    projectRoot,
    toolchainRoot,
    cli: path.join(compiler, "gb-studio-cli.js"),
    worker: path.join(compiler, "buildWorker.js"),
    build: () => buildWeb({ projectRoot, projectPath: "project.gbsproj", toolchainRoot }),
  };
}

test("a web build is reused until the compiler that made it is replaced", async (t) => {
  const { build, cli, worker } = await fixture(t);
  const made = await build();
  assert.deepEqual([made.success, made.cached], [true, false], made.error);
  assert.equal((await build()).cached, true, "an unchanged project and compiler reuse the export");

  await writeFile(worker, "// another compiler\n");
  assert.equal((await build()).cached, false, "an export made by another build worker is compiled again");
  assert.equal((await build()).cached, true);

  await appendFile(cli, "// another CLI\n");
  assert.equal((await build()).cached, false, "an export made by another CLI is compiled again");
  assert.equal((await build()).cached, true);
});

test("a web build takes a native build's ROM only from the compiler that made it", async (t) => {
  const { build, projectRoot, toolchainRoot, worker } = await fixture(t);
  const projectPath = path.join(projectRoot, "project.gbsproj");
  const native = path.join(projectRoot, "build", "game.gb");
  await mkdir(path.dirname(native));
  await writeFile(native, NATIVE);
  const before = await nativeRomRevision(projectRoot, projectPath);
  assert.equal(await rememberNativeRom(before, projectPath, { path: native, sha256: sha256(NATIVE) }, toolchainRoot), true);
  assert.equal((await build()).exportIdentity.rom.sha256, sha256(NATIVE), "the export holds the native build's ROM");

  await writeFile(worker, "// another compiler\n");
  assert.equal((await build()).exportIdentity.rom.sha256, sha256(EXPORTED), "the export holds its own compiler's ROM");
});
