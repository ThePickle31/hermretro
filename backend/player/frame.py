"""Build identities, engine skin adaptation, and the document loaded inside the player frame."""

from __future__ import annotations

import json
import re
from functools import lru_cache
from html import escape
from pathlib import Path

from .. import library
from ..system import paths
from . import skins
from .assets import annotation_bytes, version_web_assets

ANNOTATION_MOUNT = "codex-annotations"
COLOR_KEY = "codex-gb-studio:device-color:v1"

# The built-in demo cartridge: GB Studio's own browser player bundled in ``player/web`` plus
# ModRetro's ``hello-color`` example ROM, read from the bundled engine. It needs no project, so the
# Emulator page can always show the real player, even before the user has made a game.
DEMO_ID = "demo"
DEMO = {"id": DEMO_ID, "title": "Hello Color", "kind": "gbdk", "note": "ModRetro example"}
DEMO_ROM_PATH = "rom/hello-color.gbc"


# -- where the engine's player files are ---------------------------------------------


def annotations_dir() -> Path:
    for root in (paths.PREPARED_ENGINE, paths.ENGINE_ROOT):
        candidate = root / "src" / "web-annotations"
        if (candidate / "bridge.js").is_file():
            return candidate
    return paths.ENGINE_ROOT / "src" / "web-annotations"


def device_colors(source: Path) -> bytes | None:
    """The engine's ``device-colors.js``, the finishes its player view lists, with the plugin's skins
    (``player/skins/``) in their place, in their order, and no rail places of the engine's own. Without skins, the
    engine's own module."""
    entries = skins.rail_entries()
    if not entries:
        return annotation_bytes(source)
    return f"export const DEVICE_COLORS = [\n{entries}];\nexport const DEVICE_RAIL_ORDER = {{}};\n".encode()


# -- the frame page ------------------------------------------------------------------


# Runs first in the frame (``player/frame-shim.js``). The frame is sandboxed (allow-scripts, opaque
# origin), so: storage lives in memory, the player's same-origin fetches are sent as CORS requests to
# this server, and the host annotation API plus page commands talk to the Studio page through
# postMessage. ``__DEFAULT_COLOR__`` and ``__COLOR_KEY__`` are filled in here.
def frame_shim() -> str:
    """The shim as an inline ``<script>`` body, read once per file version."""
    source = paths.PLUGIN_ROOT / "player" / "frame-shim.js"
    info = source.stat()
    return _frame_shim(source, info.st_ino, info.st_size, info.st_ctime_ns, info.st_mtime_ns, skins.default_skin())


@lru_cache(maxsize=1)
def _frame_shim(source: Path, inode: int, size: int, changed: int, modified: int, default_skin: str) -> str:
    return (
        source.read_text(encoding="utf-8")
        .replace("__DEFAULT_COLOR__", default_skin)
        .replace("__COLOR_KEY__", COLOR_KEY)
        .replace("</script", "<\\/script")
    )


def engine_bootstrap(runtime_sha256: str, annotation_path: str) -> str:
    """Adapt the engine's bootstrap (``prepareAnnotations``) for verified WASM and the input owner.

    A deferred factory's script load fires after it runs and before the next deferred script runs.
    The vendor calls Binjgb while declaring its lexical bindings. At the end of that script's turn, hand
    the bindings to the visibility shim before the ROM loader can read Emulator.start.
    """
    runtime_name = f"binjgb-{runtime_sha256}.wasm"
    return (
        "<script>(function(){const expected="
        + json.dumps(runtime_sha256)
        + ';function bindFactory(){if(typeof Binjgb!=="function")return false;const factory=Binjgb;const bytes=fetch('
        + json.dumps(f"./{ANNOTATION_MOUNT}/{runtime_name}")
        + ").then(async response=>{if(!response.ok)throw new Error(\"The game runtime is unavailable.\");const bytes=new "
        "Uint8Array(await response.arrayBuffer());const hash=Array.from(new Uint8Array(await crypto.subtle.digest(\"SHA-256\","
        "bytes)),v=>v.toString(16).padStart(2,\"0\")).join(\"\");if(hash!==expected)throw new Error(\"The game runtime "
        "changed.\");return bytes;});let playbackBound=false;"
        "Binjgb=options=>{if(!playbackBound)queueMicrotask(()=>{"
        'if(!playbackBound && typeof Emulator!=="undefined" && typeof emulator!=="undefined"){playbackBound=true;'
        'dispatchEvent(new CustomEvent("hermretro-player-runtime",{detail:{Emulator,currentPlayer:()=>emulator,'
        "context:Audio.ctx}}));}});return Promise.all([bytes,import("
        + json.dumps(f"./{annotation_path}/input-owner.js")
        + ")]).then(([wasmBinary,input])=>factory({...options,wasmBinary}).then(module=>{module.codexRuntimeSha256=expected;"
        "input.installInputOwner(module);return module;}));};return true;}"
        'if(!bindFactory())document.addEventListener("load",function onScriptLoad({target}){'
        'if(target instanceof HTMLScriptElement && bindFactory())'
        'document.removeEventListener("load",onScriptLoad,{capture:true});'
        "},{capture:true});})();</script>\n"
    )


