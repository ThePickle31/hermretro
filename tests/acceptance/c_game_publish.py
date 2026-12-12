"""A game written in C from its making to another library, on the real engine and compiler: built by GBDK for each
save size and checked as a cartridge, published to a local git repository through the publish's own copy and checks
(no network), installed from that repository's ``file://`` link, built there only once the user allows it, to the very
ROM that was published, and played in the emulator."""

import hashlib
import json
import os
import shutil
from contextlib import ExitStack
from pathlib import Path
from unittest import mock

from tests.acceptance.c_game_broker import call, drawn_moving, play, rom_digest
from tests.support import commit_all, complete_card, git, home_isolation

OWNER_P = {"profile": "s01-profile", "conversation_id": "conv-c-publish"}
OWNER_Q = {"profile": "s01-profile", "conversation_id": "conv-c-installed"}
# The cartridge type and RAM size code a C build writes for each saveKiB (engine/src/build/c-build.js).
SAVES = {0: (0x19, 0), 8: (0x1B, 2), 32: (0x1B, 3), 128: (0x1B, 4)}
RELEASE = {"version": "0.0.1", "notes": "First.", "fields": {"license": "MIT", "author": "Dot Maker"},
           "date": "2026-12-10"}  # fmt: skip


def set_save(root: Path, save: int) -> None:
    descriptor = root / "gbdk.json"
    descriptor.write_text(json.dumps({**json.loads(descriptor.read_text()), "saveKiB": save}))


def moved(played: tuple) -> bool:
    start, end, before, after = played
    return start is not None and end is not None and end[0] > start[0] and drawn_moving(before, after, start, end)


def check(suite, client):
    from backend.catalog import cartridge

    root = suite.work / "projDotPublished"
    created = call(
        client,
        "project_create",
        {"name": "Dot", "template": "c", "destinationPath": str(root), "select": True},
        OWNER_P,
    )
    rom = root / "build" / "game.gbc"
    cartridges = {}
    for save in SAVES:
        set_save(root, save)
        built = call(client, "rom_build", owner=OWNER_P)
        data = rom.read_bytes() if rom.is_file() else b""
        info = cartridge.check_bytes(data) if data else {"problems": ["no ROM"]}
        cartridges[save] = {
            "built": built.get("success"),
            "problems": info["problems"],
            "header": (data[0x147], data[0x149]) if len(data) > 0x149 else None,
            "colour": info.get("colour"),
        }
    suite.check(
        "CP1",
        "A C build is a cartridge the publish and the install accept for each save size: MBC5, or MBC5+RAM+BATTERY "
        "with 8, 32 or 128 KiB, a colour game",
        not created["failed"]
        and all(
            found["built"] is True and found["problems"] == [] and found["header"] == SAVES[save] and found["colour"]
            for save, found in cartridges.items()
        ),
        cartridges=cartridges,
    )
    set_save(root, 0)
    with ExitStack() as stack:
        stack.enter_context(home_isolation())
        stack.enter_context(
            mock.patch.dict(
                os.environ,
                {
                    "HERMRETRO_RUNTIME_DIR": str(suite.state),
                    "HERMRETRO_LIBRARY_DIR": str(suite.state),
                    "HERMRETRO_GAMES_DIR": str(suite.work / "c-installed-games"),
                },
            )
        )
        link, published = publish(suite, client, root)
        if link is not None:
            install(suite, client, link, published)


