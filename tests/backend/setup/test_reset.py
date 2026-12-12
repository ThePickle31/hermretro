import errno
import json
import os
import sqlite3
import threading
import unittest
from contextlib import closing
from pathlib import Path
from unittest import mock

from backend import runs, catalog
from backend.assets import versions
from backend.history import snapshots
from backend.runs import batches as benchmark_batches
from backend.benchmark import reset as benchmark_reset
from backend.runs import store as benchmark_store
from backend.hermes import host as hermes_host
from backend.catalog.install import install_locks
from backend.catalog.games import VERSION
from backend.setup.profile import studio_profile
from backend.setup.reset import parts as reset, rpcs as reset_rpcs
from backend.system import paths
from tests.support import FakeBrokerClient, isolated_home


def write(path: Path, size: int = 10) -> Path:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(b"x" * size)
    return path


CAPTURES_DEMO = Path("captures") / "demo" / "shot.png"


def in_thread(step):
    """``step()`` on another thread (the locks are file locks, one per open file): its answer, or its error raised
    here."""
    done = []

    def run():
        try:
            done.append(("answer", step()))
        except Exception as error:  # raised again on the test's thread
            done.append(("error", error))

    thread = threading.Thread(target=run)
    thread.start()
    thread.join()
    kind, value = done[0]
    if kind == "error":
        raise value
    return value


