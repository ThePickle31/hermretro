"""Standard-library game data and operations shared by the gateway, player and broker."""

from pathlib import Path

from . import bindings
from . import c_sources
from . import cartridge
from . import descriptors
from . import device_records
from . import direct_play
from . import finish_run
from . import flash_rules
from . import freshness
from . import game_card
from . import game_cover
from . import games
from .install import install_build
from .install import install_check
from .install import install_git
from .install import install_locks
from .install import install_previous
from .install import install_source
from .install import install_stage
from .install import install_updates
from . import keep
from . import layout
from . import licence
from . import organization
from . import ownership
from . import pipeline
from . import plan_checks
from . import plan_stages
from . import play
from . import playtest
from . import project
from .publish import github_setup, publish_github
from . import recordings
from . import release
from . import saves
from . import shelf
from . import shelf_reads
from . import thumbnails

BUILD_SOURCES = project.BUILD_SOURCES
DIRECT_PLAYER_RECEIPT = direct_play.RECEIPT
PNG_MAGIC = games.PNG_MAGIC
Registry = games.Registry
RegistryError = games.RegistryError
SwapError = install_locks.SwapError
file_sha256 = games.file_sha256
game_id = games.game_id
game_project_file = descriptors.game_project_file
pipeline_state = pipeline.state
start_cleanup = install_stage.start_cleanup
started_kind = bindings.kind_of
valid_id = games.valid_id


def reset_places(directory: Path) -> list[Path]:
    """The library's game data. Registry.forget_games handles its separate, shared registry."""
    if directory.is_symlink():
        return []
    return [directory / name for name in ("thumbs", "saves", release.SHARE_REVIEWS, *install_updates.FILES)]


__all__ = [
    "BUILD_SOURCES",
    "DIRECT_PLAYER_RECEIPT",
    "PNG_MAGIC",
    "Registry",
    "RegistryError",
    "SwapError",
    "bindings",
    "c_sources",
    "cartridge",
    "descriptors",
    "device_records",
    "direct_play",
    "file_sha256",
    "finish_run",
    "flash_rules",
    "freshness",
    "game_card",
    "game_cover",
    "game_id",
    "game_project_file",
    "games",
    "install_build",
    "install_check",
    "install_git",
    "install_locks",
    "install_previous",
    "install_source",
    "install_stage",
    "install_updates",
    "keep",
    "layout",
    "licence",
    "organization",
    "ownership",
    "pipeline",
    "pipeline_state",
    "plan_checks",
    "plan_stages",
    "play",
    "playtest",
    "project",
    "github_setup",
    "publish_github",
    "recordings",
    "release",
    "reset_places",
    "saves",
    "shelf",
    "shelf_reads",
    "start_cleanup",
    "started_kind",
    "thumbnails",
    "valid_id",
]

EVENTS: dict[str, str] = {}
