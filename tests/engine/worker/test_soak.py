from __future__ import annotations

import collections
import itertools
import json
import threading
import unittest
from pathlib import Path
from unittest import mock

from tests.engine.worker import test_reach_search as reach
from tests.engine.worker import test_smoke_run as smoke

worker_module = reach.worker_module
TABLE = json.loads((Path(__file__).resolve().parents[1] / "script-waits" / "cases.json").read_text())
LIVE = TABLE["live"]
TIME = 0xC0E0
SOAK = {"live": LIVE, "rules": TABLE["rules"], "gameTime": TIME}
BOOT = worker_module.SMOKE_BOOT_FRAMES
START_FRAMES = worker_module.SMOKE_START_FRAMES
CASES = {case["name"]: case for case in TABLE["cases"]}


def case_rom(case: dict) -> bytes:
    rom = bytearray(0x8000)
    for offset, value in case["rom"].items():
        rom[int(offset)] = value
    return bytes(rom)


def game_with(script, case: dict | None = None, actors: int = 1) -> smoke.RenderedGame:
    def ticking(game: reach.StandInGame) -> None:
        script(game)
        game.write(TIME, game.frame_count & 0xFF)

    game = smoke.new_game(ticking)
    game.write(LIVE["actorsLength"], actors)
    for address, value in ({} if case is None else case["wram"]).items():
        game.write(int(address), value)
    return game


def still(_game: reach.StandInGame) -> None:
    pass


def at_frame(frame: int, write):
    def script(game: reach.StandInGame) -> None:
        if game.frame_count >= frame:
            write(game)

    return script


def soaked(game, *checks, soak=SOAK, rom=bytes(0x8000)) -> tuple[dict, dict]:
    plan = worker_module.smoke_request({**smoke.request(*checks), "soak": soak})
    reads = worker_module.TileReads(smoke.TILES, False)
    run = worker_module.GoalRun(game, plan, reads, threading.Event())
    for check in plan["checks"]:
        run.check(check)
    soak_reads = worker_module.SoakReads(soak, plan["scenes"], rom, False)
    result = worker_module.Soak(game, reads, soak_reads, run.tiles, "seed", threading.Event()).run(run.starts)
    return result, run.tiles.result()


def found(result: dict) -> list[tuple]:
    return [(finding["invariant"], finding["frame"], finding["detail"]) for finding in result["findings"]]


POWER_ON = {"scene": reach.HALL}


class WaitingForInputTests(unittest.TestCase):
    def test_each_shared_case_waits_for_input_exactly_as_the_engine_reads_it(self):
        for case in TABLE["cases"]:
            with self.subTest(case["name"]):
                memory = collections.defaultdict(int, {int(address): value for address, value in case["wram"].items()})
                reads = worker_module.SoakReads(SOAK, [], case_rom(case), False)
                locked = reads.read(memory, LIVE["lockState"]) != 0
                self.assertEqual(reads.waiting(memory, locked), case["waiting"])


