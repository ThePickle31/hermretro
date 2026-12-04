import semver from "../npm/node_modules/semver/index.js";

const SEVERITIES = ["info", "low", "moderate", "high", "critical"];

export class AdvisoryReportError extends Error {}

function refuse(message) {
  throw new AdvisoryReportError(message);
}

function object(value, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    refuse(`${label} must be an object`);
  }
  return value;
}

function packageName(path) {
  const marker = path.lastIndexOf("node_modules/");
  return marker === -1 ? null : path.slice(marker + "node_modules/".length);
}

function auditedPackages(lock, omitDev) {
  const packages = object(object(lock, "package lock").packages, "package lock packages");
  return new Map(
    Object.entries(packages).filter(
      ([path, entry]) => path && (!omitDev || object(entry, `lock entry ${path}`).dev !== true),
    ),
  );
}

function strictRange(range, label) {
  if (typeof range !== "string" || !range.trim()) {
    refuse(`${label} must be a nonempty string`);
  }
  try {
    return new semver.Range(range, { includePrerelease: true });
  } catch (error) {
    refuse(`${label} is invalid: ${error.message}`);
  }
}

function installedVersion(entry, path) {
  if (typeof entry.version !== "string" || !semver.valid(entry.version)) {
    refuse(`lock entry ${path} has invalid version ${JSON.stringify(entry.version)}`);
  }
  return entry.version;
}

function ghsa(advisory, label) {
  if (typeof advisory.url !== "string") {
    refuse(`${label}.url must be a string`);
  }
  const found = advisory.url.match(/GHSA-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}/gi) || [];
  const unique = [...new Set(found.map((item) => item.toUpperCase()))];
  if (unique.length !== 1) {
    refuse(`${label}.url must identify exactly one GHSA`);
  }
  return unique[0];
}

function validateMetadata(report, rows) {
  const metadata = object(report.metadata, "metadata");
  const counts = object(metadata.vulnerabilities, "metadata.vulnerabilities");
  for (const name of [...SEVERITIES, "total"]) {
    if (!Number.isInteger(counts[name]) || counts[name] < 0) {
      refuse(`metadata.vulnerabilities.${name} must be a nonnegative integer`);
    }
  }
  const sum = SEVERITIES.reduce((total, name) => total + counts[name], 0);
  if (sum !== counts.total) {
    refuse(`metadata severity sum ${sum} does not equal total ${counts.total}`);
  }
  if (rows.size !== counts.total) {
    refuse(`${rows.size} vulnerability rows do not equal metadata total ${counts.total}`);
  }
  const actual = Object.fromEntries(SEVERITIES.map((name) => [name, 0]));
  for (const [name, row] of rows) {
    if (!SEVERITIES.includes(row.severity)) {
      refuse(`vulnerability ${name}.severity is invalid`);
    }
    actual[row.severity] += 1;
  }
  for (const name of SEVERITIES) {
    if (actual[name] !== counts[name]) {
      refuse(`metadata ${name} count ${counts[name]} does not equal row count ${actual[name]}`);
    }
  }
}

function validateRow(name, value, packages) {
  const row = object(value, `vulnerability ${name}`);
  if (row.name !== name) {
    refuse(`vulnerability ${name}.name must equal its package key`);
  }
  if (typeof row.isDirect !== "boolean") {
    refuse(`vulnerability ${name}.isDirect must be a boolean`);
  }
  for (const field of ["via", "effects", "nodes"]) {
    if (!Array.isArray(row[field])) refuse(`vulnerability ${name}.${field} must be an array`);
  }
  if (row.effects.some((effect) => typeof effect !== "string" || !effect)) {
    refuse(`vulnerability ${name}.effects must contain package names`);
  }
  if (typeof row.range !== "string") refuse(`vulnerability ${name}.range must be a string`);
  if (!(row.fixAvailable === false || row.fixAvailable === true || row.fixAvailable === null || (typeof row.fixAvailable === "object" && !Array.isArray(row.fixAvailable)))) {
    refuse(`vulnerability ${name}.fixAvailable has an unsupported value`);
  }
  if (row.nodes.length === 0) refuse(`vulnerability ${name} has no affected nodes`);
  if (new Set(row.nodes).size !== row.nodes.length) refuse(`vulnerability ${name} repeats an affected node`);
  for (const path of row.nodes) {
    if (typeof path !== "string" || !packages.has(path)) {
      refuse(`vulnerability ${name} names missing lock node ${JSON.stringify(path)}`);
    }
    if (packageName(path) !== name) {
      refuse(`vulnerability ${name} node ${path} belongs to ${packageName(path)}`);
    }
  }
  return row;
}

