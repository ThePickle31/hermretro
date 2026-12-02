// engine/src/device-capture/native-client-stage-trace.js: the capture page's stage trace, on a clock the test sets: its
// coverage between heartbeats, its events, stages and anchors, the clock readings it refuses, its window of 60
// one-second buckets, its publication (at most once a second unless forced), its end, and the buckets it leaves out to
// stay within its size. Each scenario's snapshots are compared with their expected copy in
// tests/engine/native-client-stage-trace/ (expected.mjs).
import assert from "node:assert/strict";
import test from "node:test";

import { BrowserStageTrace } from "../../engine/src/device-capture/native-client-stage-trace.js";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./native-client-stage-trace/", import.meta.url));
const IDENTITY = {
  serviceSessionId: "5e55a1e5-0000-4000-8000-0000000000aa",
  serviceGeneration: 1,
  nativeSessionId: "5e55a1e5-0000-4000-8000-000000000001",
  connectionId: "c0aaec7e-0000-4000-8000-000000000002",
  sourceGeneration: 3,
};
const TIMING = {
  clock: "system-uptime",
  callbackReceivedAtMs: 1,
  encodeStartedAtMs: 2,
  encodeFinishedAtMs: 3,
  publishedAtMs: 4,
};

/** The steps of a scenario, each a name and what it gave (a snapshot read as JSON), compared at the end with `name`. */
function steps() {
  const recorded = [];
  return {
    add: (step, value) =>
      recorded.push({
        step,
        value: typeof value === "string" && value.startsWith("{") ? JSON.parse(value) : (value ?? null),
      }),
    check: (name) => matches(name, `${JSON.stringify(recorded, null, 2)}\n`),
  };
}

test("a connection's trace: coverage, events, stages, anchors, publication and its end", async () => {
  const s = steps();
  const trace = new BrowserStageTrace("key-1", IDENTITY, 1000, "active");
  s.add("started", trace.snapshot(1000, true));
  trace.heartbeat(1200, "active");
  trace.heartbeat(1600, "active");
  trace.heartbeat(1900, "control");
  trace.heartbeat(2300, "hidden");
  trace.heartbeat(2700, "unavailable");
  trace.heartbeat(3100, "active");
  // A gap over 500 ms is unknown coverage, whatever the activity was.
  trace.heartbeat(3900, "active");
  trace.event("request", 3900);
  trace.event("http200", 3910);
  trace.event("request", 3920);
  s.add("a stage", trace.stage("delivered", { frameId: 7, previewSequence: 5 }, 3930, 12.5));
  s.add("the same frame again", trace.stage("delivered", { frameId: 7, previewSequence: 5 }, 3940, 1));
  s.add("an earlier frame", trace.stage("delivered", { frameId: 6, previewSequence: 4 }, 3945, 1));
  s.add(
    "a newer frame, its duration not a number",
    trace.stage("delivered", { frameId: 8, previewSequence: 6 }, 3950, Number.NaN),
  );
  s.add("a newer frame, a longer duration", trace.stage("delivered", { frameId: 9, previewSequence: 7 }, 3960, 30));
  s.add("a frame by its id alone", trace.stage("decoded", { frameId: 9 }, 3970, 2));
  trace.anchor({ frameId: 9, previewSequence: 7 }, 3800, 3975, TIMING);
  trace.anchor({ frameId: 10, previewSequence: 8 }, null, 3980, null);
  trace.anchor({ frameId: 11 }, -1, 3985, null);
  trace.phase("fetch", 3990);
  s.add("published", trace.snapshot(3990));
  s.add("published again within a second", trace.snapshot(4500));
  s.add("within a second of a publication elsewhere", trace.snapshot(5100, false, 4800));
  s.add("a second later", trace.snapshot(5100));
  trace.phase(null, 5200);
  trace.end("connection-change", 5300);
  s.add("ended", trace.isEnded);
  trace.event("request", 5400);
  trace.heartbeat(5500, "active");
  s.add("a stage after its end", trace.stage("submitted", { frameId: 12, previewSequence: 9 }, 5600, 1));
  trace.end("disposed", 5700);
  s.add("its last snapshot", trace.snapshot(9000, true));
  await s.check("connection");
});

