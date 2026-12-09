import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { evaluateAdvisoryPolicy, gitTreeStateFromListing } from "../../../tools/ci/dependency_advisory_policy.mjs";
import { describeFinding } from "../../../tools/ci/dependency_advisories.mjs";
import { AdvisoryReportError, evaluateAuditReport } from "../../../tools/ci/dependency_advisory_report.mjs";

const FIXTURES = JSON.parse(
  readFileSync(new URL("dependency-advisories/cases.json", import.meta.url), "utf8"),
);

function copy(value) {
  return structuredClone(value);
}

function rejects(message, action) {
  assert.throws(action, (error) => error instanceof AdvisoryReportError && error.message.includes(message));
}

const evaluate = (policy, context) => evaluateAdvisoryPolicy(policy, [context], { today: "2026-12-04" });

function violates(message, policy, context) {
  const messages = evaluate(policy, context).violations.map((violation) => violation.message);
  assert.ok(messages.some((text) => text.includes(message)), `${message}: ${messages.join("; ")}`);
}

test("a valid clean npm v2 report is clean", () => {
  assert.deepEqual(evaluateAuditReport(FIXTURES.cleanReport, FIXTURES.lock), { findings: [], rows: 0 });
});

test("non-report values and unsupported report versions fail closed", () => {
  rejects("audit report must be an object", () => evaluateAuditReport([], FIXTURES.lock));
  const report = copy(FIXTURES.cleanReport);
  report.auditReportVersion = 3;
  rejects("auditReportVersion must be 2", () => evaluateAuditReport(report, FIXTURES.lock));
});

test("mixed rows are attributed per installed node and exact dependency edge", () => {
  const { findings, rows } = evaluateAuditReport(FIXTURES.mixedReport, FIXTURES.lock);
  assert.equal(rows, 2);
  assert.deepEqual(
    findings.map((finding) => finding.ghsa),
    ["GHSA-1111-2222-3333", "GHSA-4444-5555-6666", "GHSA-7777-8888-9999"],
  );
  const child = findings[0];
  assert.deepEqual(child.affected, [{ path: "node_modules/holder/node_modules/child", version: "1.0.0" }]);
  assert.deepEqual(child.chains, [
    [{ package: "child", path: "node_modules/holder/node_modules/child", version: "1.0.0" }],
    [
      { package: "parent", path: "node_modules/holder/node_modules/parent", version: "2.0.0" },
      { package: "child", path: "node_modules/holder/node_modules/child", version: "1.0.0" },
    ],
  ]);
  assert.ok(!child.chains.some((chain) => chain[0].path.includes("other")), "the patched child edge is inapplicable");
});

test("report metadata cannot conceal a counted row", () => {
  const report = copy(FIXTURES.cleanReport);
  report.metadata.vulnerabilities.total = 1;
  rejects("severity sum 0 does not equal total 1", () => evaluateAuditReport(report, FIXTURES.lock));
});

test("every counted node and via reference needs an advisory cause", () => {
  const causeFree = copy(FIXTURES.mixedReport);
  causeFree.vulnerabilities.parent.via = [];
  rejects("resolves to no advisory cause", () => evaluateAuditReport(causeFree, FIXTURES.lock));

  const unresolved = copy(FIXTURES.mixedReport);
  unresolved.vulnerabilities.parent.via.push("missing");
  rejects("references missing package missing", () => evaluateAuditReport(unresolved, FIXTURES.lock));
});

test("a declared vulnerable edge with no installed target fails closed", () => {
  const lock = copy(FIXTURES.lock);
  delete lock.packages["node_modules/holder/node_modules/child"];
  lock.packages["node_modules/unrelated/node_modules/child"] = { version: "1.0.0" };
  const report = copy(FIXTURES.mixedReport);
  report.vulnerabilities.child.nodes = ["node_modules/unrelated/node_modules/child"];
  rejects("declares child, but no installed target resolves", () => evaluateAuditReport(report, lock));
});

