/// <reference lib="dom" />
// The capture page's client: the same explicit-consent device controls on the capture page or inside the game preview.
// The native helper owns the device; the session's view (device/native-capture-view.js) answers the page's status
// polls and its controls, and the page shows the device's frames (native-client-feed.js) while it may.
import { mountControlTooltips } from "../web-annotations/control-tooltips.js";
import { requestDiagnosticAnnotation } from "../web-annotations/native.js";
import { mountPreviewErrorDialog } from "../web-annotations/error-dialog.js";
import { mountDevicePicker } from "./device-picker.js";
import { mountDeviceColors } from "./native-client-colors.js";
import { FrameFeed } from "./native-client-feed.js";
import { CaptureNotices } from "./native-client-notices.js";
import { mountSettings } from "./native-client-settings.js";
import { StageTraceRecorder } from "./native-client-stage-trace.js";
import { matchingAudio, mountCaptureView, renderControls } from "./native-client-view.js";
const identityErrorMessage = "The device video could not be verified. Reconnect your Chromatic.";
/** Whether the status `next` settles `request`, a control whose reply was lost: it shows what the control did. */
function requestResolved(request, next) {
  if (
    !request ||
    next.sessionId !== request.before.sessionId ||
    next.generation !== request.before.generation ||
    next.busy
  )
    return false;
  const { action, before, fields } = request;
  if (action === "start_recording") return !!next.recording && next.recording.captureId !== before.recording?.captureId;
  if (action === "screenshot")
    return next.lastCapture?.kind === "screenshot" && next.lastCapture.id !== before.lastCapture?.id;
  if (action === "connect") {
    const selected = fields.selection;
    return (
      next.observation?.connection === "connected" &&
      next.observation.selection?.videoDeviceId === selected?.videoId &&
      next.observation.selection?.audioDeviceId === selected?.audioId
    );
  }
  if (action === "enable")
    return (
      next.enabled === true &&
      (before.enabled !== true ||
        (fields.audio === true &&
          before.observation?.permissions?.audio !== "authorized" &&
          next.observation?.permissions?.audio === "authorized"))
    );
  if (action === "disable") return next.enabled === false;
  if (action === "disconnect" || action === "stop_recording")
    return (
      (action === "stop_recording" || next.observation?.connection === "disconnected") &&
      (!before.recording ||
        (next.recording?.captureId === before.recording.captureId &&
          ["complete", "partial", "failed"].includes(next.recording.state) &&
          !next.recording.uncertain))
    );
  return false;
}
/** Mount the same explicit-consent device controls standalone or inside the current game preview. */
export function mountNativeCapture(root, options = {}) {
  const { scope, toolbar, toolbarScope, footer, footerScope, element } = mountCaptureView(root, options);
  const base = options.base ?? new URL("../", import.meta.url),
    app = element("capture-app"),
    frame = element("video");
  const camera = element("camera"),
    enable = element("capture-enable");
  const picker = mountDevicePicker(scope, (id) => {
    camera.value = id;
    camera.dispatchEvent(new Event("change"));
  });
  const errorDialog = mountPreviewErrorDialog(element("capture-app")),
    settings = mountSettings(element, picker);
  if (options.embedded) element("device-shell").src = new URL("assets/devices/chromatic-codex.webp", base).href;
  let state = { active: false },
    pending = 0,
    statusPolling = false,
    settingsRequest = 0,
    inventoryId = "",
    lastError = "",
    pageActive = true,
    statusRetryAt = 0;
  let statusController,
    statusRefreshPending = false,
    statusRecoveryActive = false;
  let pendingEnable = false,
    listingDevices = false,
    discoveryFailed = false,
    revoking = false,
    visible = true,
    disposed = false,
    displayedError = "",
    connectionMessage = "";
  let videoOptionsKey = "",
    displayDevices,
    uncertainRequest;
  const notices = new CaptureNotices(element, base, footer, showError);
  const traces = new StageTraceRecorder(frame, traceActivity);
  const feed = new FrameFeed(frame, base, traces, window.location?.hash === "#chromatic-timing-v2", {
    state: () => state,
    readable: canReadFrame,
    recovering: () => statusRecoveryActive,
    recover: () => void pollStatus(true),
    reportable: () => displayActive() && !pending,
    refused: (error) => showError(error, false),
    shown: () => {
      if (!state.error) {
        lastError = "";
        displayedError = "";
      }
    },
  });
  const blocked = () =>
    !!uncertainRequest ||
    !!pending ||
    !!state.busy ||
    !!state.revoked ||
    !!state.closing ||
    state.nativeFailure?.devicesReleased === false ||
    (!!state.recording &&
      (state.recording.uncertain === true || ["starting", "recording", "finishing"].includes(state.recording.state)));
  const knownOperation = () =>
    !!pending ||
    !!uncertainRequest ||
    ["connected", "connecting"].includes(state.observation?.connection ?? "") ||
    !!state.recording ||
    !!state.nativeFailure;
  function showError(error, requested = true) {
    if (disposed) return;
    const text = error instanceof Error ? error.message : String(error);
    if (!requested && !knownOperation()) {
      connectionMessage = "The device view is disconnected. Retry when you want to connect.";
      render();
      return;
    }
    lastError = text;
    if (visible && text !== displayedError) {
      displayedError = text;
      errorDialog.show("device-capture", text);
    }
  }
  async function request(action, fields = {}) {
    if (uncertainRequest)
      throw new Error("The previous device action is unconfirmed. Check its status before another action.");
    if (pending && action !== "disable") throw new Error("A capture operation is still finishing.");
    if (action === "disable" && revoking) throw new Error("Capture disable is already pending.");
    if (!state.active) throw new Error("This capture session is closed.");
    const before = state;
    let acknowledged = false;
    traces.note("controlStart");
    feed.invalidate(false);
    pending++;
    if (action === "disable") revoking = true;
    if (action === "list_devices") {
      listingDevices = true;
      discoveryFailed = false;
    }
    render();
    try {
      const response = await fetch(new URL("control", base), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: state.sessionId, generation: state.generation, action, ...fields }),
        credentials: "omit",
        cache: "no-store",
        signal: AbortSignal.timeout(65000),
      });
      const value = await response.json();
      if (value.status && !disposed) {
        accept(value.status);
        acknowledged = true;
      }
      if (!response.ok && response.status >= 400 && response.status < 500) acknowledged = true;
      if (!response.ok || !value.success) throw new Error(value.error ?? "The capture action could not finish.");
      if (!acknowledged) throw new Error("The device action returned no status.");
      return value;
    } catch (error) {
      if (action === "list_devices") discoveryFailed = true;
      if (!acknowledged && !["list_devices", "permission_status", "open_settings", "live_frame"].includes(action)) {
        uncertainRequest = { action, before, fields };
        throw new Error(
          "The device action is unconfirmed because its reply was lost. Check the original status; do not retry the action.",
        );
      }
      throw error;
    } finally {
      pending--;
      traces.note("controlEnd");
      if (action === "disable") revoking = false;
      if (action === "list_devices") listingDevices = false;
      render();
      void pollStatus();
      feed.schedule();
    }
  }
  function run(action) {
    void action().catch((error) => showError(error));
  }
  function render() {
    if (disposed) return;
    options.onChange?.(blocked());
    feed.publish();
    traces.publish();
    const connected = renderControls(element, picker, notices, {
      state,
      pending,
      uncertainRequest,
      pendingEnable,
      listingDevices,
      discoveryFailed,
      displayDevices,
      connectionMessage,
    });
    if (!connected) feed.disconnected();
  }
  function accept(value) {
    if (disposed) return;
    if (requestResolved(uncertainRequest, value)) uncertainRequest = undefined;
    if (value.sessionId !== state.sessionId || value.generation !== state.generation) discoveryFailed = false;
    feed.statusChanged(state, value);
    const sameSession =
      value.active && value.enabled && value.sessionId === state.sessionId && value.generation === state.generation;
    if (value.devices) displayDevices = value.devices;
    else if (!sameSession || !(value.busy || pending)) displayDevices = undefined;
    inventoryId = value.devices?.inventoryId ?? "";
    const videos = displayDevices?.videoDevices ?? [],
      previous = camera.value;
    const nextOptionsKey = JSON.stringify(videos.map((device) => [device.deviceId, device.label]));
    if (nextOptionsKey !== videoOptionsKey) {
      videoOptionsKey = nextOptionsKey;
      camera.replaceChildren(new Option("Select device", ""), ...videos.map((d) => new Option(d.label, d.deviceId)));
    }
    camera.value = videos.some((d) => d.deviceId === previous)
      ? previous
      : videos.length === 1
        ? videos[0].deviceId
        : "";
    state = value;
    traces.follow(state, disposed);
    connectionMessage = "";
    if (visible && (value.settingsRequest ?? 0) > settingsRequest) {
      settingsRequest = value.settingsRequest;
      settings.open(value.settingsTab);
    }
    notices.saved(value.lastCapture);
    const identityError =
      !!value.frameIdentityFailure && value.active && value.enabled && value.observation?.connection === "connected";
    if (identityError) feed.error = "";
    if (!identityError && displayedError === identityErrorMessage) {
      errorDialog.close();
      displayedError = "";
      if (lastError === identityErrorMessage) lastError = "";
    }
    if (value.error) showError(value.error, false);
    else if (identityError && !uncertainRequest) showError(identityErrorMessage, false);
    if (!value.error && !identityError && !uncertainRequest && !feed.error) {
      lastError = "";
      displayedError = "";
    }
    render();
    feed.schedule();
  }
  function displayActive() {
    return !disposed && visible && pageActive && document.visibilityState !== "hidden";
  }
  function canReadFrame() {
    return (
      displayActive() &&
      state.active &&
      state.enabled &&
      state.observation?.connection === "connected" &&
      !!state.latestFrame &&
      !pending &&
      !state.busy &&
      !uncertainRequest &&
      !state.revoked &&
      !state.closing &&
      !state.frameReleaseFailure &&
      !state.frameIdentityFailure &&
      state.nativeFailure?.devicesReleased !== false
    );
  }
  function traceActivity() {
    if (!displayActive()) return "hidden";
    if (pending || state.busy || uncertainRequest || statusRecoveryActive) return "control";
    return canReadFrame() ? "active" : "unavailable";
  }
  async function pollStatus(force = false) {
    if (!displayActive()) return;
    // An aborted request keeps the slot until it settles; coalesce resets into one refresh.
    if (force) {
      const changed = !statusRecoveryActive;
      statusRecoveryActive = true;
      if (changed) traces.publish();
      statusRefreshPending = true;
      if (statusPolling) statusController?.abort();
    }
    if (statusPolling || pending || (!statusRefreshPending && performance.now() < statusRetryAt)) return;
    const recovery = statusRefreshPending;
    statusRefreshPending = false;
    statusPolling = true;
    const generation = feed.generation,
      controller = new AbortController();
    statusController = controller;
    let accepted = false;
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]);
    try {
      const response = await fetch(new URL("status", base), { credentials: "omit", cache: "no-store", signal });
      if (!response.ok) throw new Error("The local capture session is not responding.");
      const next = await response.json();
      if (signal.aborted) throw signal.reason;
      if (generation === feed.generation && !pending && displayActive()) {
        statusRetryAt = 0;
        accept(next);
        accepted = true;
      }
    } catch (error) {
      if (!controller.signal.aborted && generation === feed.generation && displayActive()) {
        statusRetryAt = performance.now() + 1000;
        showError(error, false);
      }
    } finally {
      statusPolling = false;
      statusController = undefined;
      if (recovery) {
        if (!accepted && generation !== feed.generation && !disposed) statusRefreshPending = true;
        else {
          statusRecoveryActive = false;
          traces.publish();
          feed.schedule(500);
        }
      }
      if (statusRefreshPending && displayActive() && !pending) void pollStatus();
    }
  }
  element("refresh").addEventListener("click", () => run(() => request("list_devices")));
  enable.addEventListener("click", () => {
    if (!state.active || pendingEnable || (state.enabled && state.observation?.permissions?.audio === "authorized"))
      return;
    pendingEnable = true;
    void (async () => {
      await request("enable", { audio: true });
      if (state.enabled && !disposed) {
        await request("list_devices");
        if (state.devices?.videoDevices.length === 1) {
          camera.value = state.devices.videoDevices[0].deviceId;
          await connectSelected();
          settings.close();
        }
      }
    })()
      .catch(showError)
      .finally(() => {
        pendingEnable = false;
        render();
      });
  });
  camera.addEventListener("change", () => render());
  async function connectSelected() {
    const video = state.devices?.videoDevices.find((d) => d.deviceId === camera.value),
      matches = matchingAudio(state, video);
    if (!state.devices || (state.devicesListedAt !== undefined && Date.now() - state.devicesListedAt >= 60000))
      throw new Error("Refresh devices and use the exact selection from the current list.");
    if (!video) throw new Error("Select a Chromatic from the current device list.");
    if (state.audioSupported !== false && matches.length !== 1)
      throw new Error("Matching USB audio could not be resolved. Check the connection and refresh devices.");
    const sound = matches[0];
    return request("connect", {
      inventoryId,
      selection: {
        videoId: video.deviceId,
        videoLabel: video.label,
        ...(state.audioSupported !== false && sound ? { audioId: sound.deviceId, audioLabel: sound.label } : {}),
      },
    });
  }
  element("connect").addEventListener("click", () => run(connectSelected));
  for (const [id, action] of [
    ["disconnect", "disconnect"],
    ["screenshot", "screenshot"],
  ])
    element(id).addEventListener("click", () => run(() => request(action)));
  element("stop").addEventListener("click", () => {
    if (
      !uncertainRequest &&
      !state.recording?.uncertain &&
      state.nativeFailure?.devicesReleased !== false &&
      state.recording &&
      ["starting", "recording", "finishing"].includes(state.recording.state)
    )
      run(() => request("stop_recording"));
  });
  element("empty-settings").addEventListener("click", () => {
    if (state.permissionRequired !== false && !state.enabled) {
      settings.open();
      return;
    }
    run(async () => {
      await request("list_devices");
      const devices = state.devices?.videoDevices ?? [];
      if (devices.length !== 1) {
        settings.open();
        if (!devices.length)
          throw new Error(
            "No supported Chromatic video device was found. Check USB, power, and access to the video device.",
          );
        return;
      }
      camera.value = devices[0].deviceId;
      await connectSelected();
    });
  });
  element("record").addEventListener("click", () =>
    run(() => request("start_recording", { durationMs: Number(element("duration").value) * 1000 })),
  );
  for (const host of [app, ...(toolbar ? [toolbar] : []), ...(footer ? [footer] : [])])
    for (const button of Array.from(host.querySelectorAll("button[title]"))) button.dataset.tooltip = button.title;
  const disposeTooltips = mountControlTooltips(app),
    disposeToolbarTooltips = toolbar ? mountControlTooltips(toolbar) : undefined,
    disposeFooterTooltips = footer ? mountControlTooltips(footer) : undefined;
  const colors = mountDeviceColors(element, base, () => visible && !disposed);
  colors.restore();
  element("annotate").addEventListener("click", () => {
    const result = requestDiagnosticAnnotation(frame, {
      Source: "Native Chromatic live feed",
      Request: "Help review this device view. Native video does not authenticate the installed ROM.",
    });
    element("view-feedback").textContent = result.accepted
      ? "Ready to send. Send the annotation to ask about this view."
      : "Take a screenshot to share this view with Hermes.";
  });
  // Hiding or closing this display must not cancel a native recording.
  const pagehide = () => {
    pageActive = false;
    feed.invalidate(true);
    traces.note("visibilityHidden");
    traces.publish();
  };
  const pageshow = () => {
    pageActive = true;
    traces.note(displayActive() ? "visibilityVisible" : "visibilityHidden");
    traces.publish();
    void pollStatus();
    feed.schedule();
  };
  const visibility = () => {
    feed.invalidate(true);
    traces.note(displayActive() ? "visibilityVisible" : "visibilityHidden");
    traces.publish();
    if (displayActive()) {
      void pollStatus();
      feed.schedule();
    }
  };
  window.addEventListener("pagehide", pagehide);
  window.addEventListener("pageshow", pageshow);
  document.addEventListener("visibilitychange", visibility);
  render();
  void pollStatus();
  const pollTimer = setInterval(() => {
      void pollStatus();
    }, 500),
    renderTimer = setInterval(render, 250);
  return {
    canLeave: () => !blocked(),
    setVisible(value) {
      const changed = visible !== value;
      if (changed) feed.invalidate(true);
      visible = value;
      if (changed) {
        traces.note(displayActive() ? "visibilityVisible" : "visibilityHidden");
        traces.publish();
      }
      if (!value) {
        errorDialog.close();
        settings.close();
        displayedError = "";
      } else {
        colors.restore();
        if (lastError) showError(lastError);
        void pollStatus();
        feed.schedule();
      }
    },
    dispose() {
      disposed = true;
      feed.invalidate(true);
      traces.finish("disposed");
      feed.end("disposed");
      picker.dispose();
      colors.dispose();
      clearInterval(pollTimer);
      clearInterval(renderTimer);
      notices.dispose();
      window.removeEventListener("pagehide", pagehide);
      window.removeEventListener("pageshow", pageshow);
      document.removeEventListener("visibilitychange", visibility);
      disposeTooltips();
      disposeToolbarTooltips?.();
      disposeFooterTooltips?.();
      toolbarScope?.replaceChildren();
      footerScope?.replaceChildren();
      errorDialog.dispose();
    },
  };
}