function parentDirectory(path) {
  const marker = path.lastIndexOf("node_modules/");
  return marker === -1 ? "" : path.slice(0, marker).replace(/\/$/, "");
}

function dependencyRequirement(entry, dependency) {
  if (entry.optionalDependencies && Object.hasOwn(entry.optionalDependencies, dependency)) return "optional";
  if (entry.dependencies && Object.hasOwn(entry.dependencies, dependency)) return "required";
  if (entry.peerDependencies && Object.hasOwn(entry.peerDependencies, dependency)) {
    return entry.peerDependenciesMeta?.[dependency]?.optional === true ? "optional" : "required";
  }
  return null;
}

function resolveDependency(packages, parent, dependency) {
  let base = parent;
  while (true) {
    const candidate = base ? `${base}/node_modules/${dependency}` : `node_modules/${dependency}`;
    if (packages.has(candidate)) return candidate;
    if (!base) return null;
    base = parentDirectory(base);
  }
}

function advisoryDescriptor(rowName, via, index, packages, row) {
  const label = `vulnerability ${rowName}.via[${index}]`;
  const advisory = object(via, label);
  if (advisory.dependency !== rowName || advisory.name !== rowName) {
    refuse(`${label} must describe package ${rowName}`);
  }
  if (!SEVERITIES.includes(advisory.severity)) refuse(`${label}.severity is invalid`);
  if (typeof advisory.title !== "string" || !advisory.title.trim()) refuse(`${label}.title must be nonempty`);
  const range = strictRange(advisory.range, `${label}.range`);
  const affected = [];
  for (const [path, entry] of packages) {
    if (packageName(path) !== rowName) continue;
    const version = installedVersion(entry, path);
    if (semver.satisfies(version, range, { includePrerelease: true })) affected.push({ path, version });
  }
  if (affected.length === 0) refuse(`${label} has no matching installed instance`);
  for (const item of affected) {
    if (!row.nodes.includes(item.path)) refuse(`${label} affected node ${item.path} is absent from nodes`);
  }
  return {
    id: `${rowName}:${index}`,
    ghsa: ghsa(advisory, label),
    package: rowName,
    range: advisory.range,
    severity: advisory.severity,
    title: advisory.title,
    url: advisory.url,
    parsedRange: range,
    affected,
  };
}

function canonicalChain(chain) {
  return chain.map(({ package: name, path, version }) => ({ package: name, path, version }));
}

function groupCauses(causes, descriptors) {
  const groups = new Map();
  for (const cause of causes) {
    const descriptor = descriptors.get(cause.advisory);
    const key = `${descriptor.ghsa}\0${descriptor.package}\0${descriptor.range}`;
    if (!groups.has(key)) {
      groups.set(key, {
        ghsa: descriptor.ghsa,
        package: descriptor.package,
        range: descriptor.range,
        severity: descriptor.severity,
        title: descriptor.title,
        url: descriptor.url,
        affected: descriptor.affected,
        chains: [],
      });
    } else {
      const existing = groups.get(key);
      if (
        existing.severity !== descriptor.severity ||
        existing.title !== descriptor.title ||
        existing.url !== descriptor.url ||
        JSON.stringify(existing.affected) !== JSON.stringify(descriptor.affected)
      ) {
        refuse(`${descriptor.ghsa} has conflicting advisory metadata`);
      }
    }
    groups.get(key).chains.push(canonicalChain(cause.chain));
  }
  for (const finding of groups.values()) {
    finding.affected.sort((a, b) => a.path.localeCompare(b.path));
    const unique = new Map(finding.chains.map((chain) => [JSON.stringify(chain), chain]));
    finding.chains = [...unique.values()].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  }
  return [...groups.values()].sort((a, b) => `${a.ghsa}\0${a.package}\0${a.range}`.localeCompare(`${b.ghsa}\0${b.package}\0${b.range}`));
}

