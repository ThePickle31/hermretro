import hashlib
import json
import os
import shutil
import stat
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.broker.lane import LaneManager
from backend.toolchain import cli_cache, copy_lease, prepared_copies, provision
from backend.system import engine_check, engine_tree, node_discovery, paths
from tests.support import isolated_home, throwaway_deps

EXE, NOTICE = b"cli build", b"cli notice"
RESOLVED = {"version": "1.2.1", "executable": "chromatic-cli"}  # what the engine's runtime says of an installed CLI
TARGET = "linux-x64-gnu"


def pin(rel: str, data: bytes, mode: str) -> dict:
    return {"path": rel, "sha256": hashlib.sha256(data).hexdigest(), "bytes": len(data), "mode": mode}


PINS = {
    "version": "1.2.1",
    "package": {"name": "@modretro/chromatic-cli-x", "url": "https://registry.npmjs.org/@modretro/x", "sha256": "0"},
    "executable": pin(f"{TARGET}/bin/chromatic-cli", EXE, "0755"),
    "notice": pin(f"{TARGET}/NOTICE", NOTICE, "0644"),
}


class Refresh(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)
        deps = throwaway_deps(self.base)
        deps.__enter__()
        self.addCleanup(deps.__exit__, None, None, None)
        paths.DEPS_ROOT.mkdir(parents=True)
        for patcher in (
            mock.patch.object(provision, "host_target", return_value={"target": TARGET, "reason": None}),
            mock.patch.object(provision, "_pins", return_value=PINS),
        ):
            patcher.start()
            self.addCleanup(patcher.stop)
        cli_cache._NOT_REUSABLE.clear()
        self.addCleanup(cli_cache._NOT_REUSABLE.clear)

    def earlier_copy(self, name: str, executable: bytes = EXE, *, leased: bool = True, **receipt) -> Path:
        """A copy an earlier engine published: with its lease file, or (``leased=False``) as one from before leases."""
        copy = paths.DEPS_ROOT / f"engine-{name}"
        for entry, data in ((PINS["executable"], executable), (PINS["notice"], NOTICE)):
            (copy / provision.CLI_DIR / entry["path"]).parent.mkdir(parents=True, exist_ok=True)
            (copy / provision.CLI_DIR / entry["path"]).write_bytes(data)
        fields = {
            "target": TARGET,
            "cli_version": "1.2.1",
            "vendor_terms": provision.VENDOR_TERMS_URL,
            "vendor_terms_accepted": True,
            "installed_at": "2026-01-01T00:00:00Z",
            **receipt,
        }
        (paths.DEPS_ROOT / f"device-cli-{name}.json").write_text(json.dumps(fields))
        if leased:
            copy_lease.create(copy)
        return copy

    def old_runtime(self, *, leased=True):
        copy = paths.DEPS_ROOT / "engine-runtime-1234567890ab"
        copy.mkdir()
        if leased:
            copy_lease.create(copy)
        return copy


