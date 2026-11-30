/// <reference lib="dom" />
import { mountFlashElements } from "./flash-dialog.js";
import { showPanel } from "./flash-panel.js";
import { DeviceRequestRejected, JournalAccessError, PreviewConnectionError, requestDevice } from "./flash-request.js";
/** One visible-preview device observer and install/recovery controller, shared by both views. */
export function mountFlashControl(root, generation, current, verifyGame, sourceRevision) {
  const doc = root.ownerDocument;
  const ui = mountFlashElements(root);
  const {
    node,
    button,
    dialog,
    heading,
    select,
    review,
    write,
    check,
    close,
    newInstall,
    progress,
    status,
    discoveryNotices,
    diagnosticText,
    copy,
    handoff,
    style,
    permissionNote,
  } = ui;
  const storageKey = `codex-preview-flash:${location.pathname}`;
  let disposed = false;
  let busy = false;
  let submittingFlash = false;
  let refreshOnOpen = false;
  let recoveryUnavailable = false;
  let unknown = false;
  let readFailed = false;
  let connectionLost = false;
  let accessDenied = false;
  let playerUnavailable = false;
  let captureBusy = false;
  let confirming = false;
  let dismissedSuccess;
  let snapshot;
  let statusErrorCode;
  let handoffRevision = 0;
  let devicesKey = "";
  let manualDevice = "";
  let pending;
  let timer;
  let connectionTimer;
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (saved && typeof saved.requestId === "string" && (saved.action === "discover" || saved.action === "flash"))
      pending = saved;
  } catch {
    recoveryUnavailable = true;
  }
  function say(message) {
    if (status.textContent !== message) status.textContent = message;
  }
  function reviewedOperation(reply = snapshot) {
    const review = reply?.newInstallReview;
    const operation = reply?.operation;
    return (
      !!review &&
      !!operation &&
      review.operationId === operation.operationId &&
      review.requestId === operation.requestId &&
      (!pending || (pending.action === "flash" && pending.requestId === operation.requestId)) &&
      review.generation === generation &&
      operation.generation === generation &&
      review.romSha256 === reply.rom.sha256 &&
      operation.romSha256 === reply.rom.sha256
    );
  }
  function controls() {
    const shown = showPanel(ui, {
      snapshot,
      pending,
      generation,
      sourceRevision,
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
      reviewed: reviewedOperation(),
      confirming,
    });
    confirming = shown.confirming;
    if (shown.reportChanged) handoffRevision++;
  }
  function remember(value) {
    if (value) sessionStorage.setItem(storageKey, JSON.stringify(value));
    else sessionStorage.removeItem(storageKey);
    pending = value;
  }
  function render(reply) {
    snapshot = reply;
    discoveryNotices.textContent = reply.discoveryNotices?.some((item) => item.code === "CHROMATIC_PLAYER_AMBIGUOUS")
      ? "Two Chromatics use the same player number. Choose different player numbers on the devices, then reconnect them."
      : reply.discoveryNotices?.length
        ? "Some devices could not be identified. Check their USB connections, or copy the error for help."
        : "";
    discoveryNotices.hidden = !reply.discoveryNotices?.length;
    statusErrorCode = undefined;
    readFailed = false;
    connectionLost = false;
    accessDenied = false;
    unknown = reply.requestedOperationUnknown === true;
    const key = JSON.stringify(reply.devices);
    if (key !== devicesKey) {
      devicesKey = key;
      const previous = select.value;
      const fresh = reply.devices.filter((device) => Date.parse(device.expiresAt) > Date.now());
      const placeholder = node("option", fresh.length ? "Choose a device" : "No devices found");
      placeholder.value = "";
      select.replaceChildren(placeholder);
      for (const device of fresh) {
        const option = node("option", device.label);
        option.value = device.token;
        select.append(option);
      }
      select.value = fresh.some((device) => device.token === manualDevice)
        ? manualDevice
        : fresh.length === 1
          ? fresh[0].token
          : "";
      if (!fresh.some((device) => device.token === manualDevice)) manualDevice = "";
      if (select.value !== previous) confirming = false;
      if (reply.devices.length > 1)
        queueMicrotask(() => {
          if (
            dialog.open &&
            !disposed &&
            current() &&
            !select.hidden &&
            !select.disabled &&
            doc.activeElement === heading
          )
            select.focus();
        });
    }
    const operation = reply.operation;
    status.hidden = !operation && !unknown && !reply.discoveryError && reply.available && !reply.blocked;
    const previousBuild =
      !!operation && (operation.generation !== generation || operation.romSha256 !== reply.rom.sha256);
    if (reviewedOperation(reply)) {
      status.hidden = false;
      say("Choose your Chromatic, then select Install to review the confirmation.");
    } else if (unknown)
      say(
        pending?.action === "flash"
          ? "The previous write’s outcome is unknown. Do not repeat it. Check the original operation in the plugin."
          : "The previous device request’s outcome is unknown. Check its original status in the plugin.",
      );
    else if (operation?.state === "running") {
      say(
        operation.command === "list_devices"
          ? "Finding devices…"
          : operation.command !== "flash"
            ? "Checking device status…"
            : operation.stage === "preparing"
              ? "Preparing installation…"
              : operation.stage === "inspect-rom"
                ? "Checking the game…"
                : operation.stage === "list-devices"
                  ? "Checking your Chromatic…"
                  : "Installing the game…",
      );
    } else if (operation?.state === "unresolved" || operation?.cartridgeWrite === "outcome-unverified") {
      const requiresUpdater = operation.diagnostics?.commands.some(
        (command) =>
          !!command && typeof command === "object" && command.vendorCode === "feature.developer_mode_required",
      );
      const cause = requiresUpdater
        ? operation.diagnostics?.processCompletion === "closed"
          ? "Install ModRetro Updater and activate Developer Mode on this computer. When finished, choose Check again to select your device. "
          : "Developer Mode could not be confirmed. "
        : "";
      if (operation.diagnostics?.processCompletion === "closed") {
        say(
          operation.state === "unresolved"
            ? `${cause}The command finished, but its final status is unresolved. Do not retry the write.`
            : requiresUpdater
              ? `${cause}Installation was not confirmed.`
              : `${cause}The write’s effect on the cartridge is unverified.${reply.dismissalAvailable ? "" : " Do not retry the write."}`,
        );
      } else {
        say(
          `${cause}${operation.cartridgeWrite === "outcome-unverified" ? "The command’s completion and effect on the cartridge are unconfirmed." : "The command’s completion is unconfirmed."} Keep your Chromatic connected and do not retry. Check status.`,
        );
      }
    } else if (reply.discoveryError) {
      say(
        reply.blocked
          ? "Device search did not finish. Check status before trying again."
          : "Device search could not finish. Reopen this panel to try again, or copy the error for help.",
      );
    } else if (operation?.state === "succeeded" && operation.command === "flash") {
      say(previousBuild ? "An earlier version was installed." : "Boot your Chromatic to play. Have fun!");
    } else if (operation?.state === "failed") {
      const requiresUpdater = operation.diagnostics?.commands.some(
        (command) =>
          !!command && typeof command === "object" && command.vendorCode === "feature.developer_mode_required",
      );
      say(
        requiresUpdater
          ? "Install ModRetro Updater and activate Developer Mode on this computer. When finished, choose Check again to select your device."
          : "The device operation could not finish. Copy the error for help.",
      );
    } else if (!reply.available)
      say("Device installation is unavailable in this session. Ask Hermes to check the plugin setup.");
    else if (reply.detecting) say("Looking for connected Chromatic devices…");
    else if (reply.blocked) say("Another device operation is pending. Check status before starting anything else.");
    else if (operation?.command === "list_devices") {
      say("");
      status.hidden = true;
    } else {
      say("");
      status.hidden = true;
    }
    const dismissedPending =
      reviewedOperation(reply) && pending?.action === "flash" && pending.requestId === operation?.requestId;
    if (
      dismissedPending ||
      (operation &&
        operation.state !== "running" &&
        operation.state !== "unresolved" &&
        operation.cartridgeWrite !== "outcome-unverified")
    ) {
      try {
        remember(undefined);
      } catch {
        // Completion stops recovery in this page even if durable cleanup fails.
        // The retained ID can still recover the same terminal result on reload.
        pending = undefined;
      }
    }
    controls();
    if (dialog.open && (operation?.state === "running" || reply.detecting))
      timer = setTimeout(() => {
        void update(undefined, true);
      }, 500);
  }
  async function update(payload, background = false) {
    if (disposed || !current() || busy) return;
    if (recoveryUnavailable) {
      // An unreadable saved request is not proof that no write is pending.
      readFailed = unknown = true;
      statusErrorCode = "PREVIEW_RECOVERY_UNAVAILABLE";
      status.hidden = false;
      dialog.dataset.state = "error";
      say(
        "Browser storage could not be read. A previous installation may still need recovery. Check the original operation in the plugin before starting another. Browser play is still available.",
      );
      controls();
      return;
    }
    if (timer) clearTimeout(timer);
    if (!background && dialog.open) heading.focus({ preventScroll: true });
    submittingFlash = payload?.action === "flash";
    busy = true;
    controls();
    if (!background) {
      status.hidden = false;
      say(payload?.action === "flash" ? "Checking the game shown in this preview…" : "Checking device status…");
    }
    try {
      if (payload?.action === "flash") {
        try {
          await verifyGame();
          if (disposed || !current()) throw new Error("The game preview changed.");
          if (
            !snapshot?.devices.some(
              (device) => device.token === payload.deviceToken && Date.parse(device.expiresAt) > Date.now(),
            )
          )
            throw new Error("The device list expired. Reopen the install panel to refresh it.");
        } catch (error) {
          throw new DeviceRequestRejected(
            `${error instanceof Error ? error.message : "The preview game could not be verified."} No device request was sent.`,
          );
        }
      }
      const reply = await requestDevice(
        payload ?? { action: "status", ...(pending ? { requestId: pending.requestId } : {}) },
        generation,
      );
      if (!disposed && current()) render(reply);
    } catch (error) {
      readFailed = true;
      connectionLost = error instanceof PreviewConnectionError;
      accessDenied = error instanceof JournalAccessError;
      statusErrorCode = accessDenied
        ? "CHROMATIC_JOURNAL_ACCESS_DENIED"
        : connectionLost
          ? "PREVIEW_CONNECTION_LOST"
          : error instanceof DeviceRequestRejected
            ? "PREVIEW_REQUEST_REJECTED"
            : "PREVIEW_STATUS_UNAVAILABLE";
      status.hidden = false;
      if (error instanceof DeviceRequestRejected) {
        try {
          remember(undefined);
        } catch {
          pending = undefined;
        }
        unknown = false;
        select.value = "";
        confirming = false;
      } else unknown = !!pending || (accessDenied && unknown);
      if (accessDenied) {
        select.value = "";
        confirming = false;
      }
      dialog.dataset.state = "error";
      const writeNeedsRecovery =
        pending?.action === "flash" ||
        (snapshot?.operation?.command === "flash" &&
          (snapshot.operation.state === "running" ||
            snapshot.operation.state === "unresolved" ||
            snapshot.operation.cartridgeWrite === "outcome-unverified"));
      say(
        `${accessDenied ? "The installation record could not be read." : connectionLost ? "Connection to the preview was lost." : error instanceof DeviceRequestRejected ? "The request could not start. No device command was sent." : "The device status could not be checked."}${unknown || (accessDenied && writeNeedsRecovery) ? (writeNeedsRecovery ? " The installation outcome is unknown. Keep your Chromatic connected and check status before trying again." : " Check status to recover the original request.") : " Copy the error for help."}`,
      );
      progress.hidden = true;
    } finally {
      busy = false;
      submittingFlash = false;
      if (!disposed) {
        controls();
        if (refreshOnOpen) {
          refreshOnOpen = false;
          const operation = snapshot?.operation;
          const completed =
            operation?.command === "flash" &&
            operation.state === "succeeded" &&
            operation.cartridgeWrite === "vendor-reported-success" &&
            operation.generation === generation &&
            operation.romSha256 === snapshot?.rom.sha256 &&
            operation.operationId !== dismissedSuccess;
          const uncertainWrite =
            !reviewedOperation() &&
            operation?.command === "flash" &&
            (operation.state === "unresolved" || operation.cartridgeWrite === "outcome-unverified");
          // A click during a background read queues one scan. Existing scans and
          // writes keep their original status and request identity.
          if (
            dialog.open &&
            current() &&
            !captureBusy &&
            !readFailed &&
            !unknown &&
            !pending &&
            snapshot?.available &&
            !snapshot.blocked &&
            !snapshot.detecting &&
            operation?.state !== "running" &&
            !completed &&
            !uncertainWrite
          ) {
            void update({ action: "refresh" }, true);
          }
        }
      }
    }
  }
  async function startInstall() {
    controls();
    if (
      busy ||
      captureBusy ||
      unknown ||
      readFailed ||
      !snapshot ||
      snapshot.blocked ||
      !snapshot.available ||
      !select.value ||
      !confirming
    )
      return;
    const requestId = crypto.randomUUID();
    try {
      remember({ requestId, action: "flash" });
    } catch {
      readFailed = true;
      statusErrorCode = "PREVIEW_STORAGE_UNAVAILABLE";
      confirming = false;
      status.hidden = false;
      dialog.dataset.state = "error";
      say("Browser storage is unavailable. No device request was sent.");
      controls();
      return;
    }
    await update({
      action: "flash",
      requestId,
      deviceToken: select.value,
      acknowledgeErase: true,
      acknowledgeSaveLoss: true,
      acknowledgeNoBackup: true,
    });
  }
  function scheduleConnection(delay) {
    if (connectionTimer) clearTimeout(connectionTimer);
    if (!disposed && current() && !doc.hidden && !recoveryUnavailable) {
      connectionTimer = setTimeout(() => {
        void observeConnection();
      }, delay);
    }
  }
  async function observeConnection() {
    if (disposed || !current() || doc.hidden || recoveryUnavailable) return;
    if (!dialog.open && !busy) {
      // A lost write response is recovered by its original ID, never by another write.
      await update(pending || unknown || captureBusy ? undefined : { action: "observe" }, true);
    }
    scheduleConnection(snapshot?.detecting || snapshot?.operation?.state === "running" ? 500 : 5_000);
  }
  const visibilityChanged = () => {
    if (connectionTimer) clearTimeout(connectionTimer);
    if (!doc.hidden) scheduleConnection(0);
  };
  doc.addEventListener("visibilitychange", visibilityChanged);
  doc.defaultView?.addEventListener("focus", visibilityChanged);
  review.addEventListener("click", () => {
    controls();
    if (review.disabled || review.hidden) return;
    confirming = true;
    controls();
    heading.focus({ preventScroll: true });
  });
  write.addEventListener("click", (event) => {
    // A second click on Install must not also confirm the newly revealed step.
    if (write.disabled || write.hidden || event.detail > 1) return;
    void startInstall();
  });
  check.addEventListener("click", () => {
    void update();
  });
  newInstall.addEventListener("click", async () => {
    if (newInstall.hidden || newInstall.disabled || !snapshot?.operation) return;
    if (!reviewedOperation()) {
      const returnToInstall = newInstall.textContent === "Check again";
      await update({
        action: "dismiss_failure",
        requestId: snapshot.operation.requestId,
        operationId: snapshot.operation.operationId,
        acknowledgePreviousOutcome: true,
      });
      if (!disposed && current() && !readFailed && reviewedOperation()) {
        if (returnToInstall) {
          confirming = false;
          select.value = "";
          await update({ action: "refresh" });
        } else dialog.close();
      }
      return;
    }
    if (disposed || !current() || !dialog.open || readFailed) return;
    try {
      remember(undefined);
    } catch {
      pending = undefined;
    }
    confirming = false;
    select.value = "";
    await update({ action: "refresh" });
  });
  copy.addEventListener("click", async () => {
    if (disposed || !current() || !dialog.open || copy.hidden) return;
    const revision = ++handoffRevision;
    const report = diagnosticText.textContent ?? "";
    let copied = false;
    try {
      await navigator.clipboard.writeText(report);
      copied = true;
    } catch {
      /* Keep the same safe report selectable below. */
    }
    if (disposed || !current() || !dialog.open || revision !== handoffRevision || report !== diagnosticText.textContent)
      return;
    if (copied) handoff.textContent = "Error copied.";
    else {
      diagnosticText.hidden = false;
      handoff.textContent = "Could not copy. Select and copy the error below.";
    }
    handoff.hidden = false;
  });
  select.addEventListener("change", () => {
    manualDevice = select.value;
    confirming = false;
    controls();
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    handoffRevision++;
    refreshOnOpen = false;
    handoff.hidden = true;
    diagnosticText.hidden = true;
    if (
      snapshot?.operation?.command === "flash" &&
      snapshot.operation.state === "succeeded" &&
      snapshot.operation.cartridgeWrite === "vendor-reported-success"
    )
      dismissedSuccess = snapshot.operation.operationId;
    confirming = false;
    select.value = "";
    manualDevice = "";
    if (timer) clearTimeout(timer);
    if (!disposed && button.isConnected && !button.hidden) button.focus();
    scheduleConnection(0);
  });
  controls();
  if (recoveryUnavailable) void update();
  scheduleConnection(0);
  return {
    button,
    setPlayerUnavailable(value) {
      playerUnavailable = value;
      controls();
    },
    setCaptureBusy(value) {
      if (captureBusy === value) return;
      captureBusy = value;
      controls();
      if (!value) scheduleConnection(0);
    },
    open() {
      if (disposed || !current() || dialog.open) return;
      if (connectionTimer) clearTimeout(connectionTimer);
      dialog.showModal();
      heading.focus({ preventScroll: true });
      refreshOnOpen = true;
      void update(undefined, true);
    },
    dispose() {
      disposed = true;
      if (timer) clearTimeout(timer);
      if (connectionTimer) clearTimeout(connectionTimer);
      doc.removeEventListener("visibilitychange", visibilityChanged);
      doc.defaultView?.removeEventListener("focus", visibilityChanged);
      dialog.close();
      dialog.remove();
      button.remove();
      permissionNote.remove();
      style.remove();
    },
  };
}
