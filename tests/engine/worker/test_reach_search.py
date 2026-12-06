from __future__ import annotations

import importlib.util
import io
import json
import tempfile
import threading
import time
import unittest
from pathlib import Path
from unittest import mock

WORKER_PATH = Path(__file__).resolve().parents[3] / "engine" / "scripts" / "emulator_worker.py"
spec = importlib.util.spec_from_file_location("emulator_worker_reach_under_test", WORKER_PATH)
worker_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker_module)

SCENE = 0xC0A0
PLAYER_X = 0xC101
PLAYER_Y = 0xC103
LIVES = 0xD010
OIL = 0xD012
PLATFORM_STATE = 0xC040
HALL = 5 | (0x4000 << 8)
DOOR = 5 | (0x4100 << 8)
ELSEWHERE = 6 | (0x4000 << 8)
DOOR_PIXELS = 100
CORRIDOR_PIXELS = 160
PATROL = range(40, 60)
PATROL_PERIOD = 30
NO_SHA = "0" * 64


class StandInGame:
    def __init__(self, script) -> None:
        self.script = script
        self.frame_count = 0
        self.wram: dict[int, int] = {}
        self.held: set[str] = set()
        self.pressed: list[tuple[str, str]] = []
        self.memory = self

    def __getitem__(self, address: int) -> int:
        return self.wram.get(address, 0)

    def write(self, address: int, value: int, length: int = 1) -> None:
        for index, byte in enumerate(value.to_bytes(length, "little", signed=value < 0)):
            self.wram[address + index] = byte

    def read(self, address: int, length: int = 2) -> int:
        return int.from_bytes(bytes(self[address + index] for index in range(length)), "little")

    def tick(self, count: int, _render: bool, _sound: bool) -> bool:
        assert count == 1
        self.frame_count += 1
        self.script(self)
        return True

    def button_press(self, button: str) -> None:
        self.pressed.append(("press", button))
        self.held.add(button)

    def button_release(self, button: str) -> None:
        self.pressed.append(("release", button))
        self.held.discard(button)

    def set_emulation_speed(self, _speed: int) -> None:
        pass

    def stop(self, save: bool) -> None:
        assert save is False

    def save_state(self, buffer: io.BytesIO) -> None:
        state = {"frame": self.frame_count, "wram": sorted(self.wram.items()), "held": sorted(self.held)}
        buffer.write(json.dumps(state).encode())

    def load_state(self, buffer: io.BytesIO) -> None:
        state = json.loads(buffer.read())
        self.frame_count = state["frame"]
        self.wram = {address: value for address, value in state["wram"]}
        self.held = set(state["held"])


def corridor(game: StandInGame) -> None:
    x = game.read(PLAYER_X)
    if "right" in game.held:
        x = min(CORRIDOR_PIXELS * 32, x + 32)
    if "left" in game.held:
        x = max(0, x - 32)
    game.write(PLAYER_X, x, 2)
    game.write(SCENE, DOOR if x >= DOOR_PIXELS * 32 else HALL, 3)


def patrolled(game: StandInGame) -> None:
    corridor(game)
    if game.read(PLAYER_X) // 32 in PATROL and (game.frame_count // PATROL_PERIOD) % 2 == 0:
        game.write(LIVES, 2, 2)


def oil_on_a(game: StandInGame) -> None:
    game.write(SCENE, HALL, 3)
    if "a" in game.held:
        game.write(OIL, 1, 2)


def lives_lost_on(frame: int):
    def script(game: StandInGame) -> None:
        corridor(game)
        if game.frame_count == frame:
            game.write(LIVES, 2, 2)

    return script


def anything_held_on_frame_one(game: StandInGame) -> None:
    corridor(game)
    if game.frame_count == 1 and game.held:
        game.write(LIVES, 2, 2)


def oil_on_a_on_frame_one(game: StandInGame) -> None:
    game.write(SCENE, HALL, 3)
    if "a" in game.held and game.frame_count == 1:
        game.write(OIL, 1, 2)


def oil_on_a_past_ten_pixels(game: StandInGame) -> None:
    corridor(game)
    if "a" in game.held and game.read(PLAYER_X) >= 10 * 32:
        game.write(OIL, 1, 2)


