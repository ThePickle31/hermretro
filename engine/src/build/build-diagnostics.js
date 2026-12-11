import path from "node:path";
import { resolveOutputWithinRoot, samePlatformPath } from "./build-paths.js";
import { mkdir, lstat, realpath, writeFile, rename, rm } from "node:fs/promises";
import { deprecatedEventGuidance, unavailableEventMessage, unknownEventMessage } from "../events/event-definitions.js";
const SUCCESS_STDOUT_TAIL_LINES = 20;
const BUILD_LOG_DIRECTORY = path.join("build", "logs");
export function readCommandFailure(error) {
  if (!(error instanceof Error)) {
    return { exitCode: null, stdout: "", stderr: String(error), compilerStderr: "" };
  }
  const processError = error;
  const compilerStderr = withoutNodeDeprecationNotice(processError.stderr?.toString() ?? "");
  return {
    exitCode: typeof processError.code === "number" ? processError.code : null,
    stdout: processError.stdout?.toString() ?? "",
    stderr: compilerStderr || processError.message,
    compilerStderr,
  };
}
// GB Studio's warning for an event it has no definition for (compileEntityEvents.ts): it drops the event and still
// writes the ROM.
const GB_STUDIO_UNKNOWN_EVENT = /^No compiler for command "([^"]*)"\. Are you missing a plugin\? /;
export function droppedGbStudioEvent(builder, stdout, stderr) {
  return (
    builder === "gb-studio-cli" &&
    `${stdout}\n${stderr}`.split(/\r?\n/).some((line) => GB_STUDIO_UNKNOWN_EVENT.test(line.trim()))
  );
}
// What GB Studio's build worker prints when a build stops (buildWorker.ts): this, then the error and its stack.
const GB_STUDIO_BUILD_FAILURE = /^buildTask process terminated with error: /gm;
// GB Studio's error for an event whose compile threw (compileEntityEvents.ts): the cause, then where as JSON. Every
// event around it wraps it again with the wrapped error as the cause, and each one is also printed on its own.
const GB_STUDIO_EVENT_COMPILE_FAILURE =
  /^(?:Error: )?Compiling "([^"]+)" failed with error "([\s\S]*)"\. (\{(?:"\w+":"(?:[^"\\]|\\.)*",?)*\})$/;
