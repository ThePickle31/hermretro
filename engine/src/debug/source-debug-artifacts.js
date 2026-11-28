// A captured ROM or debug sidecar read only when it is the file the successful build wrote: inside its project,
// not a link, unchanged while it is opened and read, and matching its recorded digest.
import { constants } from "node:fs";
import { lstat, open, realpath } from "node:fs/promises";
import { hashDebugRom } from "./debug-symbols.js";
import { isPathWithinRoot } from "../platform.js";
import { fail, SourceDebugError } from "./source-debug-error.js";
const SHA256 = /^[a-f0-9]{64}$/;
export function samePath(left, right) {
  return isPathWithinRoot(left, right) && isPathWithinRoot(right, left);
}
export async function authenticatedFile(root, filename, expectedHash) {
  if (!SHA256.test(expectedHash) || !isPathWithinRoot(root, filename)) {
    fail(
      "SOURCE_DEBUG_ARTIFACT_MISMATCH",
      "The captured debug artifact is outside its selected project or has an invalid digest.",
    );
  }
  let handle;
  try {
    const metadata = await lstat(filename, { bigint: true });
    if (!metadata.isFile() || metadata.isSymbolicLink() || !samePath(await realpath(filename), filename)) {
      fail("SOURCE_DEBUG_ARTIFACT_MISMATCH", "A captured debug artifact was replaced by a symbolic link or non-file.");
    }
    handle = await open(
      filename,
      constants.O_RDONLY | (process.platform === "win32" ? 0 : (constants.O_NOFOLLOW ?? 0)),
    );
    const opened = await handle.stat({ bigint: true });
    if (
      opened.dev !== metadata.dev ||
      opened.ino !== metadata.ino ||
      opened.size !== metadata.size ||
      opened.mtimeNs !== metadata.mtimeNs ||
      opened.ctimeNs !== metadata.ctimeNs
    ) {
      fail("SOURCE_DEBUG_ARTIFACT_MISMATCH", "A captured debug artifact changed while it was opened.");
    }
    const bytes = await handle.readFile();
    const after = await handle.stat({ bigint: true });
    if (
      after.dev !== opened.dev ||
      after.ino !== opened.ino ||
      after.size !== opened.size ||
      after.mtimeNs !== opened.mtimeNs ||
      after.ctimeNs !== opened.ctimeNs
    ) {
      fail("SOURCE_DEBUG_ARTIFACT_MISMATCH", "A captured debug artifact changed while it was read.");
    }
    if (hashDebugRom(bytes) !== expectedHash) {
      fail(
        "SOURCE_DEBUG_ARTIFACT_MISMATCH",
        "Captured ROM or debug sidecar bytes no longer match this successful build. Rebuild with captureDebugArtifacts:true.",
      );
    }
    return bytes;
  } catch (error) {
    if (error instanceof SourceDebugError) throw error;
    throw new SourceDebugError(
      "SOURCE_DEBUG_ARTIFACT_MISMATCH",
      "A captured ROM or debug sidecar is no longer readable. Rebuild with captureDebugArtifacts:true.",
    );
  } finally {
    await handle?.close();
  }
}
