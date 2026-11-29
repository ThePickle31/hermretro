/// <reference lib="dom" />
// The capture page's view: its controls placed (on the page, or inside the player, the toolbar and the notices each in
// a host of their own) and drawn from the session's status and what the page is doing.
import { NATIVE_CAPTURE_VIEW } from "./native-page.js";
/**
 * The view's controls in `root` (the capture page's body, or with `options.embedded` the player's device view, its
 * toolbar in `options.toolbarHost` and its notices in `options.footerHost`): where each part went, and `element(id)`.
 */
export function mountCaptureView(root, options) {
  const scope = options.embedded ? (root.shadowRoot ?? root.attachShadow({ mode: "open" })) : root;
  if (options.embedded) scope.innerHTML = NATIVE_CAPTURE_VIEW;
  // Move the actual controls, retaining one set of handlers and state. A separate
  // shadow host keeps their existing styles without leaking them into the player.
  const toolbar = options.embedded && options.toolbarHost ? scope.querySelector(".toolbar") : undefined;
  const toolbarScope = toolbar
    ? (options.toolbarHost.shadowRoot ?? options.toolbarHost.attachShadow({ mode: "open" }))
    : undefined;
  if (toolbarScope && toolbar) {
    const layout = document.createElement("style");
    layout.textContent =
      ":host{display:block}.toolbar{position:relative;bottom:auto;width:auto;height:44px;margin:0;white-space:nowrap}.feed-title{display:none}";
    toolbarScope.replaceChildren(
      ...Array.from(scope.querySelectorAll("style"), (style) => style.cloneNode(true)),
      layout,
      toolbar,
    );
  }
  // The shared host overlays notices above Install without changing its position.
  const footer = options.embedded && options.footerHost ? scope.querySelector(".capture-notices") : undefined;
  const footerScope = footer
    ? (options.footerHost.shadowRoot ?? options.footerHost.attachShadow({ mode: "open" }))
    : undefined;
  if (footerScope && footer) {
    footer.append(scope.querySelector("#saved"));
    footerScope.replaceChildren(
      ...Array.from(scope.querySelectorAll("style"), (style) => style.cloneNode(true)),
      footer,
    );
  }
  const element = (id) =>
    scope.querySelector(`#${id}`) ?? toolbar?.querySelector(`#${id}`) ?? footer?.querySelector(`#${id}`);
  return { scope, toolbar, toolbarScope, footer, footerScope, element };
}
/** The USB audio inputs of `video`'s player in the session's device list. */
export function matchingAudio(state, video) {
  return video?.player ? (state.devices?.audioDevices.filter((device) => device.player === video.player) ?? []) : [];
}
/**
 * Draws the controls from `page`: the session's `state`, the device list shown (`displayDevices`), and what the page is
 * doing (`pending` controls, an `uncertainRequest`, `pendingEnable`, `listingDevices`, `discoveryFailed`, and its own
 * `connectionMessage`). The answer: whether the view is connected.
 */
