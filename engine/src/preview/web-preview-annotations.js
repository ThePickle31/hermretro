// The player page a preview serves: its scripts (ANNOTATION_FILES, served flat from web-annotations/), the device's
// artwork, and the game's own page with them put in.
import {
  verifyAssetPath,
  pathsMatch,
  MAX_PATH_SEGMENTS,
  PLAYER_MOUNT,
  ANNOTATION_MOUNT,
} from "./web-preview-common.js";
import { open, realpath, lstat } from "node:fs/promises";
import { constants } from "node:fs";
import { isPathWithinRoot, assertSafePlatformPath } from "../platform.js";
import path from "node:path";
import { createHash, randomBytes } from "node:crypto";
import { PreviewStateStore } from "./web-preview-states.js";
import { PreviewCaptureStore } from "./web-preview-captures.js";
import { PreviewPlayerControl } from "./web-preview-player.js";
const MAX_ANNOTATION_FILE_BYTES = 1024 * 1024;
const ANNOTATION_FILES = [
  "bridge.js",
  "native.js",
  "targets.js",
  "player.js",
  "player-keys.js",
  "player-remote-input.js",
  "player-toolbar-pointer.js",
  "preview-game.js",
  "view.js",
  "view-colors.js",
  "view-elements.js",
  "view-history.js",
  "view-styles.js",
  "control-tooltips.js",
  "dialog-styles.js",
  "icons.js",
  "device-colors.js",
  "save-state.js",
  "input.js",
  "remote.js",
  "audio.js",
  "flash.js",
  "flash-dialog.js",
  "flash-panel.js",
  "flash-report.js",
  "flash-request.js",
  "flash-styles.js",
  "flash-diagnostics.js",
  "recording.js",
  "canvas-recording.js",
  "recording-elements.js",
  "recording-protocol.js",
  "recording-controller.js",
  "error-dialog.js",
  "input-protocol.js",
  "input-owner.js",
];
const DEVICE_IMAGES = [
  "codex",
  "cloud",
  "midnight",
  "wave",
  "leaf",
  "inferno",
  "volt",
  "bubblegum",
  "transparent-green",
  "transparent-red",
  "transparent-smoke",
  "transparent-purple",
  "supply-co",
].map((color) => `chromatic-${color}.${color === "supply-co" ? "png" : "webp"}`);
export const deviceArtworkFile = (filename) => filename.replace(/^chromatic-([a-z0-9-]+)\.(webp|png)$/, "$1/skin.$2");
const MAX_DEVICE_IMAGE_BYTES = 3 * 1024 * 1024;
async function readAnnotationFile(root, relative, platform, maximum = MAX_ANNOTATION_FILE_BYTES) {
  const filename = await verifyAssetPath(root, relative, platform);
  if (filename === null) throw new Error(`Annotation input must be a canonical regular file: ${relative}`);
  // Nonblocking open also prevents a regular file swapped for a FIFO from
  // holding startup before the descriptor's type can be checked.
  const handle = await open(
    filename,
    constants.O_RDONLY | (platform === "win32" ? 0 : constants.O_NOFOLLOW | constants.O_NONBLOCK),
  );
  try {
    const before = await handle.stat();
    if (!before.isFile() || !Number.isSafeInteger(before.size) || before.size < 1 || before.size > maximum) {
      throw new Error(`Annotation input must contain 1–${maximum} bytes: ${relative}`);
    }
    // The extra byte detects growth without allowing a replaced or growing file
    // to turn this bounded startup read into an unbounded allocation.
    const bytes = Buffer.alloc(before.size + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await handle.read(bytes, offset, bytes.length - offset, offset);
      if (bytesRead === 0) break;
      offset += bytesRead;
    }
    const after = await handle.stat();
    const canonical = await realpath(filename);
    const named = await lstat(filename);
    if (
      !pathsMatch(canonical, filename, platform) ||
      !isPathWithinRoot(root, canonical, platform) ||
      named.isSymbolicLink() ||
      !named.isFile() ||
      before.dev !== named.dev ||
      before.ino !== named.ino ||
      offset !== before.size ||
      after.size !== before.size ||
      named.size !== before.size ||
      after.mtimeMs !== before.mtimeMs ||
      after.ctimeMs !== before.ctimeMs ||
      named.mtimeMs !== after.mtimeMs ||
      named.ctimeMs !== after.ctimeMs
    ) {
      throw new Error(`Annotation input changed while reading it: ${relative}`);
    }
    return bytes.subarray(0, offset);
  } finally {
    await handle.close();
  }
}
function annotationContext(options, platform) {
  if (
    typeof options !== "object" ||
    options === null ||
    typeof options.assetsRoot !== "string" ||
    !options.assetsRoot.trim()
  ) {
    throw new Error("Annotations require a trusted compiled assets directory.");
  }
  const { romPath, romSha256, sourceRevision } = options;
  if (
    typeof romPath !== "string" ||
    romPath.length === 0 ||
    romPath.length > 1024 ||
    /[\\:%?#\u0000-\u001f]/u.test(romPath) ||
    path.posix.isAbsolute(romPath) ||
    path.win32.isAbsolute(romPath) ||
    romPath.split("/").length > MAX_PATH_SEGMENTS ||
    romPath.split("/").some((part) => !part || part.startsWith(".") || part.length > 255) ||
    !/\.(?:gb|gbc)$/iu.test(romPath)
  ) {
    throw new Error("Annotation ROM path must name a web-export-relative .gb or .gbc file.");
  }
  if (platform === "win32") assertSafePlatformPath(romPath, platform);
  if (typeof romSha256 !== "string" || !/^[a-f0-9]{64}$/iu.test(romSha256)) {
    throw new Error("Annotations require the exported ROM SHA-256.");
  }
  if (typeof sourceRevision !== "string" || sourceRevision.length === 0 || sourceRevision.length > 1024) {
    throw new Error("Annotations require a bounded source revision.");
  }
  return { romPath, romSha256: romSha256.toLowerCase(), sourceRevision };
}
export async function prepareAnnotations(
  outputRoot,
  options,
  platform,
  flashEnabled,
  deviceViewEnabled,
  deviceCaptureAvailability,
) {
  const context = {
    ...annotationContext(options, platform),
    ...(options.projectRoot ? { playerPath: PLAYER_MOUNT } : {}),
  };
  const assetsRoot = path.resolve(options.assetsRoot);
  if (platform === "win32") assertSafePlatformPath(assetsRoot, platform);
  const directory = await lstat(assetsRoot);
  if (
    !directory.isDirectory() ||
    directory.isSymbolicLink() ||
    !pathsMatch(await realpath(assetsRoot), assetsRoot, platform)
  ) {
    throw new Error("Annotation assets must use a canonical directory without links or reparse points.");
  }
  const assets = new Map();
  const assetHashes = [];
  for (const filename of ANNOTATION_FILES) {
    const bytes = await readAnnotationFile(assetsRoot, filename, platform);
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    assets.set(filename, { bytes, etag: `"sha256-${sha256}"`, contentType: "text/javascript; charset=utf-8" });
    assetHashes.push({ path: filename, sha256 });
  }
  if (options.deviceAssetsRoot !== undefined) {
    const deviceRoot = path.resolve(options.deviceAssetsRoot);
    for (const filename of DEVICE_IMAGES) {
      const bytes = await readAnnotationFile(deviceRoot, deviceArtworkFile(filename), platform, MAX_DEVICE_IMAGE_BYTES);
      if (!bytes || bytes.length > MAX_DEVICE_IMAGE_BYTES)
        throw new Error(`Missing or oversized device artwork: ${filename}`);
      if (
        filename.endsWith(".png")
          ? bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a"
          : bytes.toString("ascii", 0, 4) !== "RIFF" || bytes.toString("ascii", 8, 12) !== "WEBP"
      ) {
        throw new Error(`Device artwork must match its WebP or PNG format: ${filename}`);
      }
      const sha256 = createHash("sha256").update(bytes).digest("hex");
      assets.set(filename, {
        bytes,
        etag: `"sha256-${sha256}"`,
        contentType: filename.endsWith(".png") ? "image/png" : "image/webp",
      });
      assetHashes.push({ path: filename, sha256 });
    }
  }
  const index = await readAnnotationFile(outputRoot, "index.html", platform);
  let states;
  let captureCartridgeType = 0;
  let captures;
  let flash;
  let bootstrap = "";
  if (options.projectRoot !== undefined) {
    if (deviceViewEnabled) {
      context.deviceView = true;
      if (deviceCaptureAvailability) context.deviceCaptureAvailability = deviceCaptureAvailability;
    }
    const [rom, runtime] = await Promise.all([
      readAnnotationFile(outputRoot, context.romPath.split("/").join(path.sep), platform, 8 * 1024 * 1024),
      readAnnotationFile(outputRoot, path.join("js", "binjgb.wasm"), platform, 16 * 1024 * 1024),
    ]);
    if (rom.length < 0x150 || createHash("sha256").update(rom).digest("hex") !== context.romSha256) {
      throw new Error("Saved states require the verified exported cartridge.");
    }
    if (flashEnabled) {
      if (options.romSizeBytes !== rom.length)
        throw new Error("Device flashing requires the exact verified export size.");
      context.flash = { generation: randomBytes(16).toString("hex") };
      flash = {
        generation: context.flash.generation,
        projectRoot: path.resolve(options.projectRoot),
        romPath: path.join(outputRoot, ...context.romPath.split("/")),
        romSha256: context.romSha256,
        romSizeBytes: rom.length,
      };
    }
    context.runtimeSha256 = createHash("sha256").update(runtime).digest("hex");
    const runtimeName = `binjgb-${context.runtimeSha256}.wasm`;
    assets.set(runtimeName, {
      bytes: runtime,
      etag: `"sha256-${context.runtimeSha256}"`,
      contentType: "application/wasm",
    });
    // The actual official player receives these verified bytes, so later
    // captures cannot label an old loaded core with a newly fetched hash.
    bootstrap =
      `<script>(function(){const expected=${JSON.stringify(context.runtimeSha256)};` +
      `const factory=Binjgb;const bytes=fetch(${JSON.stringify(`./${ANNOTATION_MOUNT}/${runtimeName}`)}).then(async response=>{` +
      `if(!response.ok)throw new Error("The game runtime is unavailable.");const bytes=new Uint8Array(await response.arrayBuffer());` +
      `const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),v=>v.toString(16).padStart(2,"0")).join("");` +
      `if(hash!==expected)throw new Error("The game runtime changed.");return bytes;});` +
      `Binjgb=options=>Promise.all([bytes,import(${JSON.stringify(`./${ANNOTATION_MOUNT}/input-owner.js`)})]).then(([wasmBinary,input])=>factory({...options,wasmBinary}).then(module=>{module.codexRuntimeSha256=expected;input.installInputOwner(module);return module;}));})();</script>\n`;
    states = new PreviewStateStore({
      projectRoot: options.projectRoot,
      platform,
      identity: {
        romSha256: context.romSha256,
        sourceRevision: context.sourceRevision,
        runtimeSha256: context.runtimeSha256,
        cartridgeType: rom[0x147],
      },
    });
    captureCartridgeType = rom[0x147];
    context.captures = { generation: randomBytes(16).toString("hex") };
    captures = {
      generation: context.captures.generation,
      store: new PreviewCaptureStore({
        projectRoot: options.projectRoot,
        platform,
        identity: {
          romSha256: context.romSha256,
          sourceRevision: context.sourceRevision,
          runtimeSha256: context.runtimeSha256,
          cartridgeType: rom[0x147],
        },
      }),
    };
  }
  const reuseKey = createHash("sha256")
    .update(
      JSON.stringify({
        projectRoot: options.projectRoot,
        context: { ...context, captures: context.captures ? true : undefined, flash: context.flash ? true : undefined },
        indexSha256: createHash("sha256").update(index).digest("hex"),
        assets: assetHashes,
      }),
    )
    .digest("hex");
  const fingerprint = createHash("sha256")
    .update(
      JSON.stringify({
        version: 1,
        context,
        indexSha256: createHash("sha256").update(index).digest("hex"),
        assets: assetHashes,
      }),
    )
    .digest("hex");
  // JSON in a raw-text script element must not contain an HTML closing tag.
  const serialized = JSON.stringify(context)
    .replace(/</gu, "\\u003c")
    .replace(/\u2028/gu, "\\u2028")
    .replace(/\u2029/gu, "\\u2029");
  const injection =
    `\n<script type="application/json" id="codex-web-annotations-context">${serialized}</script>\n` +
    `<script type="module" src="./${ANNOTATION_MOUNT}/bridge.js"></script>\n`;
  let html = index.toString("utf8");
  if (bootstrap) {
    const playerScript = /<script\b[^>]*\bsrc=(["'])(?:\.\/)?js\/script\.js\1[^>]*>\s*<\/script>/iu.exec(html);
    if (!playerScript) throw new Error("Saved states require the official game browser player.");
    html = html.slice(0, playerScript.index) + bootstrap + html.slice(playerScript.index);
  }
  const closingBody = [...html.matchAll(/<\/body\s*>/giu)].at(-1)?.index ?? html.length;
  const bytes = Buffer.from(html.slice(0, closingBody) + injection + html.slice(closingBody));
  return {
    reuseKey,
    fingerprint,
    assets,
    ...(flash ? { flash } : {}),
    ...(captures ? { captures } : {}),
    ...(states
      ? {
          states,
          players: new PreviewPlayerControl(
            {
              romSha256: context.romSha256,
              sourceRevision: context.sourceRevision,
              runtimeSha256: context.runtimeSha256,
            },
            path.resolve(options.projectRoot),
            captureCartridgeType,
          ),
          projectRoot: path.resolve(options.projectRoot),
        }
      : {}),
    index: { bytes, etag: `"annotations-${fingerprint}"`, contentType: "text/html; charset=utf-8" },
  };
}