def door_while_holding(buttons: set[str]):
    def script(game: StandInGame) -> None:
        game.write(SCENE, DOOR if buttons <= game.held else HALL, 3)

    return script


def new_game(script) -> StandInGame:
    game = StandInGame(script)
    game.write(SCENE, HALL, 3)
    game.write(LIVES, 3, 2)
    return game


def probe(address: int, length: int = 1, signed: bool = False) -> dict:
    return {"address": address, "length": length, "signed": signed}


def level(*terms: dict) -> dict:
    return {"terms": list(terms), "level": True}


LIVES_LOST = level({"probe": 1, "op": "lt", "value": 3})
AT_DOOR = level({"probe": 0, "op": "eq", "value": DOOR})
NOWHERE = level({"probe": 0, "op": "eq", "value": ELSEWHERE})
LIVES_PROBE = probe(LIVES, 2, True)


def reach_plan(stops: list[dict], avoids: int, *, watched=(LIVES_PROBE,), **fields) -> dict:
    return {
        "romSha256": NO_SHA,
        "frame": 0,
        "watch": {"probes": [probe(SCENE, 3), *watched], "stops": stops, "logs": [0]},
        "avoids": avoids,
        "budgetMs": 5_000,
        "margins": False,
        "search": {
            "probes": [probe(SCENE, 3), probe(PLAYER_X, 2), probe(PLAYER_Y, 2)],
            "scene": 0,
            "player": {"x": 1, "y": 2, "unit": 32},
            "moves": [{"scene": HALL, "moves": "topdown"}, {"scene": DOOR, "moves": "topdown"}],
        },
        **fields,
    }


def search(
    game: StandInGame, plan: dict, *, limit: int = 36_000, frames: int | None = None
) -> worker_module.ReachSearch:
    worker_module.reach_request(plan)
    watch = worker_module.StepWatch({**plan["watch"], "logs": []}, cgb=False)
    watch.start(game.memory)
    if frames is not None:
        return worker_module.ReachSearch(
            game, plan, watch, set(), threading.Event(), limit=limit, deadline=frames, clock=lambda emulated: emulated
        )
    deadline = time.monotonic() + plan["budgetMs"] / 1000
    return worker_module.ReachSearch(game, plan, watch, set(), threading.Event(), limit=limit, deadline=deadline)


def played_frames(script, inputs: list[dict]) -> list[tuple[int, int, int]]:
    game = new_game(script)
    frames = []
    for step in inputs:
        game.held = set(step["buttons"])
        for _ in range(step["frames"]):
            game.tick(1, False, False)
            frames.append((game.frame_count, game.read(SCENE, 3), game.read(LIVES)))
    return frames


