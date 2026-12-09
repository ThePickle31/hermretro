"""Independent projects, ROM builds and emulator results on the two chats' worker processes."""

import base64
import hashlib
import json
import os
import signal
import struct
import threading
import time
import urllib.request
from pathlib import Path
from urllib.parse import urljoin

from backend import library
from backend.broker.engine import EngineProcess
from backend.library import game_card, layout, licence, project
from backend.player.server import PlayerServer
from backend.system import paths
from tests.acceptance import build_output
from tests.acceptance.checkpoints import signature_bytes
from tests.acceptance.fixture import OWNER_A, OWNER_B, diff, snapshot, structured


def png_info(block: dict) -> dict:
    data = base64.b64decode(block["data"], validate=True)
    ok = data[:8] == b"\x89PNG\r\n\x1a\n" and data[12:16] == b"IHDR"
    width, height = struct.unpack(">II", data[16:24]) if ok else (0, 0)
    return {
        "png": ok,
        "width": width,
        "height": height,
        "bytes": len(data),
        "sha256": hashlib.sha256(data).hexdigest(),
        "mimeType": block.get("mimeType"),
    }


def played_hash(root: Path) -> str | None:
    """The SHA-256 of the ROM the playable copy in ``root``'s ``build/web`` plays."""
    played = project.web_rom(root)
    return hashlib.sha256(played.read_bytes()).hexdigest() if played else None


def create_and_edit(suite, client_a, client_b):
    ra = client_a.call(
        OWNER_A,
        "project_create",
        {"name": "S01 Project A", "destinationPath": str(suite.project_a), "template": "starter", "select": True},
        origin={"session_id": "sess-A-1"},
    )
    rb = client_b.call(
        OWNER_B,
        "project_create_blank",
        {
            "name": "S01 Project B",
            "destinationPath": str(suite.project_b),
            "gameType": "TOPDOWN",
            "colorMode": "color",
            "select": True,
        },
        origin={"session_id": "sess-B-1"},
    )
    first_status, sb = client_a.call(OWNER_A, "session_status"), client_b.call(OWNER_B, "session_status")
    suite.check(
        "O1",
        "Each owner gets a private engine process with its own selected project",
        ra.get("ok")
        and rb.get("ok")
        and structured(first_status).get("projectRoot") == str(suite.project_a)
        and structured(sb).get("projectRoot") == str(suite.project_b)
        and first_status["lane"]["engine_pid"] != sb["lane"]["engine_pid"],
        a=first_status.get("lane"),
        b=sb.get("lane"),
    )
    made = {str(root): layout.check(root) for root in (suite.project_a, suite.project_b)}
    suite.check(
        "G1",
        "Each new game is made in the game layout: its id, version, MIT licence, changelog and .gitignore, and the "
        "template's README left for the agent to write",
        all(report["ok"] for report in made.values())
        and all(
            layout.game_identity(root)
            and game_card.load(root).get("id") == layout.game_identity(root)
            and game_card.load(root).get("rom") == "build/game.gbc"
            and game_card.load(root).get("gameVersion") == "0.0.1"
            and game_card.load(root).get("license") == "MIT"
            and (root / "LICENSE").read_text() == licence.text(root, game_card.load(root))
            and (root / "README.md").is_file()
            and layout.replaceable(root / "README.md")
            and (root / "README.md").read_text().split("\n", 1)[0] not in layout.MARKERS
            and all((root / name).is_file() for name in ("CHANGELOG.md", ".gitignore"))
            for root in (suite.project_a, suite.project_b)
        ),
        layout=made,
    )
    check_new_project_defaults(suite, client_b)
    snap_a0, snap_b0 = snapshot(suite.project_a), snapshot(suite.project_b)

    inspect_a = client_a.call(OWNER_A, "variable_inspect")
    edit_a = client_a.call(
        OWNER_A,
        "variable_set",
        {
            "name": "S01 marker A",
            "symbol": "var_s01_marker_a",
            "expectedRevision": structured(inspect_a).get("revision"),
        },
    )
    edited_source, snap_b1 = snapshot(suite.project_a), snapshot(suite.project_b)
    suite.check(
        "O2",
        "A's native edit changes only project A",
        edit_a.get("ok")
        and not edit_a["result"].get("isError")
        and diff(snap_a0, edited_source) != []
        and diff(snap_b0, snap_b1) == [],
        a_changed=diff(snap_a0, edited_source),
        b_changed=diff(snap_b0, snap_b1),
        edit=structured(edit_a) if len(json.dumps(structured(edit_a))) < 1500 else "large",
    )
    return first_status, edited_source