class ChoosingTheSource(Refresh):
    """Which earlier copy may give its CLI files (the build itself stubbed)."""

    def setUp(self):
        super().setUp()
        self.built = []
        for patcher in (
            mock.patch.object(provision, "_prepare", side_effect=self.record),
            mock.patch.object(provision, "verified_cli", return_value=False),
        ):
            patcher.start()
            self.addCleanup(patcher.stop)

    def record(self, *args, **dates):
        self.built.append((args, dates))

    def test_the_newest_earlier_copy_gives_its_cli_and_every_copy_stays(self):
        oldest = self.earlier_copy("1.0.33")
        source = self.earlier_copy("0123456789ab", installed_at="2026-02-02T00:00:00Z")
        newest = (paths.DEPS_ROOT / "device-cli-1.0.33.json").stat().st_mtime_ns + 1_000_000_000
        os.utime(paths.DEPS_ROOT / "device-cli-0123456789ab.json", ns=(newest, newest))
        self.assertTrue(cli_cache.choose("/usr/bin/node"))
        ((args, dates),) = self.built
        self.assertEqual(args, (TARGET, PINS, EXE, NOTICE))
        self.assertEqual(dates["node_path"], "/usr/bin/node")
        self.assertEqual(dates["installed_at"], "2026-02-02T00:00:00Z")
        self.assertTrue(source.exists())
        self.assertTrue(oldest.exists())
        self.assertTrue((paths.DEPS_ROOT / "device-cli-1.0.33.json").exists())

    def test_a_copy_made_meanwhile_is_not_made_again(self):
        self.earlier_copy("1.0.34")
        with mock.patch.object(provision, "verified_cli", side_effect=[False, True]):
            self.assertTrue(cli_cache.choose())
        self.assertEqual(self.built, [])

    def test_only_a_cli_accepted_for_this_release_and_computer_is_reused(self):
        cases = {
            "1.0.30": {"executable": b"another cli build"},
            "1.0.31": {"cli_version": "1.2.0"},
            "1.0.32": {"vendor_terms": "https://example.invalid/terms"},
            "1.0.33": {"target": "darwin-arm64"},
            "1.0.34": {"vendor_terms_accepted": False},
        }
        for name, change in cases.items():
            executable = change.pop("executable", EXE)
            self.earlier_copy(name, executable, **change)
        self.assertFalse(cli_cache.choose())
        self.assertEqual(self.built, [])

    def test_receipts_with_odd_names_or_shapes_are_ignored(self):
        self.earlier_copy("1.0.34")
        (paths.DEPS_ROOT / "device-cli-1.0.34.json").write_text("[]")
        (paths.DEPS_ROOT / "device-cli-..%2F..json").write_text("{}")
        self.assertFalse(cli_cache.choose())
        self.assertEqual(self.built, [])

    def test_never_installed_asks_nothing(self):
        with mock.patch.object(provision, "host_target", side_effect=AssertionError("asked the host")):
            self.assertFalse(cli_cache.choose())

    def test_a_failed_build_is_not_tried_again_and_keeps_its_source(self):
        source = self.earlier_copy("1.0.34")
        failing = mock.patch.object(provision, "_prepare", side_effect=provision.ProvisionError("ENGINE_REFUSED", "no"))
        with failing as build:
            self.assertFalse(cli_cache.choose())
            self.assertFalse(cli_cache.choose())
        self.assertEqual(build.call_count, 1)
        self.assertTrue(source.exists())

    def test_a_busy_lock_is_tried_again_later(self):
        self.earlier_copy("1.0.34")
        busy = mock.patch.object(provision, "lock", side_effect=provision.ProvisionError("BUSY", "busy"))
        with busy:
            self.assertFalse(cli_cache.choose())
        self.assertTrue(cli_cache.choose())

    def test_an_unverified_bundled_engine_is_never_copied(self):
        self.earlier_copy("1.0.34")
        unverified = {"root": paths.ENGINE_ROOT, "prepared": False, "check": {"verified": False}}
        with mock.patch.object(engine_check, "select_engine", return_value=unverified):
            self.assertFalse(prepared_copies.select_engine()["prepared"])
        self.assertEqual(self.built, [])


