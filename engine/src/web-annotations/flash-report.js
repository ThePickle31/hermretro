/// <reference lib="dom" />
import { copyFlashFailureDetails } from "./flash-diagnostics.js";
/** Only diagnostic identifiers and measured boundaries enter the copied report. */
export function errorReport(snapshot, readFailed, sourceRevision, statusErrorCode, pending) {
  // A lost reply may leave another operation's snapshot: never attach its closure or ROM to the new request.
  const rejectedBeforeDispatch =
    statusErrorCode === "PREVIEW_STORAGE_UNAVAILABLE" || statusErrorCode === "PREVIEW_REQUEST_REJECTED";
  const latestOperation =
    !rejectedBeforeDispatch && (!pending || snapshot?.operation?.requestId === pending.requestId)
      ? snapshot?.operation
      : undefined;
  // As the displayed error's precedence: a current discovery failure never inherits a previous flash's evidence.
  const discovery =
    !rejectedBeforeDispatch &&
    !pending &&
    !!snapshot?.discoveryError &&
    latestOperation?.state !== "running" &&
    latestOperation?.state !== "unresolved" &&
    latestOperation?.cartridgeWrite !== "outcome-unverified";
  const operation = discovery ? snapshot?.discoveryError?.operation : latestOperation;
  // A disconnected preview is no evidence of a device operation; recovery stays while a request or uncertainty exists.
  const previewConnection =
    statusErrorCode === "PREVIEW_CONNECTION_LOST" &&
    !pending &&
    !snapshot?.operation &&
    !snapshot?.discoveryError?.operation &&
    !snapshot?.blocked &&
    !snapshot?.requestedOperationUnknown;
  const code = (value) => (typeof value === "string" && /^[a-zA-Z0-9_.:-]{1,128}$/u.test(value) ? value : undefined);
  const hash = (value) => (typeof value === "string" && /^[a-f0-9]{64}$/u.test(value) ? value : undefined);
  const object = (value) => !!value && typeof value === "object" && !Array.isArray(value);
  const boundary = (value) =>
    object(value)
      ? {
          ...(value.code === null || Number.isInteger(value.code) ? { code: value.code } : {}),
          ...(value.signal === null || code(value.signal) ? { signal: value.signal } : {}),
        }
      : undefined;
  const commands = (Array.isArray(operation?.diagnostics?.commands) ? operation.diagnostics.commands : [])
    .slice(0, 16)
    .filter(object)
    .map((command) => {
      const failureDetails = copyFlashFailureDetails(command.failureDetails);
      return {
        command: code(command.command),
        vendorCliVersion: code(command.version),
        target: code(command.target),
        ...(Number.isInteger(command.pid) ? { pid: command.pid } : {}),
        exit: boundary(command.exit),
        close: boundary(command.close),
        vendorCode: code(command.vendorCode),
        ...(typeof command.outputComplete === "boolean" ? { outputComplete: command.outputComplete } : {}),
        ...(failureDetails ? { failureDetails } : {}),
      };
    });
  return {
    schemaVersion: 1,
    source: "hermretro-engine",
    statusReadFailed: readFailed && !rejectedBeforeDispatch && statusErrorCode !== "PREVIEW_RECOVERY_UNAVAILABLE",
    statusErrorCode: code(statusErrorCode),
    subject: previewConnection
      ? "preview-connection"
      : rejectedBeforeDispatch
        ? "request-not-dispatched"
        : discovery
          ? "discovery"
          : "operation",
    operationId: code(operation?.operationId),
    requestId: code(pending?.requestId ?? (!discovery ? latestOperation?.requestId : undefined)),
    requestScope: discovery || previewConnection ? undefined : "preview",
    command:
      code(operation?.command) ?? (pending ? (pending.action === "flash" ? "flash" : "list_devices") : undefined),
    recordedState: code(operation?.state),
    stage: code(operation?.stage),
    errorCode: code(discovery ? snapshot?.discoveryError?.code : latestOperation?.error?.code),
    processCompletion: previewConnection
      ? undefined
      : rejectedBeforeDispatch
        ? "not-started"
        : (code(operation?.diagnostics?.processCompletion) ?? "unconfirmed"),
    cartridgeWrite: previewConnection
      ? undefined
      : rejectedBeforeDispatch
        ? "not-dispatched"
        : (code(operation?.cartridgeWrite) ?? "unknown"),
    rom: { sha256: discovery ? undefined : hash(latestOperation?.romSha256) },
    currentPreview: {
      sha256: hash(snapshot?.rom.sha256),
      ...(Number.isSafeInteger(snapshot?.rom.sizeBytes) ? { sizeBytes: snapshot.rom.sizeBytes } : {}),
      sourceRevision:
        typeof sourceRevision === "string" && /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/u.test(sourceRevision)
          ? sourceRevision
          : undefined,
    },
    commands,
  };
}