test("an absent optional edge is inapplicable when another node accounts for the via", () => {
  const lock = copy(FIXTURES.lock);
  lock.packages["node_modules/parent"].optionalDependencies = { child: "1.0.0" };
  assert.equal(evaluateAuditReport(FIXTURES.mixedReport, lock).findings.length, 3);
});

test("cyclic vulnerability attribution fails closed", () => {
  const lock = {
    packages: {
      "node_modules/alpha": { version: "1.0.0", dependencies: { beta: "1.0.0" } },
      "node_modules/beta": { version: "1.0.0", dependencies: { alpha: "1.0.0" } },
    },
  };
  const row = (name, dependency) => ({
    name,
    severity: "high",
    isDirect: false,
    via: [dependency],
    effects: [],
    range: "*",
    nodes: [`node_modules/${name}`],
    fixAvailable: false,
  });
  const report = {
    auditReportVersion: 2,
    vulnerabilities: { alpha: row("alpha", "beta"), beta: row("beta", "alpha") },
    metadata: {
      vulnerabilities: { info: 0, low: 0, moderate: 0, high: 2, critical: 0, total: 2 },
    },
  };
  rejects("vulnerability cause cycle", () => evaluateAuditReport(report, lock));
});

test("production scope excludes dev-only instances before advisory attribution", () => {
  const lock = copy(FIXTURES.lock);
  lock.packages["node_modules/dev/node_modules/child"] = { version: "1.0.0", dev: true };
  assert.equal(evaluateAuditReport(FIXTURES.mixedReport, lock, { omitDev: true }).findings.length, 3);
  rejects("affected node node_modules/dev/node_modules/child is absent", () =>
    evaluateAuditReport(FIXTURES.mixedReport, lock),
  );
});

test("npm-compatible prerelease matching keeps both boundary directions", () => {
  const lock = {
    packages: {
      "node_modules/pre": { version: "0.1.0-beta.2" },
      "node_modules/holder/node_modules/pre": { version: "1.0.0-beta.2" },
    },
  };
  const report = {
    auditReportVersion: 2,
    vulnerabilities: {
      pre: {
        name: "pre",
        severity: "low",
        isDirect: true,
        via: [
          {
            source: 4,
            name: "pre",
            dependency: "pre",
            title: "Prerelease advisory",
            url: "https://github.com/advisories/GHSA-aaaa-bbbb-cccc",
            severity: "low",
            range: "^0",
          },
        ],
        effects: [],
        range: "^0",
        nodes: ["node_modules/pre"],
        fixAvailable: false,
      },
    },
    metadata: {
      vulnerabilities: { info: 0, low: 1, moderate: 0, high: 0, critical: 0, total: 1 },
    },
  };
  assert.deepEqual(evaluateAuditReport(report, lock).findings[0].affected, [
    { path: "node_modules/pre", version: "0.1.0-beta.2" },
  ]);
});

function contextAndPolicy() {
  const findings = evaluateAuditReport(FIXTURES.mixedReport, FIXTURES.lock).findings;
  const context = {
    ref: "dev",
    lock: "fixture-lock.json",
    lockDigest: "a".repeat(64),
    sourceTreeDigest: "b".repeat(64),
    treePaths: new Set([".github/dependency-advisory-exceptions.json", "src/reachable.js"]),
    excludedPath: ".github/dependency-advisory-exceptions.json",
    findings,
  };
  const exceptions = findings.map((finding, index) => ({
    ref: context.ref,
    lock: context.lock,
    lockDigest: context.lockDigest,
    package: finding.package,
    ghsa: finding.ghsa,
    range: finding.range,
    affected: finding.affected,
    chains: finding.chains,
    reachable: false,
    rationale: "The reviewed entry point cannot reach this parser.",
    upstream: finding.url,
    reviewBy: "2099-01-01",
    sourceDependent: index === 0,
    ...(index === 0
      ? { evidencePaths: ["src/reachable.js"], sourceTreeDigest: context.sourceTreeDigest }
      : {}),
  }));
  return { context, policy: { version: 1, exceptions } };
}

