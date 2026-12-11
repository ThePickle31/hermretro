// A player for the C skill's sample game (Glimmer Hedge): it reads the garden from the game's own source, then steers
// the spark with the D-pad from the positions it reads by name each few frames, never writing to the game.
import assert from "node:assert/strict";

const FREE = ".";
const REACH = 14;
const FRAMES = 2;

/** The garden's rows and the moths' lanes, as src/garden.c writes them. */
export function readGarden(source) {
  const rows = [...source.matchAll(/^\s+"([#.L]{40})",$/gm)].map(([, row]) => row);
  const lanes = [...source.matchAll(/\{(\d+), (\d+), (\d+), ([01])\}/g)].map(([, x, y, length, down]) => ({
    x: Number(x),
    y: Number(y),
    length: Number(length),
    down: down === "1",
  }));
  const lanterns = [];
  rows.forEach((row, y) => [...row].forEach((cell, x) => cell === "L" && lanterns.push({ x, y })));
  return { rows, lanes, lanterns };
}

/** A place for the spark's 10-pixel box: the 2 × 2 tiles from (x, y), its top-left corner at (8x + 3, 8y + 3). */
const key = (x, y) => `${x},${y}`;
const centre = ({ x, y }) => ({ x: x * 8 + 8, y: y * 8 + 8 });

function open(garden, x, y) {
  return [[0, 0], [1, 0], [0, 1], [1, 1]].every(([dx, dy]) => garden.rows[y + dy]?.[x + dx] === FREE);
}

function nearLane(garden, place) {
  const { x, y } = centre(place);
  return garden.lanes.some((lane) => {
    const [along, across, start] = lane.down ? [y, x, lane.y] : [x, y, lane.x];
    const line = lane.down ? lane.x : lane.y;
    return along > start - 14 && along < start + lane.length + 14 && Math.abs(across - line) < 14;
  });
}

/** The cheapest path of places to one that `done` accepts, avoiding a moth's lane where it can. */
function path(garden, from, done, avoid = true) {
  const cost = new Map([[key(from.x, from.y), 0]]);
  const back = new Map();
  const queue = [{ ...from, cost: 0 }];
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const here = queue.shift();
    if (done(here)) {
      const steps = [here];
      for (let at = key(here.x, here.y); back.has(at); at = key(steps[0].x, steps[0].y)) steps.unshift(back.get(at));
      return steps.slice(1);
    }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next = { x: here.x + dx, y: here.y + dy };
      if (!open(garden, next.x, next.y)) continue;
      const total = here.cost + 1 + (avoid && nearLane(garden, next) ? 12 : 0);
      if (total < (cost.get(key(next.x, next.y)) ?? Infinity)) {
        cost.set(key(next.x, next.y), total);
        back.set(key(next.x, next.y), { x: here.x, y: here.y });
        queue.push({ ...next, cost: total });
      }
    }
  }
  return undefined;
}

/** The game's state as the player reads it. */
export async function look(studio) {
  const body = await studio.bytes("spark", 10);
  const moths = await studio.bytes("moths", 27);
  return {
    x: body.readInt16LE(0) / 16,
    y: body.readInt16LE(2) / 16,
    vx: body.readInt16LE(4),
    vy: body.readInt16LE(6),
    moths: [0, 9, 18].map((offset) => ({ x: moths.readInt16LE(offset), y: moths.readInt16LE(offset + 2) })),
    sparks: await studio.value("sparks"),
    lit: await studio.value("lit"),
    state: await studio.value("state"),
  };
}

const placeOf = (seen) => ({ x: Math.round((seen.x - 3) / 8), y: Math.round((seen.y - 3) / 8) });