def check_new_project_defaults(suite, client_b):
    authors = {
        root.name: json.loads((root / "project.gbsproj").read_text()).get("author")
        for root in (suite.project_a, suite.project_b)
    }
    fields = {
        item["id"]: item["value"]
        for item in json.loads((suite.project_b / "project" / "engine_field_values.gbsres").read_text())[
            "engineFieldValues"
        ]
    }
    speed = client_b.call(OWNER_B, "settings_update", {"settings": {"startMoveSpeed": 2}})
    settings = json.loads((suite.project_b / "project" / "settings.gbsres").read_text())
    platformer = {key: fields.get(key) for key in ("FEAT_PLATFORM_COYOTE_TIME", "FEAT_PLATFORM_DROP_THROUGH")}
    suite.check(
        "N1",
        "A new game has no template author and GB Studio's platformer and shoot-'em-up defaults, and "
        "settings_update sets the player's move speed",
        set(authors.values()) == {""}
        and set(platformer.values()) == {1}
        and fields.get("SHOOTER_MOVEMENT_TYPE") == "MOVEMENT_TYPE_FREE"
        and speed.get("ok")
        and not speed["result"].get("isError")
        and settings.get("startMoveSpeed") == 2,
        authors=authors,
        platformer=platformer,
        shooter_movement=fields.get("SHOOTER_MOVEMENT_TYPE"),
        start_move_speed=settings.get("startMoveSpeed"),
    )


def build_roms(suite, client_a, client_b):
    builds: dict = {}

    def build(label, client, owner):
        start = time.time()
        response = client.call(owner, "rom_build", {"timeoutMs": 600_000})
        builds[label] = {"response": response, "start": start, "end": time.time()}

    threads = [
        threading.Thread(target=build, args=("A", client_a, OWNER_A)),
        threading.Thread(target=build, args=("B", client_b, OWNER_B)),
    ]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join()
    rom_a = structured(builds["A"]["response"]).get("outputPath")
    rom_b = structured(builds["B"]["response"]).get("outputPath")
    overlap = min(builds["A"]["end"], builds["B"]["end"]) - max(builds["A"]["start"], builds["B"]["start"])
    hash_a = hashlib.sha256(Path(rom_a).read_bytes()).hexdigest() if rom_a and Path(rom_a).is_file() else None
    hash_b = hashlib.sha256(Path(rom_b).read_bytes()).hexdigest() if rom_b and Path(rom_b).is_file() else None
    suite.check(
        "O3",
        "Both owners build genuine distinct ROMs concurrently with the official compiler",
        bool(
            hash_a
            and hash_b
            and hash_a != hash_b
            and overlap > 0
            and structured(builds["A"]["response"]).get("builder") == "gb-studio-cli"
            and str(rom_a).startswith(str(suite.project_a))
            and str(rom_b).startswith(str(suite.project_b))
        ),
        rom_a=rom_a,
        rom_b=rom_b,
        sha256_a=hash_a,
        sha256_b=hash_b,
        overlap_seconds=round(overlap, 2),
        seconds_a=round(builds["A"]["end"] - builds["A"]["start"], 2),
        seconds_b=round(builds["B"]["end"] - builds["B"]["start"], 2),
    )
    return rom_a, rom_b, hash_a, hash_b, builds["A"]["response"]


def check_builds(suite, client_a, client_b, rom_a, rom_b, hash_a, built_a):
    build_output.check(suite, client_b, structured(built_a))
    live_1, live_2 = check_live_builds(suite, client_a, built_a)
    rebuilt = [hash_a, *((structured(live).get("rom") or {}).get("sha256") for live in (live_1, live_2))]
    suite.check(
        "V5",
        "An unchanged project builds to the same ROM bytes every time (its save signature included)",
        all(rebuilt) and len(set(rebuilt)) == 1,
        sha256=rebuilt,
    )
    client_a.call(OWNER_A, "web_preview_close", {})
    check_rom_after_restart(suite, client_b)
    # Later checks use the ROMs as they are now on disk.
    return hashlib.sha256(Path(rom_a).read_bytes()).hexdigest(), hashlib.sha256(Path(rom_b).read_bytes()).hexdigest()


