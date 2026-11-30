/// <reference lib="dom" />
import { CanvasRecording, stamp } from "./canvas-recording.js";
import { RecordingController } from "./recording-controller.js";
import { parseRecordingSaved } from "./recording-protocol.js";
import { mountRecordingElements } from "./recording-elements.js";
import { mountPreviewErrorDialog } from "./error-dialog.js";
const MAX_SCREENSHOT_BYTES = 8 * 1024 * 1024;
/** Captures the game only; an optional callback saves to the existing local preview server. */
export function mountRecordingControl(
  canvas,
  audio,
  host,
  identity,
  saveCapture,
  lastCapture,
  onErrorOpen,
  isVisible = () => true,
  noticeHost,
) {
  const doc = host.ownerDocument;
  const {
    element,
    action,
    screenshot,
    button,
    recordIcon,
    badge,
    elapsed,
    toast,
    status,
    dismiss,
    detail,
    links,
    copyInput,
  } = mountRecordingElements(host, noticeHost);
  const errorDialog = mountPreviewErrorDialog(host, identity, onErrorOpen);
  let viewId = "";
  let captureOrigin;
  let disposed = false;
  let takingScreenshot = false;
  let pending;
  let latest;
  let toastMode = "message";
  let hovered = false;
  let dismissTimer;
  const clearDismissTimer = () => {
    if (dismissTimer !== undefined) clearTimeout(dismissTimer);
    dismissTimer = undefined;
  };
  const hideToast = (restoreFocus = false) => {
    if (pending) return;
    clearDismissTimer();
    const hadFocus = toast.contains(doc.activeElement);
    toast.hidden = true;
    hovered = false;
    if (restoreFocus && hadFocus && !button.disabled) button.focus({ preventScroll: true });
  };
  const scheduleDismiss = () => {
    clearDismissTimer();
    if (disposed || toast.hidden || toastMode !== "saved" || pending || hovered || toast.contains(doc.activeElement))
      return;
    dismissTimer = setTimeout(() => {
      dismissTimer = undefined;
      if (!disposed && toastMode === "saved" && !pending && !hovered && !toast.contains(doc.activeElement)) hideToast();
    }, 8000);
  };
  const showToast = (mode, message, description, canDismiss) => {
    clearDismissTimer();
    toastMode = mode;
    toast.dataset.state = mode;
    status.textContent = message;
    detail.textContent = description;
    detail.title = "";
    detail.hidden = !description;
    dismiss.hidden = !canDismiss;
    copyInput.hidden = true;
    copyInput.value = "";
    links.replaceChildren();
    toast.hidden = false;
  };
  const refreshElapsed = () => {
    const seconds = Math.max(0, Math.floor(recording.elapsedMs / 1000));
    elapsed.textContent = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    elapsed.dateTime = "PT" + seconds + "S";
    const description =
      "Elapsed time " +
      elapsed.textContent +
      (recording.audioState.audioIncluded === false ? ". Video only; game audio is unavailable." : "") +
      ". Keep the preview visible while recording.";
    if (button.getAttribute("aria-description") !== description) button.setAttribute("aria-description", description);
  };
  const refreshControls = (state = recording.state) => {
    const active = state === "recording";
    const label = active ? "Stop recording" : state === "stopping" ? "Finishing recording" : "Record video";
    button.setAttribute("aria-label", label);
    button.dataset.tooltip = label + ". Keep the preview visible while recording.";
    button.dataset.recording = String(active || state === "stopping");
    button.disabled =
      disposed ||
      (controller.blocked && !active) ||
      state === "disposed" ||
      state === "stopping" ||
      (!active && (takingScreenshot || !!pending));
    button.setAttribute("aria-pressed", String(active));
    screenshot.disabled = disposed || controller.blocked || state !== "idle" || takingScreenshot || !!pending;
    screenshot.setAttribute("aria-label", takingScreenshot ? "Capturing screenshot" : "Screenshot");
    screenshot.dataset.tooltip = takingScreenshot ? "Capturing screenshot" : "Screenshot";
    badge.hidden = !active && state !== "stopping";
    recordIcon.hidden = !badge.hidden;
    if (badge.hidden) button.setAttribute("aria-description", "Keep the preview visible while recording.");
    if (lastCapture) lastCapture.disabled = disposed || !latest || !!pending || takingScreenshot;
    if (!badge.hidden) refreshElapsed();
  };
  const releaseLocalUrls = (capture) => {
    if (capture.mediaUrl) URL.revokeObjectURL(capture.mediaUrl);
    if (capture.metadataUrl) URL.revokeObjectURL(capture.metadataUrl);
    capture.mediaUrl = capture.metadataUrl = undefined;
  };
  const link = (label, url, filename) => {
    const anchor = element("a", "cgv-capture-link");
    anchor.href = url;
    anchor.textContent = label;
    if (filename) anchor.download = filename;
    // The page that frames the player manages this link; never invoke an OS opener.
    else {
      anchor.target = "_blank";
      anchor.rel = "noopener";
    }
    return anchor;
  };
  const basename = (path) => path.split(/[\\/]/).pop() || "capture";
  const showSaved = () => {
    if (!latest || pending || disposed) return;
    const entry = latest;
    showToast(
      "saved",
      "Saved",
      entry.partial
        ? "Partial video saved. Playback may be incomplete."
        : entry.file.kind === "screenshot"
          ? "Screenshot saved locally."
          : "Video saved locally.",
      true,
    );
    let downloadUrl = entry.file.url;
    if (entry.file.kind === "video") {
      const url = new URL(downloadUrl, doc.baseURI);
      url.searchParams.set("download", "1");
      downloadUrl = url.href;
    } else links.append(link("Open", entry.file.url));
    links.append(
      link("Download", downloadUrl, basename(entry.file.path)),
      link(
        entry.file.kind === "video" ? "Timing" : "Details",
        entry.file.metadataUrl,
        basename(entry.file.metadataPath),
      ),
    );
    const copyPath = action("Copy path", "cgv-toast-action");
    copyPath.addEventListener("click", () => {
      const stillCurrent = () => !disposed && latest === entry && !pending && toastMode === "saved";
      const revealPath = () => {
        if (!stillCurrent()) return;
        copyInput.value = entry.file.path;
        copyInput.hidden = false;
        copyInput.focus({ preventScroll: true });
        copyInput.select();
        detail.textContent = "Copy the selected path.";
      };
      try {
        const clipboard = doc.defaultView?.navigator.clipboard;
        if (!clipboard) {
          revealPath();
          return;
        }
        void clipboard.writeText(entry.file.path).then(() => {
          if (stillCurrent()) detail.textContent = "Path copied.";
        }, revealPath);
      } catch {
        revealPath();
      }
    });
    links.append(copyPath);
    scheduleDismiss();
  };
  const renderPending = () => {
    if (!pending || disposed) return;
    const capture = pending;
    try {
      capture.mediaUrl ??= URL.createObjectURL(capture.media);
    } catch {
      /* Keep the original Blob. */
    }
    try {
      capture.metadataUrl ??= URL.createObjectURL(
        new Blob([JSON.stringify(capture.metadata, null, 2) + "\n"], { type: "application/json" }),
      );
    } catch {
      /* A metadata download failure must not discard the media. */
    }
    const partial = capture.metadata.status === "partial";
    showToast(
      "pending",
      capture.saving ? "Saving…" : "Save not confirmed",
      (partial ? "Partial recording. " : "") +
        (capture.saving ? "Saving to this project on your device." : "Download this copy before leaving."),
      false,
    );
    if (capture.mediaUrl) {
      if (capture.kind === "screenshot") links.append(link("Open", capture.mediaUrl));
      links.append(link("Download", capture.mediaUrl, capture.filename));
    }
    if (capture.metadataUrl)
      links.append(
        link(capture.kind === "video" ? "Timing" : "Details", capture.metadataUrl, capture.metadataFilename),
      );
    if (!capture.mediaUrl || !capture.metadataUrl) {
      const prepare = action("Prepare downloads", "cgv-toast-action");
      prepare.addEventListener("click", () => {
        if (!disposed && pending === capture) renderPending();
      });
      links.append(prepare);
    }
    const discard = action("Discard unsaved", "cgv-toast-action");
    discard.disabled = capture.saving || !!capture.managed;
    discard.addEventListener("click", () => {
      if (disposed || pending !== capture || capture.saving || capture.managed) return;
      releaseLocalUrls(capture);
      pending = undefined;
      refreshControls();
      hideToast(true);
    });
    links.append(discard);
  };
  const localAssetUrl = (value) => {
    if (typeof value !== "string" || !value || /^[a-z][a-z\d+.-]*:/i.test(value) || value.startsWith("//"))
      throw new Error("The saved file URL is not local to this preview.");
    const base = new URL(doc.baseURI);
    const url = new URL(value, base);
    if (url.origin !== base.origin || url.username || url.password)
      throw new Error("The saved file URL is not local to this preview.");
    return url.href;
  };
  const acceptCapture = async (capture) => {
    if (disposed) return;
    const stem =
      (capture.kind === "screenshot" ? "screenshot" : "gameplay") +
      "-" +
      new Date().toISOString().replace(/[:.]/g, "-");
    const extension =
      capture.kind === "screenshot" ? "png" : capture.media.type.startsWith("video/mp4") ? "mp4" : "webm";
    const result = {
      ...capture,
      origin: capture.origin ?? { viewId, generation: controller.captureGeneration() },
      metadata: { ...capture.metadata, game: { ...identity } },
      filename: stem + "." + extension,
      metadataFilename: stem + "-" + (capture.kind === "video" ? "timing" : "details") + ".json",
      saving: !!saveCapture,
    };
    pending = result;
    renderPending();
    refreshControls();
    if (!saveCapture) return;
    try {
      // One save attempt only. An uncertain reply keeps the original browser copy.
      const file = await saveCapture({
        kind: result.kind,
        media: result.media,
        metadata: result.metadata,
        origin: result.origin,
        ...(result.managed ? { managed: result.managed } : {}),
      });
      if (disposed || pending !== result) return;
      if (
        file.kind !== result.kind ||
        file.bytes !== result.media.size ||
        typeof file.path !== "string" ||
        !file.path ||
        typeof file.metadataPath !== "string" ||
        !file.metadataPath
      )
        throw new Error("The local save response did not confirm this capture.");
      if (result.managed) controller.saved(parseRecordingSaved(file));
      latest = {
        file: { ...file, url: localAssetUrl(file.url), metadataUrl: localAssetUrl(file.metadataUrl) },
        partial: result.metadata.status === "partial",
      };
      pending = undefined;
      try {
        showSaved();
      } finally {
        releaseLocalUrls(result);
      }
    } catch (error) {
      if (disposed || pending !== result) return;
      result.saving = false;
      renderPending();
      errorDialog.show("capture-save", error instanceof Error ? error.message : "The local save did not finish.");
    } finally {
      if (!disposed) refreshControls();
    }
  };
  const recording = new CanvasRecording(canvas, audio, {
    beforeLimitStop: () => controller.tick(),
    state(state) {
      refreshControls(state);
    },
    error(message, diagnostics) {
      if (recording.state === "idle") controller.failed(message, recording.releaseConfirmed, diagnostics);
      if (!disposed)
        errorDialog.show(
          diagnostics?.bytes === 0 ? "recording-empty" : "recording",
          diagnostics ? `${message}\n${JSON.stringify(diagnostics, null, 2)}` : message,
          diagnostics,
        );
    },
    complete({ video, metadata }) {
      const owner = controller.ownership();
      if (owner) controller.captured(metadata.releaseConfirmed === true);
      void acceptCapture({
        kind: "video",
        media: video,
        origin: captureOrigin,
        metadata: controller.metadata(metadata),
        ...(owner ? { managed: { ...owner, viewId } } : {}),
      });
    },
  });
  const controller = new RecordingController({
    busy: () => recording.state !== "idle" || takingScreenshot || !!pending,
    visible: () => doc.visibilityState === "visible" && isVisible(),
    available: () =>
      !disposed &&
      isVisible() &&
      !!saveCapture &&
      typeof MediaRecorder !== "undefined" &&
      typeof canvas.captureStream === "function",
    start: () => {
      captureOrigin = { viewId, generation: controller.captureGeneration() };
      hideToast();
      recording.start();
      return recording.state === "recording";
    },
    stop: () => recording.stop(),
    acceptSaved: (file) => {
      const capture = pending;
      if (!capture || !capture.managed || file.bytes !== capture.media.size || file.mimeType !== capture.media.type)
        return false;
      if (
        file.url !== `./codex-captures/${file.id}/media` ||
        file.metadataUrl !== `./codex-captures/${file.id}/metadata`
      )
        return false;
      latest = {
        file: { ...file, url: localAssetUrl(file.url), metadataUrl: localAssetUrl(file.metadataUrl) },
        partial: capture.metadata.status === "partial",
      };
      pending = undefined;
      try {
        showSaved();
      } finally {
        releaseLocalUrls(capture);
      }
      return true;
    },
    changed: () => refreshControls(),
    error: (message) => {
      if (!disposed) errorDialog.show("recording", message);
    },
  });
  const recordClick = () => {
    if (!isVisible()) return;
    if (recording.state === "recording") {
      controller.stop("Stopped by the user.");
      recording.stop();
    } else if (!disposed && !takingScreenshot && !pending && recording.state === "idle" && controller.humanStart()) {
      captureOrigin = { viewId, generation: controller.captureGeneration() };
      hideToast();
      recording.start();
    }
  };
  const screenshotClick = async () => {
    if (
      !isVisible() ||
      disposed ||
      takingScreenshot ||
      pending ||
      recording.state !== "idle" ||
      !controller.humanStart()
    )
      return;
    hideToast();
    takingScreenshot = true;
    refreshControls();
    try {
      const width = canvas.width,
        height = canvas.height;
      if (
        !Number.isInteger(width) ||
        !Number.isInteger(height) ||
        width < 1 ||
        height < 1 ||
        width > 4096 ||
        height > 4096 ||
        width * height > 4_194_304
      ) {
        throw new Error("Screenshot dimensions exceed the supported limit.");
      }
      if (typeof canvas.toBlob !== "function") throw new Error("Screenshots are unavailable in this browser.");
      const captureRequested = stamp();
      const media = await new Promise((resolve, reject) =>
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error("The game screenshot could not be captured."));
        }, "image/png"),
      );
      if (disposed) return;
      if (!media.size || media.size > MAX_SCREENSHOT_BYTES || media.type !== "image/png")
        throw new Error("The screenshot must be a PNG no larger than 8 MiB.");
      await acceptCapture({
        kind: "screenshot",
        media,
        metadata: {
          schemaVersion: 1,
          source: "live-game-canvas",
          status: "complete",
          mimeType: media.type,
          bytes: media.size,
          width,
          height,
          captureRequested,
          encodedAt: stamp(),
        },
      });
    } catch (error) {
      if (!disposed)
        errorDialog.show(
          "screenshot",
          error instanceof Error ? error.message : "The screenshot could not be captured.",
        );
    } finally {
      takingScreenshot = false;
      if (!disposed) refreshControls();
    }
  };
  const openLast = () => {
    if (disposed || pending || !latest) return;
    showSaved();
    links.querySelector("a")?.focus({ preventScroll: true });
  };
  const dismissClick = () => hideToast(true);
  const entered = () => {
    hovered = true;
    clearDismissTimer();
  };
  const left = () => {
    hovered = false;
    scheduleDismiss();
  };
  const focused = () => clearDismissTimer();
  const blurred = () =>
    queueMicrotask(() => {
      if (!disposed) scheduleDismiss();
    });
  button.addEventListener("click", recordClick);
  screenshot.addEventListener("click", screenshotClick);
  dismiss.addEventListener("click", dismissClick);
  lastCapture?.addEventListener("click", openLast);
  toast.addEventListener("pointerenter", entered);
  toast.addEventListener("pointerleave", left);
  toast.addEventListener("focusin", focused);
  toast.addEventListener("focusout", blurred);
  const timer = setInterval(() => {
    if (recording.state === "recording" || recording.state === "stopping") refreshElapsed();
  }, 250);
  const beforeUnload = (event) => {
    if (recording.state === "recording" || recording.state === "stopping" || takingScreenshot || pending) {
      event.preventDefault();
      event.returnValue = "";
    }
  };
  doc.defaultView?.addEventListener("beforeunload", beforeUnload);
  refreshControls();
  return {
    recordingState: () => {
      const state = controller.state(),
        owner = controller.ownership();
      return {
        ...state,
        ...(owner && state.owner === "mcp" && captureOrigin?.generation === owner.generation
          ? recording.audioState
          : {}),
      };
    },
    recordingReply: (reply) => controller.apply(reply),
    bindView: (id) => {
      viewId = id;
    },
    beginRetirement: () => controller.beginRetirement(),
    dispose() {
      if (disposed) return;
      disposed = true;
      clearInterval(timer);
      clearDismissTimer();
      controller.dispose();
      recording.dispose();
      errorDialog.dispose();
      if (pending) releaseLocalUrls(pending);
      pending = undefined;
      latest = undefined;
      button.removeEventListener("click", recordClick);
      screenshot.removeEventListener("click", screenshotClick);
      dismiss.removeEventListener("click", dismissClick);
      lastCapture?.removeEventListener("click", openLast);
      if (lastCapture) lastCapture.disabled = true;
      toast.removeEventListener("pointerenter", entered);
      toast.removeEventListener("pointerleave", left);
      toast.removeEventListener("focusin", focused);
      toast.removeEventListener("focusout", blurred);
      toast.remove();
      doc.defaultView?.removeEventListener("beforeunload", beforeUnload);
      host.replaceChildren();
    },
  };
}
