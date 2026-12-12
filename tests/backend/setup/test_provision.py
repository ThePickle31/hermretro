"""Offline checks of the device-CLI installer's refusals. No network, no vendor binary."""

import io
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.system import node_discovery, paths
from backend.toolchain import provision, seed
from tests.support import isolated_home, registered_hook
from tests.support import throwaway_deps


class _Response(io.BytesIO):
    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()


class ProvisionTests(unittest.TestCase):
    def test_dependencies_live_in_the_hermretro_home_never_the_plugin_folder(self):
        # Plugin updates and removal replace the plugin folder (and refuse one holding a 2 GB toolchain).
        if os.environ.get("HERMRETRO_DEPS_ROOT") or os.environ.get("GB_STUDIO_SETUP_ROOT"):
            self.skipTest("location overridden by the environment")
        cache = paths.hermretro_home().resolve() / ".cache"
        self.assertEqual(paths.DEPS_ROOT, cache)
        self.assertEqual(paths.setup_root(), cache / "toolchain")
        self.assertEqual(paths.PREPARED_ENGINE, cache / f"engine-runtime-{paths.ENGINE_IDENTITY}")
        for folder in (paths.DEPS_ROOT, paths.setup_root(), paths.PREPARED_ENGINE):
            self.assertFalse(folder.is_relative_to(paths.PLUGIN_ROOT), folder)

    def test_install_needs_recorded_agreement_to_vendor_terms(self):
        called = []
        with self.assertRaises(provision.ProvisionError) as caught:
            provision.install_device_cli(False, opener=lambda *a, **k: called.append(a))
        self.assertEqual(caught.exception.code, "TERMS_NOT_ACCEPTED")
        self.assertEqual(called, [], "nothing may be downloaded without agreement")

    def test_pins_point_at_modretro_on_the_npm_registry(self):
        for target in provision._RUST_TARGETS:
            pins = provision._pins(target)
            self.assertTrue(pins["package"]["url"].startswith("https://registry.npmjs.org/@modretro/chromatic-cli-"))
            self.assertEqual(len(pins["executable"]["sha256"]), 64)
            self.assertTrue(pins["executable"]["path"].startswith(target + "/bin/chromatic-cli"))

    def test_a_download_that_does_not_match_its_pin_installs_nothing(self):
        host = provision.host_target()
        if host["target"] is None:
            self.skipTest(host["reason"])
        size = provision._pins(host["target"])["package"]["bytes"]
        with tempfile.TemporaryDirectory() as scratch, throwaway_deps(Path(scratch)):
            root = provision.cli_root(host["target"], provision._pins(host["target"]))
            before = root.exists(), provision.read_receipt(root)
            with self.assertRaises(provision.ProvisionError) as caught:
                provision.install_device_cli(True, opener=lambda *a, **k: _Response(b"\0" * size))
            self.assertEqual(caught.exception.code, "CHECKSUM_MISMATCH")
            self.assertEqual(before, (root.exists(), provision.read_receipt(root)))
            self.assertEqual(list(paths.DEPS_ROOT.glob("cli.staging-*")), [])

    @unittest.skipUnless(node_discovery.find_node()["ok"], "no usable Node.js")
    def test_offline_notices_follow_the_same_installation_and_still_require_the_pin(self):
        with tempfile.TemporaryDirectory() as folder:
            cli = Path(folder).resolve() / "CLI install"
            notice = cli / "linux-x64-gnu/THIRD_PARTY_NOTICES.txt"
            notice.parent.mkdir(parents=True)
            notice.write_text("wrong notice")
            runtime = paths.ENGINE_ROOT / "scripts/chromatic-runtime.mjs"
            result = subprocess.run(
                [node_discovery.find_node()["path"], str(runtime), "--notices", "linux-x64-gnu"],
                env={"HERMRETRO_CHROMATIC_CLI_DIR": str(cli)},
                capture_output=True,
                text=True,
                timeout=10,
            )
            self.assertNotEqual(result.returncode, 0)
            self.assertIn(f"Unsafe or changed Chromatic storage file: {notice}", result.stderr)
            self.assertEqual(result.stdout, "")

    def test_cache_reuse_never_touches_an_existing_toolchain_or_a_foreign_folder(self):
        if os.environ.get("GB_STUDIO_SETUP_ROOT"):
            self.skipTest("location overridden by the environment")
        with tempfile.TemporaryDirectory() as scratch, throwaway_deps(Path(scratch) / "hr"):
            foreign = Path(scratch) / "not-a-setup-root"
            (foreign / "downloads").mkdir(parents=True)
            answer = seed.seed_toolchain_cache(foreign)
            self.assertFalse(answer["seeded"])
            self.assertEqual(sorted(p.name for p in foreign.iterdir()), ["downloads"])
            self.assertEqual(list(paths.DEPS_ROOT.glob("toolchain.seeding-*")), [])


class SeedTests(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.enterContext(mock.patch.dict(os.environ, {"GB_STUDIO_SETUP_ROOT": ""}))
        self.enterContext(throwaway_deps(self.base))

    def test_seed_only_native_downloads_and_emulator_cache(self):
        source = self.base / "other"
        kept = ["downloads/hash-gbdk-linux64.tar.gz", "downloads/hash-uv-platform.tar.gz", "cache/uv/cache/a"]
        skipped = [
            "downloads/hash-gb-studio-source.tar.gz",
            "downloads/hash-gbvm-source.tar.gz",
            "downloads/hash-yarn-cli-dist-4.4.1.tgz",
            "cache/yarn-global/archive",
        ]
        for name in kept + skipped:
            (source / name).parent.mkdir(parents=True, exist_ok=True)
            (source / name).write_text(name)
        (source / ".gb-studio-setup.json").write_text('{"schemaVersion":1,"owner":"codex-gb-studio-setup"}')
        self.assertTrue(seed.seed_toolchain_cache(source)["seeded"])
        for name in kept:
            self.assertEqual((paths.setup_root() / name).read_text(), name)
        for name in skipped:
            self.assertFalse((paths.setup_root() / name).exists())
            self.assertEqual((source / name).read_text(), name)


class ApprovalTests(unittest.TestCase):
    def setUp(self):
        class Ctx:
            def get_config(self, key, default=None):
                return default  # hardware off: the install must be gated regardless

        self.hook = registered_hook("pre_tool_call", Ctx())

    def test_installing_the_vendor_cli_always_asks_the_person(self):
        if provision.host_target()["target"] is None:
            self.skipTest("no vendor CLI for this host")
        answer = self.hook(
            tool_name="chromatic_studio_device_cli", args={"action": "install", "acceptVendorTerms": True}
        )
        self.assertEqual(answer["action"], "approve")
        self.assertIn("registry.npmjs.org/@modretro/", answer["message"])
        self.assertIn(provision.VENDOR_TERMS_URL, answer["message"])
        self.assertTrue(answer["rule_key"].startswith("hermretro:device-cli-install:"))

    def test_status_and_other_tools_are_not_interrupted(self):
        self.assertIsNone(self.hook(tool_name="chromatic_studio_device_cli", args={"action": "status"}))
        self.assertIsNone(self.hook(tool_name="chromatic_rom_build", args={}))