test("exceptions bind the exact lock instances, chains and reviewed source tree", () => {
  const { context, policy } = contextAndPolicy();
  const { results, violations } = evaluate(policy, context);
  assert.deepEqual(violations, []);
  assert.equal(results[0].exceptions.length, 3);

  const changedLock = copy(context);
  changedLock.lockDigest = "c".repeat(64);
  violates("stale lock digest", policy, changedLock);

  const changedTree = copy(context);
  changedTree.treePaths = context.treePaths;
  changedTree.sourceTreeDigest = "d".repeat(64);
  violates("stale source-tree digest", policy, changedTree);

  const changedFinding = copy(context);
  changedFinding.treePaths = context.treePaths;
  changedFinding.findings[0].chains[0][0].version = "9.9.9";
  violates("stale dependency chains", policy, changedFinding);
});

test("policy evaluation reports every unexcepted finding with actionable detail", () => {
  const { context } = contextAndPolicy();
  const evaluation = evaluateAdvisoryPolicy({ version: 1, exceptions: [] }, [context], {
    today: "2026-12-04",
  });
  assert.equal(evaluation.violations.length, context.findings.length);
  assert.equal(evaluation.unexcepted.length, context.findings.length);
  const messages = evaluation.unexcepted.map(({ context: target, finding }) => describeFinding(target, finding));
  assert.ok(messages.every((message) => message.includes("affected:") && message.includes("chains:")));
  assert.deepEqual(
    messages.map((message) => message.match(/GHSA-[0-9-]+/)[0]),
    ["GHSA-1111-2222-3333", "GHSA-4444-5555-6666", "GHSA-7777-8888-9999"],
  );
});

test("an unavailable configured target does not make its exception stale", () => {
  const { context, policy } = contextAndPolicy();
  const evaluation = evaluateAdvisoryPolicy(policy, [], {
    today: "2026-12-04",
    expectedTargets: [context],
  });
  assert.deepEqual(evaluation, { results: [], violations: [], unexcepted: [] });
});

test("expired, extra and stale-target exceptions fail closed", () => {
  const { context, policy } = contextAndPolicy();
  const expired = copy(policy);
  expired.exceptions[0].reviewBy = "2026-12-03";
  rejects("expired", () => evaluate(expired, context));

  const stale = copy(policy);
  stale.exceptions[0].ref = "main@old";
  violates("stale target", stale, context);

  const clean = { ...context, findings: [] };
  violates("unreported advisory", policy, clean);
});

test("exception dates and source evidence are strict", () => {
  const { context, policy } = contextAndPolicy();
  const invalidDate = copy(policy);
  invalidDate.exceptions[0].reviewBy = "2099-02-30";
  rejects("must be an ISO date", () => evaluate(invalidDate, context));

  const selfReferential = copy(policy);
  selfReferential.exceptions[0].evidencePaths = [context.excludedPath];
  violates("cannot use the excluded policy file as evidence", selfReferential, context);
});

test("the source digest includes modes but excludes only the allowlist file", () => {
  const listing = Buffer.from(
    "100644 blob aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\tallowlist.json\0" +
      "100644 blob bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\tcode.js\0",
  );
  const policyChanged = Buffer.from(
    "100644 blob cccccccccccccccccccccccccccccccccccccccc\tallowlist.json\0" +
      "100644 blob bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\tcode.js\0",
  );
  const modeChanged = Buffer.from(
    "100644 blob cccccccccccccccccccccccccccccccccccccccc\tallowlist.json\0" +
      "100755 blob bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\tcode.js\0",
  );
  const first = gitTreeStateFromListing(listing, "allowlist.json").digest;
  assert.equal(gitTreeStateFromListing(policyChanged, "allowlist.json").digest, first);
  assert.notEqual(gitTreeStateFromListing(modeChanged, "allowlist.json").digest, first);
});
