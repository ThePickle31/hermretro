"""Conversations of games installed from a link. Hardware is never run: the engine here is a stub."""

import json
import os
import unittest
from pathlib import Path
from unittest import mock

from backend.broker import lifecycle
from backend.broker.broker import HARDWARE, Denied
from backend.broker.installed import ROM_ONLY_TOOLS
from backend.broker.lane import canonical_hash
from backend.hermes import host
from backend.catalog import game_card, layout, release
from backend.catalog.install import install_build
from backend.system import paths
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.backend.broker.test_leases import dead_pid, write_lease
from tests.support import isolated_home, make_installed_game, make_library_game, make_rom

PINNED = json.loads(paths.PINNED_TOOLS.read_text())["tools"]
READ_ONLY = frozenset(t["name"] for t in PINNED if t.get("annotations", {}).get("readOnlyHint"))


class Engine(EngineStub):
    pid, ready_seconds = 0, 0.0

    def __init__(self, root, workspace):
        super().__init__(root)
        self.workspace, self.closed = workspace, False

    def call_tool(self, tool, arguments, timeout=None):
        if tool == "project_select":
            self.root = Path(arguments["projectPath"]).parent
        return super().call_tool(tool, arguments, timeout)

    def list_tools(self):
        return [], []

    def alive(self):
        return not self.closed

    def close(self, grace=None):
        self.closed = True


