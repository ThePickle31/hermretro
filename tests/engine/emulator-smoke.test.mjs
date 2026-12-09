import assert from "node:assert/strict";
import test from "node:test";

const { registerEmulatorSmokeTools } = await import("../../engine/src/tool-domains/emulator-smoke.js");
const { createToolResults } = await import("../../engine/src/tool-domains/results.js");

test("emulator_smoke takes the requests of the release with goal checks and answers that they were removed", async () => {
  const tools = new Map();
  registerEmulatorSmokeTools(
    { registerTool: (name, config, handler) => tools.set(name, { config, handler }) },
    createToolResults((value) => value),
  );
  const { config, handler } = tools.get("emulator_smoke");
  const request = { romPath: "game.gb", checks: [{ id: "T3", steps: [{ goal: { scene: "Level 1" } }] }], soak: true };
  assert.equal(config.inputSchema.safeParse(request).success, true);
  assert.equal(config.inputSchema.safeParse({ romPath: "game.gb", checks: [], soak: true }).success, true);
  const result = await handler(request);
  assert.equal(result.isError, true);
  assert.equal(result.structuredContent.code, "GOAL_CHECKS_REMOVED");
  assert.match(result.structuredContent.error, /restart Hermes/);
});