export function renderControls(element, picker, notices, page) {
  const { state } = page,
    camera = element("camera");
  const permissionRequired = state.permissionRequired !== false,
    audioSupported = state.audioSupported !== false;
  const needsEnable =
    permissionRequired &&
    (!state.enabled || (!!state.observation?.permissions && state.observation.permissions.audio !== "authorized"));
  element("capture-permission-help").hidden = !needsEnable;
  element("capture-device-field").hidden = needsEnable;
  element("permission-status").hidden = !permissionRequired;
  const connection = state.observation?.connection ?? "disconnected",
    connected = connection === "connected" && !!state.enabled,
    recording = !!state.recording && ["starting", "recording", "finishing"].includes(state.recording.state),
    busy = !!page.pending || !!state.busy || !!page.uncertainRequest;
  const discovering =
    !!state.enabled && !needsEnable && !page.discoveryFailed && (page.pendingEnable || page.listingDevices);
  const uncertain =
    !!page.uncertainRequest || state.recording?.uncertain === true || state.nativeFailure?.devicesReleased === false;
  element("record").hidden = recording && !uncertain;
  element("record").disabled = busy || uncertain || !connected || !state.enabled;
  element("stop").hidden = !recording || uncertain;
  element("stop").disabled = !!page.pending || !!state.busy;
  element("stop").setAttribute("aria-label", "Stop recording");
  notices.recovery(state.recording?.retainedPath ?? "");
  element("device-empty").hidden = connected;
  element("device-empty-message").textContent = discovering
    ? "Finding your Chromatic…"
    : !state.enabled
      ? "Device capture is off."
      : "Connect your Chromatic to see its live view.";
  element("empty-settings").textContent = !permissionRequired
    ? "Connect"
    : !state.enabled
      ? "Enable capture…"
      : "Connection settings";
  element("empty-settings").hidden = discovering;
  element("empty-settings").disabled = busy;
  const inventoryFresh =
    !!state.devices && (state.devicesListedAt === undefined || Date.now() - state.devicesListedAt < 60000);
  const selectedVideo = page.displayDevices?.videoDevices.find((device) => device.deviceId === camera.value),
    matches = matchingAudio(state, selectedVideo);
  const soleDevice = page.displayDevices?.videoDevices.length === 1 && !!selectedVideo,
    singleDevice = element("single-device");
  singleDevice.hidden = !soleDevice;
  const singleLabel = soleDevice ? selectedVideo.label : "";
  if (singleDevice.textContent !== singleLabel) singleDevice.textContent = singleLabel;
  element("capture-enable").hidden = !needsEnable || connected || recording;
  element("capture-enable").disabled = busy || !state.active || !state.supported || page.pendingEnable;
  element("connect").hidden = connected || recording || needsEnable;
  element("connect").disabled =
    busy ||
    discovering ||
    needsEnable ||
    !state.enabled ||
    !camera.value ||
    !inventoryFresh ||
    (audioSupported && matches.length !== 1);
  element("disconnect").hidden = !connected && !recording;
  element("disconnect").disabled = busy;
  element("screenshot").disabled = busy || !connected;
  element("refresh").disabled = busy || connected || recording || !state.enabled || needsEnable;
  camera.disabled = busy || discovering || connected || recording || !state.enabled || needsEnable;
  picker.render(page.displayDevices?.videoDevices ?? [], camera.value, camera.disabled, !!soleDevice);
  if (discovering && !page.displayDevices?.videoDevices.length)
    element("device-picker-value").textContent = "Finding your Chromatic…";
  element("duration").disabled = recording || uncertain;
  const elapsed = state.recording
    ? Math.max(
        0,
        Math.min(
          state.recording.durationMs,
          state.recording.durationMs - (Date.parse(state.recording.deadline) - Date.now()),
        ),
      )
    : 0;
  const label = uncertain
    ? ""
    : recording
      ? `● REC ${Math.floor(elapsed / 60000)}:${String(Math.floor(elapsed / 1000) % 60).padStart(2, "0")}`
      : page.connectionMessage
        ? page.connectionMessage
        : !state.active
          ? "Device view disconnected — reopen it to connect."
          : connection === "failed"
            ? "Connection interrupted — check Settings."
            : connection === "connecting"
              ? "Connecting to your Chromatic…"
              : "";
  notices.state(label, recording);
  element("connection-hint").textContent =
    page.connectionMessage ||
    (!state.active
      ? "Reopen the device view to connect."
      : !state.supported
        ? "Device capture is not supported on this platform."
        : discovering || page.discoveryFailed
          ? ""
          : state.enabled && state.devices && !state.devices.videoDevices.length
            ? "Connect and power on your Chromatic, then refresh."
            : state.enabled && state.devices && !inventoryFresh
              ? "Refresh devices to connect."
              : "");
  element("audio-hint").textContent =
    state.enabled && !busy && audioSupported && selectedVideo && matches.length !== 1
      ? matches.length
        ? "Multiple matching USB audio inputs found. Check the connection, then refresh."
        : "USB audio not found. Check the connection, then refresh."
      : "";
  element("guidance").textContent = audioSupported ? "" : "USB audio is not available on Linux.";
  element("permission-status").textContent = page.pendingEnable && needsEnable ? "Waiting for macOS permission…" : "";
  const source = state.observation?.source;
  element("details").textContent = source
    ? `${source.width} × ${source.height} · ${source.videoSamples} native video samples`
    : "";
  const sound = element("sound");
  sound.disabled = true;
  sound.dataset.tooltip = audioSupported
    ? "Live audio playback is not available. USB audio is included in recordings."
    : "USB audio capture is not supported on Linux in this build.";
  sound.setAttribute("aria-label", sound.dataset.tooltip);
  element("annotate").disabled = !connected;
  return connected;
}
