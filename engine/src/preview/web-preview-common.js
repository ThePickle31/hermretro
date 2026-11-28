// What the preview's server and its routes share: where each route is mounted, its limits, and the responses and
// checks every route makes (loopback only, its own headers, one of each).
import path from "node:path";
import { assertSafePlatformPath, isPathWithinRoot } from "../platform.js";
import { lstat, realpath } from "node:fs/promises";
export const LOOPBACK_ADDRESS = "127.0.0.1";
export const CAPABILITY_BYTES = 32;
export const MAX_REQUEST_TARGET_LENGTH = 8192;
export const MAX_PATH_SEGMENTS = 64;
export const MAX_STATIC_FILE_BYTES = 64 * 1024 * 1024;
export const ANNOTATION_MOUNT = "codex-annotations";
export const PLAYER_MOUNT = "codex-player-control";
export const STATE_MOUNT = "codex-states";
export const DEVICE_MOUNT = "codex-device";
export const DEVICE_VIEW_MOUNT = "codex-device-view";
export const ACTIVATION_MOUNT = "codex-activation";
export const CAPTURE_MOUNT = "codex-captures";
export const MAX_CAPTURE_METADATA_BYTES = 2 * 1024 * 1024;
export const MAX_CAPTURE_UPLOAD_BYTES = 128 * 1024 * 1024 + MAX_CAPTURE_METADATA_BYTES + 16 * 1024;
const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".gb": "application/octet-stream",
  ".gbc": "application/octet-stream",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".otf": "font/otf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".wasm": "application/wasm",
  ".wav": "audio/wav",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};
export function pathsMatch(left, right, platform) {
  if (platform !== "win32") return left === right;
  return path.win32.normalize(left).toLowerCase() === path.win32.normalize(right).toLowerCase();
}
export function secureHeaders(response) {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  response.setHeader("Referrer-Policy", "no-referrer");
}
export function reject(response, status, message, allow = "GET, HEAD") {
  if (response.headersSent) {
    response.destroy();
    return;
  }
  secureHeaders(response);
  response.setHeader("Content-Type", "text/plain; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  if (status === 405) response.setHeader("Allow", allow);
  response.statusCode = status;
  response.end(response.req.method === "HEAD" ? undefined : message);
}
export function hasSingleHeader(request, name) {
  let count = 0;
  for (let index = 0; index < request.rawHeaders.length; index += 2) {
    if (request.rawHeaders[index]?.toLowerCase() === name) count += 1;
  }
  return count === 1;
}
export function isAuthorizedRequest(request, port) {
  const authority = `${LOOPBACK_ADDRESS}:${port}`;
  if (!hasSingleHeader(request, "host") || request.headers.host !== authority) return false;
  if (request.headers.origin !== undefined) {
    if (!hasSingleHeader(request, "origin") || request.headers.origin !== `http://${authority}`) {
      return false;
    }
  }
  return true;
}
export function assetContentType(relative) {
  const extension = path.extname(relative).toLowerCase();
  if (extension === ".html" && relative !== "index.html") return undefined;
  // Native project descriptors, lockfiles, and source maps never belong in the browser export.
  if (extension === ".json") {
    const basename = path.basename(relative).toLowerCase();
    if (basename !== "gbstudio.json" && basename !== "manifest.json") return undefined;
  }
  return MIME_TYPES[extension];
}
export async function verifyAssetPath(root, relative, platform) {
  try {
    if (platform === "win32") {
      assertSafePlatformPath(root, platform);
      assertSafePlatformPath(relative, platform);
    }
    const rootMetadata = await lstat(root);
    if (
      !rootMetadata.isDirectory() ||
      rootMetadata.isSymbolicLink() ||
      !pathsMatch(await realpath(root), root, platform)
    ) {
      return null;
    }
    let candidate = root;
    const components = relative.split(path.sep);
    for (let index = 0; index < components.length; index += 1) {
      candidate = path.join(candidate, components[index]);
      if (!isPathWithinRoot(root, candidate, platform)) return null;
      const metadata = await lstat(candidate);
      if (metadata.isSymbolicLink()) return null;
      if (index < components.length - 1 && !metadata.isDirectory()) return null;
      if (index === components.length - 1 && !metadata.isFile()) return null;
      // Some Windows reparse points do not report themselves as conventional symbolic links.
      // Resolve every existing component so junctions and mount points cannot redirect a path.
      if (platform === "win32" && !pathsMatch(await realpath(candidate), candidate, platform)) {
        return null;
      }
    }
    const canonical = await realpath(candidate);
    if (!pathsMatch(canonical, candidate, platform) || !isPathWithinRoot(root, canonical, platform)) {
      return null;
    }
    return canonical;
  } catch {
    return null;
  }
}
export function serveBufferedAsset(request, response, asset) {
  secureHeaders(response);
  response.setHeader("Cache-Control", "private, no-cache, must-revalidate");
  response.setHeader("ETag", asset.etag);
  if (request.headers["if-none-match"] === asset.etag) {
    response.writeHead(304);
    response.end();
    return;
  }
  response.setHeader("Content-Type", asset.contentType);
  response.setHeader("Content-Length", asset.bytes.length);
  response.writeHead(200);
  response.end(request.method === "HEAD" ? undefined : asset.bytes);
}
export function copyStatus(status) {
  return { ...status, ...(status.annotations ? { annotations: { ...status.annotations } } : {}) };
}
export function stateResponse(request, response, status, value) {
  secureHeaders(response);
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.statusCode = status;
  response.end(request.method === "HEAD" ? undefined : JSON.stringify(value));
}
