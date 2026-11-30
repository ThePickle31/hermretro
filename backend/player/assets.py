"""Content-addressed player assets and mutable files with HTTP validators."""

import hashlib
import os
import re
from pathlib import Path

IMMUTABLE = "private, max-age=31536000, immutable"
REVALIDATE = "private, no-cache"
ASSET_VERSION_PARAM = "hermretro_asset_sha256"
MAX_ASSET_BYTES = 8 * 1024 * 1024  # Larger files stay on the server's streaming route.
ANNOTATION_FILE = re.compile(r"[a-z0-9-]+\.js(?:\.map)?")
ANNOTATION_VERSION = re.compile(r"v-([a-f0-9]{64})/(.+)")
WEB_ASSET = re.compile(r"(?:js|css)/(?:[\w-]+/)*[\w.-]+\.(?:js|css)", re.ASCII)
WEB_ASSET_ATTRIBUTE = re.compile(
    r"(<(?:script|link)\b[^>]*?\s(?:src|href)\s*=\s*)([\"'])((?:\./)?(?:js|css)/[\w./-]+)\2", re.I | re.ASCII
)


def digest(body: bytes) -> str:
    return hashlib.sha256(body).hexdigest()


def read_asset(path: Path) -> bytes | None:
    """Read the same bytes that will be validated and sent, with a bound on per-request memory."""
    with path.open("rb") as stream:
        size = os.fstat(stream.fileno()).st_size
        if size > MAX_ASSET_BYTES:
            return None
        body = stream.read(size + 1)
    return body if len(body) == size else None


def export_file(web: Path, rel: str) -> Path | None:
    target = (web / rel).resolve()
    return (
        target
        if target.is_relative_to(web) and not any(part.startswith(".") for part in Path(rel).parts) and target.is_file()
        else None
    )


def version_web_assets(html: str, web: Path) -> str:
    """Give the export's local scripts and styles content-addressed URLs, preserving relative URLs within them."""
    web = web.resolve()

    def version(match: re.Match) -> str:
        attr, quote, url = match.groups()
        rel = url.removeprefix("./")
        target = export_file(web, rel) if WEB_ASSET.fullmatch(rel) else None
        if target is None:
            return match[0]
        try:
            body = read_asset(target)
        except OSError:
            return match[0]
        return match[0] if body is None else f"{attr}{quote}{url}?{ASSET_VERSION_PARAM}={digest(body)}{quote}"

    return WEB_ASSET_ATTRIBUTE.sub(version, html)


def annotation_snapshot(directory: Path, colors: bytes) -> tuple[str, dict[str, bytes]]:
    """Give the module graph one version so its relative imports keep their own stable URLs."""
    files = {"device-colors.js": colors}
    for path in sorted(directory.iterdir()):
        if ANNOTATION_FILE.fullmatch(path.name) and path.name not in files and path.is_file():
            files[path.name] = path.read_bytes()
    fingerprint = "\n".join(f"{name} {digest(body)}" for name, body in files.items()).encode()
    return digest(fingerprint), files
