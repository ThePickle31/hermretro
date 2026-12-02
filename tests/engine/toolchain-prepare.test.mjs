import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, realpath, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { runSetup } from "../../engine/scripts/setup.mjs";
import { prepareToolchain } from "../../engine/src/build/toolchain-prepare.js";

const packageRoot = fileURLToPath(new URL("../../engine", import.meta.url));
const refusal = /This session uses a separately configured toolchain/;

async function fixture(t) {
  const folder = await mkdtemp(path.join(await realpath(tmpdir()), "toolchain-preflight-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  const root = path.join(folder, "setup");
  const bound = path.join(root, "toolchain");
  const environment = { GB_STUDIO_SETUP_ROOT: root, GB_STUDIO_TOOLCHAIN_ROOT: bound };
  const calls = [];
  const prepare = (afterPlan) =>
    prepareToolchain(packageRoot, ["build"], {
      environment,
      async run(args, context) {
        calls.push(args[0]);
        const result = await runSetup(args, {
          ...context,
          detect: async () => ({
            roots: {},
            components: ["cli", "gbdk"].map((id) => ({ id, status: "ready" })),
          }),
          probe: async () => ({ probesPassed: true, probeResults: [] }),
          installComponent: async () => assert.fail("The fixture should not need to install components"),
        });
        if (args[0] === "plan") afterPlan?.(result);
        return result;
      },
    });
  return { folder, root, environment, calls, prepare };
}

test("a matching binding lets setup claim its managed root", async (t) => {
  const { root, calls, prepare } = await fixture(t);
  const result = await prepare();
  assert.equal(result.stage, "ready");
  assert.equal(result.result.root, root);
  assert.deepEqual(calls, ["plan", "apply"]);
  assert.equal(JSON.parse(await readFile(path.join(root, ".gb-studio-setup.json"), "utf8")).schemaVersion, 1);
  await assert.rejects(stat(path.join(root, ".setup-lock")), { code: "ENOENT" });
});

test("plan reports a mismatched binding without claiming the destination", async (t) => {
  const { folder, root, environment, calls, prepare } = await fixture(t);
  environment.GB_STUDIO_TOOLCHAIN_ROOT = path.join(folder, "external");

  const result = await prepare();
  assert.equal(result.stage, "blocked");
  assert.equal(result.plan.canApply, false);
  assert.match(result.message, refusal);
  assert.equal(result.message, result.plan.bindingIssue);
  assert.deepEqual(calls, ["plan"]);
  await assert.rejects(stat(root), { code: "ENOENT" });
});

test("a mismatched binding still exposes an existing setup lock", async (t) => {
  const { folder, root, environment, calls, prepare } = await fixture(t);
  environment.GB_STUDIO_TOOLCHAIN_ROOT = path.join(folder, "external");
  const lock = path.join(root, ".setup-lock");
  await mkdir(lock, { recursive: true });
  await writeFile(
    path.join(root, ".gb-studio-setup.json"),
    JSON.stringify({ schemaVersion: 1, owner: "codex-gb-studio-setup" }),
  );

  const result = await prepare();
  assert.equal(result.stage, "blocked");
  assert.match(result.plan.bindingIssue, refusal);
  assert.equal(result.plan.lock.path, lock);
  assert.match(result.plan.rootIssue, /An installer lock exists/);
  assert.deepEqual(calls, ["plan"]);
});

test("apply checks the binding again if its setup destination changes after planning", async (t) => {
  const { folder, root, environment, calls, prepare } = await fixture(t);
  const changedRoot = path.join(folder, "changed-setup");

  await assert.rejects(
    prepare((plan) => {
      assert.equal(plan.canApply, true);
      environment.GB_STUDIO_SETUP_ROOT = changedRoot;
    }),
    { code: "SETUP_PREFLIGHT", message: refusal },
  );
  assert.deepEqual(calls, ["plan", "apply"]);
  await assert.rejects(stat(root), { code: "ENOENT" });
  await assert.rejects(stat(changedRoot), { code: "ENOENT" });
});
