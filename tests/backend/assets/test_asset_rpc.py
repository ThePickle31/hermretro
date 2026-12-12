import json
import os
import shutil
import time
import unittest
from unittest import mock

from backend.assets import listeners
from backend.assets import rpcs as assets_rpcs
from backend.hermes import host as hermes_host
from tests.support import isolated_home, make_project

SPRITE_PNG = bytes.fromhex(
    "89504e470d0a1a0a0000000d4948445200000020000000100806000000"
    "1f15c4890000000d49444154789c636001000000050001a5f645400000000049454e44ae426082"
)


class AssetRpc(unittest.TestCase):
    def setUp(self):
        isolated = isolated_home(self)
        self.base, self.home = isolated.base, isolated.data  # self.home: the plugin data folder
        (self.home / "frames").mkdir(parents=True)
        self.frog = make_project(self.base, "Frog Post")
        hermes_host._registry().upsert(str(self.frog))
        rpc_asset = assets_rpcs.rpc_asset(mock.Mock())
        self.asset = lambda params: rpc_asset({"root": str(self.frog), **params})  # Frog Post's own Build page

    def test_a_sprite_in_a_game_comes_with_its_size_and_frames(self):
        sprite = self.frog / "assets" / "sprites" / "frog.png"
        sprite.parent.mkdir(parents=True, exist_ok=True)
        sprite.write_bytes(SPRITE_PNG)
        (sprite.parent / "frog.png.gbsres").write_text(
            json.dumps({"name": "Frog", "canvasWidth": 16, "canvasHeight": 16, "animSpeed": 15})
        )
        answer = self.asset({"path": str(sprite)})
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(
            (answer["width"], answer["height"], answer["kind"], answer["relative"]),
            (32, 16, "sprite", "assets/sprites/frog.png"),
        )
        self.assertEqual(answer["sprite"], {"name": "Frog", "frameWidth": 16, "frameHeight": 16, "animSpeed": 15})
        self.assertTrue(answer["dataUrl"].startswith("data:image/png;base64,"))

    def test_a_sprite_is_painted_with_the_palette_in_its_own_slot(self):
        """An imported sprite's tiles name a sprite palette slot: the scene's palette in that slot paints it, and an
        empty scene slot falls back to the project's default for that slot (not the scene's first palette)."""
        resources = self.frog / "project"
        (resources / "palettes").mkdir()
        colors = {"first": "111111", "slot3": "333333", "default3": "D3D3D3"}
        for palette_id, color in colors.items():
            (resources / "palettes" / f"{palette_id}.gbsres").write_text(
                json.dumps({"id": palette_id, "name": palette_id, "colors": [color] * 4})
            )
        (resources / "settings.gbsres").write_text(
            json.dumps({"defaultSpritePaletteIds": ["first", "", "", "default3", "", "", "", ""]})
        )
        for order, (name, slots) in enumerate(
            (("filled", ["first", "", "", "slot3"]), ("empty", ["first", "", "", ""]))
        ):
            scene = resources / "scenes" / name
            (scene / "actors").mkdir(parents=True)
            (scene / "scene.gbsres").write_text(
                json.dumps({"id": name, "name": name, "_index": order, "spritePaletteIds": slots})
            )
            (scene / "actors" / "coin.gbsres").write_text(json.dumps({"name": "Coin", "spriteSheetId": "coin"}))
        sprite = self.frog / "assets" / "sprites" / "coin.png"
        sprite.parent.mkdir(parents=True, exist_ok=True)
        sprite.write_bytes(SPRITE_PNG)
        tile = {"x": 0, "y": 0, "sliceX": 0, "sliceY": 0, "paletteIndex": 3}
        (sprite.parent / "coin.png.gbsres").write_text(
            json.dumps(
                {
                    "id": "coin",
                    "name": "Coin",
                    "canvasWidth": 16,
                    "canvasHeight": 16,
                    "states": [{"animationType": "fixed", "animations": [{"frames": [{"tiles": [tile]}]}]}],
                }
            )
        )
        info = assets_rpcs.rpc_asset_info(mock.Mock())({"root": str(self.frog), "path": str(sprite)})
        self.assertTrue(info["ok"], info)
        self.assertEqual(info["sprite"]["animations"][0]["frames"][0][0]["paletteIndex"], 3)
        drawn = {scene["id"]: scene["actors"][0]["palette"]["colors"][0] for scene in info["scenes"]}
        self.assertEqual(drawn, {"filled": "#333333", "empty": "#D3D3D3"})
        self.assertEqual(self.asset({"path": str(sprite)})["sprite"]["palette"][0], "#333333")  # its first use

    def test_saved_frames_are_served_and_everything_else_is_refused(self):
        frame = self.home / "frames" / "f.png"
        frame.write_bytes(SPRITE_PNG)
        self.assertEqual(self.asset({"path": "file://" + str(frame)})["kind"], "frame")
        outside = self.base / "secret.png"
        outside.write_bytes(SPRITE_PNG)
        self.assertEqual(self.asset({"path": str(outside)})["code"], "OUTSIDE")
        link = self.frog / "escape.png"
        link.symlink_to(outside)
        self.assertEqual(
            self.asset({"path": str(link)})["code"], "OUTSIDE", "a link out of the game is followed, then refused"
        )
        text = self.frog / "notes.txt"
        text.write_text("hi")
        self.assertEqual(self.asset({"path": str(text)})["code"], "NOT_IMAGE")
        self.assertEqual(self.asset({"path": "assets/frog.png"})["code"], "INVALID")
        self.assertEqual(self.asset({"path": str(self.frog / "gone.png")})["code"], "MISSING")

    def test_a_reported_frame_stays_on_its_build_card_after_its_recording_is_removed(self):
        recording = self.frog / "artifacts" / "playtests" / "session-1"
        frame = recording / "frames" / "f00d.png"
        frame.parent.mkdir(parents=True)
        frame.write_bytes(SPRITE_PNG)
        listeners.keep_reported_images(assets=[str(frame)])
        reported_at = time.time() * 1000
        unreported = recording / "frames" / "other.png"
        unreported.write_bytes(SPRITE_PNG)
        shutil.rmtree(recording)
        answer = self.asset({"path": str(frame), "at": reported_at})
        self.assertTrue(answer["ok"], answer)
        self.assertEqual((answer["width"], answer["height"], answer["earlier"]), (32, 16, True))
        self.assertEqual(self.asset({"path": str(frame), "version": answer["versionId"]})["dataUrl"], answer["dataUrl"])
        self.assertEqual(self.asset({"path": str(unreported), "at": reported_at})["code"], "MISSING")
        other = make_project(self.base, "Toad Post")
        hermes_host._registry().upsert(str(other))
        rpc_asset = assets_rpcs.rpc_asset(mock.Mock())
        self.assertEqual(rpc_asset({"root": str(other), "path": str(frame), "at": reported_at})["code"], "OTHER_GAME")

    def test_another_games_images_are_never_shown_on_this_games_page(self):
        cat = make_project(self.base, "Cat Field")
        hermes_host._registry().upsert(str(cat))
        theirs = cat / "cover.png"
        theirs.write_bytes(SPRITE_PNG)
        refused = self.asset({"path": str(theirs)})
        self.assertEqual(refused["code"], "OTHER_GAME", "Frog Post's page asked for Cat Field's cover")
        self.assertEqual(self.asset({"root": str(cat), "path": str(theirs)})["kind"], "image")  # on its own page
        for params in ({}, {"root": ""}, {"root": "Cat Field"}, {"root": str(self.base)}):
            answer = assets_rpcs.rpc_asset(mock.Mock())({**params, "path": str(theirs)})
            self.assertEqual(answer["code"], "OTHER_GAME", f"no game's page, or not a library game: {params}")
        info = assets_rpcs.rpc_asset_info(mock.Mock())({"root": str(self.frog), "path": str(theirs)})
        self.assertEqual(info["code"], "OUTSIDE")
        restore = assets_rpcs.rpc_asset_restore(mock.Mock())(
            {"root": str(self.frog), "path": str(theirs), "version": "1"}
        )
        self.assertEqual(restore["code"], "INVALID")
        frame = self.home / "frames" / "f.png"
        frame.write_bytes(SPRITE_PNG)
        self.assertEqual(assets_rpcs.rpc_asset(mock.Mock())({"path": str(frame)})["kind"], "frame")  # any page

    def test_a_game_inside_another_games_folder_keeps_its_own_images(self):
        inner = self.frog / "Pond"
        (inner / "assets" / "sprites").mkdir(parents=True)
        (inner / "Pond.gbsproj").write_text("{}")
        hermes_host._registry().upsert(str(inner))
        sprite = inner / "assets" / "sprites" / "lily.png"
        sprite.write_bytes(SPRITE_PNG)
        self.assertEqual(self.asset({"path": str(sprite)})["code"], "OTHER_GAME", "Pond's sprite on Frog Post's page")
        answer = self.asset({"root": str(inner), "path": str(sprite)})
        self.assertEqual((answer["kind"], answer["relative"]), ("sprite", "assets/sprites/lily.png"))

    def test_a_game_whose_details_cannot_be_read_still_owns_its_images(self):
        inner = self.frog / "Pond"
        inner.mkdir()
        hermes_host._registry().upsert(str(inner))
        sprite = inner / "lily.png"
        sprite.write_bytes(SPRITE_PNG)
        with mock.patch.object(type(hermes_host._registry()), "library", return_value=[]):
            self.assertEqual(self.asset({"path": str(sprite)})["code"], "OTHER_GAME")

    def test_a_restore_never_writes_through_a_temporary_file_already_there(self):
        cover = self.frog / "cover.png"
        cover.write_bytes(SPRITE_PNG)
        os.utime(cover, ns=(10**18, 10**18))
        version = assets_rpcs.rpc_asset_info(mock.Mock())({"root": str(self.frog), "path": str(cover)})["versions"][0]
        cover.write_bytes(SPRITE_PNG + b"later")
        outside = self.base / "outside.png"
        outside.write_bytes(b"theirs")
        (self.frog / ".cover.png.restore").symlink_to(outside)
        restored = assets_rpcs.rpc_asset_restore(mock.Mock())(
            {"root": str(self.frog), "path": str(cover), "version": version["id"]}
        )
        self.assertTrue(restored["ok"], restored)
        self.assertEqual((cover.read_bytes(), outside.read_bytes()), (SPRITE_PNG, b"theirs"))
