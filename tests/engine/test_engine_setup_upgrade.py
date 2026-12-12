import json
import shutil
import subprocess
import unittest
from pathlib import Path

from tests.support import isolated_home

ROOT = Path(__file__).resolve().parents[2]
ENGINE = ROOT / "engine"

# applySetup for the build components, with detection, probes and the CLI installer replaced: an owned root gets a
# first CLI, the compiler then changes (detection reports it incompatible), and an upgrade fails offline before a
# retry succeeds while detection finds some other CLI (a desktop application's).
SETUP = """
import { mkdir, writeFile, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
const [root, scripts] = process.argv.slice(1);
const { applySetup } = await import(pathToFileURL(path.join(scripts, "setup.mjs")).href);
const target = path.join(root, "toolchain", ".local", "vendor", "gb-studio");
const cli = () => readFile(path.join(target, "out", "cli", "gb-studio-cli.js"), "utf8").catch(() => null);
let cliStatus = "missing";
let builds = 0;
const seen = [];
const report = () => ({ roots: {}, tasks: {}, components: ["node", "runtime", "cli", "gbdk", "python", "pyboy",
  "pillow", "uv", "desktop"].map((id) => ({ id, status: id === "cli" ? cliStatus : "ready" })) });
const installer = (offline) => async (id, context) => {
  seen.push({ id, fromSource: context.buildFromSource, previous: await cli() });
  if (offline) throw Object.assign(new Error("offline"), { code: "DOWNLOAD_FAILED" });
  const prepared = path.join(context.stageRoot, "gb-studio");
  await mkdir(path.join(prepared, "out", "cli"), { recursive: true });
  await writeFile(path.join(prepared, "out", "cli", "gb-studio-cli.js"), `build ${++builds}`);
  cliStatus = "ready";
  return { preparedPath: prepared, version: "4.3.2", provenance: { type: "official-source-archives" } };
};
const run = async (offline, buildFromSource = false) => (await applySetup({ buildFromSource, yes: true, root, components: ["build"], detect: async () => report(),
  probe: async (checked) => ({ ...checked, probesPassed: true, probeResults: [] }), installComponent: installer(offline) }))
  .components.find((entry) => entry.id === "cli").status;
const steps = {};
steps.install = await run(false);
cliStatus = "incompatible";
steps.offline = await run(true);
steps.afterOffline = await cli();
steps.quarantinedAfterOffline = (await readdir(path.join(root, "quarantine"))).length;
cliStatus = "ready";
steps.retry = await run(false);
steps.afterRetry = await cli();
steps.quarantined = (await readdir(path.join(root, "quarantine"))).length;
steps.reused = await run(false);
steps.rebuilt = await run(false, true);
steps.seen = seen;
process.stdout.write(JSON.stringify(steps));
"""


class NodeTest(unittest.TestCase):
    def setUp(self):
        self.node = shutil.which("node")
        if self.node is None:
            self.skipTest("node is not installed")
        self.tmp = isolated_home(self).base

    def node_json(self, script: str, *args: str) -> dict:
        result = subprocess.run(
            [self.node, "--input-type=module", "-e", script, *args], capture_output=True, text=True, timeout=60
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        return json.loads(result.stdout)


class UpgradeOrder(NodeTest):
    def test_the_old_cli_stays_until_its_replacement_is_ready(self):
        root = self.tmp / "setup"
        root.mkdir()
        steps = self.node_json(SETUP, str(root), str(ENGINE / "scripts"))
        self.assertEqual(steps["install"], "prepared")
        # Offline, the upgrade fails and the CLI that was there still builds.
        self.assertEqual(steps["offline"], "failed")
        self.assertEqual(steps["afterOffline"], "build 1")
        self.assertEqual(steps["quarantinedAfterOffline"], 0)
        # The failed attempt's receipt does not let another detected CLI count as reused: the retry installs.
        self.assertEqual(steps["retry"], "prepared")
        self.assertEqual(steps["afterRetry"], "build 2")
        self.assertEqual(steps["quarantined"], 1)
        self.assertEqual(steps["reused"], "reused")
        self.assertEqual(steps["rebuilt"], "prepared")
        self.assertTrue(steps["seen"][-1]["fromSource"])
        # Each preparation ran with the previous CLI still in place.
        self.assertEqual([entry["previous"] for entry in steps["seen"]], [None, "build 1", "build 1", "build 2"])
