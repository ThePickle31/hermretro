/// <reference lib="dom" />
import { mountControlTooltips } from "./control-tooltips.js";
import { mountColorRail } from "./view-colors.js";
import { viewElements } from "./view-elements.js";
import { mountHistoryMenu } from "./view-history.js";
import { SOURCE_MODE_STYLES, STYLES } from "./view-styles.js";
const BODY_CLASS = "codex-game-view-mounted";
export function createPlayerView(canvas, title) {
  const doc = canvas.ownerDocument;
  const game = canvas.closest("#game");
  const originalParent = game?.parentNode;
  if (!game || !originalParent || !doc.body)
    throw new Error("The official game canvas must be mounted before creating the player view.");
  const originalNext = game.nextSibling;
  const marker = doc.createComment("Official browser player location");
  const hadBodyClass = doc.body.classList.contains(BODY_CLASS);
  const make = viewElements(doc);
  const { element, icon, button, iconButton } = make;
  const root = element("section", "codex-game-view");
  root.id = "codex-player";
  root.dataset.source = "emulator";
  root.setAttribute("aria-label", "Game player");
  const header = element("header", "cgv-header");
  const modes = element("nav", "cgv-source-modes");
  modes.setAttribute("aria-label", "Preview source");
  const emulationMode = iconButton("source-emulator", "Live view", "device");
  emulationMode.dataset.tooltip = "Return to emulation";
  emulationMode.setAttribute("aria-pressed", "true");
  emulationMode.hidden = true;
  const deviceMode = iconButton("source-device", "Live view", "device");
  deviceMode.dataset.tooltip = "Switch to live view";
  deviceMode.setAttribute("aria-pressed", "false");
  const deviceChoice = element("span", "cgv-device-choice");
  deviceChoice.append(deviceMode);
  modes.append(emulationMode, deviceChoice);
  const modeViews = element("div", "cgv-mode-views");
  const viewsStage = element("div", "cgv-views-stage");
  const deviceView = element("div", "cgv-device-view");
  deviceView.inert = true;
  deviceView.setAttribute("aria-hidden", "true");
  const player = element("div", "cgv-player");
  const toolbar = element("div", "cgv-toolbar");
  const headerActions = element("div", "cgv-header-actions");
  const deviceActions = element("div", "cgv-device-actions");
  deviceActions.inert = true;
  deviceActions.setAttribute("aria-hidden", "true");
  const heading = element("h1", "cgv-title");
  heading.textContent = title;
  heading.title = title;
  const sound = iconButton("sound", "Mute sound", "sound");
  const play = iconButton("play", "Pause game", "pause");
  const restart = iconButton("restart", "Restart game", "restart");
  const history = iconButton("history", "Saved states", "history");
  history.setAttribute("aria-haspopup", "menu");
  history.setAttribute("aria-expanded", "false");
  history.setAttribute("aria-controls", "codex-history-menu");
  const lastCapture = button("last-capture", "Last capture", "cgv-action");
  lastCapture.textContent = "Last capture";
  lastCapture.disabled = true;
  const more = element("div", "cgv-more");
  const moreToggle = button("more", "More actions", "cgv-icon-button cgv-more-toggle");
  moreToggle.setAttribute("aria-expanded", "false");
  moreToggle.setAttribute("aria-controls", "codex-more-panel");
  const moreIcon = element("span", "");
  moreIcon.setAttribute("aria-hidden", "true");
  moreIcon.textContent = "⋯";
  moreToggle.append(moreIcon);
  const morePanel = element("div", "cgv-more-panel");
  morePanel.id = "codex-more-panel";
  morePanel.hidden = true;
  morePanel.setAttribute("role", "group");
  morePanel.setAttribute("aria-label", "More actions");
  for (const [control, label] of [
    [restart, "Restart game"],
    [history, "Saved states"],
  ]) {
    control.className = "cgv-action";
    const text = element("span", "");
    text.textContent = label;
    control.append(text);
    morePanel.append(control);
  }
  morePanel.append(lastCapture);
  more.append(moreToggle, morePanel);
  const historyMenu = mountHistoryMenu(history, make, () => root.isConnected && !morePanel.hidden);
  const annotate = iconButton("annotate", "Annotate", "annotate");
  annotate.disabled = true;
  toolbar.append(sound, play, annotate, more, historyMenu.menu);
  const deviceStage = element("div", "cgv-device-stage");
  const handheld = element("div", "cgv-handheld");
  const screen = element("div", "cgv-screen");
  const rail = mountColorRail(root, make);
  const { colors, feedback: colorFeedback } = rail;
  const dismissNotice = (notice, dismiss) => {
    notice.title = "Dismiss message";
    notice.addEventListener("click", dismiss);
    notice.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismiss();
      }
    });
  };
  dismissNotice(colorFeedback, () => {
    colorFeedback.textContent = "";
  });
  const gameButtons = new Map();
  const controls = element("div", "cgv-device-controls");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Game controls");
  for (const [name, label] of [
    ["up", "D-pad up"],
    ["down", "D-pad down"],
    ["left", "D-pad left"],
    ["right", "D-pad right"],
    ["b", "B button"],
    ["a", "A button"],
    ["select", "Select"],
    ["start", "Start"],
  ]) {
    const key = button(name, label, "cgv-game-button");
    key.dataset.gameButton = name;
    controls.append(key);
    gameButtons.set(name, key);
  }
  handheld.append(rail.shell, screen, heading, controls);
  deviceStage.append(handheld, colors);
  const keyboardHints = element("div", "cgv-keyboard-hints");
  keyboardHints.setAttribute("role", "group");
  keyboardHints.setAttribute("aria-label", "Keyboard controls");
  const actionHints = element("ul", "cgv-keyboard-row cgv-keyboard-actions");
  actionHints.setAttribute("aria-label", "Keyboard shortcuts");
  const keyboardRows = [actionHints];
  keyboardHints.append(...keyboardRows);
  const hintGroups = [];
  for (const hint of [
    {
      row: actionHints,
      keys: ["arrowleft", "arrowup", "arrowdown", "arrowright"],
      labels: ["←", "↑", "↓", "→"],
      action: "Move",
    },
    { row: actionHints, keys: ["z"], labels: ["Z"], action: "A" },
    { row: actionHints, keys: ["x"], labels: ["X"], action: "B" },
    { row: actionHints, keys: ["enter"], labels: ["Enter"], action: "Start" },
    { row: actionHints, keys: ["p"], labels: ["P"], action: "Select" },
  ]) {
    const group = element("li", `cgv-keyboard-hint${hint.action === "Move" ? " cgv-keyboard-movement" : ""}`);
    const keycaps = element("span", "cgv-keycaps");
    for (const label of hint.labels) {
      const keycap = element("kbd", "");
      keycap.textContent = label;
      keycaps.append(keycap);
    }
    const action = element("span", "");
    action.textContent = hint.action;
    group.append(keycaps, action);
    hint.row.append(group);
    hintGroups.push({ node: group, keys: hint.keys, row: hint.row });
  }
  const installSlot = element("div", "cgv-install-slot");
  const sharedFooter = element("div", "cgv-shared-footer");
  const hintArea = element("div", "cgv-hint-area");
  const deviceFooter = element("div", "cgv-device-footer");
  deviceFooter.hidden = true;
  const status = element("p", "cgv-status");
  status.setAttribute("role", "button");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  status.tabIndex = 0;
  let dismissedStatus = "";
  dismissNotice(status, () => {
    dismissedStatus = status.textContent ?? "";
    status.textContent = "";
  });
  const noticeStack = element("div", "cgv-notice-stack");
  noticeStack.append(deviceFooter, colorFeedback, status);
  const recording = element("div", "cgv-recording");
  deviceStage.append(recording);
  headerActions.append(toolbar, deviceActions);
  header.append(headerActions);
  player.append(deviceStage);
  hintArea.append(keyboardHints);
  sharedFooter.append(hintArea, installSlot, noticeStack);
  viewsStage.append(player, deviceView, modes);
  modeViews.append(viewsStage, sharedFooter);
  root.append(header, modeViews);
  let pendingSourceFocus;
  let sourceHadFocus = false;
  const win = doc.defaultView;
  const closeMore = (restoreFocus) => {
    if (morePanel.hidden) return;
    historyMenu.close(false);
    morePanel.hidden = true;
    moreToggle.setAttribute("aria-expanded", "false");
    moreToggle.setAttribute("aria-label", "More actions");
    moreToggle.dataset.tooltip = "More actions";
    doc.removeEventListener("pointerdown", outsideMore, true);
    doc.removeEventListener("focusin", outsideMore, true);
    win?.removeEventListener("blur", blurMore);
    if (restoreFocus && !destroyed) moreToggle.focus({ preventScroll: true });
  };
  const outsideMore = (event) => {
    const path = event.composedPath();
    if (!path.includes(more) && !path.includes(historyMenu.menu)) closeMore(false);
  };
  const blurMore = () => closeMore(false);
  const toggleMore = () => {
    if (!morePanel.hidden) {
      closeMore(false);
      return;
    }
    morePanel.hidden = false;
    moreToggle.setAttribute("aria-expanded", "true");
    moreToggle.setAttribute("aria-label", "Close more actions");
    moreToggle.dataset.tooltip = "Close more actions (Esc)";
    doc.addEventListener("pointerdown", outsideMore, true);
    doc.addEventListener("focusin", outsideMore, true);
    win?.addEventListener("blur", blurMore);
  };
  const moreKeyDown = (event) => {
    event.stopPropagation();
    if (event.key === "Escape" && !morePanel.hidden) {
      event.preventDefault();
      closeMore(true);
    }
  };
  const moreKeyUp = (event) => event.stopPropagation();
  const moreClick = (event) => {
    const path = event.composedPath();
    if (path.includes(lastCapture)) closeMore(false);
    else if (path.includes(restart)) closeMore(true);
  };
  more.addEventListener("keydown", moreKeyDown);
  more.addEventListener("keyup", moreKeyUp);
  morePanel.addEventListener("click", moreClick);
  const style = doc.createElement("style");
  style.dataset.codexGameView = "";
  style.textContent = STYLES + SOURCE_MODE_STYLES;
  doc.head.append(style);
  doc.body.classList.add(BODY_CLASS);
  originalParent.insertBefore(marker, game);
  originalParent.insertBefore(root, game);
  screen.append(game);
  const destroyTooltips = mountControlTooltips(root);
  let destroyed = false;
  // The still-mounted emulator is the geometry anchor, including after resize.
  const alignDevice = () => {
    const top = deviceStage.getBoundingClientRect().top - modeViews.getBoundingClientRect().top;
    deviceView.style.setProperty("--cgv-device-top", `${top}px`);
  };
  const deviceGeometry = new ResizeObserver(alignDevice);
  deviceGeometry.observe(player);
  alignDevice();
  const view = {
    root,
    emulationMode,
    deviceMode,
    deviceView,
    deviceActions,
    deviceFooter,
    notices: noticeStack,
    play,
    sound,
    restart,
    history,
    annotate,
    moreToggle,
    toggleMore,
    recording,
    lastCapture,
    gameButtons,
    setDeviceUnavailable(reason) {
      if (reason) {
        deviceChoice.tabIndex = 0;
        deviceChoice.dataset.unavailable = "true";
        deviceChoice.dataset.tooltip = reason;
        deviceChoice.setAttribute("role", "group");
        deviceChoice.setAttribute("aria-label", `Device unavailable. ${reason}`);
      } else {
        deviceChoice.removeAttribute("tabindex");
        deviceChoice.removeAttribute("role");
        deviceChoice.removeAttribute("aria-label");
        delete deviceChoice.dataset.unavailable;
        delete deviceChoice.dataset.tooltip;
      }
    },
    rememberSourceFocus() {
      sourceHadFocus = doc.activeElement === emulationMode || doc.activeElement === deviceMode;
    },
    setSourceMode(mode) {
      const focusedMode = doc.activeElement === emulationMode || doc.activeElement === deviceMode;
      if (mode === "device") closeMore(false);
      alignDevice();
      root.dataset.source = mode;
      player.inert = mode === "device";
      toolbar.inert = mode === "device";
      toolbar.setAttribute("aria-hidden", String(mode === "device"));
      deviceView.inert = mode !== "device";
      deviceActions.inert = mode !== "device";
      deviceActions.setAttribute("aria-hidden", String(mode !== "device"));
      keyboardHints.setAttribute("aria-hidden", String(mode === "device"));
      recording.hidden = mode === "device";
      deviceFooter.hidden = mode !== "device";
      colorFeedback.hidden = mode === "device";
      deviceView.setAttribute("aria-hidden", String(mode !== "device"));
      emulationMode.hidden = mode !== "device";
      deviceChoice.hidden = mode === "device";
      emulationMode.setAttribute("aria-pressed", String(mode === "device"));
      deviceMode.setAttribute("aria-pressed", String(mode === "device"));
      if (focusedMode || sourceHadFocus) pendingSourceFocus = mode === "device" ? emulationMode : deviceMode;
      if (mode === "emulator") {
        rail.restore();
      }
    },
    restoreSourceFocus() {
      const target = pendingSourceFocus;
      pendingSourceFocus = undefined;
      sourceHadFocus = false;
      if (target && !target.disabled && !destroyed && (doc.activeElement === doc.body || doc.activeElement === target))
        target.focus({ preventScroll: true });
    },
    setPaused(paused) {
      root.dataset.paused = String(paused);
      const label = paused ? "Resume game" : "Pause game";
      play.setAttribute("aria-label", label);
      play.dataset.tooltip = label;
      play.replaceChildren(icon(paused ? "play" : "pause"));
    },
    setMuted(muted) {
      root.dataset.muted = String(muted);
      const label = muted ? "Enable sound" : "Mute sound";
      sound.setAttribute("aria-label", label);
      sound.dataset.tooltip = label;
      sound.replaceChildren(icon(muted ? "muted" : "sound"));
    },
    setAnnotating(active) {
      root.dataset.annotating = String(active);
      annotate.setAttribute("aria-pressed", String(active));
      const label = active ? "Exit annotation mode" : "Annotate game";
      annotate.setAttribute("aria-label", label);
      annotate.dataset.tooltip = label;
    },
    setKeyboardHints(keys) {
      const available = new Set(keys.map((key) => key.toLowerCase()));
      for (const group of hintGroups) group.node.hidden = !group.keys.every((key) => available.has(key));
      for (const row of keyboardRows)
        row.hidden = hintGroups.filter((group) => group.row === row).every((group) => group.node.hidden);
      keyboardHints.hidden = hintGroups.every((group) => group.node.hidden);
      for (const [button, key, label] of [
        ["up", "arrowup", "↑"],
        ["down", "arrowdown", "↓"],
        ["left", "arrowleft", "←"],
        ["right", "arrowright", "→"],
        ["a", "z", "Z"],
        ["b", "x", "X"],
        ["start", "enter", "Enter"],
        ["select", "p", "P"],
      ]) {
        const control = gameButtons.get(button);
        const name = control.getAttribute("aria-label");
        control.dataset.tooltip = available.has(key) ? `${name} (${label})` : name;
      }
    },
    beginHistoryRequest() {
      return historyMenu.begin();
    },
    showHistory(states, choose) {
      historyMenu.show(states, choose);
    },
    hideHistory() {
      historyMenu.close(true);
    },
    show(message) {
      if (!message) dismissedStatus = "";
      status.textContent = message === dismissedStatus ? "" : message;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      destroyTooltips();
      deviceGeometry.disconnect();
      closeMore(false);
      historyMenu.dispose();
      more.removeEventListener("keydown", moreKeyDown);
      more.removeEventListener("keyup", moreKeyUp);
      morePanel.removeEventListener("click", moreClick);
      doc.removeEventListener("pointerdown", outsideMore, true);
      doc.removeEventListener("focusin", outsideMore, true);
      win?.removeEventListener("blur", blurMore);
      rail.dispose();
      if (marker.parentNode) marker.parentNode.replaceChild(game, marker);
      else originalParent.insertBefore(game, originalNext?.parentNode === originalParent ? originalNext : null);
      root.remove();
      style.remove();
      if (!hadBodyClass) doc.body.classList.remove(BODY_CLASS);
    },
  };
  view.setPaused(false);
  view.setMuted(false);
  view.setAnnotating(false);
  return view;
}