def demo_web_dir() -> Path:
    return paths.PLUGIN_ROOT / "player" / "web"


def demo_rom() -> Path | None:
    """The ModRetro example ROM, read in place from the engine (never copied into ``engine/``)."""
    for root in (paths.ENGINE_ROOT, paths.PREPARED_ENGINE):
        candidate = root / "examples" / "hello-color" / "hello-color.gbc"
        if candidate.is_file():
            return candidate
    return None


def is_demo(identifier) -> bool:
    return identifier == DEMO_ID


def _script_json(value) -> str:
    return json.dumps(value).replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


class PlayerError(Exception):
    pass


STALE_PLAYER = "The game changed since it was opened. Press Play again."


# A game the shell plays (``library.plays_in_shell``): the bundled player with the game's ROM at ``rom/game.gb[c]``,
# named in the ``gbstudio.json`` served for it.
SHELL_CONFIG = "gbstudio.json"


def shell_rom_path(relative: str) -> str:
    """Where the shell's ``gbstudio.json`` names a game's ROM ``relative`` (``build/game.gb[c]``)."""
    return "rom/game" + (".gbc" if relative.lower().endswith(".gbc") else ".gb")


def shell_config(relative: str) -> bytes:
    """The bundled player's ``gbstudio.json`` naming the game's ROM instead of the demo's."""
    config = json.loads((demo_web_dir() / SHELL_CONFIG).read_text(encoding="utf-8"))
    config["rom"] = shell_rom_path(relative)
    config.pop("project", None)
    return json.dumps(config).encode("utf-8")


def _shell_player(web: Path) -> None:
    if not ((web / "index.html").is_file() and (web / "js" / "binjgb.wasm").is_file()):
        raise PlayerError("The bundled player is missing from the plugin folder.")


def bundled_player() -> Path:
    """The plugin's own player folder, whole."""
    web = demo_web_dir()
    _shell_player(web)
    return web


def shell_build(root: Path) -> dict:
    """``game_build`` for a game the shell plays: the bundled player and the game's ROM (``library.shell_rom``)."""
    web = demo_web_dir()
    _shell_player(web)
    found = library.verified(root)
    if found is None:
        raise PlayerError(library.no_shell_rom(root))
    return {
        "web": web,
        "rom": Path(root) / found["relative"],
        "romPath": shell_rom_path(found["relative"]),
        "romSha256": found["sha256"],
        "runtimeSha256": library.file_sha256(web / "js" / "binjgb.wasm"),
        "sourceRevision": "hermes-rom-" + found["sha256"][:16],
        "shell": True,
    }


def direct_build(root: Path, direct: dict) -> dict:
    """The bundled runtime and the exact native ROM and settings named by a trusted build."""
    web = demo_web_dir()
    _shell_player(web)
    return {
        "web": web,
        "rom": root / direct["romPath"],
        "romPath": direct["config"]["rom"],
        "romSha256": direct["romSha256"],
        "runtimeSha256": library.file_sha256(web / "js" / "binjgb.wasm"),
        "sourceRevision": direct["sourceRevision"],
        "direct": direct,
    }


def game_build(root: Path, direct: dict | None = None, *, previous: dict | None = None) -> dict:
    """What the frame needs to know about what a game plays: its ROM in the shell (``shell_build``), else its web
    export, verified like the engine does."""
    shell = library.plays_in_shell(root)
    if previous is not None and shell != bool(previous.get("shell")):
        raise PlayerError("The web build could not be verified.")
    if shell:
        return shell_build(root)
    if direct is not None:
        return direct_build(root, direct)
    web = library.web_dir(root)
    if not library.has_web_export(root):
        raise PlayerError("This game has no playable web build yet.")
    try:
        with library.web_export_metadata(
            root, previous=previous["legacyMetadata"] if previous is not None else None
        ) as (
            rom,
            metadata,
        ):
            if rom is None:
                raise PlayerError("The web build names no ROM inside it.")
            rom_path = rom.relative_to(web).as_posix()
            if not re.fullmatch(r"(?:[^./\\:%?#][^/\\:%?#]*/)*[^./\\:%?#][^/\\:%?#]*\.gbc?", rom_path, re.IGNORECASE):
                raise PlayerError("The web build's ROM path is not a plain relative .gb or .gbc file.")
            rom_sha = library.file_sha256(rom)
            runtime_sha = library.file_sha256(web / "js" / "binjgb.wasm")
    except OSError as error:
        raise PlayerError("The web build could not be verified.") from error
    return {
        "web": web,
        "rom": rom,
        "romPath": rom_path,
        "romSha256": rom_sha,
        "runtimeSha256": runtime_sha,
        "sourceRevision": metadata.source_revision or "hermes-" + rom_sha[:16],
        "legacyMetadata": metadata,
    }


