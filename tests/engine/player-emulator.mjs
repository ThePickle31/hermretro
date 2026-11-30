// GB Studio's web player (player/web/js/script.js and its binjgb module) as the player's controls
// (engine/src/web-annotations/player.js) meet it, for their tests in jsdom: the emulator object with its keys, its
// joypad setters, pause and resume (paused when it has no animation frame), its audio and rewind, and a module whose
// memory holds the cartridge, a native state, and the two framebuffers save-state.js reads and writes. What the
// controls do to it is in `log`. The page's globals the player reads (`vm`, `Audio`, `Rewind`) are in place until the
// test ends.
import { createHash } from "node:crypto";

import { installInputOwner } from "../../engine/src/web-annotations/input-owner.js";

// Where the module keeps each thing in its memory, and their sizes (save-state.js's own for the framebuffers).
const ROM_AT = 0x1000;
const STATE_AT = 0x20_0000;
const FILE_AT = 0x21_0000;
const FRAME_AT = 0x22_0000;
const SGB_FRAME_AT = 0x25_0000;
const STATE_BYTES = 4096;
const FRAME_BYTES = 160 * 144 * 4;
const SGB_FRAME_BYTES = 256 * 224 * 4;
const JOYPAD = ["Up", "Down", "Left", "Right", "A", "B", "Select", "Start"];

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** A cartridge of `size` bytes: its header's cartridge type at 0x147, and a pattern elsewhere. */
export function cartridge(size = 0x8000) {
  const rom = new Uint8Array(size);
  for (let at = 0; at < size; at++) rom[at] = (at * 7) & 0xff;
  rom[0x147] = 0x00;
  return rom;
}

/**
 * The emulator running `rom` on a runtime whose bytes are `runtime`: `player`, the object the controls are given;
 * `state(byte)`, the native state set to `byte` throughout (what playing the game would change); `log`; and the
 * digests the preview's context names. With `input`, the module is a runtime the preview can hold input on: its joypad
 * setters and emulator calls are there, and the input owner is installed and the emulator made (as the preview's
 * bootstrap does before the player starts).
 */
export function gamePlayer(
  t,
  { rom = cartridge(), runtime = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]), input = false } = {},
) {
  const log = [];
  const heap = new Uint8Array(4 * 1024 * 1024);
  heap.set(rom, ROM_AT);
  heap.fill(1, STATE_AT, STATE_AT + STATE_BYTES);
  heap.fill(2, FRAME_AT, FRAME_AT + FRAME_BYTES);
  heap.fill(3, SGB_FRAME_AT, SGB_FRAME_AT + SGB_FRAME_BYTES);
  const module = {
    HEAPU8: heap,
    codexRuntimeSha256: sha256(runtime),
    _state_file_data_new: () => 77,
    _get_file_data_size: () => STATE_BYTES,
    _get_file_data_ptr: () => FILE_AT,
    _emulator_write_state() {
      heap.copyWithin(FILE_AT, STATE_AT, STATE_AT + STATE_BYTES);
      return 0;
    },
    _emulator_read_state() {
      heap.copyWithin(STATE_AT, FILE_AT, FILE_AT + STATE_BYTES);
      log.push("state read");
      return 0;
    },
    _file_data_delete() {},
    _free() {},
    _get_frame_buffer_ptr: () => FRAME_AT,
    _get_frame_buffer_size: () => FRAME_BYTES,
    _get_sgb_frame_buffer_ptr: () => SGB_FRAME_AT,
    _get_sgb_frame_buffer_size: () => SGB_FRAME_BYTES,
    _emulator_write_mem() {},
  };
  if (input) {
    Object.assign(module, {
      _emulator_new_simple: () => 1,
      _emulator_delete() {},
      _emulator_run_until_f64() {},
    });
    for (const name of ["up", "down", "left", "right", "A", "B", "start", "select"])
      module[`_set_joyp_${name}`] = (_e, down) => log.push(`joypad ${name} ${down ? "down" : "up"}`);
    installInputOwner(module);
  }
  const player = {
    module,
    e: input ? module._emulator_new_simple() : 1,
    romDataPtr: ROM_AT,
    ticks: 70_224 * 120,
    isRewinding: false,
    running: true,
    lastRafSec: 5,
    leftoverTicks: 3,
    get isPaused() {
      return !this.running;
    },
    cancelAnimationFrame() {
      this.running = false;
    },
    resume() {
      if (!this.running) {
        this.running = true;
        this.audio.resume();
        log.push("resumed");
      }
    },
    windowBlur() {
      for (const name of JOYPAD) this[`setJoyp${name}`](false);
    },
    audio: {
      started: false,
      pause: () => log.push("audio paused"),
      resume: () => log.push("audio resumed"),
      pushBuffer() {},
    },
    rewind: { destroy: () => log.push("rewind destroyed") },
    video: {
      uploadTexture: () => log.push("frame uploaded"),
      renderTexture: () => log.push("frame drawn"),
    },
  };
  const held = new Set();
  for (const name of JOYPAD)
    player[`setJoyp${name}`] = (down) => {
      // Only a change is logged: the player releases every button on each blur.
      if (down === held.has(name)) return;
      if (down) held.add(name);
      else held.delete(name);
      log.push(`${name} ${down ? "down" : "up"}`);
    };
  player.keyFuncs = {
    arrowup: player.setJoypUp,
    arrowdown: player.setJoypDown,
    arrowleft: player.setJoypLeft,
    arrowright: player.setJoypRight,
    z: player.setJoypA,
    x: player.setJoypB,
    enter: player.setJoypStart,
    shift: player.setJoypSelect,
    " ": () => log.push("vendor pause key"),
  };
  const gain = { setValueAtTime() {} };
  const audioContext = {
    state: "suspended",
    currentTime: 0,
    destination: {},
    createGain: () => ({ gain, connect() {}, disconnect() {} }),
  };
  class Rewind {
    constructor(module, e) {
      log.push(`rewind made for emulator ${e}${module === player.module ? "" : " of another module"}`);
    }
    destroy() {
      log.push("rewind destroyed");
    }
  }
  // The vendor's own key handlers, on the window as script.js adds them: what reaches the game is logged.
  for (const type of ["keydown", "keyup"])
    window.addEventListener(type, (event) => {
      if (event.key.toLowerCase() in player.keyFuncs) log.push(`game ${type} ${event.key}`);
    });
  const page = { vm: { volume: 0.5, updateExtRam: () => log.push("saved game written") }, Audio: { ctx: audioContext }, Rewind };
  const saved = new Map(Object.keys(page).map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
  for (const [name, value] of Object.entries(page))
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  t.after(() => {
    for (const [name, descriptor] of saved)
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
  });
  return {
    player,
    log,
    rom,
    runtime,
    romSha256: sha256(rom),
    runtimeSha256: sha256(runtime),
    /** The native state as playing would leave it: every byte `value`. */
    state: (value) => heap.fill(value, STATE_AT, STATE_AT + STATE_BYTES),
    /** The native state's first byte, which shows which state is loaded. */
    loaded: () => heap[STATE_AT],
  };
}
