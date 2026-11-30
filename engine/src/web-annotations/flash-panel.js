/// <reference lib="dom" />
import { errorReport } from "./flash-report.js";
/**
 * The Install on Chromatic control and its panel (`ui`, flash-dialog.js) drawn from the control's state: the
 * button and what it says, the panel's step (choosing a device, confirming, installing, done, or what went
 * wrong) and its error report. A device no longer offered is unselected, which ends a confirmation: what it
 * returns is whether the panel is still confirming, and whether its report changed (a copy of the old one is
 * then stale).
 */
export function showPanel(ui, state) {
  const {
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
    permissionNote,
    installSlot,
  } = ui;
  const {
    snapshot,
    pending,
    generation,
    sourceRevision,
    reviewed,
    readFailed,
    statusErrorCode,
    unknown,
    accessDenied,
    connectionLost,
    submittingFlash,
    dismissedSuccess,
    busy,
    captureBusy,
    playerUnavailable,
  } = state;
  let { confirming } = state;
  let reportChanged = false;
  const freshDevices =
    snapshot?.available && !snapshot.blocked && !snapshot.discoveryError && !accessDenied
      ? snapshot.devices.filter((device) => Date.parse(device.expiresAt) > Date.now())
      : [];
  if (!freshDevices.some((device) => device.token === select.value)) {
    const previous = select.value;
    select.value = freshDevices.length === 1 ? freshDevices[0].token : "";
    if (select.value !== previous) confirming = false;
  }
  const report = errorReport(snapshot, readFailed, sourceRevision, statusErrorCode, pending);
  const previewConnection = report.subject === "preview-connection";
  const installing =
    submittingFlash || (snapshot?.operation?.command === "flash" && snapshot.operation.state === "running");
  const discovering =
    !snapshot ||
    snapshot?.detecting ||
    (snapshot?.operation?.command === "list_devices" && snapshot.operation.state === "running");
  const successful =
    snapshot?.operation?.command === "flash" &&
    snapshot.operation.state === "succeeded" &&
    snapshot.operation.cartridgeWrite === "vendor-reported-success";
  const completed =
    !!snapshot &&
    successful &&
    snapshot.operation.generation === generation &&
    snapshot.operation.romSha256 === snapshot.rom.sha256 &&
    snapshot.operation.operationId !== dismissedSuccess;
  const needsAttention =
    !reviewed &&
    (pending?.action === "flash" ||
      (snapshot?.operation?.command === "flash" &&
        (snapshot.operation.state === "unresolved" || snapshot.operation.cartridgeWrite === "outcome-unverified")));
  // A setup failure is not a connected device. Keep existing operation
  // recovery reachable even when its journal can no longer be accessed.
  const setupRequired =
    accessDenied &&
    !pending &&
    !unknown &&
    snapshot?.operation?.command !== "flash" &&
    !(snapshot?.blocked && !discovering);
  // A retained background scan can predate the current write. The write's
  // live status takes precedence until it settles.
  const discoveryFailed = !!snapshot?.discoveryError && !installing;
  const diagnostics =
    discoveryFailed ||
    !!snapshot?.discoveryNotices?.length ||
    readFailed ||
    (!!snapshot && (!snapshot.available || (snapshot.blocked && !discovering)));
  const recovery =
    !setupRequired &&
    !installing &&
    (!!needsAttention || unknown || readFailed || (!!snapshot?.blocked && !discovering));
  const settledFailure =
    !reviewed &&
    !readFailed &&
    !unknown &&
    snapshot?.operation?.state === "failed" &&
    snapshot.operation.diagnostics?.processCompletion === "closed";
  const activationRequired =
    settledFailure &&
    snapshot?.operation?.diagnostics?.commands.some(
      (command) => !!command && typeof command === "object" && command.vendorCode === "feature.developer_mode_required",
    );
  newInstall.textContent = reviewed ? "Choose device" : activationRequired ? "Check again" : "Dismiss";
  newInstall.hidden =
    readFailed || (reviewed ? !!snapshot?.devices.length : !settledFailure || !snapshot?.dismissalAvailable);
  newInstall.disabled = busy || captureBusy;
  const selecting = !setupRequired && !confirming && !installing && !completed && !recovery;
  const reviewing = !setupRequired && confirming && !installing && !completed && !recovery;
  const retainedInstall = installing || completed || settledFailure || needsAttention || unknown || !!pending;
  const detected = snapshot?.available && snapshot.devices.some((device) => Date.parse(device.expiresAt) > Date.now());
  const canOpen = reviewed || setupRequired || retainedInstall || recovery || diagnostics || detected;
  button.disabled = playerUnavailable || !canOpen || (captureBusy && !retainedInstall);
  iconPath.setAttribute("d", button.disabled ? plugIcon : downloadIcon);
  const description = setupRequired
    ? "Chromatic installation unavailable"
    : connectionLost
      ? "Preview connection lost"
      : installing
        ? "Installing on Chromatic…"
        : completed
          ? "Game installed"
          : settledFailure
            ? "Review installation failure"
            : unknown
              ? "Check device status"
              : captureBusy
                ? "Finish device capture to install"
                : diagnostics
                  ? "Check device connection"
                  : canOpen
                    ? "Install on Chromatic"
                    : discovering
                      ? "Looking for your Chromatic…"
                      : "Connect your Chromatic to install";
  buttonLabel.textContent = setupRequired
    ? "Setup"
    : connectionLost
      ? "Retry"
      : installing
        ? submittingFlash && snapshot?.operation?.state !== "running"
          ? "Preparing…"
          : "Writing…"
        : completed
          ? "Done"
          : settledFailure
            ? "Review"
            : unknown
              ? "Status"
              : captureBusy
                ? "Busy"
                : diagnostics
                  ? "Check"
                  : discovering && !canOpen
                    ? "Finding Chromatic…"
                    : "Install on Chromatic";
  button.dataset.tooltip = description;
  button.setAttribute(
    "aria-label",
    buttonLabel.textContent === description ? description : `${buttonLabel.textContent}: ${description}`,
  );
  // Disabled buttons cannot receive keyboard focus or our control tooltip.
  // Keep their explanation discoverable without enabling the install action.
  installSlot.tabIndex = button.disabled ? 0 : -1;
  if (button.disabled) {
    installSlot.dataset.tooltip = description;
    installSlot.setAttribute("aria-label", description);
  } else {
    delete installSlot.dataset.tooltip;
    installSlot.removeAttribute("aria-label");
  }
  permissionNote.hidden = !setupRequired;
  if (setupRequired) button.setAttribute("aria-describedby", permissionNote.id);
  else button.removeAttribute("aria-describedby");
  close.dataset.tooltip = completed ? "Done" : "Close device panel";
  const blocked =
    busy ||
    captureBusy ||
    unknown ||
    readFailed ||
    !snapshot ||
    snapshot.blocked ||
    !snapshot.available ||
    !!snapshot.discoveryError;
  select.disabled = blocked || !freshDevices.length;
  select.dataset.empty = String(!select.value);
  select.hidden = freshDevices.length === 1;
  singleDevice.hidden = freshDevices.length !== 1;
  const singleLabel = freshDevices.length === 1 ? freshDevices[0].label : "";
  if (singleDevice.textContent !== singleLabel) singleDevice.textContent = singleLabel;
  review.disabled = write.disabled = blocked || !select.value;
  check.disabled = busy;
  // An in-flight write is necessarily unverified; only a settled or
  // unresolved outcome is an error, unless the status read itself failed.
  const errorVisible =
    readFailed ||
    unknown ||
    snapshot?.available === false ||
    discoveryFailed ||
    (!reviewed &&
      (snapshot?.operation?.state === "failed" ||
        snapshot?.operation?.state === "unresolved" ||
        (snapshot?.operation?.state !== "running" && snapshot?.operation?.cartridgeWrite === "outcome-unverified")));
  dialog.setAttribute("role", errorVisible ? "alertdialog" : "dialog");
  dialog.dataset.state = errorVisible ? "error" : completed ? "success" : installing ? "running" : "ready";
  progress.hidden = !installing || errorVisible;
  progressTrack.hidden = progress.hidden;
  progressNote.hidden = progress.hidden;
  discoveryNotices.hidden = installing || !snapshot?.discoveryNotices?.length;
  copy.hidden = !errorVisible;
  firmwareHelp.hidden = !activationRequired;
  const reportText = JSON.stringify(report, null, 2);
  if (diagnosticText.textContent !== (errorVisible ? reportText : "")) {
    reportChanged = true;
    handoff.textContent = "";
    handoff.hidden = true;
    diagnosticText.textContent = errorVisible ? reportText : "";
    diagnosticText.hidden = true;
  }
  check.textContent = previewConnection ? "Retry connection" : settledFailure ? "Refresh status" : "Check status";
  check.dataset.tooltip = previewConnection
    ? "Try reconnecting to this preview server"
    : settledFailure
      ? "Read this operation's recorded result again"
      : "Check the original device operation";
  picker.hidden = !selecting;
  game.hidden = !selecting;
  warning.hidden = !reviewing;
  review.hidden = !selecting;
  write.hidden = !reviewing;
  check.hidden =
    setupRequired ||
    (settledFailure && !discoveryFailed) ||
    (!recovery && !discoveryFailed && !(installing && (readFailed || unknown)));
  if (
    !discoveryFailed &&
    (reviewing ||
      (selecting && successful) ||
      (discovering && !readFailed && !unknown) ||
      (!readFailed &&
        !unknown &&
        !snapshot?.blocked &&
        snapshot?.operation?.command === "list_devices" &&
        snapshot.operation.state === "succeeded" &&
        snapshot.devices.length))
  )
    status.hidden = true;
  heading.textContent = previewConnection
    ? "Game preview disconnected"
    : setupRequired
      ? "Chromatic installation unavailable"
      : installing && !errorVisible
        ? "Installing on Chromatic"
        : settledFailure
          ? activationRequired
            ? "Set up your Chromatic"
            : "Installation failed"
          : recovery || (installing && errorVisible)
            ? "Installation status"
            : discoveryFailed
              ? "Could not find your Chromatic"
              : completed
                ? "Game installed"
                : reviewing
                  ? "Confirm install"
                  : "Install on Chromatic";
  dialog.setAttribute(
    "aria-describedby",
    errorVisible ? status.id : selecting ? game.id : reviewing ? warning.id : status.id,
  );
  close.textContent = completed ? "Done" : setupRequired || installing || recovery ? "Close" : "Cancel";
  close.hidden = settledFailure && !reviewed && !newInstall.hidden;
  const primary =
    setupRequired || completed
      ? close
      : settledFailure
        ? !newInstall.hidden
          ? newInstall
          : close
        : recovery || readFailed || unknown || discoveryFailed
          ? check
          : installing
            ? undefined
            : reviewing
              ? write
              : review;
  for (const action of [review, write, check, close, newInstall]) action.dataset.primary = String(action === primary);
  return { confirming, reportChanged };
}
