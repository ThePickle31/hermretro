import assert from "node:assert/strict";
import test from "node:test";

import { summarizeBuildDiagnostics } from "../../engine/src/build/build-diagnostics.js";

const PROJECT_ERROR = "project/scenes/start.c:12: error 20: Undefined identifier 'x'";
const C_ERROR = "src/levels/one.c:3: error 20: Undefined identifier 'x'";
const UNDEFINED_GLOBAL = "?ASlink-Warning-Undefined Global '_nope' referenced by module 'main'";

function diagnosed(lines) {
  return summarizeBuildDiagnostics({
    builder: "gbdk",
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

test("a standalone or GB Studio build reads a warning, BankPack's refusal and the linker's overflow as it always did", () => {
  const lines = [
    "src/main.c:6: warning 158: overflow in implicit constant conversion",
    "BankPack: ERROR! Area _CODE_, bank 255, size 17000 is too large for bank size 16384 (file build/obj/src/big.c.o)",
    "Multiple definition of _same",
    "Warning: Possible overflow from Bank 0 into Bank 1",
  ];
  for (const builder of ["gbdk", "gb-studio-cli"]) {
    for (const success of [true, false]) {
      const read = summarizeBuildDiagnostics({ builder, stdout: lines.join("\n"), stderr: "", success, exitCode: success ? 0 : 1 });
      assert.deepEqual(read, {
        diagnostics: [
          {
            severity: success ? "warning" : "error",
            code: "ROM_CAPACITY_EXCEEDED",
            message: "Warning: Possible overflow from Bank 0 into Bank 1",
            suggestedAction:
              "Inspect the named linker bank or generated resource and reduce its data size, or choose a supported larger cartridge setting.",
          },
        ],
        diagnosticsTruncated: false,
      });
    }
  }
});
