import assert from "node:assert/strict";
import test from "node:test";

import { runSetup } from "../../engine/scripts/setup.mjs";

for (const command of [["plan"], ["apply", "--yes"]]) {
  test(`${command[0]} of the runtime alone is a usage error`, async () => {
    await assert.rejects(runSetup([...command, "--components", "runtime"]), { code: "SETUP_USAGE", exitCode: 2 });
  });
}
