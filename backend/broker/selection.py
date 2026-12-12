"""One game, one conversation: which projects a conversation may open, the game it works on selected for it, and the
refusal of calls on a game that is not the conversation's own."""

from __future__ import annotations

import os
from pathlib import Path

from .. import runs, catalog
from ..system import paths
from ..system.safe_io import same_folder as _same_folder
from .engine import EngineError, EngineProcess
from .lane import WRITE_PATH_KEYS, Denied, Lane, canonical_descriptor, confirmed_selection


# A chat with no game of its own creates a game of the kind ``_made_in`` names, and is refused the other kind.
OTHER_KIND = {
    "gbstudio": (
        "CUSTOM_GAMES_OFF",
        "Custom games is off for this game, so it is made in GB Studio: create its project with "
        'chromatic_project_create_blank or chromatic_project_create, template "starter". Nothing was changed.',
    ),
    "gbdk": (
        "MADE_IN_C",
        'This game is made in C: create its project with chromatic_project_create, template "c". When C hits a wall, '
        "fix the C rather than start a GB Studio project. Nothing was changed.",
    ),
}


def _created_kind(tool: str, arguments: dict) -> str:
    return "gbdk" if tool == "project_create" and arguments.get("template") == "c" else "gbstudio"


class SelectionGuard:
    """Enforces one-game-per-conversation project selection and write-path ownership."""

    def __init__(self, broker):
        self.broker = broker

    def selection_target(self, lane: Lane, tool: str, arguments: dict) -> str | None:
        """The project root a selector would work on: the selected project, or the new folder, resolved as the engine
        resolves it (trimmed; a relative path against the project the conversation has open)."""
        path = arguments.get("projectPath") if tool == "project_select" else arguments.get("destinationPath")
        if not isinstance(path, str) or not path.strip():
            return None
        path = path.strip()
        if path.startswith("~") or (not os.path.isabs(path) and not lane.selected_root):
            raise Denied(
                "INVALID_ARGUMENTS",
                f"{'projectPath' if tool == 'project_select' else 'destinationPath'} must be an absolute path "
                "here. Nothing was changed.",
            )
        real = str(
            catalog.ownership.engine_path(path, lane.selected_root)
        )  # ``..`` first, then links, as the engine does
        return os.path.dirname(real) if tool == "project_select" and os.path.isfile(real) else real

    def _project_holding(self, target: str) -> str | None:
        """The game folder ``target`` would be made inside: a library game's existing folder above it, or a folder
        above it holding a project file of either kind (one another chat is making right now is not in the library
        yet).
        ``target`` itself is the engine's to refuse: it only makes a project in a new folder."""
        game = self.broker.games.owning_game(str(Path(target).parent))
        if game is not None:
            return os.path.realpath(game["projectRoot"])
        for folder in Path(target).parents:
            if catalog.descriptors.project_files(folder):
                return str(folder)
        return None

    def resolve_explicit_descriptor(self, lane: Lane, arguments: dict) -> str:
        """Resolve first so the engine receives the exact descriptor checked by the broker."""
        requested = arguments.get("projectPath")
        try:
            if isinstance(requested, str) and (path := requested.strip()) and not path.startswith("~"):
                candidate = catalog.ownership.engine_path(path, lane.selected_root)
                if candidate.is_dir():
                    choices = catalog.descriptors.project_files(candidate)
                    candidate = choices[0] if len(choices) == 1 else candidate
                if descriptor := canonical_descriptor(str(candidate.parent), str(candidate)):
                    return descriptor
        except (OSError, ValueError):
            pass  # resolve failures must not reach the worker
        raise Denied(
            "PROJECT_RESELECT_REQUIRED",
            "Use chromatic_project_select with the exact project file (the .gbsproj, or gbdk.json for a game written "
            "in C).",
        )

    def guard_selection(self, owner: tuple[str, str], lane: Lane, tool: str, arguments: dict) -> None:
        """A library game is opened and edited only from its own conversation: a game's conversation works on that game
        only, a New Game conversation only makes its new project, and any other chat makes new projects (each becomes
        that chat's game) of the kind kept for it, but opens no library game."""
        broker = self.broker
        profile, conversation = owner
        ids = [conversation, *lane.sessions_seen]
        kind, bound = broker.games.binding_for(profile, ids)
        target = self.selection_target(lane, tool, arguments)
        # A benchmark run's chat works on its run's game only, and no other chat opens a benchmark's game.
        refused = runs.selection_refusal(ids, target)
        if refused is not None:
            raise Denied(*refused)
        if kind == "game":
            mine = os.path.realpath(bound["projectRoot"])
            title = bound.get("title") or os.path.basename(mine)
            if tool == "project_select" and target == mine:
                return
            if not os.path.isdir(mine):
                raise Denied(
                    "GAME_FOLDER_MISSING",
                    f'This conversation belongs to the game "{title}", but its folder {mine} no longer '
                    "exists (moved or deleted). Tell the user; this conversation can continue once the "
                    "folder is back where it was. Nothing was changed.",
                )
            what = "create another project" if tool != "project_select" else "open another project"
            raise Denied(
                "ONE_GAME_PER_CONVERSATION",
                f'This conversation belongs to the game "{title}" ({mine}), and each hermretro game '
                f"has its own conversation, so it cannot {what}. Tell the user: to make a different "
                "game, start one with New Game on the hermretro Build page; to work on another game, "
                "open that game on the Build page. Nothing was changed.",
            )
        if tool != "project_select":
            made_in = self._made_in(profile, ids, kind, bound)
            if made_in and made_in != _created_kind(tool, arguments):
                raise Denied(*OTHER_KIND[made_in])
            holder = self._project_holding(target) if target else None
            if holder is not None:
                where = os.path.realpath(paths.games_dir())
                inside = where == holder or where.startswith(holder.rstrip(os.sep) + os.sep)
                raise Denied(
                    "INSIDE_ANOTHER_GAME",
                    f"{target} is inside the game folder {holder}. A new game gets a folder of its own. "
                    + (
                        "hermretro's games folder is itself inside that folder, so tell the user; do not make the "
                        "game there."
                        if inside
                        else "Leave destinationPath out to make it in the hermretro games folder."
                    )
                    + " Nothing was changed.",
                )
            return
        if kind == "pending":
            # A New Game conversation makes its own project: one it opened would stay selected after the new project
            # claims the conversation, and its edits and builds would go there.
            raise Denied(
                "NEW_GAME_ONLY",
                "This conversation is for a new game, so it opens no existing project. Create the new game's "
                f"project with {catalog.bindings.NEW_PROJECT[catalog.bindings.new_game_kind(bound)]}. To work on an existing "
                "game, tell the user to open it on the hermretro Build page. Nothing was changed.",
            )
        # The game itself, or the game whose folder holds it (a project inside a game's folder is that game's files).
        entry = broker.games.owning_game(target) if target else None
        if isinstance(entry, dict):
            title = entry.get("title") or os.path.basename(target)
            raise Denied(
                "GAME_CHAT_ONLY",
                f'"{title}" is a hermretro game, and a game is worked on only in its own conversation. Tell the '
                f'user to open "{title}" on the hermretro Build page and continue there. Nothing was changed.',
            )

    def _made_in(self, profile: str, ids: list, kind: str | None, bound) -> str | None:
        """The kind of game a chat with no game of its own makes: a New Game conversation the one its pending record
        names, a benchmark run's chat its batch's, any other chat the one the studio kept for it
        (``Registry.chat_kind``); None when none is named."""
        if kind == "pending":
            return catalog.bindings.new_game_kind(bound)
        return runs.made_in(ids) or self.broker.games.kept_kind(profile, ids)

    def ownership_refusal(self, lane: Lane, snapshot: dict | None = None) -> Denied | None:
        """The library game holding the open project is not this chat's own (another conversation's, or none since
        Stop editing)."""
        if not lane.selected_root:
            return None
        games = self.broker.games
        data = games.load() if snapshot is None else snapshot
        game = games.owning_game(lane.selected_root, snapshot=data)
        if game is None:
            return None
        kind, bound = games.binding_for(lane.owner[0], [lane.owner[1], *lane.sessions_seen], snapshot=data)
        if kind == "game" and bound.get("id") == game["id"]:
            return None
        title = game.get("title") or os.path.basename(game["projectRoot"])
        return Denied(
            "GAME_CHAT_ONLY",
            f'"{title}" is no longer this conversation\'s game: a game is worked on only in its own conversation. '
            f'Tell the user to open "{title}" on the hermretro Build page and continue there. Nothing was changed.',
        )

    def guard_ownership(self, lane: Lane, arguments: dict) -> None:
        """Before a call that changes a project or runs its game: refuse it unless the open project is this chat's own
        game, and refuse a path argument that lands in another game's folder (a library game inside this one's)."""
        broker = self.broker
        data = broker.games.load()
        refusal = self.ownership_refusal(lane, data)
        if refusal is not None:
            broker.lanes.release_root(lane)  # let the game's own conversation write at once
            raise refusal
        if not lane.selected_root:
            return
        mine = broker.games.owning_game(lane.selected_root, snapshot=data)
        for key in WRITE_PATH_KEYS:
            value = arguments.get(key)
            if not isinstance(value, str) or not value.strip() or value.strip().startswith("~"):
                continue
            found = broker.games.owning_game(
                str(catalog.ownership.engine_path(value.strip(), lane.selected_root)), snapshot=data
            )
            if found is not None and (mine is None or found["id"] != mine["id"]):
                title = found.get("title") or os.path.basename(found["projectRoot"])
                raise Denied(
                    "INSIDE_ANOTHER_GAME",
                    f'{key} {value} is in the game "{title}" ({found["projectRoot"]}), not this conversation\'s '
                    "game: each game's files are written only from its own conversation. Give a path in this game's "
                    f'own folder. To work on "{title}", tell the user to open it on the hermretro Build page. '
                    "Nothing was changed.",
                )

    def confirm_selection(self, lane: Lane) -> None:
        """After a successful selection: the project the worker really has open must be this chat's own game. One
        another chat claimed first (two chats bringing the same project into the library at once) is closed again."""
        refusal = self.ownership_refusal(lane)
        if refusal is None:
            return
        self.broker.lanes.forget_selection(lane)
        with lane.start_lock:
            self.broker.lanes.close_lane_engine(lane, "selection_not_owned")
        raise refusal

    def select_bound_game(self, lane: Lane, engine: EngineProcess) -> None:
        """A game's conversation works on its game: selected for it when nothing is, and again when another project
        is (a New Game conversation whose new project claimed it after it had opened something else). When its worker
        still has another project open, nothing runs for it."""
        kind, bound = self.broker.games.binding_for(lane.owner[0], [lane.owner[1], *lane.sessions_seen])
        if kind != "game":
            # A benchmark run's game is in no library: its chat is still that game's (a new broker selects it again).
            run = runs.session_of([lane.owner[1], *lane.sessions_seen])
            if run is not None and catalog.game_project_file(run.game) is not None:
                kind, bound = "game", {"projectRoot": str(run.game)}
        if kind != "game" or not os.path.isdir(bound.get("projectRoot") or "") or lane.rom_workspace:
            return  # (a game without its source has no project: its worker's workspace is its folder)
        root = bound["projectRoot"]
        if not _same_folder(lane.selected_root, root) and getattr(lane, "auto_select_failed", None) != lane.generation:
            self._select_game(lane, engine, bound)  # a failure is not repeated on every call with this worker
        if lane.selected_root and not _same_folder(lane.selected_root, root):
            title = bound.get("title") or os.path.basename(root)
            raise Denied(
                "ONE_GAME_PER_CONVERSATION",
                f'This conversation belongs to the game "{title}" ({root}), but its game worker has '
                f"{lane.selected_root} open and could not switch, so nothing runs here. Tell the user; the worker is "
                "replaced once this conversation has been idle for a while. Nothing was changed.",
            )

    def _select_game(self, lane: Lane, engine: EngineProcess, bound: dict) -> None:
        broker = self.broker
        root = os.path.realpath(bound["projectRoot"])
        project = catalog.game_project_file(Path(root))
        descriptor = canonical_descriptor(root, str(project)) if project is not None else None
        if descriptor is None:
            raise Denied(
                "PROJECT_RESELECT_REQUIRED",
                "This game's project file could not be verified. Use chromatic_project_select with the exact project file.",
            )
        try:
            result = engine.call_tool("project_select", {"projectPath": descriptor}, timeout=60)
        except (EngineError, OSError):
            result = None
        selected = confirmed_selection(result, root, descriptor)
        if selected is None and isinstance(result, dict) and result.get("isError"):
            # A refusal can leave the old workspace intact. Keep the worker only with a positive status receipt.
            status = broker.controller.worker_status(engine, timeout=15)
            if (lane.selected_root is None and status.get("selected") is False) or confirmed_selection(
                {"structuredContent": status}, lane.selected_root, lane.selected_project_path
            ):
                lane.auto_select_failed = lane.generation
                broker.trace(event="auto_select_failed", owner_key=lane.key)
                return
        if selected is None:
            if lane.engine is engine:
                broker.lanes.close_lane_engine(lane, "selection_unconfirmed")
            raise Denied(
                "PROJECT_RESELECT_FAILED",
                "The worker could not verify this conversation's project. Try again or use chromatic_project_select.",
            )
        broker.lanes.apply_selection(lane, selected)
        broker.trace(event="auto_select", owner_key=lane.key)
        title = bound.get("title") or os.path.basename(root)
        notice = (
            f'hermretro selected this conversation\'s game "{title}" ({root}) for you: this '
            "conversation works on that game only."
        )
        lane.pending_notice = f"{lane.pending_notice} {notice}" if lane.pending_notice else notice
