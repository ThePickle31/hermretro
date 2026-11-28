// Whether two engine bundles hold the same program: what shows that a rebuild or a reorganisation of the engine
// changed nothing it does.
//
//   node tools/engine/compare_bundles.mjs <before> <after>    exit 0 only when they hold the same program
//
// Both bundles are parsed and compared as syntax trees, every name included. Only what cannot change what runs is
// left out: layout, comments, how a literal is spelled (`0x10` and `16`, and so `{ 1: a }` and `{ "1": a }`; a
// template's raw text and a directive's spelling, `"use strict"`, are kept), parentheses that group nothing (a
// parenthesised target is kept: `f = () => {}` names the function and `(f) = () => {}` does not), how a chain of one
// logical operator is grouped (`a || (b || c)` is `(a || b) || c`: `||`, `&&` and `??` each evaluate their operands
// left to right, stop at the same one and give the same value however they are grouped), the shorthand of
// `{ a }` for `{ a: a }` (but not `{ __proto__ }`), and where import statements stand: what is imported is compared
// as a sorted list, one entry for each binding (`import a from` is `import { default as a } from`), and the order in
// which modules are first requested (source and attributes) as a list, which is all an import run only for its
// effects does. What a program could see that is not compared is where its code stands: a function's source
// text (Function.prototype.toString) and the file names, line and column numbers a stack trace gives (a
// `//# sourceURL=` comment names a file).
//
// When the bundles differ, the report names the modules whose statements differ (a module is the run of statements
// after a bundler's marker comment, `// src/<module>.js`) and the first statement where they part. When every
// difference is a binding with another name (what a bundler's renumbering does: `path45` for `path`), it lists the
// renamed bindings instead. Renamed bindings are still a difference: a program can see names (error messages,
// a function's name, eval), so whether a rename is harmless is for the reader to judge.
//
//   node tools/engine/compare_bundles.mjs --unordered <before> <after>
//
// What a split of a module shows: declarations moved from one module to another, which a bundle holds in one scope, so
// the same statements stand in another order under other markers, and the bundler numbers colliding names anew. With
// --unordered the statements are compared as a list in any order, the modules requested and what is imported as sets,
// and each binding by what it is, not its name: an import by what it imports; the line a bundler writes in each module
// that imports a CommonJS package (`var import_x = __toESM(require_x(), 1)`) also as an import, of its wrapper
// (labelled like any declaration), when each use of it reads a property that is not called, written or deleted, so the
// namespace object itself is never seen; a declaration by its name without the bundler's number (`path51` is `path`),
// its statement and the statements that use it, each as often as they use it (each labelled the same way, until the
// labels settle); and a binding inside a statement by its place there and its name. So two declarations alike in all
// but their users are told apart, and a group of bindings still alike (the same name, declaration and uses) in either
// bundle is reported: a reference moved between them, or two of them made one, would not be seen. Left out are the
// order statements run in at load, which the tests and the real-engine run, loading the bundle, see, and the digits a
// bound name ends in (a declaration's or one inside a statement): the bundler's number, and digits the source writes
// too (`u8` and `u32` are both `u`), which a function's name (`.name`) can show. A statement in one bundle and not the
// other is reported with its module and line, those that differ in themselves first and then those that differ only
// through a binding they use.

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { MISSING, runsAsScript, TOOLS } from "./bundle.mjs";

// A marker names a file, which may have spaces in its name.
const MARK = /^ ((?:\.\.\/)*(?:dist|node_modules|scripts|src)\/.+)$/;
// What JavaScript counts as the end of a line (acorn numbers lines by these).
const LINE_END = /\r\n|[\n\r\u2028\u2029]/;
const HEADER = "(bundle header)";
// Node fields that say where or how something is written, not what it is.
const UNCOMPARED = new Set(["type", "start", "end", "range", "loc"]);
const PROPERTIES = new Set(["Property", "MethodDefinition", "PropertyDefinition"]);
// Nodes whose `left` is a target that names an anonymous function assigned to it, unless it is parenthesised.
const TARGETS = new Set(["AssignmentExpression", "AssignmentPattern"]);

const hash = (text) => createHash("sha256").update(text).digest("hex");

