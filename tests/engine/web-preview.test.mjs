// engine/src/preview/web-preview.js: the page a running preview assembles from a game's web export, as a browser loads it.
// Every script the page names is served, and so is every module the annotation scripts import, followed as the browser
// follows them, as the service read them when it was made. tests/repo/test_engine_served_files.py checks the lists and
// the template; this checks the page itself.
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { cp, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import * as acorn from "acorn";

import { WebPreviewService } from "../../engine/src/preview/web-preview.js";
import { PreviewRecordingBroker } from "../../engine/src/preview/web-preview-recording.js";
import { copyStarter } from "./support.mjs";

const REPO = new URL("../../", import.meta.url);
const ROM = "rom/hello-color.gbc";

/** A game's web export: the player hermretro ships for its demo, with the engine's hello-color ROM. */
async function webExport(t) {
  const folder = await mkdtemp(path.join(tmpdir(), "hermretro-engine-preview-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  await cp(new URL("player/web", REPO), folder, { recursive: true });
  await mkdir(path.join(folder, "rom"));
  await cp(new URL("engine/examples/hello-color/hello-color.gbc", REPO), path.join(folder, ROM));
  return folder;
}

const SCRIPTS = fileURLToPath(new URL("engine/src/web-annotations/", REPO));

/** What a preview of the game `rom` in `project` is opened with to put the player in its page. */
function annotations(rom, project) {
  return {
    deviceAssetsRoot: fileURLToPath(new URL("player/skins/", REPO)),
    romPath: ROM,
    romSha256: createHash("sha256").update(rom).digest("hex"),
    romSizeBytes: rom.length,
    sourceRevision: "a".repeat(64),
    projectRoot: path.dirname(project),
  };
}

function imports(source) {
  const found = [];
  for (const node of acorn.parse(source, { ecmaVersion: "latest", sourceType: "module" }).body) {
    if ((node.type === "ImportDeclaration" || node.type.startsWith("Export")) && node.source) found.push(node.source.value);
  }
  return found;
}

test("the assembled page's scripts, and every module they import, are served", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const service = new WebPreviewService({ assetsRoot: SCRIPTS });
  t.after(() => service.stop());
  const preview = await service.start(folder, annotations(rom, project));

  const page = await fetch(preview.url);
  assert.equal(page.status, 200);
  const html = await page.text();
  const scripts = [...html.matchAll(/<script\b([^>]*)\bsrc="([^"]+)"/g)].map(([, attributes, src]) => ({
    url: new URL(src, preview.url).href,
    module: /\btype="module"/.test(attributes),
  }));
  assert.ok(scripts.some((script) => script.module), "the page loads the annotation module");

  const seen = new Set();
  const queue = [...scripts];
  while (queue.length) {
    const { url, module } = queue.shift();
    if (seen.has(url)) continue;
    seen.add(url);
    const response = await fetch(url);
    assert.equal(response.status, 200, `${url.slice(preview.url.length)} is served`);
    const source = await response.text();
    if (module) queue.push(...imports(source).map((request) => ({ url: new URL(request, url).href, module: true })));
  }
  assert.ok(seen.size > scripts.length, "the annotation module's imports were followed");
  assert.equal(await service.stopIfIdle(), false, "recent browser activity protects the listener");
  assert.equal(service.status().listening, true);
});

