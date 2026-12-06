from __future__ import annotations

import base64
import hashlib
import itertools
import tempfile
import threading
import unittest
from pathlib import Path
from unittest import mock

from tests.engine.worker import test_reach_search as reach
from tests.engine.worker.test_step_watch import StandInScreen

worker_module = reach.worker_module
FADE = 0xC300
ENTERED = 0xC304
DOOR_FADE_FRAMES = 10
OIL_PIXELS = 140
SCENES = [{"scene": reach.HALL, "moves": "topdown"}, {"scene": reach.DOOR, "moves": "topdown"}]
OIL_PROBE = reach.probe(reach.OIL, 2, True)
TILES = {
    "probes": [reach.probe(reach.SCENE, 3), OIL_PROBE, reach.LIVES_PROBE, reach.probe(FADE)],
    "scene": 0,
    "fade": 3,
    "pickups": [1],
    "deaths": [{"probe": 2, "op": "lt", "value": 3}],
}
OIL_FOUND = reach.level({"probe": 1, "op": "gt", "value": 0})


class RenderedGame(reach.StandInGame):
    def __init__(self, script) -> None:
        super().__init__(script)
        self.rendered: list[bool] = []
        self.stopped = False
        self._screen = StandInScreen(self)

    @property
    def screen(self) -> StandInScreen:
        assert self.rendered[-1], "a tile was taken from a frame that was not rendered"
        return self._screen

    def tick(self, count: int, render: bool, sound: bool) -> bool:
        self.rendered.append(render)
        return super().tick(count, render, sound)

    def stop(self, save: bool) -> None:
        super().stop(save)
        self.stopped = True


def one_way_door(game: reach.StandInGame) -> None:
    if "right" in game.held:
        game.write(reach.PLAYER_X, min(reach.CORRIDOR_PIXELS * 32, game.read(reach.PLAYER_X) + 32), 2)
    x = game.read(reach.PLAYER_X) // 32
    if game.read(reach.SCENE, 3) == reach.HALL and x >= reach.DOOR_PIXELS:
        game.write(reach.SCENE, reach.DOOR, 3)
        game.write(ENTERED, game.frame_count, 4)
        game.write(FADE, 1)
    elif game.read(FADE, 1) and game.frame_count - game.read(ENTERED, 4) >= DOOR_FADE_FRAMES:
        game.write(FADE, 0)
    if game.read(reach.SCENE, 3) == reach.DOOR and x >= OIL_PIXELS and "a" in game.held:
        game.write(reach.OIL, game.read(reach.OIL) + 1, 2)


def new_game(script=one_way_door) -> RenderedGame:
    game = RenderedGame(script)
    game.write(reach.SCENE, reach.HALL, 3)
    game.write(reach.LIVES, 3, 2)
    return game


def step(stops: list[dict], avoids: int, *, watched=(reach.LIVES_PROBE,), budget_frames=360_000, **fields) -> dict:
    plan = reach.reach_plan(stops, avoids, watched=watched, **fields)
    plan["search"] = {key: value for key, value in plan["search"].items() if key != "moves"}
    return {
        **{key: plan[key] for key in ("watch", "avoids", "search", *fields)},
        "budgetFrames": budget_frames,
    }


AT_DOOR = step([reach.LIVES_LOST, reach.AT_DOOR], 1)
OIL_IN_DOOR = step([OIL_FOUND], 0, watched=(OIL_PROBE,))
NEVER = step([reach.NOWHERE], 0, budget_frames=3_000)


def request(*checks: tuple[str, list[dict]], rom_sha256: str = reach.NO_SHA) -> dict:
    return {
        "romPath": "game.gb",
        "romSha256": rom_sha256,
        "scenes": SCENES,
        "tiles": TILES,
        "checks": [{"id": check, "steps": steps} for check, steps in checks],
    }


def goal_run(game: RenderedGame, *checks: tuple[str, list[dict]]) -> tuple[list[dict], dict]:
    plan = worker_module.smoke_request(request(*checks))
    run = worker_module.GoalRun(game, plan, worker_module.TileReads(TILES, False), threading.Event())
    return [run.check(check) for check in plan["checks"]], run.tiles.result()


def without_effort(answers: list[dict]) -> list[dict]:
    return [
        {
            **answer,
            "steps": [{key: value for key, value in step.items() if key != "searchMs"} for step in answer["steps"]],
        }
        for answer in answers
    ]


def shown_frame(tile: dict) -> int:
    return int.from_bytes(base64.b64decode(tile["pngBase64"])[3:], "little")


