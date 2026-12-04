// engine/src/preview/web-preview-flash.js: the server half of Install on Chromatic in the preview page, asked as the
// page asks it (a POST to the preview's codex-device route, web-preview-routes.js) with the generation the page was
// served. The device service behind it is the real one with a stand-in for the vendor tool (its `execute` option, as
// in chromatic-service.test.mjs), which records the command lines it is handed: no device or vendor binary is touched,
// and what the stand-in was asked to run is what would have reached a cartridge.
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { cp, mkdir, mkdtemp, readFile, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { ChromaticService } from "../../engine/src/device/chromatic.js";
import { WebPreviewService } from "../../engine/src/preview/web-preview.js";

const REPO = new URL("../../", import.meta.url);
const SCRIPTS = fileURLToPath(new URL("engine/src/web-annotations/", REPO));
const ROM = "rom/hello-color.gbc";
const LISTED = {
  schema_version: 1,
  operation: "list-devices",
  ok: true,
  result: {
    devices: [
      {
        player: 1,
        location: { bus_id: "1", port_chain: [1] },
        gwu2x: { vendor_id: 0x33aa, product_id: 0x0120 },
        player_function: { vendor_id: 0x374e, product_id: 0x0101 },
      },
    ],
    unmatched: [],
  },
  error: null,
};

/** The vendor tool's stand-in: every run is recorded in `runs` and answers with one listed device, started and closed. */
function vendorStandIn(runs) {
  return (args, onEvent, onOutput) => {
    runs.push(args);
    const out = Buffer.from(JSON.stringify(LISTED));
    onEvent({ type: "started", pid: 4242 });
    onOutput("stdout", out);
    const capture = (bytes) => ({
      text: bytes.toString("utf8"),
      bytes: bytes.length,
      endObserved: true,
      closeObserved: true,
      truncated: false,
      utf8Valid: true,
    });
    return Promise.resolve({
      pid: 4242,
      spawn: true,
      exit: { code: 0, signal: null },
      close: { code: 0, signal: null },
      stdout: capture(out),
      stderr: capture(Buffer.alloc(0)),
      observationErrors: [],
    });
  };
}

/**
 * A running preview of a game's web export inside its project, with a device service on the stand-in: `post` asks its
 * device route as the page does, `runs` is every vendor command line so far, `selected` whether the project still is.
 */
async function preview(t, { device = true } = {}) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-flash-")));
  let service, chromatic;
  // The preview and the device service stop before their folder goes, so a failed check ends the file too.
  t.after(async () => {
    try {
      await service?.stop();
      await chromatic?.close();
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
  const projectRoot = path.join(root, "game");
  const folder = path.join(projectRoot, "build", "web");
  await cp(new URL("engine/examples/starter", REPO), projectRoot, { recursive: true });
  await cp(new URL("player/web", REPO), folder, { recursive: true });
  await mkdir(path.join(folder, "rom"));
  await cp(new URL("engine/examples/hello-color/hello-color.gbc", REPO), path.join(folder, ROM));
  const rom = await readFile(path.join(folder, ROM));
  const romSha256 = createHash("sha256").update(rom).digest("hex");

  const runs = [];
  const state = { selected: true };
  chromatic = new ChromaticService({
    stateRoot: path.join(root, "chromatic"),
    execute: vendorStandIn(runs),
    platform: "linux",
    arch: "x64",
    glibcVersion: "2.39",
  });
  service = new WebPreviewService({
    assetsRoot: SCRIPTS,
    ...(device ? { chromatic } : {}),
    isProjectSelected: () => state.selected,
  });
  const { url } = await service.start(folder, {
    deviceAssetsRoot: fileURLToPath(new URL("player/skins/", REPO)),
    romPath: ROM,
    romSha256,
    romSizeBytes: rom.length,
    sourceRevision: "a".repeat(64),
    projectRoot,
  });
  const html = await (await fetch(url)).text();
  const context = JSON.parse(/id="codex-web-annotations-context">([^<]+)</.exec(html)[1]);
  const route = new URL("codex-device", url);
  const headers = { origin: route.origin, "content-type": "application/json", "x-codex-preview-device": "1" };
  /** One request to the device route: `[status, answer]`; `init` replaces the page's own method, headers or body. */
  const post = async (body, init = {}) => {
    const response = await fetch(route, { method: "POST", headers, body: JSON.stringify(body), ...init });
    const text = await response.text();
    return [response.status, response.headers.get("content-type")?.startsWith("application/json") ? JSON.parse(text) : text];
  };
  /** A request the page may make, sent until its operation is no longer running: the answer. */
  const settled = async (body) => {
    for (let turn = 0; turn < 500; turn++) {
      const [status, answer] = await post({ action: "status", generation: body.generation, requestId: body.requestId });
      assert.equal(status, 200);
      if (answer.operation.state !== "running") return answer;
      await new Promise((done) => setImmediate(done));
    }
    throw new Error("the operation did not settle");
  };
  return { post, settled, runs, state, headers, generation: context.flash?.generation, romSha256, romFile: path.join(folder, ROM) };
}

const refusal = (code, admitted) => (admitted === undefined ? { code } : { code, admitted });
const refused = ([status, answer]) => [status, refusal(answer.code, answer.admitted)];

test("a device request the route or the control does not take starts nothing", async (t) => {
  const { post, runs, state, headers, generation } = await preview(t);
  assert.match(generation, /^[a-f0-9]{32}$/, "the page is told the generation its requests must carry");
  const status = { action: "status", generation };

  assert.equal((await post(status, { method: "GET", body: undefined }))[0], 405);
  const without = (name) => Object.fromEntries(Object.entries(headers).filter(([key]) => key !== name));
  assert.equal((await post(status, { headers: without("x-codex-preview-device") }))[0], 400);
  assert.equal((await post(status, { headers: { ...headers, "content-type": "text/plain" } }))[0], 400);
  assert.equal((await post(status, { headers: { ...headers, origin: "http://127.0.0.1:1" } }))[0], 403);
  assert.equal((await post({ ...status, padding: "x".repeat(4096) }))[0], 413);
  assert.deepEqual(await post(undefined, { body: "{not json" }), [
    400,
    { error: "The device request could not be completed. Check its original status before trying anything else." },
  ]);

  const flash = {
    action: "flash",
    generation,
    requestId: randomUUID(),
    deviceToken: randomUUID(),
    acknowledgeErase: true,
    acknowledgeSaveLoss: true,
    acknowledgeNoBackup: true,
  };
  const cases = [
    ["another preview's generation", { ...flash, generation: "0".repeat(32) }, refusal("PREVIEW_CHANGED", false)],
    ["no generation", { action: "status" }, refusal("PREVIEW_CHANGED")],
    ["an action it does not have", { action: "erase", generation }, refusal("INVALID_REQUEST")],
    ["a ROM path of the browser's own", { ...flash, romPath: "/tmp/other.gb" }, refusal("INVALID_REQUEST", false)],
    ["a field the action does not take", { ...status, deviceToken: flash.deviceToken }, refusal("INVALID_REQUEST")],
    ["a request id that is not a UUID", { ...flash, requestId: "1" }, refusal("INVALID_REQUEST", false)],
    ["a discovery with no request id", { action: "discover", generation }, refusal("INVALID_REQUEST", false)],
    ["a flash with no request id", { ...flash, requestId: undefined }, refusal("INVALID_REQUEST", false)],
    ["a device no discovery of this preview listed", flash, refusal("DEVICE_CHANGED", false)],
  ];
  for (const [name, body, expected] of cases) {
    assert.deepEqual(refused(await post(body)), [409, expected], name);
  }

  // The project is no longer the selected one: nothing new is admitted, by any action.
  state.selected = false;
  assert.deepEqual(refused(await post(status)), [409, refusal("PREVIEW_CHANGED")]);
  assert.deepEqual(refused(await post({ action: "discover", generation, requestId: randomUUID() })), [
    409,
    refusal("PREVIEW_CHANGED"),
  ]);
  assert.deepEqual(runs, [], "no vendor command was run for any of them");

  const plain = await preview(t, { device: false });
  assert.equal(plain.generation, undefined, "a preview with no device service offers no install");
  assert.equal((await plain.post({ action: "status" }))[0], 404);
});

test("a flash needs a discovered device and all three acknowledgements, runs once, and blocks the next until its outcome is known", async (t) => {
  const { post, settled, runs, generation, romSha256, romFile } = await preview(t);

  const [, idle] = await post({ action: "status", generation });
  assert.deepEqual(
    { available: idle.available, blocked: idle.blocked, devices: idle.devices, rom: idle.rom.sha256 },
    { available: true, blocked: false, devices: [], rom: romSha256 },
  );

  const discover = { action: "discover", generation, requestId: randomUUID() };
  const [discoverStatus, started] = await post(discover);
  assert.equal(discoverStatus, 200);
  assert.equal(started.operation.command, "list_devices");
  const listed = await settled(discover);
  assert.equal(listed.operation.state, "succeeded");
  assert.deepEqual(
    listed.devices.map((device) => device.label),
    ["Chromatic 1 · USB 1 / 1"],
  );
  const [{ token: deviceToken }] = listed.devices;

  const flash = {
    action: "flash",
    generation,
    requestId: randomUUID(),
    deviceToken,
    acknowledgeErase: true,
    acknowledgeSaveLoss: true,
    acknowledgeNoBackup: true,
  };
  const cases = [
    ["erasure not acknowledged", { ...flash, acknowledgeErase: false }, refusal("CONFIRMATION_REQUIRED", false)],
    ["save loss not acknowledged", { ...flash, acknowledgeSaveLoss: undefined }, refusal("CONFIRMATION_REQUIRED", false)],
    ["no backup acknowledged as text", { ...flash, acknowledgeNoBackup: "true" }, refusal("CONFIRMATION_REQUIRED", false)],
    ["no device chosen", { ...flash, deviceToken: undefined }, refusal("CONFIRMATION_REQUIRED", false)],
    ["a device this discovery did not list", { ...flash, deviceToken: randomUUID() }, refusal("DEVICE_CHANGED", false)],
    // The id is the discovery's, which was admitted: the answer does not say this request was not.
    ["the discovery's request id", { ...flash, requestId: discover.requestId }, refusal("REQUEST_REUSED")],
  ];
  for (const [name, body, expected] of cases) {
    assert.deepEqual(refused(await post(body)), [409, expected], name);
  }
  assert.deepEqual(
    runs.map(([command]) => command),
    ["list-devices"],
    "only the discovery reached the vendor tool",
  );

  const [flashStatus, admitted] = await post(flash);
  assert.equal(flashStatus, 200);
  assert.deepEqual(
    { command: admitted.operation.command, requestId: admitted.operation.requestId, blocked: admitted.blocked },
    { command: "flash", requestId: flash.requestId, blocked: true },
  );
  // The stand-in's answer is not a write's, so the service cannot tell whether the cartridge was written.
  const written = await settled(flash);
  assert.equal(written.operation.cartridgeWrite, "outcome-unverified");
  const writes = () => runs.filter(([command]) => command === "write-homebrew");
  assert.deepEqual(
    writes(),
    [["write-homebrew", romFile, "--player", "1", "--expect-sha256", romSha256, "--format", "json", "--yes"]],
    "one write, of this preview's ROM by its digest, to the chosen device",
  );

  const [replayStatus, replayed] = await post(flash);
  assert.equal(replayStatus, 200);
  assert.equal(replayed.operation.operationId, admitted.operation.operationId, "the same request reads its operation");
  assert.deepEqual(refused(await post({ ...flash, acknowledgeErase: false })), [
    409,
    refusal("CONFIRMATION_REQUIRED"),
  ]);
  assert.deepEqual(refused(await post({ ...flash, requestId: randomUUID() })), [409, refusal("DEVICE_BUSY", false)]);
  assert.deepEqual(refused(await post({ ...discover, requestId: randomUUID() })), [
    409,
    refusal("DEVICE_BUSY", false),
  ]);
  assert.equal(writes().length, 1, "and nothing writes a second time");
});
