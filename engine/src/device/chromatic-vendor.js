// The vendor tool's answers: its JSON envelope, and the lifecycle of one run, from its start to its last line.
import { isObject } from "../shared/values.js";
export function vendorEnvelope(value, operation) {
  return (
    isObject(value) &&
    value.schema_version === 1 &&
    value.operation === operation &&
    typeof value.ok === "boolean" &&
    Object.hasOwn(value, "result") &&
    Object.hasOwn(value, "error") &&
    (value.ok ? isObject(value.result) && value.error === null : value.result === null && isObject(value.error))
  );
}
/** JSONL is documented; its lifecycle fields are not. Retain them without interpreting readiness. */
export class VendorLifecycle {
  summary = {
    source: "vendor-reported",
    interpretation: "opaque-lifecycle-records",
    format: "jsonl",
    records: [],
    observedRecords: 0,
    omittedRecords: 0,
    observedBytes: 0,
    maxRecords: 16,
    maxLineBytes: 64 * 1024,
    error: undefined,
  };
  #pending = Buffer.alloc(0);
  #discardLine = false;
  #final;
  #fail(message) {
    this.summary.error ??= message;
  }
  #line(bytes) {
    const text = bytes.toString("utf8");
    if (!Buffer.from(text).equals(bytes)) {
      this.#fail("Invalid UTF-8 in vendor JSONL.");
      return;
    }
    if (!text.trim()) return;
    if (this.#final) this.#fail("Vendor JSONL continued after its final result.");
    let value;
    try {
      value = JSON.parse(text);
    } catch {
      this.#fail("Malformed vendor JSONL record.");
      return;
    }
    this.summary.observedRecords++;
    this.summary.records.push(value);
    if (this.summary.records.length > this.summary.maxRecords) {
      this.summary.records.shift();
      this.summary.omittedRecords++;
    }
    if (vendorEnvelope(value, "live-demo")) this.#final = value;
  }
  push(bytes) {
    this.summary.observedBytes += bytes.length;
    let offset = 0;
    while (offset < bytes.length) {
      const newline = bytes.indexOf(10, offset);
      const end = newline < 0 ? bytes.length : newline;
      const part = bytes.subarray(offset, end);
      if (!this.#discardLine) {
        if (this.#pending.length + part.length > this.summary.maxLineBytes) {
          this.#fail("Vendor JSONL record exceeded its byte limit.");
          this.#pending = Buffer.alloc(0);
          this.#discardLine = true;
        } else this.#pending = Buffer.concat([this.#pending, part]);
      }
      if (newline < 0) break;
      if (!this.#discardLine) this.#line(this.#pending);
      this.#pending = Buffer.alloc(0);
      this.#discardLine = false;
      offset = newline + 1;
    }
  }
  finish() {
    if (!this.#discardLine && this.#pending.length) this.#line(this.#pending);
    this.#pending = Buffer.alloc(0);
    if (!this.#final) this.#fail("Vendor JSONL omitted a supported final result.");
    return this.summary.error ? undefined : this.#final;
  }
}