class SoakTests(unittest.TestCase):
    def test_a_sound_game_is_soaked_from_power_on_and_each_scene_its_routes_reach_without_findings(self):
        result, sheet = soaked(game_with(smoke.one_way_door), ("T1", [smoke.AT_DOOR]))
        self.assertEqual(
            {key: result[key] for key in ("status", "starts", "notSoaked", "frames", "findings", "visited")},
            {
                "status": "ran",
                "starts": 2,
                "notSoaked": 0,
                "frames": 2 * START_FRAMES,
                "findings": [],
                "visited": sorted([reach.HALL, reach.DOOR]),
            },
        )
        self.assertIn(("pickup", POWER_ON), [(tile["kind"], tile.get("start")) for tile in sheet["tiles"]])

    def test_a_soak_reads_the_same_moves_for_the_same_rom_and_start(self):
        def trail(game: reach.StandInGame) -> None:
            smoke.one_way_door(game)
            if game.frame_count == BOOT + 400:
                game.write(reach.SCENE, reach.ELSEWHERE, 3)

        first, _ = soaked(game_with(trail))
        second, _ = soaked(game_with(trail))
        self.assertEqual(first, second)

    def test_a_game_time_that_stops_is_frozen_after_120_frames_in_each_start_with_its_tile(self):
        def stopped(game: reach.StandInGame) -> None:
            smoke.one_way_door(game)
            game.write(TIME, 7)

        game = game_with(still)
        game.script = stopped
        result, sheet = soaked(game, ("T1", [smoke.AT_DOOR]))
        door_start = next(
            tile["frame"] for tile in sheet["tiles"] if (tile["kind"], tile["scene"]) == ("scene", reach.DOOR)
        )
        self.assertEqual(
            [
                (finding["invariant"], finding["scene"], finding["frame"], finding["start"])
                for finding in result["findings"]
            ],
            [
                ("frozen", reach.HALL, BOOT + 120, POWER_ON),
                ("frozen", reach.DOOR, door_start + 120, {"check": "T1", "step": 1, "scene": reach.DOOR}),
            ],
        )
        self.assertEqual(result["findings"][0]["detail"], "_game_time stayed 7 for 120 frames")
        self.assertEqual(result["frames"], 240)
        self.assertEqual(
            [(tile["invariant"], tile["frame"], tile["start"]) for tile in sheet["tiles"] if tile["kind"] == "finding"],
            [(finding["invariant"], finding["frame"], finding["start"]) for finding in result["findings"]],
        )

    def test_a_game_time_that_stops_after_119_frames_resumes_without_a_finding(self):
        def paused(game: reach.StandInGame) -> None:
            if 300 <= game.frame_count < 420:
                game.write(TIME, 44)

        game = game_with(still)
        game.script = lambda played: (played.write(TIME, played.frame_count & 0xFF), paused(played))
        self.assertEqual(found(soaked(game)[0]), [])

    def test_a_freeze_spanning_a_brief_unknown_scene_pointer_is_still_frozen(self):
        def stalled(game: reach.StandInGame) -> None:
            game.write(TIME, min(game.frame_count, 299) & 0xFF)
            game.write(reach.SCENE, reach.ELSEWHERE if 410 <= game.frame_count < 420 else reach.HALL, 3)

        game = game_with(still)
        game.script = stalled
        self.assertEqual([(invariant, frame) for invariant, frame, _ in found(soaked(game)[0])], [("frozen", 419)])

    def test_without_a_game_time_read_a_frozen_game_is_not_judged(self):
        game = game_with(still)
        game.script = lambda played: played.write(TIME, 7)
        result, _ = soaked(game, soak={key: SOAK[key] for key in ("live", "rules")})
        self.assertEqual(found(result), [])

    def test_a_lock_held_without_waiting_for_input_is_locked_after_1200_frames(self):
        game = game_with(at_frame(300, lambda played: played.write(LIVE["lockState"], 1)))
        self.assertEqual(
            found(soaked(game)[0]),
            [("locked", 1499, "a script held the player for 1200 frames without waiting for input")],
        )

    def test_a_lock_is_forgiven_while_its_script_waits_for_input_and_not_for_a_background_wait(self):
        waits = CASES["a locked script waits for input in the executing waitable context"]
        result, _ = soaked(game_with(still, waits), rom=case_rom(waits))
        self.assertEqual(found(result), [])
        background = CASES["a locked script runs while a background context waits for input"]
        result, _ = soaked(game_with(still, background), rom=case_rom(background))
        self.assertEqual([(invariant, frame) for invariant, frame, _ in found(result)], [("locked", BOOT + 1200)])

    def test_one_frame_waiting_for_input_starts_the_lock_count_again(self):
        waits = CASES["a locked script waits for input in the executing waitable context"]
        first = int(waits["wram"][str(LIVE["firstContext"])]) | int(waits["wram"][str(LIVE["firstContext"] + 1)]) << 8

        def once(game: reach.StandInGame) -> None:
            game.write(LIVE["firstContext"], first if game.frame_count == 1000 else 0, 2)

        result, _ = soaked(game_with(once, waits), rom=case_rom(waits))
        self.assertEqual([(invariant, frame) for invariant, frame, _ in found(result)], [("locked", 2200)])

    def test_a_player_more_than_16_pixels_outside_the_scene_is_out_of_the_map_on_each_axis_wrapping_below_zero(self):
        placements = {
            (176, 0): [],
            (177, 0): [("outOfMap", 300, "player x 177 px, scene 0-160 px")],
            (2032, 0): [],
            (2031, 0): [("outOfMap", 300, "player x 2031 px, scene 0-160 px")],
            (0, 2040): [],
            (0, 161): [("outOfMap", 300, "player y 161 px, scene 0-144 px")],
        }
        for (x, y), expected in placements.items():
            with self.subTest(x=x, y=y):

                def place(game: reach.StandInGame, x=x, y=y) -> None:
                    game.write(reach.PLAYER_X, x * 32, 2)
                    game.write(reach.PLAYER_Y, y * 32, 2)

                self.assertEqual(found(soaked(game_with(at_frame(300, place)))[0]), expected)

    def test_a_player_outside_the_map_with_no_actors_loaded_is_not_judged(self):
        def place(game: reach.StandInGame) -> None:
            game.write(reach.PLAYER_X, 400 * 32, 2)

        self.assertEqual(found(soaked(game_with(at_frame(300, place), actors=0))[0]), [])

    def test_a_scene_pointer_naming_no_scene_for_30_frames_in_a_row_is_a_bad_scene(self):
        bad = [("badScene", 329, f"the scene pointer {reach.ELSEWHERE:#08x} named no scene for 30 frames")]
        for spans, expected in (
            ([range(300, 329)], []),
            ([range(300, 330)], bad),
            ([range(300, 320), range(321, 341)], []),
        ):
            with self.subTest(spans=spans):

                def astray(game: reach.StandInGame, spans=spans) -> None:
                    lost = any(game.frame_count in span for span in spans)
                    game.write(reach.SCENE, reach.ELSEWHERE if lost else reach.HALL, 3)

                self.assertEqual(found(soaked(game_with(astray))[0]), expected)

    def test_a_boot_that_never_reaches_a_scene_is_a_bad_scene_30_frames_after_frame_600_even_with_its_clock_stopped(
        self,
    ):
        lost = f"the scene pointer {reach.ELSEWHERE:#08x} named no scene for 30 frames"
        game = game_with(lambda played: played.write(reach.SCENE, reach.ELSEWHERE, 3))
        self.assertEqual(found(soaked(game)[0]), [("badScene", 630, lost)])
        stopped = game_with(still)
        stopped.script = lambda played: (played.write(reach.SCENE, reach.ELSEWHERE, 3), played.write(TIME, 7))
        self.assertEqual(found(soaked(stopped)[0]), [("badScene", 630, lost)])

    def test_power_on_in_a_known_scene_is_armed_from_its_first_frame(self):
        def lost_at_once(game: reach.StandInGame) -> None:
            game.write(reach.SCENE, reach.ELSEWHERE if BOOT < game.frame_count <= BOOT + 40 else reach.HALL, 3)

        self.assertEqual(
            [(invariant, frame) for invariant, frame, _ in found(soaked(game_with(lost_at_once))[0])],
            [("badScene", BOOT + 30)],
        )

    def test_a_scene_left_before_it_settles_is_still_a_start_from_where_it_was_entered(self):
        def through_the_door(game: reach.StandInGame) -> None:
            smoke.one_way_door(game)
            if game.read(reach.SCENE, 3) == reach.DOOR and game.frame_count - game.read(smoke.ENTERED, 4) >= 3:
                game.write(reach.SCENE, reach.ELSEWHERE, 3)

        game = game_with(through_the_door)
        plan = worker_module.smoke_request({**smoke.request(("T1", [smoke.AT_DOOR])), "soak": SOAK})
        run = worker_module.GoalRun(game, plan, worker_module.TileReads(smoke.TILES, False), threading.Event())
        (step,) = run.check(plan["checks"][0])["steps"]
        self.assertEqual(
            [(start["scene"], start["frame"], start["settled"]) for start in run.starts],
            [(reach.HALL, BOOT, True), (reach.DOOR, BOOT + step["frames"], False)],
        )

    def test_a_scene_shot_while_still_fading_keeps_its_entry_until_a_route_plays_through_the_fade(self):
        def slow_door(game: reach.StandInGame) -> None:
            smoke.one_way_door(game)
            since = game.frame_count - game.read(smoke.ENTERED, 4)
            if game.read(reach.SCENE, 3) == reach.DOOR and since < 200:
                game.write(smoke.FADE, 1)
            if game.read(reach.SCENE, 3) == reach.DOOR and since >= 250:
                game.write(reach.OIL, 1, 2)

        for steps, settles in (([smoke.AT_DOOR], False), ([smoke.AT_DOOR, smoke.OIL_IN_DOOR], True)):
            with self.subTest(settles=settles):
                game = game_with(slow_door)
                plan = worker_module.smoke_request({**smoke.request(("T1", steps)), "soak": SOAK})
                run = worker_module.GoalRun(game, plan, worker_module.TileReads(smoke.TILES, False), threading.Event())
                door = BOOT + run.check(plan["checks"][0])["steps"][0]["frames"]
                self.assertEqual(
                    [(start["scene"], start["frame"], start["settled"]) for start in run.starts],
                    [(reach.HALL, BOOT, True), (reach.DOOR, door + 200 if settles else door, settles)],
                )
                shots = [tile["frame"] for tile in run.tiles.result()["tiles"] if tile["kind"] == "scene"]
                self.assertEqual(shots, [BOOT + 1, door + 120])

    def test_a_run_without_a_soak_keeps_no_starts(self):
        plan = worker_module.smoke_request(smoke.request(("T1", [smoke.AT_DOOR])))
        run = worker_module.GoalRun(
            game_with(smoke.one_way_door), plan, worker_module.TileReads(smoke.TILES, False), threading.Event()
        )
        run.check(plan["checks"][0])
        self.assertIsNone(run.starts)

    def test_two_findings_on_the_same_frame_and_pixels_each_keep_a_tile(self):
        tiles = worker_module.TileSet({reach.HALL})
        image = smoke.StandInScreen(game_with(still)).image
        for invariant in ("frozen", "outOfMap"):
            tiles.add(image, {"kind": "finding", "invariant": invariant, "frame": 5, "scene": reach.HALL})
        self.assertEqual([tile["invariant"] for tile in tiles.result()["tiles"]], ["frozen", "outOfMap"])

    def test_a_soak_out_of_time_is_truncated_with_the_starts_it_did_not_soak(self):
        game = game_with(smoke.one_way_door)
        plan = worker_module.smoke_request({**smoke.request(("T1", [smoke.AT_DOOR])), "soak": SOAK})
        reads = worker_module.TileReads(smoke.TILES, False)
        run = worker_module.GoalRun(game, plan, reads, threading.Event())
        run.check(plan["checks"][0])
        seconds = itertools.count(0, worker_module.SMOKE_SOAK_MS / 1000 / (START_FRAMES + 500))
        with mock.patch.object(worker_module.time, "monotonic", lambda: next(seconds)):
            soak = worker_module.Soak(
                game,
                reads,
                worker_module.SoakReads(SOAK, plan["scenes"], bytes(0x8000), False),
                run.tiles,
                "seed",
                threading.Event(),
            )
            result = soak.run(run.starts)
        self.assertEqual(
            {key: result[key] for key in ("status", "starts", "notSoaked")},
            {"status": "truncated", "starts": 1, "notSoaked": 1},
        )
        self.assertLess(result["frames"], START_FRAMES + 500)


if __name__ == "__main__":
    unittest.main()
