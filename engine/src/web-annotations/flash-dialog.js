/// <reference lib="dom" />
import { journalAccessMessage } from "./flash-request.js";
import { FLASH_STYLES } from "./flash-styles.js";
/**
 * The Install on Chromatic control on `root` (a player view, with its install slot): its button, the panel it
 * opens and the note shown when installation needs Setup, each as an element, and `node(tag, text)`, how they
 * are made.
 */
export function mountFlashElements(root) {
  const doc = root.ownerDocument;
  const node = (tag, text) => {
    const value = doc.createElement(tag);
    if (text) value.textContent = text;
    return value;
  };
  const button = node("button");
  const buttonLabel = node("span", "Install on Chromatic");
  button.type = "button";
  button.className = "cgv-install-button";
  button.disabled = true;
  button.dataset.action = "flash-to-device";
  button.setAttribute("aria-haspopup", "dialog");
  const icon = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  const iconPath = doc.createElementNS("http://www.w3.org/2000/svg", "path");
  const plugIcon = "M9 3v5m6-5v5M6 8h12M7 8v4a5 5 0 0 0 10 0V8m-5 9v4";
  const downloadIcon = "M12 3v12m-4-4 4 4 4-4M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3";
  iconPath.setAttribute("d", plugIcon);
  icon.append(iconPath);
  button.append(icon, buttonLabel);
  const dialog = node("dialog");
  dialog.className = "cgv-dialog cgv-flash";
  dialog.dataset.previewFlash = "true";
  dialog.setAttribute("aria-labelledby", "cgv-flash-heading");
  dialog.setAttribute("aria-describedby", "cgv-flash-game");
  const heading = node("h2", "Install on Chromatic");
  heading.id = "cgv-flash-heading";
  heading.tabIndex = -1;
  const game = node("p", doc.title || "Current game");
  game.id = "cgv-flash-game";
  game.className = "cgv-flash-game";
  const select = node("select");
  select.id = "cgv-flash-device";
  select.setAttribute("aria-label", "Device");
  const picker = node("div");
  picker.className = "cgv-flash-picker";
  const deviceLabel = node("label", "Device");
  deviceLabel.htmlFor = select.id;
  const singleDevice = node("div");
  singleDevice.id = "cgv-flash-single-device";
  singleDevice.className = "cgv-flash-single-device";
  singleDevice.hidden = true;
  picker.append(deviceLabel, select, singleDevice);
  const warning = node("p", "This erases the cartridge’s current game, may erase saved progress, and makes no backup.");
  warning.id = "cgv-flash-warning";
  warning.className = "cgv-flash-warning";
  const review = node("button", "Install");
  review.type = "button";
  review.dataset.action = "review-install";
  const write = node("button", "Confirm Install");
  write.type = "button";
  write.dataset.action = "flash-game";
  const check = node("button", "Check status");
  check.type = "button";
  check.dataset.action = "flash-status";
  review.dataset.tooltip = "Review installation";
  write.dataset.tooltip = "Confirm installation on the selected cartridge";
  check.dataset.tooltip = "Check the original device operation";
  const close = node("button", "Close");
  close.type = "button";
  close.dataset.action = "close-flash";
  const actions = node("div");
  actions.className = "cgv-dialog-actions cgv-flash-actions";
  const newInstall = node("button", "Dismiss");
  newInstall.type = "button";
  newInstall.dataset.action = "dismiss-failure";
  newInstall.hidden = true;
  const progress = node("progress");
  progress.id = "cgv-flash-progress";
  progress.setAttribute("aria-label", "Device operation in progress");
  progress.hidden = true;
  const progressTrack = node("div");
  progressTrack.className = "cgv-flash-progress-track";
  progressTrack.hidden = true;
  progressTrack.append(progress);
  const progressNote = node("p", "Keep your Chromatic connected.");
  progressNote.id = "cgv-flash-progress-note";
  progressNote.className = "cgv-flash-progress-note";
  progressNote.hidden = true;
  const status = node("p");
  status.id = "cgv-flash-status";
  status.className = "cgv-flash-status cgv-dialog-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  status.hidden = true;
  const discoveryNotices = node("p");
  discoveryNotices.id = "cgv-flash-discovery-notices";
  discoveryNotices.className = "cgv-flash-status";
  discoveryNotices.setAttribute("role", "status");
  discoveryNotices.setAttribute("aria-live", "polite");
  discoveryNotices.hidden = true;
  const diagnosticText = node("pre");
  diagnosticText.id = "cgv-flash-diagnostic-text";
  diagnosticText.hidden = true;
  const copy = node("button", "Copy error");
  copy.type = "button";
  copy.dataset.action = "copy-error-diagnostics";
  actions.append(copy, close, check, newInstall, review, write);
  const handoff = node("p");
  handoff.id = "cgv-flash-handoff";
  handoff.className = "cgv-flash-reference";
  handoff.setAttribute("aria-live", "polite");
  handoff.hidden = true;
  const firmwareHelp = node("a", "Get ModRetro Updater");
  firmwareHelp.id = "cgv-firmware-help";
  firmwareHelp.setAttribute("href", "https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx");
  firmwareHelp.setAttribute("target", "_blank");
  firmwareHelp.setAttribute("rel", "noopener noreferrer");
  firmwareHelp.className = "cgv-flash-reference";
  firmwareHelp.hidden = true;
  const content = node("div");
  content.className = "cgv-flash-content";
  content.append(
    game,
    picker,
    discoveryNotices,
    warning,
    status,
    progressTrack,
    progressNote,
    handoff,
    diagnosticText,
    firmwareHelp,
  );
  dialog.append(heading, content, actions);
  const style = node("style");
  style.textContent = FLASH_STYLES;
  const permissionNote = node("p", journalAccessMessage);
  permissionNote.className = "cgv-install-note";
  permissionNote.id = "cgv-install-permission";
  permissionNote.hidden = true;
  permissionNote.setAttribute("role", "status");
  const installSlot = root.querySelector(".cgv-install-slot");
  installSlot.setAttribute("role", "group");
  installSlot.append(button);
  root.append(style, dialog, permissionNote);
  return {
    node,
    button,
    buttonLabel,
    iconPath,
    plugIcon,
    downloadIcon,
    dialog,
    heading,
    game,
    select,
    picker,
    singleDevice,
    warning,
    review,
    write,
    check,
    close,
    newInstall,
    progress,
    progressTrack,
    progressNote,
    status,
    discoveryNotices,
    diagnosticText,
    copy,
    handoff,
    firmwareHelp,
    style,
    permissionNote,
    installSlot,
  };
}