class Pruning(Refresh):
    """Prune only stale, unleased worker runtimes, preserving earlier installations for rollback."""

    def setUp(self):
        super().setUp()
        paths.PREPARED_ENGINE.mkdir()

    def test_only_superseded_runtimes_go(self):
        names = ["1.0.33", "2.0.82-0123456789ab", "0123456789ab"]
        pairs = [self.earlier_copy(name) for name in names]
        runtime = self.old_runtime()
        with mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 1)
        self.assertFalse(runtime.exists())
        self.assertFalse(copy_lease.path_for(runtime).exists())
        self.assertTrue(paths.PREPARED_ENGINE.is_dir())
        for name, copy in zip(names, pairs, strict=True):
            self.assertTrue(copy.is_dir())
            self.assertTrue((paths.DEPS_ROOT / f"device-cli-{name}.json").is_file())

    def test_a_copy_that_does_not_all_go_keeps_its_lease_for_the_next_try(self):
        older = self.old_runtime()
        with (
            mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}),
            mock.patch.object(prepared_copies, "remove_tree"),
        ):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
        self.assertTrue(older.exists())
        self.assertTrue(copy_lease.path_for(older).exists())

    def test_legacy_receipts_remain_owned_by_the_older_release(self):
        receipt = paths.DEPS_ROOT / "device-cli-1.0.34.json"
        receipt.write_text("{}")
        with mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}):
            prepared_copies.prune_prepared_copies()
        self.assertTrue(receipt.is_file())

    def test_nothing_goes_once_the_engine_on_disk_is_another(self):
        # This process's copy may be the older one now: a gateway may have just installed the newer.
        older = self.old_runtime()
        with (
            mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}),
            mock.patch.object(paths, "engine_identity", return_value="9.9.9-changed000000"),
        ):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
        self.assertTrue(older.exists())

    def test_a_copy_of_another_cli_build_stays(self):
        # Another checkout pinning that build may still need it: this engine's copy cannot give it.
        older = self.earlier_copy("1.0.34", cli_version="1.1.0")
        with mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
        self.assertTrue(older.exists())

    def test_a_copy_from_before_leases_stays(self):
        # Its workers, if any still run, hold no lease: only Setup's removal, with the broker stopped, takes it.
        older = self.earlier_copy("1.0.34", leased=False)
        with mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
        self.assertTrue(older.exists())
        self.assertFalse(copy_lease.path_for(older).exists(), "no lease file made for it either")

    def test_a_lease_file_left_without_its_copy_goes(self):
        (paths.DEPS_ROOT / "engine-runtime-1234567890ab.lease").write_text("")
        with mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}):
            prepared_copies.prune_prepared_copies()
        self.assertFalse((paths.DEPS_ROOT / "engine-runtime-1234567890ab.lease").exists())

    def test_without_this_engines_copy_nothing_is_touched(self):
        # A fresh install: no receipt, so no download folder is made either (the broker starts this beside its own).
        shutil.rmtree(paths.DEPS_ROOT)
        self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
        self.assertFalse(paths.DEPS_ROOT.exists())

    def test_a_copy_whose_lease_cannot_be_opened_is_left(self):
        older = self.old_runtime()
        real = copy_lease.unused

        def unreadable(copy, **kwargs):
            if copy == older:
                raise PermissionError(13, "Permission denied", str(copy_lease.path_for(copy)))
            return real(copy, **kwargs)

        with (
            mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}),
            mock.patch.object(copy_lease, "unused", unreadable),
        ):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)  # and no error reaches the worker starting
        self.assertTrue(older.exists())

    def test_nothing_goes_while_this_engines_copy_does_not_verify(self):
        older = self.old_runtime()
        with mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": False}):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
        self.assertTrue(older.exists())

    def test_nothing_goes_while_another_setup_holds_the_lock(self):
        older = self.old_runtime()
        busy = provision.ProvisionError("BUSY", "Another hermretro setup is running.")
        with (
            mock.patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}),
            mock.patch.object(provision, "lock", side_effect=busy),
        ):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
        self.assertTrue(older.exists())