def live_player_sample(root: Path, identifier: str, registry, server: PlayerServer, response: dict) -> dict:
    last = (registry.get(identifier) or {}).get("lastBuild")
    direct = library.playable_direct_player(root, last)
    ready = response.get("player") or {}
    url = server.direct_url(identifier, direct) if direct else None
    sample = {"mode": ready.get("mode"), "url": url, "ready": ready.get("ready")}
    if url is None:
        return sample
    try:
        with urllib.request.urlopen(url, timeout=10) as page:
            sample["status"] = page.status
        with urllib.request.urlopen(urljoin(url, "gbstudio.json"), timeout=10) as config:
            sample["config"] = json.load(config)
        with urllib.request.urlopen(urljoin(url, sample["config"]["rom"]), timeout=10) as binary:
            sample["played"] = hashlib.sha256(binary.read()).hexdigest()
        sample["expected_route"] = "/direct-" in url and "url" not in ready and not library.has_web_export(root)
    except OSError as error:
        sample["error"] = str(error)
    return sample


def check_live_builds(suite, client, plain: dict) -> tuple[dict, dict]:
    """An unchanged build keeps its frame URL. A supported toolchain skips the engine preview."""
    root = suite.project_a
    identifier = library.game_id(root)
    registry = library.Registry(suite.state)

    def last_build(game):
        return (registry.get(game) or {}).get("lastBuild")

    server = PlayerServer(lambda game: root if game == identifier else None, resolve_build=last_build)
    try:
        before = last_build(identifier) or {}
        live = []
        samples = []
        for _ in range(2):
            response = client.call(OWNER_A, "rom_build", {}, policy={"live_player": True})
            live.append(response)
            samples.append(live_player_sample(root, identifier, registry, server, response))
    finally:
        server.close()
    suite.check(
        "V1",
        "An unchanged live build keeps a stable player address, and a build with live off starts no player",
        "player" not in plain
        and "directPlayer" not in before
        and structured(plain).get("success") is True
        and all(
            sample["ready"] is True
            and sample["mode"] == "direct"
            and sample.get("status") == 200
            and sample.get("expected_route")
            for sample in samples
        )
        and samples[0]["url"] == samples[1]["url"],
        samples=[{key: value for key, value in sample.items() if key != "url"} for sample in samples],
    )
    built = [(structured(response).get("rom") or {}).get("sha256") for response in live]
    played = [sample.get("played") for sample in samples]
    suite.check(
        "V2",
        "After each live build the player serves the very ROM that build made, byte for byte",
        all(played) and played == built,
        built=built,
        played=played,
    )
    official = structured(client.call(OWNER_A, "web_preview", {}))
    config_path = root / "build/web/gbstudio.json"
    official_config = json.loads(config_path.read_text()) if config_path.is_file() else None
    suite.check(
        "V7",
        "Both direct frames use the same player configuration as GB Studio's explicit web export",
        official.get("success") is True
        and official_config is not None
        and all(sample.get("config") == official_config for sample in samples),
        official=official_config,
    )
    return live[0], live[1]


def check_rom_after_restart(suite, client_b):
    """A build's ROM is still the one the playable copy plays when another worker makes the copy. On B, whose worker
    no later check pins."""
    signatures_by_build: dict = {}

    def rom_build() -> dict:
        """B's build, with the save signature its ROM had right after it (the next build replaces the file)."""
        result = structured(client_b.call(OWNER_B, "rom_build", {}))
        sha = (result.get("rom") or {}).get("sha256")
        signatures_by_build[sha] = signature_bytes(result.get("outputPath"))
        return result

    built = rom_build()  # the live player off: no copy is made now
    os.kill(client_b.call(OWNER_B, "session_status")["lane"]["engine_pid"], signal.SIGKILL)
    time.sleep(1.0)
    opened = structured(client_b.call(OWNER_B, "web_preview", {}))
    played = played_hash(suite.project_b)
    suite.check(
        "V3",
        "A worker started after a build still plays that build's ROM in the playable copy",
        opened.get("success") is not False and played is not None and played == (built.get("rom") or {}).get("sha256"),
        built=(built.get("rom") or {}).get("sha256"),
        played=played,
        error=built.get("error") or opened.get("error"),
    )
    client_b.call(OWNER_B, "web_preview_close", {})

    # GB Studio compiles the web copy without batteryless saves on purpose: that copy keeps its own ROM.
    settings = suite.project_b / "project" / "settings.gbsres"
    extra_settings = settings.with_name("z-batteryless.gbsres")
    extra_settings.write_text(json.dumps({"_resourceType": "settings", "batterylessEnabled": True}))
    batteryless: dict = {}
    try:
        result = client_b.call(OWNER_B, "rom_build", {}, policy={"live_player": True})
        batteryless = structured(result)
        batteryless_sha = (batteryless.get("rom") or {}).get("sha256")
        signatures_by_build[batteryless_sha] = signature_bytes(batteryless.get("outputPath"))
        first = result.get("player") or {}
        duplicate = client_b.call(OWNER_B, "rom_build", {}, policy={"live_player": True})
        second = duplicate.get("player") or {}
        if first.get("url"):
            with urllib.request.urlopen(first["url"], timeout=10) as page:
                status = page.status
        else:
            status = None
        played = played_hash(suite.project_b)
        suite.check(
            "V4",
            "With batteryless saves on, the playable copy keeps GB Studio's own web compile",
            batteryless.get("success") is not False
            and structured(duplicate).get("success") is True
            and first.get("ready") is True
            and first.get("first") is True
            and second.get("ready") is True
            and second.get("first") is False
            and first.get("url") == second.get("url")
            and status == 200
            and played is not None
            and played != (batteryless.get("rom") or {}).get("sha256"),
            built=(batteryless.get("rom") or {}).get("sha256"),
            played=played,
        )
        client_b.call(OWNER_B, "web_preview_close", {})
    finally:
        extra_settings.unlink()
    undone = rom_build()
    before, edited, after = ((result.get("rom") or {}).get("sha256") for result in (built, batteryless, undone))
    signatures = [signatures_by_build.get(sha) for sha in (before, edited, after)]
    suite.check(
        "V6",
        "An edit to the saved data's layout (batteryless saves) changes the ROM and its save signature, and undoing it "
        "builds the earlier bytes again",
        bool(before and edited and after and all(signatures))
        and edited != before
        and after == before
        and signatures[1] != signatures[0] == signatures[2],
        before=before,
        edited=edited,
        after=after,
        signatures=signatures,
    )


