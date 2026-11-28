// Running GB Studio's compiler: its process group, its output within bounds, and stopping it, all of it, on a timeout
// or a cancellation.
import { promisify } from "node:util";
import { execFile, spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { readPlatformEnvironmentVariable } from "../platform.js";
import { realpath, lstat } from "node:fs/promises";
import path from "node:path";
import { samePlatformPath } from "./build-paths.js";
const execFileAsync = promisify(execFile);
function processRunning(child) {
  return child.pid !== undefined && child.exitCode === null && child.signalCode === null;
}
async function waitForProcessExit(child, timeoutMs) {
  if (!processRunning(child)) return true;
  return new Promise((resolve) => {
    const finish = (exited) => {
      clearTimeout(timer);
      child.off("exit", exitedListener);
      resolve(exited);
    };
    const exitedListener = () => finish(true);
    const timer = setTimeout(() => finish(!processRunning(child)), timeoutMs);
    child.once("exit", exitedListener);
    if (!processRunning(child)) finish(true);
  });
}
function processGroupExists(pid) {
  try {
    process.kill(-pid, 0);
    return true;
  } catch (error) {
    return !(error instanceof Error && "code" in error && error.code === "ESRCH");
  }
}
async function waitForProcessGroupExit(pid, timeoutMs) {
  const deadline = performance.now() + timeoutMs;
  while (processGroupExists(pid)) {
    if (performance.now() >= deadline) return false;
    await delay(25);
  }
  return true;
}
/** Terminate only the compiler process group/tree created for this invocation. */
async function terminateBuildCommand(child, environment) {
  const pid = child.pid;
  if (pid === undefined) return undefined;
  if (process.platform !== "win32") {
    try {
      process.kill(-pid, "SIGTERM");
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ESRCH") return undefined;
      child.kill("SIGTERM");
    }
    if (!(await waitForProcessGroupExit(pid, 750))) {
      try {
        process.kill(-pid, "SIGKILL");
      } catch {
        // The group may have exited already; the wait below is what says whether it did.
      }
      if (!(await waitForProcessGroupExit(pid, 1_000))) {
        return `Compiler process cleanup could not be confirmed for process group ${pid}.`;
      }
    }
    if (!(await waitForProcessExit(child, 1_000)))
      return `Compiler process cleanup could not be confirmed for process ${pid}.`;
    return undefined;
  }
  // Windows has no negative-PID process groups. Use the trusted OS executable,
  // before killing the parent, so taskkill can still enumerate its descendants.
  let treeTerminated = false;
  try {
    const systemRoot = readPlatformEnvironmentVariable(environment, "SystemRoot", "win32");
    if (!systemRoot) throw new Error("No trusted Windows SystemRoot is available");
    const canonicalRoot = await realpath(systemRoot);
    const taskkill = path.join(canonicalRoot, "System32", "taskkill.exe");
    const metadata = await lstat(taskkill);
    if (!metadata.isFile() || metadata.isSymbolicLink() || !samePlatformPath(taskkill, await realpath(taskkill))) {
      throw new Error("The Windows process-tree terminator is not a real system executable");
    }
    await execFileAsync(taskkill, ["/PID", String(pid), "/T", "/F"], {
      cwd: canonicalRoot,
      env: environment,
      windowsHide: true,
      encoding: "utf8",
      timeout: 5_000,
      maxBuffer: 64 * 1024,
    });
    treeTerminated = true;
  } catch {
    if (processRunning(child)) child.kill("SIGKILL");
  }
  const exited = await waitForProcessExit(child, 1_000);
  return treeTerminated && exited
    ? undefined
    : `Compiler process cleanup could not be confirmed for Windows process tree ${pid}.`;
}
export async function runBuildCommand(command, args, options) {
  if (options.signal?.aborted) {
    throw Object.assign(new Error("The build was cancelled before the compiler started."), {
      name: "AbortError",
      code: "ABORT_ERR",
      stdout: "",
      stderr: "",
      buildCancelled: true,
    });
  }
  if (options.evidence) options.evidence.startedAt = new Date().toISOString();
  // With `started`, the compiler waits on its standard input until `started` has seen its process id and returned.
  const gated = options.started !== undefined && process.platform !== "win32";
  const child = gated
    ? spawn("/bin/sh", ["-c", 'read -r go && [ "$go" = go ] && exec "$0" "$@"', command, ...args], {
        cwd: options.cwd,
        env: options.environment,
        detached: true,
        stdio: ["pipe", "pipe", "pipe"],
      })
    : spawn(command, args, {
        cwd: options.cwd,
        env: options.environment,
        windowsHide: true,
        detached: process.platform !== "win32",
        stdio: ["ignore", "pipe", "pipe"],
      });
  const evidence = options.evidence;
  if (evidence) {
    if (child.pid !== undefined) evidence.pid = child.pid;
    child.once("spawn", () => {
      evidence.spawnedAt = new Date().toISOString();
    });
    child.once("exit", (code, signal) => {
      evidence.exit = { at: new Date().toISOString(), code, signal };
    });
  }
  let reason;
  let stopping;
  const maximum = 8 * 1024 * 1024;
  const stdout = [];
  const stderr = [];
  let stdoutBytes = 0;
  let stderrBytes = 0;
  let outputLimitReached = false;
  let processError;
  let executionSettled = false;
  let closed = false;
  let forcedSettlement = false;
  let resolveClosed;
  const childClosed = new Promise((resolve) => {
    resolveClosed = resolve;
  });
  let resolveExecution;
  let rejectExecution;
  const execution = new Promise((resolve, reject) => {
    resolveExecution = resolve;
    rejectExecution = reject;
  });
  const finishExecution = (exitCode, signal, warning) => {
    if (executionSettled) return;
    executionSettled = true;
    const output = { stdout: Buffer.concat(stdout).toString("utf8"), stderr: Buffer.concat(stderr).toString("utf8") };
    if (!warning && !processError && exitCode === 0 && signal === null) {
      resolveExecution(output);
      return;
    }
    const failure =
      processError ??
      Object.assign(
        new Error(
          warning
            ? "The compiler did not complete its bounded shutdown."
            : `The compiler ${signal ? `was terminated by ${signal}` : `exited with status ${exitCode ?? "unknown"}`}.`,
        ),
        { code: exitCode ?? undefined },
      );
    Object.assign(failure, output, warning ? { buildCleanupWarning: warning } : {});
    rejectExecution(failure);
  };
  const terminate = () =>
    terminateBuildCommand(child, options.environment).catch(
      (error) =>
        `Compiler process cleanup could not be confirmed for process ${child.pid ?? "unknown"}: ${error instanceof Error ? error.message.slice(0, 200) : "termination failed"}.`,
    );
  const stop = (requested) => {
    reason ??= requested;
    stopping ??= (async () => {
      let warning = await terminate();
      // Descendants can inherit these pipes after escaping the process group.
      // Never let a missing ChildProcess 'close' event defeat the time limit.
      if (!closed) await Promise.race([childClosed, delay(100)]);
      if (!closed && !executionSettled) {
        warning ??= `Compiler process cleanup could not be confirmed for process ${child.pid ?? "unknown"}; inherited output pipes remained open.`;
        forcedSettlement = true;
        finishExecution(child.exitCode, child.signalCode, warning);
        child.stdout.destroy();
        child.stderr.destroy();
        child.unref();
      }
      return warning;
    })();
  };
  const collect = (stream, chunk) => {
    if (executionSettled) return;
    const used = stream === "stdout" ? stdoutBytes : stderrBytes;
    const remaining = Math.max(0, maximum - used);
    if (remaining > 0) (stream === "stdout" ? stdout : stderr).push(chunk.subarray(0, remaining));
    if (stream === "stdout") stdoutBytes += Math.min(chunk.length, remaining);
    else stderrBytes += Math.min(chunk.length, remaining);
    if (chunk.length > remaining && !outputLimitReached) {
      outputLimitReached = true;
      processError ??= Object.assign(new Error(`Compiler ${stream} exceeded its bounded output limit.`), {
        code: "ERR_CHILD_PROCESS_STDIO_MAXBUFFER",
      });
      stop("output-limit");
    }
  };
  const onStdout = (chunk) => collect("stdout", chunk);
  const onStderr = (chunk) => collect("stderr", chunk);
  const onError = (error) => {
    processError ??= error;
    if (evidence)
      evidence.error = {
        name: error.name,
        message: error.message,
        ...(error.code === undefined ? {} : { code: error.code }),
      };
  };
  const onClose = (exitCode, signal) => {
    closed = true;
    if (evidence) evidence.close = { at: new Date().toISOString(), code: exitCode, signal };
    resolveClosed();
    finishExecution(exitCode, signal);
  };
  child.stdout.on("data", onStdout);
  child.stderr.on("data", onStderr);
  child.on("error", onError);
  child.once("close", onClose);
  if (gated) {
    child.stdin.on("error", () => {});
    let go = false;
    try {
      if (child.pid !== undefined) {
        options.started(child.pid);
        go = true;
      }
    } catch (error) {
      processError ??= error instanceof Error ? error : new Error(String(error));
    }
    child.stdin.end(go ? "go\n" : "");
  }
  const cancel = () => stop("cancelled");
  const timer = setTimeout(() => stop("timeout"), options.timeoutMs);
  timer.unref();
  options.signal?.addEventListener("abort", cancel, { once: true });
  if (options.signal?.aborted) cancel();
  try {
    const result = await execution;
    if (reason === undefined) return result;
    throw Object.assign(
      new Error(
        reason === "cancelled" ? "The build was cancelled." : "The compiler exceeded the requested time limit.",
      ),
      result,
    );
  } catch (error) {
    const failure = error instanceof Error ? error : new Error(String(error));
    // Also clean up descendants after an unexpected CLI exit or output overflow.
    const warning = await (stopping ?? terminate());
    if (reason === "cancelled") failure.buildCancelled = true;
    if (reason === "timeout") failure.buildTimedOut = true;
    if (outputLimitReached) failure.buildOutputLimit = true;
    if (warning) failure.buildCleanupWarning = warning;
    if (evidence && warning) evidence.cleanupWarning = warning;
    throw failure;
  } finally {
    if (evidence) {
      evidence.stdoutBytes = stdoutBytes;
      evidence.stderrBytes = stderrBytes;
      evidence.outputTruncated = outputLimitReached;
      if (reason) evidence.stopReason = reason;
    }
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", cancel);
    child.stdout.off("data", onStdout);
    child.stderr.off("data", onStderr);
    if (forcedSettlement) {
      child.off("close", onClose);
      child.off("error", onError);
      // The unref'd process may still emit an error after cleanup was reported.
      child.on("error", () => {});
    }
  }
}
