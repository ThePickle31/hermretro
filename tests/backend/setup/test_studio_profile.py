"""The dedicated hermretro profile: what the page is told, and what finishing it does."""

import json
import shutil
import os
import sys
import unittest
import unittest.mock
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.system import paths  # noqa: E402 - the repository root goes on sys.path first
from backend.setup import studio_profile as sp  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.setup.studio_fixture import StudioFixture  # noqa: E402 - the repository root goes on sys.path first


class StudioProfile(StudioFixture):
    def test_the_page_is_told_which_profile_answers_and_whether_the_studio_exists(self):
        told = sp.describe(self.home, self.target)
        self.assertEqual((told["name"], told["is_studio"]), ("work", False))
        self.assertEqual(
            told["studio"],
            {
                "name": "hermretro",
                "exists": False,
                "installed": False,
                "ours": False,
                "conflict": False,
                "claude_login": None,
            },
        )
        self.assertTrue(sp.describe(self.target)["is_studio"])
        self.assertEqual(sp.profile_name(self.base), "default")

    def test_the_page_is_told_which_profile_installed_the_copy_it_runs(self):
        root = self.base
        installed = self.home / "plugins" / "hermretro"
        installed.mkdir()
        self.assertEqual(sp.installed_in(installed), {"profile": "work", "linked": False})
        (root / "plugins" / "hermretro").mkdir(parents=True)
        self.assertEqual(sp.installed_in(root / "plugins" / "hermretro"), {"profile": "default", "linked": False})
        # The studio profile links the installed copy in: the update still runs where it was installed.
        (self.target / "plugins").mkdir(parents=True)
        (self.target / "plugins" / "hermretro").symlink_to(installed, target_is_directory=True)
        self.assertEqual(sp.installed_in(self.target / "plugins" / "hermretro"), {"profile": "work", "linked": False})
        # A development checkout linked in from elsewhere: Hermes does not update it.
        checkout = root / "projects" / "hermretro"
        checkout.mkdir(parents=True)
        self.assertEqual(sp.installed_in(checkout), {"profile": None, "linked": True})

    def test_finishing_needs_the_profile_to_exist(self):
        with self.assertRaises(sp.StudioProfileError) as raised:
            self.finish()
        self.assertEqual(raised.exception.code, "NOT_CREATED")

    def test_a_profile_of_that_name_made_by_someone_else_is_left_alone(self):
        for description in ("my own profile", "hermretro: my own notes"):  # the second only resembles ours
            with self.subTest(description=description):
                shutil.rmtree(self.target, ignore_errors=True)
                self.created(description=description)
                with self.assertRaises(sp.StudioProfileError) as raised:
                    self.finish()
                self.assertEqual(raised.exception.code, "NAME_TAKEN")
                self.assertFalse((self.target / "plugins").exists())
                self.assertEqual((self.target / "SOUL.md").read_text(), "default soul")
                self.assertEqual(self.commands, [])

    def test_creation_links_the_plugin_carries_model_providers_and_sets_the_tools(self):
        result = self.finish(create=True)
        self.assertEqual(
            (result["ok"], result["providers"], result["disabled_toolsets"]),
            (
                True,
                ["my-provider"],
                ["tts", "connections", "computer_use", "cronjob", "code_execution", "memory", "browser"],
            ),
        )
        self.assertEqual((self.target / "plugins" / paths.PLUGIN_ID).resolve(), paths.PLUGIN_ROOT.resolve())
        self.assertEqual(
            (self.target / "plugins" / "my-provider").resolve(), (self.home / "plugins" / "my-provider").resolve()
        )
        self.assertFalse((self.target / "plugins" / "other").exists())  # not a model provider
        # Config is changed only through the hermes command, in the new profile.
        staging = self.commands[0][0]
        self.assertEqual(staging.parent, self.target.parent)
        self.assertTrue(staging.name.startswith(".hermretro-"))
        self.assertFalse(staging.exists())
        self.assertEqual(
            self.commands,
            [
                (staging, ("plugins", "enable", paths.PLUGIN_ID)),
                (staging, ("plugins", "enable", "my-provider")),
                (
                    staging,
                    (
                        "config",
                        "set",
                        "agent.disabled_toolsets",
                        '["tts", "connections", "computer_use", "cronjob", "code_execution", "memory", "browser"]',
                    ),
                ),
                (staging, ("skills", "opt-out")),
                (staging, ("config", "set", "auxiliary.background_review.enabled", "false")),
                (staging, ("config", "set", "curator.enabled", "false")),
                (staging, ("config", "set", "approvals.mode", "smart")),
                (staging, ("config", "set", "compression.threshold_tokens", "300000")),
                (staging, ("config", "set", "terminal.cwd", str((self.target / "workspace").resolve()))),
            ],
        )
        self.assertEqual(
            self.read_config(self.target),
            {
                "model": {"provider": "example"},
                "agent": {"disabled_toolsets": json.dumps(list(sp.DISABLED_TOOLSETS))},
                "compression": {"threshold_tokens": 300000},
                "memory": {"memory_enabled": False, "user_profile_enabled": False},
                "terminal": {"cwd": str((self.target / "workspace").resolve())},
            },
        )
        self.assertEqual(self.notifications, [self.target])
        self.assertTrue((self.target / "workspace").is_dir())
        self.assertEqual(list((self.target / "workspace").iterdir()), [])
        self.assertEqual(result["workspace"], str((self.target / "workspace").resolve()))
        self.assertIn("You are hermretro", (self.target / "SOUL.md").read_text())
        marker = json.loads((self.target / sp.MARKER).read_text())
        self.assertEqual(marker["from_profile"], "work")
        self.assertEqual(
            marker["disabled_toolsets"], list(sp.DISABLED_TOOLSETS), "the list given, so it is migrated once"
        )
        self.assertEqual(
            sp.describe(self.home, self.target)["studio"],
            {
                "name": "hermretro",
                "exists": True,
                "installed": True,
                "ours": True,
                "conflict": False,
                "claude_login": None,
            },
        )
        # Nothing in the profile the plugin was installed into was touched.
        self.assertEqual(sorted(p.name for p in (self.home / "plugins").iterdir()), ["my-provider", "other"])

    def test_setup_copies_the_provider_routes_and_links_a_provider_hermes_installed_there(self):
        (self.home / "config.yaml").write_text(json.dumps({"delegation": {"provider": "my-provider", "model": "m"}}))
        self.created()
        own_settings = {"settings": {"region": "studio-only"}}
        (self.target / "config.yaml").write_text(json.dumps({"plugins": {"entries": {"my-provider": own_settings}}}))
        installed = self.target / "plugins" / "my-provider"
        installed.mkdir(parents=True)
        (installed / "plugin.yaml").write_text("name: my-provider\nkind: model-provider\nversion: 2\n")
        (self.target / "plugins" / ".install-metadata.json").write_text(json.dumps({"my-provider": {"pinned": True}}))

        def run(target, *args):
            self.run_command(target, *args)
            if args[:2] == ("plugins", "remove"):
                shutil.rmtree(target / "plugins" / args[2])

        result = self.finish(run=run)
        commands = [args for _target, args in self.commands]
        removed = commands.index(("plugins", "remove", "my-provider"))
        self.assertLess(removed, commands.index(("plugins", "enable", "my-provider")))
        self.assertEqual(installed.resolve(), (self.home / "plugins" / "my-provider").resolve())
        self.assertIn(("config", "set", "delegation.provider", "my-provider"), commands)
        self.assertIn(("config", "set", "delegation.model", "m"), commands)
        # Removing the plugin drops its settings in Hermes: the studio's own are put back after the link.
        restored = commands.index(("config", "set", "plugins.entries.my-provider", json.dumps(own_settings)))
        self.assertLess(removed, restored)
        self.assertEqual(result["provider_sync"]["changed"], ["delegation"])

    def test_links_to_copies_that_are_gone_are_replaced_and_a_link_to_another_copy_is_not(self):
        self.created()
        gone = self.base / "profiles" / "deleted"
        for name in (paths.PLUGIN_ID, "my-provider"):
            (self.target / "plugins").mkdir(exist_ok=True)
            (self.target / "plugins" / name).symlink_to(gone / "plugins" / name)
        self.assertTrue(self.finish()["ok"])
        self.assertEqual((self.target / "plugins" / paths.PLUGIN_ID).resolve(), paths.PLUGIN_ROOT.resolve())
        self.assertEqual(
            (self.target / "plugins" / "my-provider").resolve(), (self.home / "plugins" / "my-provider").resolve()
        )
        # A folder that is still there and holds no plugin is not this plugin's to replace.
        elsewhere = self.base / "profiles" / "other" / "plugins" / "my-provider"
        elsewhere.mkdir(parents=True)
        link = self.target / "plugins" / "my-provider"
        link.unlink()
        link.symlink_to(elsewhere)
        with self.assertRaises(sp.StudioProfileError) as raised:
            self.finish()
        self.assertEqual(raised.exception.code, "LINK_BLOCKED")
        self.assertEqual(link.resolve(), elsewhere.resolve())

    def test_a_link_whose_copy_cannot_be_read_just_now_is_kept(self):
        self.created()
        link = self.target / "plugins" / "my-provider"
        link.parent.mkdir()
        link.symlink_to(self.base / "unplugged" / "my-provider")
        stat = type(link).stat

        def unreadable(path, *, follow_symlinks=True):
            if path == link and follow_symlinks:
                raise PermissionError(13, "Permission denied")
            return stat(path, follow_symlinks=follow_symlinks)

        with unittest.mock.patch.object(type(link), "stat", unreadable):
            with self.assertRaises(sp.StudioProfileError) as raised:
                self.finish()
        self.assertEqual(raised.exception.code, "LINK_FAILED")
        self.assertEqual(link.readlink(), self.base / "unplugged" / "my-provider")

    def test_a_link_that_cannot_be_removed_is_a_link_failure(self):
        self.created()
        link = self.target / "plugins" / "my-provider"
        link.parent.mkdir()
        link.symlink_to(self.base / "gone" / "my-provider")
        with unittest.mock.patch.object(type(link), "unlink", side_effect=PermissionError(13, "Permission denied")):
            with self.assertRaises(sp.StudioProfileError) as raised:
                self.finish()
        self.assertEqual(raised.exception.code, "LINK_FAILED")
        self.assertTrue(link.is_symlink())

    def test_a_provider_the_user_put_in_the_studio_profile_is_left_alone(self):
        self.created()
        own = self.target / "plugins" / "my-provider"
        own.mkdir(parents=True)
        (own / "plugin.yaml").write_text("name: my-provider\nkind: model-provider\n")
        self.finish()
        self.assertNotIn(("plugins", "remove", "my-provider"), [args for _target, args in self.commands])
        self.assertFalse(own.is_symlink())

    def test_running_it_again_is_safe_and_keeps_an_edited_soul(self):
        self.created()
        self.finish()
        (self.target / "SOUL.md").write_text("edited by the user")
        (self.target / "config.yaml").write_text('{"agent": {"max_turns": 47}}')
        self.commands.clear()
        again = self.finish()
        self.assertFalse(any("agent.max_turns" in args for _target, args in self.commands))
        self.assertEqual((again["ok"], again["soul_written"]), (True, False))
        self.assertEqual((self.target / "SOUL.md").read_text(), "edited by the user")
        self.assertEqual(self.read_config(self.target)["agent"]["max_turns"], 47)

    def test_a_repair_removes_the_turn_limit_an_earlier_release_seeded(self):
        self.created()
        self.finish()
        config = {
            "agent": {"max_turns": 1000, "other": 1},
            "memory": {"memory_enabled": False, "user_profile_enabled": False},
        }
        (self.target / "config.yaml").write_text(json.dumps(config))
        self.written.clear()
        self.assertTrue(self.finish()["ok"])
        self.assertEqual(self.read_config(self.target)["agent"].get("other"), 1)
        self.assertNotIn("max_turns", self.read_config(self.target)["agent"])
        self.assertEqual(self.written, [("agent.max_turns", None)])

    def test_a_repair_keeps_the_toolsets_and_the_starting_folder_the_user_chose(self):
        self.created()
        self.finish()
        given = json.dumps(list(sp.DISABLED_TOOLSETS))
        workspace = str((self.target / "workspace").resolve())
        self.assertEqual(self.read_config(self.target)["agent"]["disabled_toolsets"], given)
        self.assertEqual(self.read_config(self.target)["terminal"], {"cwd": workspace})
        # Still as the plugin gave them: set again, and the marker records the list.
        self.commands.clear()
        self.finish()
        settings = [args[2] for _target, args in self.commands if args[:2] == ("config", "set")]
        self.assertIn("agent.disabled_toolsets", settings)
        self.assertIn("terminal.cwd", settings)
        self.assertEqual(json.loads((self.target / sp.MARKER).read_text())["workspace"], workspace)
        # The user's own: kept, and the marker still says what the plugin gave, so no later release replaces it. The
        # folder is kept while it is not there too (a drive that is not plugged in).
        # A folder of the user's named like the profile's is theirs too.
        for own, own_folder in (
            (["tts"], self.base / "drive" / "my games"),
            ([], self.base / "drive" / sp.STUDIO_PROFILE / "workspace"),
        ):
            with self.subTest(own=own):
                config = {"agent": {"disabled_toolsets": own}, "terminal": {"cwd": str(own_folder)}}
                (self.target / "config.yaml").write_text(json.dumps(config))
                self.commands.clear()
                self.finish()
                settings = [args[2] for _target, args in self.commands if args[:2] == ("config", "set")]
                self.assertNotIn("agent.disabled_toolsets", settings)
                self.assertNotIn("terminal.cwd", settings)
                self.assertIn("approvals.mode", settings, "the approval prompt stays pinned")
                self.assertEqual(self.read_config(self.target)["agent"]["disabled_toolsets"], own)
                self.assertEqual(self.read_config(self.target)["terminal"]["cwd"], str(own_folder))
                marker = json.loads((self.target / sp.MARKER).read_text())
                self.assertEqual(marker["disabled_toolsets"], list(sp.DISABLED_TOOLSETS))
                self.assertEqual(marker["workspace"], workspace)
        # A list an earlier release gave gets this release's, as registering in the profile would; this release's
        # list set by the user of such a profile is theirs, and the marker goes on saying so.
        older = ["tts", "connections", "computer_use", "cronjob"]
        legacy = {"made_by": "hermretro", "from_profile": "work"}
        (self.target / "config.yaml").write_text(
            json.dumps({"agent": {"disabled_toolsets": list(sp.DISABLED_TOOLSETS)}})
        )
        (self.target / sp.MARKER).write_text(json.dumps(legacy))
        self.commands.clear()
        self.finish()
        self.assertNotIn("agent.disabled_toolsets", [args[2] for _target, args in self.commands if len(args) > 2])
        self.assertNotIn("disabled_toolsets", json.loads((self.target / sp.MARKER).read_text()))
        (self.target / "config.yaml").write_text(json.dumps({"agent": {"disabled_toolsets": older}}))
        self.finish()
        self.assertEqual(self.read_config(self.target)["agent"]["disabled_toolsets"], given)
        self.assertEqual(
            json.loads((self.target / sp.MARKER).read_text())["disabled_toolsets"], list(sp.DISABLED_TOOLSETS)
        )

    def test_a_repair_gives_the_workspace_back_when_chats_have_nowhere_to_start(self):
        self.created()
        self.finish()
        workspace = str((self.target / "workspace").resolve())
        moved = str(self.base / "old home" / "profiles" / sp.STUDIO_PROFILE / "workspace")  # the Hermes home moved
        for broken in ({}, {"terminal": {"cwd": moved}}, {"terminal": {"cwd": "."}}):
            with self.subTest(broken=broken):
                (self.target / "config.yaml").write_text(json.dumps(broken))
                marker = json.loads((self.target / sp.MARKER).read_text())
                (self.target / sp.MARKER).write_text(json.dumps({**marker, "workspace": moved}))
                self.finish()
                self.assertEqual(self.read_config(self.target)["terminal"]["cwd"], workspace)
                self.assertEqual(json.loads((self.target / sp.MARKER).read_text())["workspace"], workspace)
        # The new workspace, set by the user before the repair of a moved profile, is theirs: the record stays.
        (self.target / "config.yaml").write_text(json.dumps({"terminal": {"cwd": workspace}}))
        (self.target / sp.MARKER).write_text(json.dumps({**marker, "workspace": moved}))
        self.commands.clear()
        self.finish()
        self.assertNotIn("terminal.cwd", [args[2] for _target, args in self.commands if len(args) > 2])
        self.assertEqual(json.loads((self.target / sp.MARKER).read_text())["workspace"], moved)
        # A marker from before the workspace was recorded: a folder that only looks like one is the user's.
        (self.target / "config.yaml").write_text(json.dumps({"terminal": {"cwd": moved}}))
        marker.pop("workspace")
        (self.target / sp.MARKER).write_text(json.dumps(marker))
        self.finish()
        self.assertEqual(self.read_config(self.target)["terminal"]["cwd"], moved)

    def test_an_existing_studio_gets_the_compaction_cap_and_a_cap_of_its_own_is_kept(self):
        self.created()
        self.finish()
        self.assertEqual(self.read_config(self.target)["compression"], {"threshold_tokens": 300000})
        # Unset, or the cap an earlier release set: the current one.
        for unset in ({"threshold": 0.7}, {"threshold_tokens": 200000}):
            (self.target / "config.yaml").write_text(json.dumps({"compression": unset}))
            self.finish()
            self.assertEqual(self.read_config(self.target)["compression"], {**unset, "threshold_tokens": 300000})
        # The user's own cap, or an explicit null (the ratio alone decides), is kept.
        for own in ({"threshold_tokens": 350000, "threshold": 0.7}, {"threshold_tokens": None, "threshold": 0.7}):
            (self.target / "config.yaml").write_text(json.dumps({"compression": own}))
            self.commands.clear()
            self.finish()
            self.assertFalse(any("compression.threshold_tokens" in args for _target, args in self.commands))
            self.assertEqual(self.read_config(self.target)["compression"], own)

    def test_a_failed_hermes_command_is_reported_and_the_step_can_be_run_again(self):
        self.created()

        def fail(target, *args):
            raise sp.StudioProfileError("HERMES_COMMAND_FAILED", "plugins enable failed")

        with self.assertRaises(sp.StudioProfileError):
            sp.finish(self.home, target=self.target, enabled=[], run=fail)
        self.assertFalse((self.target / sp.MARKER).exists())
        # Linked but not finished: the page must still offer the button, not wait for a profile
        # whose plugin was never switched on.
        self.assertTrue((self.target / "plugins" / paths.PLUGIN_ID).exists())
        self.assertEqual(sp.describe(self.home, self.target)["studio"]["installed"], False)
        self.assertEqual(self.finish()["ok"], True)
        self.assertEqual(sp.describe(self.home, self.target)["studio"]["installed"], True)

    def test_interruption_after_seeding_leaves_no_editable_profile_until_retry(self):
        def interrupted(staging, *args):
            self.run_command(staging, *args)
            if args[:3] == ("config", "set", "agent.disabled_toolsets"):
                self.assertIn("disabled_toolsets", self.read_config(staging)["agent"])
                self.assertFalse(self.target.exists())
                raise sp.StudioProfileError("HERMES_COMMAND_FAILED", "interrupted after persist")

        with self.assertRaises(sp.StudioProfileError):
            self.finish(create=True, run=interrupted)
        self.assertFalse(self.target.exists())
        self.assertEqual(list(self.target.parent.iterdir()), [self.home])
        self.assertEqual(self.notifications, [])
        self.assertTrue(self.finish(create=True)["ok"])
        self.assertNotIn("max_turns", self.read_config(self.target)["agent"])

    def test_retry_after_publication_keeps_a_cleared_limit_and_an_edited_soul(self):
        with unittest.mock.patch.object(sp.hermes_api, "notify_profile_created", side_effect=OSError("lost reply")):
            with self.assertRaises(OSError):
                self.finish(create=True)
        self.assertTrue((self.target / sp.MARKER).is_file())
        config = {"agent": {"other_setting": 61}}
        (self.target / "config.yaml").write_text(json.dumps(config))
        soul = self.target / "SOUL.md"
        soul.write_text("edited by the user")
        self.commands.clear()
        self.assertTrue(self.finish(create=True)["ok"])
        self.assertEqual(self.commands, [])
        self.assertEqual(self.read_config(self.target), config)
        self.assertEqual(soul.read_text(), "edited by the user")

    def test_an_interrupted_old_setup_does_not_reseed_a_cleared_limit_or_soul(self):
        self.created()
        (self.target / "config.yaml").write_text('{"agent": {}}')
        (self.target / "SOUL.md").unlink()
        self.assertTrue(self.finish()["ok"])
        self.assertFalse(any("agent.max_turns" in args for _target, args in self.commands))
        self.assertNotIn("max_turns", self.read_config(self.target)["agent"])
        self.assertFalse((self.target / "SOUL.md").exists())

    def test_repair_keeps_a_missing_soul_even_when_the_cli_seeds_its_own_default(self):
        self.created()
        soul = self.target / "SOUL.md"
        soul.unlink()

        def run(target, *args):
            self.run_command(target, *args)
            if not soul.exists():
                soul.write_bytes(b"Hermes default")

        with unittest.mock.patch.object(sp.hermes_api, "default_soul", return_value=b"Hermes default"):
            self.assertTrue(self.finish(run=run)["ok"])
        self.assertFalse(soul.exists())

    def test_a_profile_published_by_someone_else_during_setup_is_preserved(self):
        def race(staging, *args):
            self.run_command(staging, *args)
            if args[:3] == ("config", "set", "agent.disabled_toolsets"):
                self.created(description="my own profile")
                (self.target / "config.yaml").write_text('{"agent": {"max_turns": 61}}')

        with self.assertRaises(sp.StudioProfileError) as raised:
            self.finish(create=True, run=race)
        self.assertEqual(raised.exception.code, "NAME_TAKEN")
        self.assertEqual(self.notifications, [])
        self.assertEqual(self.read_config(self.target), {"agent": {"max_turns": 61}})
        self.assertEqual((self.target / "SOUL.md").read_text(), "default soul")

    def test_a_deleted_leftover_keeps_its_files_and_the_new_studio_gets_fresh_defaults(self):
        (self.target / "logs").mkdir(parents=True)
        (self.target / "logs" / "old.log").write_text("old runtime data")
        (self.target / "workspace").symlink_to(self.home)
        marker = sp.hermes_api.profile_tombstone(self.target)
        marker.parent.mkdir()
        marker.write_text("deleted")

        created = self.finish(create=True)

        self.assertTrue(created["ok"])
        self.assertEqual(created["workspace"], str((self.target / "workspace").resolve()))
        self.assertFalse(marker.exists())
        [archive] = self.target.parent.glob(".hermretro-deleted-*")
        self.assertEqual((archive / self.target.name / "logs" / "old.log").read_text(), "old runtime data")
        self.assertNotIn("max_turns", self.read_config(self.target)["agent"])
        self.assertEqual(self.notifications, [self.target])

    def interrupted_publication(self):
        marker = sp.hermes_api.profile_tombstone(self.target)
        marker.parent.mkdir()
        marker.write_text("deleted")
        with unittest.mock.patch.object(sp.profile_publication.Tombstone, "clear", side_effect=OSError("stopped")):
            with self.assertRaisesRegex(OSError, "stopped"):
                self.finish(create=True)
        self.assertTrue(marker.is_file())
        self.assertTrue((self.target / sp.MARKER).is_file())
        self.commands.clear()
        return marker

    def test_setup_resumes_a_published_profile_without_changing_its_settings(self):
        marker = self.interrupted_publication()
        (self.target / "SOUL.md").write_text("my edits")
        (self.target / "config.yaml").write_text('{"agent": {}}')
        status = sp.describe(self.home, self.target)["studio"]
        self.assertTrue(status["exists"])
        self.assertFalse(status["installed"])
        self.assertFalse(status["conflict"])
        self.assertTrue(self.finish()["ok"])  # Setup sees the profile and requests repair.
        self.assertFalse(marker.exists())
        self.assertTrue(sp.describe(self.home, self.target)["studio"]["installed"])
        self.assertEqual(self.commands, [])
        self.assertEqual(self.notifications, [self.target])
        self.assertEqual((self.target / "SOUL.md").read_text(), "my edits")
        self.assertEqual(self.read_config(self.target), {"agent": {}})

    def test_retry_does_not_clear_a_later_delete_that_rewrites_the_same_marker(self):
        marker = self.interrupted_publication()
        before = marker.stat()
        marker.write_text("deleted")
        os.utime(marker, ns=(before.st_atime_ns, before.st_mtime_ns - 1_000_000_000))
        self.assertEqual(marker.stat().st_ino, before.st_ino)
        for create in (True, False):
            with self.assertRaises(sp.StudioProfileError) as raised:
                self.finish(create=create)
            self.assertEqual(raised.exception.code, "NAME_TAKEN")
        self.assertTrue(sp.describe(self.home, self.target)["studio"]["conflict"])
        self.assertTrue(marker.exists())
        self.assertEqual(self.commands, [])
        self.assertEqual(self.notifications, [])

    def test_retry_does_not_adopt_a_replacement_even_if_it_contains_a_copied_receipt(self):
        marker = self.interrupted_publication()
        moved = self.target.with_name("moved")
        self.target.rename(moved)
        shutil.copytree(moved, self.target, symlinks=True)
        (self.target / "SOUL.md").write_text("someone else's edits")
        with self.assertRaises(sp.StudioProfileError) as raised:
            self.finish(create=True)
        self.assertEqual(raised.exception.code, "NAME_TAKEN")
        self.assertTrue(marker.exists())
        self.assertEqual((self.target / "SOUL.md").read_text(), "someone else's edits")
        self.assertEqual(self.commands, [])

    def test_repair_rechecks_the_profile_after_acquiring_the_profiles_lock(self):
        self.created()
        moved = self.target.with_name("moved")

        def replace_while_waiting(profiles, flags):
            self.assertEqual(os.fstat(profiles).st_ino, self.target.parent.stat().st_ino)
            self.target.rename(moved)
            self.created()  # It even has a matching Studio description, but is a different directory.

        with unittest.mock.patch.object(sp.profile_publication.fcntl, "flock", side_effect=replace_while_waiting):
            with self.assertRaises(sp.StudioProfileError) as raised:
                self.finish()
        self.assertEqual(raised.exception.code, "NAME_TAKEN")
        self.assertFalse((self.target / "plugin-data").exists())
        self.assertEqual(self.commands, [])

    def test_repair_stops_after_a_directory_replacement_and_keeps_edits_in_both(self):
        self.created()
        (self.target / "SOUL.md").unlink()
        moved = self.target.with_name("moved")

        def replace_during_first_command(target, *args):
            self.run_command(target, *args)
            (target / "SOUL.md").write_text("my edits in the original")
            target.rename(moved)
            self.created(description="my own profile")
            (self.target / "SOUL.md").write_text("Hermes default")

        with unittest.mock.patch.object(sp.hermes_api, "default_soul", return_value=b"Hermes default"):
            with self.assertRaises(sp.StudioProfileError) as raised:
                self.finish(run=replace_during_first_command)
        self.assertEqual(raised.exception.code, "NAME_TAKEN")
        self.assertEqual(len(self.commands), 1)
        self.assertFalse((self.target / "plugin-data").exists())
        self.assertEqual((self.target / "SOUL.md").read_text(), "Hermes default")
        self.assertEqual((moved / "SOUL.md").read_text(), "my edits in the original")

    def test_create_and_repair_support_a_relocated_profiles_directory(self):
        profiles = self.target.parent
        resolved = profiles.with_name("relocated")
        profiles.rename(resolved)
        profiles.symlink_to(resolved, target_is_directory=True)
        answer = self.finish(create=True)
        self.assertEqual(answer["workspace"], str(resolved / self.target.name / sp.WORKSPACE))
        self.assertTrue(self.finish()["ok"])
        self.assertTrue((self.target / sp.MARKER).is_file())
        self.assertTrue(all(path.parent == profiles for path, _ in self.commands))

        self.target.rename(self.target.with_name("moved"))
        self.target.symlink_to(resolved / "moved", target_is_directory=True)
        for create in (True, False):
            with self.assertRaises(sp.StudioProfileError) as raised:
                self.finish(create=create)
            self.assertEqual(raised.exception.code, "NAME_TAKEN")

    def test_a_hermes_command_that_cannot_start_or_hangs_is_a_plain_error(self):
        import subprocess
        from unittest import mock

        for failure in (FileNotFoundError("hermes"), subprocess.TimeoutExpired("hermes", 180)):
            with mock.patch.object(sp.subprocess, "run", side_effect=failure):
                with self.assertRaises(sp.StudioProfileError) as raised:
                    sp.run_hermes(self.target, "plugins", "enable", "x")
            self.assertEqual(raised.exception.code, "HERMES_COMMAND_FAILED")


if __name__ == "__main__":
    unittest.main()
