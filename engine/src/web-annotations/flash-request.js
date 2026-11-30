/// <reference lib="dom" />
export class DeviceRequestRejected extends Error {}
export class PreviewConnectionError extends Error {}
export const journalAccessMessage = "Installation history is unavailable. Open Setup for help.";
export class JournalAccessError extends Error {
  constructor() {
    super(journalAccessMessage);
  }
}
/**
 * One request to the preview's device route for `generation`, its reply checked as belonging to it. A request
 * the route refused before running it, the route not reached and the installation record unreadable each throw
 * an error of their own.
 */
export async function requestDevice(payload, generation) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    let response;
    let text;
    try {
      response = await fetch("./codex-device", {
        method: "POST",
        mode: "same-origin",
        redirect: "error",
        cache: "no-store",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "X-Codex-Preview-Device": "1" },
        body: JSON.stringify({ ...payload, generation }),
      });
      text = await response.text();
    } catch {
      throw new PreviewConnectionError(
        "Cannot reach the local preview server. Reopen the game preview to reconnect. This does not indicate that a Chromatic is connected.",
      );
    }
    if (text.length > 65536)
      throw new Error("Device status was too large. Check the original operation in the plugin.");
    const reply = JSON.parse(text);
    if (!response.ok) {
      if (reply.code === "CHROMATIC_JOURNAL_ACCESS_DENIED") throw new JournalAccessError();
      const message = reply.error || "The preview changed or device request was refused.";
      if (reply.admitted === false && (payload.action === "discover" || payload.action === "flash"))
        throw new DeviceRequestRejected(message);
      throw new Error(message);
    }
    if (reply.generation !== generation || !Array.isArray(reply.devices))
      throw new Error("The device status belongs to a different preview.");
    return reply;
  } finally {
    clearTimeout(timeout);
  }
}
