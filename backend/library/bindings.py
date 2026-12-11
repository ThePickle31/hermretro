"""Each binding write uses the registry lock from load through save."""

from __future__ import annotations

import time
from pathlib import Path

from ..system import flags
from . import ownership, plan_stages, project

MAX_FORMER = 32
CHAT_KINDS = "chatKinds"
NO_SOURCE = "This game was installed without its source, so it has no chat."
# How a New Game conversation creates its project, by the kind of game it makes.
NEW_PROJECT = {
    "gbstudio": "chromatic_project_create or chromatic_project_create_blank",
    "gbdk": 'chromatic_project_create, template "c"',
}


def _pending_name(name) -> str | None:
    return (name.strip()[:120] or None) if isinstance(name, str) else None


class BindingError(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def session_aliases(binding: dict) -> list[str]:
    aliases = binding.get("aliases")
    return [alias for alias in aliases if isinstance(alias, str)] if isinstance(aliases, list) else []


def _session_matches(binding, profile: str | None, wanted: set) -> bool:
    if not isinstance(binding, dict) or not isinstance(binding.get("storedId"), str):
        return False
    if profile is not None and binding.get("profile") not in (None, profile):
        return False
    known = {binding["storedId"], *session_aliases(binding)}
    return bool(known & wanted)


def chats_allowed(entry) -> bool:
    root = entry.get("projectRoot") if isinstance(entry, dict) else None
    return isinstance(root, str) and bool(root) and ownership.chat_allowed(Path(root))


def former_sessions(entry: dict) -> list[dict]:
    former = entry.get("formerSessions")
    return [item for item in former if isinstance(item, dict)] if isinstance(former, list) else []


def _let_go(entry: dict, binding: dict) -> None:
    """Keep the binding the game lets go of among its former ones, so Delete still finds its chats."""
    if not isinstance(binding.get("storedId"), str):
        return
    dropped = {
        "storedId": binding["storedId"],
        "profile": binding.get("profile"),
        "aliases": session_aliases(binding),
        "until": time.time(),
    }
    kept = [item for item in former_sessions(entry) if item.get("storedId") != dropped["storedId"]]
    entry["formerSessions"] = (kept + [dropped])[-MAX_FORMER:]


def forget_game_chats(entry: dict) -> None:
    """A first plan still owed stays owed."""
    session = entry.pop("session", None)
    if isinstance(session, dict) and session.get("plan") is True:
        entry.setdefault("initialPlan", True)
    entry.pop("formerSessions", None)
    entry.pop("chat", None)


def _takes_chat(entry: dict, chat: dict) -> bool:
    """A game with a Build conversation keeps that one: another chat that touches it (with the user's go-ahead) must
    never become the chat that finds this game later."""
    session = entry.get("session")
    if not isinstance(session, dict):
        return True
    wanted = {value for key in ("conversationId", "sessionId") if isinstance(value := chat.get(key), str)}
    return _session_matches(session, chat.get("profile"), wanted)


def _chat_follows_session(entry: dict) -> None:
    """A game just given its Build conversation links to it, unless its chat link already names that conversation
    (the shelf and the player open the linked chat)."""
    session = entry["session"]
    chat = entry.get("chat")
    if not isinstance(chat, dict) or not _takes_chat(entry, chat):
        stored = session["storedId"]
        entry["chat"] = {"conversationId": stored, "sessionId": stored, "profile": session.get("profile")}


def record_chat(entry: dict, chat: dict | None) -> None:
    if chat and _takes_chat(entry, chat) and chats_allowed(entry):
        entry["chat"] = chat


def binding_for(registry, profile: str | None, ids, snapshot: dict | None = None) -> tuple[str | None, dict | None]:
    """What a chat is: ``("game", entry)``, ``("pending", record)`` or ``(None, None)``; read from ``snapshot`` when
    given (one read serves a whole check)."""
    wanted = {value for value in ids if isinstance(value, str) and value}
    if not wanted:
        return None, None
    kind, identifier, entry = _binding_in(registry.load() if snapshot is None else snapshot, profile, wanted)
    return kind, project.identified_game(identifier, entry) if kind == "game" else entry


def kind(ctx) -> str:
    """What a New Game started now makes: ``gbdk`` while Custom games is on (``ctx``: Hermes's plugin ctx, whose
    settings ``flags.enabled`` reads, with ``HERMRETRO_FLAGS``), else ``gbstudio``."""
    return kind_of(flags.enabled(ctx.get_config))


def kind_of(switched) -> str:
    """What a game started with the switches ``switched`` (``flags.enabled``) on makes: ``gbdk`` with Custom games
    among them, else ``gbstudio``."""
    return "gbdk" if "custom_games" in switched else "gbstudio"


def new_game_kind(pending: dict) -> str:
    """What a New Game conversation makes: ``gbdk`` when Custom games was on as it started, else ``gbstudio`` (as for a
    record from before kinds)."""
    return "gbdk" if pending.get("kind") == "gbdk" else "gbstudio"


def build_start(
    registry, stored: str, profile: str | None, name: str | None, plan: bool, kind, *, max_pending: int
) -> dict:
    if not isinstance(stored, str) or not stored or len(stored) > 256:
        raise BindingError("INVALID", "A stored session id is required.")
    with registry._locked():
        data = registry.load()
        bound, _, existing = _binding_in(data, profile, {stored})
        if bound == "game":
            raise BindingError("BOUND", "This conversation already belongs to a game.")
        if bound == "pending":
            return existing
        record = {
            "storedId": stored,
            "profile": profile,
            "createdAt": time.time(),
            "name": _pending_name(name),
            "plan": plan is True,
            "kind": kind(),
        }
        if plan is True:
            plan_stages.begin(record, profile)
        data["pending"][stored] = record
        _keep_newest(data["pending"], max_pending)  # an abandoned New Game should not linger forever
        registry._save(data)
        return record


def _keep_newest(records: dict, most: int) -> None:
    dated = [(key, project.timestamp(item.get("createdAt"))) for key, item in records.items() if isinstance(item, dict)]
    for key, _ in sorted(dated, key=lambda item: item[1])[:-most]:
        del records[key]


def chat_kind(registry, profile: str | None, stored: str, kind, *, max_kept: int) -> str | None:
    """What a chat with no game and no New Game record makes: the kind ``kind()`` names the first time it is asked,
    kept for that chat in ``chatKinds``. None for a chat that has a game or a New Game record."""
    with registry._locked():
        data = registry.load()
        if _binding_in(data, profile, {stored})[0] is not None:
            return None
        record = _kept_in(data, profile, {stored})
        if record is None:
            record = {"storedId": stored, "profile": profile, "createdAt": time.time(), "kind": kind(), "aliases": []}
            kept = data.setdefault(CHAT_KINDS, {})
            kept[stored] = record
            _keep_newest(kept, max_kept)
            registry._save(data)
        return new_game_kind(record)


def kept_kind(registry, profile: str | None, ids) -> str | None:
    """The kind ``chat_kind`` kept for a chat, None when it kept none."""
    record = _kept_in(registry.load(), profile, {value for value in ids if isinstance(value, str) and value})
    return new_game_kind(record) if record else None


def _kept_in(data: dict, profile: str | None, wanted: set) -> dict | None:
    kept = data.get(CHAT_KINDS)
    records = kept.values() if isinstance(kept, dict) else ()
    return next((record for record in records if _session_matches(record, profile, wanted)), None)


def build_cancel(registry, stored: str, profile: str | None) -> bool:
    with registry._locked():
        data = registry.load()
        record = data["pending"].get(stored)
        if not _session_matches(record, profile, {stored}):
            return False
        del data["pending"][stored]
        registry._save(data)
        return True


def bind(registry, identifier: str, stored: str, profile: str | None, *, replace: str | None = None) -> dict:
    if not project.valid_id(identifier) or not isinstance(stored, str) or not stored or len(stored) > 256:
        raise BindingError("INVALID", "A game id and a stored session id are required.")
    if replace is not None and (not isinstance(replace, str) or not replace or len(replace) > 256):
        raise BindingError("INVALID", "replace must be the stored session id being replaced.")
    with registry._locked():
        data = registry.load()
        entry = data["games"].get(identifier)
        if not isinstance(entry, dict):
            raise BindingError("NO_GAME", "That game is not in the library.")
        if not chats_allowed(entry):
            raise BindingError("NO_SOURCE", NO_SOURCE)
        kind, _, other = _binding_in(data, profile, {stored})
        if kind == "game" and other is not entry:
            raise BindingError("BOUND", "This conversation already belongs to another game.")
        current = entry.get("session")
        if isinstance(current, dict):
            current_id = current.get("storedId")
            if current_id != stored and replace is None:
                raise BindingError("HAS_CONVERSATION", "This game already has its own conversation.")
            if profile is not None and current.get("profile") not in (None, profile):
                raise BindingError("OTHER_PROFILE", "This game's conversation lives in another Hermes profile.")
            if current_id == stored:
                return project.identified_game(identifier, entry)
            if current_id != replace:
                raise BindingError("STALE", "This game's conversation changed since the page last looked.")
        elif replace is not None:
            raise BindingError("STALE", "This game no longer has the conversation being replaced.")
        if isinstance(current, dict):
            _let_go(entry, current)
        entry["session"] = {"storedId": stored, "profile": profile, "createdAt": time.time(), "aliases": []}
        if kind == "pending":
            entry.setdefault("initialPlan", other.get("plan") is True)
            plan_stages.carry(entry, other)
        elif isinstance(current, dict) and current.get("plan") is True:
            entry.setdefault("initialPlan", True)
        if entry.get("initialPlan") is True:
            entry["session"]["plan"] = True
        elif kind != "pending" and entry.get("initialPlan") is None:
            entry["session"]["edit"] = True
        _chat_follows_session(entry)
        data["pending"].pop(stored, None)
        registry._save(data)
        return project.identified_game(identifier, entry)


def unbind(registry, identifier: str, stored: str, profile: str | None) -> bool:
    if not project.valid_id(identifier) or not isinstance(stored, str) or not stored:
        raise BindingError("INVALID", "A game id and a stored session id are required.")
    with registry._locked():
        data = registry.load()
        entry = data["games"].get(identifier)
        current = entry.get("session") if isinstance(entry, dict) else None
        if not isinstance(current, dict):
            return False
        if profile is not None and current.get("profile") not in (None, profile):
            raise BindingError("OTHER_PROFILE", "This game's conversation lives in another Hermes profile.")
        if not _session_matches(current, profile, {stored}):
            return False
        if current.get("plan") is True:
            entry.setdefault("initialPlan", True)
        _let_go(entry, current)
        del entry["session"]
        registry._save(data)
        return True


def claim_pending(registry, identifier: str, profile: str | None, ids) -> dict | None:
    wanted = {value for value in ids if isinstance(value, str) and value}
    with registry._locked():
        data = registry.load()
        record = next((r for r in data["pending"].values() if _session_matches(r, profile, wanted)), None)
        entry = data["games"].get(identifier)
        if record is None or not isinstance(entry, dict) or isinstance(entry.get("session"), dict):
            return None
        if not chats_allowed(entry):
            return None
        entry["session"] = {
            "storedId": record["storedId"],
            "profile": record.get("profile"),
            "createdAt": time.time(),
            "aliases": record.get("aliases", []),
        }
        entry.setdefault("initialPlan", record.get("plan") is True)
        plan_stages.carry(entry, record)
        if entry["initialPlan"] is True:
            entry["session"]["plan"] = True
        _chat_follows_session(entry)
        data["pending"].pop(record["storedId"], None)
        registry._save(data)
        return project.identified_game(identifier, entry)


def claim_in(data: dict, identifier: str, profile: str | None, conversation_id, sessions_seen=()) -> bool:
    """In a registry snapshot ``data`` held under its lock: make a chat that belongs to no game the conversation of
    ``identifier`` (the game it just made, or the project it just brought into the library), so every library game is
    edited from one chat. Nothing changes (False) when the chat already belongs to a game or is a New Game conversation
    (``claim_pending`` is that one's), or the game already has its conversation."""
    if not isinstance(conversation_id, str) or not conversation_id or len(conversation_id) > 256:
        return False
    wanted = {conversation_id, *(value for value in sessions_seen if isinstance(value, str) and value)}
    entry = data["games"].get(identifier)
    kind, _, _ = _binding_in(data, profile, wanted)
    if kind is not None or not isinstance(entry, dict) or isinstance(entry.get("session"), dict):
        return False
    if not chats_allowed(entry):
        return False
    aliases = [value for value in sessions_seen if isinstance(value, str) and value and value != conversation_id]
    entry["session"] = {
        "storedId": conversation_id,
        "profile": profile,
        "createdAt": time.time(),
        "aliases": aliases[-16:],
    }
    _chat_follows_session(entry)
    return True


def forget_chats(registry, kept: set[str] | None = None) -> None:
    """Games let go of conversations that are gone (the factory reset deleted the studio's chats): a Build
    session, a chat link, a New Game conversation not yet claimed and a chat's kept kind, unless named in ``kept``
    (the session ids still there; None: none are). A first plan still owed stays owed."""
    if not registry.path.exists():
        return
    kept = kept or set()
    with registry._locked():
        data = registry.load()
        for entry in data["games"].values():
            if not isinstance(entry, dict):
                continue
            session, chat = entry.get("session"), entry.get("chat")
            if isinstance(session, dict) and not ({session.get("storedId"), *session_aliases(session)} & kept):
                if session.get("plan") is True:
                    entry.setdefault("initialPlan", True)
                del entry["session"]
            if isinstance(chat, dict) and not ({chat.get("sessionId"), chat.get("conversationId")} & kept):
                del entry["chat"]
            former = [item for item in former_sessions(entry) if {item.get("storedId"), *session_aliases(item)} & kept]
            if former:
                entry["formerSessions"] = former
            else:
                entry.pop("formerSessions", None)
        data["pending"] = {stored: value for stored, value in (data.get("pending") or {}).items() if stored in kept}
        if isinstance(data.get(CHAT_KINDS), dict):
            data[CHAT_KINDS] = {stored: value for stored, value in data[CHAT_KINDS].items() if stored in kept}
        registry._save(data)


def note_alias(registry, profile: str | None, conversation_id: str, session_id: str) -> None:
    """Every record the chat has (its game's binding or New Game record, and its kept kind, which a Games reset keeps)
    finds it under both ids."""
    if not conversation_id or not session_id or conversation_id == session_id:
        return
    with registry._locked():
        data = registry.load()
        kind, _, found = _binding_in(data, profile, {conversation_id})
        records = [
            found.get("session") if kind == "game" else found,
            _kept_in(data, profile, {conversation_id, session_id}),
        ]
        added = [_aliased(record, (conversation_id, session_id)) for record in records if isinstance(record, dict)]
        if any(added):
            registry._save(data)


def _aliased(binding: dict, ids) -> bool:
    known = {binding["storedId"], *session_aliases(binding)}
    added = [value for value in ids if value not in known]
    if added:
        binding["aliases"] = (session_aliases(binding) + added)[-16:]
    return bool(added)


def bound_in(profile: str | None, ids):
    return lambda data: _binding_in(data, profile, set(ids))[2]


def plan_in(profile: str | None, *, game: str | None = None, ids=()):
    def find(data: dict):
        bound = data["games"].get(game) if game else _binding_in(data, profile, set(ids))[2]
        return bound if plan_stages.owned(bound, profile) else None

    return find


def _binding_in(data: dict, profile: str | None, wanted: set) -> tuple[str | None, str | None, dict | None]:
    for identifier, entry in data["games"].items():
        if (
            project.valid_id(identifier)
            and isinstance(entry, dict)
            and _session_matches(entry.get("session"), profile, wanted)
        ):
            return "game", identifier, entry
    for record in data["pending"].values():
        if _session_matches(record, profile, wanted):
            return "pending", None, record
    return None, None, None


def pending(registry, profile: str | None = None, *, snapshot: dict | None = None) -> list[dict]:
    data = registry.load() if snapshot is None else snapshot
    listed = [
        {
            "storedId": r.get("storedId"),
            "name": _pending_name(r.get("name")),
            "createdAt": project.timestamp(r.get("createdAt"), None),
            "profile": r.get("profile"),
            "stages": plan_stages.public(r),
        }
        for r in data["pending"].values()
        if isinstance(r, dict)
        and isinstance(r.get("storedId"), str)
        and (profile is None or r.get("profile") in (None, profile))
    ]
    return sorted(listed, key=lambda r: project.timestamp(r.get("createdAt")))