function loadParsers() {
  const require = createRequire(path.join(TOOLS, "package.json"));
  try {
    return { acorn: require("acorn"), scope: require("eslint-scope") };
  } catch {
    throw new Error(MISSING);
  }
}

const attributesOf = (declaration) => (declaration.attributes ?? []).map((attribute) => [attribute.key.name ?? attribute.key.value, attribute.value.value]);

// What an import binds: the module's namespace or one of its exports (`import a from` is
// `import { default as a } from`), its source and its attributes.
function importedBy(specifier, declaration) {
  const what = specifier.type === "ImportNamespaceSpecifier" ? ["namespace"] : ["export", specifier.type === "ImportDefaultSpecifier" ? "default" : (specifier.imported.name ?? specifier.imported.value)];
  return ["import", ...what, declaration.source.value, attributesOf(declaration)];
}

// A property's own key when it is written as a name: `a`, `"a"` and `'a'` are the key "a" (and `1` and `"1"` the
// key "1"); a private name `#a` is a key of another kind, never the same as a string "#a".
function propertyKey(node) {
  if (node.computed) return null;
  if (node.key.type === "PrivateIdentifier") return ["private", node.key.name];
  return ["name", node.key.type === "Identifier" ? node.key.name : String(node.key.value)];
}

// A chain of one logical operator's operands, left to right, through its parentheses and however it is grouped.
function chain(node, operator) {
  while (node.type === "ParenthesizedExpression") node = node.expression;
  return node.type === "LogicalExpression" && node.operator === operator
    ? [...chain(node.left, operator), ...chain(node.right, operator)]
    : [node];
}

// The comparable form of a node. `named(identifier)` says what an identifier that is not a property's own name stands
// for: itself (its name) when names are compared, or the binding it refers to when renaming is looked for.
function form(node, named) {
  if (Array.isArray(node)) return node.map((child) => form(child, named));
  if (!node || typeof node !== "object") return node;
  switch (node.type) {
    case "Identifier":
      return named(node);
    case "Literal":
      // A regular expression's flags in any order are the same flags (`gm` is `mg`).
      if (node.regex) return ["Literal", "regex", node.regex.pattern, [...node.regex.flags].sort().join("")];
      if (node.bigint !== undefined) return ["Literal", "bigint", node.bigint];
      return ["Literal", node.value === null ? "null" : typeof node.value, node.value];
    case "ParenthesizedExpression":
      return form(node.expression, named);
    case "LogicalExpression":
      return ["LogicalExpression", node.operator, chain(node, node.operator).map((operand) => form(operand, named))];
    case "ExportSpecifier":
      return ["ExportSpecifier", form(node.local, named), node.exported.name ?? node.exported.value];
  }
  const fields = [node.type];
  const own = PROPERTIES.has(node.type) ? propertyKey(node) : null;
  for (const [field, value] of Object.entries(node)) {
    if (UNCOMPARED.has(field)) continue;
    // `{ a }` is `{ a: a }`, except that `{ __proto__ }` makes an own property and `{ __proto__: a }` the prototype.
    if (field === "shorthand" && own?.[1] !== "__proto__") continue;
    if (field === "key" && own !== null) fields.push(field, own);
    // A parenthesised target (`(f) = ...`, `[(f) = ...] = ...`) gives an anonymous function no name.
    else if (field === "left" && TARGETS.has(node.type) && value.type === "ParenthesizedExpression") fields.push(field, ["parenthesised", form(value.expression, named)]);
    else fields.push(field, form(value, named));
  }
  return fields;
}

// The program as { requests, imports (sorted, one entry for each binding), statements: [{ module, node, key }] },
// with identifiers as named() says. An import run only for its effects is in the requests alone.
// What a bundler writes in each module that imports a CommonJS package: `var import_x = __toESM(require_x(), 1)`.
// Its initializer, or undefined for any other statement.
function commonJsInit(statement) {
  if (statement.type !== "VariableDeclaration" || statement.declarations.length !== 1) return undefined;
  const [{ id, init }] = statement.declarations;
  const required = init?.type === "CallExpression" && init.callee.type === "Identifier" && init.callee.name === "__toESM" ? init.arguments[0] : undefined;
  if (id.type !== "Identifier" || required?.type !== "CallExpression" || required.callee.type !== "Identifier" || required.arguments.length) return undefined;
  return init;
}

