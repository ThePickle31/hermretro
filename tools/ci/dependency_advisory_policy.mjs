import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

import { AdvisoryReportError } from "./dependency_advisory_report.mjs";

const ALLOWED_FIELDS = new Set([
  "ref",
  "lock",
  "lockDigest",
  "package",
  "ghsa",
  "range",
  "affected",
  "chains",
  "reachable",
  "rationale",
  "upstream",
  "reviewBy",
  "sourceDependent",
  "evidencePaths",
  "sourceTreeDigest",
]);

function refuse(message) {
  throw new AdvisoryReportError(message);
}

function object(value, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) refuse(`${label} must be an object`);
  return value;
}

function text(value, label) {
  if (typeof value !== "string" || !value.trim()) refuse(`${label} must be a nonempty string`);
  return value;
}

function sha256(value, label) {
  if (typeof value !== "string" || !/^[a-f0-9]{64}$/.test(value)) refuse(`${label} must be a SHA-256 hex digest`);
  return value;
}

function day(value, label, today) {
  const parsed = typeof value === "string" ? new Date(`${value}T00:00:00Z`) : new Date(Number.NaN);
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    Number.isNaN(parsed.valueOf()) ||
    parsed.toISOString().slice(0, 10) !== value
  ) {
    refuse(`${label} must be an ISO date`);
  }
  if (value < today) refuse(`${label} expired on ${value}`);
  return value;
}

function url(value, label) {
  text(value, label);
  try {
    if (new URL(value).protocol !== "https:") refuse(`${label} must use https`);
  } catch {
    refuse(`${label} must be an https URL`);
  }
  return value;
}

function affected(value, label) {
  if (!Array.isArray(value) || value.length === 0) refuse(`${label} must be a nonempty array`);
  const found = value.map((item, index) => {
    const entry = object(item, `${label}[${index}]`);
    const keys = Object.keys(entry).sort().join(",");
    if (keys !== "path,version") refuse(`${label}[${index}] must contain only path and version`);
    return { path: text(entry.path, `${label}[${index}].path`), version: text(entry.version, `${label}[${index}].version`) };
  });
  const canonical = found.map((item) => JSON.stringify(item));
  if (new Set(canonical).size !== canonical.length) refuse(`${label} contains a duplicate instance`);
  return found.sort((a, b) => a.path.localeCompare(b.path));
}

function chains(value, label) {
  if (!Array.isArray(value) || value.length === 0) refuse(`${label} must be a nonempty array`);
  const found = value.map((chain, chainIndex) => {
    if (!Array.isArray(chain) || chain.length === 0) refuse(`${label}[${chainIndex}] must be a nonempty array`);
    return chain.map((item, itemIndex) => {
      const entry = object(item, `${label}[${chainIndex}][${itemIndex}]`);
      const keys = Object.keys(entry).sort().join(",");
      if (keys !== "package,path,version") {
        refuse(`${label}[${chainIndex}][${itemIndex}] must contain only package, path and version`);
      }
      return {
        package: text(entry.package, `${label}[${chainIndex}][${itemIndex}].package`),
        path: text(entry.path, `${label}[${chainIndex}][${itemIndex}].path`),
        version: text(entry.version, `${label}[${chainIndex}][${itemIndex}].version`),
      };
    });
  });
  const canonical = found.map((item) => JSON.stringify(item));
  if (new Set(canonical).size !== canonical.length) refuse(`${label} contains a duplicate chain`);
  return found.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}

function findingKey(value) {
  return `${value.ghsa}\0${value.package}\0${value.range}`;
}

