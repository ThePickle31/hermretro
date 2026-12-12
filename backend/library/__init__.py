"""Front door: what other features may use. Standard library only (the broker imports it): rpcs.py, tools.py
and hooks.py are never imported from here.
"""

from . import device_records, flash_rules
from .cartridge import MAX_ROM_BYTES
from .game_card import cover_path, folder_lock
from .game_cover import COVER_FILE, MAX_COVER_BYTES, cover_image
from .install.install_locks import SwapError, changes_paused
from .keep import KeepError, keep_project, kept_from
from .install.install_stage import cache_bytes as install_review_bytes
from .install.install_stage import clear_cache as clear_install_reviews
from .install.install_stage import start_cleanup as start_install_review_cleanup
from .install.install_updates import FILES as UPDATE_FILES
from .bindings import NEW_PROJECT, new_game_kind
from .bindings import kind_of as started_kind
from .games import (
    PNG_MAGIC,
    SELECTORS,
    Registry,
    decode_png,
    file_sha256,
    game_id,
    has_web_export,
    project_file,
    project_title,
    valid_id,
    web_dir,
)
from .freshness import plays_game_rom, source_digest
from .saves import MAX_SAVE_BYTES, SaveChanged, battery_save, keep_battery_save, save_epoch
from .ownership import chat_allowed, engine_path
from .layout import GAME_ROMS, game_identity, game_version
from .direct_play import RECEIPT as DIRECT_PLAYER_RECEIPT
from .direct_play import current as direct_player
from .direct_play import playable as playable_direct_player
from .direct_play import read_rom as read_direct_rom
from .pipeline import after_build
from .recordings import prune as prune_recordings
from .pipeline import state as pipeline_state
from .install.install_build import allowed as build_allowed
from .install.install_build import record_test_build
from .play import is_installed, no_shell_rom, plays_in_shell, rom_only_record, verified
from .project import (
    BUILD_SOURCES,
    ROM_STEM,
    built_rom_sha256,
    MAX_C_PROJECT_BYTES,
    canonical_rom,
    descriptor_name,
    web_export_metadata,
    written_in_c,
)
from .descriptors import game_project_file, is_project_file, is_project_name, project_files
from .release import installed as install_record
from .release import publish_preview

__all__ = [
    "COVER_FILE",
    "MAX_COVER_BYTES",
    "MAX_C_PROJECT_BYTES",
    "MAX_ROM_BYTES",
    "MAX_SAVE_BYTES",
    "NEW_PROJECT",
    "BUILD_SOURCES",
    "cover_image",
    "GAME_ROMS",
    "PNG_MAGIC",
    "ROM_STEM",
    "SELECTORS",
    "UPDATE_FILES",
    "KeepError",
    "Registry",
    "SaveChanged",
    "SwapError",
    "DIRECT_PLAYER_RECEIPT",
    "direct_player",
    "playable_direct_player",
    "read_direct_rom",
    "after_build",
    "battery_save",
    "pipeline_state",
    "build_allowed",
    "built_rom_sha256",
    "canonical_rom",
    "changes_paused",
    "chat_allowed",
    "clear_install_reviews",
    "cover_path",
    "decode_png",
    "device_records",
    "descriptor_name",
    "engine_path",
    "file_sha256",
    "flash_rules",
    "folder_lock",
    "game_id",
    "game_identity",
    "game_project_file",
    "game_version",
    "has_web_export",
    "install_record",
    "keep_battery_save",
    "save_epoch",
    "keep_project",
    "kept_from",
    "new_game_kind",
    "install_review_bytes",
    "is_installed",
    "is_project_file",
    "is_project_name",
    "no_shell_rom",
    "plays_game_rom",
    "plays_in_shell",
    "project_file",
    "project_files",
    "project_title",
    "prune_recordings",
    "publish_preview",
    "record_test_build",
    "rom_only_record",
    "source_digest",
    "start_install_review_cleanup",
    "started_kind",
    "valid_id",
    "verified",
    "web_dir",
    "web_export_metadata",
    "written_in_c",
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
}
