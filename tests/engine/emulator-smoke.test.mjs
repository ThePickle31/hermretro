import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";

import { standInWorker } from "./emulator-fixture.mjs";

const { smoke, smokeWorker } = await import("../../engine/src/emulator/emulator-smoke.js");
const { EMULATOR_GOAL_RUN_MS } = await import("../../engine/src/emulator/emulator-limits.js");

const HALL = 5 | (0x4100 << 8);
const ROM_SHA = "c".repeat(64);
const SYMBOLS = {
  sceneAddress: 0xc0a0,
  scenes: [
    { name: "Cellar", type: "TOPDOWN", symbol: "scene_cellar", bank: 5, address: 0x4000 },
    { name: "Hall", type: "TOPDOWN", symbol: "scene_hall", bank: 5, address: 0x4100 },
  ],
  variable: (selector) => ({ name: selector, symbol: `VAR_${selector.toUpperCase()}`, address: 0xd010 }),
  live: undefined,
  liveReason: "no live symbols",
};
const TO_HALL = { goal: { scene: "Hall" }, avoid: [{ variable: "Lives", below: 3 }] };
const OIL = { goal: { variable: "Oil", changes: true } };

function frame(shade) {
  const image = new PNG({ width: 160, height: 144 });
  image.data.fill(shade);
  const png = PNG.sync.write(image);
  return { sha256: createHash("sha256").update(png).digest("hex"), pngBase64: png.toString("base64") };
}

function tile(kind, shade, fields = {}) {
  return { kind, check: "T1", step: 1, frame: 40, scene: HALL, ...fields, ...frame(shade) };
}

const CUT = { scene: 0, death: 0, pickup: 0, transition: 0 };

async function smokeOf(checks, answer) {
  const sent = [];
  const result = await smoke({ romPath: "build/game.gb", checks }, { romSha256: ROM_SHA, symbols: SYMBOLS }, (plan) => {
    sent.push(plan);
    return answer(plan);
  });
  return { result, sent };
}

test("each step's answer names its scenes and avoids, and a check that does not compile keeps its problem", async () => {
  const { result, sent } = await smokeOf(
    [
      { id: "T1", steps: [TO_HALL, OIL] },
      { id: "T2", steps: [TO_HALL] },
      { id: "T3", steps: [{ goal: { scene: "Attic" } }] },
    ],
    () => ({
      checks: [
        {
          id: "T1",
          steps: [
            {
              outcome: "found",
              start: 0,
              frames: 300,
              margins: {
                survivalRate: 0.75,
                trials: 32,
                complete: true,
                narrowestWindow: { frames: 1, frame: 120, scene: HALL },
                failures: [{ scene: HALL, x: 16, y: 32, stop: 0, count: 8 }],
              },
            },
            { outcome: "notFound", start: 300, reason: "budget", tightRoutes: 2, best: { scene: HALL, frame: 90 } },
          ],
        },
        { id: "T2", problem: "interrupted" },
      ],
      tiles: [],
      cut: CUT,
    }),
  );
  assert.deepEqual(
    sent.map((plan) => [plan.romPath, plan.romSha256, plan.checks.map(({ id }) => id)]),
    [["build/game.gb", ROM_SHA, ["T1", "T2"]]],
  );
  const [found, notFound] = result.checks[0].steps;
  assert.deepEqual(found.margins.narrowestWindow, { frames: 1, frame: 120, scene: "Hall", symbol: "scene_hall" });
  assert.deepEqual(found.margins.failures[0].avoid, { variable: "Lives", below: 3 });
  assert.deepEqual(notFound, {
    outcome: "notFound",
    start: 300,
    reason: "budget",
    tightRoutes: 2,
    best: { scene: "Hall", symbol: "scene_hall", frames: 90 },
  });
  assert.deepEqual(result.checks[1], { id: "T2", problem: "interrupted" });
  assert.equal(result.checks[2].problem, "stale");
  assert.deepEqual(result.sheet, { status: "none", cut: CUT });
  assert.equal(result.romSha256, ROM_SHA);
});

test("without source symbols every check is unavailable and no worker is asked", async () => {
  let asked = false;
  const result = await smoke(
    { romPath: "build/game.gb", checks: [{ id: "T1", steps: [TO_HALL] }] },
    { romSha256: ROM_SHA, reason: "No build captured debug artifacts." },
    () => {
      asked = true;
    },
  );
  assert.equal(asked, false);
  assert.deepEqual(result.checks, [{ id: "T1", problem: "unavailable", error: "No build captured debug artifacts." }]);
});

