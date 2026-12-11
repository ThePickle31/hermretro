// The C skill's sample game (skills/c-game-development/templates/game/), made only from its pieces as the skill says to
// copy them, built by the real GBDK and played in the engine's emulator from power-on: the title, a round won by
// lighting every lantern, a round lost to the moths, and a retry. Skipped, saying so, without the toolchain
// GB_STUDIO_TOOLCHAIN_ROOT names; the acceptance stage CG1 runs it.
import assert from "node:assert/strict";
import test from "node:test";

import { look, loseRound, readGarden, winRound } from "./c-sample-game-bot.mjs";
import { colours, cStudio, MISSING, pieces, sampleGame } from "./c-skill-support.mjs";

if (MISSING) test(`the C skill's sample game: skipped, ${MISSING}`, { skip: MISSING }, () => {});

export const GAME_PIECES = ["input", "body", "sprites", "hud", "fade", "scroll", "far", "save", "sound", "tune", "random"];
const STATE = { title: 0, play: 1, over: 3, won: 4, none: 5 };

/** Steps until the game is in `state` with no fade waiting, at most `frames`. */
async function reach(studio, state, frames = 120) {
  for (let spent = 0; spent < frames; spent += 4) {
    if ((await studio.value("state")) === state && (await studio.value("pending")) === STATE.none) return;
    await studio.step([], 4);
  }
  assert.fail(`the game did not reach state ${state}: it is in ${await studio.value("state")}`);
}

async function press(studio, button) {
  await studio.step([button], 2);
  await studio.step([], 2);
}

test("the sample game, from its pieces, plays from power-on through a win, a loss and a retry", { skip: MISSING }, async (t) => {
  const game = await sampleGame();
  const studio = await cStudio(t);
  await studio.writeAll({ ...(await pieces(...GAME_PIECES)), ...game });
  const build = await studio.build();
  assert.deepEqual(
    [build.rom.title, build.rom.colorFlag, build.rom.cartridgeType, build.rom.ramSizeCode, build.rom.valid],
    ["GLIMMER HEDGE", 0xc0, 0x1b, 0x02, true],
  );
  const garden = readGarden(game["src/garden.c"].toString("utf8"));
  assert.deepEqual([garden.rows.length, garden.lanterns.length, garden.lanes.length], [18, 8, 3]);

  await studio.run(build);
  await reach(studio, STATE.title);
  assert.equal(await studio.value("has_record"), 0);
  assert.ok(colours(await studio.screen(), 0, 0, 160, 144).size > 1, "the title shows");
  await studio.step([], 37);
  await press(studio, "start");
  await reach(studio, STATE.play);
  assert.deepEqual([(await look(studio)).lit, await studio.value("lanterns")], [0, 8]);

  await winRound(studio, garden);
  await reach(studio, STATE.won);
  const seconds = await studio.value("seconds", 2);
  assert.ok(seconds > 0, `a timed win: ${seconds}`);
  assert.deepEqual(
    [await studio.value("has_record"), await studio.value("new_best"), await studio.value("record", 2)],
    [1, 1, seconds],
  );

  await press(studio, "a");
  await reach(studio, STATE.play);
  const fresh = await look(studio);
  assert.deepEqual([fresh.lit, fresh.sparks, fresh.x, fresh.y], [0, 3, 16, 64]);
  await loseRound(studio, garden);
  await reach(studio, STATE.over);
  assert.equal((await look(studio)).sparks, 0);

  await press(studio, "a");
  await reach(studio, STATE.play);
  const again = await look(studio);
  assert.deepEqual(
    [again.lit, again.sparks, again.x, again.y, (await studio.value("seconds", 2)) <= 1],
    [0, 3, 16, 64, true],
  );
  assert.equal(await studio.value("record", 2), seconds, "the best time is kept");
});

test("the sample game with a byte halved by / 2 in place of >> 1 builds, with SDCC's warning 110 at its file and line", { skip: MISSING }, async (t) => {
  const game = await sampleGame();
  const main = game["src/main.c"].toString("utf8");
  const halved = main.replace("(spark.w >> 1)", "(spark.w / 2)");
  assert.notEqual(halved, main);
  const line = halved.split("\n").findIndex((text) => text.includes("spark.w / 2")) + 1;
  const studio = await cStudio(t);
  await studio.writeAll({ ...(await pieces(...GAME_PIECES)), ...game, "src/main.c": halved });
  const build = await studio.call("rom_build");
  assert.equal(build.success, true);
  assert.deepEqual(
    build.diagnostics.map(({ severity, code, resourcePath, line }) => ({ severity, code, resourcePath, line })),
    [{ severity: "warning", code: "COMPILER_WARNING", resourcePath: "src/main.c", line }],
  );
  assert.match(build.diagnostics[0].message, /warning 110/);
});