class GoalRunTests(unittest.TestCase):
    def test_each_step_starts_where_the_last_one_ended_and_is_judged_with_margins(self):
        (check,), _ = goal_run(new_game(), ("T1", [AT_DOOR, OIL_IN_DOOR]))
        first, second = check["steps"]
        self.assertEqual((first["outcome"], second["outcome"]), ("found", "found"))
        self.assertEqual((first["start"], second["start"]), (0, first["frames"]))
        for found in (first, second):
            self.assertTrue(found["margins"]["complete"])
            self.assertEqual(found["margins"]["trials"], 32)

    def test_tiles_are_rendered_frames_of_the_route_taken_when_their_events_happen(self):
        game = new_game()
        (check,), sheet = goal_run(game, ("T1", [AT_DOOR, OIL_IN_DOOR]))
        door, oil = check["steps"][0]["frames"], sum(found["frames"] for found in check["steps"])
        tiles = [(tile["kind"], tile["step"], tile["frame"], tile["scene"]) for tile in sheet["tiles"]]
        self.assertEqual(
            tiles,
            [
                ("scene", 2, door + DOOR_FADE_FRAMES, reach.DOOR),
                ("pickup", 2, oil, reach.DOOR),
                ("transition", 1, door, reach.DOOR),
            ],
        )
        self.assertEqual([shown_frame(tile) for tile in sheet["tiles"]], [frame for _, _, frame, _ in tiles])
        self.assertEqual(sheet["tiles"][-1]["from"], reach.HALL)
        self.assertEqual((sheet["tiles"][1]["probe"], sheet["tiles"][1]["value"]), (1, 1))
        self.assertEqual(sum(game.rendered), oil)
        self.assertEqual(sheet["cut"], dict.fromkeys(worker_module.TILE_KINDS, 0))
        for tile in sheet["tiles"]:
            png = base64.b64decode(tile["pngBase64"])
            self.assertEqual(tile["sha256"], hashlib.sha256(png).hexdigest())

    def test_a_death_is_a_named_variable_changing_so_that_an_avoid_on_it_holds(self):
        def lose_a_life_on_b(game: reach.StandInGame) -> None:
            if "b" in game.held:
                game.write(reach.LIVES, game.read(reach.LIVES) - 1, 2)

        (check,), sheet = goal_run(new_game(lose_a_life_on_b), ("T2", [step([reach.LIVES_LOST], 0)]))
        self.assertEqual([(tile["kind"], tile["value"]) for tile in sheet["tiles"]], [("death", 2)])
        self.assertEqual(sheet["tiles"][0]["frame"], check["steps"][0]["frames"])

    def test_the_same_steps_give_the_same_answer_however_fast_the_wall_clock_runs(self):
        checks = (("T1", [AT_DOOR, OIL_IN_DOOR]), ("T2", [NEVER]))
        steady, _ = goal_run(new_game(), *checks)
        seconds = itertools.count(0, 5.0)
        with (
            mock.patch.object(worker_module, "GOAL_RUN_MS", 10**15),
            mock.patch.object(worker_module.time, "monotonic", lambda: next(seconds)),
        ):
            hurried, _ = goal_run(new_game(), *checks)
        self.assertEqual(without_effort(hurried), without_effort(steady))
        self.assertEqual(steady[1]["steps"][0]["outcome"], "notFound")

    def test_a_step_out_of_frames_ends_its_check_with_its_best_progress(self):
        (check,), _ = goal_run(new_game(), ("T3", [NEVER, AT_DOOR]))
        (only,) = check["steps"]
        self.assertEqual((only["outcome"], only["tightRoutes"]), ("notFound", 0))
        self.assertIn(only["reason"], {"budget", "noNewStates"})
        self.assertIn(only["best"]["scene"], {reach.HALL, reach.DOOR})

    def test_routes_reached_only_by_a_frame_perfect_press_are_counted_as_tight(self):
        (check,), _ = goal_run(
            new_game(reach.oil_on_a_on_frame_one),
            ("T4", [step([OIL_FOUND], 0, watched=(OIL_PROBE,), budget_frames=20_000)]),
        )
        (only,) = check["steps"]
        self.assertEqual(only["outcome"], "notFound")
        self.assertGreater(only["tightRoutes"], 0)

    def test_a_goal_already_true_takes_no_frames_and_an_avoid_already_true_stops_the_check(self):
        in_hall = step([reach.level({"probe": 0, "op": "eq", "value": reach.HALL})], 0)
        game = new_game()
        game.write(reach.LIVES, 2, 2)
        (passed, avoided), sheet = goal_run(game, ("T5", [in_hall]), ("T6", [AT_DOOR, in_hall]))
        self.assertEqual(passed["steps"], [{"outcome": "found", "frames": 0, "start": 0}])
        self.assertEqual(avoided["steps"], [{"outcome": "avoidAtStart", "start": 0}])
        self.assertEqual((game.rendered, sheet["tiles"]), ([], []))

    def test_checks_past_the_run_deadline_are_interrupted(self):
        with mock.patch.object(worker_module, "GOAL_RUN_MS", 0):
            answers, _ = goal_run(new_game(), ("T1", [AT_DOOR]), ("T2", [OIL_IN_DOOR]))
        self.assertEqual(answers, [{"id": "T1", "problem": "interrupted"}, {"id": "T2", "problem": "interrupted"}])