function same(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function validateException(value, index, today) {
  const label = `exceptions[${index}]`;
  const entry = object(value, label);
  const unknown = Object.keys(entry).filter((field) => !ALLOWED_FIELDS.has(field));
  if (unknown.length) refuse(`${label} has unknown fields: ${unknown.join(", ")}`);
  const normalized = {
    ref: text(entry.ref, `${label}.ref`),
    lock: text(entry.lock, `${label}.lock`),
    lockDigest: sha256(entry.lockDigest, `${label}.lockDigest`),
    package: text(entry.package, `${label}.package`),
    ghsa: text(entry.ghsa, `${label}.ghsa`).toUpperCase(),
    range: text(entry.range, `${label}.range`),
    affected: affected(entry.affected, `${label}.affected`),
    chains: chains(entry.chains, `${label}.chains`),
    reachable: entry.reachable,
    rationale: text(entry.rationale, `${label}.rationale`),
    upstream: url(entry.upstream, `${label}.upstream`),
    reviewBy: day(entry.reviewBy, `${label}.reviewBy`, today),
    sourceDependent: entry.sourceDependent,
  };
  if (typeof normalized.reachable !== "boolean") refuse(`${label}.reachable must be a boolean`);
  if (typeof normalized.sourceDependent !== "boolean") refuse(`${label}.sourceDependent must be a boolean`);
  const evidence = entry.evidencePaths ?? [];
  if (!Array.isArray(evidence) || evidence.some((item) => typeof item !== "string" || !item)) {
    refuse(`${label}.evidencePaths must be an array of paths`);
  }
  if (new Set(evidence).size !== evidence.length) refuse(`${label}.evidencePaths contains a duplicate path`);
  normalized.evidencePaths = [...evidence].sort();
  if (normalized.sourceDependent) {
    if (normalized.evidencePaths.length === 0) refuse(`${label} needs evidencePaths for its source-dependent rationale`);
    normalized.sourceTreeDigest = sha256(entry.sourceTreeDigest, `${label}.sourceTreeDigest`);
  } else if (entry.sourceTreeDigest !== undefined || normalized.evidencePaths.length) {
    refuse(`${label} must omit sourceTreeDigest and evidencePaths when sourceDependent is false`);
  }
  return normalized;
}

export function evaluateAdvisoryPolicy(
  policyValue,
  contexts,
  { today = new Date().toISOString().slice(0, 10), expectedTargets = contexts } = {},
) {
  const policy = object(policyValue, "allowlist");
  if (policy.version !== 1) refuse(`allowlist.version must be 1`);
  if (!Array.isArray(policy.exceptions)) refuse(`allowlist.exceptions must be an array`);
  const exceptions = policy.exceptions.map((entry, index) => validateException(entry, index, today));
  const auditedTargets = new Map(contexts.map((context) => [`${context.ref}\0${context.lock}`, context]));
  if (auditedTargets.size !== contexts.length) refuse(`audit contexts repeat a ref and lock`);
  const configuredTargets = new Set(expectedTargets.map((target) => `${target.ref}\0${target.lock}`));
  if (configuredTargets.size !== expectedTargets.length) refuse(`configured audit targets repeat a ref and lock`);
  const violations = [];
  const unexcepted = [];
  const invalid = new Set();
  const violate = (message, context, finding) => {
    violations.push({ message, context, finding });
    if (finding) unexcepted.push({ context, finding, reason: message });
  };
  const duplicates = new Set();
  for (const entry of exceptions) {
    const key = `${entry.ref}\0${entry.lock}\0${findingKey(entry)}`;
    if (duplicates.has(key)) refuse(`allowlist repeats ${entry.ref} ${entry.lock} ${entry.ghsa}`);
    duplicates.add(key);
    if (!configuredTargets.has(`${entry.ref}\0${entry.lock}`)) {
      invalid.add(entry);
      violate(`allowlist has stale target ${entry.ref} ${entry.lock}`);
    }
  }

  const results = [];
  for (const context of contexts) {
    const candidates = exceptions.filter((entry) => entry.ref === context.ref && entry.lock === context.lock);
    for (const entry of candidates) {
      if (entry.lockDigest !== context.lockDigest) {
        invalid.add(entry);
        violate(`${entry.ref} ${entry.lock} exception has a stale lock digest`, context);
      }
      if (entry.sourceDependent) {
        if (entry.sourceTreeDigest !== context.sourceTreeDigest) {
          invalid.add(entry);
          violate(`${entry.ref} ${entry.lock} ${entry.ghsa} has a stale source-tree digest`, context);
        }
        for (const path of entry.evidencePaths) {
          if (path === context.excludedPath) {
            invalid.add(entry);
            violate(`${entry.ref} ${entry.lock} cannot use the excluded policy file as evidence`, context);
          }
          if (!context.treePaths.has(path)) {
            invalid.add(entry);
            violate(`${entry.ref} ${entry.lock} evidence path is absent: ${path}`, context);
          }
        }
      }
    }
    const used = new Set();
    const accepted = [];
    for (const finding of context.findings) {
      const matches = candidates.filter((entry) => findingKey(entry) === findingKey(finding));
      if (matches.length !== 1) {
        violate(`${context.ref} ${context.lock} ${finding.ghsa} has no exact exception`, context, finding);
        continue;
      }
      const entry = matches[0];
      used.add(entry);
      let exact = !invalid.has(entry);
      if (!same(entry.affected, affected(finding.affected, `${finding.ghsa}.affected`))) {
        exact = false;
        violate(`${context.ref} ${context.lock} ${finding.ghsa} exception has stale affected instances`, context);
      }
      if (!same(entry.chains, chains(finding.chains, `${finding.ghsa}.chains`))) {
        exact = false;
        violate(`${context.ref} ${context.lock} ${finding.ghsa} exception has stale dependency chains`, context);
      }
      if (exact) accepted.push(entry);
      else unexcepted.push({ context, finding, reason: `${context.ref} ${context.lock} ${finding.ghsa} has no valid exception` });
    }
    const stale = candidates.filter((entry) => !used.has(entry));
    for (const entry of stale) {
      violate(`${context.ref} ${context.lock} has an exception for an unreported advisory ${entry.ghsa}`, context);
    }
    results.push({ ...context, exceptions: accepted });
  }
  return { results, violations, unexcepted };
}

export function applyAdvisoryPolicy(policyValue, contexts, options) {
  const evaluation = evaluateAdvisoryPolicy(policyValue, contexts, options);
  if (evaluation.violations.length) refuse(evaluation.violations[0].message);
  return evaluation.results;
}

export function digestBytes(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function gitTreeState(commit, excludedPath, cwd) {
  const listing = execFileSync("git", ["ls-tree", "-r", "-z", commit], { cwd, encoding: "buffer", maxBuffer: 64 << 20 });
  return gitTreeStateFromListing(listing, excludedPath);
}

export function gitTreeStateFromListing(listing, excludedPath) {
  const hash = createHash("sha256");
  const paths = new Set();
  let start = 0;
  for (let index = 0; index <= listing.length; index += 1) {
    if (index !== listing.length && listing[index] !== 0) continue;
    const record = listing.subarray(start, index);
    start = index + 1;
    if (!record.length) continue;
    const tab = record.indexOf(9);
    if (tab === -1) refuse(`git ls-tree returned a malformed entry`);
    const path = record.subarray(tab + 1).toString("utf8");
    paths.add(path);
    if (path === excludedPath) continue;
    hash.update(record);
    hash.update(Buffer.from([0]));
  }
  return { digest: hash.digest("hex"), paths };
}