def publish(suite, client, root: Path) -> tuple[str | None, str | None]:
    """The game made ready as its author would make it, then published as ``chromatic_game_publish`` does up to its
    push: its files copied by the publish's own reads, the release written on that copy, and its readiness and install
    checks run there against the library's record of the build. The copy's files go to a local repository."""
    from backend.hermes import host
    from backend.catalog import game_card, layout, release
    from backend.library.publish import publish_copy

    complete_card(root)
    (root / "README.md").write_text("# Dot\n\nSteer the dot with the D-pad.\n")
    game_card.set_fields(root, {"license": "MIT"})
    layout.ensure(root)
    built = call(client, "rom_build", owner=OWNER_P)
    played = play(client, built.get("outputPath"), OWNER_P)
    call(client, "emulator_close", owner=OWNER_P)
    registry = host.registry()
    entry = registry.game_for_root(str(root)) or {}
    last = entry.get("lastBuild") or {}
    repo = suite.work / "published" / "dot"
    with publish_copy.staging(root) as work:
        copy = work / "game"
        problems, sources = publish_copy.snapshot(root, copy)
        ready = publish_copy.prepare(copy, RELEASE, last, sources) if not problems else {"problems": problems}
        names = release.files(copy, source=True)
        repo.mkdir(parents=True)
        git(repo, "init", "-q")
        for name in names:
            (repo / name).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(copy / name, repo / name)
    commit_all(repo, "Dot 0.0.1")
    published = rom_digest(repo / "build" / "game.gbc")
    passed = (
        built.get("success") is True
        and moved(played)
        and ready["problems"] == []
        and sources == last.get("sources")
        and {"gbdk.json", "src/main.c", "build/game.gbc"} <= set(names)
        and not any(".debug/" in name or name.startswith(("docs/", "scratch/")) for name in names)
        and published == last.get("sha256")
        and json.loads((repo / "game.json").read_text()).get("kind") == "gbdk"
    )
    suite.check(
        "CP2",
        "A C game built and played through the broker is ready to publish: its copy's source digest is the one its "
        "build compiled, and it carries gbdk.json, src/ and its ROM, never its symbols or local folders",
        passed,
        problems=ready["problems"][:5],
        names=names,
        sources=(sources, last.get("sources")),
        rom=(published, last.get("sha256")),
        moved=played[:2],
    )
    registry.remove(entry.get("id") or "")  # another user's library has never seen the author's copy
    return (repo.resolve().as_uri(), published) if passed else (None, None)


def install(suite, client, link: str, published: str) -> None:
    from backend.hermes import host
    from backend.catalog import game_card, release
    from backend.library import game_workers
    from backend.library.install import installs
    from backend.system import paths

    registry, workers = host.registry(), game_workers.BrokerWorkers()
    found = installs.inspect(link, registry=registry, allow_local=True)
    done = installs.install(found["source"], found["commit"], workers=workers, registry=registry,
                            games_dir=paths.games_dir(create=True), allow_local=True)  # fmt: skip
    root = Path(done["root"])
    rom = root / "build" / "game.gbc"
    game_id = registry.game_for_root(str(root))["id"]
    registry.bind(game_id, OWNER_Q["conversation_id"], OWNER_Q["profile"])
    refused = client.call(OWNER_Q, "rom_build", {})
    card = game_card.load(root)
    suite.check(
        "CP3",
        "Installed from its link, the C game is a game with its source of kind gbdk and format 2 with the ROM that was "
        "published, and is not built, even from its own chat, before the user allows it",
        found.get("ok") is True
        and (found.get("modes") or {}).get("game+source", {}).get("ok") is True
        and done.get("mode") == "game+source"
        and done.get("testBuildDue") is True
        and (card.get("kind"), card.get("format")) == ("gbdk", 2)
        and rom_digest(rom) == published
        and "testBuild" not in (release.installed(root) or {})
        and (refused.get("denied") or {}).get("code") == "BUILD_NOT_ALLOWED",
        modes=found.get("modes"),
        done={key: done.get(key) for key in ("mode", "testBuildDue")},
        card=(card.get("kind"), card.get("format")),
        refused=refused.get("denied") or refused.get("error"),
    )
    registry.unbind(game_id, OWNER_Q["conversation_id"], OWNER_Q["profile"])  # Stop editing
    client.request({"op": "close_lane", "owner": OWNER_Q})  # its worker, which has the game open, closes
    try:
        allowed = installs.update(root, workers=workers, registry=registry, allow_local=True, allow_build=True)
    except installs.InstallError as error:
        allowed = error.to_dict()
    record = release.installed(root) or {}
    test_build = allowed.get("testBuild") or {}
    suite.check(
        "CP4",
        "Once the user allows it, the installed C game is built once by the real compiler to the very ROM its author "
        "published (the same SHA-256), recorded for that commit",
        test_build.get("built") is True
        and test_build.get("matches") is True
        and test_build.get("sha256") == published
        and rom_digest(rom) == published
        and (record.get("testBuild") or {}).get("commit") == record.get("commit"),
        allowed={key: allowed.get(key) for key in ("ok", "code", "error", "testBuild")},
        published=published,
        rebuilt=hashlib.sha256(rom.read_bytes()).hexdigest() if rom.is_file() else None,
    )
    registry.bind(game_id, OWNER_Q["conversation_id"], OWNER_Q["profile"])
    played = play(client, str(rom), OWNER_Q)
    call(client, "emulator_close", owner=OWNER_Q)
    suite.check(
        "CP5",
        "The installed C game's ROM plays in the emulator: the D-pad moves its marker",
        moved(played),
        start=played[0],
        end=played[1],
    )