test("the sheet names the variables past the probe limit", async () => {
  const symbols = { ...SYMBOLS, variable: (selector) => ({ name: selector, symbol: "VAR", address: 0xd000 + 2 * Number(selector.slice(1)) }) };
  const checks = Array.from({ length: 24 }, (_, index) => ({
    id: `T${index}`,
    steps: [{ goal: { variable: `V${index}`, changes: true } }],
  }));
  const result = await smoke({ romPath: "build/game.gb", checks }, { romSha256: ROM_SHA, symbols }, (plan) => ({
    checks: plan.checks.map(({ id }) => ({ id, steps: [{ outcome: "found", start: 0, frames: 0 }] })),
    tiles: [],
    cut: CUT,
  }));
  assert.deepEqual(result.sheet, { status: "none", cut: CUT, unwatched: ["V23"] });
});

test("the tiles become one sheet with labels cut to the renderer's length, and a frame that is not its digest fails it", async () => {
  const long = "T".repeat(250);
  const tiles = [tile("scene", 10), tile("transition", 90, { from: 5 | (0x4000 << 8), check: long }), tile("pickup", 200, { probe: 1, value: 3 })];
  const { result } = await smokeOf([{ id: "T1", steps: [OIL] }, { id: long, steps: [OIL] }], (plan) => ({
    checks: plan.checks.map(({ id }) => ({ id, steps: [{ outcome: "found", start: 0, frames: 0 }] })),
    tiles,
    cut: { ...CUT, transition: 4 },
  }));
  assert.deepEqual(result.sheet, { status: "rendered", tiles: 3, cut: { ...CUT, transition: 4 } });
  const sheet = PNG.sync.read(Buffer.from(result.png, "base64"));
  assert.ok(sheet.width > 160 * 3);
  const { result: broken } = await smokeOf([{ id: "T1", steps: [OIL] }], () => ({
    checks: [{ id: "T1", steps: [{ outcome: "found", start: 0, frames: 0 }] }],
    tiles: [{ ...tiles[0], sha256: "0".repeat(64) }],
    cut: CUT,
  }));
  assert.equal(broken.sheet.status, "failed");
  assert.equal(broken.png, undefined);
});

test("an answer that leaves out a check sent is an error, not a pass", async () => {
  await assert.rejects(
    smokeOf([{ id: "T1", steps: [OIL] }], () => ({ checks: [], tiles: [], cut: CUT })),
    /did not answer for T1/u,
  );
});

function stopped(projectRoot) {
  const pid = Number(readFileSync(path.join(projectRoot, "smoke-worker"), "utf8"));
  try {
    process.kill(pid, 0);
    return false;
  } catch (error) {
    return error.code === "ESRCH";
  }
}

const REQUEST = { romPath: "game.gb", checks: [{ id: "T1", steps: [] }] };

test("a smoke run has a worker of its own, ended once it answers", async (t) => {
  const options = await standInWorker(t);
  const answer = await smokeWorker(options, REQUEST, new AbortController().signal);
  assert.deepEqual(answer, { method: "smoke_run", params: REQUEST });
  assert.ok(stopped(options.projectRoot));
});

test("a smoke run cancelled ends its worker", async (t) => {
  const options = await standInWorker(t);
  const controller = new AbortController();
  const running = smokeWorker(options, { ...REQUEST, checks: [{ id: "silent", steps: [] }] }, controller.signal);
  await t.waitFor(() => readFileSync(path.join(options.projectRoot, "smoke-worker")));
  controller.abort();
  await assert.rejects(running, { code: "EMULATOR_OPERATION_CANCELLED" });
  assert.ok(stopped(options.projectRoot));
});

test("a smoke run that never answers ends its worker at the run's limit and the request's headroom", async (t) => {
  const options = await standInWorker(t);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const running = smokeWorker(
    { ...options, requestTimeoutMs: 1_000 },
    { ...REQUEST, checks: [{ id: "silent", steps: [] }] },
    new AbortController().signal,
  );
  await t.waitFor(() => readFileSync(path.join(options.projectRoot, "smoke-worker")));
  t.mock.timers.tick(EMULATOR_GOAL_RUN_MS + 999);
  t.mock.timers.tick(1);
  await assert.rejects(running, /smoke_run request timed out/u);
  t.mock.timers.reset();
  await t.waitFor(() => stopped(options.projectRoot) || assert.fail("still running"));
});