function program(ast, markers, named, { aliases = new Set() } = {}) {
  const moduleAt = (position) => {
    let name = HEADER;
    for (const mark of markers) {
      if (mark.start > position) break;
      name = mark.name;
    }
    return name;
  };
  const requests = [];
  const imports = [];
  const statements = [];
  for (const statement of ast.body) {
    if (statement.source) {
      const request = JSON.stringify([statement.source.value, attributesOf(statement)]);
      if (!requests.includes(request)) requests.push(request);
    }
    if (statement.type === "ImportDeclaration") {
      for (const specifier of statement.specifiers) imports.push(JSON.stringify([...importedBy(specifier, statement), named(specifier.local)]));
      continue;
    }
    if (aliases.has(statement)) {
      imports.push(JSON.stringify(["commonjs", form(statement.declarations[0].init, named), named(statement.declarations[0].id)]));
      continue;
    }
    statements.push({ module: moduleAt(statement.start), node: statement, key: JSON.stringify(form(statement, named)) });
  }
  return { requests, imports: imports.sort(), statements };
}

// The nodes a node holds, in order, as form() compares them: a property's key written as a name is part of the
// property itself, and parentheses stand for what they hold.
function children(node) {
  // A chain of one logical operator holds its operands, however they are grouped, as form() compares it.
  if (node.type === "LogicalExpression") return chain(node, node.operator);
  const found = [];
  const named = PROPERTIES.has(node.type) && !node.computed;
  for (const [field, value] of Object.entries(node)) {
    if (UNCOMPARED.has(field) || (named && field === "key")) continue;
    for (let child of Array.isArray(value) ? value : [value]) {
      while (child?.type === "ParenthesizedExpression" && !(field === "left" && TARGETS.has(node.type))) child = child.expression;
      if (child && typeof child.type === "string") found.push(child);
    }
  }
  return found;
}

// The innermost nodes where two statements that differ part: the first pair of children that differ, while the two
// hold as many children. Where one holds more (a statement added or taken out), the first child that differs, or
// the first one only one of them has, with the other side's holder where it has none.
function parting(a, b, named) {
  const key = (node) => JSON.stringify(form(node, named));
  for (;;) {
    const [x, y] = [children(a), children(b)];
    const differing = x.findIndex((child, index) => index >= y.length || key(child) !== key(y[index]));
    const at = differing === -1 ? x.length : differing;
    if (x.length !== y.length) return [x[at] ?? a, y[at] ?? b];
    if (differing === -1) return [a, b];
    [a, b] = [x[at], y[at]];
  }
}

function parse(text, { acorn }) {
  const markers = [];
  const ast = acorn.parse(text, {
    ecmaVersion: "latest",
    sourceType: "module",
    allowHashBang: true,
    preserveParens: true,
    ranges: true,
    locations: true,
    onComment: (block, comment, start) => {
      const mark = !block && MARK.exec(comment);
      if (mark) markers.push({ start, name: mark[1].replace(/^(\.\.\/)+/, "") });
    },
  });
  return { ast, markers };
}

// Each identifier that refers to a binding, mapped to that binding's place: its scope (by the order scopes start
// in) and its place in that scope, or what it imports. Places are only for looking for renamed bindings.
function places({ ast }, { scope }) {
  const manager = scope.analyze(ast, { ecmaVersion: 2026, sourceType: "module", childVisitorKeys: { ParenthesizedExpression: ["expression"] } });
  const placed = new Map();
  const aliases = new Map();
  manager.scopes.forEach((found, scopeIndex) => {
    // Bindings are numbered in their scope without the imports, so moving an import renumbers nothing.
    let index = 0;
    found.variables.forEach((variable) => {
      const [definition] = variable.defs;
      let place;
      if (definition?.type !== "ImportBinding") place = ["binding", scopeIndex, index++];
      else {
        // Each name an import is given is a binding of its own: the first, second, ... for what it imports.
        const what = JSON.stringify(importedBy(definition.node, definition.parent));
        aliases.set(what, (aliases.get(what) ?? -1) + 1);
        place = [what, aliases.get(what)];
      }
      const entry = { place: JSON.stringify(place), name: variable.name };
      // A class's name is a binding inside the class and another outside it; its declaration stands for the outer.
      for (const identifier of variable.identifiers) if (!placed.has(identifier)) placed.set(identifier, entry);
      for (const reference of variable.references) placed.set(reference.identifier, entry);
    });
  });
  return placed;
}