class ReachSearchTests(unittest.TestCase):
    def test_a_goal_found_is_reached_on_the_last_frame_of_its_route_and_not_before(self):
        answer = search(new_game(corridor), reach_plan([AT_DOOR], 0)).run()
        self.assertEqual(answer["outcome"], "found")
        frames = played_frames(corridor, answer["inputs"])
        self.assertEqual(len(frames), answer["frames"])
        self.assertEqual([scene for _, scene, _ in frames].index(DOOR), len(frames) - 1)

    def test_a_route_never_meets_an_avoid_even_with_its_moves_started_late(self):
        answer = search(new_game(patrolled), reach_plan([LIVES_LOST, AT_DOOR], 1)).run()
        self.assertEqual(answer["outcome"], "found")
        frames = played_frames(patrolled, answer["inputs"])
        self.assertTrue(all(lives == 3 for _, _, lives in frames))
        self.assertEqual(frames[-1][1], DOOR)

    def test_an_avoid_that_holds_on_the_goals_frame_wins_and_nothing_is_found(self):
        plan = reach_plan(
            [level({"probe": 1, "op": "gt", "value": 0}), level({"probe": 1, "op": "changed"})],
            1,
            watched=(probe(OIL, 2, True),),
            budgetMs=1_500,
        )
        reach = search(new_game(oil_on_a), plan)
        answer = reach.run()
        self.assertEqual((answer["outcome"], answer["reason"]), ("notFound", "noNewStates"))
        self.assertTrue(any(stop == 0 for *_, stop in reach.progress.failures))

    def test_a_survive_goal_plays_exactly_its_frames_with_no_avoid(self):
        answer = search(new_game(patrolled), reach_plan([LIVES_LOST], 1, survives=200)).run()
        self.assertEqual((answer["outcome"], answer["frames"]), ("found", 200))
        self.assertTrue(all(lives == 3 for _, _, lives in played_frames(patrolled, answer["inputs"])))

    def test_an_avoid_on_a_survivals_last_frame_is_not_survived(self):
        answer = search(new_game(anything_held_on_frame_one), reach_plan([LIVES_LOST], 1, survives=1)).run()
        self.assertEqual((answer["outcome"], answer["frames"]), ("found", 1))
        self.assertTrue(all(lives == 3 for _, _, lives in played_frames(anything_held_on_frame_one, answer["inputs"])))

    def test_a_survival_is_checked_late_only_up_to_its_last_frame(self):
        script = lives_lost_on(21)
        answer = search(new_game(script), reach_plan([LIVES_LOST], 1, survives=20)).run()
        self.assertEqual((answer["outcome"], answer["frames"]), ("found", 20))

    def test_a_goal_that_two_frames_late_is_missed_is_not_a_route(self):
        plan = reach_plan(
            [level({"probe": 1, "op": "gt", "value": 0})], 0, watched=(probe(OIL, 2, True),), budgetMs=1_000
        )
        self.assertEqual(search(new_game(oil_on_a_on_frame_one), plan).run()["outcome"], "notFound")

    def test_a_goal_past_the_input_limit_is_not_found(self):
        plan = reach_plan(
            [level({"probe": 1, "op": "gt", "value": 0})], 0, watched=(probe(OIL, 2, True),), budgetMs=1_000
        )
        with mock.patch.object(worker_module, "MAX_REACH_INPUTS", 1):
            answer = search(new_game(oil_on_a_past_ten_pixels), plan).run()
        self.assertEqual(answer["outcome"], "notFound")

    def test_each_scene_type_presses_its_own_buttons(self):
        for moves, buttons in (
            ("topdown", {"b"}),
            ("topdown", {"start"}),
            ("adventure", {"b"}),
            ("adventure", {"start"}),
            ("shooter", {"b"}),
            ("platform", {"down", "a"}),
        ):
            with self.subTest(moves, buttons=sorted(buttons)):
                plan = reach_plan([AT_DOOR], 0)
                plan["search"]["moves"] = [{"scene": HALL, "moves": moves}]
                answer = search(new_game(door_while_holding(buttons)), plan).run()
                self.assertEqual(answer["outcome"], "found")
                self.assertLessEqual(buttons, set(answer["inputs"][-1]["buttons"]))

    def test_the_best_progress_counts_the_safe_frames_before_an_avoid(self):
        answer = search(new_game(lives_lost_on(4)), reach_plan([LIVES_LOST, NOWHERE], 1, budgetMs=1_000)).run()
        self.assertEqual((answer["outcome"], answer["reason"]), ("notFound", "everyBranchAvoided"))
        self.assertEqual(answer["best"]["frame"], 3)

    def test_a_goal_never_reached_names_the_best_progress_and_why(self):
        answer = search(new_game(corridor), reach_plan([NOWHERE], 0), frames=20_000).run()
        self.assertEqual(answer["outcome"], "notFound")
        self.assertIn(answer["reason"], {"budget", "noNewStates"})
        self.assertIn(answer["best"]["scene"], {HALL, DOOR})
        self.assertGreater(answer["best"]["player"]["x"], 0)

    def test_a_route_is_never_longer_than_the_room_it_has(self):
        answer = search(new_game(corridor), reach_plan([AT_DOOR], 0, budgetMs=1_500), limit=50).run()
        self.assertEqual(answer["outcome"], "notFound")
        self.assertEqual(answer["best"]["frame"], 50)

    def test_toward_names_the_best_progress_by_the_side_it_heads_to(self):
        start = 50
        best = {}
        for direction in ("left", "right"):
            game = new_game(corridor)
            game.write(PLAYER_X, start * 32, 2)
            plan = reach_plan([NOWHERE], 0, budgetMs=1_000)
            plan["search"]["toward"] = {"direction": direction}
            best[direction] = search(game, plan).run()["best"]
        self.assertLess(best["left"]["player"]["x"], start)
        self.assertGreater(best["right"]["player"]["x"], start)

    def test_margins_measure_late_inputs_on_the_route(self):
        reach = search(new_game(patrolled), reach_plan([LIVES_LOST, AT_DOOR], 1, margins=True))
        route = worker_module.extended(None, [(frozenset({"right"}), 120)])
        margins = reach.found(route, reach.scratch.save())["margins"]
        self.assertEqual((margins["trials"], margins["complete"]), (worker_module.REACH_MARGIN_TRIALS, True))
        self.assertTrue(0 <= margins["survivalRate"] <= 1)
        self.assertIn(margins["narrowestWindow"]["frames"], range(5))

    def test_an_input_too_short_to_start_late_is_never_counted_as_late(self):
        plan = reach_plan([level({"probe": 1, "op": "gt", "value": 0})], 0, watched=(probe(OIL, 2, True),))
        reach = search(new_game(oil_on_a), plan)
        margins = worker_module.RouteMargins(reach, [(frozenset({"a"}), 1)]).measure(reach.scratch.save())
        self.assertEqual((margins["survivalRate"], margins["complete"]), (1, True))
        self.assertNotIn("narrowestWindow", margins)

    def test_margins_stop_at_the_budget_and_the_route_is_still_answered(self):
        reach = search(new_game(patrolled), reach_plan([LIVES_LOST, AT_DOOR], 1, margins=True))
        root = reach.scratch.save()
        reach.scratch.deadline = time.monotonic()
        answer = reach.found(worker_module.extended(None, [(frozenset({"right"}), 120)]), root)
        self.assertEqual(answer["inputs"], [{"buttons": ["right"], "frames": 120}])
        self.assertEqual((answer["margins"]["complete"], answer["margins"]["trials"]), (False, 0))


