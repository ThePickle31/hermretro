// The native helper a capture session runs: one a caller gives (helperFactory), or the pinned helper for this system,
// verified against its manifest: Linux's for this architecture, or macOS's.
import { statSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { NativeHelperProcess } from "../device-capture/native-helper.js";
import { LinuxNativeHelper } from "../device-capture/linux-helper.js";
import { readBoundedCaptureAsset } from "../device-capture/native-files.js";
/** Whether this build has the pinned Linux helper for this architecture, executable: its manifest ships without them. */
export function linuxHelperPresent(manifest) {
  if (!manifest || !["arm64", "x64"].includes(process.arch)) return false;
  const helper = statSync(path.join(path.dirname(manifest), process.arch, "ffmpeg"), { throwIfNoEntry: false });
  return !!helper?.isFile() && (helper.mode & 0o111) !== 0;
}
/** Starts the helper the service's `options` call for, its events to `onEvent`. */
export async function launchNativeHelper(options, onEvent) {
  if (options.helperFactory) return options.helperFactory(onEvent);
  if ((options.platform ?? process.platform) === "linux") {
    if (!options.linuxHelperManifest || !["arm64", "x64"].includes(process.arch))
      throw new Error("This build does not contain a capture backend for this Linux architecture.");
    const pin = (file) => z.object({ file: z.literal(file), sha256: z.string().regex(/^[a-f0-9]{64}$/) }).strict();
    const bytes = await readBoundedCaptureAsset(options.linuxHelperManifest, 4096);
    const manifest = z
      .object({
        protocolVersion: z.literal(1),
        architectures: z.object({ arm64: pin("arm64/ffmpeg"), x64: pin("x64/ffmpeg") }).strict(),
      })
      .strict()
      .parse(JSON.parse(bytes.toString("utf8")));
    const selected = manifest.architectures[process.arch];
    return LinuxNativeHelper.launch({
      executable: path.join(path.dirname(options.linuxHelperManifest), selected.file),
      sha256: selected.sha256,
      onEvent,
    });
  }
  if ((options.platform ?? process.platform) !== "darwin")
    throw new Error("Native device capture is available on macOS and Linux only. Emulator capture remains available.");
  if (!options.helperManifest) throw new Error("The verified native capture helper is not included in this build.");
  const bytes = await readBoundedCaptureAsset(options.helperManifest, 4096);
  const manifest = z
    .object({
      protocolVersion: z.literal(1),
      file: z.literal("chromatic-capture-helper"),
      sha256: z.string().regex(/^[a-f0-9]{64}$/),
    })
    .strict()
    .parse(JSON.parse(bytes.toString("utf8")));
  return NativeHelperProcess.launch({
    executable: path.join(path.dirname(options.helperManifest), manifest.file),
    sha256: manifest.sha256,
    onEvent,
  });
}