const GB_STUDIO_EVENT_COMPILE_LINE = /\bCompiling "[^"]+" failed with error "/;
// Read from the worker's last failure record as a whole: a cause can span lines.
function failedGbStudioEventCompile(stderr) {
  const text = stderr.replace(/\r\n/g, "\n");
  const record = [...text.matchAll(GB_STUDIO_BUILD_FAILURE)].at(-1);
  if (!record) return undefined;
  let failure;
  let match = GB_STUDIO_EVENT_COMPILE_FAILURE.exec(
    text
      .slice(record.index + record[0].length)
      .split(/\n\s+at /)[0]
      .trimEnd(),
  );
  for (; match; match = GB_STUDIO_EVENT_COMPILE_FAILURE.exec(match[2]))
    failure = { event: match[1], cause: match[2], location: match[3] };
  return failure;
}
const GB_STUDIO_DEPRECATION =
  /^"([^"]+)" is deprecated and will be removed in a future release\.(?: Use "([^"]+)" instead\.)?.*\(([A-Z][A-Z0-9_]*)\)$/;
export function withoutNodeDeprecationNotice(text) {
  const kept = [];
  let notice = false;
  for (const line of text.split("\n")) {
    if (/^(?:\(node:\d+\)\s+)?\[DEP0190\]\s+DeprecationWarning:/.test(line.trim())) notice = true;
    else if (!(
      notice && /^\(Use `node --trace-deprecation \.\.\.` to show where the warning was created\)$/.test(line.trim())
    )) {
      notice = false;
      kept.push(line);
    }
  }
  return kept.join("\n");
}
export function successfulBuildOutput(stdout, stderr, logged) {
  const lines = stdout.replace(/\r?\n$/, "").split(/\r?\n/);
  const omitted = logged ? lines.length - SUCCESS_STDOUT_TAIL_LINES : 0;
  return {
    stdout: omitted > 0 ? `${lines.slice(omitted).join("\n")}\n` : stdout,
    ...(omitted > 0 ? { stdoutOmittedLines: omitted } : {}),
    stderr: stderr
      .split("\n")
      .filter((line) => !GB_STUDIO_DEPRECATION.test(line.trim()))
      .join("\n"),
  };
}
export async function writeBuildLog(root, outputPath, { command, args, exitCode, stdout, stderr, stopped = [] }) {
  const text = [
    `$ ${[command, ...args].join(" ")}`,
    `exit code: ${exitCode ?? "none"}`,
    ...stopped.map((diagnostic) => `stopped: ${diagnostic.message}`),
    "",
    "[stdout]",
    stdout,
    "[stderr]",
    stderr,
  ].join("\n");
  let logPath;
  let staged;
  try {
    const directory = await resolveOutputWithinRoot(root, BUILD_LOG_DIRECTORY);
    await mkdir(directory, { recursive: true });
    const metadata = await lstat(directory);
    if (
      metadata.isSymbolicLink() ||
      !metadata.isDirectory() ||
      !samePlatformPath(await realpath(directory), directory)
    ) {
      throw new Error(`the log folder must be a real project-local directory: ${directory}`);
    }
    logPath = path.join(directory, `${path.basename(outputPath)}.log`);
    staged = `${logPath}.${process.pid}-${Date.now()}.tmp`;
    await writeFile(staged, text, { flag: "wx", mode: 0o644 });
    await rename(staged, logPath);
    return { logPath };
  } catch (error) {
    if (staged) await rm(staged, { force: true }).catch(() => {});
    return {
      logError: `The build log could not be written${logPath ? ` to ${logPath}` : ""}: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}
const PROJECT_SOURCE_LOCATION =
  /(?:^|[\s'"(])((?:project|assets|plugins)[/\\][^\r\n'"()]*?\.(?:gbsres|png|c|h|s|js|ts))(?:[:(](\d+))?/i;
const COMPILER_ERROR =
  /\b(?:fatal error|error(?:\s+\d+)?\s*[:#]|undefined symbol|unresolved symbol|syntax error)(?:\s|$)/i;
const C_COMPILER_ERROR =
  /\b(?:fatal error|error(?:\s+\d+)?\s*[:#]|undefined (?:symbol|global)|unresolved symbol|syntax error)(?:\s|$)/i;
const C_SOURCE_LOCATION = /(?:^|[\s'"(])((?:src|assets)[/\\][^\r\n'"():]*?\.(?:c|h|s|inc))(?:[:(](\d+))?/i;
/** What stopped a build early, the cancel or the time limit and then the output limit, as diagnostics. */
export function stopDiagnostics({ cancelled, timedOut, outputLimit, cProject }) {
  const stops = [];
  if (cancelled)
    stops.push({
      severity: "error",
      code: "BUILD_CANCELLED",
      message: "The build was cancelled.",
      suggestedAction: "The cancelled attempt cannot authenticate new debug artifacts. Rerun the build when ready.",
    });
  else if (timedOut)
    stops.push({
      severity: "error",
      code: "BUILD_TIMEOUT",
      message: "The compiler exceeded the requested time limit.",
      suggestedAction:
        "Inspect the retained compiler output, fix any reported source error, then retry with a bounded larger timeoutMs if needed.",
    });
  if (outputLimit)
    stops.push({
      severity: "error",
      code: "BUILD_OUTPUT_LIMIT",
      message: cProject
        ? "The compilers' output passed the build's 8 MiB limit, counted across every command; it was cut there and the build stopped."
        : "Compiler output exceeded its 8 MiB per-stream limit and was truncated.",
      suggestedAction:
        "Inspect the retained output prefix and fix a repeatedly emitted compiler error or overly verbose project plugin before retrying.",
    });
  return stops;
}
export function summarizeBuildDiagnostics(input) {
  const maximum = 16;
  const errors = [];
  const others = [];
  const seen = new Set();
  let diagnosticsTruncated = false;
  const add = (diagnostic) => {
    const message = diagnostic.message.trim().slice(0, 500);
    const key = `${diagnostic.code}\0${message}`;
    if (seen.has(key)) return;
    seen.add(key);
    const kept = diagnostic.severity === "error" ? errors : others;
    if (kept.length === maximum) {
      diagnosticsTruncated = true;
      return;
    }
    kept.push({ ...diagnostic, message });
  };
  const authoring = input.authoring ?? [];
  for (const diagnostic of [...stopDiagnostics(input), ...(input.cProject ? authoring : [])]) add(diagnostic);
  const authoredDeprecations = new Set(
    authoring.filter((diagnostic) => diagnostic.code === "DEPRECATED_EVENT").map((diagnostic) => diagnostic.event),
  );
  // That event once, with its replacement when GB Studio deprecates it (standing for its deprecation warning).
  const compileFailure =
    input.builder === "gb-studio-cli" && !input.success ? failedGbStudioEventCompile(input.stderr) : undefined;
  const failureGuidance = compileFailure && deprecatedEventGuidance(compileFailure.event);
  const guidedEvent = failureGuidance ? compileFailure.event : undefined;
  const failureLines = new Set(compileFailure ? compileFailure.cause.split("\n").map((line) => line.trim()) : []);
  if (compileFailure) {
    const { event, cause, location } = compileFailure;
    add({
      severity: "error",
      code: "SCRIPT_EVENT_COMPILE_FAILED",
      message: `Compiling "${event}" failed with error "${cause}". ${location}`,
      event,
      suggestedAction:
        unavailableEventMessage(event, "The project") ??
        `GB Studio stopped on ${event}: ${cause.replace(/\.$/, "")}. Fix that event in the script the message names (event_describe gives its args), then rebuild.${failureGuidance ? ` ${event} is deprecated: ${failureGuidance}` : ""}`,
    });
  }
  for (const raw of `${input.stderr}\n${input.stdout}`.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const deprecated = GB_STUDIO_DEPRECATION.exec(line);
    if (deprecated) {
      const [, helper, replacement, event] = deprecated;
      if (authoredDeprecations.has(event) || event === guidedEvent) continue;
      add({
        severity: "warning",
        code: "DEPRECATED_EVENT",
        message: line,
        event,
        suggestedAction: `The ROM is fine. GB Studio compiles ${event} with ${helper}, which a future release removes${replacement ? ` for ${replacement}` : ""}: replace this project's ${event} events with a current event.`,
      });
      continue;
    }
    const unknownEvent = input.builder === "gb-studio-cli" ? GB_STUDIO_UNKNOWN_EVENT.exec(line) : null;
    if (unknownEvent) {
      add({
        severity: "error",
        code: "UNKNOWN_EVENT_COMMAND",
        message: line,
        event: unknownEvent[1],
        suggestedAction: `${unknownEventMessage(unknownEvent[1], "The project")} The ROM was built without it: replace it with a real event and rebuild.`,
      });
      continue;
    }
    if (compileFailure && (GB_STUDIO_EVENT_COMPILE_LINE.test(line) || failureLines.has(line))) continue;
    let code;
    let suggestedAction = "";
    if (/compiler process cleanup could not be confirmed/i.test(line)) {
      code = "BUILD_CLEANUP_UNCONFIRMED";
      suggestedAction =
        "Inspect the reported compiler process before starting another build. No successful build or debug receipt is claimed.";
    } else if (/source changed.*build|source.*identity.*changed|source-debug build provenance/i.test(line)) {
      code = "SOURCE_CHANGED_DURING_BUILD";
      suggestedAction =
        "Finish or pause external edits, then rebuild with captureDebugArtifacts:true. Do not use these sidecars for source-aware debugging.";
    } else if (
      /same-build|debug artifact|linker \.noi|globals\.i/i.test(line) &&
      /unavailable|missing|requires|must|mismatch|does not match|invalid|malformed|outside|refuses/i.test(line)
    ) {
      code = "DEBUG_ARTIFACTS_UNAVAILABLE";
      suggestedAction =
        "Run the supported official game compiler CLI with captureDebugArtifacts:true again. ROM-only play does not require source-debug artifacts.";
    } else if (
      /(?:missing|cannot find|could not find|not found|ENOENT|no such file).*(?:asset|background|sprite|font|music|sound|\.png|\.gbsres)|(?:asset|background|sprite|font|music|sound).*(?:missing|not found)/i.test(
        line,
      )
    ) {
      code = "MISSING_AUTHORED_RESOURCE";
      suggestedAction =
        "Use project_inventory or world_dependencies to find the referenced resource, then restore its source file or fix the authored reference.";
    } else if (
      /too many.*(?:tile|sprite)|(?:tile|sprite).*(?:budget|limit|maximum).*exceed|exceed.*(?:tile|sprite).*(?:budget|limit|maximum)/i.test(
        line,
      )
    ) {
      code = "GRAPHICS_BUDGET_EXCEEDED";
      suggestedAction =
        "Run graphics_analyze_scene for the affected scene and reduce the reported background, sprite, palette, or OAM usage.";
    } else if (
      /too many.*variables|(?:VM_HEAP_SIZE|MAX_GLOBAL_VARS).*(?:exceed|error|too|unable)|not enough.*(?:variable|heap)/i.test(
        line,
      )
    ) {
      code = "VARIABLE_BUDGET_EXCEEDED";
      suggestedAction =
        "Inspect authored variable references and shared scripts; reuse or remove unnecessary variables before rebuilding.";
    } else if (
      /(?:ROM|bank|area|region).*(?:overflow|does not fit|out of space)|(?:overflow|not enough space).*(?:ROM|bank|area)/i.test(
        line,
      )
    ) {
      code = "ROM_CAPACITY_EXCEEDED";
      suggestedAction =
        "Inspect the named linker bank or generated resource and reduce its data size, or choose a supported larger cartridge setting.";
    } else if (/error in scene\s+['"]/i.test(line)) {
      code = "SCENE_COMPILATION_FAILED";
      suggestedAction =
        "Find the exact scene symbol in project_inventory and inspect its actors, triggers, and authored event references with world_dependencies.";
    } else if ((input.cProject ? C_COMPILER_ERROR : COMPILER_ERROR).test(line)) {
      code = "COMPILER_ERROR";
      suggestedAction =
        "Inspect the named source or generated symbol and the surrounding retained compiler output; correct the authored event, asset, or project plugin, then rebuild.";
    }
    if (!code) continue;
    const location = (input.cProject ? C_SOURCE_LOCATION : PROJECT_SOURCE_LOCATION).exec(line);
    const resourcePath = location?.[1]?.replaceAll("\\", "/");
    const lineNumber = location?.[2] ? Number(location[2]) : undefined;
    if (input.cProject && code === "COMPILER_ERROR") {
      suggestedAction =
        lineNumber === undefined
          ? "Find the source the retained compiler output names for this symbol or file, fix it, then rebuild."
          : "Fix the named source file at that line (the retained compiler output has the rest), then rebuild.";
    }
    add({
      severity: input.success ? "warning" : "error",
      code,
      message: line,
      suggestedAction,
      ...(resourcePath && resourcePath.length <= 1024
        ? {
            resourcePath,
            ...(lineNumber !== undefined && Number.isSafeInteger(lineNumber) && lineNumber > 0
              ? { line: lineNumber }
              : {}),
          }
        : {}),
    });
  }
  for (const diagnostic of input.cProject ? [] : authoring) {
    if (!(diagnostic.code === "DEPRECATED_EVENT" && diagnostic.event === guidedEvent)) add(diagnostic);
  }
  if (!input.success && errors.length === 0) {
    add({
      severity: "error",
      code: "BUILD_FAILED",
      message:
        input.exitCode === 0
          ? "The compiler did not produce a valid requested ROM or required debug artifacts."
          : `The compiler failed${input.exitCode === null ? "" : ` with exit code ${input.exitCode}`}.`,
      suggestedAction:
        "Read the retained stdout/stderr, run toolchain_doctor, and fix the first reported error before rebuilding.",
    });
  }
  const diagnostics = [...errors, ...others];
  return {
    diagnostics: diagnostics.slice(0, maximum),
    diagnosticsTruncated: diagnosticsTruncated || diagnostics.length > maximum,
  };
}
