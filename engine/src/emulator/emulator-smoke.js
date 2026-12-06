import { planSmoke } from "../debug/smoke-plan.js";
import { renderContactSheetPng } from "../graphics/contact-sheet.js";
import { sanitizeSubprocessEnvironment } from "../platform.js";
import { utf16Prefix } from "../shared/values.js";
import { EmulatorError } from "./emulator-errors.js";
import {
  EMULATOR_GOAL_RUN_MS,
  EMULATOR_SMOKE_SOAK_MS,
  MAX_EMULATOR_SAMPLE_BYTES,
  MAX_EMULATOR_SMOKE_FINDINGS,
  MAX_EMULATOR_SMOKE_TILES,
} from "./emulator-limits.js";
import { WORKER_METHODS } from "./emulator-protocol.js";
import { best, routeMargins } from "./emulator-reach.js";
import { assertRuntimeAvailable, emulatorProcess } from "./emulator-runtime.js";
import { EmulatorWorker } from "./emulator-worker.js";
import { PlaytestError } from "./playtest-errors.js";

const SHEET_COLUMNS = 8;
const LABEL_LENGTH = 160;
const MAX_UNVISITED = 16;
const UNREADABLE = "The smoke run gave no answer it can read";

export async function smoke({ romPath, checks, soak = false }, { romSha256, symbols, reason }, run) {
  if (symbols === undefined)
    return {
      romSha256,
      checks: checks.map(({ id }) => ({ id, problem: "unavailable", error: reason })),
      ...skipped(soak, reason),
      sheet: { status: "none" },
    };
  const plan = planSmoke(checks, symbols, soak);
  const answer = await run({ romPath, romSha256, ...plan.request });
  if (!Array.isArray(answer?.checks) || !Array.isArray(answer.tiles) || answer.tiles.length > MAX_EMULATOR_SMOKE_TILES)
    throw new EmulatorError(UNREADABLE);
  const ran = new Map(answer.checks.map((check) => [check.id, check]));
  return {
    romSha256,
    checks: plan.checks.map((check) => (check.problem === undefined ? checkAnswer(ran.get(check.id), check) : check)),
    ...(plan.request.soak === undefined
      ? skipped(soak, symbols.liveReason)
      : { soak: soakAnswer(answer.soak, plan, symbols) }),
    ...sheet(answer, plan),
  };
}

function skipped(soak, reason) {
  return soak ? { soak: { status: "skipped", reason } } : {};
}

function soakAnswer(soak, plan, symbols) {
  if (soak?.status === "skipped") return soak;
  const { status, starts, notSoaked, frames, findings, visited } = soak ?? {};
  if (!Array.isArray(findings) || findings.length > MAX_EMULATOR_SMOKE_FINDINGS || !Array.isArray(visited))
    throw new EmulatorError(UNREADABLE);
  return {
    status,
    starts,
    ...(notSoaked ? { notSoaked } : {}),
    frames,
    findings: findings.map(({ invariant, scene, frame, start, detail }) => ({
      invariant,
      scene: sceneName(plan, scene),
      frame,
      start: startLabel(start, plan),
      detail,
    })),
    unvisited: plan.unvisited(visited).slice(0, MAX_UNVISITED),
    ...(symbols.gameTime === undefined ? { unchecked: ["frozen"] } : {}),
  };
}

function startLabel({ check, step, scene }, plan) {
  return check === undefined ? "power-on" : `${check} step ${step}: ${sceneName(plan, scene)}`;
}

function sceneName(plan, pointer) {
  return plan.scene(pointer).scene ?? "unknown scene";
}

function checkAnswer(answer, { id, steps }) {
  if (answer === undefined) throw new EmulatorError(`The smoke run did not answer for ${id}`);
  if (!Array.isArray(answer.steps))
    return { id, problem: answer.problem, ...(answer.error === undefined ? {} : { error: answer.error }) };
  return { id, steps: answer.steps.map((step, index) => stepAnswer(step, steps[index])) };
}

function stepAnswer({ outcome, start, frames, margins, reason, best: progress, tightRoutes }, compiled) {
  if (outcome === "found")
    return {
      outcome,
      start,
      frames,
      ...(margins === undefined ? {} : { margins: routeMargins(margins, compiled, start) }),
    };
  if (outcome === "notFound") return { outcome, start, reason, tightRoutes, best: best(progress, compiled) };
  return { outcome, start };
}

function sheet({ tiles, cut }, plan) {
  const shown = { cut, ...(plan.unwatched.length ? { unwatched: plan.unwatched } : {}) };
  if (tiles.length === 0) return { sheet: { status: "none", ...shown } };
  try {
    const images = tiles.map((tile) => tileImage(tile, plan));
    const { png } = renderContactSheetPng({
      images,
      columns: SHEET_COLUMNS,
      magnification: 1,
      title: "",
      subtitle: "",
    });
    return { sheet: { status: "rendered", tiles: tiles.length, ...shown }, png: png.toString("base64") };
  } catch (error) {
    return { sheet: { status: "failed", tiles: tiles.length, ...shown, error: error.message } };
  }
}

function tileImage(tile, plan) {
  const png = Buffer.from(tile.pngBase64, "base64");
  if (png.length > MAX_EMULATOR_SAMPLE_BYTES) throw new EmulatorError("A smoke run's frame is too large");
  return {
    png,
    sha256: tile.sha256,
    label: utf16Prefix(`${tileOrigin(tile, plan)} frame ${tile.frame}`, LABEL_LENGTH),
    caption: utf16Prefix(`${tile.kind}: ${caption(tile, plan)}`, LABEL_LENGTH),
  };
}

function tileOrigin({ start, check, step }, plan) {
  return start === undefined ? `${check} step ${step}` : `soak from ${startLabel(start, plan)}`;
}

function caption({ kind, scene, from, probe, value, invariant }, plan) {
  if (kind === "transition") return `${sceneName(plan, from)} to ${sceneName(plan, scene)}`;
  if (kind === "scene") return sceneName(plan, scene);
  if (kind === "finding") return `${invariant} in ${sceneName(plan, scene)}`;
  return `${plan.variable(probe)} ${value}`;
}

export async function smokeWorker({ projectRoot, ...options }, request, signal) {
  if (signal.aborted) throw new PlaytestError("EMULATOR_OPERATION_CANCELLED", "The smoke run was cancelled.");
  const platform = options.platform ?? process.platform;
  const { pythonPath, workerPath, requestTimeoutMs } = emulatorProcess(options, platform);
  assertRuntimeAvailable(workerPath, pythonPath, platform);
  const worker = new EmulatorWorker({
    pythonPath,
    workerPath,
    projectRoot,
    environment: sanitizeSubprocessEnvironment({ ...process.env, PYTHONUNBUFFERED: "1" }, platform),
    onClose: () => undefined,
    onEnd: (error) => worker.fail(error),
  });
  const cancel = () => worker.fail(new PlaytestError("EMULATOR_OPERATION_CANCELLED", "The smoke run was cancelled."));
  signal.addEventListener("abort", cancel, { once: true });
  try {
    const soakMs = request.soak === undefined ? 0 : EMULATOR_SMOKE_SOAK_MS;
    const timeoutMs = EMULATOR_GOAL_RUN_MS + soakMs + requestTimeoutMs;
    return await worker.request(1, WORKER_METHODS.smokeRun, request, timeoutMs, {
      onLost: (error) => worker.fail(error),
    });
  } finally {
    signal.removeEventListener("abort", cancel);
    await worker.terminate();
  }
}
