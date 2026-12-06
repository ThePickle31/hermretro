// What a step watches as it plays, for the emulator worker to check after every frame: each until condition and each
// watched value becomes WRAM probes at the addresses this build's symbols give emulator_debug, and the worker's answer
// comes back in the names the step used. Reading memory never changes play, so a watched step records as any step.
import { MAX_EMULATOR_WATCH_PROBES } from "../emulator/emulator-limits.js";
import { LIVE_WINDOW_HIDDEN_Y } from "./live-state.js";
import { boundedList } from "./source-debug-queries.js";
import { fail } from "./source-debug-error.js";

/** A position is kept in 1/32 of a pixel. */
const SUBPIXELS = 32;
/** The player is the first actor slot; its x, then its y, two bytes each, follow the slot's flags byte. */
const PLAYER_OFFSETS = { x: 1, y: 3 };
const COMPARISONS = { equals: "eq", notEquals: "ne", below: "lt", above: "gt" };

/**
 * The worker's plan for a step's `until` conditions and `watch` (emulator_step's fields), read from the build's
 * symbols (`symbols`: SourceDebugContext.watchSymbols()), and `describe`, which tells the worker's answer back.
 */
export function compileStepWatch({ until = [], watch = {} }, symbols) {
  const probes = [];
  const indices = new Map();
  const probe = (address, length, signed) => {
    const key = `${address}:${length}:${signed}`;
    if (!indices.has(key)) {
      indices.set(key, probes.length);
      probes.push({ address, length, signed });
    }
    return indices.get(key);
  };
  const scene = () => probe(symbols.sceneAddress, 3, false);
  const variable = (selector) => {
    const { name, symbol, address } = symbols.variable(selector);
    return { name, symbol, index: probe(address, 2, true) };
  };
  const live = (key) => {
    if (symbols.live === undefined) fail("SOURCE_DEBUG_ABI_UNSUPPORTED", symbols.liveReason);
    return symbols.live[key];
  };
  const stops = until.map((condition) => {
    if (condition.scene === "changes") return { terms: [{ probe: scene(), op: "changed" }] };
    if (condition.scene !== undefined)
      return { terms: [{ probe: scene(), op: "eq", value: sceneValue(symbols.scenes, condition.scene) }] };
    if (condition.dialogue !== undefined) {
      // As live state reads a text box: the window up and arrived where it slides to, and its text drawn.
      const [windowX, windowY] = [probe(live("windowX"), 1, false), probe(live("windowY"), 1, false)];
      return {
        terms: [
          { probe: windowY, op: "lt", value: LIVE_WINDOW_HIDDEN_Y },
          { probe: windowX, op: "same", other: probe(live("windowTargetX"), 1, false) },
          { probe: windowY, op: "same", other: probe(live("windowTargetY"), 1, false) },
          { probe: probe(live("textDrawn"), 1, false), op: "ne", value: 0 },
        ],
      };
    }
    if (condition.variable !== undefined) {
      const { index } = variable(condition.variable);
      if (condition.changes) return { terms: [{ probe: index, op: "changed" }] };
      const [comparison, value] = Object.entries(condition).find(([key]) => key in COMPARISONS);
      return { terms: [{ probe: index, op: COMPARISONS[comparison], value }] };
    }
    const index = probe(live("actors") + PLAYER_OFFSETS[condition.player], 2, false);
    // As live state withholds the player: while a scene loads, its actor slots hold no player yet.
    const loading = [
      { probe: probe(live("exceptionCode"), 1, false), op: "ne", value: 0 },
      { probe: probe(live("firstContext"), 2, false), op: "eq", value: 0 },
    ];
    return condition.below !== undefined
      ? { terms: [{ probe: index, op: "lt", value: condition.below * SUBPIXELS }], unless: loading }
      : { terms: [{ probe: index, op: "gt", value: condition.above * SUBPIXELS + SUBPIXELS - 1 }], unless: loading };
  });
  const labels = new Map();
  if (watch.scene) labels.set(scene(), { scene: true });
  for (const selector of watch.variableNames ?? []) {
    const { name, symbol, index } = variable(selector);
    labels.set(index, { variable: name, symbol });
  }
  if (probes.length > MAX_EMULATOR_WATCH_PROBES)
    fail(
      "SOURCE_DEBUG_INVALID_QUERY",
      `A step watches at most ${MAX_EMULATOR_WATCH_PROBES} values; name fewer until conditions or watched variables.`,
    );
  return {
    plan: { probes, ...(stops.length ? { stops } : {}), ...(labels.size ? { logs: [...labels.keys()] } : {}) },
    describe: (answer) => ({
      ...(answer.stopped
        ? {
            stopped: {
              until: answer.stopped.stop,
              condition: until[answer.stopped.stop],
              frame: answer.stopped.frame,
            },
          }
        : {}),
      ...(labels.size
        ? {
            events: answer.events.map(({ frame, probe: index, value }) =>
              labels.get(index).scene
                ? { frame, ...sceneEvent(symbols.scenes, value) }
                : { frame, ...labels.get(index), value },
            ),
          }
        : {}),
      ...(answer.eventsTruncated ? { eventsTruncated: true } : {}),
    }),
  };
}

/** The scene pointer's value, as the worker reads its three bytes, while the scene named `selector` runs. */
function sceneValue(scenes, selector) {
  // A symbol names one scene, so it selects that one even where another scene's name is the same text.
  const bySymbol = scenes.filter((scene) => scene.symbol === selector);
  const matches = bySymbol.length > 0 ? bySymbol : scenes.filter((scene) => scene.name === selector);
  if (matches.length !== 1)
    fail(
      "SOURCE_DEBUG_INVALID_QUERY",
      matches.length === 0
        ? `No scene of this build is named ${JSON.stringify(selector)}: ${boundedList(scenes.map(sceneLabel))}.`
        : `Several scenes are named ${JSON.stringify(selector)}: give one by its symbol, ${boundedList(matches.map((scene) => scene.symbol))}.`,
    );
  return matches[0].bank | (matches[0].address << 8);
}

/** The scene the pointer's value `value` points at, by name and symbol; null when it points at none of them. */
function sceneEvent(scenes, value) {
  const scene = scenes.find((candidate) => candidate.bank === (value & 0xff) && candidate.address === value >> 8);
  return scene === undefined ? { scene: null } : { scene: sceneLabel(scene), symbol: scene.symbol };
}

function sceneLabel(scene) {
  return scene.name || scene.symbol;
}