class ScratchTests(unittest.TestCase):
    def reach(self, script) -> worker_module.ReachSearch:
        return search(new_game(script), reach_plan([LIVES_LOST, AT_DOOR], 1))

    def scratch(self, script) -> worker_module.Scratch:
        return self.reach(script).scratch

    def test_a_move_that_works_on_time_but_not_two_frames_late_is_refused(self):
        def hazard(game: StandInGame) -> None:
            corridor(game)
            if "right" in game.held and game.frame_count in (9, 10):
                game.write(LIVES, 2, 2)

        reach = self.reach(hazard)
        origin = worker_module.Checkpoint(reach.scratch.save(), None)
        walk = worker_module.Move(((frozenset({"right"}), 8),))
        outcome, played = reach.scratch.play(walk, None)
        self.assertEqual((outcome, played), ("clear", [(frozenset({"right"}), 8)]))
        self.assertFalse(reach.reacts(origin, [(walk, played)], False))

    def test_a_survivals_last_move_started_late_must_last_to_its_end_after_landing_early(self):
        plan = reach_plan([LIVES_LOST], 1, survives=12)
        plan["search"]["probes"].append(probe(PLATFORM_STATE))
        plan["search"]["platform"] = {"probe": 3, "landed": [1]}
        game = new_game(lives_lost_on(11))
        game.write(PLATFORM_STATE, 1)
        reach = search(game, plan)
        origin = worker_module.Checkpoint(reach.scratch.save(), None)
        self.assertTrue(reach.reacts(origin, [(worker_module.REACH_DROP, [])], False))
        self.assertFalse(reach.reacts(origin, [(worker_module.REACH_DROP, [])], True))

    def test_a_move_stops_where_its_room_ends(self):
        scratch = self.scratch(corridor)
        outcome, played = scratch.play(worker_module.Move(((frozenset({"right"}), 24),)), 10)
        self.assertEqual((outcome, played), ("room", [(frozenset({"right"}), 10)]))

    def test_a_load_restores_the_buttons_and_the_watch_without_pressing_anything(self):
        scratch = self.scratch(corridor)
        scratch.press(frozenset({"right"}))
        scratch.tick()
        saved = scratch.save()
        scratch.press(frozenset())
        pressed = len(scratch.emulator.pressed)
        scratch.load(saved)
        self.assertEqual(scratch.held, frozenset({"right"}))
        self.assertEqual(len(scratch.emulator.pressed), pressed)
        self.assertEqual(scratch.emulator.held, {"right"})


