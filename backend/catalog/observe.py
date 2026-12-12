"""Broker engine-call observation: record project selection/creation, ROM builds, and web exports."""

from __future__ import annotations

import json
import os
import time
from pathlib import Path

from . import build_record, direct_play, game_card, layout, licence, project
from .freshness import source_digest
from .project import project_title, web_dir
from .shelf import ERROR_CHARS

SELECTORS = frozenset({"project_select", "project_create", "project_create_blank"})


def observe_call(
    registry,
    tool: str,
    arguments: dict,
    structured: dict,
    failed: bool,
    *,
    lane_root: str | None,
    conversation_id: str | None,
    sessions_seen=(),
    profile: str | None = None,
    sources_before: str | None = None,
    direct_receipt: dict | None = None,
    build_sources: str | None = None,
) -> dict | None:
    """Record what one finished engine call means for the library. Called by the broker; ``sources_before`` is
    a build's ``source_digest`` of the project taken before it started, ``build_sources`` the digest a C build
    reported of exactly the files it compiled."""
    arguments = arguments if isinstance(arguments, dict) else {}
    structured = structured if isinstance(structured, dict) else {}
    chat = None
    if conversation_id:
        chat = {
            "conversationId": conversation_id,
            "sessionId": (list(sessions_seen) or [conversation_id])[-1],
            "profile": profile,
        }
    if tool in SELECTORS:
        root = structured.get("projectRoot")
        if failed or not isinstance(root, str):
            return None
        # A project created without selecting it still belongs to the library, but the chat only
        # owns the one it actually works on.
        owns = tool == "project_select" or arguments.get("select") is True
        # A chat that belongs to no game becomes the conversation of the game it makes or brings into the
        # library, in the same step that registers it (the broker's guard_selection lets such a chat open only
        # projects the library did not have; one that lost the race to another chat is refused by the broker).
        claim = (profile, conversation_id, tuple(sessions_seen)) if conversation_id else None
        entry = registry.upsert(root, chat=chat if owns else None, claim=claim)
        if entry is not None and tool != "project_select":
            # Every game gets its card file when it is made; the agent fills it in before presenting.
            try:
                game_card.scaffold(Path(root), project_title(Path(root)), license=licence.DEFAULT)
                layout.ensure(Path(root))  # and the rest of the game layout
            except OSError:
                pass
        if entry is not None and conversation_id and tool != "project_select":
            # A New Game conversation becomes its game's when it creates the project. Selecting an
            # existing game (to look at it) does not make it this conversation's game.
            claimed = registry.claim_pending(entry["id"], profile, [conversation_id, *sessions_seen])
            return claimed or entry
        return entry
    if tool == "rom_build":
        root = lane_root or structured.get("projectRoot")
        if not isinstance(root, str):
            return None
        if not project.game_build(Path(root), arguments):
            return None
        rom = structured.get("outputPath") or structured.get("romPath")
        sha = project.built_rom_sha256(structured)
        build = {
            "t": time.time(),
            "ok": not failed,
            "rom": rom if isinstance(rom, str) else None,
            "sha256": sha,
            "error": None,
        }
        if failed:
            message = structured.get("error") or structured.get("message") or "The build failed."
            build["error"] = (message if isinstance(message, str) else json.dumps(message))[:ERROR_CHARS]
        elif build_sources is not None:
            build["sources"] = build_sources  # what the compiler read, whatever changed since
        elif sources_before is not None and source_digest(Path(root)) == sources_before:
            # What the ROM was built from (pipeline.rom_state). Left out when a file changed while it ran: the
            # gate never pairs this ROM with sources the compiler may not have read.
            build["sources"] = sources_before
        direct = direct_play.accept(Path(root), build, direct_receipt)
        if direct is not None:
            build["directPlayer"] = direct
        if not failed and isinstance(rom, str) and sha:
            try:  # game.json's romSha256 and builtWith, for the file this build made
                build_record.record_build(Path(root), rom, sha, project.build_cli(structured))
            except OSError:
                pass
        return registry.upsert(root, chat=chat, build=build)
    if tool == "web_preview" and not failed and lane_root and arguments.get("action") in (None, "open"):
        # The engine reuses an export whose sources did not change without rewriting its files, so
        # a successful open is what proves the web copy matches the latest build, not file times. Only the
        # game's own build/web counts: an export to another folder says nothing about it.
        output = arguments.get("outputPath")
        if output and os.path.realpath(Path(lane_root, output)) != os.path.realpath(web_dir(Path(lane_root))):
            return None
        identity = structured.get("exportIdentity")
        rom = identity.get("rom") if isinstance(identity, dict) else None
        sha256 = rom.get("sha256") if isinstance(rom, dict) and structured.get("compilerOwnRom") is True else None
        return registry.upsert(
            lane_root,
            chat=chat,
            web_export=time.time(),
            sources=source_digest(Path(lane_root)),
            web_rom_sha256=sha256 if isinstance(sha256, str) else None,
        )
    return None