/** One move of a few frames toward the place's corner; whether the spark is there. */
async function toward(studio, seen, place) {
  const target = { x: place.x * 8 + 3, y: place.y * 8 + 3 };
  const buttons = [];
  for (const [axis, low, high, speed] of [["x", "left", "right", seen.vx], ["y", "up", "down", seen.vy]]) {
    const gap = target[axis] - seen[axis];
    const braking = (speed * speed) / (2 * 6 * 16);
    if (Math.abs(gap) <= 1) continue;
    if (Math.sign(speed) === Math.sign(gap) && Math.abs(gap) <= braking + 1) continue;
    buttons.push(gap < 0 ? low : high);
  }
  if (!buttons.length && Math.abs(seen.vx) + Math.abs(seen.vy) === 0) return true;
  await studio.step(buttons, FRAMES);
  return false;
}

/** Whether a moth is near enough a place to touch the spark before it crosses. */
function threatened(seen, place) {
  const { x, y } = centre(place);
  return seen.moths.some((moth) => Math.abs(moth.x - x) < 64 && Math.abs(moth.y - y) < 64);
}

/** Lights every lantern, waiting for moths to pass before stepping near their lanes. */
export async function winRound(studio, garden, { frames = 12000 } = {}) {
  let spent = 0;
  let seen = await look(studio);
  const lit = new Set();
  while (lit.size < garden.lanterns.length) {
    const reaches = (lantern) => (place) => {
      const { x, y } = centre(place);
      return Math.abs(x - (lantern.x * 8 + 4)) <= REACH - 2 && Math.abs(y - (lantern.y * 8 + 4)) <= REACH - 2;
    };
    const left = garden.lanterns.filter((lantern) => !lit.has(key(lantern.x, lantern.y)));
    const routes = left.map((lantern) => ({ lantern, steps: path(garden, placeOf(seen), reaches(lantern)) }));
    const { lantern, steps } = routes.filter((route) => route.steps).sort((a, b) => a.steps.length - b.steps.length)[0];
    const sparks = seen.sparks;
    for (const place of steps) {
      while (nearLane(garden, place) && !nearLane(garden, placeOf(seen)) && threatened(seen, place)) {
        await studio.step([], FRAMES * 4);
        spent += FRAMES * 4;
        assert.ok(spent < frames, `a moth never left: ${JSON.stringify(seen)}`);
        seen = await look(studio);
      }
      while (!(await toward(studio, seen, place))) {
        spent += FRAMES;
        assert.ok(spent < frames, `the player took too long: ${JSON.stringify(seen)}`);
        seen = await look(studio);
        if (seen.sparks !== sparks) break;
      }
      if (seen.sparks !== sparks) break;
    }
    if (seen.sparks !== sparks) {
      assert.ok(seen.sparks > 0, "the player lost every spark");
      await studio.step([], 8);
      seen = await look(studio);
      continue;
    }
    await studio.step(["a"], 2);
    await studio.step([], 2);
    seen = await look(studio);
    assert.equal(seen.lit, lit.size + 1, `lit the lantern at ${lantern.x}, ${lantern.y}`);
    lit.add(key(lantern.x, lantern.y));
  }
  return spent;
}

/** Waits in the middle of a moth's lane, again after every touch, until no spark is left. */
export async function loseRound(studio, garden, { frames = 12000 } = {}) {
  let spent = 0;
  let seen = await look(studio);
  const lane = garden.lanes.find((one) => !one.down);
  const middle = { x: lane.x + lane.length / 2, y: lane.y };
  while (seen.sparks > 0 && seen.state === 1) {
    const sparks = seen.sparks;
    const steps = path(garden, placeOf(seen), (place) => {
      const { x, y } = centre(place);
      return Math.abs(x - middle.x) <= 8 && Math.abs(y - middle.y) <= 8;
    }, false);
    for (const place of steps) {
      while (seen.sparks === sparks && !(await toward(studio, seen, place))) {
        spent += FRAMES;
        assert.ok(spent < frames, `the player could not reach the lane: ${JSON.stringify(seen)}`);
        seen = await look(studio);
      }
    }
    while (seen.sparks === sparks && seen.state === 1) {
      await studio.step([], FRAMES * 4);
      spent += FRAMES * 4;
      assert.ok(spent < frames, `no moth came: ${JSON.stringify(seen)}`);
      seen = await look(studio);
    }
  }
  return spent;
}