class TileSetTests(unittest.TestCase):
    def test_a_full_sheet_drops_the_latest_tile_of_its_lowest_kind_and_counts_it(self):
        tiles = worker_module.TileSet(set())
        kinds = ["transition", "pickup", "death", "scene", "transition", "scene"]
        with mock.patch.object(worker_module, "MAX_SMOKE_TILES", 3):
            for frame, kind in enumerate(kinds):
                tiles.add(StandInScreen(mock.Mock(frame_count=frame)).image, {"kind": kind, "frame": frame})
            tiles.add(StandInScreen(mock.Mock(frame_count=0)).image, {"kind": "scene", "frame": 6})
        sheet = tiles.result()
        self.assertEqual(
            [(tile["kind"], tile["frame"]) for tile in sheet["tiles"]], [("scene", 3), ("scene", 5), ("death", 2)]
        )
        self.assertEqual(sheet["cut"], {"scene": 0, "death": 0, "pickup": 1, "transition": 2})


class SmokeRunTests(unittest.TestCase):
    def setUp(self) -> None:
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.rom = bytes(0x150)
        Path(folder.name, "game.gb").write_bytes(self.rom)
        self.worker = worker_module.EmulatorWorker(Path(folder.name))
        self.game = new_game()

    def smoke(self, rom: bytes | None = None, *checks: tuple[str, list[dict]]) -> dict:
        rom = self.rom if rom is None else rom
        Path(self.worker.project_root, "game.gb").write_bytes(rom)
        plan = request(*checks, rom_sha256=hashlib.sha256(rom).hexdigest())
        with mock.patch.object(worker_module, "create_pyboy", return_value=self.game) as create:
            answer = self.worker.dispatch("smoke_run", plan)
        self.created = create.call_args_list
        return answer

    def test_a_smoke_run_boots_its_own_copy_of_the_rom_and_stops_it(self):
        answer = self.smoke(None, ("T1", [AT_DOOR]))
        self.assertEqual(answer["checks"][0]["steps"][0]["outcome"], "found")
        self.assertEqual(self.created, [mock.call(self.rom, None, True)])
        self.assertTrue(self.game.stopped)
        self.assertIsNone(self.worker.emulator)

    def test_a_cartridge_that_reads_the_clock_is_unavailable_for_every_check(self):
        answer = self.smoke(bytes(0x147) + b"\x10" + bytes(8), ("T1", [AT_DOOR]), ("T2", [AT_DOOR]))
        self.assertEqual([check["problem"] for check in answer["checks"]], ["unavailable", "unavailable"])
        self.assertEqual((self.created, answer["tiles"]), ([], []))

    def test_a_rom_that_is_not_the_one_planned_is_refused(self):
        plan = request(("T1", [AT_DOOR]))
        with self.assertRaises(worker_module.RequestValidationError):
            self.worker.dispatch("smoke_run", plan)

    def test_a_malformed_smoke_run_is_refused_before_anything_boots(self):
        cases = {
            "nine steps": request(("T1", [AT_DOOR] * 9)),
            "a step with no budget": request(
                ("T1", [{key: value for key, value in AT_DOOR.items() if key != "budgetFrames"}])
            ),
            "a budget past extended": request(("T1", [{**AT_DOOR, "budgetFrames": 1_440_001}])),
            "an unknown move set": {**request(("T1", [AT_DOOR])), "scenes": [{"scene": reach.HALL, "moves": "flying"}]},
            "a tile probe out of range": {**request(("T1", [AT_DOOR])), "tiles": {**TILES, "pickups": [9]}},
            "too many checks": request(*[(f"T{index}", [AT_DOOR]) for index in range(101)]),
        }
        for label, plan in cases.items():
            plan["romSha256"] = hashlib.sha256(self.rom).hexdigest()
            with (
                self.subTest(label),
                mock.patch.object(worker_module, "create_pyboy") as create,
                self.assertRaises(worker_module.RequestValidationError),
            ):
                self.worker.dispatch("smoke_run", plan)
            create.assert_not_called()


if __name__ == "__main__":
    unittest.main()
