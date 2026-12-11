import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { runSetup } from "../../engine/scripts/setup.mjs";

for (const command of [["plan"], ["apply", "--yes"]]) {
  test(`${command[0]} of the runtime alone is a usage error`, async () => {
    await assert.rejects(
      runSetup([...command, "--root", path.join(tmpdir(), "hermretro-setup"), "--components", "runtime"]),
      { code: "SETUP_USAGE", exitCode: 2, message: /the runtime needs no setup/ },
    );
  });
}
