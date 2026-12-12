from __future__ import annotations

import importlib.util
import tempfile
import unittest
from pathlib import Path

WORKER_PATH = Path(__file__).resolve().parents[3] / "engine" / "scripts" / "emulator_worker.py"
spec = importlib.util.spec_from_file_location("emulator_worker_under_test", WORKER_PATH)
worker_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker_module)

PLAYER_X = 0xC101
EXCEPTION = 0xC200
FIRST_CONTEXT = 0xC202
LIVES = 0xD010


class StandInImage:
    size = (160, 144)
    width, height = size

    def __init__(self, frame: int) -> None:
        self.frame = frame

    def convert(self, _mode: str) -> StandInImage:
        return self

    def tobytes(self) -> bytes:
        return self.frame.to_bytes(4, "little")

    def save(self, buffer, format: str) -> None:
        buffer.write(b"PNG" + self.tobytes())


class StandInScreen:
    def __init__(self, game: StandInGame) -> None:
        self.game = game

    @property
    def image(self) -> StandInImage:
        return StandInImage(self.game.frame_count)


class StandInGame:
    def __init__(self, script, *, cgb: bool = False) -> None:
        self.script = script
        self.cgb = cgb
        self.frame_count = 0
        self.wram: dict[int, int] = {}
        self.pressed: list[tuple[str, str]] = []
        self.screen = StandInScreen(self)
        self.memory = self

    def __getitem__(self, key):
        if isinstance(key, tuple):
            bank, address = key
            return self.wram.get(address, 0) if bank == 1 else 0xEE
        if self.cgb and key >= 0xD000:
            raise AssertionError(f"a CGB read of banked WRAM {key:#x} without its bank")
        return self.wram.get(key, 0)

    def write(self, address: int, value: int, length: int = 1) -> None:
        for index, byte in enumerate(value.to_bytes(length, "little", signed=value < 0)):
            self.wram[address + index] = byte

    def tick(self, count: int, _render: bool, _sound: bool) -> bool:
        assert count == 1
        self.frame_count += 1
        self.script(self.frame_count, self)
        return True

    def button_press(self, button: str) -> None:
        self.pressed.append(("press", button))

    def button_release(self, button: str) -> None:
        self.pressed.append(("release", button))


class StandInRecording:
    status = "recording"

    def __init__(self, max_frames: int, used: int) -> None:
        self.total_frames = used
        self.limits = {"maxFrames": max_frames, "maxWallTimeMs": 60_000, "sampleEveryFrames": 10_000}
        self.branch_id = "branch-0001"
        self.branches = {"branch-0001": {"evidence": []}}

    def advanced(self, _frame, **_facts) -> None:
        self.total_frames += 1

    def check_budget(self, *_args, **_kwargs) -> None:
        pass

    def flush_steps(self, **_kwargs) -> None:
        pass

    def action(self, *_args, **_kwargs) -> None:
        pass

    def append(self, *_args, **_kwargs) -> dict:
        return {}

    def record_frame(self, *_args, **_kwargs) -> dict:
        return {}

    def snapshot(self) -> dict:
        return {"totalFrames": self.total_frames}


def worker_for(game: StandInGame, folder: str) -> worker_module.EmulatorWorker:
    worker = worker_module.EmulatorWorker(Path(folder))
    worker.emulator = game
    worker.cgb = game.cgb
    return worker


def probe(address: int, length: int = 1, signed: bool = False) -> dict:
    return {"address": address, "length": length, "signed": signed}


def inputs(*items: tuple[list[str], int]) -> list[dict]:
    return [
        {"buttons": buttons, "frames": frames, "samples": 1 if index == len(items) - 1 else 0}
        for index, (buttons, frames) in enumerate(items)
    ]


