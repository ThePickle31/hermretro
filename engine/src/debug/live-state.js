// A running game's state as its memory holds it: where the build's symbols put the actors, the player, the
// script contexts and the platform state in WRAM, and how their bytes decode.
import { LIVE_STATE_LAYOUT } from "../build/build-provenance.js";
export const WRAM_BASE = 0xc000;
export const WRAM_BANKED_BASE = WRAM_BASE + 0x1000;
export const LIVE_ACTOR_BYTES = 56;
export const LIVE_ACTOR_SLOTS = 21;
export const LIVE_SCENE_ACTORS = 20;
const LIVE_CONTEXT_BYTES = 19;
const LIVE_CONTEXT_SLOTS = 16;
export const LIVE_WINDOW_HIDDEN_Y = 144;
const LIVE_DIRECTIONS = ["down", "right", "up", "left"];
const LIVE_DIRECTION_CODES = { down: 0, right: 1, up: 2, left: 3 };
const LIVE_BUTTONS = [
  ["right", 0x01],
  ["left", 0x02],
  ["up", 0x04],
  ["down", 0x08],
  ["a", 0x10],
  ["b", 0x20],
  ["select", 0x40],
  ["start", 0x80],
];
const LIVE_DPAD = 0x0f;
const LIVE_OPCODES = { overlayWait: 0x44, choice: 0x48, inputWait: 0x52 };
const LIVE_UI_WAIT = { window: 1, text: 2 };
const LIVE_UI_WAIT_BUTTONS = [
  ["a", 4, 0x10],
  ["b", 8, 0x20],
  ["any", 16, 0xff],
];
const LIVE_MENU_CANCEL_B = 2;
export const LIVE_SCRIPT_RULES = {
  opcodes: LIVE_OPCODES,
  uiWait: LIVE_UI_WAIT,
  uiWaitButtons: LIVE_UI_WAIT_BUTTONS.map(([, flag, mask]) => [flag, mask]),
  menuCancelB: LIVE_MENU_CANCEL_B,
  dpad: LIVE_DPAD,
  contextBytes: LIVE_CONTEXT_BYTES,
  contextSlots: LIVE_CONTEXT_SLOTS,
};
export const LIVE_SYMBOLS = {
  actors: ["_actors", LIVE_ACTOR_BYTES * LIVE_ACTOR_SLOTS],
  actorsLength: ["_actors_len", 1],
  playerMoving: ["_player_moving", 1],
  contexts: ["_CTXS", LIVE_CONTEXT_BYTES * LIVE_CONTEXT_SLOTS],
  firstContext: ["_first_ctx", 2],
  executingContext: ["_executing_ctx", 2],
  lockState: ["_vm_lock_state", 1],
  exceptionCode: ["_vm_exception_code", 1],
  windowX: ["_win_pos_x", 1],
  windowTargetX: ["_win_dest_pos_x", 1],
  windowY: ["_win_pos_y", 1],
  windowTargetY: ["_win_dest_pos_y", 1],
  textDrawn: ["_text_drawn", 1],
  joyPressed: ["_joy_pressed", 1],
  frameJoy: ["_frame_joy", 1],
  lastJoy: ["_last_joy", 1],
};
export const LIVE_PLATFORM_SYMBOLS = {
  state: ["_plat_state", 1],
  velocityX: ["_plat_vel_x", 2],
  velocityY: ["_plat_vel_y", 2],
};
const LIVE_PLATFORM_STATES = ["fall", "ground", "jump", "dash", "ladder", "wall", "knockback", "blank", "run", "float"];
function wramAddresses(definitions, symbols) {
  const addresses = {};
  for (const [key, [symbol, length]] of Object.entries(symbols)) {
    const address = definitions.get(symbol);
    if (address === undefined || address < WRAM_BASE || address + length > WRAM_BASE + 0x2000) return undefined;
    addresses[key] = address;
  }
  return Object.freeze(addresses);
}
function romOffset(rom, bank, address) {
  const offset = address < 0x4000 ? address : bank * 0x4000 + address - 0x4000;
  return address < 0x8000 && offset >= 0 && offset < rom.length ? offset : undefined;
}
function authoredSubpixels(value, coordinateType) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.floor(value * (coordinateType === "pixels" ? 32 : 256))
    : undefined;
}
function naturalPathCompare(left, right) {
  const leftParts = String(left).split(/[\\/]/);
  const rightParts = String(right).split(/[\\/]/);
  for (let index = 0; index < Math.min(leftParts.length, rightParts.length); index++) {
    const leftPart = leftParts[index].replace(/\.[^.]*/, "");
    const rightPart = rightParts[index].replace(/\.[^.]*/, "");
    if (leftPart !== rightPart)
      return leftPart.localeCompare(rightPart, undefined, { numeric: true, sensitivity: "base" });
  }
  return leftParts.length - rightParts.length;
}
export function compiledActorOrder(a, b) {
  return a._index < b._index ? -1 : a._index > b._index ? 1 : naturalPathCompare(a.resourcePath, b.resourcePath);
}
function compiledSceneActors(snapshot, scene, definitions, rom) {
  const sceneActors = Array.isArray(scene.actors) ? scene.actors : [];
  if (sceneActors.some((actor) => typeof actor.prefabId === "string" && actor.prefabId !== "")) {
    return { reason: `Scene ${scene.symbol} has prefab actors, whose compiled sprites this build does not map.` };
  }
  const authored = [...sceneActors]
    .sort(compiledActorOrder)
    .slice(0, LIVE_SCENE_ACTORS)
    .flatMap((actor) => {
      const sprite = snapshot.assetsById.get(actor.spriteSheetId);
      return sprite?.type === "sprite" ? [{ actor, sprite }] : [];
    });
  if (authored.length === 0) return { actors: [] };
  const symbol = `${scene.symbol}_actors`;
  const encoded = definitions.get(`_${symbol}`);
  const bank = definitions.get(`___bank_${symbol}`);
  if (encoded === undefined || bank === undefined || Math.floor(encoded / 0x10000) !== bank) {
    return { reason: `Scene ${scene.symbol} has no compiled actor table in this build's linker sidecar.` };
  }
  const address = encoded % 0x10000;
  const identities = [];
  for (const [index, { actor, sprite }] of authored.entries()) {
    const offset = romOffset(rom, bank, address + index * LIVE_ACTOR_BYTES);
    const spriteAddress = typeof sprite.symbol === "string" ? definitions.get(`_${sprite.symbol}`) : undefined;
    const spriteBank = typeof sprite.symbol === "string" ? definitions.get(`___bank_${sprite.symbol}`) : undefined;
    const x = authoredSubpixels(actor.x, actor.coordinateType);
    const y = authoredSubpixels(actor.y, actor.coordinateType);
    const direction = LIVE_DIRECTION_CODES[actor.direction] ?? LIVE_DIRECTION_CODES.down;
    if (
      offset === undefined ||
      offset + LIVE_ACTOR_BYTES > rom.length ||
      spriteAddress === undefined ||
      spriteBank === undefined ||
      rom.readUInt16LE(offset + 1) !== x ||
      rom.readUInt16LE(offset + 3) !== y ||
      rom[offset + 5] !== direction ||
      rom[offset + 38] !== spriteBank ||
      rom.readUInt16LE(offset + 39) !== spriteAddress % 0x10000
    ) {
      return { reason: `Scene ${scene.symbol}'s compiled actors do not match its authored actors in order.` };
    }
    identities.push(`${actor._index}:${x}:${y}:${direction}:${sprite.symbol}`);
  }
  return {
    actors: authored.map(({ actor }, index) => ({
      id: actor.id,
      name: typeof actor.name === "string" ? actor.name : "",
      symbol: typeof actor.symbol === "string" ? actor.symbol : null,
      slot: index + 1,
      ...(identities.indexOf(identities[index]) !== identities.lastIndexOf(identities[index])
        ? { ambiguous: true }
        : {}),
    })),
  };
}
export function liveActor(bytes, slot) {
  const offset = slot * LIVE_ACTOR_BYTES;
  const flags = bytes[offset];
  const x = bytes.readUInt16LE(offset + 1);
  const y = bytes.readUInt16LE(offset + 3);
  const animation = bytes[offset + 20];
  return {
    slot,
    x: x >> 8,
    y: y >> 8,
    pixelX: x >> 5,
    pixelY: y >> 5,
    direction: LIVE_DIRECTIONS[bytes[offset + 5]] ?? "none",
    moving: animation >= 4 && animation < 8,
    moveSpeed: bytes[offset + 19] / 32,
    active: (flags & 0x20) !== 0,
    hidden: (flags & 0x02) !== 0,
  };
}
export function livePlayer(read, live, actorBytes, sceneType, locked) {
  const player = liveActor(actorBytes, 0);
  if (sceneType !== "PLATFORM")
    return { ...player, moving: player.moving || read(live.addresses.playerMoving, 1)[0] !== 0 };
  if (live.platform === undefined) return { ...player, moving: null };
  const state = LIVE_PLATFORM_STATES[read(live.platform.state, 1)[0]] ?? "unknown";
  const velocityX = read(live.platform.velocityX, 2).readInt16LE(0);
  const velocityY = read(live.platform.velocityY, 2).readInt16LE(0);
  const grounded = state === "ground" || state === "run";
  return {
    ...player,
    moving: !locked && (velocityX !== 0 || (!grounded && velocityY !== 0)),
    platform: { state, velocityX: (velocityX >> 8) / 16, velocityY: (velocityY >> 8) / 16 },
  };
}
function buttonNames(mask) {
  return LIVE_BUTTONS.filter(([, bit]) => (mask & bit) !== 0).map(([name]) => name);
}
function scriptByte(rom, context, delta) {
  const offset = romOffset(rom, context.bank, context.pc + delta);
  return offset === undefined ? undefined : rom[offset];
}
function modalHandler(rom, context) {
  const at = (delta) => scriptByte(rom, context, delta);
  if (at(-5) === LIVE_OPCODES.choice && at(-4) > 0)
    return { kind: "menu", count: at(-4), cancelB: (at(-3) & LIVE_MENU_CANCEL_B) !== 0 };
  if (at(-3) === LIVE_OPCODES.overlayWait && at(-1) === 1) return { kind: "overlay", flags: at(-2), modal: true };
  return undefined;
}
function pendingWait(rom, context) {
  const at = (delta) => scriptByte(rom, context, delta);
  if (at(0) === LIVE_OPCODES.overlayWait && at(2) === 0) return { kind: "overlay", flags: at(1), modal: false };
  if (at(0) === LIVE_OPCODES.inputWait) return { kind: "input", mask: at(1) };
  return undefined;
}
export function liveScripts(read, addresses, rom) {
  const contextBytes = read(addresses.contexts, LIVE_CONTEXT_BYTES * LIVE_CONTEXT_SLOTS);
  const executing = read(addresses.executingContext, 2).readUInt16LE(0);
  const locked = read(addresses.lockState, 1)[0] !== 0;
  const joyPressed = read(addresses.joyPressed, 1)[0];
  const frameJoy = read(addresses.frameJoy, 1)[0];
  const lastJoy = read(addresses.lastJoy, 1)[0];
  const windowY = read(addresses.windowY, 1)[0];
  const overlayOpen = windowY < LIVE_WINDOW_HIDDEN_Y;
  const windowArrived =
    read(addresses.windowX, 1)[0] === read(addresses.windowTargetX, 1)[0] &&
    windowY === read(addresses.windowTargetY, 1)[0];
  const textDrawn = read(addresses.textDrawn, 1)[0] !== 0;
  const contexts = [];
  for (
    let pointer = read(addresses.firstContext, 2).readUInt16LE(0);
    pointer !== 0 && contexts.length < LIVE_CONTEXT_SLOTS;
  ) {
    const index = (pointer - addresses.contexts) / LIVE_CONTEXT_BYTES;
    if (!Number.isInteger(index) || index < 0 || index >= LIVE_CONTEXT_SLOTS) break;
    const offset = index * LIVE_CONTEXT_BYTES;
    contexts.push({
      pointer,
      pc: contextBytes.readUInt16LE(offset),
      bank: contextBytes[offset + 2],
      waitable: contextBytes[offset + 16] !== 0,
    });
    pointer = contextBytes.readUInt16LE(offset + 3);
  }
  const active = contexts.find((context) => context.pointer === executing && !context.waitable);
  const modal = active === undefined ? undefined : modalHandler(rom, active);
  let waits;
  if (modal?.kind === "menu") {
    const choosing =
      (joyPressed & LIVE_DPAD) === 0 && ((joyPressed & 0x10) !== 0 || (modal.cancelB && (joyPressed & 0x20) !== 0));
    waits = choosing ? [] : [modal];
  } else if (modal) {
    waits = [modal];
  } else if (executing !== 0 && !locked) {
    waits = [];
  } else {
    waits = contexts
      .filter((context) => context.waitable && (!locked || context.pointer === executing))
      .map((context) => pendingWait(rom, context))
      .filter(Boolean);
  }
  const buttons = new Set();
  let dialogue;
  let menuOptions;
  for (const wait of waits) {
    if (wait.kind === "menu") {
      dialogue = "menu";
      menuOptions = wait.count;
      buttons.add("a");
      if (wait.cancelB) buttons.add("b");
    } else if (wait.kind === "input") {
      if (frameJoy === lastJoy || (frameJoy & wait.mask) === 0)
        buttonNames(wait.mask).forEach((button) => buttons.add(button));
    } else {
      const waited = LIVE_UI_WAIT_BUTTONS.filter(([, flag]) => (wait.flags & flag) !== 0);
      const ready =
        (!(wait.flags & LIVE_UI_WAIT.text) || textDrawn) && (!(wait.flags & LIVE_UI_WAIT.window) || windowArrived);
      if (waited.length === 0 || !ready) {
        dialogue ??= "drawing";
      } else if (wait.modal || !waited.every(([, , mask]) => (joyPressed & mask) !== 0)) {
        if (dialogue !== "menu") dialogue = "waiting";
        waited.forEach(([button]) => buttons.add(button));
      }
    }
  }
  return {
    ui: {
      overlayOpen,
      dialogue: dialogue ?? (!textDrawn ? "drawing" : overlayOpen ? "unknown" : "none"),
      ...(menuOptions === undefined ? {} : { menuOptions }),
      waitingForInput: buttons.size > 0,
      buttons: [...buttons],
    },
    scripts: { running: contexts.length, locked },
  };
}
export function liveStateMapping(receipt, snapshot, definitions, rom, scenes) {
  if (receipt.artifacts.liveStateLayout !== LIVE_STATE_LAYOUT) {
    return {
      reason:
        "Live actor, dialogue and script state is unavailable: this build's engine files differ from the GB Studio engine it is read against.",
    };
  }
  const addresses = wramAddresses(definitions, LIVE_SYMBOLS);
  if (addresses === undefined) {
    return {
      reason:
        "Live actor, dialogue and script state is unavailable: this build's linker sidecar lacks the engine symbols it reads.",
    };
  }
  const actorsByScene = new Map(
    scenes.map(({ id }) => [id, compiledSceneActors(snapshot, snapshot.scenesById.get(id), definitions, rom)]),
  );
  return {
    rom,
    addresses,
    platform: wramAddresses(definitions, LIVE_PLATFORM_SYMBOLS),
    fade: wramAddresses(definitions, { running: ["_fade_running", 1] })?.running,
    gameTime: wramAddresses(definitions, { time: ["_game_time", 1] })?.time,
    actorsByScene,
  };
}
