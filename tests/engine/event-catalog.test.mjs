// An unknown event's error names the catalog's closest events: those sharing the most whole words with the name
// asked for, then those whose words hold one of its others (MOVE in MOVEMENT, WAIT in AWAIT).
import assert from "node:assert/strict";
import test from "node:test";

import { describeEvents } from "../../engine/src/events/event-catalog.js";

function similarTo(event) {
  let error;
  try {
    describeEvents({ events: [event] });
  } catch (thrown) {
    error = thrown;
  }
  assert.equal(error?.code, "EVENT_NOT_FOUND");
  return /similar: (.*)\. Search with query\.$/.exec(error.message)?.[1].split(", ") ?? [];
}

test("the event sharing the most words comes first", () => {
  const similar = similarTo("EVENT_ACTOR_SET_MOVE_SPEED");
  assert.equal(similar[0], "EVENT_ACTOR_SET_MOVEMENT_SPEED");
  assert.equal(similar.length, 12);
});

test("a fragment of a word still finds the events holding it", () => {
  const similar = similarTo("EVENT_WA");
  assert.ok(similar.includes("EVENT_WAIT") && similar.includes("EVENT_AWAIT_INPUT"), similar.join(", "));
});

test("a name with no word of any event has no similar list", () => {
  assert.deepEqual(similarTo("EVENT_QQQQ"), []);
});
