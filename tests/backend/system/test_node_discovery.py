import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.system import node_discovery, paths


class NodeDiscovery(unittest.TestCase):
    def test_custom_hermes_home_detects_node_installed_or_replaced_while_the_app_is_open(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            root = base / "custom-hermes"
            node = root / "tools" / "node-24.1.0-platform" / "bin" / "node"
            env = {
                "HOME": tmp,
                "HERMES_HOME": str(root / "profiles" / "hermretro"),
                "PATH": "",
                "GB_STUDIO_SETUP_ROOT": str(base / "setup"),
            }
            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, env, clear=True),
                mock.patch.object(paths.hermes_home, "asked", return_value=None),
                mock.patch.object(
                    node_discovery, "_node_stamp", side_effect=lambda p: real_stamp(p) if p == str(node) else None
                ),
                mock.patch.object(node_discovery, "_node_version", wraps=node_discovery._node_version) as probe,
            ):
                self.assertFalse(node_discovery.find_node()["ok"])
                node.parent.mkdir(parents=True)
                node.write_text("#!/bin/sh\necho v24.1.0\n")
                node.chmod(0o755)
                first = node_discovery.find_node()
                self.assertEqual((first["path"], first["version"], first["ok"]), (str(node), "24.1.0", True))
                self.assertEqual(node_discovery.find_node(), first)
                self.assertEqual(probe.call_count, 1, "polling does not run another version probe")
                replacement = node.with_name("new-node")
                replacement.write_text("#!/bin/sh\necho v25.9.1\n")
                replacement.chmod(0o755)
                replacement.replace(node)
                self.assertEqual(node_discovery.find_node()["version"], "25.9.1")
                self.assertEqual(probe.call_count, 2)

    def test_node_in_the_conventional_store_is_found_when_hermes_lives_elsewhere(self):
        # An older install: Hermes's root is a custom one, and Node is only in ~/.hermes/tools.
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            node = base / ".hermes" / "tools" / "node-99.1.2-linux-x64" / "bin" / "node"
            node.parent.mkdir(parents=True)
            node.write_text("#!/bin/sh\necho v99.1.2\n")
            node.chmod(0o755)
            env = {
                "HOME": tmp,
                "HERMES_HOME": str(base / "custom-hermes" / "profiles" / "hermretro"),
                "PATH": "",
                "GB_STUDIO_SETUP_ROOT": str(base / "setup"),
            }
            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, env, clear=True),
                mock.patch.object(paths.hermes_home, "asked", return_value=None),
                mock.patch.object(
                    node_discovery, "_node_stamp", side_effect=lambda p: real_stamp(p) if p == str(node) else None
                ),
            ):
                found = node_discovery.find_node()
            self.assertEqual((found["path"], found["version"], found["ok"]), (str(node), "99.1.2", True))

    def test_node_is_found_in_the_setup_folder_named_when_it_is_looked_for(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            node = base / "setup" / "node" / "v98.7.6" / "bin" / "node"
            node.parent.mkdir(parents=True)
            node.write_text("#!/bin/sh\necho v98.7.6\n")
            node.chmod(0o755)
            env = {
                "HOME": tmp,
                "HERMES_HOME": str(base / "hermes" / "profiles" / "hermretro"),
                "PATH": "",
                "GB_STUDIO_SETUP_ROOT": str(base / "setup"),
            }
            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, env, clear=True),
                mock.patch.object(paths.hermes_home, "asked", return_value=None),
                mock.patch.object(
                    node_discovery, "_node_stamp", side_effect=lambda p: real_stamp(p) if p == str(node) else None
                ),
            ):
                found = node_discovery.find_node()
            self.assertEqual((found["path"], found["version"], found["ok"]), (str(node), "98.7.6", True))

    def test_a_failed_candidate_before_a_working_one_is_not_probed_on_every_lookup(self):
        self.addCleanup(node_discovery._failed_probes.clear)
        with tempfile.TemporaryDirectory() as tmp:
            stalled, working = Path(tmp) / "shim" / "node", Path(tmp) / "bin" / "node"
            for node, version in ((stalled, "stalls"), (working, "v24.1.0")):
                node.parent.mkdir()
                node.write_text(f"#!/bin/sh\necho {version}\n")
                node.chmod(0o755)
            probed: list[str] = []

            def probe(path):  # the stalled shim times out after 10 s in real life
                probed.append(path)
                return (24, 1, 0) if path == str(working) else None

            real_stamp = node_discovery._node_stamp
            with (
                mock.patch.dict(os.environ, {"HERMRETRO_NODE": str(stalled), "PATH": str(working.parent), "HOME": tmp}),
                mock.patch.object(
                    node_discovery,
                    "_node_stamp",
                    side_effect=lambda p: real_stamp(p) if p in (str(stalled), str(working)) else None,
                ),
                mock.patch.object(node_discovery, "_node_version", side_effect=probe),
            ):
                for _ in range(3):
                    self.assertEqual(node_discovery.find_node()["path"], str(working))
                self.assertEqual(probed.count(str(stalled)), 1, "the failed candidate was probed again at once")
                stalled.write_text("#!/bin/sh\necho v24.2.0 \n")  # changed: probe it now
                node_discovery.find_node()
                self.assertEqual(probed.count(str(stalled)), 2)
                node_discovery.find_node()
                self.assertEqual(probed.count(str(stalled)), 2)
                with mock.patch.object(node_discovery, "PROBE_RETRY_SECONDS", 0):  # and again once the cooldown is over
                    node_discovery.find_node()
                self.assertEqual(probed.count(str(stalled)), 3)
                self.assertEqual(probed.count(str(working)), 1, "the working one stays cached")
