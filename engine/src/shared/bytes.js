import { createHash } from "node:crypto";

export const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

export function sha256Hex(value) {
  return createHash("sha256").update(value).digest("hex");
}