test("idle close protects live work and discards only settled stale recording views", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const assetsRoot = new URL("engine/src/web-annotations/", REPO).pathname;
  const service = new WebPreviewService({ assetsRoot });
  t.after(() => service.stop());
  await service.start(folder);
  assert.equal(await service.stopIfIdle(), false, "a preview without view tracking has unknown liveness");
  const projectRoot = await realpath(path.dirname(project));
  const annotations = {
    assetsRoot,
    deviceAssetsRoot: new URL("player/skins/", REPO).pathname,
    romPath: ROM,
    romSha256: createHash("sha256").update(rom).digest("hex"),
    romSizeBytes: rom.length,
    sourceRevision: "a".repeat(64),
    projectRoot,
  };
  let preview = await service.start(folder, annotations);
  assert.equal(await service.stopIfIdle(() => true), false, "a worker with active native work is protected");

  const denied = await fetch(preview.url, { headers: { origin: "http://127.0.0.1:1" } });
  assert.equal(denied.status, 403);
  await denied.text();
  assert.equal(await service.stopIfIdle(), true, "a rejected browser request does not protect the listener");
  preview = await service.start(folder, annotations);

  const { identity } = await service.control({ action: "status", projectRoot });
  const viewId = randomUUID();
  const now = Date.now;
  const monotonicNow = performance.now.bind(performance);
  let elapsed = 0;
  t.mock.method(Date, "now", () => now() + elapsed);
  t.mock.method(performance, "now", () => monotonicNow() + elapsed);
  const poll = async (recordingStatus) => {
    const response = await fetch(new URL("codex-player-control", preview.url), {
      method: "POST",
      headers: {
        origin: new URL(preview.url).origin,
        "content-type": "application/json",
        "x-codex-preview-state": "1",
      },
      body: JSON.stringify({
        ...identity,
        viewId,
        frame: 0,
        paused: false,
        recordingStatus: { generation: 1, available: true, visible: true, ...recordingStatus },
      }),
    });
    assert.equal(response.status, 200);
    await response.json();
  };

  await poll({ owner: "human", phase: "recording", pending: false });
  elapsed += 121_000;
  assert.equal(await service.stopIfIdle(), false, "an unconfirmed human recording must keep the preview open");
  assert.equal(service.status().closureState, "open");

  await poll({ owner: null, phase: "idle", pending: false });
  assert.equal(await service.stopIfIdle(), false, "a recently polling view must keep the preview open");
  elapsed += 121_000;
  assert.equal(await service.stopIfIdle(), true, "a stale settled view cannot acknowledge closure");
  assert.equal(service.status(), null);
});

test("a stale managed recording view needs its own terminal journal receipt", async (t) => {
  const project = await copyStarter(t);
  const recording = new PreviewRecordingBroker(await realpath(path.dirname(project)));
  t.after(() => recording.dispose());
  const viewId = randomUUID();
  const idle = { generation: 1, available: true, visible: true, owner: null, phase: "idle", pending: false };
  recording.poll(viewId, idle);
  const job = await recording.start(
    {
      listenerId: "a".repeat(32),
      viewId,
      romSha256: "b".repeat(64),
      runtimeSha256: "c".repeat(64),
      sourceRevision: "d".repeat(64),
      recordingGeneration: idle.generation,
    },
    1000,
  );
  assert.equal(recording.poll(viewId, idle).start.id, job.id);
  const terminal = {
    ...idle,
    owner: "mcp",
    phase: "failed",
    recordingId: job.id,
    stopped: true,
    released: true,
  };
  recording.poll(viewId, terminal);
  assert.equal(recording.forgetIdleViews(), false, "the browser status alone cannot settle the recording");
  assert.equal((await recording.read(job.id)).phase, "failed");
  const otherView = randomUUID();
  recording.poll(otherView, terminal);
  assert.equal(recording.forgetIdleViews(), false, "the receipt applies only to its own view");
  recording.poll(otherView, idle);
  assert.equal(recording.forgetIdleViews(), true);
});

test("the page serves the player's scripts as the service read them when it was made", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const scripts = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-scripts-")));
  t.after(() => rm(scripts, { recursive: true, force: true }));
  await cp(SCRIPTS, scripts, { recursive: true });
  const service = new WebPreviewService({ assetsRoot: scripts });
  t.after(() => service.stop());
  await service.scripts;
  const original = await readFile(path.join(scripts, "recording.js"));
  // The engine's tree updated in place after the service started: the page it serves keeps the scripts it read.
  await writeFile(path.join(scripts, "recording.js"), 'import "./recording-new.js";\n');
  const preview = await service.start(folder, annotations(rom, project));
  const html = await (await fetch(preview.url)).text();
  const bridge = new URL(html.match(/<script type="module" src="([^"]+bridge\.js)"/)[1], preview.url);
  const served = await fetch(new URL("recording.js", bridge));
  assert.equal(served.status, 200);
  assert.deepEqual(Buffer.from(await served.arrayBuffer()), original);
});

test("a player script missing when the service was made fails a preview with the player, not one without", async (t) => {
  const project = await copyStarter(t);
  const folder = await webExport(t);
  const rom = await readFile(path.join(folder, ROM));
  const scripts = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-scripts-")));
  t.after(() => rm(scripts, { recursive: true, force: true }));
  await cp(SCRIPTS, scripts, { recursive: true });
  await rm(path.join(scripts, "recording.js"));
  const service = new WebPreviewService({ assetsRoot: scripts });
  t.after(() => service.stop());
  await assert.rejects(service.start(folder, annotations(rom, project)), {
    message: "Annotation input must be a canonical regular file: recording.js",
  });
  const plain = await service.start(folder);
  assert.equal((await fetch(plain.url)).status, 200);
});
