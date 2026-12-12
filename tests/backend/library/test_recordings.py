import fcntl
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from contextlib import contextmanager, nullcontext
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.library import finish_run, layout, play, project, recordings
from backend.library.install.install_locks import STATE
from backend.system import paths
from tests.backend.library.recording_fakes import (
    CHECKPOINT,
    archived,
    attempt,
    engine_lease,
    identified_game,
    lease_on,
    write_state,
)
from tests.support import isolated_home

SESSIONS = {
    name: f"{index:032x}"
    for index, name in enumerate(("bound", "result", "verified", "named", "reported", "loose", "run"))
}


def dead_pid() -> int:
    child = subprocess.Popen([sys.executable, "-c", "pass"])
    child.wait()
    return child.pid


@contextmanager
def flocked(path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "a+") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX)
        yield


class Prune(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = identified_game(self.home)
        self.playtests = self.root / "artifacts" / "playtests"
        self.runs = self.root / "artifacts" / "playtest-runs"

    def prune(self, exclusive=engine_lease):
        return recordings.prune(hermes_host._registry(), str(self.root), exclusive)

    def left(self) -> set[str]:
        return {
            entry.relative_to(self.root / "artifacts").as_posix()
            for folder in (self.playtests, self.runs)
            if folder.is_dir()
            for entry in folder.iterdir()
        }

    def kept_and_loose(self) -> set[str]:
        """Every kind of kept recording and two loose attempts; what must be left after a prune."""
        bound = attempt(self.playtests / "bound", session=SESSIONS["bound"])
        result = attempt(self.runs / "f1-20260101-000000-000000", session=SESSIONS["result"], outcome="passed")
        attempt(self.playtests / "verified", session=SESSIONS["verified"])
        named = attempt(self.playtests / "named", session=SESSIONS["named"])
        reported = attempt(self.playtests / "reported", session=SESSIONS["reported"], outcome="failed")
        restored = attempt(self.playtests / "restored")
        archived(self.root, restored)
        attempt(self.playtests / "still-recording", status="recording")
        attempt(self.playtests / "a-clip-inside")
        (self.playtests / "a-clip-inside" / "frames" / "clip.gif").write_bytes(b"GIF89a")
        attempt(self.playtests / "a-note-inside")
        (self.playtests / "a-note-inside" / "notes.txt").write_text("mine")
        attempt(self.playtests / "a-checkpoint-with-more")
        (self.playtests / "a-checkpoint-with-more" / "checkpoints" / CHECKPOINT / "extra").write_text("x")
        (self.playtests / "not-an-attempt").mkdir()
        (self.playtests / "not-an-attempt" / "readme.txt").write_text("mine")
        (self.playtests / "clip.gif").write_bytes(b"GIF89a")
        outside = attempt(self.root / "elsewhere" / "linked")
        (self.playtests / "a-link").symlink_to(outside, target_is_directory=True)
        attempt(self.playtests / "loose", session=SESSIONS["loose"])
        attempt(self.runs / "f1-20260102-000000-000000", session=SESSIONS["run"])
        write_state(
            self.root,
            bindings={"T1": {"recording": bound.relative_to(self.root).as_posix()}},
            results={"F1": {"recordingPath": str(result)}},
            verified={"T2": {"evidence": SESSIONS["verified"]}, "T3": {"evidence": str(named / "recording.json")}},
            reported={"finishRun": {"recordingPath": str(reported)}},
        )
        return self.left() - {"playtests/loose", "playtest-runs/f1-20260102-000000-000000"}

    def test_every_kept_recording_stays_and_the_rest_is_removed(self):
        kept = self.kept_and_loose()
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 2})
        self.assertEqual(self.left(), kept)
        self.assertTrue((self.root / "elsewhere" / "linked" / "recording.json").is_file())
        access = self.root / "artifacts" / ".recording-access"
        self.assertEqual(os.listdir(access / "removing"), [])
        self.assertFalse((access / "lease.json").exists(), "the prune gives its lease back")

    def test_what_keeps_a_recording_follows_the_game_when_it_moves(self):
        kept = self.kept_and_loose()
        moved = self.root.with_name("Lantern remix")
        os.rename(self.root, moved)  # Keep both: the edited game to a new folder, its library entry with it
        hermes_host._registry().move(str(self.root), str(moved))
        self.root, self.playtests, self.runs = (moved, *(moved / "artifacts" / name for name in recordings.FOLDERS))
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 2})
        self.assertEqual(self.left(), kept)

    def odd_references(self) -> set[str]:
        """Attempts named like a manifest or the artifacts folder, each named as its folder, and one named through
        the game's own folder name; what must be left after a prune."""
        reported = attempt(self.playtests / "recording.json", session=SESSIONS["reported"])
        result = attempt(self.runs / "artifacts", session=SESSIONS["result"])
        attempt(self.playtests / "artifacts", session=SESSIONS["bound"])
        attempt(self.playtests / "spelled", session=SESSIONS["verified"])
        archived(self.root, attempt(self.runs / "recording.json"))
        attempt(self.playtests / "loose", session=SESSIONS["loose"])
        write_state(
            self.root,
            bindings={"T1": {"recording": "artifacts/playtests/artifacts"}},
            results={"F1": {"recordingPath": str(result)}},
            verified={"T2": {"evidence": f"../{self.root.name}/artifacts/playtests/spelled"}},
            reported={"finishRun": {"recordingPath": str(reported)}},
        )
        return self.left() - {"playtests/loose"}

    def test_a_reference_names_its_folder_whatever_it_is_called_or_however_it_is_spelled(self):
        kept = self.odd_references()
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 1})
        self.assertEqual(self.left(), kept)

    def test_odd_references_follow_the_game_when_it_moves(self):
        kept = self.odd_references()
        moved = self.root.with_name("Lantern remix")
        os.rename(self.root, moved)
        hermes_host._registry().move(str(self.root), str(moved))
        self.root, self.playtests, self.runs = (moved, *(moved / "artifacts" / name for name in recordings.FOLDERS))
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 1})
        self.assertEqual(self.left(), kept)

    def test_a_manifest_named_in_another_letter_case_or_through_a_link_keeps_its_attempt(self):
        attempt(self.playtests / "route", session=SESSIONS["verified"])
        attempt(self.runs / "f1-20260101-000000-000000", session=SESSIONS["result"])
        (self.root / "artifacts" / "runs-link").symlink_to(self.runs, target_is_directory=True)
        attempt(self.playtests / "loose", session=SESSIONS["loose"])
        write_state(
            self.root,
            verified={"T1": {"evidence": "Artifacts/PlayTests/route/recording.json"}},
            results={"F1": {"recordingPath": "artifacts/runs-link/f1-20260101-000000-000000/recording.json"}},
        )
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 1})
        self.assertEqual(self.left(), {"playtests/route", "playtest-runs/f1-20260101-000000-000000"})

    def test_each_state_it_cannot_be_sure_of_deletes_nothing(self):
        kept = self.kept_and_loose() | {"playtests/loose", "playtest-runs/f1-20260102-000000-000000"}
        identity = layout.game_identity(self.root)
        record = self.root / layout.STATE_DIR
        id_lock = self.root.parent / STATE / f"{identity}.lock"
        root_lock = paths.runtime_dir() / f"game-root-{project.game_id(self.root)}.lock"

        @contextmanager
        def replaced(path: Path, text: str):
            before = path.read_bytes() if path.exists() else None
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text)
            path.chmod(0o600)
            yield
            path.unlink()
            if before is not None:
                path.write_bytes(before)

        @contextmanager
        def unmapped():
            folder = self.root / "artifacts" / "recording-archives" / "no-mapping"
            folder.mkdir(parents=True)
            yield
            folder.rmdir()

        @contextmanager
        def refused(_access):
            yield False

        lease = self.root / "artifacts" / ".recording-access" / "lease.json"
        live = f'{{"schemaVersion":1,"pid":{os.getpid()},"token":"12345678-1234-1234-1234-123456789abc"}}\n'
        states = {
            "another change holds the game's id": (flocked(id_lock), engine_lease),
            "another change holds its library path": (flocked(root_lock), engine_lease),
            "a tool holds its recordings": (flocked(record / recordings.LOCK), engine_lease),
            "an engine holds the lease": (replaced(lease, live), engine_lease),
            "a lease that is not the engine's": (replaced(lease, "not a lease"), engine_lease),
            "the lease is refused": (nullcontext(), refused),
            "unreadable state": (replaced(record / "playtest.json", "{not json"), engine_lease),
            "an archive without its mapping": (unmapped(), engine_lease),
            "a reference outside the game": (
                replaced(record / "playtest.json", '{"results": {"F1": {"recordingPath": "/elsewhere/run"}}}'),
                engine_lease,
            ),
        }
        for state, (held, exclusive) in states.items():
            with self.subTest(state), held:
                self.assertEqual(self.prune(exclusive), {"outcome": "skipped"})
                self.assertEqual(self.left(), kept)

    def test_no_library_game_is_refused(self):
        attempt(self.playtests / "loose")
        elsewhere = Path(tempfile.mkdtemp(dir=self.home.base)) / "game"
        attempt(elsewhere / "artifacts" / "playtests" / "loose")
        self.assertEqual(
            recordings.prune(hermes_host._registry(), str(elsewhere), engine_lease), {"outcome": "refused"}
        )
        with mock.patch.object(paths, "in_benchmark", return_value=True):
            self.assertEqual(self.prune(), {"outcome": "refused"})
        layout.new_identity(self.root)  # another game now in the folder the library knows
        self.assertEqual(self.prune(), {"outcome": "refused"})
        self.assertEqual(self.left(), {"playtests/loose"})
        self.assertTrue((elsewhere / "artifacts" / "playtests" / "loose").is_dir())

    def test_a_game_without_its_source_keeps_its_recordings(self):
        attempt(self.playtests / "loose")
        play.keep_rom(self.root, {"path": play.GAME_ROMS[0], "sha256": "0" * 64})
        self.assertEqual(self.prune(), {"outcome": "refused"})
        self.assertEqual(self.left(), {"playtests/loose"})

    def test_a_game_with_no_artifacts_has_nothing_to_prune(self):
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 0})
        self.assertFalse((self.root / "artifacts").exists())

    def test_a_lease_left_by_a_process_that_is_gone_is_cleared_and_the_prune_goes_on(self):
        attempt(self.playtests / "loose")
        lease = lease_on(self.root, dead_pid())
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 1})
        self.assertFalse(lease.exists())

    def test_a_stop_during_a_removal_leaves_the_game_usable_and_the_next_prune_finishes(self):
        kept = self.kept_and_loose()
        state = (self.root / layout.STATE_DIR / "playtest.json").read_bytes()
        with (
            mock.patch.object(recordings.shutil, "rmtree", side_effect=KeyboardInterrupt),
            self.assertRaises(KeyboardInterrupt),
        ):
            self.prune()
        removing = self.root / "artifacts" / ".recording-access" / "removing"
        (staged,) = removing.iterdir()
        self.assertTrue((staged / "recording.json").is_file(), "moved whole, not half removed in place")
        self.assertFalse((self.root / "artifacts" / ".recording-access" / "lease.json").exists())
        self.assertEqual((self.root / layout.STATE_DIR / "playtest.json").read_bytes(), state)
        self.assertEqual(self.left(), kept | {"playtest-runs/f1-20260102-000000-000000"})
        for value in ("artifacts/playtests/bound", SESSIONS["verified"]):
            self.assertIsNone(finish_run.find_recording(self.root, value)[2])
        half = removing / ("0" * 32)
        shutil.copytree(staged, half)
        (half / "recording.json").unlink()
        shutil.rmtree(half / "frames")
        shutil.copytree(half, removing / "not-staged")  # a name the prune never gives
        clip = removing / ("1" * 32) / "saved.gif"
        clip.parent.mkdir()
        clip.write_bytes(b"GIF89a")
        self.assertEqual(self.prune()["outcome"], "done")
        self.assertEqual(sorted(os.listdir(removing)), ["1" * 32, "not-staged"])
        self.assertEqual(self.left(), kept)

    def test_removal_never_follows_a_link_on_this_system(self):
        self.assertTrue(shutil.rmtree.avoids_symlink_attacks)

    def test_a_tool_holding_the_recordings_lock_keeps_the_prune_out(self):
        attempt(self.playtests / "loose")
        with recordings.lock(self.root):
            self.assertEqual(self.prune(), {"outcome": "skipped"})
        self.assertEqual(self.prune(), {"outcome": "done", "removed": 1})


if __name__ == "__main__":
    unittest.main()
