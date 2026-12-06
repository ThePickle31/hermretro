import { MAX_EMULATOR_WATCH_PROBES } from "../emulator/emulator-limits.js";
import { LIVE_WINDOW_HIDDEN_Y } from "./live-state.js";
import { boundedList } from "./source-debug-queries.js";
import { fail } from "./source-debug-error.js";

export const SUBPIXELS_PER_PIXEL = 32;
const PLAYER_POSITION_OFFSETS = { x: 1, y: 3 };
const COMPARISONS = { equals: "eq", notEquals: "ne", below: "lt", above: "gt" };

export function compileStepWatch({ until = [], watch = {} }, symbols) {
  const probes = probeSet();
  const reads = watchReads(probes, symbols);
  const stops = until.map((condition) => stopFor(condition, reads, symbols.scenes));
  const labels = new Map();
  if (watch.scene) labels.set(reads.scene(), { scene: true });
  for (const selector of watch.variableNames ?? []) {
    const { name, symbol, index } = reads.variable(selector);
    labels.set(index, { variable: name, symbol });
  }
  if (probes.list.length > MAX_EMULATOR_WATCH_PROBES)
    fail(
      "SOURCE_DEBUG_INVALID_QUERY",
      `A step watches at most ${MAX_EMULATOR_WATCH_PROBES} values; name fewer until conditions or watched variables.`,
    );
  return {
    plan: {
      probes: probes.list,
      ...(stops.length ? { stops } : {}),
      ...(labels.size ? { logs: [...labels.keys()] } : {}),
    },
    describe: (answer) => ({
      ...(answer.stopped ? { stopped: stoppedBy(answer.stopped, until) } : {}),
      ...(labels.size ? { events: answer.events.map((event) => namedEvent(event, labels, symbols.scenes)) } : {}),
      ...(answer.eventsTruncated ? { eventsTruncated: true } : {}),
    }),
  };
}

export function probeSet() {
  const list = [];
  const indices = new Map();
  return {
    list,
    at(address, length, signed = false) {
      const key = `${address}:${length}:${signed}`;
      if (!indices.has(key)) {
        indices.set(key, list.length);
        list.push({ address, length, signed });
      }
      return indices.get(key);
    },
  };
}

export function watchReads(probes, symbols) {
  const liveAddress = (key) => {
    if (symbols.live === undefined) fail("SOURCE_DEBUG_ABI_UNSUPPORTED", symbols.liveReason);
    return symbols.live[key];
  };
  return {
    liveAddress,
    live: (key, length = 1) => probes.at(liveAddress(key), length),
    scene: () => probes.at(symbols.sceneAddress, 3),
    variable: (selector) => {
      const { name, symbol, address } = symbols.variable(selector);
      return { name, symbol, index: probes.at(address, 2, true) };
    },
    player: (axis) => probes.at(liveAddress("actors") + PLAYER_POSITION_OFFSETS[axis], 2),
  };
}

export function stopFor(condition, reads, scenes) {
  if (condition.scene === "changes") return { terms: [{ probe: reads.scene(), op: "changed" }] };
  if (condition.scene !== undefined)
    return { terms: [{ probe: reads.scene(), op: "eq", value: scenePointer(scenes, condition.scene) }] };
  if (condition.dialogue !== undefined) return dialogueShown(reads);
  if (condition.variable !== undefined) return variableStop(condition, reads);
  return playerStop(condition, reads);
}

function dialogueShown(reads) {
  const [windowX, windowY] = [reads.live("windowX"), reads.live("windowY")];
  return {
    terms: [
      { probe: windowY, op: "lt", value: LIVE_WINDOW_HIDDEN_Y },
      { probe: windowX, op: "same", other: reads.live("windowTargetX") },
      { probe: windowY, op: "same", other: reads.live("windowTargetY") },
      { probe: reads.live("textDrawn"), op: "ne", value: 0 },
    ],
  };
}

function variableStop(condition, reads) {
  const { index } = reads.variable(condition.variable);
  if (condition.changes) return { terms: [{ probe: index, op: "changed" }] };
  const [comparison, value] = Object.entries(condition).find(([key]) => key in COMPARISONS);
  return { terms: [{ probe: index, op: COMPARISONS[comparison], value }] };
}

function playerStop(condition, reads) {
  const position = reads.player(condition.player);
  const crossing =
    condition.below !== undefined
      ? { probe: position, op: "lt", value: condition.below * SUBPIXELS_PER_PIXEL }
      : { probe: position, op: "gt", value: (condition.above + 1) * SUBPIXELS_PER_PIXEL - 1 };
  return { terms: [crossing], unless: sceneLoading(reads) };
}

export function sceneLoading(reads) {
  return [
    { probe: reads.live("exceptionCode"), op: "ne", value: 0 },
    { probe: reads.live("firstContext", 2), op: "eq", value: 0 },
  ];
}

function stoppedBy(stopped, until) {
  return { until: stopped.stop, condition: until[stopped.stop], frame: stopped.frame };
}

export function namedEvent({ frame, probe, value }, labels, scenes) {
  const label = labels.get(probe);
  return label.scene ? { frame, ...sceneAt(scenes, value) } : { frame, ...label, value };
}

function scenePointer(scenes, selector) {
  const bySymbol = scenes.filter((scene) => scene.symbol === selector);
  const matches = bySymbol.length > 0 ? bySymbol : scenes.filter((scene) => scene.name === selector);
  if (matches.length !== 1)
    fail(
      "SOURCE_DEBUG_INVALID_QUERY",
      matches.length === 0
        ? `No scene of this build is named ${JSON.stringify(selector)}: ${boundedList(scenes.map(sceneLabel))}.`
        : `Several scenes are named ${JSON.stringify(selector)}: give one by its symbol, ${boundedList(matches.map((scene) => scene.symbol))}.`,
    );
  return pointerOf(matches[0]);
}

export function pointerOf(scene) {
  return scene.bank | (scene.address << 8);
}

export function sceneAt(scenes, pointer) {
  const scene = scenes.find((candidate) => candidate.bank === (pointer & 0xff) && candidate.address === pointer >> 8);
  return scene === undefined ? { scene: null } : { scene: sceneLabel(scene), symbol: scene.symbol };
}

export function sceneLabel(scene) {
  return scene.name || scene.symbol;
}
