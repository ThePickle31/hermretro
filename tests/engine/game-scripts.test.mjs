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

test("a nested event edited without branchPath is told the branchPath that reaches it", () => {
  let error;
  try {
    applyScriptEdit(actor, update("deep"));
  } catch (thrown) {
    error = thrown;
  }
  const named = "No event with id deep exists in the selected branch; it is nested under another event: pass branchPath ";
  assert.equal(error?.code, "EVENT_NOT_FOUND");
  assert.ok(error.message.startsWith(named), error.message);
  const branchPath = JSON.parse(error.message.slice(named.length));
  assert.deepEqual(branchPath, [
    { eventId: "outer", branch: "false" },
    { eventId: "inner", branch: "true" },
  ]);
  assert.equal(applyScriptEdit(actor, update("deep", branchPath)).event.id, "deep");
});

test("a path the tools would not take as written is not offered", () => {
  const padded = { id: "actor", script: [{ ...actor.script[1], id: " outer " }] };
  assert.throws(
    () => applyScriptEdit(padded, update("then")),
    notFound("No event with id then exists in the selected branch"),
  );
});

test("a path the selector would not follow to the event is not offered", () => {
  const group = (children) => ({ id: "group", command: "EVENT_GROUP", args: {}, children: { true: children } });
  const shadowed = { id: "actor", script: [group([]), group([idle("nested")])] };
  const malformed = { id: "actor", script: [group([idle("nested"), "broken"])] };
  for (const resource of [shadowed, malformed]) {
    assert.throws(
      () => applyScriptEdit(resource, update("nested")),
      notFound("No event with id nested exists in the selected branch"),
    );
  }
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
