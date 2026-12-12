from __future__ import annotations

import base64
import hashlib
import json
import tempfile
import unittest
from pathlib import Path

from backend.hermes import contracts
from backend.system import engine_check, fingerprint, paths
from backend.hermes import results
from backend.hermes import tools as hermes_tools

PNG = base64.b64encode(b"\x89PNG\r\n\x1a\n" + b"fake-image-bytes").decode()


def registered_schemas() -> list[dict]:
    return [tool.schema for tool in hermes_tools.TOOLS()]


class ContractTests(unittest.TestCase):
    def test_every_pinned_tool_but_the_engine_only_ones_becomes_one_prefixed_schema(self):
        pinned = [tool for tool in contracts.pinned_tools() if tool["name"] not in contracts.ENGINE_ONLY]
        schemas = registered_schemas()
        self.assertEqual([s["name"] for s in schemas], ["chromatic_" + t["name"] for t in pinned])
        self.assertEqual(len({s["name"] for s in schemas}), len(pinned))
        self.assertIn("emulator_smoke", {tool["name"] for tool in contracts.pinned_tools()})
        self.assertNotIn("chromatic_emulator_smoke", {s["name"] for s in schemas})
        self.assertNotIn("chromatic_emulator_smoke", {tool.schema["name"] for tool in hermes_tools.TOOLS()})

    def test_schemas_carry_no_references_and_keep_required_fields(self):
        for tool, schema in zip(contracts.agent_tools(), registered_schemas(), strict=True):
            text = json.dumps(schema)
            self.assertNotIn("$ref", text, schema["name"])
            self.assertNotIn("$schema", text, schema["name"])
            required = tool["inputSchema"].get("required")
            if tool["name"] in contracts.CREATORS:  # Hermes fills the destination: the Studio games folder
                required = [key for key in required if key != "destinationPath"]
            if tool["name"] == "scene_apply":  # the operations may come from a file instead
                required = [key for key in required if key != "operations"]
            if tool["name"] == "graphics_reduce":  # the agent names a file; hermretro passes its bytes when needed
                required = ["sourcePath", *required]
            self.assertEqual(schema["parameters"].get("required"), required)
            # hermretro's own arguments (the broker takes them out before the engine sees the call), and the
            # engine's that hermretro fills itself.
            extra = {"scene_apply": ["operationsPath"]}.get(tool["name"], [])
            filled = {"graphics_reduce": ["sourcePng"]}.get(tool["name"], [])
            self.assertEqual(
                sorted([*schema["parameters"].get("properties", {}), *filled]),
                sorted([*tool["inputSchema"].get("properties", {}), *extra]),
            )

    def test_reference_is_inlined_with_local_description_kept(self):
        build = next(s for s in registered_schemas() if s["name"] == "chromatic_rom_build")
        source = build["parameters"]["properties"]["sourcePath"]
        self.assertEqual(source["type"], "string")
        self.assertEqual(source["maxLength"], 4096)
        self.assertIn("Standalone .c source", source["description"])

    def test_web_preview_description_points_at_the_studio_emulator(self):
        schemas = {s["name"]: s["description"] for s in registered_schemas()}
        preview = schemas["chromatic_web_preview"]
        self.assertIn("call chromatic_present_game instead", preview)
        self.assertIn("open studio.playerUrl from chromatic_present_game's result", preview)
        self.assertNotIn("Codex", preview)
        # The physical feed has no Studio surface: it keeps the in-app browser wording.
        self.assertIn("desktop_preview tool", schemas["chromatic_device_capture"])
        # The engine's own text names Hermes: no tool or parameter description sends the agent to Codex.
        for schema in registered_schemas():
            self.assertNotIn("Codex", json.dumps(schema), schema["name"])
            self.assertNotIn("built-in browser", json.dumps(schema), schema["name"])

    def test_settings_update_sets_the_player_start_move_speed(self):
        schemas = {s["name"]: s["parameters"] for s in registered_schemas()}
        speed = schemas["chromatic_settings_update"]["properties"]["settings"]["properties"]["startMoveSpeed"]
        self.assertEqual((speed["type"], speed["minimum"], speed["maximum"]), ("number", 1 / 32, 255 / 32))

    @staticmethod
    def holds(rule: dict, args: dict) -> bool:  # the keywords a oneOf here uses: required, not, anyOf, oneOf
        holds = ContractTests.holds
        return (
            all(key in args for key in rule.get("required", []))
            and ("not" not in rule or not holds(rule["not"], args))
            and ("anyOf" not in rule or any(holds(branch, args) for branch in rule["anyOf"]))
            and ("oneOf" not in rule or sum(holds(branch, args) for branch in rule["oneOf"]) == 1)
        )

    def test_scene_apply_takes_its_operations_inline_or_from_a_file(self):
        schema = next(s for s in registered_schemas() if s["name"] == "chromatic_scene_apply")["parameters"]
        self.assertEqual(schema["properties"]["operationsPath"]["type"], "string")
        self.assertIn("cache/scratch", schema["properties"]["operationsPath"]["description"])
        for args in ({"sceneId": "s", "operations": []}, {"sceneId": "s", "operationsPath": "ops.json"}):
            self.assertTrue(self.holds(schema, args), args)
        for args in ({"sceneId": "s"}, {"sceneId": "s", "operations": [], "operationsPath": "ops.json"}):
            self.assertFalse(self.holds(schema, args), args)

    def test_script_inspect_takes_exactly_one_complete_target(self):
        schema = next(s for s in registered_schemas() if s["name"] == "chromatic_script_inspect")["parameters"]
        holds = self.holds

        target = {"sceneId": "scene", "actorId": "actor"}
        for args in ({"sceneId": "scene"}, {**target, "scriptKey": "script"}, {"target": target, "eventId": "e"}):
            self.assertTrue(holds(schema, args), args)
        for args in ({}, {"actorId": "actor"}, {"eventId": "e"}, {"target": target, "sceneId": "scene"}):
            self.assertFalse(holds(schema, args), args)
        self.assertFalse(holds(schema, {"target": target, "branchPath": []}))
        self.assertEqual(schema["properties"]["target"]["required"], ["sceneId"])

    def test_bundled_engine_matches_its_manifest(self):
        check = engine_check.verify_engine()
        self.assertTrue(
            check["verified"],
            f"{check}. FIX: after editing engine/, run python tools/engine/manifest.py write and commit the manifest",
        )
        self.assertEqual(check["identity"], paths.ENGINE_IDENTITY)

    def test_the_broker_fingerprint_covers_sub_packages_but_not_caches(self):
        # A running broker is retired when any backend source changes, including future sub-packages.
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            for rel in ("broker.py", "host/rpc.py", "host/__pycache__/rpc.cpython-314.py", "notes.txt"):
                (folder / rel).parent.mkdir(parents=True, exist_ok=True)
                (folder / rel).write_text("# x\n")
            self.assertEqual([rel for rel, _path in fingerprint.backend_sources(folder)], ["broker.py", "host/rpc.py"])
        every = [rel for rel, _path in fingerprint.backend_sources(paths.BACKEND_ROOT)]
        self.assertEqual(paths.BACKEND_ROOT, paths.PLUGIN_ROOT / "backend")
        self.assertIn("system/paths.py", every)
        self.assertIn("broker/__main__.py", every)

    def test_the_linux_capture_ffmpeg_builds_are_not_shipped(self):
        # LGPL builds from a source that is not public: left out, and the engine still verifies without them.
        for rel in paths.CAPTURE_FFMPEG:
            self.assertFalse((paths.ENGINE_ROOT / rel).exists(), rel)
            self.assertIn(
                rel,
                {entry["path"] for entry in engine_check.loaded_entries()},
                "still recorded, so a copy that has them is checked",
            )