// The entries of a not in b, counting repeats.
function without(a, b) {
  const left = [...b];
  return a.filter((item) => {
    const at = left.indexOf(item);
    if (at === -1) return true;
    left.splice(at, 1);
    return false;
  });
}

function same(a, b) {
  return JSON.stringify(a.requests) === JSON.stringify(b.requests) && JSON.stringify(a.imports) === JSON.stringify(b.imports) && a.statements.length === b.statements.length && a.statements.every((statement, index) => statement.key === b.statements[index].key);
}

// The same, in any order: statements as a list, the modules requested as a set.
function unorderedOf(program) {
  return { ...program, requests: [...program.requests].sort(), statements: program.statements.toSorted((x, y) => (x.key < y.key ? -1 : x.key > y.key ? 1 : 0)) };
}

// What each identifier stands for, whatever the bundler named it: a binding in the module's scope by what it is (an
// import by what it imports; a declaration by its statement's form with these labels in it, refined until the labels
// settle), and a binding inside a statement by its place there (its scope among the statement's, and its order in
// that scope), which moving the statement keeps. A name that is no binding (a global) stands for itself.
function labels({ ast }, { scope }, rounds = Infinity) {
  const manager = scope.analyze(ast, { ecmaVersion: 2026, sourceType: "module", childVisitorKeys: { ParenthesizedExpression: ["expression"] } });
  const statements = ast.body;
  const statementAt = (position) => {
    let low = 0;
    let high = statements.length - 1;
    while (low <= high) {
      const middle = (low + high) >> 1;
      if (statements[middle].end <= position) low = middle + 1;
      else if (statements[middle].start > position) high = middle - 1;
      else return middle;
    }
    return -1;
  };
  const label = new Map();
  const variableOf = new Map();
  const declared = [];
  const scopesIn = new Map();
  // Where each node stands: an identifier's parent tells how it is used.
  const parents = new Map();
  (function walk(node, parent) {
    if (!node || typeof node.type !== "string") return;
    parents.set(node, parent);
    for (const [key, value] of Object.entries(node)) {
      if (UNCOMPARED.has(key)) continue;
      for (const child of [value].flat()) if (child && typeof child === "object") walk(child, node);
    }
  })(ast, null);
  // A CommonJS alias merges with the others of its module only when the namespace object itself is never used: each
  // read takes a property of it. Two aliases of one module are two objects, which `===` or a call taking one tells apart.
  const aliases = new Set();
  const aliased = [];
  const mergeable = (variable) => {
    const statement = statements[statementAt(variable.identifiers[0].start)];
    if (!commonJsInit(statement) || statement.declarations[0].id !== variable.identifiers[0]) return false;
    return variable.references.every((reference) => {
      if (reference.identifier === variable.identifiers[0]) return true; // its own declaration
      const parent = parents.get(reference.identifier);
      if (!reference.isReadOnly() || parent?.type !== "MemberExpression" || parent.object !== reference.identifier) return false;
      // The member read must not hand the namespace on: a call or a tagged template of it passes it as `this`, and a
      // write, an update or a delete of it changes the namespace itself. Parentheses change neither.
      let member = parent;
      let above = parents.get(member);
      while (above?.type === "ParenthesizedExpression") [member, above] = [above, parents.get(above)];
      if (above?.type === "CallExpression" && above.callee === member) return false;
      if (above?.type === "TaggedTemplateExpression" && above.tag === member) return false;
      if ((above?.type === "AssignmentExpression" || above?.type === "ForInStatement" || above?.type === "ForOfStatement") && above.left === member) return false;
      if (above?.type === "UpdateExpression" || (above?.type === "UnaryExpression" && above.operator === "delete")) return false;
      return true;
    });
  };
  for (const found of manager.scopes) {
    const moduleLevel = found.type === "module" || found.type === "global";
    const owner = moduleLevel ? -1 : statementAt(found.block.start);
    const scopeIndex = moduleLevel ? -1 : (scopesIn.set(owner, (scopesIn.get(owner) ?? -1) + 1), scopesIn.get(owner));
    found.variables.forEach((variable, index) => {
      const [definition] = variable.defs;
      if (!definition) return;
      for (const identifier of variable.identifiers) if (!variableOf.has(identifier)) variableOf.set(identifier, variable);
      for (const reference of variable.references) variableOf.set(reference.identifier, variable);
      if (definition.type === "ImportBinding") label.set(variable, `import ${JSON.stringify(importedBy(definition.node, definition.parent))}`);
      else if (moduleLevel && mergeable(variable)) {
        aliases.add(statements[statementAt(variable.identifiers[0].start)]);
        aliased.push(variable);
        label.set(variable, "commonjs");
      }
      else if (!moduleLevel) label.set(variable, `local ${scopeIndex} ${index} ${variable.name.replace(/\d+$/, "")}`);
      else {
        const at = statementAt(variable.identifiers[0].start);
        // Its name as written, without the number the bundler gives a name that would collide (`path51` is `path`).
        const spelling = variable.name.replace(/\d+$/, "");
        label.set(variable, `declared ${spelling}`);
        const users = [...new Set(variable.references.map((reference) => statementAt(reference.identifier.start)))];
        declared.push({ variable, at, order: variable.identifiers[0].start, spelling, users });
      }
    });
  }
  // A merged alias's line is an import, not a use of the wrapper it calls: known only once every binding is read.
  for (const entry of declared) entry.users = entry.users.filter((user) => !aliases.has(statements[user]));
  // A declaration's place among those of its statement: the first, second, ... binding it declares.
  declared.sort((x, y) => x.at - y.at || x.order - y.order);
  declared.forEach((entry, index) => (entry.nth = index > 0 && declared[index - 1].at === entry.at ? declared[index - 1].nth + 1 : 0));
  const named = (identifier) => {
    const variable = variableOf.get(identifier);
    return variable ? ["binding", label.get(variable)] : ["name", identifier.name];
  };
  // Each round labels a declaration by its name, its statement and the statements that use it, each as the round
  // before labelled them; once the labels part the bindings no further, more rounds change no comparison, but two
  // bundles are labelled the same number of rounds.
  let distinct = 0;
  let round = 0;
  while (round < rounds) {
    const forms = new Map();
    const formOf = (at) => forms.get(at) ?? forms.set(at, hash(JSON.stringify(form(statements[at], named)))).get(at);
    const next = declared.map((entry) => `declared ${entry.spelling} ${entry.nth} ${formOf(entry.at)} ${hash(entry.users.map(formOf).sort().join(","))}`);
    // A merged alias is what it imports: its initializer, the wrapper in it labelled like any declaration.
    const imported = aliased.map((variable) => `commonjs ${hash(JSON.stringify(form(variable.defs[0].node.init, named)))}`);
    declared.forEach((entry, index) => label.set(entry.variable, next[index]));
    aliased.forEach((variable, index) => label.set(variable, imported[index]));
    round += 1;
    // The aliases' labels count too: a difference they gather reaches their users only a round later.
    const now = new Set(next).size + new Set(imported).size;
    if (rounds === Infinity && now === distinct) break;
    distinct = now;
  }
  // Bindings no label tells apart: a reference moved from one to another would not be seen.
  const classes = new Map();
  for (const { variable } of declared) classes.set(label.get(variable), [...(classes.get(label.get(variable)) ?? []), variable.name]);
  const alike = [...classes.values()].filter((names) => names.length > 1);
  return { named, rounds: round, alike, aliases };
}
// The statements one program holds more often than the other.
function surplus(a, b) {
  const left = new Map();
  for (const { key } of b.statements) left.set(key, (left.get(key) ?? 0) + 1);
  const found = [];
  for (const statement of a.statements) {
    const count = left.get(statement.key) ?? 0;
    if (count) left.set(statement.key, count - 1);
    else found.push({ module: statement.module, line: statement.node.loc.start.line, node: statement.node });
  }
  return found;
}