class Base(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.started = []
        self.broker = bare_broker(
            games=host.registry(),
            tools={t["name"] for t in PINNED},
            read_only=READ_ONLY,
            pinned_hash=canonical_hash([]),
        )
        self.broker.owner_of = lambda request: (host.profile_identity(), request["conversation"])
        self.broker.lanes.new_engine = self.new_engine
        self.broker.installer.install_worker_left = lambda: False

    def new_engine(self, _name, workspace=None):
        self.started.append(workspace)
        return Engine(workspace or self.home.base, workspace)

    def call(self, conversation, tool, arguments=None, origin=None, **policy):
        request = {
            "conversation": conversation,
            "tool": tool,
            "arguments": arguments or {},
            "policy": policy,
            "origin": origin or {},
        }
        return self.broker.call(request)

    def refused(self, code, *args, **policy):
        with self.assertRaises(Denied) as refusal:
            self.call(*args, **policy)
        self.assertEqual(refusal.exception.code, code)


class WithoutSource(Base):
    def setUp(self):
        super().setUp()
        self.game_id, self.root = make_installed_game(self.home, chat="st-rom")
        self.real = os.path.realpath(self.root)
        self.rom = str(Path(self.real) / "build" / "game.gbc")
        self.sha = release.installed(self.root)["rom"]["sha256"]

    def test_only_reads_the_emulator_and_the_hardware_tools_run_there(self):
        allowed = {name for name in self.broker.tools if self.broker.installed.rom_only_allows(name)}
        self.assertEqual(allowed, READ_ONLY | ROM_ONLY_TOOLS | HARDWARE)
        self.assertNotIn("emulator_recording", allowed)
        self.assertFalse(
            self.broker.installed.rom_only_allows("a_tool_added_later")
        )  # a new tool is refused by default
        for tool in ("variable_set", "rom_build", "asset_import", "toolchain_prepare", "emulator_recording"):
            self.refused("INSTALLED_WITHOUT_SOURCE", "st-rom", tool)

    def test_its_own_chat_inspects_its_checked_rom_with_the_games_folder_as_the_workspace(self):
        self.assertTrue(self.call("st-rom", "rom_inspect", {"romPath": self.rom})["ok"])
        self.assertTrue(self.call("st-rom", "emulator_run", {"romPath": self.rom})["ok"])
        self.assertEqual(self.started, [self.real])  # one worker, with the game's folder

    def test_a_lease_its_dead_worker_left_in_the_games_folder_is_cleared(self):
        lease = write_lease(Path(self.real), dead_pid())
        conflict = {"recordingAccessFailure": {"operation": "create-exclusive-lease", "category": "already-exists"}}
        answers = [{"content": [], "structuredContent": conflict, "isError": True}]
        real_call = Engine.call_tool

        def call_tool(engine, tool, arguments, timeout=None):
            if tool == "emulator_run" and answers:
                return answers.pop()
            return real_call(engine, tool, arguments, timeout)

        self.broker.installer.engine = None
        with mock.patch.object(Engine, "call_tool", call_tool):
            answer = self.call("st-rom", "emulator_run", {"romPath": self.rom})
        self.assertFalse(answer["result"].get("isError"), answer)
        self.assertFalse(lease.exists())

    def test_only_its_checked_rom_and_only_while_it_is_those_bytes(self):
        other = Path(self.real) / "build" / "other.gbc"
        other.write_bytes(make_rom())
        for path in (str(other), "../other.gbc", str(self.home.base / "x.gbc")):
            self.refused("ROM_OUTSIDE_GAME", "st-rom", "rom_inspect", {"romPath": path})
        self.refused(
            "ROM_CHANGED", "st-rom", "flash", {"romPath": self.rom, "expectedSha256": "0" * 64}, hardware_enabled=True
        )
        self.assertTrue(
            self.call("st-rom", "flash", {"romPath": self.rom, "expectedSha256": self.sha}, hardware_enabled=True)["ok"]
        )
        Path(self.rom).write_bytes(make_rom(fill=9))
        self.refused("ROM_CHANGED", "st-rom", "rom_inspect", {"romPath": self.rom})

    def test_no_browser_copy(self):
        self.refused("INSTALLED_PLAYS_ROM", "st-rom", "web_preview")
        self.refused("INSTALLED_PLAYS_ROM", "st-rom", "web_build")

    def test_another_chat_gets_no_workspace(self):
        self.call("st-general", "rom_inspect", {"romPath": self.rom})  # the engine, given no workspace, refuses it
        self.assertEqual(self.started, [None])

    def test_the_binding_is_checked_on_every_call_delegated_ones_too(self):
        owner = (host.profile_identity(), "st-rom")
        self.call("st-rom", "rom_inspect", {"romPath": self.rom})
        host.registry().unbind(self.game_id, "st-rom", host.profile_identity())
        self.call("st-rom", "rom_inspect", {"romPath": self.rom}, origin={"delegated": True, "task_id": "t"})
        self.assertIsNone(self.broker.lanes.by_owner[owner].rom_workspace)
        self.assertEqual(self.started, [self.real, None])

    def test_stop_editing_does_not_keep_the_game_busy(self):
        self.call("st-rom", "rom_inspect", {"romPath": self.rom})
        host.registry().unbind(self.game_id, "st-rom", host.profile_identity())
        self.broker.holds.take_hold(self.real)  # the detached worker is closed, not waited for
        self.assertTrue(self.broker.lanes.by_owner[(host.profile_identity(), "st-rom")].engine.closed)

    def test_an_open_workspace_and_a_held_game_refuse_each_other(self):
        self.call("st-rom", "rom_inspect", {"romPath": self.rom})
        with self.assertRaises(Denied) as busy:
            self.broker.holds.take_hold(self.real)
        self.assertEqual(busy.exception.code, "GAME_BUSY")
        self.broker.lanes.by_owner[(host.profile_identity(), "st-rom")].engine.closed = True
        self.broker.holds.take_hold(self.real)
        self.refused("GAME_BUSY", "st-rom", "rom_inspect", {"romPath": self.rom})

    def test_holds_are_exclusive(self):
        self.broker.holds.take_hold(self.real)
        with self.assertRaises(Denied) as second:
            self.broker.holds.take_hold(self.real)
        self.assertEqual(second.exception.code, "GAME_BUSY")


class WithSource(Base):
    def setUp(self):
        super().setUp()
        self.game_id, self.root = make_installed_game(self.home, source=True, chat="st-src")
        self.real = os.path.realpath(self.root)

    def test_the_first_call_of_its_chat_gets_no_browser_copy(self):
        self.refused("INSTALLED_PLAYS_ROM", "st-src", "web_build")  # refused once its game is selected for it
        self.refused("INSTALLED_PLAYS_ROM", "st-src", "web_preview")

    def test_its_chat_builds_it_only_with_consent(self):
        self.refused("BUILD_NOT_ALLOWED", "st-src", "rom_build")
        install_build.allow(self.root)
        self.assertTrue(self.call("st-src", "rom_build")["ok"])

    def test_a_game_made_here_builds_its_browser_copy(self):
        made, _root = make_library_game(self.home, "Made Here", chat="st-made")
        self.assertTrue(self.call("st-made", "web_build")["ok"])
        self.assertTrue(made)

    def test_the_test_build_needs_consent_and_records_under_its_hold(self):
        with self.assertRaises(Denied) as refused:
            self.broker.installed.test_build({"root": self.real})
        self.assertEqual(refused.exception.code, "BUILD_NOT_ALLOWED")
        install_build.allow(self.root)
        built = self.broker.installed.test_build(
            {"root": self.real}
        )  # the stub builds nothing new: the shipped ROM stays
        record = release.installed(self.root)
        self.assertEqual(built["sha256"], record["rom"]["sha256"])
        self.assertTrue(built["matches"])
        self.assertEqual(record["testBuild"]["commit"], record["commit"])
        last = host.registry().get(self.game_id)["lastBuild"]
        self.assertEqual((last["ok"], last["sha256"]), (True, built["sha256"]))
        # stamped like any build (build_record), and that is not the user's edit of the installed game
        self.assertEqual(game_card.load(self.root)["romSha256"], built["sha256"])
        self.assertIn("builtWith", game_card.load(self.root))
        self.assertIsNot(release.local_edits(self.root), True)
        self.assertEqual(self.broker.holds.live_holds(), {})  # released

    def test_the_test_build_waits_for_nothing_else_to_hold_the_game(self):
        install_build.allow(self.root)
        self.broker.holds.take_hold(self.real)
        with self.assertRaises(Denied) as busy:
            self.broker.installed.test_build({"root": self.real})
        self.assertEqual(busy.exception.code, "GAME_BUSY")

    def test_the_test_build_is_work_retirement_waits_for(self):
        self.enterContext(mock.patch.object(lifecycle, "RETIRE_RECHECK", 0.05))
        self.broker.installer.install_busy = lambda: False  # no page install: only the admitted work is waited for
        self.assertTrue(self.broker.lifecycle.admit({"op": "test_build"}))
        with self.assertRaises(Denied) as waiting:
            self.broker.lifecycle.retire()
        self.assertEqual(waiting.exception.code, "RETIRING")
        self.assertFalse(self.broker.lifecycle.stopping.wait(0.2), "it stopped under the test build it had admitted")
        self.broker.lifecycle.answered({"ok": True}, delivered=True)
        self.assertTrue(self.broker.lifecycle.stopping.wait(5.0))


class RemixOfImportedSource(Base):
    """The edited copy Keep both made a game of its own keeps the install record it was edited from
    (``imported.json``): no browser copy, and a build only with that version's consent."""

    def remix(self, *, allowed):
        self.game_id, self.root = make_installed_game(self.home, source=True, chat="st-remix", allow_build=allowed)
        layout.write_state(self.root, layout.IMPORTED_FILE, release.installed(self.root))
        layout.new_identity(self.root, fresh_changelog=False)
        self.assertIsNone(release.installed(self.root))

    def test_no_browser_copy_and_no_build_without_consent(self):
        self.remix(allowed=False)
        self.refused("INSTALLED_PLAYS_ROM", "st-remix", "web_build")
        self.refused("INSTALLED_PLAYS_ROM", "st-remix", "web_preview")
        self.refused("BUILD_NOT_ALLOWED", "st-remix", "rom_build")
        with self.assertRaises(Denied) as refused:
            self.broker.installed.test_build(
                {"root": os.path.realpath(self.root)}
            )  # it is not an installed game any more
        self.assertEqual(refused.exception.code, "NOT_INSTALLED_WITH_SOURCE")

    def test_the_consent_it_was_edited_with_still_lets_it_build(self):
        self.remix(allowed=True)
        self.assertTrue(self.call("st-remix", "rom_build")["ok"])
        self.refused("INSTALLED_PLAYS_ROM", "st-remix", "web_build")