def check_emulators(suite, client_a, client_b, rom_a, rom_b, hash_a, hash_b):
    client_a.call(OWNER_A, "emulator_run", {"romPath": rom_a})
    step_a = client_a.call(
        OWNER_A, "emulator_step", {"buttons": ["right"], "frames": 45, "sampleCount": 3, "detail": "full"}
    )
    blocks = [b for b in step_a["result"].get("content", []) if b.get("type") == "image"]
    infos = [png_info(b) for b in blocks]
    samples = structured(step_a).get("samples", [])
    suite.check(
        "M1",
        "Real PNG frame bytes arrive intact and match the engine's own per-sample hashes",
        len(infos) == 3
        and all(i["png"] and (i["width"], i["height"]) == (160, 144) for i in infos)
        and [i["sha256"] for i in infos] == [s.get("sha256") for s in samples]
        and structured(step_a).get("romSha256") == hash_a
        and structured(step_a).get("genuineEmulatorFrames") is True,
        frames=infos,
        engine_sample_hashes=[s.get("sha256") for s in samples],
        frame_numbers=[s.get("frame") for s in samples],
    )
    frame_dir = suite.work / "frames"
    frame_dir.mkdir()
    for index, block in enumerate(blocks):
        (frame_dir / f"A-step-{index}.png").write_bytes(base64.b64decode(block["data"]))
    last_frame = check_input_list(suite, client_a, structured(step_a).get("frame"))

    status_b0 = client_b.call(OWNER_B, "session_status")
    run_b = client_b.call(OWNER_B, "emulator_run", {"romPath": rom_b})
    step_b = client_b.call(OWNER_B, "emulator_step", {"buttons": ["down"], "frames": 200, "sampleCount": 1})
    cross = client_b.call(OWNER_B, "emulator_run", {"romPath": rom_a})  # B asks for A's ROM path
    status_a = client_a.call(OWNER_A, "emulator_status")
    sess_a = client_a.call(OWNER_A, "session_status")
    suite.check(
        "O4",
        "B's emulator work never advances, restarts or re-selects A's session",
        structured(status_b0).get("emulatorActive") is False
        and structured(run_b).get("romSha256") == hash_b
        and structured(step_b).get("frame", 0) >= 200
        and structured(status_a).get("frame") == last_frame
        and structured(status_a).get("romSha256") == hash_a
        and structured(status_a).get("activeButtons") == ["right"]
        and structured(sess_a).get("projectRoot") == str(suite.project_a),
        a_frame_after_own_step=last_frame,
        a_frame_after_b_activity=structured(status_a).get("frame"),
        b_frame=structured(step_b).get("frame"),
        b_request_for_a_rom={
            "isError": cross["result"].get("isError") if cross.get("ok") else None,
            "structured": structured(cross) if cross.get("ok") else cross,
        },
    )
    suite.observations["b_request_for_a_rom_path"] = (
        "engine refused" if cross.get("ok") and cross["result"].get("isError") else "see O4 detail"
    )
    return last_frame