class ResultTests(unittest.TestCase):
    def test_denial_is_reported_as_not_dispatched(self):
        out = json.loads(
            results.encode(
                {"ok": False, "dispatched": False, "denied": {"code": "HARDWARE_DISABLED", "message": "off"}},
                "t",
                None,
                False,
            )
        )
        self.assertEqual((out["error"], out["code"], out["dispatched"]), ("off", "HARDWARE_DISABLED", False))
        self.assertIn("Nothing ran", out["nextStep"])

    def test_unknown_outcome_warns_against_repeating(self):
        out = json.loads(
            results.encode(
                {"ok": False, "dispatched": True, "outcome": "unknown", "error": "timeout"}, "t", None, False
            )
        )
        self.assertEqual(out["code"], "OUTCOME_UNKNOWN")
        self.assertTrue(out["dispatched"])
        self.assertIn("do not simply repeat", out["nextStep"])

    def test_structured_content_and_engine_error_are_preserved(self):
        raw = {
            "content": [{"type": "text", "text": "{...}"}],
            "isError": True,
            "structuredContent": {"error": "Project variables changed", "code": "STALE_RESOURCE"},
        }
        out = json.loads(results.encode({"ok": True, "result": raw}, "t", None, False))
        self.assertTrue(out["isError"])
        self.assertEqual(out["code"], "STALE_RESOURCE")
        self.assertEqual(out["structuredContent"], raw["structuredContent"])

    def test_images_are_saved_content_addressed_and_attached_unchanged(self):
        raw = {
            "content": [
                {"type": "text", "text": "Completed (frame: 150)."},
                {"type": "image", "mimeType": "image/png", "data": PNG},
            ],
            "structuredContent": {"frame": 150},
        }
        with tempfile.TemporaryDirectory() as tmp:
            envelope = results.encode({"ok": True, "result": raw, "notice": "worker restarted"}, "t", Path(tmp), True)
            self.assertTrue(envelope["_multimodal"])
            text = json.loads(envelope["content"][0]["text"])
            digest = hashlib.sha256(base64.b64decode(PNG)).hexdigest()
            self.assertEqual(list(text["images"][0]), ["file"])
            saved = Path(text["images"][0]["file"].removeprefix("MEDIA:"))
            self.assertEqual(saved.name, digest + ".png", "the file's name is its hash and its type")
            self.assertEqual(saved.read_bytes(), base64.b64decode(PNG))
            self.assertEqual(envelope["content"][1]["image_url"]["url"], "data:image/png;base64," + PNG)
            self.assertEqual(text["notice"], "worker restarted")
            self.assertEqual(text["structuredContent"], {"frame": 150})

    def test_a_build_with_a_ready_player_opens_nothing_and_points_at_present_game(self):
        response = {
            "ok": True,
            "result": {
                "content": [{"type": "text", "text": "Completed."}],
                "structuredContent": {"success": True, "outputPath": "/g/build/game.gb"},
            },
            "player": {"ready": True, "url": "http://127.0.0.1:4000/secret/", "first": True},
            # An older host still adding the Studio address: it is no longer passed on.
            "studio": {"gameId": "abcdefabcdef", "playerUrl": "http://127.0.0.1:5000/tok/abcdefabcdef/index.html"},
        }
        payload = json.loads(results.encode(response, "chromatic_rom_build", None, False))
        for gone in ("studio", "studioPlayerUrl", "studioGameId"):
            self.assertNotIn(gone, payload)
        self.assertNotIn("127.0.0.1", json.dumps(payload))  # neither the engine's nor the Studio's address
        self.assertTrue(payload["player"]["ready"])
        step = payload["nextStep"]
        for needed in (
            "chromatic_present_game",
            "Do not use desktop_preview",
            "cannot see the emulator",
            "studio.playerUrl",
            "Install on Chromatic",
        ):
            self.assertIn(needed, step)
        self.assertNotIn("by itself", step)
        self.assertNotIn("without being asked", step)
        self.assertEqual(payload["structuredContent"]["outputPath"], "/g/build/game.gb")

    def test_an_opened_web_preview_also_points_at_present_game(self):
        preview = {"ok": True, "result": {"content": [], "structuredContent": {"success": True, "url": "http://e/"}}}
        payload = json.loads(results.encode(preview, "chromatic_web_preview", None, False))
        self.assertIn("show it with chromatic_present_game", payload["nextStep"])
        self.assertNotIn("studioPlayerUrl", payload)

    def test_a_player_that_could_not_be_refreshed_is_reported_not_hidden(self):
        response = {
            "ok": True,
            "result": {"content": [], "structuredContent": {"success": True}},
            "player": {"ready": False, "error": "export failed"},
        }
        payload = json.loads(results.encode(response, "chromatic_rom_build", None, False))
        self.assertEqual(payload["player"], {"ready": False, "error": "export failed"})
        self.assertIn("keep authoring until everything agreed", payload["nextStep"])  # still only a checkpoint

    def test_images_fall_back_to_files_when_the_route_takes_no_images(self):
        raw = {"content": [{"type": "image", "mimeType": "image/png", "data": PNG}]}
        with tempfile.TemporaryDirectory() as tmp:
            out = results.encode({"ok": True, "result": raw}, "t", Path(tmp), False)
            self.assertIsInstance(out, str)
            self.assertIn("saved to the listed files", json.loads(out)["imageDelivery"])
