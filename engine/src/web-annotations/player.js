/// <reference lib="dom" />
import { connectInputOwner } from "./input-owner.js";
import { createInputLatch, remapSelectKey } from "./input.js";
import { mountAudioControl } from "./audio.js";
import { mountRecordingControl } from "./recording.js";
import { captureSaveState, restoreSaveState, serializeSaveState } from "./save-state.js";
import { createPlayerView } from "./view.js";
import { mountFlashControl } from "./flash.js";
import { mountPreviewErrorDialog } from "./error-dialog.js";
import { listenGameInput } from "./player-keys.js";
import { remoteInputControls } from "./player-remote-input.js";
import { watchToolbarPointer } from "./player-toolbar-pointer.js";
import { savePreviewCapture, verifyPreviewGame } from "./preview-game.js";
const INPUT_METHODS = {
  up: "setJoypUp",
  down: "setJoypDown",
  left: "setJoypLeft",
  right: "setJoypRight",
  a: "setJoypA",
  b: "setJoypB",
  select: "setJoypSelect",
  start: "setJoypStart",
};
export function mountPlayerControls(canvas, original, context, isCurrent) {
  const player = original;
  let sourceMode = "emulator";
  let pausedBeforeDevice = true;
  let deviceControls;
  const view = createPlayerView(canvas, document.title.trim());
  const errorDialog = mountPreviewErrorDialog(view.root, { ...context }, releaseModalInputs);
  const restoreSelectKey = remapSelectKey(player.keyFuncs, player.setJoypSelect.bind(player));
  view.setKeyboardHints(Object.keys(player.keyFuncs));
  const audioControl = mountAudioControl(player.audio, Audio.ctx, () => vm.volume);
  const recordingControl = mountRecordingControl(
    canvas,
    () => audioControl.capture(),
    view.recording,
    {
      romSha256: context.romSha256,
      runtimeSha256: context.runtimeSha256,
      sourceRevision: context.sourceRevision,
    },
    context.captures
      ? async (capture) => {
          const currentCapture = () => !disposed && isCurrent();
          await verifyPreviewGame(player, context, currentCapture);
          return savePreviewCapture(capture, context.captures.generation, currentCapture);
        }
      : undefined,
    view.lastCapture,
    releaseModalInputs,
    () => sourceMode === "emulator",
    view.notices,
  );
  let annotations = null;
  let prepareRestart;
  let disposed = false;
  let busy = false;
  let unusable = false;
  let message = "";
  let errorMessage = "";
  let previousVolume = vm.volume > 0 ? vm.volume : 0.5;
  let identity;
  const cleanups = [];
  const timers = new Set();
  const keyboardButtons = new Map();
  const noticeKeys = new Set();
  let lastViewState = "";
  const deviceAvailable = !!context.deviceView && context.deviceCaptureAvailability?.supported !== false;
  view.setDeviceUnavailable(
    deviceAvailable
      ? undefined
      : (context.deviceCaptureAvailability?.reason ??
          "Device capture is not available in this preview. Emulation and Install remain available."),
  );
  const toolbarActions = new Map();
  function listen(target, name, handler, options) {
    target.addEventListener(name, handler, options);
    cleanups.push(() => target.removeEventListener(name, handler, options));
  }
  const current = () => !disposed && isCurrent();
  const flash =
    context.flash && /^[a-f0-9]{32}$/.test(context.flash.generation)
      ? mountFlashControl(
          view.root,
          context.flash.generation,
          current,
          async () => {
            await verifyPreviewGame(player, context, current);
          },
          context.sourceRevision,
        )
      : undefined;
  const latch = createInputLatch({
    ticks: () => player.ticks,
    enabled: () =>
      sourceMode === "emulator" && current() && !busy && !unusable && !player.isPaused && !annotations?.active(),
    set(key, down) {
      if (current()) player[INPUT_METHODS[key]](down);
      view.gameButtons.get(key)?.classList.toggle("pressed", down);
    },
  });
  const remoteInput = connectInputOwner(player.module, player.e, {
    available: () =>
      sourceMode === "emulator" &&
      current() &&
      !busy &&
      !unusable &&
      !player.isPaused &&
      !player.isRewinding &&
      !annotations?.active() &&
      !document.hidden &&
      !view.root.querySelector("dialog[open]"),
    frame: () => Math.floor(player.ticks / 70_224),
  });
  // The preview's checked build: one check, made when first needed and again after one that failed.
  function verifiedBuild() {
    identity ??= verifyPreviewGame(player, context, current).catch((error) => {
      identity = undefined;
      throw error;
    });
    return identity;
  }
  const remote = remoteInputControls({ remoteInput, player, current, verifiedBuild });
  function refresh() {
    const recordingState = recordingControl.recordingState();
    const recordingBusy =
      recordingState.pending ||
      recordingState.released === false ||
      ["recording", "stopping", "saving", "unknown"].includes(recordingState.phase);
    view.deviceMode.disabled = !deviceAvailable || busy || recordingBusy;
    view.emulationMode.disabled = busy || (sourceMode === "device" && !!deviceControls && !deviceControls.canLeave());
    // Native capture can change without changing the emulator's cached view state.
    flash?.setCaptureBusy(!!deviceControls && !deviceControls.canLeave());
    if (!current()) return;
    if (remoteInput?.active() && (player.isPaused || player.isRewinding || document.hidden || annotations?.active()))
      remoteInput.cancel("lifecycle");
    const annotating = annotations?.active() ?? false;
    const viewState = JSON.stringify([player.isPaused, vm.volume, annotating, busy, unusable, !!annotations, message]);
    if (viewState === lastViewState) return;
    lastViewState = viewState;
    audioControl.setMuted(vm.volume === 0);
    view.setPaused(player.isPaused);
    view.setMuted(vm.volume === 0);
    view.setAnnotating(annotating);
    view.play.disabled = busy || unusable;
    view.sound.disabled = busy || unusable;
    view.restart.disabled = busy;
    view.history.disabled = busy || unusable || !context.playerPath;
    view.annotate.disabled = !annotations || busy || unusable;
    flash?.setPlayerUnavailable(busy || unusable);
    for (const button of view.gameButtons.values()) button.disabled = busy || unusable || player.isPaused;
    view.show(
      message ||
        (annotating ? "Esc closes annotations (again if the editor is open). Hold Space to use the controls." : ""),
    );
  }
  function show(value) {
    message = value;
    refresh();
  }
  function showError(value) {
    if (!current()) return;
    // The bridge also uses this entry point for non-error annotation guidance.
    if (!value || value === "Finish rewinding before annotating the game.") {
      show(value);
      return;
    }
    errorMessage = value;
    const kind = unusable
      ? "player-restart"
      : value.startsWith("Automatic save failed")
        ? "automatic-save"
        : value.startsWith("Saved progress could not be reopened")
          ? "saved-progress"
          : /annotation/i.test(value)
            ? "annotations"
            : "player-action";
    releaseInputs();
    show("");
    errorDialog.show(kind, value);
  }
  function clearMessage(expected) {
    if (message === expected) show("");
    if (errorMessage === expected) {
      errorMessage = "";
      errorDialog.close();
    }
  }
  function input(key, source, down) {
    if (down) latch.press(key, source);
    else latch.release(key, source);
  }
  function releaseInputs() {
    remoteInput?.cancel("lifecycle");
    latch.clear();
    keyboardButtons.clear();
  }
  function releaseModalInputs() {
    releaseInputs();
    // A modal captures keyup as well as keydown. Release the official player's
    // held keyboard buttons without pausing an active canvas recording.
    if (current() && !unusable) for (const method of Object.values(INPUT_METHODS)) player[method](false);
  }
  function pause() {
    releaseInputs();
    player.windowBlur();
    player.cancelAnimationFrame();
    player.audio.pause();
    refresh();
  }
  async function leaveAnnotations() {
    if (annotations?.active() && !(await annotations.exit())) {
      show("Close annotations with Esc, or hold Space and click a control.");
      return false;
    }
    if (!current()) return false;
    annotations?.clear();
    return true;
  }
  async function resume() {
    if (!(await leaveAnnotations()) || unusable) return;
    releaseInputs();
    player.windowBlur();
    if (player.isPaused) player.resume();
    show("");
  }
  async function action(operation) {
    if (!current() || busy || pointerPending()) return;
    view.rememberSourceFocus();
    busy = true;
    show("");
    try {
      await operation();
    } catch (error) {
      showError(error instanceof Error ? error.message : "The action could not be completed.");
    } finally {
      busy = false;
      refresh();
      view.restoreSourceFocus();
    }
  }
  async function stateAction(operation) {
    if (!current() || busy || pointerPending() || unusable) throw new Error("The game preview is unavailable or busy.");
    busy = true;
    refresh();
    try {
      return await operation();
    } finally {
      busy = false;
      refresh();
    }
  }
  async function prepareState() {
    if (!current()) throw new Error("The game preview changed before its state could be read.");
    if (player.isRewinding) throw new Error("Finish rewinding before saving or opening a state.");
    pause();
    const result = await verifiedBuild();
    if (!current()) throw new Error("The game preview changed before its state could be read.");
    return result;
  }
  async function loadState(text, build) {
    const restored = await restoreSaveState(
      player,
      text,
      build,
      () => current() && player.isPaused && !player.isRewinding && !annotations?.active(),
    );
    if (!current()) throw new Error("The game preview changed before its state could be opened.");
    if (restored.status !== "restored") {
      unusable = restored.rollback === "failed";
      const error = unusable
        ? "The state could not be restored safely. Restart the game before continuing."
        : "The state could not be opened. Your previous game state is preserved.";
      if (unusable) showError(error);
      throw new Error(error);
    }
    // Rewind history belongs to the prior timeline. Recreate the vendor's
    // existing helper, with the same allocation and input callback.
    try {
      player.rewind.destroy();
      player.rewind = new Rewind(player.module, player.e);
      player.lastRafSec = 0;
      player.leftoverTicks = 0;
      audioControl.resetTime();
      player.windowBlur();
      player.video.uploadTexture();
      player.video.renderTexture();
    } catch {
      unusable = true;
      throw new Error("The state opened, but playback could not be prepared. Restart the game before continuing.");
    }
    show("");
    return restored.file.frame;
  }
  const {
    resumedClick,
    cancel: cancelToolbarPointer,
    pending: pointerPending,
  } = watchToolbarPointer({
    listen,
    timers,
    current,
    annotations: () => annotations,
    busy: () => busy,
    toolbarActions,
    view,
    resume,
    action,
    show,
  });
  async function togglePlay() {
    if (player.isPaused || annotations?.active()) await resume();
    else pause();
  }
  async function toggleAnnotations() {
    if (annotations?.active()) {
      await resume();
      return;
    }
    releaseInputs();
    show("");
    annotations?.start();
    refresh();
  }
  async function toggleSound() {
    if (!(await leaveAnnotations())) return;
    if (vm.volume > 0) {
      previousVolume = vm.volume;
      vm.volume = 0;
      audioControl.setMuted(true);
    } else {
      vm.volume = previousVolume;
      audioControl.setMuted(false);
      if (!player.isPaused) player.audio.resume();
    }
    refresh();
  }
  async function resetGame() {
    if (!(await leaveAnnotations())) return;
    releaseInputs();
    if (!unusable) vm.updateExtRam();
    if (context.playerPath === "codex-player-control") {
      if (!prepareRestart) throw new Error("Wait for the preview connection before restarting.");
      await prepareRestart();
      if (!current()) throw new Error("The preview changed before restart completed.");
    }
    sessionStorage.setItem(`codex-preview-fresh:${context.romSha256}:${context.sourceRevision}`, "1");
    location.reload();
  }
  async function openHistory() {
    if (view.history.getAttribute("aria-expanded") === "true") {
      view.hideHistory();
      return;
    }
    const stillRequested = view.beginHistoryRequest();
    if (!(await leaveAnnotations())) return;
    if (!stillRequested()) return;
    pause();
    const response = await fetch("./codex-states", { mode: "same-origin", redirect: "error", cache: "no-store" });
    if (!response.ok) throw new Error("Saved moments are unavailable.");
    const result = await response.json();
    if (!current() || !stillRequested()) return;
    view.showHistory(result.states, (id) => {
      void action(async () => {
        if (!/^[a-f0-9]{64}$/.test(id)) throw new Error("Invalid saved moment.");
        const state = await fetch(`./codex-states/${id}.gbstate.json`, {
          mode: "same-origin",
          redirect: "error",
          cache: "no-store",
        });
        if (!state.ok) throw new Error("This saved moment is unavailable.");
        const text = await state.text();
        const build = await prepareState();
        annotations?.clear();
        await loadState(text, build);
      });
    });
  }
  async function selectSource(mode) {
    if (mode === "device" && (!deviceAvailable || !context.deviceView)) return;
    if (mode === sourceMode || !(await leaveAnnotations())) return;
    if (mode === "emulator") {
      if (deviceControls && !deviceControls.canLeave()) return;
      deviceControls?.setVisible(false);
      sourceMode = mode;
      view.setSourceMode(mode);
      if (!pausedBeforeDevice) await resume();
      return;
    }
    const capture = recordingControl.recordingState();
    if (
      capture.pending ||
      capture.released === false ||
      ["recording", "stopping", "saving", "unknown"].includes(capture.phase)
    )
      return;
    pausedBeforeDevice = player.isPaused;
    pause();
    sourceMode = mode;
    view.setSourceMode(mode);
    if (!deviceControls) {
      try {
        const base = new URL("./codex-device-view/", location.href);
        const module = await import(new URL("device-capture/native-client.js", base).href);
        if (!current()) return;
        deviceControls = module.mountNativeCapture(view.deviceView, {
          base,
          embedded: true,
          toolbarHost: view.deviceActions,
          footerHost: view.deviceFooter,
          onChange: refresh,
        });
      } catch {
        sourceMode = "emulator";
        view.setSourceMode("emulator");
        if (!pausedBeforeDevice) await resume();
        throw new Error("The device view could not open. Your game preview is still available.");
      }
    }
    deviceControls?.setVisible(true);
  }
  for (const [button, mode] of [
    [view.emulationMode, "emulator"],
    [view.deviceMode, "device"],
  ]) {
    toolbarActions.set(button, () => selectSource(mode));
    listen(button, "click", (event) => {
      if (!resumedClick(event, button)) void action(() => selectSource(mode));
    });
  }
  for (const [button, operation] of [
    [view.play, togglePlay],
    [view.annotate, toggleAnnotations],
    [view.sound, toggleSound],
    [view.restart, resetGame],
    [view.history, openHistory],
    [
      view.moreToggle,
      async () => {
        if (await leaveAnnotations()) view.toggleMore();
      },
    ],
  ]) {
    toolbarActions.set(button, operation);
    listen(button, "click", (event) => {
      if (!resumedClick(event, button)) void action(operation);
    });
  }
  if (flash) {
    const openFlash = async () => {
      if (!(await leaveAnnotations())) return;
      pause();
      await flash.open();
    };
    toolbarActions.set(flash.button, openFlash);
    listen(flash.button, "click", (event) => {
      if (!flash.button.disabled && !resumedClick(event, flash.button)) void action(openFlash);
    });
  }
  listenGameInput({
    listen,
    view,
    player,
    latch,
    input,
    keyboardButtons,
    noticeKeys,
    remoteInput,
    state: () => ({ sourceMode, busy, unusable }),
    annotating: () => annotations?.active(),
  });
  listen(window, "blur", () => {
    noticeKeys.clear();
    releaseInputs();
    cancelToolbarPointer();
  });
  listen(window, "pagehide", () => remoteInput?.cancel("closed"));
  listen(window, "pointerdown", () => remoteInput?.cancel("human_input"), true);
  listen(window, "gamepadconnected", () => remoteInput?.unknownHuman());
  listen(window, "gamepaddisconnected", () => remoteInput?.unknownHuman());
  listen(document, "visibilitychange", () => {
    if (document.hidden) {
      releaseInputs();
      cancelToolbarPointer();
    }
  });
  const poll = window.setInterval(refresh, 150);
  refresh();
  return {
    setAnnotations(value) {
      remoteInput?.cancel("lifecycle");
      annotations = value;
      refresh();
    },
    refresh,
    show: showError,
    clearMessage,
    recordingState: () => recordingControl.recordingState(),
    recordingReply: (reply) => recordingControl.recordingReply(reply),
    bindRecordingView: (id) => recordingControl.bindView(id),
    beginRecordingRetirement: () => recordingControl.beginRetirement(),
    beforeRestart: (prepare) => {
      prepareRestart = prepare;
    },
    inputReadiness: remote.inputReadiness,
    holdInput: remote.holdInput,
    renewInput(id, until) {
      remoteInput?.renew(id, until);
    },
    cancelInput(reason) {
      remoteInput?.cancel(reason);
    },
    captureState() {
      return stateAction(async () => {
        const build = await prepareState();
        const state = await captureSaveState(player, build, document.title || "Game preview");
        if (!current()) throw new Error("The game preview changed before its state could be captured.");
        return serializeSaveState(state);
      });
    },
    async captureBackgroundState() {
      if (!current() || busy || unusable || player.isRewinding) throw new Error("The game is busy.");
      const build = await verifiedBuild();
      if (!current() || busy || unusable || player.isRewinding) throw new Error("The game is busy.");
      // captureSaveState copies native state and both framebuffers synchronously
      // before hashing. Playback continues while the detached bytes are hashed.
      const state = await captureSaveState(player, build, document.title || "Game preview");
      if (!current()) throw new Error("The game preview changed during capture.");
      return serializeSaveState(state);
    },
    restoreState(text) {
      return stateAction(async () => {
        if (annotations?.active()) throw new Error("Close annotation mode before reopening a saved state.");
        const build = await prepareState();
        annotations?.clear();
        return loadState(text, build);
      });
    },
    dispose() {
      if (disposed) return;
      cancelToolbarPointer();
      releaseInputs();
      latch.dispose();
      remoteInput?.dispose();
      recordingControl.dispose();
      deviceControls?.dispose();
      restoreSelectKey();
      audioControl.dispose();
      flash?.dispose();
      errorDialog.dispose();
      disposed = true;
      for (const cleanup of cleanups) cleanup();
      for (const timer of timers) clearTimeout(timer);
      window.clearInterval(poll);
      view.destroy();
    },
  };
}
