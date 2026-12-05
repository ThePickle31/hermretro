"""Guests: ROMs the player server plays from its own memory, for a game that is not in the library (a benchmark
run's). A guest has its own 256-bit token, so its frame can name nothing but itself: no library route, no capture,
no folder. Nothing of it is on disk here, and nothing is read for it after it is admitted."""

from __future__ import annotations

import secrets
import threading
from dataclasses import dataclass

from .. import library
from .assets import digest
from .frame import (
    ANNOTATION_MOUNT,
    SHELL_CONFIG,
    STALE_PLAYER,
    PlayerError,
    bundled_player,
    demo_web_dir,
    frame_document,
    shell_config,
    shell_rom_path,
)
from .http_response import MIME, PlayerHTTPResponse

# The most guests kept; a cartridge is ``library.MAX_ROM_BYTES`` at most. The oldest goes first.
MAX_GUESTS = 4


@dataclass(frozen=True)
class Guest:
    rom: bytes
    sha256: str
    name: str  # ``game.gbc`` or ``game.gb``: what the bundled player's config names it
    title: str  # what the player shows under its screen

    @property
    def pin(self) -> str:
        """The path segment every request of this guest carries after its token."""
        return f"rom-{self.sha256}"

    @property
    def rom_path(self) -> str:
        return shell_rom_path(self.name)

    def config(self) -> bytes:
        return shell_config(self.name)

    def build(self) -> dict:
        """What ``frame.frame_document`` needs of it: the bundled player and these bytes."""
        web = bundled_player()
        return {
            "web": web,
            "romPath": self.rom_path,
            "romSha256": self.sha256,
            "runtimeSha256": library.file_sha256(web / "js" / "binjgb.wasm"),
            "sourceRevision": "hermes-guest-" + self.sha256[:16],
            "title": self.title,
        }


class Guests:
    def __init__(self):
        self._lock = threading.Lock()
        self._by_token: dict[str, Guest] = {}

    def admit(self, rom: bytes, colour: bool, title: str) -> tuple[str, Guest]:
        """Keep ``rom`` and answer its fresh token with the guest."""
        if not rom or len(rom) > library.MAX_ROM_BYTES:
            raise PlayerError("That is not a ROM the player can hold.")
        guest = Guest(bytes(rom), digest(rom), "game.gbc" if colour else "game.gb", title)
        token = secrets.token_hex(32)
        with self._lock:
            self._by_token[token] = guest
            while len(self._by_token) > MAX_GUESTS:
                del self._by_token[next(iter(self._by_token))]
        return token, guest

    def find(self, token: str) -> Guest | None:
        with self._lock:
            held = list(self._by_token.items())
        found = None
        for known, guest in held:  # every token is compared, each in constant time
            if secrets.compare_digest(known.encode(), token.encode()):
                found = guest
        return found


class GuestRoutes(PlayerHTTPResponse):
    """What a guest's frame may ask for, GET and HEAD alone: its page, the bundled player's files with a config that
    names its ROM, those bytes, and the annotation mount (the server's ``_annotation``, with the bundled runtime).
    Nothing else, and nothing of any game folder."""

    def _guest_get(self, player, guest: Guest, pin: str, rel: str) -> None:
        if pin != guest.pin:
            return self._text(409, STALE_PLAYER)
        if rel in ("", "index.html"):
            document = frame_document(guest.build(), None, player.annotation_path())
            return self._send(200, document, MIME[".html"])
        if rel.startswith(ANNOTATION_MOUNT + "/"):
            return self._annotation(player, rel[len(ANNOTATION_MOUNT) + 1 :], demo_web_dir)
        if rel == "codex-states":  # the player's list of saved moments: a guest has none
            return self._json(200, {"states": []})
        if rel.startswith("codex-"):
            return self._text(404, "Not available in hermretro.")
        if rel == SHELL_CONFIG:
            return self._asset(guest.config(), MIME[".json"])
        if rel == guest.rom_path:
            return self._verified_asset(guest.rom, MIME[".gbc"], guest.sha256)
        return self._web_file(demo_web_dir().resolve(), rel)