class StepWatchTests(unittest.TestCase):
    def setUp(self) -> None:
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)

    def test_recorded_step_returns_its_verified_final_frame(self):
        worker = worker_for(StandInGame(lambda *_: None), self.folder.name)
        recording = StandInRecording(60, 0)
        worker.recording = recording
        root = worker.project_root
        retained = root / "frame.png"

        def retain(image, **_kwargs):
            with retained.open("wb") as stream:
                image.save(stream, format="PNG")
            sample = worker_module.png_sample(image)
            recording.branches[recording.branch_id]["evidence"].append(
                {
                    "frame": worker.frame,
                    "path": str(retained),
                    "sha256": sample["sha256"],
                    "rgbaSha256": sample["rgbaSha256"],
                }
            )

        recording.record_frame = retain
        answer = worker.play_step({"inputs": inputs(([], 2))})
        self.assertEqual(answer["samples"][-1]["path"], str(retained))
        evidence = recording.branches[recording.branch_id]["evidence"][-1]
        self.assertEqual(worker.verified_evidence(evidence), evidence)
        retained.write_bytes(b"changed")
        with self.assertRaisesRegex(ValueError, "integrity"):
            worker.verified_evidence(evidence)

    def test_clip_destination_is_checked_against_the_recording_directory(self):
        worker = worker_for(StandInGame(lambda *_: None), self.folder.name)
        root = worker.project_root
        recording = root / "recording"
        recording.mkdir()
        (root / "artifacts").mkdir()
        worker.validate_clip_destination(root / "artifacts" / "clip.gif", recording)
        with self.assertRaisesRegex(ValueError, "Clips must be written"):
            worker.validate_clip_destination(root / "clip.gif", recording)

    def play(self, game: StandInGame, steps: list[dict], watch: dict, *, recording=None) -> dict:
        worker = worker_for(game, self.folder.name)
        worker.recording = recording
        self.worker = worker
        return worker.play_step({"inputs": steps, "watch": watch})

    def test_a_step_stops_on_the_frame_its_condition_becomes_true_and_plays_nothing_after(self):
        game = StandInGame(lambda frame, memory: memory.write(LIVES, 3 if frame < 47 else 2, 2))
        result = self.play(
            game,
            inputs((["right"], 30), (["a"], 30), ([], 100)),
            {"probes": [probe(LIVES, 2, True)], "stops": [{"terms": [{"probe": 0, "op": "lt", "value": 3}]}]},
        )
        self.assertEqual((result["frame"], result["advancedFrames"]), (47, 47))
        self.assertEqual(result["watch"]["stopped"], {"stop": 0, "frame": 47, "inputIndex": 1})
        self.assertEqual([sample["frame"] for sample in result["samples"]], [47])
        self.assertEqual(result["appliedButtons"], ["a"])
        self.assertEqual(game.pressed, [("press", "right"), ("release", "right"), ("press", "a")])

    def test_a_condition_true_at_the_start_fires_only_when_it_becomes_true_again(self):
        def script(frame, memory):
            memory.write(LIVES, 2 if frame < 10 or frame >= 25 else 5, 2)

        game = StandInGame(script)
        game.write(LIVES, 2, 2)
        result = self.play(
            game,
            inputs(([], 60)),
            {"probes": [probe(LIVES, 2, True)], "stops": [{"terms": [{"probe": 0, "op": "lt", "value": 3}]}]},
        )
        self.assertEqual(result["watch"]["stopped"]["frame"], 25)

    def test_a_guarded_position_waits_out_a_loading_scene_before_it_counts(self):
        def script(frame, memory):
            loading = frame < 5 or 20 <= frame < 24
            memory.write(EXCEPTION, 1 if loading else 0)
            memory.write(FIRST_CONTEXT, 0 if loading else 0xC300, 2)
            x = 0x7FFF if loading else (200 if frame < 12 else 100 if frame < 30 else 200) * 32
            memory.write(PLAYER_X, x, 2)

        game = StandInGame(script)
        game.write(EXCEPTION, 1)
        result = self.play(
            game,
            inputs((["right"], 120)),
            {
                "probes": [probe(PLAYER_X, 2), probe(EXCEPTION), probe(FIRST_CONTEXT, 2)],
                "stops": [
                    {
                        "terms": [{"probe": 0, "op": "gt", "value": 150 * 32 + 31}],
                        "unless": [{"probe": 1, "op": "ne", "value": 0}, {"probe": 2, "op": "eq", "value": 0}],
                    }
                ],
            },
        )
        self.assertEqual(result["watch"]["stopped"]["frame"], 30)

    def test_each_watched_change_is_logged_with_its_frame_up_to_the_limit(self):
        game = StandInGame(lambda frame, memory: memory.write(LIVES, frame, 2))
        result = self.play(game, inputs(([], 40)), {"probes": [probe(LIVES, 2, True)], "logs": [0]})
        events = result["watch"]["events"]
        self.assertEqual(len(events), worker_module.MAX_WATCH_EVENTS)
        self.assertEqual(events[:2], [{"frame": 1, "probe": 0, "value": 1}, {"frame": 2, "probe": 0, "value": 2}])
        self.assertEqual(events[-1], {"frame": 32, "probe": 0, "value": 32})
        self.assertTrue(result["watch"]["eventsTruncated"])
        self.assertNotIn("stopped", result["watch"])
        self.assertEqual(result["frame"], 40)

    def test_a_cgb_reads_banked_wram_from_bank_one(self):
        game = StandInGame(lambda frame, memory: memory.write(LIVES, 9 if frame == 6 else 0, 2), cgb=True)
        result = self.play(
            game,
            inputs(([], 20)),
            {"probes": [probe(LIVES, 2, True)], "stops": [{"terms": [{"probe": 0, "op": "eq", "value": 9}]}]},
        )
        self.assertEqual(result["watch"]["stopped"]["frame"], 6)

    def test_a_step_that_can_stop_plays_the_recording_frames_that_fit(self):
        game = StandInGame(lambda frame, memory: memory.write(LIVES, 2 if frame >= 20 else 3, 2))
        stop = {"terms": [{"probe": 0, "op": "lt", "value": 3}]}
        result = self.play(
            game,
            inputs(([], 600)),
            {"probes": [probe(LIVES, 2, True)], "stops": [stop]},
            recording=StandInRecording(max_frames=1000, used=900),
        )
        self.assertEqual(result["watch"]["stopped"]["frame"], 20)

    def test_a_step_that_never_stops_fails_where_the_recording_ends(self):
        game = StandInGame(lambda frame, memory: memory.write(LIVES, 3, 2))
        stop = {"terms": [{"probe": 0, "op": "lt", "value": 3}]}
        with self.assertRaises(worker_module.TimelineExecutionError) as raised:
            self.play(
                game,
                inputs(([], 600)),
                {"probes": [probe(LIVES, 2, True)], "stops": [stop]},
                recording=StandInRecording(max_frames=1000, used=900),
            )
        self.assertIn("frame limit", str(raised.exception))
        self.assertEqual(self.worker.frame, 100)

    def test_a_step_that_must_play_every_frame_is_refused_before_one_plays(self):
        game = StandInGame(lambda frame, memory: memory.write(LIVES, frame, 2))
        with self.assertRaises(worker_module.TimelineExecutionError) as raised:
            self.play(
                game,
                inputs(([], 600)),
                {"probes": [probe(LIVES, 2, True)], "logs": [0]},
                recording=StandInRecording(max_frames=1000, used=900),
            )
        self.assertIn("frame limit", str(raised.exception))
        self.assertEqual((self.worker.frame, game.frame_count), (0, 0))

    def test_a_malformed_plan_is_refused_before_anything_plays(self):
        stop = {"terms": [{"probe": 0, "op": "changed"}]}
        for label, watch in (
            ("a probe outside WRAM", {"probes": [probe(0x8000)], "stops": [stop]}),
            ("too many probes", {"probes": [probe(0xC000 + index) for index in range(25)], "stops": [stop]}),
            (
                "an unknown operation",
                {"probes": [probe(LIVES)], "stops": [{"terms": [{"probe": 0, "op": "le", "value": 1}]}]},
            ),
            ("a stop as a bare list", {"probes": [probe(LIVES)], "stops": [[{"probe": 0, "op": "changed"}]]}),
            ("an empty unless", {"probes": [probe(LIVES)], "stops": [{**stop, "unless": []}]}),
            (
                "a term on a missing probe",
                {"probes": [probe(LIVES)], "stops": [{"terms": [{"probe": 1, "op": "changed"}]}]},
            ),
            ("neither stops nor logs", {"probes": [probe(LIVES)]}),
        ):
            game = StandInGame(lambda frame, memory: None)
            with self.subTest(label), self.assertRaises(worker_module.RequestValidationError):
                self.play(game, inputs(([], 10)), watch)
            self.assertEqual(game.frame_count, 0, label)
