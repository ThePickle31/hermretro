// The module hook that loads the capture page's client into the player's tests: the address the player loads it from
// is answered by its stand-in (device-view-stand-in.mjs). Registered as register.mjs registers its own, so it works on
// each Node release the engine supports.
const DEVICE_CLIENT = "https://preview.invalid/game/codex-device-view/device-capture/native-client.js";
const STAND_IN = new URL("./device-view-stand-in.mjs", import.meta.url).href;

export function resolve(specifier, context, nextResolve) {
  return specifier === DEVICE_CLIENT ? { url: STAND_IN, shortCircuit: true } : nextResolve(specifier, context);
}