def check_input_list(suite, client_a, start):
    """Press, wait and press again in one call: a compact result, samples where asked, enlarged images."""
    inputs = [
        {"buttons": ["a"], "frames": 2},
        {"buttons": [], "frames": 10, "sample": True},
        {"buttons": ["a"], "frames": 2},
        {"buttons": ["right"], "frames": 3},
    ]
    step = client_a.call(OWNER_A, "emulator_step", {"inputs": inputs, "scale": 2})
    result = structured(step)
    infos = [png_info(b) for b in step["result"].get("content", []) if b.get("type") == "image"]
    samples = result.get("samples", [])
    suite.check(
        "M4",
        "One inputs list plays every input in order and returns a compact result with enlarged samples",
        not step["result"].get("isError")
        and result.get("frame") == start + 17
        and result.get("activeButtons") == ["right"]
        and [(s.get("frame"), s.get("inputIndex")) for s in samples] == [(start + 12, 1), (start + 17, 3)]
        and [(i["width"], i["height"]) for i in infos] == [(320, 288), (320, 288)]
        and not {"romSha256", "runtime", "execution", "recording"} & set(result),
        frame=result.get("frame"),
        samples=samples,
        images=infos,
        keys=sorted(result),
    )
    return result.get("frame")


OWNER_M = {"profile": "s01-profile", "conversation_id": "conv-M"}  # a chat that belongs to no game


def check_result_fidelity(suite, client_a, rom_a):
    via_broker = client_a.call(OWNER_A, "rom_inspect", {"romPath": rom_a})
    with EngineProcess(paths.ENGINE_ROOT, node=suite.node, client_name="chromatic-studio-acceptance-direct") as direct:
        # The error first, from an engine with nothing selected yet, as the broker's lane for a new chat has.
        direct_error = direct.call_tool(
            "project_select", {"projectPath": str(suite.work / "missing" / "project.gbsproj")}
        )
        direct.call_tool("project_select", {"projectPath": str(suite.project_a / "project.gbsproj")})
        direct_result = direct.call_tool("rom_inspect", {"romPath": rom_a})
    # A chat that belongs to no game: A's own conversation may open only its game, so the broker refuses it first.
    broker_error = client_a.call(
        OWNER_M, "project_select", {"projectPath": str(suite.work / "missing" / "project.gbsproj")}
    )
    own_only = client_a.call(
        OWNER_A, "project_select", {"projectPath": str(suite.work / "missing" / "project.gbsproj")}
    )
    suite.check(
        "M2",
        "Broker returns byte-equivalent raw results, including a structured engine error",
        via_broker["result"] == direct_result
        and broker_error["result"] == direct_error
        and broker_error["result"].get("isError") is True
        and bool(structured(broker_error).get("code"))
        and own_only.get("denied", {}).get("code") == "ONE_GAME_PER_CONVERSATION",
        error_code=structured(broker_error).get("code"),
        result_keys=sorted(via_broker["result"].keys()),
    )
    sess_a2 = client_a.call(OWNER_A, "session_status")
    suite.check(
        "M3",
        "A failed select leaves the previous selection and writer lease intact",
        structured(sess_a2).get("projectRoot") == str(suite.project_a) and sess_a2["lane"]["writer"] is True,
        lane=sess_a2["lane"],
    )


def check_owner_identity(suite, client_a, client_b, first_status):
    spoof = client_b.call(OWNER_B, "session_status", {"conversation_id": "conv-A"})
    sess_b = client_b.call(OWNER_B, "session_status")
    suite.check(
        "I2",
        "Identity placed in tool arguments is rejected by the schema and never reroutes",
        spoof["result"].get("isError") is True
        and spoof["lane"]["owner_key"] == sess_b["lane"]["owner_key"]
        and structured(sess_b).get("projectRoot") == str(suite.project_b),
        engine_message=spoof["result"]["content"][0].get("text", "")[:200],
    )

    rot = client_a.call(OWNER_A, "session_status", origin={"session_id": "sess-A-2-after-compaction"})
    suite.check(
        "I3",
        "A rotated runtime session id maps to the same worker, selection and emulator",
        rot["lane"]["engine_pid"] == first_status["lane"]["engine_pid"]
        and rot["lane"]["engine_generation"] == first_status["lane"]["engine_generation"]
        and structured(rot).get("projectRoot") == str(suite.project_a)
        and structured(rot).get("emulatorActive") is True
        and rot["lane"]["sessions_seen"] == ["sess-A-1", "sess-A-2-after-compaction"],
        lane=rot["lane"],
        note="session ids simulated here; real compaction is layer 2",
    )
