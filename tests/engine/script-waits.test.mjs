import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const { liveScripts } = await import("../../engine/src/debug/live-state.js");

const TABLE = JSON.parse(readFileSync(new URL("./script-waits/cases.json", import.meta.url), "utf8"));
const ROM_BYTES = 0x8000;

for (const { name, wram, rom, waiting } of TABLE.cases) {
  test(`waiting for input: ${name}`, () => {
    const read = (address, length) =>
      Buffer.from(Array.from({ length }, (_, index) => wram[String(address + index)] ?? 0));
    const image = Buffer.alloc(ROM_BYTES);
    for (const [offset, value] of Object.entries(rom)) image[Number(offset)] = value;
    assert.equal(liveScripts(read, TABLE.live, image).ui.waitingForInput, waiting);
  });
}
