/// <reference lib="dom" />
/**
 * The game's on-screen buttons (pointer, keyboard and assistive clicks, held through `latch`) and the keyboard on
 * the player's page: the game's keys kept from the game where the page's own controls, notices and dialogs, or
 * the device's view, take them. `state()` reads the player's source, and whether it is busy or unusable, as a key
 * arrives; `annotating()` whether annotations are open.
 */
export function listenGameInput({
  listen,
  view,
  player,
  latch,
  input,
  keyboardButtons,
  noticeKeys,
  remoteInput,
  state,
  annotating,
}) {
  for (const [key, button] of view.gameButtons) {
    let sequence = 0;
    const pointers = new Map();
    listen(button, "pointerdown", (raw) => {
      const event = raw;
      if (event.button !== 0) return;
      event.preventDefault();
      button.focus({ preventScroll: true });
      button.setPointerCapture(event.pointerId);
      const source = `pointer-${event.pointerId}-${++sequence}`;
      pointers.set(event.pointerId, source);
      input(key, source, true);
    });
    for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
      listen(button, name, (raw) => {
        const id = raw.pointerId;
        const press = pointers.get(id);
        if (!press) return;
        pointers.delete(id);
        latch.release(key, press, { immediate: name !== "pointerup" });
      });
    }
    listen(button, "click", (raw) => {
      if (raw.detail !== 0) return;
      input(key, "accessible-click", true);
      input(key, "accessible-click", false);
    });
  }
  const keyboard = (raw) => {
    const event = raw;
    const { sourceMode, busy, unusable } = state();
    const physicalKey = event.code || event.key;
    if (noticeKeys.has(physicalKey)) {
      if (event.type === "keyup") noticeKeys.delete(physicalKey);
      event.stopImmediatePropagation();
      return;
    }
    if (sourceMode === "device") {
      // Let the device's own tabs/inputs receive the event before stopping it
      // at the host below. Window capture would swallow their keyboard UI.
      if ([view.deviceView, view.deviceActions, view.deviceFooter].some((host) => event.composedPath().includes(host)))
        return;
      if (Object.hasOwn(player.keyFuncs, event.key.toLowerCase()) || event.key === " ")
        event.stopImmediatePropagation();
      return;
    }
    // Revoke remote input before any focused-control handler stops propagation.
    if (event.type === "keydown") remoteInput?.cancel("human_input");
    const heldButton = keyboardButtons.get(physicalKey);
    if (event.type === "keyup" && heldButton) {
      keyboardButtons.delete(physicalKey);
      input(heldButton, `keyboard-${physicalKey}`, false);
      event.stopImmediatePropagation();
      event.preventDefault();
      return;
    }
    const target = event.target;
    if (
      event.type === "keydown" &&
      target?.closest("#codex-player .cgv-status, #codex-player .cgv-color-feedback") &&
      (Object.hasOwn(player.keyFuncs, event.key.toLowerCase()) || event.key === " ")
    )
      noticeKeys.add(physicalKey);
    // The host owns its Escape and Space shortcuts while selecting annotations.
    if (event.key === "Escape" || (event.key === " " && annotating())) return;
    if (
      target?.closest("[data-preview-flash], [data-preview-recording], [data-preview-error]") &&
      (Object.hasOwn(player.keyFuncs, event.key.toLowerCase()) || event.key === " ")
    ) {
      // Preserve native select/checkbox/button defaults without game hotkeys.
      event.stopImmediatePropagation();
      return;
    }
    if (target?.closest("#codex-history-menu")) return;
    const button = target?.closest("#codex-player button");
    const key = button?.dataset.gameButton;
    if (key && (event.key === "Enter" || event.key === " ")) {
      event.stopImmediatePropagation();
      event.preventDefault();
      if (event.type === "keydown") {
        const pressed = heldButton ?? key;
        keyboardButtons.set(physicalKey, pressed);
        input(pressed, `keyboard-${physicalKey}`, true);
      }
    } else if (
      (button ||
        target?.closest("#codex-player .cgv-install-slot") ||
        target?.closest("#codex-player .cgv-device-choice")) &&
      !key &&
      (Object.hasOwn(player.keyFuncs, event.key.toLowerCase()) || event.key === " ")
    ) {
      // Stop the game's global hotkeys, preserving native button activation.
      event.stopImmediatePropagation();
    } else if ((busy || unusable) && Object.hasOwn(player.keyFuncs, event.key.toLowerCase())) {
      event.stopImmediatePropagation();
      if (!event.metaKey && !event.ctrlKey && !event.altKey) event.preventDefault();
    }
  };
  listen(window, "keydown", keyboard, true);
  listen(window, "keyup", keyboard, true);
  listen(view.notices, "keydown", (raw) => {
    const event = raw;
    const target = event.target;
    if (
      target?.closest("#codex-player .cgv-status, #codex-player .cgv-color-feedback") &&
      (Object.hasOwn(player.keyFuncs, event.key.toLowerCase()) || event.key === " ")
    )
      event.stopPropagation();
  });
  for (const host of [view.deviceView, view.deviceActions, view.deviceFooter])
    for (const type of ["keydown", "keyup"])
      listen(host, type, (raw) => {
        const event = raw;
        if (Object.hasOwn(player.keyFuncs, event.key.toLowerCase()) || event.key === " ") event.stopPropagation();
      });
}
