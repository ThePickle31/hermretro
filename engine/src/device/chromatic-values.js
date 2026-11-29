// Values a Chromatic operation is compared by: a plain copy, a canonical JSON form that does not depend on key order,
// and its SHA-256.
import { isObject } from "../shared/values.js";
import { createHash } from "node:crypto";
export function copy(value) {
  return JSON.parse(JSON.stringify(value));
}
export function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (isObject(value))
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`)
      .join(",")}}`;
  return JSON.stringify(value) ?? "undefined";
}
export function fingerprint(value) {
  return createHash("sha256").update(canonical(value)).digest("hex");
}
