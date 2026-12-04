#!/usr/bin/env node

import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { digestBytes, evaluateAdvisoryPolicy, gitTreeState } from "./dependency_advisory_policy.mjs";
import { AdvisoryReportError, evaluateAuditReport } from "./dependency_advisory_report.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const ALLOWLIST = ".github/dependency-advisory-exceptions.json";
const TIMEOUT_MS = 120_000;

function command(name, args, options = {}) {
  return execFileSync(name, args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 << 20, ...options }).trim();
}

function gitFile(commit, path) {
  return execFileSync("git", ["show", `${commit}:${path}`], { cwd: ROOT, encoding: "buffer", maxBuffer: 64 << 20 });
}

function localFile(path) {
  return readFileSync(join(ROOT, path));
}

function parseJson(bytes, label) {
  try {
    return JSON.parse(bytes.toString("utf8"));
  } catch (error) {
    throw new AdvisoryReportError(`${label} is invalid JSON: ${error.message}`);
  }
}

function target({ ref, commit, lock, packageFile, production, fromGit = false }) {
  const read = fromGit ? (path) => gitFile(commit, path) : localFile;
  const lockBytes = read(lock);
  return {
    ref,
    commit,
    lock,
    production,
    lockBytes,
    packageBytes: read(packageFile),
    lockValue: parseJson(lockBytes, `${ref} ${lock}`),
  };
}

export function auditTargets() {
  const dev = command("git", ["rev-parse", "HEAD^{commit}"]);
  const main = command("git", ["rev-parse", "origin/main^{commit}"]);
  return [
    target({
      ref: "dev",
      commit: dev,
      lock: "engine/scripts/runtime-package-lock.json",
      packageFile: "engine/scripts/runtime-package.json",
      production: true,
    }),
    target({
      ref: "dev",
      commit: dev,
      lock: "tools/engine/npm/package-lock.json",
      packageFile: "tools/engine/npm/package.json",
      production: false,
    }),
    target({
      ref: "dev",
      commit: dev,
      lock: "tools/npm/package-lock.json",
      packageFile: "tools/npm/package.json",
      production: false,
    }),
    target({
      ref: `main@${main}`,
      commit: main,
      lock: "engine/scripts/runtime-package-lock.json",
      packageFile: "engine/scripts/runtime-package.json",
      production: true,
      fromGit: true,
    }),
  ];
}

export function runNpmAudit(item) {
  const folder = mkdtempSync(join(tmpdir(), "hermretro-advisory-"));
  try {
    writeFileSync(join(folder, "package.json"), item.packageBytes);
    writeFileSync(join(folder, "package-lock.json"), item.lockBytes);
    const args = ["audit", "--package-lock-only", "--json", "--audit-level=info"];
    if (item.production) args.push("--omit=dev");
    const result = spawnSync("npm", args, {
      cwd: folder,
      encoding: "utf8",
      timeout: TIMEOUT_MS,
      maxBuffer: 64 << 20,
      env: { ...process.env, npm_config_fund: "false" },
    });
    if (result.error) {
      const reason = result.error.code === "ETIMEDOUT" ? `timed out after ${TIMEOUT_MS / 1000}s` : result.error.message;
      throw new AdvisoryReportError(`npm audit ${reason}`);
    }
    if (![0, 1].includes(result.status)) {
      const detail = (result.stderr || result.stdout || "no output").trim().slice(-2000);
      throw new AdvisoryReportError(`npm audit exited ${result.status}: ${detail}`);
    }
    const report = parseJson(Buffer.from(result.stdout), "npm audit output");
    return evaluateAuditReport(report, item.lockValue, { omitDev: item.production });
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

export function describeFinding(context, finding) {
  const affected = finding.affected.map((item) => `${item.path}@${item.version}`).join(", ");
  const chains = finding.chains
    .map((chain) => chain.map((item) => `${item.package}:${item.path}@${item.version}`).join(" -> "))
    .join("; ");
  return `${context.ref} ${context.lock} ${finding.ghsa} ${finding.package} ${finding.range}; affected: ${affected}; chains: ${chains}`;
}

export function run() {
  let policy;
  let targets;
  try {
    policy = parseJson(localFile(ALLOWLIST), ALLOWLIST);
    targets = auditTargets();
  } catch (error) {
    console.error(`FIX: dependency advisory audit setup failed: ${error.message}`);
    return 1;
  }
  const contexts = [];
  const failures = [];
  const trees = new Map();
  for (const item of targets) {
    try {
      const result = runNpmAudit(item);
      if (!trees.has(item.commit)) trees.set(item.commit, gitTreeState(item.commit, ALLOWLIST, ROOT));
      const tree = trees.get(item.commit);
      contexts.push({
        ref: item.ref,
        lock: item.lock,
        lockDigest: digestBytes(item.lockBytes),
        sourceTreeDigest: tree.digest,
        treePaths: tree.paths,
        excludedPath: ALLOWLIST,
        findings: result.findings,
      });
    } catch (error) {
      failures.push(`${item.ref} ${item.lock}: ${error.message}`);
    }
  }
  let evaluation;
  try {
    evaluation = evaluateAdvisoryPolicy(policy, contexts, { expectedTargets: targets });
  } catch (error) {
    failures.push(`policy: ${error.message}`);
    evaluation = {
      results: contexts.map((context) => ({ ...context, exceptions: [] })),
      violations: [],
      unexcepted: contexts.flatMap((context) =>
        context.findings.map((finding) => ({ context, finding, reason: "the exception policy is invalid" })),
      ),
    };
  }
  for (const violation of evaluation.violations) failures.push(`policy: ${violation.message}`);
  for (const { context, finding } of evaluation.unexcepted) {
    console.error(`unexcepted: ${describeFinding(context, finding)}`);
  }
  for (const item of evaluation.results) {
    if (!item.findings.length) {
      console.log(`clean: ${item.ref} ${item.lock}`);
      continue;
    }
    for (const exception of item.exceptions) {
      console.log(`excepted: ${item.ref} ${item.lock} ${exception.ghsa} (review by ${exception.reviewBy})`);
    }
  }
  for (const failure of failures) console.error(`FIX: dependency advisory audit failed for ${failure}`);
  return failures.length || evaluation.unexcepted.length ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = run();
