"""The optional check wrapper forwards its options and verifies kernel resource controls."""

import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))

import check  # noqa: E402 - tools/check.py is imported from its own folder

resources = check.check_resources


class BoundedChecks(unittest.TestCase):
    def test_bounded_fix_is_launched_with_literal_arguments_before_it_can_write(self):
        with (
            mock.patch.object(resources, "run_bounded", return_value=7) as launch,
            mock.patch.object(check, "fix", side_effect=AssertionError("fix escaped the scope")),
        ):
            self.assertEqual(check.main(["fix", "--bounded", "--strict", "--hermes-source=/tmp/$source dir"]), 7)
        launch.assert_called_once_with(ROOT, ["--strict", "--hermes-source=/tmp/$source dir", "fix"])

    def test_kernel_controls_must_match_and_leave_room_in_shared_cgroup(self):
        with tempfile.TemporaryDirectory() as temp, mock.patch.object(resources, "CGROUP_ROOT", Path(temp)):
            parent = Path(temp) / "app.slice"
            group = parent / "check.scope"
            group.mkdir(parents=True)
            (parent / "memory.max").write_text("max\n")
            memory = resources.MAX_MEMORY
            (group / "memory.max").write_text(f"{memory}\n")
            (group / "memory.swap.max").write_text(f"{resources.MAX_SWAP}\n")
            (group / "memory.oom.group").write_text("1\n")
            resources._verify_scope(group, memory)

            (group / "memory.swap.max").write_text("max\n")
            with self.assertRaisesRegex(OSError, "memory.swap.max"):
                resources._verify_scope(group, memory)
            (group / "memory.swap.max").write_text(f"{resources.MAX_SWAP}\n")
            (parent / "memory.max").write_text(f"{memory}\n")
            (parent / "memory.current").write_text("0\n")
            with self.assertRaisesRegex(OSError, "shared systemd memory limit"):
                resources._verify_scope(group, memory)

            (parent / "memory.max").write_text(f"{8 * 1024 * resources.MIB}\n")
            (parent / "memory.current").write_text(f"{5 * 1024 * resources.MIB}\n")
            with self.assertRaisesRegex(OSError, "shared systemd memory limit"):
                resources._verify_scope(group, memory)
            (parent / "memory.current").write_text(f"{1024 * resources.MIB}\n")
            resources._verify_scope(group, memory)

    def test_signal_status_and_cleanup_name_the_scope_that_was_launched(self):
        calls = []

        def run(command, **kwargs):
            if command == ["systemd-run", "--version"]:
                return subprocess.CompletedProcess(command, 0, "systemd 254")
            calls.append(command)
            if command[0] == "systemd-run":
                return subprocess.CompletedProcess(command, -9)
            if "show" in command:
                return subprocess.CompletedProcess(command, 0, f"/app.slice/{command[-1]}\n")
            return subprocess.CompletedProcess(command, 0)

        with (
            mock.patch.object(resources.sys, "platform", "linux"),
            mock.patch.object(resources.shutil, "which", side_effect=lambda name: name),
            mock.patch.object(resources.Path, "is_file", return_value=True),
            mock.patch.object(resources.os, "sysconf", side_effect=[8 * 1024**2, 4096], create=True),
            mock.patch.object(resources.subprocess, "run", side_effect=run),
        ):
            self.assertEqual(resources.run_bounded(ROOT, ["engine"]), 137)
        launch, show, stop = calls
        unit = next(flag.split("=")[1] for flag in launch if flag.startswith("--unit="))
        self.assertIn("--expand-environment=no", launch)
        self.assertEqual(launch[-2:], [str(ROOT / "tools" / "check.py"), "engine"])
        self.assertEqual(show[-1], unit)
        self.assertEqual(stop, ["systemctl", "--user", "stop", unit])