PLAYER_SLOT = 0xC300
PICKUP_SLOT = 0xC338
ACTIVE_ONLY = 0x20


def actor(game: StandInGame, slot: int, x_pixels: int, flags: int, y_pixels: int = 64) -> None:
    game.write(slot, flags)
    game.write(slot + 1, x_pixels * 32, 2)
    game.write(slot + 3, y_pixels * 32, 2)
    for offset, bound in zip((6, 8, 10, 12), (0, 16 * 32 - 1, 0, 8 * 32 - 1), strict=True):
        game.write(slot + offset, bound, 2)


class ActorTouchTests(unittest.TestCase):
    def touching(self, pickup_x: int, flags: int, pickup_y: int = 64) -> bool:
        game = new_game(corridor)
        actor(game, PLAYER_SLOT, 40, ACTIVE_ONLY | 0x08)
        actor(game, PICKUP_SLOT, pickup_x, flags, pickup_y)
        touch = level({"op": "touches", "actor": PICKUP_SLOT, "player": PLAYER_SLOT})
        watch = worker_module.StepWatch({"probes": [probe(SCENE, 3)], "stops": [touch]}, cgb=False)
        watch.start(game.memory)
        return watch.holding[0]

    def test_a_pickup_that_stopped_the_player_beside_it_and_turned_its_collision_off_is_touched(self):
        self.assertTrue(self.touching(56, ACTIVE_ONLY))

    def test_an_overlapping_actor_is_touched(self):
        self.assertTrue(self.touching(50, ACTIVE_ONLY, 68))

    def test_an_actor_two_pixels_away_diagonally_beside_or_inactive_is_not_touched(self):
        self.assertFalse(self.touching(58, ACTIVE_ONLY))
        self.assertFalse(self.touching(56, ACTIVE_ONLY, 72))
        self.assertFalse(self.touching(56, 0x08))


class StatePoolTests(unittest.TestCase):
    def test_saves_stop_at_the_capacity_and_a_release_makes_room(self):
        game = new_game(corridor)
        size = len(json.dumps({"frame": 0, "wram": sorted(game.wram.items()), "held": []}))
        pool = worker_module.StatePool(game, capacity=size * 3)
        handles = [pool.save(index) for index in range(4)]
        self.assertEqual(handles[3], None)
        pool.release(handles[0])
        self.assertIsNotNone(pool.save("again"))

    def test_keep_only_releases_every_other_state(self):
        pool = worker_module.StatePool(new_game(corridor))
        kept, *others = [pool.save(index) for index in range(3)]
        pool.keep_only(kept)
        self.assertEqual(list(pool.states), [kept])
        self.assertEqual(pool.used, len(pool.states[kept][0]))
        self.assertTrue(others)


class ChangeButtonsTests(unittest.TestCase):
    def test_releases_then_presses_each_in_sorted_order_and_updates_the_held_set(self):
        game = new_game(corridor)
        held = {"a", "right"}
        changed = worker_module.change_buttons(game, held, {"right", "up", "b"})
        self.assertEqual(changed, (["a"], ["b", "up"]))
        self.assertEqual(game.pressed, [("release", "a"), ("press", "b"), ("press", "up")])
        self.assertEqual(held, {"right", "up", "b"})


class StandInRecording:
    status = "recording"

    def __init__(self, max_frames: int, used: int) -> None:
        self.total_frames = used
        self.limits = {"maxFrames": max_frames}


