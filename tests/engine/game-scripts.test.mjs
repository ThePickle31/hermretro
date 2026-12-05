// An edit that names an event outside the selected branch is told where the event is: the branchPath that reaches
// it, or that it is at the script's top level.
import assert from "node:assert/strict";
import test from "node:test";

import { applyScriptEdit } from "../../engine/src/authoring/game-scripts.js";

const idle = (id) => ({ id, command: "EVENT_IDLE", args: {} });
const actor = {
  id: "actor",
  script: [
    idle("first"),
    {
      id: "outer",
      command: "EVENT_IF",
      args: {},
      children: {
        true: [idle("then")],
        false: [{ id: "inner", command: "EVENT_LOOP", args: {}, children: { true: [idle("deep")] } }],
      },
    },
  ],
};
const update = (eventId, branchPath) => ({
  action: "update",
  target: { sceneId: "scene", actorId: "actor", ...(branchPath ? { branchPath } : {}) },
  eventId,
  patch: { args: {} },
});
const notFound = (message) => ({ code: "EVENT_NOT_FOUND", message });

test("a nested event edited without branchPath is told the branchPath to pass", () => {
  assert.throws(
    () => applyScriptEdit(actor, update("deep")),
    notFound(
      "No event with id deep exists in the selected branch; it is nested under another event: pass branchPath " +
        '[{"eventId":"outer","branch":"false"},{"eventId":"inner","branch":"true"}]',
    ),
  );
});

test("the branchPath the error names reaches the event", () => {
  const branchPath = [
    { eventId: "outer", branch: "false" },
    { eventId: "inner", branch: "true" },
  ];
  assert.equal(applyScriptEdit(actor, update("deep", branchPath)).event.id, "deep");
});

test("a top-level event edited inside a branch is told to leave out branchPath", () => {
  assert.throws(
    () => applyScriptEdit(actor, update("first", [{ eventId: "outer", branch: "true" }])),
    notFound(
      "No event with id first exists in the selected branch; it is at the script's top level: leave out branchPath",
    ),
  );
});

test("an event the script does not hold is only reported missing", () => {
  assert.throws(
    () => applyScriptEdit(actor, update("absent")),
    notFound("No event with id absent exists in the selected branch"),
  );
});
