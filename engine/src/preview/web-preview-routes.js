// The preview's routes beside the game's own files: installing the game on a cartridge (serveDevice), the player's
// controls, its saved moments and its captures. The device view is the router's (web-preview-router.js).
import {
  DEVICE_MOUNT,
  reject,
  LOOPBACK_ADDRESS,
  hasSingleHeader,
  stateResponse,
  PLAYER_MOUNT,
  STATE_MOUNT,
  secureHeaders,
  CAPTURE_MOUNT,
  MAX_CAPTURE_UPLOAD_BYTES,
  MAX_CAPTURE_METADATA_BYTES,
} from "./web-preview-common.js";
import { PreviewFlashError } from "./web-preview-flash.js";
import { MAX_SAVE_STATE_FILE_BYTES } from "../web-annotations/save-state.js";
import { PreviewPlayerControlError } from "./web-preview-player.js";
import path from "node:path";
import { Readable } from "node:stream";
import { parseRecordingSaved } from "../web-annotations/recording-protocol.js";
import { pipeline } from "node:stream/promises";
import { ChromaticDeviceError } from "../device/chromatic-errors.js";
/** Only this preview's verified ROM is eligible; the browser never supplies a path. */
export async function serveDevice(request, response, active, relative) {
  const annotations = active.annotations;
  const binding = annotations?.flash;
  if (!active.flash || !binding || relative !== DEVICE_MOUNT) {
    reject(response, 404, "Not found");
    return;
  }
  const current = () =>
    active.annotations === annotations &&
    active.server.listening &&
    active.acceptingStateRequests &&
    active.isProjectSelected(binding.projectRoot);
  if (request.method !== "POST") {
    reject(response, 405, "Method not allowed", "POST");
    return;
  }
  const length = request.headers["content-length"];
  if (
    request.headers.origin !== `http://${LOOPBACK_ADDRESS}:${active.status.port}` ||
    !hasSingleHeader(request, "x-codex-preview-device") ||
    request.headers["x-codex-preview-device"] !== "1" ||
    !hasSingleHeader(request, "content-type") ||
    request.headers["content-type"] !== "application/json" ||
    request.headers["content-encoding"] !== undefined ||
    request.headers["transfer-encoding"] !== undefined ||
    !hasSingleHeader(request, "content-length") ||
    typeof length !== "string" ||
    !/^[1-9][0-9]*$/.test(length)
  ) {
    reject(response, 400, "Invalid device request");
    return;
  }
  const maximum = 4096;
  if (!Number.isSafeInteger(Number(length)) || Number(length) > maximum) {
    reject(response, 413, "Device request is too large");
    return;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > Number(length) || size > maximum) {
      reject(response, 413, "Device request is too large");
      return;
    }
    chunks.push(Buffer.from(chunk));
  }
  if (size !== Number(length)) {
    reject(response, 400, "Incomplete device request");
    return;
  }
  let body;
  try {
    body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)));
    if (!current()) {
      const recovered = active.flash.recover(body, binding);
      if (recovered) stateResponse(request, response, 200, recovered);
      else
        stateResponse(request, response, 409, {
          error: "The preview or selected project changed. Reload the preview.",
          code: "PREVIEW_CHANGED",
        });
      return;
    }
    const result = active.flash.execute(body, binding);
    stateResponse(request, response, 200, result);
  } catch (error) {
    const known = error instanceof PreviewFlashError || error instanceof ChromaticDeviceError;
    const input = body && typeof body === "object" ? body : undefined;
    const notAdmitted =
      (input?.action === "discover" || input?.action === "flash") &&
      !active.flash.hasRequest(input.requestId) &&
      (error instanceof PreviewFlashError ||
        (error instanceof ChromaticDeviceError &&
          [
            "CHROMATIC_SELECTION_EXPIRED",
            "CHROMATIC_INVALID_INPUT",
            "CHROMATIC_INVALID_ROM_BINDING",
            "CHROMATIC_CONFIRMATION_REQUIRED",
            "CHROMATIC_CLOSING",
            "CHROMATIC_BUSY",
            "CHROMATIC_SESSION_CHANGED",
          ].includes(error.code)));
    stateResponse(request, response, known ? 409 : 400, {
      error: known
        ? error.message
        : "The device request could not be completed. Check its original status before trying anything else.",
      ...(known ? { code: error.code } : {}),
      ...(notAdmitted ? { admitted: false } : {}),
    });
  }
}
/** Secret bodies never enter the device fingerprint, raw journal or error formatter. */
/** Polling stays private to this preview; only the plugin can queue commands. */
export async function servePlayer(request, response, active, relative) {
  const annotations = active.annotations;
  const players = annotations?.players;
  const states = annotations?.states;
  if (!players || relative !== PLAYER_MOUNT) {
    reject(response, 404, "Not found");
    return;
  }
  const current = () => active.annotations === annotations && active.server.listening && active.acceptingStateRequests;
  if (!current()) {
    reject(response, 409, "The player is being reopened");
    return;
  }
  if (request.method !== "POST") {
    reject(response, 405, "Method not allowed", "POST");
    return;
  }
  const length = request.headers["content-length"];
  if (
    request.headers.origin !== `http://${LOOPBACK_ADDRESS}:${active.status.port}` ||
    !hasSingleHeader(request, "x-codex-preview-state") ||
    request.headers["x-codex-preview-state"] !== "1" ||
    !hasSingleHeader(request, "content-type") ||
    request.headers["content-type"] !== "application/json" ||
    request.headers["content-encoding"] !== undefined ||
    request.headers["transfer-encoding"] !== undefined ||
    !hasSingleHeader(request, "content-length") ||
    typeof length !== "string" ||
    !/^[1-9][0-9]*$/.test(length)
  ) {
    reject(response, 400, "Invalid player-control request");
    return;
  }
  const maximum = MAX_SAVE_STATE_FILE_BYTES + 8192;
  if (Number(length) > maximum) {
    reject(response, 413, "Player-control response is too large");
    return;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > Number(length) || size > maximum) {
      reject(response, 413, "Player-control response is too large");
      return;
    }
    chunks.push(Buffer.from(chunk));
  }
  if (size !== Number(length)) {
    reject(response, 400, "Incomplete player-control response");
    return;
  }
  if (!current()) {
    reject(response, 409, "The player changed");
    return;
  }
  try {
    const body = new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks));
    const decoded = JSON.parse(body);
    if (!decoded || typeof decoded !== "object" || Array.isArray(decoded))
      throw new Error("Invalid player-control request.");
    const { initialize, freshStart, snapshot, ...poll } = decoded;
    if (
      (initialize !== undefined && typeof initialize !== "boolean") ||
      (freshStart !== undefined && (typeof freshStart !== "boolean" || initialize !== true)) ||
      (snapshot !== undefined &&
        (typeof snapshot !== "string" ||
          Buffer.byteLength(snapshot) > MAX_SAVE_STATE_FILE_BYTES ||
          poll.result !== undefined))
    ) {
      throw new Error("Invalid automatic-save request.");
    }
    if (
      Buffer.byteLength(
        JSON.stringify({ inputStatus: poll.inputStatus, inputActive: poll.inputActive, inputResult: poll.inputResult }),
      ) > 4096
    ) {
      throw new Error("Browser input fields exceed their size limit.");
    }
    const retiring =
      !!poll.recordingStatus && typeof poll.recordingStatus === "object" && "retireId" in poll.recordingStatus;
    if (
      (retiring || players.recording?.isRetired(String(poll.viewId))) &&
      (initialize !== undefined ||
        freshStart !== undefined ||
        snapshot !== undefined ||
        active.stateWrites.size ||
        active.captureUpload)
    ) {
      throw new Error("Finish current state and capture writes before retiring this view.");
    }
    const reply = players.poll(poll);
    if (initialize === true) {
      reply.initialState = freshStart === true || reply.command ? null : ((await states.latest())?.text ?? null);
      if (!current()) {
        reject(response, 409, "The player changed");
        return;
      }
    }
    if (typeof snapshot === "string" && (players.input.blocking || players.recording?.active))
      reply.snapshotDeferred = true;
    else if (typeof snapshot === "string") {
      const write = states.save(snapshot);
      active.stateWrites.add(write);
      try {
        await write;
        reply.snapshotSaved = true;
      } catch {
        reply.snapshotError = "The automatic save could not be stored.";
      } finally {
        active.stateWrites.delete(write);
      }
    }
    if (!current()) {
      reject(response, 409, "The player changed");
      return;
    }
    stateResponse(request, response, 200, reply);
  } catch (error) {
    if (error instanceof PreviewPlayerControlError && error.code === "RESULT_MISMATCH") {
      stateResponse(request, response, 409, {
        error: "This command result is no longer pending.",
        discardResult: true,
      });
    } else stateResponse(request, response, 400, { error: "Invalid or stale player-control response." });
  }
}
export async function serveHistory(request, response, active, relative) {
  const annotations = active.annotations;
  const states = annotations?.states;
  const current = () => active.annotations === annotations && active.server.listening && active.acceptingStateRequests;
  if (!states) {
    reject(response, 404, "Not found");
    return;
  }
  if (!current()) {
    reject(response, 409, "The player is being reopened");
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    reject(response, 405, "Method not allowed");
    return;
  }
  if (
    request.headers["transfer-encoding"] !== undefined ||
    (request.headers["content-length"] !== undefined && request.headers["content-length"] !== "0")
  ) {
    reject(response, 400, "Request body not allowed");
    return;
  }
  if (relative === STATE_MOUNT) {
    const listed = await states.list();
    if (!current()) {
      reject(response, 409, "The player changed");
      return;
    }
    stateResponse(request, response, 200, { states: listed });
    return;
  }
  const name = relative.startsWith(`${STATE_MOUNT}${path.sep}`)
    ? relative.slice(STATE_MOUNT.length + path.sep.length)
    : "";
  const match = /^([a-f0-9]{64})\.gbstate\.json$/.exec(name);
  const text = match ? await states.read(match[1]) : null;
  if (!current()) {
    reject(response, 409, "The player changed");
    return;
  }
  if (text === null) {
    reject(response, 404, "Saved moment not found");
    return;
  }
  secureHeaders(response);
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Content-Length", Buffer.byteLength(text));
  response.end(request.method === "HEAD" ? undefined : text);
}
function captureLinks(record) {
  return {
    ...record,
    url: `./${CAPTURE_MOUNT}/${record.id}/media`,
    metadataUrl: `./${CAPTURE_MOUNT}/${record.id}/metadata`,
  };
}
/** Browser media stays in the selected project; neither filenames nor paths come from the request. */
export async function serveCaptures(request, response, active, relative) {
  const annotations = active.annotations;
  const captures = annotations?.captures;
  const current = () =>
    active.annotations === annotations &&
    active.server.listening &&
    active.acceptingStateRequests &&
    !!annotations?.projectRoot &&
    active.isProjectSelected(annotations.projectRoot);
  if (!captures || !relative.startsWith(CAPTURE_MOUNT)) {
    reject(response, 404, "Not found");
    return;
  }
  if (!current()) {
    reject(response, 409, "The preview or selected project changed.");
    return;
  }
  if (relative === CAPTURE_MOUNT) {
    if (request.method !== "POST") {
      reject(response, 405, "Method not allowed", "POST");
      return;
    }
    const length = request.headers["content-length"];
    const contentType = request.headers["content-type"];
    if (
      request.headers.origin !== `http://${LOOPBACK_ADDRESS}:${active.status.port}` ||
      !hasSingleHeader(request, "x-codex-preview-capture") ||
      request.headers["x-codex-preview-capture"] !== captures.generation ||
      !hasSingleHeader(request, "content-type") ||
      typeof contentType !== "string" ||
      !/^multipart\/form-data;\s*boundary=(?:[A-Za-z0-9'()+_,./:=?-]{1,70}|"[A-Za-z0-9'()+_,./:=?-]{1,70}")$/i.test(
        contentType,
      ) ||
      request.headers["content-encoding"] !== undefined ||
      request.headers["transfer-encoding"] !== undefined ||
      !hasSingleHeader(request, "content-length") ||
      typeof length !== "string" ||
      !/^[1-9][0-9]*$/.test(length)
    ) {
      reject(response, 400, "Invalid capture upload");
      return;
    }
    const expected = Number(length);
    if (!Number.isSafeInteger(expected) || expected > MAX_CAPTURE_UPLOAD_BYTES) {
      reject(response, 413, "Capture upload is too large");
      return;
    }
    if (active.captureUpload) {
      reject(response, 409, "Another capture is still being saved.");
      return;
    }
    let managed;
    try {
      for (const key of ["x-codex-recording-id", "x-codex-recording-view", "x-codex-recording-generation"])
        if (request.headers[key] !== undefined && !hasSingleHeader(request, key))
          throw new Error("Duplicate recording ownership header.");
      managed = annotations?.players?.recording?.admitUpload(
        request.headers["x-codex-recording-id"],
        request.headers["x-codex-recording-view"],
        request.headers["x-codex-recording-generation"],
      );
      if (!managed && request.headers["x-codex-recording-id"] !== undefined)
        throw new Error("Unknown recording owner.");
    } catch (error) {
      reject(response, 409, error instanceof Error ? error.message : "Invalid recording owner.");
      return;
    }
    const save = (async () => {
      try {
        async function* boundedBody() {
          let received = 0;
          for await (const chunk of request) {
            received += chunk.length;
            if (received > expected || received > MAX_CAPTURE_UPLOAD_BYTES)
              throw new Error("Capture upload exceeded its size limit.");
            yield chunk;
          }
          if (received !== expected) throw new Error("The capture upload was incomplete.");
        }
        // Native multipart parsing receives a bounded stream, without a second full Buffer copy.
        const body = Readable.toWeb(Readable.from(boundedBody()));
        const form = await new Response(body, { headers: { "content-type": contentType } }).formData();
        const keys = [];
        form.forEach((_value, key) => {
          keys.push(key);
        });
        if (
          keys.length !== 3 ||
          new Set(keys).size !== 3 ||
          !["kind", "metadata", "media"].every((key) => form.has(key))
        ) {
          throw new Error("A capture must contain exactly kind, metadata, and media.");
        }
        const kind = form.get("kind"),
          metadataText = form.get("metadata"),
          media = form.get("media");
        if (
          (kind !== "screenshot" && kind !== "video") ||
          typeof metadataText !== "string" ||
          Buffer.byteLength(metadataText) > MAX_CAPTURE_METADATA_BYTES ||
          !(media instanceof Blob)
        ) {
          throw new Error("Invalid capture media or metadata.");
        }
        const metadata = JSON.parse(metadataText);
        if (!metadata || typeof metadata !== "object" || Array.isArray(metadata))
          throw new Error("Invalid capture metadata.");
        if (!current()) {
          reject(response, 409, "The preview or selected project changed before saving.");
          return;
        }
        if (managed && kind !== "video") throw new Error("Managed recording must be video.");
        const record = await captures.store.save({ kind, media, mimeType: media.type, metadata: metadata });
        const linked = captureLinks(record);
        if (managed)
          await annotations.players.recording.published(
            managed.id,
            parseRecordingSaved(linked),
            metadata.status === "partial" ? "partial" : "complete",
          );
        stateResponse(request, response, 201, linked);
      } catch (error) {
        if (managed) await annotations.players.recording.uploadFailed(managed.id, error);
        stateResponse(request, response, 400, {
          error:
            error instanceof Error
              ? error.message
              : "The capture save could not be confirmed. Keep the browser download.",
          ...(error?.partial ? { partial: error.partial } : {}),
        });
      }
    })();
    active.captureUpload = save;
    try {
      await save;
    } finally {
      if (active.captureUpload === save) delete active.captureUpload;
    }
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    reject(response, 405, "Method not allowed");
    return;
  }
  if (
    request.headers["transfer-encoding"] !== undefined ||
    (request.headers["content-length"] !== undefined && request.headers["content-length"] !== "0")
  ) {
    reject(response, 400, "Request body not allowed");
    return;
  }
  const parts = relative.split(path.sep);
  if (
    parts.length !== 3 ||
    parts[0] !== CAPTURE_MOUNT ||
    !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(parts[1]) ||
    (parts[2] !== "media" && parts[2] !== "metadata")
  ) {
    reject(response, 404, "Not found");
    return;
  }
  const file = await captures.store.open(parts[1], parts[2]);
  if (!file) {
    reject(response, 404, "Capture not found");
    return;
  }
  try {
    if (!current()) {
      reject(response, 409, "The preview changed.");
      return;
    }
    secureHeaders(response);
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("Content-Type", file.mimeType);
    response.setHeader("Accept-Ranges", "bytes");
    response.setHeader("ETag", `"sha256-${file.sha256}"`);
    const filename = path.basename(parts[2] === "metadata" ? file.record.metadataPath : file.record.path);
    // Video captures stay download-only, including direct and range requests.
    const download =
      (parts[2] === "media" && file.record.kind === "video") ||
      new URL(request.url, active.status.url).searchParams.get("download") === "1";
    response.setHeader("Content-Disposition", `${download ? "attachment" : "inline"}; filename="${filename}"`);
    let start = 0,
      end = file.bytes - 1;
    const range = request.headers.range;
    if (range !== undefined) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (
        !match ||
        (!match[1] && !match[2]) ||
        match.slice(1).some((value) => value && !Number.isSafeInteger(Number(value)))
      ) {
        response.setHeader("Content-Range", `bytes */${file.bytes}`);
        reject(response, 416, "Invalid range");
        return;
      }
      if (!match[1]) start = Math.max(0, file.bytes - Number(match[2]));
      else {
        start = Number(match[1]);
        if (match[2]) end = Math.min(end, Number(match[2]));
      }
      if (
        !Number.isSafeInteger(start) ||
        !Number.isSafeInteger(end) ||
        start < 0 ||
        start > end ||
        end >= file.bytes ||
        (!match[1] && (!Number.isSafeInteger(Number(match[2])) || Number(match[2]) < 1))
      ) {
        response.setHeader("Content-Range", `bytes */${file.bytes}`);
        reject(response, 416, "Invalid range");
        return;
      }
      response.statusCode = 206;
      response.setHeader("Content-Range", `bytes ${start}-${end}/${file.bytes}`);
    }
    response.setHeader("Content-Length", end - start + 1);
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    await pipeline(file.handle.createReadStream({ start, end, autoClose: false }), response);
  } finally {
    await file.handle.close();
  }
}
