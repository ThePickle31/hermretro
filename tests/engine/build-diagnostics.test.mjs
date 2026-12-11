import assert from "node:assert/strict";
import test from "node:test";

import { summarizeBuildDiagnostics } from "../../engine/src/build/build-diagnostics.js";

const PROJECT_ERROR = "project/scenes/start.c:12: error 20: Undefined identifier 'x'";
const C_ERROR = "src/levels/one.c:3: error 20: Undefined identifier 'x'";
const UNDEFINED_GLOBAL = "?ASlink-Warning-Undefined Global '_nope' referenced by module 'main'";

function diagnosed(lines, cProject) {
  return summarizeBuildDiagnostics({
    builder: "gbdk",
    ...(cProject ? { cProject } : {}),
    stdout: "",
    stderr: lines.join("\n"),
    success: false,
    exitCode: 1,
  }).diagnostics.map(({ code, resourcePath, line, suggestedAction }) => ({ code, resourcePath, line, suggestedAction }));
}

test("a standalone GBDK build's diagnostics locate project/ paths and give the general advice, as they always did", () => {
  const advice =
    "Inspect the named source or generated symbol and the surrounding retained compiler output; correct the authored event, asset, or project plugin, then rebuild.";
  assert.deepEqual(diagnosed([PROJECT_ERROR, C_ERROR]), [
    { code: "COMPILER_ERROR", resourcePath: "project/scenes/start.c", line: 12, suggestedAction: advice },
    { code: "COMPILER_ERROR", resourcePath: undefined, line: undefined, suggestedAction: advice },
  ]);
  assert.deepEqual(
    diagnosed([UNDEFINED_GLOBAL]).map(({ code }) => code),
    ["BUILD_FAILED"],
  );
});

test("a C project's diagnostics locate src/ paths, and advise fixing a line only where there is one", () => {
  assert.deepEqual(diagnosed([C_ERROR, PROJECT_ERROR, UNDEFINED_GLOBAL], true), [
    {
      code: "COMPILER_ERROR",
      resourcePath: "src/levels/one.c",
      line: 3,
      suggestedAction: "Fix the named source file at that line (the retained compiler output has the rest), then rebuild.",
    },
    ...[PROJECT_ERROR, UNDEFINED_GLOBAL].map(() => ({
      code: "COMPILER_ERROR",
      resourcePath: undefined,
      line: undefined,
      suggestedAction: "Find the source the retained compiler output names for this symbol or file, fix it, then rebuild.",
    })),
  ]);
});
