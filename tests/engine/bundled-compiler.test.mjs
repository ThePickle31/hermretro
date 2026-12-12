import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { bundledCompiler, GBDK_RELEASES, SOURCE_RELEASES } from "../../engine/scripts/dependency-catalog.mjs";
import { installComponent } from "../../engine/scripts/setup-components.mjs";
import { runSetup } from "../../engine/scripts/setup.mjs";
import { prepareDirectPlayer } from "../../engine/src/build/direct-player.js";

const engine = fileURLToPath(new URL("../../engine", import.meta.url));
const host = process.platform + "-" + process.arch;

async function folder(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "compiler-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

test("plans select the bundled compiler on Linux and macOS and preserve standalone source builds", async (t) => {
  const root = await folder(t);
  const args = ["plan", "--components", "build", "--root", root];
  const detect = async () => ({ roots: {}, components: [{ id: "cli", status: "ready" }] });
  for (const target of ["linux-x64", "linux-arm64", "darwin-x64", "darwin-arm64", "win32-x64"]) {
    const [platform, arch] = target.split("-");
    const plan = async (...flags) => (await runSetup([...args, ...flags], { detect, platform, arch }))
      .components.find((item) => item.id === "cli");
    const normal = await plan();
    assert.equal(normal.action, "reuse-after-check");
    if (platform === "win32") assert.deepEqual(normal.sources, Object.values(SOURCE_RELEASES));
    else {
      assert.equal(normal.sources.length, 1);
      assert.equal(normal.sources[0].archive, "gb-studio-4.3.2.tar.gz");
    }
    const explicit = await plan("--build-from-source");
    assert.equal(explicit.action, "rebuild-from-source");
    assert.deepEqual(explicit.sources, Object.values(SOURCE_RELEASES));
  }
  await assert.rejects(runSetup(["doctor", "--build-from-source"]), { code: "SETUP_USAGE" });
});

async function staging(t) {
  const setupRoot = await folder(t);
  const stageRoot = path.join(setupRoot, "stage");
  await mkdir(stageRoot);
  return {
    setupRoot, stageRoot, packageRoot: engine, toolchainRoot: path.join(setupRoot, "toolchain"),
    nodeExecutable: process.execPath,
    io: { downloadArchive() { assert.fail("The bundled CLI must prepare offline"); } },
  };
}

test("the shipped compiler runs offline and matches the direct player's reviewed files", async (t) => {
  const context = await staging(t);
  const header = path.join(context.toolchainRoot, ".local/gbdk/include/gbdk");
  await mkdir(header, { recursive: true });
  await writeFile(path.join(header, "version.h"), "#define __GBDK_VERSION 450\n");
  const { preparedPath, provenance, version } = await installComponent("cli", context);
  assert.equal(provenance.type, "bundled-compiler");
  assert.equal(provenance.sha256, bundledCompiler(host).sha256);
  assert.equal(version, "4.3.2");
  const text = (file) => readFile(path.join(preparedPath, file), "utf8");
  assert.match(await text("NOTICES.txt"), /rgbquant 1.1.2/);
  assert.match(await text("LICENSE"), /Chris Maltby/);
  assert.match(await text("appData/engine/gbvm/LICENSE"), /Toxa/);
  assert.match(await text("buildTools/" + host + "/gbdk/include/gbdk/version.h"), /450/);
  for (const name of ["ui/frame.png", "ui/cursor.png", "sgb/border.png", "fonts/gbs-mono.png", "emotes/anger.png"]) {
    const png = await readFile(path.join(preparedPath, "appData/templates/gbhtml/assets", name));
    assert.equal(png.toString("ascii", 1, 4), "PNG");
  }
  const build = JSON.parse(await text("BUILD.json"));
  assert.deepEqual(build.archives.map((source) => source.sha256), Object.values(SOURCE_RELEASES).map((pin) => pin.sha256));
  const lock = JSON.parse(await text("buildTools/dependencies.lock"));
  for (const [target, release] of Object.entries(GBDK_RELEASES)) {
    if (!bundledCompiler(target)) continue;
    assert.equal(lock.gbdk[target], release.sha256);
    assert.ok((await text("buildTools/" + target + "/tools_version")).trim());
  }
  const vendor = path.join(context.toolchainRoot, ".local/vendor");
  await mkdir(vendor);
  await rename(preparedPath, path.join(vendor, "gb-studio"));
  const root = path.join(engine, "examples/starter");
  const player = await prepareDirectPlayer({ root }, path.join(root, "project.gbsproj"), "build/game.gbc", context.toolchainRoot);
  assert.equal(player?.compiler.profileId, "gb-studio-4.3.2");
});

test("a wrong digest stops setup before extraction without a source fallback", async (t) => {
  const context = await staging(t);
  context.packageRoot = await folder(t);
  const directory = path.join(context.packageRoot, "third-party/gb-studio");
  await mkdir(directory, { recursive: true });
  const release = bundledCompiler(host);
  await writeFile(path.join(directory, release.archive), Buffer.alloc(release.bytes));
  context.io.extractArchive = () => assert.fail("Unexpected extraction");
  await assert.rejects(installComponent("cli", context), { code: "CHECKSUM_MISMATCH" });
});