const byName = (identifier) => ["name", identifier.name];

// { same, renamed: null or [{ before, after }], requests, imports: { removed, added }, modules, parted }
export function compareBundles(before, after, parsers = loadParsers(), { unordered = false } = {}) {
  const parsed = [parse(before, parsers), parse(after, parsers)];
  const [a, b] = parsed.map(({ ast, markers }) => program(ast, markers, byName));
  if (unordered) {
    const settled = Math.max(...parsed.map((one) => labels(one, parsers).rounds));
    const labelled = parsed.map((one) => labels(one, parsers, settled));
    const [x, y] = parsed.map((one, side) => unorderedOf(program(one.ast, one.markers, labelled[side].named, { aliases: labelled[side].aliases })));
    // Bindings alike on either side: one bundle's two bindings could be the other's one.
    const alike = { before: labelled[0].alike, after: labelled[1].alike };
    // An import is what it imports: a second name for the same import (each module that uses it has one) is the same.
    for (const side of [x, y]) side.imports = [...new Set(side.imports.map((entry) => JSON.stringify(JSON.parse(entry).slice(0, -1))))].sort();
    if (same(x, y)) return alike.before.length || alike.after.length ? { same: false, unordered: true, alike } : { same: true };
    // The statements that differ in themselves come first: one that differs only through a binding it uses is the
    // same as one on the other side once a binding is its name without the bundler's number (`path51` is `path`).
    const spelled = (identifier) => ["name", identifier.name.replace(/\d+$/, "")];
    const shallow = parsed.map((one) => {
      const counts = new Map();
      for (const statement of one.ast.body) {
        const key = JSON.stringify(form(statement, spelled));
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
      return counts;
    });
    // A statement that differs only through a binding has its spelled form as often on the other side as on its own.
    const rooted = (found, side) =>
      found
        .map((entry) => {
          const key = JSON.stringify(form(entry.node, spelled));
          return { ...entry, root: (shallow[1 - side].get(key) ?? 0) < (shallow[side].get(key) ?? 0) };
        })
        .sort((p, q) => q.root - p.root);
    return {
      same: false,
      unordered: true,
      requests: JSON.stringify(x.requests) === JSON.stringify(y.requests) ? null : { before: x.requests, after: y.requests },
      imports: { removed: without(x.imports, y.imports), added: without(y.imports, x.imports) },
      removed: rooted(surplus(x, y), 0),
      added: rooted(surplus(y, x), 1),
    };
  }
  if (same(a, b)) return { same: true };

  // Is every difference a binding with another name?
  const placed = parsed.map((one) => places(one, parsers));
  const names = [new Map(), new Map()];
  const [x, y] = parsed.map(({ ast, markers }, side) =>
    program(ast, markers, (identifier) => {
      const entry = placed[side].get(identifier);
      if (!entry) return ["name", identifier.name];
      names[side].set(entry.place, entry.name);
      return ["binding", entry.place];
    }),
  );
  const changed = same(x, y) ? [...names[0]].filter(([place, name]) => names[1].get(place) !== name).map(([place, name]) => ({ before: name, after: names[1].get(place) })) : [];
  // A difference in no name is not a rename: something else differs that the places cannot tell apart.
  const renamed = changed.length ? changed : null;

  const requests = JSON.stringify(a.requests) === JSON.stringify(b.requests) ? null : { before: a.requests, after: b.requests };
  const imports = { removed: without(a.imports, b.imports), added: without(b.imports, a.imports) };
  const grouped = (statements) => {
    const modules = new Map();
    for (const { module, key } of statements) modules.set(module, [...(modules.get(module) ?? []), key]);
    return modules;
  };
  const [p, q] = [grouped(a.statements), grouped(b.statements)];
  const modules = [...new Set([...p.keys(), ...q.keys()])].filter((name) => JSON.stringify(p.get(name)) !== JSON.stringify(q.get(name)));
  let parted = null;
  for (let index = 0; index < Math.max(a.statements.length, b.statements.length) && !parted; index++) {
    const [was, now] = [a.statements[index], b.statements[index]];
    if (was?.key === now?.key) continue;
    const [first, second] = was && now ? parting(was.node, now.node, byName) : [was?.node, now?.node];
    parted = { module: (was ?? now).module, before: first?.loc.start.line ?? null, after: second?.loc.start.line ?? null };
  }
  return { same: false, renamed, requests, imports, modules, parted };
}

function main(args) {
  const unordered = args[0] === "--unordered";
  const [before, after] = unordered ? args.slice(1) : args;
  if (!before || !after) throw new Error("usage: node tools/engine/compare_bundles.mjs [--unordered] <before> <after>");
  const texts = [readFileSync(before, "utf8"), readFileSync(after, "utf8")];
  const result = compareBundles(...texts, loadParsers(), { unordered });
  if (result.same) {
    console.log(unordered ? "the bundles hold the same statements, in any order" : "the bundles hold the same program");
    return 0;
  }
  if (result.alike) {
    console.log("the statements are the same, but groups of bindings have the same name, declaration and uses, so a reference moved between two of a group, or two of them made one, would not be seen:");
    for (const [side, groups] of [["first", result.alike.before], ["second", result.alike.after]])
      for (const names of groups.slice(0, 20)) console.log(`  in the ${side}: ${names.join(", ")}`);
    console.log("FIX: give each binding of a group a name of its own, or show by reading each one's declaration and references that none moved");
    return 1;
  }
  if (result.unordered) {
    const line = (text, number) => `${number}: ${text.split(LINE_END)[number - 1].trim().slice(0, 200)}`;
    if (result.requests) console.log(`other modules are requested:\n  - ${result.requests.before.join(", ")}\n  + ${result.requests.after.join(", ")}`);
    for (const item of result.imports.removed) console.log(`imported only by the first: ${item}`);
    for (const item of result.imports.added) console.log(`imported only by the second: ${item}`);
    const through = (found) => found.filter((entry) => !entry.root).length;
    for (const { module, line: number, root } of result.removed.slice(0, 20)) console.log(`only in the first${root ? "" : " (through a binding it uses)"}, in ${module}:\n  - ${line(texts[0], number)}`);
    for (const { module, line: number, root } of result.added.slice(0, 20)) console.log(`only in the second${root ? "" : " (through a binding it uses)"}, in ${module}:\n  + ${line(texts[1], number)}`);
    if (through(result.removed) + through(result.added)) console.log(`${through(result.removed) + through(result.added)} of them differ only through a binding they use`);
    const more = result.removed.length + result.added.length - Math.min(result.removed.length, 20) - Math.min(result.added.length, 20);
    if (more > 0) console.log(`(and ${more} more statements)`);
    console.log("FIX: a split moves statements as they are: undo each change listed, or make it in a change of its own");
    return 1;
  }
  if (result.renamed) {
    const pairs = new Map();
    for (const { before: was, after: now } of result.renamed) pairs.set(`${was} -> ${now}`, (pairs.get(`${was} -> ${now}`) ?? 0) + 1);
    console.log(`the bundles differ only in the names of ${result.renamed.length} bindings:`);
    for (const [pair, count] of [...pairs].slice(0, 50)) console.log(`  ${pair}${count > 1 ? ` (${count} bindings)` : ""}`);
    if (pairs.size > 50) console.log(`  (and ${pairs.size - 50} more names)`);
    return 1;
  }
  if (result.requests) console.log(`the modules are requested in another order:\n  - ${result.requests.before.join(", ")}\n  + ${result.requests.after.join(", ")}`);
  for (const item of result.imports.removed) console.log(`imported only by the first: ${item}`);
  for (const item of result.imports.added) console.log(`imported only by the second: ${item}`);
  if (result.modules.length) console.log(`${result.modules.length} modules differ:\n${result.modules.map((name) => `  ${name}`).join("\n")}`);
  else if (result.parted) console.log("every module has the same statements, in another order");
  if (result.parted) {
    const line = (text, number) => (number === null ? "(end)" : `${number}: ${text.split(LINE_END)[number - 1].trim().slice(0, 200)}`);
    console.log(`first difference, in ${result.parted.module}:\n  - ${line(texts[0], result.parted.before)}\n  + ${line(texts[1], result.parted.after)}`);
  }
  return 1;
}

if (runsAsScript(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    if (error.message === MISSING) console.error("FIX: python tools/dev setup");
    process.exitCode = 1;
  }
}
