// The vendor tool's answers: its JSON envelope, and the lifecycle of one run, from its start to its last line.
import { isObject } from "../shared/values.js";
import { ChromaticDeviceError, chromaticErrorMessage, vendorRecovery } from "./chromatic-errors.js";
import { canonical } from "./chromatic-values.js";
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
/** What one vendor run came to, read from its process result: the vendor's answer, or the error it is reported as. It
 * keeps on `command` what it learns (the process, its answer, whether it started, an elevated run's closure). */
export function readVendorResult(result, { command, args, lifecycle, operation, platform }) {
  command.process = result;
  // Node reports failed spawn with error + close, without spawn or exit.
  // An error after a spawned child must never qualify for this exception.
  if (
    result.error &&
    result.close &&
    result.pid === undefined &&
    !result.spawn &&
    !result.exit &&
    !command.events.some((event) => event.type === "spawn" || event.type === "exit" || event.pid !== undefined)
  ) {
    command.processStart = "not-started";
  }
  let parsed;
  try {
    parsed = lifecycle ? lifecycle.finish() : JSON.parse(result.stdout.text);
    if (lifecycle?.summary.error) command.jsonError = lifecycle.summary.error;
    if (isObject(parsed)) {
      if (result.elevation?.method === "windows-run-as") command.elevationResponse = parsed;
      else command.vendor = parsed;
    }
  } catch (error) {
    command.jsonError = error instanceof Error ? error.message : String(error);
  }
  if (result.elevation?.method === "windows-run-as" && result.error && !result.spawn && !result.pid && result.close) {
    command.elevatedClosure = "not-started"; // The OS broker itself failed to spawn.
  }
  const complete = ["stdout", "stderr"].every((name) => {
    const stream = result[name];
    const raw = command.rawOutput[name];
    return (
      !stream.error && stream.endObserved && stream.closeObserved && raw.complete && raw.observedBytes === stream.bytes
    );
  });
  if (!complete || result.observationErrors.length)
    throw new ChromaticDeviceError(
      "CHROMATIC_CAPTURE_INCOMPLETE",
      "The original process result or output retention is incomplete. Any dispatched device change remains unverified; no retry was run.",
    );
  if (lifecycle && (lifecycle.summary.error || lifecycle.summary.observedBytes !== result.stdout.bytes)) {
    throw new ChromaticDeviceError(
      "CHROMATIC_RESPONSE_UNSUPPORTED",
      lifecycle.summary.error ?? "Vendor JSONL byte capture is incomplete. The original run was not repeated.",
    );
  }
  if (result.elevation?.method === "windows-run-as") {
    const binding = result.elevation;
    if (
      !isObject(parsed) ||
      parsed.schemaVersion !== 1 ||
      parsed.source !== "codex-chromatic-uac" ||
      binding.operationId !== operation.operationId ||
      parsed.operationId !== operation.operationId ||
      args[0] !== "install-drivers" ||
      !/^[a-f0-9]{64}$/u.test(binding.sha256 ?? "") ||
      parsed.executable !== binding.requestedExecutable ||
      parsed.sha256 !== binding.sha256 ||
      canonical(parsed.args) !== canonical(binding.requestedArgs) ||
      parsed.vendorStdout !== "unobserved" ||
      parsed.vendorStderr !== "unobserved" ||
      parsed.handlesDisposed !== true ||
      parsed.disposalError !== undefined ||
      result.stdout.truncated ||
      !result.stdout.utf8Valid
    ) {
      throw new ChromaticDeviceError(
        "CHROMATIC_ELEVATION_UNRESOLVED",
        "The OS elevation result is missing or inconsistent. The vendor process remains unresolved; preserve this operation and do not retry.",
      );
    }
    const beforeRequest = parsed.phase === "verify" && parsed.launchAttempted === false;
    const dismissed =
      parsed.phase === "request" &&
      parsed.launchAttempted === true &&
      isObject(parsed.error) &&
      parsed.error.nativeErrorCode === 1223;
    if (
      (beforeRequest || dismissed) &&
      isObject(parsed.error) &&
      !Object.hasOwn(parsed, "vendorPid") &&
      !Object.hasOwn(parsed, "vendorExitCode")
    ) {
      command.elevatedClosure = "not-started";
      throw new ChromaticDeviceError(
        dismissed ? "CHROMATIC_ELEVATION_CANCELLED" : "CHROMATIC_ELEVATION_REFUSED",
        dismissed
          ? "Windows administrator consent was cancelled. No driver command started."
          : "The bundled driver command failed validation before Windows consent. No driver command started.",
      );
    }
    if (
      parsed.phase !== "closed" ||
      parsed.launchAttempted !== true ||
      parsed.error !== undefined ||
      !Number.isSafeInteger(parsed.vendorPid) ||
      Number(parsed.vendorPid) <= 0 ||
      !Number.isSafeInteger(parsed.vendorExitCode) ||
      typeof parsed.startObservedAt !== "string" ||
      !Number.isFinite(Date.parse(parsed.startObservedAt)) ||
      typeof parsed.exitObservedAt !== "string" ||
      !Number.isFinite(Date.parse(parsed.exitObservedAt)) ||
      Date.parse(parsed.exitObservedAt) < Date.parse(parsed.startObservedAt)
    ) {
      throw new ChromaticDeviceError(
        "CHROMATIC_ELEVATION_UNRESOLVED",
        "Windows did not return a complete observed vendor exit. Keep the original operation; do not infer completion from the broker closing.",
      );
    }
    command.elevatedClosure = "vendor-exit-observed";
    if (
      parsed.vendorExitCode !== 0 ||
      result.error ||
      !result.spawn ||
      !result.pid ||
      !result.exit ||
      result.exit.code !== 0 ||
      result.exit.signal !== null ||
      result.close.code !== 0 ||
      result.close.signal !== null
    ) {
      throw new ChromaticDeviceError(
        "CHROMATIC_VENDOR_FAILED",
        "The elevated driver command or its OS broker failed. Its observed exit is retained; vendor console output is unavailable and no retry was run.",
      );
    }
    return parsed;
  }
  // A complete vendor rejection can have a nonzero exit. Preserve its useful
  // cause without changing cartridgeWrite or treating process close as no-write proof.
  if (
    !result.error &&
    result.spawn &&
    result.pid &&
    result.exit &&
    result.close &&
    result.exit.signal === null &&
    result.close.signal === null &&
    Number.isInteger(result.exit.code) &&
    result.exit.code === result.close.code &&
    (lifecycle || (!result.stdout.truncated && result.stdout.utf8Valid)) &&
    vendorEnvelope(parsed, args[0]) &&
    !parsed.ok
  ) {
    const error = parsed.error;
    const vendorCode =
      typeof error.code === "string" && /^[a-zA-Z0-9_.-]{1,128}$/u.test(error.code) ? error.code : undefined;
    const recovery = vendorRecovery(error, args[0], platform);
    throw new ChromaticDeviceError(
      result.exit.code === 0 ? "CHROMATIC_VENDOR_ERROR" : "CHROMATIC_VENDOR_FAILED",
      recovery?.message ?? chromaticErrorMessage(error),
      {
        commandIndex: operation.commands.length - 1,
        ...(vendorCode ? { vendorCode } : {}),
        ...(recovery ? { recovery } : {}),
      },
    );
  }
  if (
    result.error ||
    !result.spawn ||
    !result.pid ||
    !result.exit ||
    result.exit.code !== 0 ||
    result.exit.signal !== null ||
    result.close.code !== 0 ||
    result.close.signal !== null
  ) {
    throw new ChromaticDeviceError(
      "CHROMATIC_VENDOR_FAILED",
      "The original vendor command did not complete successfully. Its output, errors and process boundaries are retained; no retry or reset was run.",
      { commandIndex: operation.commands.length - 1 },
    );
  }
  if (!lifecycle && (result.stdout.truncated || !result.stdout.utf8Valid))
    throw new ChromaticDeviceError(
      "CHROMATIC_RESPONSE_UNVERIFIED",
      "The vendor process closed, but its response exceeds the parse bound or is not valid UTF-8. Raw output is retained separately; a dispatched cartridge write is not known to be untouched.",
    );
  if (!vendorEnvelope(parsed, args[0]))
    throw new ChromaticDeviceError(
      "CHROMATIC_RESPONSE_UNSUPPORTED",
      "The vendor response did not match the supported JSON envelope. The original output is retained; no follow-up command was run.",
    );
  if (!parsed.ok) {
    const error = parsed.error;
    throw new ChromaticDeviceError("CHROMATIC_VENDOR_ERROR", chromaticErrorMessage(error), {
      commandIndex: operation.commands.length - 1,
    });
  }
  return parsed;
}
