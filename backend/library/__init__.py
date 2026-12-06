"""The games library: the user's games (games.json), each game's card (game.json + cover.png), the Build
binding between a game and its conversation, the Games/Build/Emulator page RPCs and the plugin's game tools.

Front door: what other features may use. Standard library only (the broker imports it): rpcs.py, tools.py
and hooks.py are never imported from here.
"""

from . import device_records, flash_rules
from .cartridge import MAX_ROM_BYTES
from .game_card import cover_path, folder_lock
from .game_cover import COVER_FILE, MAX_COVER_BYTES, cover_image
from .install_locks import SwapError, changes_paused
from .keep import KeepError, keep_project, kept_from
from .install_stage import cache_bytes as install_review_bytes
from .install_stage import clear_cache as clear_install_reviews
from .install_stage import start_cleanup as start_install_review_cleanup
from .install_updates import FILES as UPDATE_FILES
from .games import (
    PNG_MAGIC,
    SELECTORS,
    Registry,
    file_sha256,
    game_id,
    has_web_export,
    project_file,
    valid_id,
    web_dir,
    web_rom,
)
from .games import _json as read_json
from .freshness import plays_game_rom, source_digest
from .ownership import chat_allowed, editable, engine_path
from .layout import GAME_ROMS, game_identity, game_version
from .direct_play import RECEIPT as DIRECT_PLAYER_RECEIPT
from .direct_play import current as direct_player
from .direct_play import playable as playable_direct_player
from .direct_play import read_rom as read_direct_rom
from .pipeline import after_build
from .pipeline import state as pipeline_state
from .install_build import allowed as build_allowed
from .install_build import record_test_build
from .play import is_installed, no_shell_rom, plays_in_shell, rom_only_record, shell_rom, verified
from .project import ROM_STEM, built_rom_sha256, canonical_rom, web_export_metadata
from .release import installed as install_record
from .release import installed_rom, publish_preview

__all__ = [
    "COVER_FILE",
    "MAX_COVER_BYTES",
    "MAX_ROM_BYTES",
    "cover_image",
    "GAME_ROMS",
    "PNG_MAGIC",
    "ROM_STEM",
    "SELECTORS",
    "UPDATE_FILES",
    "KeepError",
    "Registry",
    "SwapError",
    "DIRECT_PLAYER_RECEIPT",
    "direct_player",
    "playable_direct_player",
    "read_direct_rom",
    "after_build",
    "pipeline_state",
    "build_allowed",
    "built_rom_sha256",
    "canonical_rom",
    "changes_paused",
    "chat_allowed",
    "clear_install_reviews",
    "cover_path",
    "device_records",
    "editable",
    "engine_path",
    "file_sha256",
    "flash_rules",
    "folder_lock",
    "game_id",
    "game_identity",
    "game_version",
    "has_web_export",
    "install_record",
    "keep_project",
    "kept_from",
    "install_review_bytes",
    "installed_rom",
    "is_installed",
    "no_shell_rom",
    "plays_game_rom",
    "plays_in_shell",
    "project_file",
    "publish_preview",
    "read_json",
    "record_test_build",
    "rom_only_record",
    "shell_rom",
    "source_digest",
    "start_install_review_cleanup",
    "valid_id",
    "verified",
    "web_dir",
    "web_export_metadata",
    "web_rom",
]

# What the library tells other features (backend/system/events.py); payloads are keyword arguments.
EVENTS = {
    "library.build_reported": (
        "chromatic_build_report accepted a build card; game=<library id, str; None without a project>, "
        "assets=[the absolute image paths it shows, list of str]"
    ),
    "library.game_moved": (
        "An installed game's edited copy became a game of its own in a new folder (an update's or a go back's "
        "keep_both): its "
        "library entry moved; old=<the library id it had, str>, new=<its library id now, str>, old_root=<the folder it was "
        "in, str>, new_root=<its folder now, str>, identity=<the game id it had before it became a game of its own, str "
        "or None>. When a listener fails, the copy moves back and this is told again the other way"
    ),
    "library.game_deleted": (
        "Delete removed a game, or a downloaded game's source (its folder or project is in the system trash); "
        "id=<its library id, str>, root=<its folder, str>, part=<\"everything\" or \"source\", str>"
    ),
    "library.game_presented": (
        "chromatic_present_game showed a game beside the chat; game=<library id, str>, root=<the project folder, str>"
    ),
}