def demo_build() -> dict:
    """``game_build`` for the demo cartridge: the bundled player and the engine's example ROM."""
    web = demo_web_dir()
    _shell_player(web)
    rom = demo_rom()
    if rom is None:
        raise PlayerError("The demo ROM (the engine's hello-color example) is missing.")
    rom_sha = library.file_sha256(rom)
    return {
        "web": web,
        "rom": rom,
        "romPath": DEMO_ROM_PATH,
        "romSha256": rom_sha,
        "runtimeSha256": library.file_sha256(web / "js" / "binjgb.wasm"),
        "sourceRevision": "hermes-demo-" + rom_sha[:16],
    }


def build_for(identifier: str, root: Path, *, previous: dict | None = None) -> dict:
    return demo_build() if is_demo(identifier) else game_build(root, previous=previous)


# These three lines are the demo values in the reviewed stock GB Studio HTML.
_DEMO_HEAD = re.compile(
    r'<title>Hello Color</title>|<meta name="author" content="ModRetro" />|'
    r'<style type="text/css"> body \{ background-color:#193142; \}</style>'
)


def _direct_document(html: str, direct: dict) -> str:
    metadata = direct["config"]["project"]
    # The exporter strips these three characters. Escape the remaining title and attribute as text.
    title, author = (escape(re.sub(r'["<>]', "", metadata[key])) for key in ("name", "author"))
    background = direct["background"]
    fields = {
        "<title>Hello Color</title>": f"<title>{title}</title>",
        '<meta name="author" content="ModRetro" />': f'<meta name="author" content="{author}" />',
        '<style type="text/css"> body { background-color:#193142; }</style>': (
            f'<style type="text/css"> body {{ background-color:#{background}; }}</style>' if background else ""
        ),
    }
    return _DEMO_HEAD.sub(lambda match: fields[match[0]], html)


def _titled_document(html: str, title: str) -> str:
    """The bundled page under a guest's title, as text: it is a name a model chose."""
    shown = escape(re.sub(r'[\x00-\x1f\x7f"<>]', "", title)[:80].strip()) or "Game"
    return html.replace("<title>Hello Color</title>", f"<title>{shown}</title>", 1)


def frame_document(build: dict, capture_generation: str | None, annotation_path: str) -> bytes:
    """The game's own ``index.html`` with the shim, the engine bootstrap and the player modules.

    ``capture_generation`` is None for a guest (``guests.py``): its context names no capture saver (the player's
    screenshots are then browser downloads) and its shim offers nothing that asks Hermes (``data-guest``)."""
    html = (build["web"] / "index.html").read_text(encoding="utf-8")
    if build.get("direct") is not None:
        html = _direct_document(html, build["direct"])
    elif build.get("title") is not None:
        html = _titled_document(html, build["title"])
    html = version_web_assets(html, build["web"])
    player = re.search(
        r"<script\b[^>]*\bsrc\s*=\s*([\"'])(?:\./)?js/script\.js(?:\?[^\"'<>]*)?\1[^>]*>\s*</script>",
        html,
        re.IGNORECASE,
    )
    if not player:
        raise PlayerError("This web build does not use the official GB Studio browser player.")
    html = html[: player.start()] + engine_bootstrap(build["runtimeSha256"], annotation_path) + html[player.start() :]
    guest = capture_generation is None
    shim = ("<script data-guest>" if guest else "<script>") + frame_shim() + "</script>\n"
    head = re.search(r"<head\b[^>]*>", html, re.IGNORECASE)
    html = html[: head.end()] + "\n" + shim + html[head.end() :] if head else shim + html
    context = {
        "romSha256": build["romSha256"],
        "romPath": build["romPath"],
        "sourceRevision": build["sourceRevision"],
        "runtimeSha256": build["runtimeSha256"],
        **({} if guest else {"captures": {"generation": capture_generation}}),
    }
    injection = (
        "\n<script type=\"application/json\" id=\"codex-web-annotations-context\">"
        + _script_json(context)
        + "</script>\n<script type=\"module\" src=\"./"
        + annotation_path
        + "/bridge.js\"></script>\n"
    )
    closing = [m.start() for m in re.finditer(r"</body\s*>", html, re.IGNORECASE)]
    at = closing[-1] if closing else len(html)
    return (html[:at] + injection + html[at:]).encode("utf-8")
