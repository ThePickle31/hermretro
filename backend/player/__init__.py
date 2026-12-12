"""The browser player server: ModRetro's web player on a loopback port, one server per gateway process. Standard
library only.

Front door: what other features may use.
"""

from .captures import capture_root, captures_paused, demo_captures_root, list_captures, save_capture
from .frame import DEMO, DEMO_ID, PlayerError, demo_build, game_build, is_demo
from .server import get_server, guest_url
from .skins import default_skin, page_skins, user_skins_dir

CAPTURES_DIR = "captures"

__all__ = [
    "CAPTURES_DIR",
    "DEMO",
    "DEMO_ID",
    "PlayerError",
    "capture_root",
    "captures_paused",
    "default_skin",
    "demo_build",
    "demo_captures_root",
    "game_build",
    "get_server",
    "guest_url",
    "is_demo",
    "list_captures",
    "page_skins",
    "save_capture",
    "user_skins_dir",
]

EVENTS: dict[str, str] = {}
