from __future__ import annotations

import json
import secrets
import stat
from pathlib import Path

from .. import catalog
from .. import runs
from ..hermes import host, workflow
from ..hermes.declare import hook, on_studio_start
from ..catalog import bindings, plan_stages, release
from . import file_guard
from .publish import reviews
from ..catalog import start_cleanup as _start_install_review_cleanup


@on_studio_start
def start_install_review_cleanup() -> None:
    _start_install_review_cleanup()
    reviews.prune_expired()


PUBLISH_TOOL = "chromatic_game_publish"


@hook("pre_tool_call")
def approve_publish(tool_name=None, args=None, **kwargs):
    """A push to GitHub asks every time, whatever ``hardware_enabled`` says: the message names what goes out
    (``release.publish_preview``), and the rule key is this tool call's own, so neither "session" nor "always"
    covers another push. ``check`` changes nothing on GitHub and does not ask."""
    if tool_name != PUBLISH_TOOL or not isinstance(args, dict) or args.get("action") not in ("push", "export"):
        return None
    bound = None
    try:
        bound = host.bound_game(str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        root = Path(bound["projectRoot"]) if bound and isinstance(bound.get("projectRoot"), str) else None
        if args.get("review"):
            scope = (
                "chat",
                str(root),
                str(kwargs.get("conversation_id") or ""),
                str(kwargs.get("session_id") or ""),
                "export" if args["action"] == "export" else "publish",
            )
            planned = reviews.get(args["review"], scope).summary
        else:
            planned = release.publish_preview(root, args) if root is not None and root.is_dir() else {}
    except Exception:  # the prompt still asks; the tool refuses what it cannot read
        host.logger.debug("hermretro: could not read the publish for its approval", exc_info=True)
        planned = {}
    title = (bound or {}).get("title") or "this chat's game"
    contents = "Game only" if planned.get("mode") == "game" else "Source"
    message = (
        f"Publish {title} ({contents}) to GitHub, as public files anyone can read. "
        f"Account: {planned.get('login')}. Create repository: {bool(planned.get('create'))}. "
        f"ROM: {planned.get('rom') or 'none'}. Removed files: {planned.get('removed', 0)}. Earlier versions remain public. "
        f"Repository: {planned.get('repo') or args.get('repo') or 'not named'}; "
        f"version: {planned.get('version') or 'unknown'}; licence: {planned.get('licence') or args.get('license')}; "
        f"changelog: {json.dumps(str(planned.get('changes') or args.get('changes') or ''))}; files: {planned.get('files', 'unknown')}."
    )
    if args["action"] == "export":
        message = f"Export {title} ({contents}, {planned.get('files')} files) to {planned.get('path')}?"
    call = str(kwargs.get("tool_call_id") or "") or secrets.token_hex(16)
    return {"action": "approve", "message": message, "rule_key": f"hermretro:{PUBLISH_TOOL}:{call}"}


@hook("pre_tool_call")
def guard_game_record(tool_name=None, args=None, conversation_id=None, session_id=None, **_kwargs):
    if tool_name not in file_guard.FILE_WRITE_TOOLS or not isinstance(args, dict):
        return None
    ids = [str(value) for value in (conversation_id, session_id) if value]
    message = file_guard.refusal(args, host.registry(), host.profile_identity(), ids)
    return {"action": "block", "message": message} if message else None


@hook("pre_tool_call")
def guard_plan_stage(tool_name=None, conversation_id=None, session_id=None, **_kwargs):
    ids = [str(value) for value in (conversation_id, session_id) if value]
    if tool_name not in plan_stages.WAITS_FOR or not ids:
        return None
    profile = host.profile_identity()
    kind, bound = host.registry().binding_for(profile, ids)
    message = plan_stages.refusal(plan_stages.own(bound, profile), tool_name) if kind else None
    return {"action": "block", "message": message} if message else None


@hook("pre_llm_call")
def build_context(session_id=None, is_first_turn=False, **_kwargs):
    if not isinstance(session_id, str) or not session_id:
        return None
    try:
        profile = host.profile_identity()
        kind, bound = host.registry().binding_for(profile, [session_id])
        if kind and plan_stages.owned(bound, profile) and plan_stages.public(bound):
            plan_stages.answered(host.registry(), bindings.plan_in(profile, ids=[session_id]))
    except Exception:
        return None
    if kind == "game":
        root = bound.get("projectRoot")
        title = bound.get("title") or Path(root or "").name
        made_in = "gbdk" if root and catalog.project.written_in_c(Path(root)) else "gbstudio"
        guidance = _game_guidance(bound, root, is_first_turn, plan_stages.own(bound, profile), made_in)
        return {
            "context": (
                f"[hermretro] This is the Build conversation of the game \"{title}\" "
                f"({bound.get('projectRoot')}). The game is selected for you on the first chromatic "
                "call. This conversation works on this one game: do not create or open other "
                "projects here; for another game the user uses New Game or picks it on the "
                "hermretro Build page. "
                + workflow.SHOW_ART_CONTEXT
                + " "
                + guidance
                + " "
                + workflow.BUILD_REPORT_GUIDANCE
                + " "
                + workflow.KIND_RULES[made_in]
            )
        }
    if kind == "pending":
        name = bound.get("name")
        called = f" called \"{name}\"" if name else ""
        made_in = bindings.new_game_kind(bound)
        if bound.get("plan") and plan_stages.state(bound):
            start = ("; their message is the idea. " if is_first_turn else ". ") + _plan_guidance(bound, made_in)
        elif is_first_turn:
            start = "; their message is the idea. " + workflow.BUILD_START
        else:
            start = ". " + workflow.BUILD_CONTINUE
        return {
            "context": (
                f"[hermretro] The user started a new Game Boy Color game{called} with New Game on the "
                "hermretro Build page" + start + " Create exactly one new "
                f"project ({bindings.NEW_PROJECT[made_in]}): it becomes this "
                "conversation's game. " + workflow.KIND_RULES[made_in]
            )
        }
    return None


@hook("pre_llm_call", needs_ctx=True)
def make_chat_context(ctx):
    def chat_context(session_id=None, **_kwargs):
        """A chat with no game and no New Game record makes a new game of the kind Custom games names the first time
        it is asked, kept for it; told only of C, since the system prompt's rules are GB Studio's. A benchmark run's
        chat and a subagent's are left alone."""
        if not isinstance(session_id, str) or not session_id or host.is_child(session_id):
            return None
        try:
            if runs.session_of([session_id]) is not None:
                return None
            made_in = host.registry().chat_kind(host.profile_identity(), session_id, lambda: bindings.kind(ctx))
        except Exception:
            return None
        if made_in != "gbdk":
            return None
        return {
            "context": "[hermretro] A new game made in this chat is written in C: create its project with "
            f"{bindings.NEW_PROJECT[made_in]}. " + workflow.C_GAME_RULES
        }

    return chat_context


@hook("post_compaction")
def follow_rotation(session_id=None, old_session_id=None, **_kwargs):
    """A compaction that moved the conversation into a new session: its game, New Game record or kept kind is found
    under the new id too, before that session's first turn, whose hooks know only that id."""
    try:
        host.registry().note_alias(host.profile_identity(), str(old_session_id or ""), str(session_id or ""))
    except Exception:
        return None


def _plan_guidance(pending: dict, made_in: str) -> str:
    stages = plan_stages.state(pending)
    current = plan_stages.open_stage(stages)
    if current in (None, "brief"):
        return workflow.PLAN_START if current else workflow.PLAN_PROJECT + workflow.PLAN_BUILD
    return workflow.PLAN_PROJECT + workflow.stage_guidance(stages["approved"], current, made_in)


def _game_guidance(game: dict, root: str | None, first: bool, stages: dict | None, made_in: str) -> str:
    current = plan_stages.open_stage(stages)
    if current:
        return workflow.stage_guidance(stages["approved"], current, made_in)
    if stages and stages["finishedAt"] and not stages["closed"] and not plan_stages.delivered(game, stages):
        return workflow.PLAN_BUILD
    presented = game.get("presented")
    if isinstance(presented, dict) and isinstance(presented.get("t"), (int, float)):
        return workflow.EDIT_GAME

    session = game.get("session")
    session = session if isinstance(session, dict) else {}
    plan = game.get("initialPlan", session.get("plan"))
    if plan is True:
        return workflow.PLAN_BOUND
    if plan is False:
        return workflow.BUILD_BOUND
    if session.get("edit") is True or first or not root:
        return workflow.EDIT_GAME

    # A legacy New Game bound the chat before writing its plans or making its first build.
    # Earlier plans or activity belong to an existing game, even if later turns updated its notes.
    bound_at = session.get("createdAt")
    activity = (game.get(key) for key in ("lastBuild", "lastWebExport"))
    if isinstance(bound_at, (int, float)) and not any(
        isinstance(record, dict) and isinstance(record.get("t"), (int, float)) and record["t"] < bound_at
        for record in activity
    ):
        docs = Path(root, "docs", "game")
        for name, guidance in (("GAME-BRIEF.md", workflow.PLAN_BOUND), ("FIRST-BUILD.md", workflow.BUILD_BOUND)):
            try:
                info = (docs / name).stat(follow_symlinks=False)
            except OSError:
                continue
            if stat.S_ISREG(info.st_mode) and info.st_mtime >= bound_at:
                return guidance
    return workflow.EDIT_GAME
