// What a tool returns: its result as MCP content (structured, with a one-line summary of what it says), or its error
// as an MCP error result, with the fields that error carries.
import { RecordingAccessError } from "../recording/recording-maintenance.js";
import { PreviewInputError } from "../preview/web-preview-input.js";
import { PlaytestError } from "../emulator/playtest-errors.js";
import { ProjectTransactionError } from "../authoring/scene-batch-common.js";
import { EmulatorError, EmulatorTimelineError } from "../emulator/emulator-errors.js";
import { ChromaticDeviceError } from "../device/chromatic-errors.js";
function toRecord(value) {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value;
  }
  return { value };
}
export function formatToolResult(value) {
  const structuredContent = toRecord(value);
  const labels = [];
  const failed = structuredContent.success === false;
  const dryRun = structuredContent.dryRun === true;
  const headline = failed ? "Operation failed" : dryRun ? "Preview only; no changes applied" : "Completed";
  if (failed && typeof structuredContent.exitCode === "number") labels.push(`exit ${structuredContent.exitCode}`);
  if (structuredContent.cancelled === true) labels.push("cancelled");
  if (structuredContent.outputTruncated === true) labels.push("output truncated");
  if (structuredContent.diagnosticsTruncated === true) labels.push("diagnostics truncated");
  if (
    [structuredContent.truncated, structuredContent.truncation].some(
      (truncation) =>
        truncation === true ||
        (typeof truncation === "object" &&
          truncation !== null &&
          Object.values(truncation).some((field) => field === true)),
    )
  )
    labels.push("partial results");
  const coverage = toRecord(structuredContent.coverage);
  if (typeof coverage.complete === "boolean")
    labels.push(`dependency coverage ${coverage.complete ? "complete" : "incomplete"}`);
  const coveragePagination = toRecord(coverage.pagination);
  const coverageLimitations = toRecord(coveragePagination.limitations);
  const coverageEvidence = toRecord(coveragePagination.reviewedCustomEvents);
  if (
    typeof coverageLimitations.total === "number" &&
    typeof coverageLimitations.returned === "number" &&
    typeof coverageEvidence.total === "number" &&
    typeof coverageEvidence.returned === "number"
  ) {
    const total = coverageLimitations.total + coverageEvidence.total;
    if (total > 0)
      labels.push(`${coverageLimitations.returned + coverageEvidence.returned} of ${total} coverage diagnostics`);
  }
  if (typeof coveragePagination.nextCursor === "string") labels.push("more coverage; use coverageCursor");
  const health = toRecord(structuredContent.health);
  for (const [field, label] of [
    [health.errorCount, "project errors"],
    [health.warningCount, "project warnings"],
  ]) {
    if (typeof field === "number" && field > 0) labels.push(`${label}: ${field}`);
  }
  for (const key of ["warnings", "fitWarnings", "diagnostics"]) {
    const field = structuredContent[key];
    const total = key === "diagnostics" ? structuredContent.diagnosticCount : undefined;
    if (Array.isArray(field) && field.length > 0) {
      labels.push(`${key}: ${field.length}${typeof total === "number" && total > field.length ? ` of ${total}` : ""}`);
    }
  }
  if (typeof structuredContent.selected === "boolean")
    labels.push(structuredContent.selected ? "project selected" : "no project selected");
  if (typeof structuredContent.emulatorActive === "boolean")
    labels.push(structuredContent.emulatorActive ? "emulator active" : "emulator inactive");
  if (typeof structuredContent.ready === "boolean") {
    const basis = structuredContent.readinessBasis === "compatible-metadata" ? "metadata readiness" : "readiness";
    labels.push(`${basis}: ${structuredContent.ready ? "ready" : "not ready"}`);
  }
  if (typeof structuredContent.probesPassed === "boolean") {
    labels.push(`requested probes: ${structuredContent.probesPassed ? "passed" : "failed"}`);
  }
  if (Array.isArray(structuredContent.changedPaths)) {
    labels.push(`${dryRun ? "planned files" : "changed files"}: ${structuredContent.changedPaths.length}`);
  }
  const paged = typeof structuredContent.returned === "number" && typeof structuredContent.total === "number";
  if (paged) labels.push(`${structuredContent.returned} of ${structuredContent.total} records`);
  if (typeof structuredContent.nextCursor === "string") labels.push("more available; use nextCursor");
  if (typeof structuredContent.nextActionOffset === "number") labels.push("more actions; use nextActionOffset");
  if (Array.isArray(structuredContent.actions) && typeof structuredContent.actionCount === "number") {
    labels.push(`${structuredContent.actions.length} of ${structuredContent.actionCount} actions`);
  }
  for (const key of ["name", "projectName", "frame", "frameCount"]) {
    const field = structuredContent[key];
    if (typeof field === "string" || typeof field === "number") labels.push(`${key}: ${String(field).slice(0, 60)}`);
  }
  if (!paged)
    for (const key of ["scenes", "actors", "triggers", "assets", "palettes", "variables"]) {
      const field = structuredContent[key];
      if (Array.isArray(field) && field.length > 0) labels.push(`${key}: ${field.length}`);
    }
  const summary = `${headline}${labels.length > 0 ? ` (${labels.join("; ")})` : ""}.`;
  return {
    content: [{ type: "text", text: summary }],
    structuredContent,
  };
}
export function formatErrorResult(error) {
  const message = error instanceof Error ? error.message : String(error);
  const accessFailure =
    error instanceof RecordingAccessError
      ? error
      : error instanceof EmulatorError && error.cause instanceof RecordingAccessError
        ? error.cause
        : undefined;
  const code =
    error instanceof Error && "code" in error && typeof error.code === "string" ? error.code : "GB_STUDIO_TOOL_ERROR";
  const structuredContent = {
    error: message,
    code,
    ...(error instanceof ProjectTransactionError ? { recovery: error.recovery } : {}),
    ...(error instanceof PreviewInputError && error.commandId ? { commandId: error.commandId } : {}),
    ...(error instanceof ChromaticDeviceError && error.details ? { details: error.details } : {}),
    ...(accessFailure === undefined ? {} : { recordingAccessFailure: accessFailure.failure }),
    ...(error instanceof PlaytestError && error.recordingPath !== undefined
      ? { recordingPath: error.recordingPath }
      : {}),
    ...(error instanceof EmulatorError && error.execution !== undefined
      ? {
          execution: error.execution,
          imageDelivery: error.imageDelivery,
        }
      : {}),
    ...(error instanceof EmulatorError && error.cleanup !== undefined ? { cleanup: error.cleanup } : {}),
    ...(error instanceof EmulatorTimelineError
      ? {
          failedActionIndex: error.failedActionIndex,
          startFrame: error.startFrame,
          advancedFrames: error.advancedFrames,
          frame: error.frame,
          activeButtons: error.activeButtons,
        }
      : {}),
  };
  return {
    content: [{ type: "text", text: JSON.stringify(structuredContent) }],
    structuredContent,
    isError: true,
  };
}

/**
 * The server's result functions, each with the paths it must not show redacted: `toolResult` a value, `errorResult`
 * an error, and `safely` an action's outcome, whichever it is.
 */
export function createToolResults(redactPaths) {
  const toolResult = (value) => redactPaths(formatToolResult(value));
  const errorResult = (error) => redactPaths(formatErrorResult(error));
  async function safely(action) {
    try {
      return toolResult(await action());
    } catch (error) {
      return errorResult(error);
    }
  }
  return { toolResult, errorResult, safely };
}