class Reset(unittest.TestCase):
    def setUp(self):
        self.places = isolated_home(self)
        home, self.data = self.places.home, self.places.data
        self.cache = home / ".cache"
        self.deps = mock.patch.object(paths, "DEPS_ROOT", self.cache)
        self.deps.start()
        self.addCleanup(self.deps.stop)
        # The unit tests run without Hermes: the studio profile is a folder of the test's own (no chats unless made).
        self.studio = self.places.base / "studio"
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", lambda: self.studio))
        self.games = home / "games"
        self.frog = self.games / "Frog"
        write(self.frog / "frog.gbsproj", 100)
        write(self.frog / "captures" / "shot.png", 7)
        write(self.games / ".hermretro-installs" / "a.lock", 1)
        self.elsewhere = self.places.base / "mine" / "Owl"
        write(self.elsewhere / "owl.gbsproj", 5)
        write(self.elsewhere / "captures" / "clip.webm", 3)
        library = home / "library"
        library.mkdir(parents=True)
        games = {
            "aaaaaaaaaaaa": {"id": "aaaaaaaaaaaa", "projectRoot": str(self.frog)},
            "bbbbbbbbbbbb": {"id": "bbbbbbbbbbbb", "projectRoot": str(self.elsewhere)},
        }
        (library / "games.json").write_text(json.dumps({"version": VERSION, "games": games}))
        write(library / "thumbs" / "aaaaaaaaaaaa.png", 4)
        write(self.data / "snapshots" / "aaaaaaaaaaaa" / "1" / "f", 30)
        write(self.data / "asset-versions" / "a" / "v1.png", 6)
        write(self.data / "frames" / "f.png", 8)
        write(self.cache / "toolchain" / "bin" / "gbdk", 1000)
        self.run_dir = self.places.runtime
        write(self.run_dir / "trace.jsonl", 9)
        write(self.run_dir / "broker.stderr.log", 9)
        write(self.run_dir / "broker.stderr.log.1", 5)
        write(self.run_dir / "broker.token", 1)

    def test_the_plan_says_what_each_part_holds(self):
        parts = reset.plan(self.data)["parts"]
        self.assertEqual(parts["games"]["count"], 2)
        self.assertGreaterEqual(parts["games"]["bytes"], 100)
        self.assertEqual(parts["history"]["bytes"], 30 + 6)  # build snapshots and kept image versions
        self.assertGreaterEqual(parts["toolchain"]["bytes"], 1000)
        self.assertFalse(parts["toolchain"]["custom"])
        self.assertEqual(parts["logs"]["bytes"], 9 + 9 + 5 + 8 + 7)  # a folder of the user's own keeps its captures

    def benchmark(self) -> Path:
        """A benchmark that was used: a saved prompt and one batch with a run's game."""
        home = paths.benchmark_dir()
        write(home / "prompts.json", 20)
        write(home / "batch" / "2026-12-04_10-00-00" / "01-x" / "game" / "build" / "game.gbc", 300)
        return home

    def test_the_benchmark_goes_and_takes_nothing_else(self):
        self.assertEqual(reset.plan(self.data)["parts"]["benchmark"], {"bytes": 0})
        # Never used: nothing to delete, and asking makes no folder.
        self.assertEqual(reset.clear("benchmark", self.data, []), {"ok": True, "removed_bytes": 0})
        self.assertFalse(paths.benchmark_dir().exists())
        home = self.benchmark()
        before = benchmark_store.store_id()
        self.assertEqual(reset.plan(self.data)["parts"]["benchmark"]["bytes"], 320)
        self.assertEqual(reset.clear("benchmark", self.data, []), {"ok": True, "removed_bytes": 320})
        # Only what the benchmark keeps through a reset is left, none of it counted as something to delete.
        self.assertLessEqual({entry.name for entry in home.iterdir()}, benchmark_reset.RESET_KEEPS)
        self.assertEqual(reset.plan(self.data)["parts"]["benchmark"], {"bytes": 0})
        # A page that read the store before the reset is told to read it again, and what it then saves is refused.
        self.assertNotEqual(benchmark_store.store_id(), before)
        with self.assertRaises(benchmark_store.StoreError) as refused:
            benchmark_store.save_setup(before, {"effort": "low"})
        self.assertEqual(refused.exception.code, "STORE_CHANGED")
        self.assertFalse((home / benchmark_store.SETUP).exists())
        # A game kept from a run names the store's place: a run that outlived a reset still knows its copy.
        self.assertEqual(benchmark_store.place_id(), before)
        self.assertTrue((self.frog / "frog.gbsproj").is_file())
        self.assertTrue((paths.library_dir() / "games.json").is_file())

    def test_the_benchmark_stays_while_a_batch_runs(self):
        home = self.benchmark()
        lock = benchmark_batches.take_run_lock()  # a driver holds it for as long as its batch runs
        try:
            refused = in_thread(lambda: reset.clear("benchmark", self.data, []))
            # The RPC says so before it stops the broker: the batch keeps its workers.
            broker = FakeBrokerClient({"ok": True})
            with mock.patch.object(hermes_host, "try_connect", lambda _dir: (broker, None)):
                rpc = reset_rpcs.rpc_reset(None)
                asked = in_thread(lambda: rpc({"part": "benchmark"}))
                # The page's stop names the parts to come, so nothing stops and nothing goes before it is said.
                stop = in_thread(lambda: rpc({"part": "stop", "parts": ["history", "benchmark"]}))
                self.assertTrue(in_thread(lambda: rpc({"part": "stop", "parts": ["history"]}))["ok"])
                self.assertEqual(len(broker.asked), 1)
        finally:
            os.close(lock)
        self.assertEqual((refused["ok"], refused["code"]), (False, "BATCH_RUNNING"))
        self.assertEqual((asked["ok"], asked["code"]), (False, "BATCH_RUNNING"))
        self.assertEqual((stop["ok"], stop["code"]), (False, "BATCH_RUNNING"))
        self.assertTrue((home / "prompts.json").is_file())
        # And none starts while it goes: the reset holds that lock itself, and leaves it in the store.
        with benchmark_reset.paused():
            self.assertIsNone(in_thread(benchmark_batches.take_run_lock))
        self.assertTrue(reset.clear("benchmark", self.data, [])["ok"])
        self.assertFalse((home / "prompts.json").exists())
        self.assertTrue((home / benchmark_batches.RUN_LOCK).is_file())

    def test_a_benchmark_chat_stays_under_its_runs_rules_after_the_reset(self):
        self.benchmark()
        batch = "2026-12-04_10-00-00"
        for number in range(benchmark_batches.MAX_HELD - 1):  # as many held as are kept: the reset drops none
            benchmark_batches.hold_session(batch, f"earlier-{number}", "01-x")
        benchmark_batches.hold_session(batch, "late", "01-x")  # its prompt was never confirmed gone
        benchmark_batches.set_active(batch, "orphan", "01-x")  # its driver is gone, the chat may not be
        self.assertTrue(reset.clear("benchmark", self.data, [])["ok"])
        self.assertIsNone(benchmark_batches.active())
        # A chat held after the reset pushes none of them out, however many are held by then.
        with mock.patch.object(benchmark_batches, "MAX_HELD", 1):
            benchmark_batches.hold_session(batch, "after", "01-x")
        for session in ("earlier-0", "late", "orphan", "after"):
            found = runs.session_of([session])
            self.assertEqual((found.batch, found.folder), (batch, "01-x"))
            self.assertIsNotNone(runs.selection_refusal([session], str(self.frog)))

    def test_the_rpc_tells_the_open_benchmark_pages(self):
        self.benchmark()
        idle = FakeBrokerClient({"ok": True})
        with (
            mock.patch.object(hermes_host, "try_connect", lambda _dir: (idle, None)),
            mock.patch.object(reset_rpcs.hermes_api, "broadcast") as told,
        ):
            self.assertTrue(reset_rpcs.rpc_reset(None)({"part": "benchmark"})["ok"])
        told.assert_called_once_with("benchmark", {"reset": True})

    def test_a_benchmark_folder_that_is_not_ours_is_left(self):
        place = paths.benchmark_dir()
        write(place, 20)  # a file where the store would be
        self.assertEqual(reset.plan(self.data)["parts"]["benchmark"], {"bytes": 0})
        refused = reset.clear("benchmark", self.data, [])
        self.assertEqual((refused["ok"], refused["code"]), (False, "NOT_OURS"))
        self.assertTrue(place.is_file())

    def test_a_link_in_the_benchmarks_place_is_never_followed(self):
        other = self.places.base / "another" / "benchmark"
        write(other / "prompts.json", 20)
        paths.benchmark_dir().parent.mkdir(parents=True, exist_ok=True)
        paths.benchmark_dir().symlink_to(other, target_is_directory=True)
        self.assertTrue(reset.clear("benchmark", self.data, [])["ok"])
        self.assertFalse(paths.benchmark_dir().is_symlink())
        self.assertTrue((other / "prompts.json").is_file())

    def test_games_empty_the_games_folder_and_library_and_leave_a_folder_of_the_users_own(
        self,
    ):
        answer = reset.clear("games", self.data, [])
        self.assertTrue(answer["ok"])
        self.assertEqual(list(self.games.iterdir()), [])
        self.assertEqual([place.name for place in (self.places.home / "library").iterdir()], ["games.lock"])
        self.assertTrue(
            (self.data / "asset-versions").exists(),
            "kept image versions belong to Build history",
        )
        self.assertTrue((self.elsewhere / "owl.gbsproj").is_file())
        self.assertTrue((self.data / "snapshots").is_dir())
        self.assertTrue((self.cache / "toolchain").is_dir())

    def test_games_also_drop_the_battery_saves(self):
        library = self.places.home / "library"
        write(library / "saves" / "aaaaaaaaaaaa.sav", 8)
        self.assertTrue(reset.clear("games", self.data, [])["ok"])
        self.assertEqual([place.name for place in library.iterdir()], ["games.lock"])

    def test_only_the_games_part_refuses_a_save_its_player_read_before(self):
        read = catalog.saves.save_epoch()
        reset.clear("logs", self.data, [])
        self.assertEqual(catalog.saves.save_epoch(), read)
        self.assertTrue(reset.clear("games", self.data, [])["ok"])
        self.assertNotEqual(catalog.saves.save_epoch(), read)

    def test_games_reset_discards_pending_share_reviews(self):
        pending = self.places.home / "library" / catalog.release.SHARE_REVIEWS / "review.json"
        write(pending, 12)
        self.assertTrue(reset.clear("games", self.data, [])["ok"])
        self.assertFalse(pending.exists())

    def test_games_also_drop_the_update_cache(self):
        library = self.places.home / "library"
        for name in ("updates.json", "updates.lock", "updates.batch.lock"):
            write(library / name, 2)
        self.assertTrue(reset.clear("games", self.data, [])["ok"])
        self.assertEqual([place.name for place in library.iterdir()], ["games.lock"])

    def test_games_are_refused_while_a_change_or_an_update_check_runs_and_none_starts_meanwhile(self):
        for name, held in (
            ("an install or update", lambda: install_locks.id_lock(self.games, "ab" * 16)),
            ("an update check", install_locks.changes_open),
        ):
            with self.subTest(name), held():
                answer = in_thread(lambda: reset.clear("games", self.data, []))
                self.assertEqual(answer["code"], "GAME_BUSY")
                self.assertTrue((self.frog / "frog.gbsproj").is_file())
        with install_locks.changes_paused(), self.assertRaises(install_locks.SwapError) as refused:
            in_thread(lambda: install_locks.id_lock(self.games, "ab" * 16).__enter__())
        self.assertEqual(refused.exception.message, install_locks.RESETTING)

    def test_a_games_folder_the_user_configured_loses_only_hermretros_games(self):
        write(self.games / "notes.txt", 2)
        with mock.patch.dict(os.environ, {"HERMRETRO_GAMES_DIR": str(self.games)}):
            reset.clear("games", self.data, [])
        self.assertEqual(sorted(p.name for p in self.games.iterdir()), ["notes.txt"])

    def test_a_library_folder_the_user_configured_keeps_its_other_files(self):
        library = self.places.home / "library"
        write(library / "notes.txt", 2)
        with mock.patch.dict(os.environ, {"HERMRETRO_LIBRARY_DIR": str(library)}):
            reset.clear("games", self.data, [])
        self.assertEqual(sorted(p.name for p in library.iterdir()), ["games.lock", "notes.txt"])

    def test_a_configured_folder_at_the_review_cache_path_keeps_its_files(self):
        shared = paths.install_review_dir()
        shared.mkdir(mode=0o700)
        note = write(shared / "notes.txt")
        lookalike = write(shared / ("0" * 32 + "-" + "1" * 32 + ".zip"))
        for name in ("HERMRETRO_GAMES_DIR", "HERMRETRO_LIBRARY_DIR"):
            with self.subTest(name), mock.patch.dict(os.environ, {name: str(shared)}):
                result = reset.clear("games", self.data, [])
                self.assertTrue(result["ok"], result)
                self.assertEqual(set(shared.iterdir()), {note, lookalike})

    def test_a_game_folder_a_link_now_stands_in_for_is_never_followed(self):
        target = self.places.base / "precious"
        write(target / "captures" / "keep.png", 3)
        moved = self.places.base / "moved"
        os.replace(self.frog, moved)
        self.frog.symlink_to(target)
        with mock.patch.dict(os.environ, {"HERMRETRO_GAMES_DIR": str(self.games)}):
            reset.clear("logs", self.data, [])
            reset.clear("games", self.data, [])
        self.assertTrue((target / "captures" / "keep.png").is_file())

    def test_what_could_not_be_deleted_is_said(self):
        with mock.patch.object(reset, "_remove"):
            answer = reset.clear("history", self.data, [])
        self.assertEqual(
            (answer["ok"], answer["code"], answer["removed_bytes"]),
            (False, "PARTLY_REMOVED", 0),
        )

    def test_history_reset_refuses_live_snapshot_and_version_writers(self):
        for guard in (
            snapshots._locked(self.data / "snapshots" / "aaaaaaaaaaaa"),
            versions._version_lock(self.frog / "sprite.png"),
        ):
            with guard:
                answer = in_thread(lambda: reset.clear("history", self.data, []))
                self.assertEqual(answer["code"], "GAME_BUSY")
                self.assertTrue((self.data / "snapshots").exists())
                self.assertTrue((self.data / "asset-versions").exists())
        lock = self.data / "history.lock"
        before = lock.stat().st_ino
        self.assertTrue(reset.clear("history", self.data, [])["ok"])
        self.assertEqual(before, lock.stat().st_ino)
        self.assertFalse((self.data / "snapshots").exists())
        self.assertFalse((self.data / "asset-versions").exists())

    def test_history_and_logs_delete_only_their_own(self):
        reset.clear("history", self.data, [])
        self.assertFalse((self.data / "snapshots").exists())
        self.assertFalse((self.data / "asset-versions").exists())
        reset.clear("logs", self.data, [])
        self.assertFalse((self.run_dir / "trace.jsonl").exists())
        self.assertFalse((self.run_dir / "broker.stderr.log.1").exists())
        self.assertFalse((self.data / "frames").exists())
        self.assertFalse((self.frog / "captures").exists())
        self.assertTrue((self.elsewhere / "captures" / "clip.webm").is_file())
        self.assertTrue((self.run_dir / "broker.token").is_file())
        self.assertTrue((self.frog / "frog.gbsproj").is_file())

    def test_copy_cleanup_failure_reports_the_partial_logs_reset(self):
        recording = write(self.places.home / "library" / CAPTURES_DEMO, 4)
        destination = recording.parent
        expected = reset.plan(self.data)["parts"]["logs"]["bytes"] - recording.stat().st_size
        remove = reset._remove

        def cancel(place, **options):
            if place == destination:
                raise OSError(errno.EROFS, "Read-only filesystem")

        def remove_writable(place):
            if place != destination:
                remove(place)

        with (
            mock.patch.object(reset, "cancel_copies", side_effect=cancel),
            mock.patch.object(reset, "_remove", side_effect=remove_writable),
        ):
            answer = reset.clear("logs", self.data, [])
        self.assertEqual(
            (answer["code"], answer["partly"], answer["removed_bytes"]), ("PARTLY_REMOVED", True, expected)
        )
        self.assertTrue(recording.is_file())
        self.assertFalse((self.run_dir / "trace.jsonl").exists())
        self.assertFalse((self.frog / "captures").exists())

    def _chats(self, rows):
        self.studio.mkdir()
        with closing(sqlite3.connect(self.studio / "state.db")) as db, db:
            db.execute("CREATE TABLE sessions (id TEXT, parent_session_id TEXT, model_config TEXT)")
            db.executemany(
                "INSERT INTO sessions VALUES (?, ?, ?)",
                [(*row, "{}")[:3] if len(row) == 2 else row for row in rows],
            )

    def test_failed_final_session_read_keeps_chat_links(self):
        self._chats([])
        with (
            mock.patch.object(studio_profile, "studio_is_ours", return_value=True),
            mock.patch.object(reset, "_chat_ids", return_value=[]),
            mock.patch.object(reset, "_chat_count", return_value=0),
            mock.patch.object(sqlite3, "connect", side_effect=sqlite3.OperationalError("busy")),
            mock.patch.object(reset, "_forget_chats") as forget,
        ):
            answer = reset.clear("chats", self.data, [])
        self.assertEqual(answer["code"], "CHATS_UNREADABLE")
        forget.assert_not_called()

    def test_chats_are_deleted_with_hermes_own_command_forks_too_and_any_left_are_said(
        self,
    ):
        # "a" has a delegate (deleted with it) and a fork, which becomes a chat of its own once "a" is gone.
        self._chats(
            [
                ("a", None),
                ("b", None),
                ("a-sub", "a"),
                ("a-fork", "a", '{"_branched_from": "a"}'),
            ]
        )
        library = self.places.home / "library" / "games.json"
        games = json.loads(library.read_text())
        games["games"]["aaaaaaaaaaaa"]["chat"] = {"sessionId": "b"}
        games["games"]["bbbbbbbbbbbb"]["session"] = {"storedId": "a"}
        library.write_text(json.dumps(games))
        ran = []

        def hermes(home, *arguments):
            ran.append(arguments[2])
            if arguments[2] == "b":
                return  # refused
            with closing(sqlite3.connect(home / "state.db")) as db, db:
                db.execute(
                    "DELETE FROM sessions WHERE id = ? OR id = ?",
                    (arguments[2], f"{arguments[2]}-sub"),
                )
                db.execute(
                    "UPDATE sessions SET parent_session_id = NULL WHERE parent_session_id = ?",
                    (arguments[2],),
                )

        with (
            mock.patch.object(studio_profile, "studio_is_ours", lambda: True),
            mock.patch.object(studio_profile, "run_hermes", hermes),
        ):
            self.assertEqual(
                reset.plan(self.data)["parts"]["chats"]["count"],
                3,
                "a fork is a chat of its own",
            )
            answer = reset.clear("chats", self.data, [])
        self.assertEqual(ran[:2], ["a", "b"])
        self.assertIn("a-fork", ran[2:])  # the next round
        self.assertEqual(
            (answer["ok"], answer["code"], answer["partly"]),
            (False, "CHATS_LEFT", True),
        )
        games = json.loads(library.read_text())["games"]
        self.assertEqual(games["aaaaaaaaaaaa"]["chat"], {"sessionId": "b"}, "a chat still there keeps its link")
        self.assertNotIn("session", games["bbbbbbbbbbbb"], "one that went lets go")

    def test_links_let_every_game_go_of_its_chats_after_the_profile_went(self):
        library = self.places.home / "library" / "games.json"
        games = json.loads(library.read_text())
        games["games"]["aaaaaaaaaaaa"]["chat"] = {"sessionId": "x"}
        library.write_text(json.dumps(games))
        self.assertTrue(reset.clear("links", self.data, [])["ok"])
        self.assertNotIn("chat", json.loads(library.read_text())["games"]["aaaaaaaaaaaa"])

    def test_a_linked_session_database_is_another_profiles_and_never_touched(self):
        other = self.places.base / "other"
        other.mkdir()
        with closing(sqlite3.connect(other / "state.db")) as db, db:
            db.execute("CREATE TABLE sessions (id TEXT, parent_session_id TEXT)")
            db.execute("INSERT INTO sessions VALUES ('x', NULL)")
        self.studio.mkdir()
        (self.studio / "state.db").symlink_to(other / "state.db")
        with (
            mock.patch.object(studio_profile, "studio_is_ours", lambda: True),
            mock.patch.object(studio_profile, "run_hermes") as ran,
        ):
            answer = reset.clear("chats", self.data, [])
        self.assertEqual(answer["code"], "CHATS_UNREADABLE")
        ran.assert_not_called()

    def test_a_long_chain_of_forks_goes_in_one_reset(self):
        chain = [("c0", None, "{}")] + [(f"c{i}", f"c{i - 1}", '{"_branched_from": "x"}') for i in range(1, 8)]
        self._chats(chain)

        def hermes(home, *arguments):
            with closing(sqlite3.connect(home / "state.db")) as db, db:
                db.execute("DELETE FROM sessions WHERE id = ?", (arguments[2],))
                db.execute(
                    "UPDATE sessions SET parent_session_id = NULL WHERE parent_session_id = ?",
                    (arguments[2],),
                )

        with (
            mock.patch.object(studio_profile, "studio_is_ours", lambda: True),
            mock.patch.object(studio_profile, "run_hermes", hermes),
        ):
            library = self.places.home / "library" / "games.json"
            games = json.loads(library.read_text())
            games["games"]["aaaaaaaaaaaa"].update(chat={"sessionId": "c0"}, session={"storedId": "c0", "plan": True})
            games["pending"] = {"c7": {"storedId": "c7"}}
            library.write_text(json.dumps(games))
            self.assertTrue(reset.clear("chats", self.data, [])["ok"])
        after = json.loads(library.read_text())
        frog = after["games"]["aaaaaaaaaaaa"]
        self.assertNotIn("chat", frog, "no game points at a deleted chat")
        self.assertNotIn("session", frog)
        self.assertTrue(frog["initialPlan"], "a first plan still owed stays owed")
        self.assertEqual(after["pending"], {})

    def test_a_hermretro_profile_hermretro_did_not_make_keeps_its_chats(self):
        self._chats([("a", None)])
        with mock.patch.object(studio_profile, "run_hermes") as ran:
            self.assertEqual(
                reset.plan(self.data)["parts"]["profile"],
                {"ours": False, "holds": False},
            )
            answer = reset.clear("chats", self.data, [])
        self.assertEqual(answer["code"], "NOT_OURS")
        ran.assert_not_called()

    def test_a_linked_library_folder_is_never_followed(self):
        library = self.places.home / "library"
        target = self.places.base / "elsewhere-library"
        os.replace(library, target)
        library.symlink_to(target)
        write(target / CAPTURES_DEMO, 4)
        reset.clear("games", self.data, [])
        reset.clear("logs", self.data, [])
        self.assertTrue((target / "games.json").is_file())
        self.assertTrue((target / CAPTURES_DEMO).is_file())

    def test_logs_take_only_the_demo_captures_from_the_library(self):
        library = self.places.home / "library"
        write(library / CAPTURES_DEMO, 4)
        write(library / "captures" / "mine.txt", 1)
        reset.clear("logs", self.data, [])
        self.assertFalse((library / CAPTURES_DEMO).exists())
        self.assertTrue((library / "captures" / "mine.txt").is_file())

    def test_logs_leave_demo_captures_when_the_configured_path_is_unreachable(self):
        owned = write(self.places.home / "library" / CAPTURES_DEMO, 4)
        configured = self.places.home / "absent" / ".." / "library"
        self.assertFalse(configured.exists())
        with mock.patch.dict(os.environ, {"HERMRETRO_LIBRARY_DIR": str(configured)}):
            answer = reset.clear("logs", self.data, [])
        self.assertTrue(answer["ok"], answer)
        self.assertTrue(owned.is_file())

    def test_a_linked_games_list_never_says_what_to_delete(self):
        library = self.places.home / "library"
        other = self.places.base / "other-library"
        other.mkdir()
        os.replace(library / "games.json", other / "games.json")
        (library / "games.json").symlink_to(other / "games.json")
        with mock.patch.dict(os.environ, {"HERMRETRO_GAMES_DIR": str(self.games)}):
            answer = reset.clear("games", self.data, [])
        self.assertEqual(answer["code"], "LIBRARY_UNREADABLE")
        self.assertTrue((self.frog / "frog.gbsproj").is_file())

    def test_the_library_stays_while_a_game_folder_could_not_be_deleted(self):
        real = reset._remove

        def stubborn(place):
            if place != self.frog:
                real(place)

        with (
            mock.patch.dict(os.environ, {"HERMRETRO_GAMES_DIR": str(self.games)}),
            mock.patch.object(reset, "_remove", stubborn),
        ):
            answer = reset.clear("games", self.data, [])
        self.assertEqual(answer["code"], "PARTLY_REMOVED")
        self.assertTrue(
            (self.places.home / "library" / "games.json").is_file(),
            "so a retry still finds the game",
        )

    def test_a_studio_profile_holding_the_games_says_so(self):
        with mock.patch.dict(os.environ, {"HERMRETRO_GAMES_DIR": str(self.studio / "games")}):
            self.assertTrue(reset.plan(self.data)["parts"]["profile"]["holds"])

    def test_a_library_game_inside_the_studio_profile_says_it_holds_games(self):
        games = json.loads((self.places.home / "library" / "games.json").read_text())
        games["games"]["cccccccccccc"] = {
            "id": "cccccccccccc",
            "projectRoot": str(self.studio / "workspace" / "Cat"),
        }
        (self.places.home / "library" / "games.json").write_text(json.dumps(games))
        self.assertTrue(reset.plan(self.data)["parts"]["profile"]["holds"])

    def test_settings_never_go_through_a_linked_config(self):
        home = self.places.base / "linked-home"
        home.mkdir()
        (home / "config.yaml").symlink_to(self.places.base / "someone-elses.yaml")
        set_here = {"plugins": {"entries": {"hermretro": {"settings": {"hardware_enabled": True}}}}}
        with (
            mock.patch.object(reset.hermes_api, "read_profile_config", lambda _home: set_here),
            mock.patch.object(reset.hermes_api, "write_profile_config_key") as written,
        ):
            answer = reset.clear("settings", self.data, [home])
            self.assertEqual((answer["code"], answer["partly"]), ("CONFIG_LINKED", False))
            written.assert_not_called()
            plain = self.places.base / "plain-home"
            plain.mkdir()
            answer = reset.clear("settings", self.data, [home, plain])
        self.assertTrue(answer["partly"], "the other profile's settings did go")

    def test_a_linked_captures_folder_in_the_library_is_never_followed(self):
        library = self.places.home / "library"
        elsewhere = self.places.base / "elsewhere-captures"
        write(elsewhere / "demo" / "shot.png", 4)
        (library / "captures").symlink_to(elsewhere)
        reset.clear("logs", self.data, [])
        self.assertTrue((elsewhere / "demo" / "shot.png").is_file())

    def test_the_toolchain_says_when_it_went_in_part(self):
        partial = {
            "ok": False,
            "code": "PARTLY_REMOVED",
            "removed_bytes": 10,
            "left_bytes": 5,
        }
        with mock.patch.object(reset.downloads, "remove_downloads", lambda: partial):
            self.assertTrue(reset.clear("toolchain", self.data, [])["partly"])

    def test_games_leave_the_demo_captures_to_logs(self):
        write(self.places.home / "library" / CAPTURES_DEMO, 4)
        reset.clear("games", self.data, [])
        self.assertTrue((self.places.home / "library" / CAPTURES_DEMO).is_file())

    def test_settings_go_back_to_their_defaults_only_where_they_were_set(self):
        set_here = {"plugins": {"entries": {"hermretro": {"settings": {"hardware_enabled": True}}}}}
        configs = {Path("/a"): set_here, Path("/b"): {}}
        with (
            mock.patch.object(reset.hermes_api, "read_profile_config", lambda home: configs[home]),
            mock.patch.object(reset.hermes_api, "write_profile_config_key") as written,
        ):
            reset.clear("settings", self.data, [Path("/a"), Path("/b")])
        written.assert_called_once_with(Path("/a"), "plugins.entries.hermretro.settings", {})

    def test_settings_in_the_older_place_hermes_still_reads_go_too(self):
        older = {"plugins": {"entries": {"hermretro": {"config": {"hardware_enabled": True}}}}}
        with (
            mock.patch.object(reset.hermes_api, "read_profile_config", lambda home: older),
            mock.patch.object(reset.hermes_api, "write_profile_config_key") as written,
        ):
            reset.clear("settings", self.data, [Path("/a")])
        written.assert_called_once_with(Path("/a"), "plugins.entries.hermretro.config", {})

    def test_the_rpc_stops_the_broker_with_its_idle_workers_and_refuses_a_busy_one(
        self,
    ):
        rpc = reset_rpcs.rpc_reset(None)
        self.assertEqual(rpc({"part": "everything"})["code"], "UNKNOWN_PART")
        busy = FakeBrokerClient({"ok": False, "denied": {"code": "BUSY"}})
        with mock.patch.object(hermes_host, "try_connect", lambda _dir: (busy, None)):
            answer = rpc({"part": "history"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "BUSY"))
        self.assertEqual(busy.asked, [{"op": "shutdown", "replace": True}])
        self.assertTrue((self.data / "snapshots").is_dir())
        idle = FakeBrokerClient({"ok": True})
        with mock.patch.object(hermes_host, "try_connect", lambda _dir: (idle, None)):
            self.assertTrue(rpc({"part": "stop"})["ok"])
            self.assertTrue(rpc({"part": "history"})["ok"])
        self.assertFalse((self.data / "snapshots").exists())