class ReachPlanTests(unittest.TestCase):
    def setUp(self) -> None:
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.game = new_game(corridor)
        worker = worker_module.EmulatorWorker(Path(folder.name))
        worker.emulator = self.game
        worker.cgb = False
        worker.rom_bytes = bytes(0x150)
        worker.rom_sha256 = NO_SHA
        worker.frame = 0
        worker.runtime = {"soundEmulated": False}
        worker.controller_dirty = False
        worker.recording = None
        self.worker = worker

    def test_a_survival_with_no_avoid_is_searched_and_found(self):
        plan = reach_plan([], 0, survives=30)
        del plan["watch"]["stops"]
        with mock.patch.object(worker_module, "create_pyboy", return_value=new_game(corridor)):
            answer = self.worker.reach_plan(plan)
        self.assertEqual((answer["outcome"], answer["frames"]), ("found", 30))
        self.assertEqual(self.game.frame_count, 0)

    def test_a_goal_already_true_is_found_with_no_frames(self):
        self.game.write(SCENE, DOOR, 3)
        answer = self.worker.reach_plan(reach_plan([LIVES_LOST, AT_DOOR], 1))
        self.assertEqual((answer["outcome"], answer["frames"], answer["inputs"]), ("found", 0, []))

    def test_an_avoid_already_true_pending_buttons_a_real_time_clock_and_a_full_recording_are_refused(self):
        self.game.write(LIVES, 2, 2)
        answer = self.worker.reach_plan(reach_plan([LIVES_LOST, AT_DOOR], 1))
        self.assertEqual(answer["code"], "REACH_AVOID_ALREADY_TRUE")
        self.game.write(LIVES, 3, 2)
        cases = (
            ("REACH_CONTROLLER_PENDING", {"controller_dirty": True}, {}),
            ("REACH_NONDETERMINISTIC", {"rom_bytes": bytes(0x147) + b"\x10" + bytes(8)}, {}),
            ("REACH_RECORDING_FULL", {"recording": StandInRecording(1_000, 990)}, {"survives": 50}),
        )
        for code, state, fields in cases:
            with self.subTest(code), mock.patch.multiple(self.worker, **state):
                stops = [LIVES_LOST] if "survives" in fields else [LIVES_LOST, AT_DOOR]
                answer = self.worker.reach_plan(reach_plan(stops, 1, **fields))
                self.assertEqual((answer["outcome"], answer["code"]), ("refused", code))
        self.assertEqual(self.game.frame_count, 0)

    def test_a_scratch_copy_that_fails_is_an_answer_and_the_session_is_untouched(self):
        with mock.patch.object(worker_module, "create_pyboy", side_effect=RuntimeError("no PyBoy here")):
            answer = self.worker.reach_plan(reach_plan([LIVES_LOST, AT_DOOR], 1))
        self.assertEqual(answer["outcome"], "scratchFailed")
        self.assertIn("no PyBoy here", answer["message"])
        self.assertEqual((self.worker.frame, self.game.frame_count, self.game.pressed), (0, 0, []))

    def test_a_plan_for_another_frame_or_malformed_is_refused_as_a_request(self):
        for label, plan in (
            ("another frame", reach_plan([AT_DOOR], 0, frame=7)),
            ("a stop that is not level", reach_plan([{"terms": AT_DOOR["terms"]}], 0)),
            ("more avoids than stops", reach_plan([AT_DOOR], 1)),
            (
                "an unknown move set",
                {
                    **reach_plan([AT_DOOR], 0),
                    "search": {**reach_plan([AT_DOOR], 0)["search"], "moves": [{"scene": HALL, "moves": "flying"}]},
                },
            ),
        ):
            with self.subTest(label), self.assertRaises(worker_module.RequestValidationError):
                self.worker.reach_plan(plan)
        self.assertEqual(self.game.frame_count, 0)


class RouteTests(unittest.TestCase):
    def test_a_route_merges_the_same_buttons_held_in_a_row(self):
        route = worker_module.extended(None, [(frozenset({"right"}), 8), (frozenset({"right"}), 4), (frozenset(), 2)])
        self.assertEqual(worker_module.route_inputs(route), [(frozenset({"right"}), 12), (frozenset(), 2)])
        self.assertEqual((route.total, route.inputs), (14, 2))


if __name__ == "__main__":
    unittest.main()