class TheRealBuild(Refresh):
    """The whole path with only Node stubbed: a small bundled engine, an earlier copy, a new copy that verifies."""

    def setUp(self):
        super().setUp()
        self.original = paths.ENGINE_ROOT
        bundled = self.base / "bundled"
        files = {
            "package.json": '{"name": "hermretro-engine"}',
            "dist/server.js": "edited",
            "scripts/start-mcp.mjs": "",
            "scripts/chromatic-runtime.mjs": "",
            "src/events/gb-studio-events.json": "{}",
            "src/entry.js": "build input",
            **{f"{provision.CLI_DIR}/{name}": name for name in ("PROVENANCE.json", "NOTICE.md", "SBOM.json")},
        }
        for rel, text in files.items():
            (bundled / rel).parent.mkdir(parents=True, exist_ok=True)
            (bundled / rel).write_text(text)
        (bundled / "scripts" / "start-mcp.mjs").chmod(0o755)  # one the engine runs
        (bundled / "assets" / "devices").mkdir(parents=True)
        self.manifest = self.base / "manifest.json"
        self.files = files
        self.record_manifest(bundled, files)
        for patcher in (
            mock.patch.object(paths, "ENGINE_ROOT", bundled),
            mock.patch.object(paths, "ENGINE_MANIFEST", self.manifest),
            mock.patch.object(provision, "_node", return_value={}),
        ):
            patcher.start()
            self.addCleanup(patcher.stop)
        identity = mock.patch.object(paths, "ENGINE_IDENTITY", paths.engine_identity())
        identity.start()
        self.addCleanup(identity.stop)
        engine_check.verify_engine.cache_clear()
        self.addCleanup(engine_check.verify_engine.cache_clear)

    def record_manifest(self, bundled: Path, files) -> None:
        """The bundled engine's manifest, as tools/engine/manifest.py writes one: its entries and their digest."""
        entries = [
            {
                "path": rel,
                "type": "file",
                "mode": oct(stat.S_IMODE((bundled / rel).stat().st_mode)),
                "sha256": hashlib.sha256((bundled / rel).read_bytes()).hexdigest(),
            }
            for rel in files
        ]
        self.manifest.write_text(
            json.dumps({"entries": entries, "aggregate_sha256": engine_tree.manifest_digest(entries)})
        )

    def assert_waits_for_the_restart(self):
        self.assertFalse(prepared_copies.select_engine("/usr/bin/node")["check"]["verified"])
        self.assertFalse(paths.PREPARED_ENGINE.exists(), "a copy named for the loaded engine, made from another")
        self.assertEqual(list(paths.DEPS_ROOT.glob("*.staging-*")), [], "no staging left")
        with self.assertRaises(provision.ProvisionError) as raised:
            provision._prepare(TARGET, PINS, EXE, NOTICE)
        self.assertEqual(raised.exception.code, "ENGINE_CHANGED")
        # Nothing was marked unusable: once Hermes restarts, the same earlier copy gives its CLI.
        self.assertEqual(cli_cache._NOT_REUSABLE, set())

    def test_a_changed_engine_waits_for_the_restart(self):
        self.earlier_copy("1.0.33")
        (paths.ENGINE_ROOT / "dist" / "server.js").write_text("rebuilt")
        self.record_manifest(paths.ENGINE_ROOT, self.files)
        self.assert_waits_for_the_restart()

    def test_entries_rewritten_under_the_old_digest_publish_nothing(self):
        # A manifest merged by hand: new entries, the digest (and so the identity) of the old ones.
        self.earlier_copy("1.0.33")
        old = json.loads(self.manifest.read_text())["aggregate_sha256"]
        (paths.ENGINE_ROOT / "dist" / "server.js").write_text("rebuilt")
        self.record_manifest(paths.ENGINE_ROOT, self.files)
        manifest = json.loads(self.manifest.read_text())
        self.manifest.write_text(json.dumps({**manifest, "aggregate_sha256": old}))
        self.assertFalse(prepared_copies.select_engine("/usr/bin/node")["check"]["verified"])
        self.assertFalse(paths.PREPARED_ENGINE.exists())

    def test_an_engine_rebuilt_before_its_manifest_publishes_nothing(self):
        # tools/engine/bundle.mjs ran, manifest.py not yet: the identity is the same, the files are not.
        self.earlier_copy("1.0.33")
        engine_check.verify_engine()  # verified before the rebuild, and cached
        (paths.ENGINE_ROOT / "dist" / "server.js").write_text("rebuilt")
        self.assertFalse(prepared_copies.select_engine("/usr/bin/node")["check"]["verified"])
        self.assertFalse(paths.PREPARED_ENGINE.exists())
        with self.assertRaises(provision.ProvisionError) as raised:  # what is wrong is the manifest, not this process
            provision._prepare(TARGET, PINS, EXE, NOTICE)
        self.assertEqual(raised.exception.code, "ENGINE_NOT_VERIFIED")
        self.assertIn("changed dist/server.js", str(raised.exception))
        self.assertEqual(cli_cache._NOT_REUSABLE, set())

    def test_a_script_that_lost_its_execute_bit_publishes_nothing(self):
        self.earlier_copy("1.0.33")
        (paths.ENGINE_ROOT / "scripts" / "start-mcp.mjs").chmod(0o644)
        self.assertFalse(prepared_copies.select_engine("/usr/bin/node")["check"]["verified"])
        self.assertFalse(paths.PREPARED_ENGINE.exists())

    def test_a_copy_made_before_an_engine_change_no_longer_verifies(self):
        # Left by a process that loaded the old engine, and checked by one that still names it.
        self.earlier_copy("1.0.33")
        self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["prepared"])
        (paths.ENGINE_ROOT / "dist" / "server.js").write_text("rebuilt")
        self.record_manifest(paths.ENGINE_ROOT, self.files)
        self.assertEqual(
            engine_check.verify_prepared_engine()["detail"], "the engine changed since this process loaded it"
        )

    def test_an_executable_package_json_is_still_a_prepared_copy(self):
        # The runtime preserves the original package and its run bit.
        self.earlier_copy("1.0.33")
        (paths.ENGINE_ROOT / "package.json").chmod(0o755)
        self.record_manifest(paths.ENGINE_ROOT, self.files)
        with mock.patch.object(paths, "ENGINE_IDENTITY", paths.engine_identity()):  # loaded after the chmod
            self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["check"]["verified"])
            self.assertTrue(engine_check.verify_prepared_engine()["verified"])

    def test_a_copy_whose_script_lost_its_execute_bit_does_not_verify(self):
        self.earlier_copy("1.0.33")
        self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["prepared"])
        (paths.PREPARED_ENGINE / "scripts" / "start-mcp.mjs").chmod(0o644)
        self.assertEqual(engine_check.verify_prepared_engine()["detail"], "changed mode of scripts/start-mcp.mjs")

    def test_an_edit_while_the_copy_is_made_publishes_nothing(self):
        self.earlier_copy("1.0.33")
        real = prepared_copies.shutil.copy2

        def copy_then_edit(source, stage, *args, **kwargs):
            done = real(source, stage, *args, **kwargs)
            if Path(source) == paths.ENGINE_ROOT / "dist/server.js":
                (paths.ENGINE_ROOT / "dist" / "server.js").write_text("rebuilt")
                Path(stage).write_text("rebuilt")  # copied mid-edit
            return done

        with mock.patch.object(prepared_copies.shutil, "copy2", copy_then_edit):
            self.assertFalse(prepared_copies.select_engine("/usr/bin/node")["check"]["verified"])
        self.assertFalse(paths.PREPARED_ENGINE.exists())
        self.assertEqual(cli_cache._NOT_REUSABLE, set())

    def test_the_new_copy_verifies_and_is_chosen(self):
        source = self.earlier_copy("1.0.33")
        selection = prepared_copies.select_engine("/usr/bin/node")
        self.assertTrue(selection["prepared"], selection)
        self.assertEqual(selection["root"], paths.PREPARED_ENGINE)
        self.assertEqual((paths.PREPARED_ENGINE / "dist/server.js").read_text(), "edited")
        cli = provision.cli_root(TARGET, PINS)
        self.assertEqual(selection["cli"], cli)
        self.assertFalse((cli / "dist").exists())
        self.assertFalse((paths.PREPARED_ENGINE / provision.CLI_DIR / PINS["executable"]["path"]).exists())
        self.assertFalse((paths.PREPARED_ENGINE / "src/entry.js").exists())
        self.assertTrue((paths.PREPARED_ENGINE / "src/events/gb-studio-events.json").is_file())
        receipt = provision.read_receipt(cli)
        self.assertEqual((receipt["installed_at"], receipt["vendor_terms_accepted"]), ("2026-01-01T00:00:00Z", True))
        self.assertTrue(source.exists(), "the previous installation stays usable for downgrade")
        self.assertTrue((paths.DEPS_ROOT / "device-cli-1.0.33.json").exists())
        self.assertEqual(list(paths.DEPS_ROOT.glob("*.staging-*")), [], "no staging or old folder left")

    @unittest.skipUnless(node_discovery.find_node()["ok"], "no usable Node.js")
    def test_an_already_running_worker_starts_its_original_python_after_an_update(self):
        isolated_home(self)
        root = paths.ENGINE_ROOT
        for name in ("package.json", "scripts/start-mcp.mjs", "scripts/chromatic-runtime.mjs"):
            shutil.copy2(self.original / name, root / name)
        # Run the actual launcher, with a tiny MCP fixture that imports its Python package on the second request.
        (root / "dist/server.js").write_text("""
            import {createInterface} from "node:readline";
            import {execFileSync} from "node:child_process";
            const lines = createInterface({input: process.stdin});
            for await (const line of lines) {
              const {id, method, params} = JSON.parse(line);
              if (id === undefined) continue;
              const result = method === "initialize" ? {} : {
                output: execFileSync(params.python, ["-I", "scripts/emulator_worker.py"], {encoding:"utf8"}).trim()
              };
              console.log(JSON.stringify({id, result}));
            }
        """)
        python = {
            "scripts/emulator_worker.py": (
                "from pathlib import Path\nimport sys\nsys.path.insert(0, str(Path(__file__).parent))\n"
                "from emulator_worker.worker import marker\nprint(marker)"
            ),
            "scripts/emulator_worker/__init__.py": "",
            "scripts/emulator_worker/worker.py": "marker = 'original'",
        }
        for name, source in python.items():
            (root / name).parent.mkdir(parents=True, exist_ok=True)
            (root / name).write_text(source)
        self.record_manifest(root, self.files | python)
        with mock.patch.object(paths, "ENGINE_IDENTITY", paths.engine_identity()):
            broker = mock.Mock(node=node_discovery.find_node()["path"])
            engine = LaneManager(broker).new_engine("runtime-update")
            try:
                self.assertNotIn("HERMRETRO_CHROMATIC_CLI_DIR", engine._env)
                self.assertEqual(engine.engine_root, paths.PREPARED_ENGINE.resolve())
                (root / "scripts/emulator_worker/worker.py").write_text("marker = 'updated'")
                self.record_manifest(root, self.files | python)
                self.assertNotEqual(paths.engine_identity(), paths.ENGINE_IDENTITY)
                result = engine.request("start-python", {"python": sys.executable}, timeout=10)
                self.assertEqual(result["output"], "original")
            finally:
                engine.close()

    def test_a_copy_a_worker_runs_in_stays(self):
        source = self.old_runtime()
        lease = copy_lease.hold(source)  # a worker of another broker, still running in it
        try:
            self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["prepared"])
            self.assertEqual(prepared_copies.prune_prepared_copies(), 0)
            self.assertTrue(source.exists())
        finally:
            os.close(lease)  # the worker exits
        self.assertEqual(prepared_copies.prune_prepared_copies(), 1, "gone once the worker has")
        self.assertFalse(source.exists())

    def test_the_copy_a_worker_runs_in_is_not_replaced(self):
        self.earlier_copy("1.0.33")
        self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["prepared"])
        lease = copy_lease.hold(provision.cli_root(TARGET, PINS))
        self.addCleanup(os.close, lease)
        with self.assertRaises(provision.ProvisionError) as raised:
            provision._prepare(TARGET, PINS, EXE, NOTICE)  # repair of the same CLI
        self.assertEqual(raised.exception.code, "IN_USE")
        self.assertEqual((paths.PREPARED_ENGINE / "dist/server.js").read_text(), "edited")

    def test_an_update_during_admission_cannot_replace_the_resolver(self):
        original = provision._resolve

        def updated(root, node_path):
            (paths.ENGINE_ROOT / "scripts/chromatic-runtime.mjs").write_text("updated")
            original(root, node_path)

        with mock.patch.object(provision, "_resolve", updated), self.assertRaises(provision.ProvisionError) as raised:
            provision._prepare(TARGET, PINS, EXE, NOTICE)
        self.assertEqual(raised.exception.code, "ENGINE_NOT_VERIFIED")
        self.assertFalse(provision.cli_root(TARGET, PINS).exists())

    def test_an_interrupted_repair_restores_the_complete_installation(self):
        provision._prepare(TARGET, PINS, EXE, NOTICE, installed_at="before")
        cli = provision.cli_root(TARGET, PINS)
        original = os.replace

        def fail_publication(source, dest):
            if Path(source).name == "installation" and dest == cli:
                raise OSError("interrupted")
            original(source, dest)

        with mock.patch.object(os, "replace", side_effect=fail_publication), self.assertRaises(OSError):
            provision._prepare(TARGET, PINS, EXE, NOTICE, installed_at="after")
        self.assertTrue(provision.verified_cli(TARGET, PINS))
        self.assertEqual(provision.read_receipt(cli)["installed_at"], "before")
        self.assertFalse(paths.PREPARED_ENGINE.exists())

    def test_only_a_complete_accepted_standalone_install_reaches_the_worker(self):
        provision._prepare(TARGET, PINS, EXE, NOTICE)
        cli = provision.cli_root(TARGET, PINS)
        files = [path for path in (cli / provision.CLI_DIR).rglob("*") if path.is_file()]
        self.assertEqual(len(files), 5)
        for path in files:
            original = path.read_bytes()
            path.write_bytes(b"damaged")
            self.assertIsNone(cli_cache.choose(), path)
            path.write_bytes(original)
        self.assertEqual(cli_cache.choose(), cli)
        self.assertEqual(prepared_copies.summary()["device_cli"]["state"], "installed")
        self.assertFalse(paths.PREPARED_ENGINE.exists(), "status never creates a worker runtime")
        executable = cli / provision.CLI_DIR / PINS["executable"]["path"]
        executable.chmod(0o775)
        self.assertIsNone(cli_cache.choose())
        executable.chmod(0o755)
        receipt = provision.read_receipt(cli)
        paths.write_json_atomic(cli / "receipt.json", {**receipt, "vendor_terms_accepted": False})
        self.assertIsNone(cli_cache.choose())

    @staticmethod
    def cli_member(_archive, _name, pin):
        """The pinned CLI file a downloaded archive holds."""
        return EXE if pin is PINS["executable"] else NOTICE

    def install(self, answers: list) -> dict:
        """install_device_cli with the download stubbed; answers are the engine's checks' (_node), in turn. Whether the
        provision lock was held at each check goes in self.locked."""
        self.locked: list[bool] = []

        def node(*_args, **_kwargs):
            try:
                with provision.lock():
                    self.locked.append(False)
            except provision.ProvisionError:  # BUSY: held by the install
                self.locked.append(True)
            answer = answers.pop(0)
            if isinstance(answer, Exception):
                raise answer
            return answer

        with (
            mock.patch.object(provision, "_node", side_effect=node),
            mock.patch.object(provision, "_download", return_value=b"") as download,
            mock.patch.object(provision.tarfile, "open", mock.MagicMock()),
            mock.patch.object(provision, "_member", side_effect=self.cli_member),
        ):
            answer = provision.install_device_cli(True)
        self.downloads = download.call_count
        return answer

    def test_an_install_keeps_a_verified_copy_a_worker_runs_in(self):
        self.earlier_copy("1.0.33")
        self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["prepared"])
        lease = copy_lease.hold(provision.cli_root(TARGET, PINS))
        self.addCleanup(os.close, lease)
        self.assertTrue(self.install([RESOLVED])["installed"])
        self.assertEqual(self.downloads, 0, "nothing downloaded, nothing replaced")
        self.assertEqual(self.locked, [True])

    def test_a_copy_its_runtime_refuses_is_made_again(self):
        self.earlier_copy("1.0.33")
        self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["prepared"])
        refused = provision.ProvisionError("ENGINE_REFUSED", "group-writable package.json")
        # The kept copy's check, the new copy's admission, then its final check.
        self.assertTrue(self.install([refused, {}, RESOLVED])["installed"])
        self.assertEqual(self.downloads, 1)
        self.assertEqual(self.locked, [True, True, True], "the lock is held to the final check")

    def test_bytecode_beside_the_bundled_engine_stays_out_of_the_copy(self):
        self.earlier_copy("1.0.33")
        for rel in ("scripts/__pycache__/worker.cpython-314.pyc", "scripts/old.pyc"):
            (paths.ENGINE_ROOT / rel).parent.mkdir(parents=True, exist_ok=True)
            (paths.ENGINE_ROOT / rel).write_bytes(b"bytecode")
        self.assertTrue(prepared_copies.select_engine("/usr/bin/node")["prepared"])
        self.assertEqual(
            [p.name for p in paths.PREPARED_ENGINE.rglob("*") if p.name == "__pycache__" or p.suffix == ".pyc"], []
        )

    def test_a_bytecode_link_in_the_bundled_engine_is_refused_before_any_copy(self):
        self.earlier_copy("1.0.33")
        (paths.ENGINE_ROOT / "scripts" / "gone.pyc").symlink_to(self.base / "nowhere.pyc")
        selection = prepared_copies.select_engine("/usr/bin/node")
        self.assertFalse(selection["prepared"])
        self.assertIn("unexpected symlink scripts/gone.pyc", selection["check"]["detail"])
        self.assertFalse(paths.PREPARED_ENGINE.exists())
