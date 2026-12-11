import { mkdir } from "node:fs/promises";
import path from "node:path";
import { sanitizeSubprocessEnvironment } from "../platform.js";
import { runBuildCommand } from "./build-command.js";
import { readCommandFailure } from "./build-diagnostics.js";
import { compileArguments } from "./c-game-settings.js";
import { readOutsideGame } from "./c-dependencies.js";
import { measurePlaced } from "./c-placed.js";

/** What every command of one C build may print in all, both streams together: one command's limit for one stream. */
export const C_OUTPUT_BUDGET_BYTES = 8 * 1024 * 1024;

export function compilerEnvironment(temporary) {
  const environment = sanitizeSubprocessEnvironment(process.env, process.platform, temporary, {
    preserveCertificateAuthority: true,
  });
  for (const key of Object.keys(environment)) if (key.toUpperCase() === "GBDKDIR") delete environment[key];
  return environment;
}

const unstarted = (reason) => ({ ok: false, exitCode: null, stdout: "", stderr: "", ...reason });

/** Runs lcc in the staged copy within one deadline and one output budget for every command; the outcome of each,
 * never a throw. */
function commandRunner(lcc, staging, deadline, signal) {
  const environment = compilerEnvironment(path.join(staging, "tmp"));
  const outputBudget = { bytes: C_OUTPUT_BUDGET_BYTES };
  return async (args) => {
    const timeoutMs = Math.ceil(deadline - performance.now());
    if (timeoutMs <= 0) return unstarted({ timedOut: true });
    try {
      const output = await runBuildCommand(lcc, args, { cwd: staging, timeoutMs, signal, environment, outputBudget });
      return { ok: true, exitCode: 0, ...output };
    } catch (error) {
      return {
        ok: false,
        ...readCommandFailure(error),
        cancelled: error.buildCancelled === true || signal?.aborted === true,
        timedOut: error.buildTimedOut === true,
        outputLimit: error.buildOutputLimit === true,
        cleanupWarning: error.buildCleanupWarning,
      };
    }
  };
}

const stopped = (outcome) => outcome.cancelled || outcome.timedOut || outcome.outputLimit;

/** Each source compiled, even after one fails, and what its compile read checked; then one link when all compiled, and
 * what the linked game places by address (`placed`). Stops at a cancel, the time limit, the output budget, or a file
 * read from outside the game (`outside`), keeping nothing that compile printed, which may quote that file. */
export async function compileAndLink({ lcc, roots, deadline, signal, sources, objects, linkArgs }) {
  const run = commandRunner(lcc, roots.staging, deadline, signal);
  const halted = () =>
    signal?.aborted ? { cancelled: true } : performance.now() >= deadline ? { timedOut: true } : undefined;
  await mkdir(path.join(roots.staging, "tmp"));
  const outcomes = [];
  for (const [index, source] of sources.entries()) {
    await mkdir(path.dirname(path.join(roots.staging, objects[index])), { recursive: true });
    const outcome = await run(compileArguments(source, objects[index]));
    if (stopped(outcome)) return { outcomes: [...outcomes, outcome] };
    const outside = await readOutsideGame(roots, source, objects[index], outcome, halted);
    if (outside?.halted) return { outcomes: [...outcomes, outcome, unstarted(outside.halted)] };
    if (outside) return { outcomes: [...outcomes, { ...outcome, stdout: "", stderr: "" }], outside };
    outcomes.push(outcome);
  }
  if (!outcomes.every((outcome) => outcome.ok)) return { outcomes };
  outcomes.push(await run(linkArgs));
  if (!outcomes.at(-1).ok) return { outcomes };
  const { placed, failed } = await measurePlaced(roots.staging, sources, objects, run);
  return { outcomes: failed ? [...outcomes, failed] : outcomes, placed };
}

/** The first compiler error and the stop that ended the build, kept apart, and the output of every command. */
export function combined(outcomes) {
  const stop = outcomes.find(stopped);
  const error = outcomes.find((outcome) => !outcome.ok && !stopped(outcome));
  const failed = error ?? stop;
  return {
    error,
    stop,
    exitCode: failed ? failed.exitCode : 0,
    stdout: outcomes
      .map((outcome) => outcome.stdout)
      .filter(Boolean)
      .join("\n"),
    stderr: [...outcomes.map((outcome) => outcome.stderr), ...outcomes.map((outcome) => outcome.cleanupWarning)]
      .filter(Boolean)
      .join("\n"),
  };
}