test("the clock readings the trace refuses, and a start it cannot use", async () => {
  const s = steps();
  const trace = new BrowserStageTrace("key-2", { ...IDENTITY, connectionId: null }, 500, "active");
  trace.event("request", 900);
  trace.event("request", 800);
  trace.event("request", Number.NaN);
  trace.event("request", -5);
  trace.event("request", Number.MAX_SAFE_INTEGER * 4);
  s.add("each refused", trace.snapshot(950, true));
  s.add("its last valid time", trace.lastValidTime);
  s.add("a snapshot at a time it refuses", trace.snapshot(100, true));
  for (const [name, start] of [
    ["not a number", Number.NaN],
    ["negative", -1],
    ["too large an index", Number.MAX_SAFE_INTEGER * 2],
  ])
    s.add(`started at a time ${name}`, new BrowserStageTrace("key-3", IDENTITY, start, "hidden").snapshot(10, true));
  const legacy = new BrowserStageTrace(
    "key-4",
    { ...IDENTITY, connectionId: null, sourceGeneration: null },
    0,
    "active",
  );
  legacy.anchor({ frameId: 1 }, 10, 20, null);
  s.add("no connection to correlate", legacy.snapshot(30, true));
  const generation = new BrowserStageTrace("key-5", { ...IDENTITY, connectionId: null }, 0, "active");
  s.add("a source generation alone", JSON.parse(generation.snapshot(30, true)).connectionContinuity);
  const connection = new BrowserStageTrace("key-6", { ...IDENTITY, sourceGeneration: null }, 0, "active");
  s.add("a connection id alone", JSON.parse(connection.snapshot(30, true)).connectionContinuity);
  await s.check("clock");
});

test("the trace's window of 60 one-second buckets, and the buckets it leaves out to stay small", async () => {
  const s = steps();
  const trace = new BrowserStageTrace("key-7", IDENTITY, 0, "active");
  for (let at = 0; at <= 70000; at += 400) trace.heartbeat(at, "active");
  for (let second = 0; second <= 70; second++) trace.event(`second-${second}`, second * 1000 + 10);
  const kept = JSON.parse(trace.snapshot(70500, true));
  s.add("the window", {
    evictedBuckets: kept.evictedBuckets,
    first: kept.buckets[0],
    last: kept.buckets.at(-1),
    count: kept.buckets.length,
  });
  const large = new BrowserStageTrace("key-8", IDENTITY, 0, "active");
  for (let second = 0; second < 60; second++)
    for (let event = 0; event < 40; event++)
      large.event(`a-long-event-name-to-fill-the-trace-${event}`, second * 1000 + event);
  const trimmed = large.snapshot(59999, true);
  const read = JSON.parse(trimmed);
  s.add("trimmed", {
    length: trimmed.length,
    serializationOmittedBuckets: read.serializationOmittedBuckets,
    first: read.buckets[0].index,
    count: read.buckets.length,
  });
  await s.check("window");
});

test("coverage crosses a second whose boundary rounds into the second before it", () => {
  // From this start, start + 2000 divides back to just under 2 seconds: the boundary reads as the second before it.
  const start = 1849.26107032579;
  const trace = new BrowserStageTrace("key-4", IDENTITY, start, "active");
  for (let at = 400; at <= 2400; at += 400) trace.heartbeat(start + at, "active");
  assert.equal(trace.lastClockAnomaly, null);
  assert.equal(trace.clockAnomalyCount, 0);
  const covered = trace.buckets.filter(Boolean).map((bucket) => [bucket.index, Math.round(bucket.activeObservedMs)]);
  assert.deepEqual(covered, [
    [0, 1000],
    [1, 1000],
    [2, 400],
  ]);
});
