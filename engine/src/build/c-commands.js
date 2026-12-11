import { mkdir } from "node:fs/promises";
import path from "node:path";
import { sanitizeSubprocessEnvironment } from "../platform.js";
import { runBuildCommand } from "./build-command.js";
import { readCommandFailure } from "./build-diagnostics.js";
import { compileArguments, preprocessArguments } from "./c-game-settings.js";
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
const stopOf = ({ cancelled, timedOut, outputLimit, cleanupWarning }) => ({
  cancelled,
  timedOut,
  outputLimit,
  cleanupWarning,
});

function why({ cancelled, timedOut }) {
  if (cancelled) return "the build was cancelled";
  return timedOut ? "the build's time limit passed" : "the build's output limit was reached";
}

/** `outcome` with what the compile printed, which may quote a file it read, replaced by `line`. */
const withheld = (outcome, line) => ({ ...outcome, stdout: "", stderr: line });
const unchecked = (source, stop) =>
  `${source}: what its compile printed is left out: ${why(stop)} before the files it read were checked.`;

/** Each source compiled, even after one fails, and what its compile read checked; then one link when all compiled, and
 * what the linked game places by address (`placed`). A compile whose reads could not be checked keeps nothing it
 * printed, only a line saying why. Stops at a cancel, the time limit, the output budget, or a file read from outside
 * the game (`outside`), keeping nothing that compile printed, which may quote that file. */
export async function compileAndLink({ lcc, roots, deadline, signal, sources, objects, linkArgs }) {
  const run = commandRunner(lcc, roots.staging, deadline, signal);
  const halted = () =>
    signal?.aborted ? { cancelled: true } : performance.now() >= deadline ? { timedOut: true } : undefined;
  await mkdir(path.join(roots.staging, "tmp"));
  const outcomes = [];
  for (const [index, source] of sources.entries()) {
    const object = objects[index];
    await mkdir(path.dirname(path.join(roots.staging, object)), { recursive: true });
    const outcome = await run(compileArguments(source, object));
    if (stopped(outcome)) return { outcomes: [...outcomes, withheld(outcome, unchecked(source, outcome))] };
    const preprocess = async (dependencies) => {
      const pass = await run(preprocessArguments(roots.staging, source, object, dependencies));
      return stopped(pass) ? stopOf(pass) : undefined;
    };
    const checked = await readOutsideGame(roots, source, object, { preprocess, halted });
    if (checked?.halted) {
      return {
        outcomes: [...outcomes, withheld(outcome, unchecked(source, checked.halted)), unstarted(checked.halted)],
      };
    }
    if (checked?.unlisted) {
      const line = `${source}: error: its compile failed and the files it read could not be listed, so what it printed is left out.`;
      outcomes.push({ ...withheld(outcome, line), ok: false });
    } else if (checked) {
      return { outcomes: [...outcomes, withheld(outcome, "")], outside: checked };
    } else {
      outcomes.push(outcome);
    }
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
