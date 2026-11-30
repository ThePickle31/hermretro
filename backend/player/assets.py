"""Content-addressed player assets and mutable files with HTTP validators."""

import hashlib
import os
import re
import stat
from pathlib import Path

IMMUTABLE = "private, max-age=31536000, immutable"
REVALIDATE = "private, no-cache"
ASSET_VERSION_PARAM = "hermretro_asset_sha256"
MAX_ASSET_BYTES = 8 * 1024 * 1024  # Larger files stay on the server's streaming route.
MAX_FRAME_ASSETS = 64
ANNOTATION_FILE = re.compile(r"[a-z0-9-]+\.js(?:\.map)?")
ANNOTATION_VERSION = re.compile(r"v-([a-f0-9]{64})/(.+)")
WEB_ASSET = re.compile(r"(?:js|css)/(?:[\w-]+/)*[\w.-]+\.(?:js|css)", re.ASCII)
WEB_ASSET_ATTRIBUTE = re.compile(
    r"(<(?:script|link)\b[^>]*?\s(?:src|href)\s*=\s*)([\"'])((?:\./)?(?:js|css)/[\w./-]+)\2", re.I | re.ASCII
)


def digest(body: bytes) -> str:
    return hashlib.sha256(body).hexdigest()


def read_asset(path: Path, limit: int | None = None) -> bytes | None:
    """Read the same bytes that will be validated and sent, with a bound on per-request memory."""
    # O_NONBLOCK lets a FIFO be identified and refused before the reader waits for a writer.
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    try:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode):
            raise OSError("Player asset is not a regular file")
        size = info.st_size
        if size > (MAX_ASSET_BYTES if limit is None else limit):
            return None
        with os.fdopen(fd, "rb", closefd=False) as stream:
            body = stream.read(size + 1)
    finally:
        os.close(fd)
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

    versions: dict[str, str | None] = {}
    remaining = MAX_ASSET_BYTES

    def version(match: re.Match) -> str:
        nonlocal remaining
        attr, quote, url = match.groups()
        rel = url.removeprefix("./")
        if rel not in versions:
            if not remaining or len(versions) >= MAX_FRAME_ASSETS:
                return match[0]
            versions[rel] = None
            target = export_file(web, rel) if WEB_ASSET.fullmatch(rel) else None
            if target is not None:
                try:
                    body = read_asset(target, remaining)
                except OSError:
                    body = None
                if body is not None:
                    remaining -= len(body)
                    versions[rel] = digest(body)
        sha = versions[rel]
        return f"{attr}{quote}{url}?{ASSET_VERSION_PARAM}={sha}{quote}" if sha else match[0]

    return WEB_ASSET_ATTRIBUTE.sub(version, html)


def annotation_bytes(path: Path) -> bytes | None:
    try:
        return read_asset(path)
    except OSError:
        return None


def annotation_snapshot(directory: Path, colors: bytes | None) -> tuple[str, dict[str, bytes]]:
    """Give the module graph one version so its relative imports keep their own stable URLs."""
    files = {"device-colors.js": colors} if colors is not None else {}
    for path in sorted(directory.iterdir()):
        if path.name == "device-colors.js" or not ANNOTATION_FILE.fullmatch(path.name):
            continue
        body = annotation_bytes(path)
        if body is not None:
            files[path.name] = body
    fingerprint = "\n".join(f"{name} {digest(body)}" for name, body in files.items()).encode()
    return digest(fingerprint), files
