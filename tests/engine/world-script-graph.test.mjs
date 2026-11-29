// engine/src/world/world-script-graph.js: the graph of what each script reads, writes, calls and shows, for the example
// game and for the crafted project (crafted-project.mjs), which reaches every kind of event the graph reads. Each graph
// is compared, as it is returned, with its expected copy in tests/engine/world-script-graph/ (expected.mjs).
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { inventoryProject } from "../../engine/src/project/project.js";
import { buildWorldScriptGraph } from "../../engine/src/world/world-script-graph.js";
import { copyExample, craftedProject, event, filesByPath, reviewedRegistry, write } from "./crafted-project.mjs";
import { expectedCopies } from "./expected.mjs";

const matches = expectedCopies(new URL("./world-script-graph/", import.meta.url));

/** The graph as JSON with each element of its lists on a line of its own, so a difference reads as the lines it changes. */
function listed(graph) {
  const lines = (list) => `[\n${list.map((item) => JSON.stringify(item)).join(",\n")}\n]`;
  const { references, structuralReferences, nodes, coverage, ...rest } = graph;
  const { limitations, ...summary } = coverage;
  return [
    "{",
    `"references": ${lines(references)},`,
    `"structuralReferences": ${lines(structuralReferences)},`,
    `"nodes": ${lines(nodes)},`,
    `"coverage": {"limitations": ${lines(limitations)}, ${JSON.stringify(summary).slice(1, -1)}},`,
    `${JSON.stringify(rest).slice(1, -1)}`,
    "}",
    "",
  ].join("\n");
}

const matchesExpected = (name, graph) => matches(name, listed(graph));

test("the example game's graph is as expected", async (t) => {
  await matchesExpected("dogfood-signal-lost", await buildWorldScriptGraph(await copyExample(t, "dogfood-signal-lost")));
});

test("the crafted project's graph is as expected, read from disk and from an indexed snapshot with a reviewed event", async (t) => {
  const root = await craftedProject(t);
  await matchesExpected("crafted", await buildWorldScriptGraph(root));
  await matchesExpected(
    "crafted-reviewed",
    await buildWorldScriptGraph(root, { filesByPath: await filesByPath(root), reviewedCustomEvents: await reviewedRegistry(root) }),
  );
});

test("an unreviewed plugin export leaves every native and reviewed command unverified", async (t) => {
  const root = await craftedProject(t);
  const registry = await reviewedRegistry(root);
  await write(root, "plugins/example/events/eventOther.js", "module.exports = {};\n");
  await matchesExpected(
    "crafted-unreviewed",
    await buildWorldScriptGraph(root, { filesByPath: await filesByPath(root), reviewedCustomEvents: registry }),
  );
});

test("the crafted project's graph within tight limits is as expected", async (t) => {
  const root = await craftedProject(t);
  await matchesExpected(
    "crafted-limits",
    await buildWorldScriptGraph(root, { maxEventDepth: 1, maxEventsPerOwner: 16, maxCustomScriptDepth: 0 }),
  );
});

test("an edit to one actor rebuilds only its part of the graph, as expected", async (t) => {
  const root = await craftedProject(t);
  const inventory = await inventoryProject(path.join(root, "project.gbsproj"));
  const previousGraph = await buildWorldScriptGraph(root, { inventory });
  const changed = "project/scenes/start/actors/b.gbsres";
  const b = JSON.parse(await readFile(path.join(root, changed), "utf8"));
  b.script = [event("b1", "EVENT_SET_VALUE", { variable: "0" })];
  b.prefabId = "";
  await write(root, changed, b);
  const after = await inventoryProject(path.join(root, "project.gbsproj"));
  const walked = [];
  const onOwnerWalk = (owner) => walked.push(owner.resourcePath);
  await matchesExpected(
    "crafted-partial",
    await buildWorldScriptGraph(root, { inventory: after, previousGraph, changedPaths: [changed], onOwnerWalk }),
  );
  assert.deepEqual(walked, [changed], "only the changed actor's scripts are walked again");
});