export function evaluateAuditReport(reportValue, lockValue, { omitDev = false } = {}) {
  const report = object(reportValue, "audit report");
  if (report.auditReportVersion !== 2) refuse(`auditReportVersion must be 2, got ${JSON.stringify(report.auditReportVersion)}`);
  const packages = auditedPackages(lockValue, omitDev);
  const rawRows = object(report.vulnerabilities, "vulnerabilities");
  const rows = new Map(Object.entries(rawRows).map(([name, row]) => [name, validateRow(name, row, packages)]));
  validateMetadata(report, rows);

  const descriptors = new Map();
  for (const [name, row] of rows) {
    row.via.forEach((via, index) => {
      if (typeof via === "string") {
        if (!rows.has(via)) refuse(`vulnerability ${name}.via[${index}] references missing package ${via}`);
      } else {
        const descriptor = advisoryDescriptor(name, via, index, packages, row);
        descriptors.set(descriptor.id, descriptor);
      }
    });
  }

  const memo = new Map();
  const usedReferences = new Set();
  const usedAdvisories = new Set();
  function resolveNode(rowName, path, stack = []) {
    const key = `${rowName}\0${path}`;
    if (memo.has(key)) return memo.get(key);
    if (stack.includes(key)) refuse(`vulnerability cause cycle at ${rowName} ${path}`);
    const row = rows.get(rowName);
    const entry = packages.get(path);
    const version = installedVersion(entry, path);
    const causes = [];
    row.via.forEach((via, index) => {
      if (typeof via !== "string") {
        const descriptor = descriptors.get(`${rowName}:${index}`);
        if (semver.satisfies(version, descriptor.parsedRange, { includePrerelease: true })) {
          usedAdvisories.add(descriptor.id);
          causes.push({ advisory: descriptor.id, chain: [{ package: rowName, path, version }] });
        }
        return;
      }
      const requirement = dependencyRequirement(entry, via);
      if (!requirement) return;
      const child = resolveDependency(packages, path, via);
      if (!child) {
        if (requirement === "optional") return;
        refuse(`vulnerability ${rowName} node ${path} declares ${via}, but no installed target resolves`);
      }
      const childRow = rows.get(via);
      if (!childRow.nodes.includes(child)) return;
      usedReferences.add(`${rowName}:${index}`);
      for (const cause of resolveNode(via, child, [...stack, key])) {
        causes.push({ advisory: cause.advisory, chain: [{ package: rowName, path, version }, ...cause.chain] });
      }
    });
    if (causes.length === 0) refuse(`vulnerability ${rowName} node ${path} resolves to no advisory cause`);
    memo.set(key, causes);
    return causes;
  }

  const causes = [];
  for (const [name, row] of rows) {
    for (const path of row.nodes) causes.push(...resolveNode(name, path));
    row.via.forEach((via, index) => {
      if (typeof via === "string" && !usedReferences.has(`${name}:${index}`)) {
        refuse(`vulnerability ${name}.via[${index}] (${via}) resolves to no affected dependency chain`);
      }
    });
  }
  for (const id of descriptors.keys()) {
    if (!usedAdvisories.has(id)) refuse(`advisory ${id} did not account for any reported node`);
  }
  return { findings: groupCauses(causes, descriptors), rows: rows.size };
}

export function npmCompatibleSatisfies(version, range) {
  return semver.satisfies(version, strictRange(range, "range"), { includePrerelease: true });
}
