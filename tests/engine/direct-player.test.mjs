import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { directPlayerSettings, prepareDirectPlayer } from "../../engine/src/build/direct-player.js";
import { observeReviewedCompiler } from "../../engine/src/build/reviewed-compiler.js";

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "direct-player-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const descriptor = path.join(root, "project.gbsproj");
  const write = async (filename, value) => {
    const file = path.join(root, filename);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify(value));
  };
  await write("project.gbsproj", {
    _resourceType: "project", _version: "4.2.0", _release: "10", name: "A Game", author: "An & Author",
  });
  return { root, descriptor, write };
}

test("a stock distributed project overlays settings from every GB Studio resource tree", async (t) => {
  const { root, descriptor, write } = await fixture(t);
  await write("project/settings.gbsres", {
    _resourceType: "settings", colorMode: "color", customColorsBlack: "102030", customControlsA: ["u"],
  });
  await write("assets/widgets/player.gbsres", {
    _resourceType: "settings", romFilename: "My Game.gb", colorCorrection: "none", customControlsStart: [],
  });
  assert.deepEqual(await directPlayerSettings(root, descriptor), {
    background: "102030",
    config: {
      version: 1, rom: "rom/My Game.gb", project: { name: "A Game", author: "An & Author" },
      colorCorrection: "none",
      customControls: {
        up: ["ArrowUp", "w"], down: ["ArrowDown", "s"], left: ["ArrowLeft", "a"], right: ["ArrowRight", "d"],
        a: ["u"], b: ["Control", "k", "x"], start: [], select: ["Shift"],
      },
    },
  });
  await write("project/settings.gbsres", { _resourceType: "settings", colorMode: "mono" });
  assert.equal((await directPlayerSettings(root, descriptor)).background, null);
});

test("settings that require the official web exporter yield no direct player", async (t) => {
  const { root, descriptor, write } = await fixture(t);
  for (const value of [
    { batterylessEnabled: true }, { customHead: "<style></style>" }, { webTemplate: "custom" },
    { colorCorrection: "unknown" }, { customControlsB: "not an array" }, { customColorsBlack: "url(foo)" },
  ]) {
    await write("assets/ui/player.gbsres", { _resourceType: "settings", ...value });
    assert.equal(await directPlayerSettings(root, descriptor), null);
  }
  await write("assets/ui/player.gbsres", { _resourceType: "settings", colorMode: "mono" });
  await write("project/settings.gbsres", { _resourceType: "settings", colorMode: "mixed" });
  assert.equal(await directPlayerSettings(root, descriptor), null);
  await write("project/settings.gbsres", { _resourceType: "settings", colorMode: "mono" });
  await write("plugins/mod/assets/web/other/settings.gbsres", { _resourceType: "settings" });
  assert.equal(await directPlayerSettings(root, descriptor), null);
});

test("a compiler with the expected path and a different digest cannot attest a ROM", async (t) => {
  const { root, descriptor } = await fixture(t);
  const toolchain = path.join(root, "toolchain");
  const cli = path.join(toolchain, ".local/vendor/gb-studio/out/cli/gb-studio-cli.js");
  const reviewed = Buffer.from("reviewed compiler");
  const profile = {
    id: "fixture",
    files: [{ path: "out/cli/gb-studio-cli.js", bytes: reviewed.length, sha256: createHash("sha256").update(reviewed).digest("hex") }],
  };
  await mkdir(path.dirname(cli), { recursive: true });
  await writeFile(cli, reviewed);
  assert.equal((await observeReviewedCompiler(root, [profile], toolchain)).profileId, "fixture");
  // The same path and size with other bytes: the digest alone tells them apart.
  await writeFile(cli, "replaced compiler");
  const replaced = await observeReviewedCompiler(root, [profile], toolchain);
  assert.equal(replaced.reason, "The selected compiler inputs differ from the reviewed profile");
  assert.equal(replaced.profileId, undefined);
  // The direct player's own profile is GB Studio 4.3.2's, which this compiler is not.
  assert.equal(await prepareDirectPlayer({ root }, descriptor, "build/game.gbc", toolchain), null);
});

test("a project of another release yields no direct player", async (t) => {
  const { root, descriptor, write } = await fixture(t);
  await write("project.gbsproj", { _resourceType: "project", _version: "4.2.0", _release: "9", name: "A Game", author: "" });
  assert.equal(await directPlayerSettings(root, descriptor), null);
});
