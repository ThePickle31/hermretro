/// <reference lib="dom" />
// What the player checks with its preview: the game it plays, and a capture it saves there.
async function digest(bytes) {
  const result = await crypto.subtle.digest("SHA-256", new Uint8Array(bytes).buffer);
  return Array.from(new Uint8Array(result), (value) => value.toString(16).padStart(2, "0")).join("");
}
/** A single local save attempt. An uncertain response never triggers an automatic retry. */
export async function savePreviewCapture(capture, generation, current) {
  if (!current() || !/^[a-f0-9]{32}$/.test(generation))
    throw new Error("The preview changed before saving. Keep the browser download.");
  const metadata = JSON.stringify(capture.metadata);
  if (new TextEncoder().encode(metadata).byteLength > 2 * 1024 * 1024)
    throw new Error("The capture metadata is too large to save.");
  const form = new FormData();
  form.set("kind", capture.kind);
  form.set("metadata", metadata);
  form.set(
    "media",
    capture.media,
    capture.kind === "screenshot"
      ? "screenshot.png"
      : capture.media.type.startsWith("video/mp4")
        ? "recording.mp4"
        : "recording.webm",
  );
  const response = await fetch("./codex-captures", {
    method: "POST",
    mode: "same-origin",
    redirect: "error",
    cache: "no-store",
    headers: {
      "x-codex-preview-capture": generation,
      ...(capture.origin
        ? {
            "x-codex-recording-view": capture.origin.viewId,
            "x-codex-recording-generation": String(capture.origin.generation),
          }
        : {}),
      ...(capture.managed
        ? {
            "x-codex-recording-id": capture.managed.id,
            "x-codex-recording-view": capture.managed.viewId,
            "x-codex-recording-generation": String(capture.managed.generation),
          }
        : {}),
    },
    body: form,
  });
  if (!response.body) throw new Error("The capture save could not be confirmed. Keep the browser download.");
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16 * 1024) throw new Error("The capture save response was too large. Keep the browser download.");
      chunks.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, at);
    at += chunk.byteLength;
  }
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  if (!response.ok) {
    let message = text.trim();
    try {
      const error = JSON.parse(text);
      if (typeof error?.error === "string") message = error.error;
    } catch {
      /* Early route refusals are bounded plain text. */
    }
    throw new Error(message.slice(0, 500) || "The capture save could not be confirmed. Keep the browser download.");
  }
  let result;
  try {
    result = JSON.parse(text);
  } catch {
    throw new Error("The capture save returned an invalid result. Keep the browser download.");
  }
  if (
    !result ||
    typeof result !== "object" ||
    !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(result.id) ||
    result.kind !== capture.kind ||
    result.bytes !== capture.media.size ||
    typeof result.path !== "string" ||
    !result.path ||
    typeof result.metadataPath !== "string" ||
    !result.metadataPath ||
    !/^[a-f0-9]{64}$/.test(result.sha256) ||
    typeof result.createdAt !== "string" ||
    !Number.isFinite(Date.parse(result.createdAt)) ||
    result.url !== `./codex-captures/${result.id}/media` ||
    result.metadataUrl !== `./codex-captures/${result.id}/metadata`
  ) {
    throw new Error("The capture save returned an invalid result. Keep the browser download.");
  }
  return result;
}
/** Verify the exact loaded cartridge and runtime before state or device actions. */
export async function verifyPreviewGame(player, context, current) {
  const base = new URL(".", location.href);
  const romUrl = new URL(context.romPath, base);
  if (romUrl.origin !== base.origin || !romUrl.pathname.startsWith(base.pathname))
    throw new Error("The cartridge is outside this preview.");
  const [romResponse, runtimeResponse] = await Promise.all([fetch(romUrl), fetch(new URL("js/binjgb.wasm", base))]);
  if (!romResponse.ok || !runtimeResponse.ok) throw new Error("The game build is unavailable. Reopen its preview.");
  const rom = new Uint8Array(await romResponse.arrayBuffer());
  const runtime = new Uint8Array(await runtimeResponse.arrayBuffer());
  if (!current()) throw new Error("The game preview changed before its build could be verified.");
  if (
    !context.runtimeSha256 ||
    player.module.codexRuntimeSha256 !== context.runtimeSha256 ||
    (await digest(runtime)) !== context.runtimeSha256
  ) {
    throw new Error("The game runtime changed. Reopen the preview before continuing.");
  }
  if (rom.length < 0x150 || rom.length > 8 * 1024 * 1024 || runtime.length > 16 * 1024 * 1024)
    throw new Error("This game build cannot use portable states.");
  const loaded = player.module.HEAPU8.subarray(player.romDataPtr, player.romDataPtr + rom.length);
  if (
    loaded.length !== rom.length ||
    !loaded.every((value, index) => value === rom[index]) ||
    (await digest(rom)) !== context.romSha256
  ) {
    throw new Error("The game build changed. Reopen its preview before continuing.");
  }
  if (!current()) throw new Error("The game preview changed before its build could be verified.");
  return {
    romSha256: context.romSha256,
    runtimeSha256: context.runtimeSha256,
    sourceRevision: context.sourceRevision,
    cartridgeType: rom[0x147],
  };
}
