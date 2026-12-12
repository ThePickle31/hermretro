"""Linux and macOS behave the same; Windows is refused cleanly. CI runs these on Linux and on macOS
(Apple Silicon and Intel), so each system's own branch is exercised for real."""

import importlib.util
import os
import secrets
import shutil
import socket
import subprocess
import sys
import tempfile
import unittest
from contextlib import contextmanager
from pathlib import Path
from unittest import mock

from backend.system import host as host_os

ROOT = Path(__file__).resolve().parents[3]


@contextmanager
def short_base():
    """A short private folder in /tmp named in hex: a temp parent whose path holds `src` is refused."""
    base = Path("/tmp").resolve() / f"hr-{secrets.token_hex(4)}"
    base.mkdir(mode=0o700)
    try:
        yield base
    finally:
        shutil.rmtree(base)


class HostOs(unittest.TestCase):
    def test_boot_identity_is_shared_by_gateway_processes(self):
        other = subprocess.check_output(
            [sys.executable, "-B", "-c", "from backend.system.host import boot_id; print(boot_id())"],
            cwd=ROOT,
            text=True,
        ).strip()
        self.assertIsNotNone(host_os.boot_id())
        self.assertEqual(host_os.boot_id(), other)

    def test_the_kernel_names_the_peer_of_a_unix_socket(self):
        left, right = socket.socketpair(socket.AF_UNIX, socket.SOCK_STREAM)
        with left, right:
            pid, uid = host_os.peer_credentials(left)
        self.assertEqual(uid, os.getuid())
        self.assertEqual(pid, os.getpid())

    def test_a_short_trusted_temp_parent_needs_no_replacement(self):
        with short_base() as base:
            self.assertIsNone(host_os.engine_tempdir({"TMPDIR": str(base)}))

    def test_a_short_symlink_to_a_deep_temp_parent_gets_a_private_replacement(self):
        with short_base() as parent:
            deep = parent / ("x" * 120)
            deep.mkdir()
            link = parent / "short"
            link.symlink_to(deep, target_is_directory=True)
            replacement = host_os.engine_tempdir({"TMPDIR": str(link)})
            assert replacement is not None
            with replacement as directory:
                path = Path(directory)
                self.assertEqual(path, path.resolve())
                self.assertEqual(path.parent, Path("/tmp").resolve())
                self.assertTrue(path.name.startswith(f"hrt-{os.getpid()}-"), "named for the broker that owns it")
                self.assertLessEqual(len(os.fsencode(path)), 64)
                self.assertEqual(path.stat().st_uid, os.getuid())
                self.assertEqual(path.stat().st_mode & 0o777, 0o700)
            self.assertFalse(path.exists())
            self.assertTrue(link.is_symlink())
            self.assertTrue(deep.is_dir())

    def test_a_temp_parent_whose_path_holds_src_gets_a_replacement_without_src(self):
        with short_base() as base:
            inherited = base / "src"
            inherited.mkdir(mode=0o700)
            self.assertTrue(host_os.engine_temp_ready({"TMPDIR": str(inherited)}))
            replacement = host_os.engine_tempdir({"TMPDIR": str(inherited)})
            assert replacement is not None, "GB Studio would put every object file beside the first src"
            with replacement as directory:
                path = Path(directory)
                self.assertEqual(path.parent, Path("/tmp").resolve())
                self.assertTrue(path.name.startswith(f"hrt-{os.getpid()}-"))
                self.assertNotIn("src", directory)
            self.assertFalse(path.exists())

    def test_a_fallback_whose_name_holds_src_is_removed_for_another(self):
        real = tempfile.TemporaryDirectory
        made = []

        def make(**options):
            made.append(real(suffix=None if made else "src", **options))
            return made[-1]

        with mock.patch.object(host_os.tempfile, "TemporaryDirectory", side_effect=make):
            replacement = host_os.engine_tempdir({"TMPDIR": "/does-not-exist"})
        assert replacement is not None
        with replacement as directory:
            self.assertIs(replacement, made[-1])
            self.assertNotIn("src", directory)
        self.assertGreater(len(made), 1)
        self.assertFalse(Path(made[0].name).exists())

    def test_an_owner_only_folder_under_a_replaceable_ancestor_is_never_a_fallback(self):
        # Another user who can write the non-sticky ancestor could rename the private folder away and put their
        # own in its place after a worker was given its name.
        with short_base() as base:
            shared = base / "shared"
            shared.mkdir()
            shared.chmod(0o777)  # writable by everyone, no sticky bit
            leaf = shared / "run"
            leaf.mkdir(mode=0o700)
            deep = base / ("x" * 120)
            deep.mkdir()
            self.assertEqual(leaf.stat().st_mode & 0o777, 0o700, "the leaf alone looks private")
            self.assertIsNone(host_os._short_temp_parent(str(leaf)))
            replacement = host_os.engine_tempdir({"TMPDIR": str(deep), "XDG_RUNTIME_DIR": str(leaf)})
            assert replacement is not None
            with replacement as directory:
                self.assertEqual(Path(directory).parent, Path("/tmp").resolve(), "the environment's folder was used")
            with mock.patch.object(host_os, "SYSTEM_TEMP", str(leaf)):
                self.assertFalse(host_os.engine_temp_ready({"TMPDIR": str(deep)}))
                with self.assertRaises(OSError):
                    host_os.engine_tempdir({"TMPDIR": str(deep)})
            self.assertEqual(list(leaf.iterdir()), [])

    def test_temp_unavailable_reports_the_fix(self):
        with mock.patch.object(host_os, "_short_temp_parent", return_value=None):
            with self.assertRaisesRegex(OSError, "short, writable temporary directory.*TMPDIR"):
                host_os.engine_tempdir({"TMPDIR": "/does-not-exist"})

    def test_inherited_temp_does_not_keep_a_parent_or_alias_that_others_can_replace(self):
        with short_base() as root:
            shared = root / "shared"
            shared.mkdir()
            shared.chmod(0o777)
            leaf = shared / "leaf"
            leaf.mkdir(mode=0o700)
            stable = root / "stable"
            stable.mkdir(mode=0o700)
            link = shared / "link"
            link.symlink_to(stable, target_is_directory=True)
            for inherited in (leaf, link):
                with self.subTest(inherited=inherited):
                    replacement = host_os.engine_tempdir({"TMPDIR": str(inherited)})
                    assert replacement is not None, "the worker should not inherit a replaceable path"
                    with replacement as directory:
                        self.assertEqual(Path(directory).parent, Path("/tmp").resolve())

    def test_linux_and_macos_are_supported_and_windows_is_not(self):
        for name in ("linux", "darwin"):
            with (
                mock.patch.object(host_os, "LINUX", name == "linux"),
                mock.patch.object(host_os, "MACOS", name == "darwin"),
            ):
                self.assertIsNone(host_os.unsupported_reason())
        with (
            mock.patch.object(host_os, "LINUX", False),
            mock.patch.object(host_os, "MACOS", False),
            mock.patch.object(host_os.sys, "platform", "win32"),
        ):
            self.assertIn("Windows is not supported", host_os.unsupported_reason() or "")

    def test_the_cli_download_matches_the_nodejs_that_runs_it(self):
        from backend.toolchain import provision

        with (
            mock.patch.object(provision, "_node_platform", return_value=("darwin", "x64")),
            mock.patch.object(host_os, "native_arch", return_value="arm64"),
        ):
            self.assertEqual(provision.host_target()["target"], "darwin-x64")
        with mock.patch.object(provision, "_node_platform", return_value=("darwin", "arm64")):
            self.assertEqual(provision.host_target()["target"], "darwin-arm64")

    def test_architecture_is_the_computers_own_even_under_rosetta(self):
        self.assertIn(host_os.native_arch(), ("arm64", "x64"))
        with (
            mock.patch.object(host_os.platform, "machine", return_value="x86_64"),
            mock.patch.object(host_os, "MACOS", True),
            mock.patch.object(host_os, "rosetta", return_value=True),
        ):
            self.assertEqual(host_os.native_arch(), "arm64")
        with (
            mock.patch.object(host_os.platform, "machine", return_value="x86_64"),
            mock.patch.object(host_os, "MACOS", False),
        ):
            self.assertEqual(host_os.native_arch(), "x64")

    def test_windows_gets_one_sentence_from_register_and_imports_nothing(self):
        spec = importlib.util.spec_from_file_location(
            "hermretro_on_windows", ROOT / "__init__.py", submodule_search_locations=[str(ROOT)]
        )
        assert spec is not None and spec.loader is not None
        module = importlib.util.module_from_spec(spec)
        with (
            mock.patch.object(host_os, "LINUX", False),
            mock.patch.object(host_os, "MACOS", False),
            mock.patch.object(host_os.sys, "platform", "win32"),
            mock.patch.dict(sys.modules, {"hermretro_on_windows.backend.system.host": host_os}),
        ):
            spec.loader.exec_module(module)
        self.assertNotIn("hermretro_on_windows.backend.hermes.host", sys.modules)
        with self.assertRaises(RuntimeError) as caught:
            module.register(object())
        self.assertIn("Linux and macOS", str(caught.exception))
