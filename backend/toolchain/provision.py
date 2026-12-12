"""Install the platform CLI independently of worker runtimes, behind explicit acceptance of ModRetro's terms.

The receipt and five pinned files are published as one directory. A worker holds that installation's lease
until its server exits. The engine checks the files itself before each vendor command.
"""

from __future__ import annotations

import fcntl
import hashlib
import io
import json
import os
import platform
import shutil
import stat
import subprocess
import tarfile
import tempfile
import time
import urllib.request
from contextlib import contextmanager
from functools import lru_cache
from pathlib import Path

from ..system import engine_check, engine_tree, host as host_os, node_discovery, paths
from . import copy_lease

CLI_DIR = "third-party/chromatic-cli"
REGISTRY_PREFIX = "https://registry.npmjs.org/@modretro/"
VENDOR_TERMS_URL = "https://modretro.com/eula"
_RUST_TARGETS = {
    "linux-x64-gnu": "x86_64-unknown-linux-gnu",
    "linux-arm64-gnu": "aarch64-unknown-linux-gnu",
    "darwin-arm64": "aarch64-apple-darwin",
    "darwin-x64": "x86_64-apple-darwin",
    "win32-x64": "x86_64-pc-windows-msvc",
    "win32-arm64": "aarch64-pc-windows-msvc",
}

_RESOLVE = """
import { resolveChromaticRuntime } from %(runtime)s;
const found = resolveChromaticRuntime({ cliDir: process.argv[1] });
process.stdout.write(JSON.stringify({ version: found.version, platform: found.platform, executable: found.executable }));
"""


class ProvisionError(RuntimeError):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def _node_platform(node_path: str | None = None) -> tuple[str, str] | None:
    """(platform, arch) as the Node.js that runs the engine reports them. The engine picks the CLI it accepts
    from its own ``process.platform``/``process.arch``, so a download must match Node, not this Python
    (they differ when one of them runs under Rosetta). node_path: the Node a worker runs with, else the one found."""
    node_path = node_path or node_discovery.find_node().get("path")
    if not node_path:
        return None
    try:
        return _platform_of(node_path, os.stat(node_path).st_mtime_ns)
    except OSError:
        return None


@lru_cache(maxsize=8)
def _platform_of(node: str, _stamp: int) -> tuple[str, str] | None:
    """Asked once per Node executable (and again if it is replaced): the page polls status every few seconds."""
    try:
        out = subprocess.run(
            [node, "-p", "process.platform + ' ' + process.arch"], capture_output=True, text=True, timeout=10
        ).stdout.split()
    except (OSError, subprocess.SubprocessError):
        return None
    return (out[0], out[1]) if len(out) == 2 else None


def host_target(node_path: str | None = None) -> dict:
    system, machine = platform.system(), platform.machine().lower()
    reported = _node_platform(node_path)
    node_system, node_arch = reported if reported else (host_os.system_name(), host_os.native_arch())
    arch = {"x64": "x64", "arm64": "arm64"}.get(node_arch)
    name = {"linux": "linux", "darwin": "darwin"}.get(node_system)
    if not arch or not name:
        return {"target": None, "reason": f"ModRetro publishes no Chromatic CLI for {system} {machine}."}
    if name == "linux":
        lib, version = platform.libc_ver()
        parts = tuple(int(p) for p in version.split(".")[:2]) if version.replace(".", "").isdigit() else ()
        if lib != "glibc" or parts < (2, 39):
            return {
                "target": None,
                "reason": "ModRetro's Chromatic CLI needs GNU/Linux with glibc 2.39 or newer "
                f"(found {lib or 'unknown libc'} {version}).",
            }
        return {"target": f"linux-{arch}-gnu", "reason": None}
    return {"target": f"{name}-{arch}", "reason": None}


def _pins(target: str) -> dict:
    raw = (paths.ENGINE_ROOT / CLI_DIR / "PROVENANCE.json").read_bytes()
    if hashlib.sha256(raw).hexdigest() != _common_files()["PROVENANCE.json"]:
        raise ProvisionError("PIN_INVALID", "The CLI provenance does not match the loaded engine.")
    record = json.loads(raw)
    files = [f for f in record["files"] if f["target"] == _RUST_TARGETS[target]]
    executable = next(f for f in files if f["kind"] == "executable")
    notice = next(f for f in files if f["kind"] == "notice")
    package = next(p for p in record["source"]["packages"] if p["name"] == executable["package"])
    if not package["url"].startswith(REGISTRY_PREFIX) or package["version"] != record["version"]:
        raise ProvisionError("PIN_INVALID", "The engine's provenance record names an unexpected download source.")
    return {"version": record["version"], "package": package, "executable": executable, "notice": notice}


def _common_files() -> dict[str, str]:
    expected = {e["path"]: e["sha256"] for e in engine_check.loaded_entries()}
    return {name: expected[f"{CLI_DIR}/{name}"] for name in ("NOTICE.md", "PROVENANCE.json", "SBOM.json")}


def cli_root(target: str, pins: dict) -> Path:
    return paths.cli_installation(target, pins["package"]["sha256"])


def read_receipt(root: Path) -> dict:
    try:
        path = root / "receipt.json"
        if path.is_symlink() or not path.is_file():
            return {}
        receipt = json.loads(path.read_text())
        return receipt if isinstance(receipt, dict) else {}
    except (OSError, ValueError):
        return {}


def verified_cli(target: str, pins: dict) -> bool:
    root = cli_root(target, pins)
    if root.is_symlink() or not root.is_dir():
        return False
    receipt = read_receipt(root)
    if (
        receipt.get("schema") != 2
        or receipt.get("target") != target
        or receipt.get("cli_version") != pins["version"]
        or receipt.get("archive_sha256") != pins["package"]["sha256"]
        or receipt.get("executable") != pins["executable"]["path"]
        or receipt.get("vendor_terms") != VENDOR_TERMS_URL
        or receipt.get("vendor_terms_accepted") is not True
    ):
        return False
    try:
        return not _cli_problems(root / CLI_DIR, pins)
    except OSError:
        return False


def _cli_problems(folder: Path, pins: dict) -> list[str]:
    if folder.is_symlink() or folder.parent.is_symlink():
        return ["the CLI directory is a link"]
    expected = _common_files()
    for kind in ("executable", "notice"):
        expected[pins[kind]["path"]] = pins[kind]["sha256"]
    # Match the engine resolver's native-file checks before exposing the installation to a worker.
    for path in (folder, *folder.rglob("*")):
        info = path.lstat()
        name = path.relative_to(folder).as_posix()
        if info.st_uid != os.getuid() or info.st_mode & 0o022:
            return [f"unexpected access to {name}"]
        if stat.S_ISDIR(info.st_mode):
            if path != folder and not any(member.startswith(name + "/") for member in expected):
                return [f"unexpected directory {name}"]
            continue
        mode = 0o755 if name == pins["executable"]["path"] else 0o644
        if name not in expected or not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_mode & 0o777 != mode:
            return [f"unexpected CLI member {name}"]
    return engine_tree.compare_tree(folder, expected, engine_folder=False)


@contextmanager
def lock(*, wait: bool = False):
    """One setup at a time changes the download folder: an install, a refresh, a pruning or emptying it."""
    paths.DEPS_ROOT.mkdir(mode=0o755, parents=True, exist_ok=True)
    with open(paths.DEPS_ROOT / ".provision.lock", "a+") as handle:
        try:
            fcntl.flock(handle, fcntl.LOCK_EX | (0 if wait else fcntl.LOCK_NB))
        except OSError:
            raise ProvisionError("BUSY", "Another hermretro setup is running. Wait for it to finish.")
        yield


def _download(package: dict, opener=urllib.request.urlopen) -> bytes:
    limit = int(package["bytes"])
    request = urllib.request.Request(package["url"], headers={"User-Agent": f"hermretro/{paths.PLUGIN_VERSION}"})
    try:
        with opener(request, timeout=120) as response:
            data = response.read(limit + 1)
    except OSError as error:
        raise ProvisionError("DOWNLOAD_FAILED", f"Could not download {package['name']} from the npm registry: {error}")
    if len(data) != limit or hashlib.sha256(data).hexdigest() != package["sha256"]:
        raise ProvisionError(
            "CHECKSUM_MISMATCH",
            f"{package['name']} {package['version']} from the npm registry does not "
            "match the pinned size and SHA-256. Nothing was installed.",
        )
    return data


def _member(archive: tarfile.TarFile, name: str, pin: dict) -> bytes:
    try:
        info = archive.getmember(name)
    except KeyError:
        raise ProvisionError("ARCHIVE_UNEXPECTED", f"The vendor package has no {name}.")
    if not info.isreg() or info.size != int(pin["bytes"]):
        raise ProvisionError("ARCHIVE_UNEXPECTED", f"Unexpected type or size for {name} in the vendor package.")
    data = archive.extractfile(info).read()
    if hashlib.sha256(data).hexdigest() != pin["sha256"]:
        raise ProvisionError("CHECKSUM_MISMATCH", f"{name} in the vendor package does not match its pinned SHA-256.")
    return data


def _node(script: str, *args: str, cwd: Path, node_path: str | None = None) -> dict:
    found = node_discovery.find_node()
    node_path = node_path or (found["path"] if found["ok"] else None)
    if not node_path:
        raise ProvisionError("NODE_REQUIRED", f"Node.js {found['required']} or newer is required.")
    env = {
        key: os.environ[key]
        for key in ("PATH", "HOME", "LANG", "USER", "LOGNAME", "TMPDIR", *host_os.NETWORK_ENV)
        if key in os.environ
    }
    try:
        done = subprocess.run(
            [node_path, "--input-type=module", "-e", script, *args],
            cwd=str(cwd),
            env=env,
            capture_output=True,
            text=True,
            timeout=120,
        )
    except subprocess.TimeoutExpired:
        raise ProvisionError("ENGINE_REFUSED", "The engine's own check did not finish in two minutes.") from None
    if done.returncode != 0:
        raise ProvisionError(
            "ENGINE_REFUSED",
            (done.stderr or done.stdout).strip().splitlines()[-1][:400]
            if (done.stderr or done.stdout).strip()
            else "The engine's own check failed.",
        )
    return json.loads(done.stdout)


def _tighten(root: Path) -> None:
    """The engine refuses group- or world-writable files and directories for an unpacked vendor CLI."""
    for current, directories, files in os.walk(root):
        for name in [*directories, *files]:
            target = Path(current) / name
            mode = stat.S_IMODE(target.lstat().st_mode)
            if mode & 0o022:
                os.chmod(target, mode & ~0o022)
    os.chmod(root, stat.S_IMODE(root.lstat().st_mode) & ~0o022)


def install_device_cli(accept_vendor_terms: bool, opener=urllib.request.urlopen) -> dict:
    """Touches no device."""
    if accept_vendor_terms is not True:
        raise ProvisionError(
            "TERMS_NOT_ACCEPTED",
            "ModRetro's Chromatic CLI is proprietary software downloaded from ModRetro. Install it "
            f"only after the user agrees to ModRetro's terms ({VENDOR_TERMS_URL}).",
        )
    host = host_target()
    if host["target"] is None:
        raise ProvisionError("UNSUPPORTED_HOST", host["reason"])
    target = host["target"]
    require_loaded_engine()  # first, and before the download: a gateway an engine change left stale says so at once
    _require_bundled_engine()
    pins = _pins(target)
    with lock():  # held to the end: nothing removes or replaces the copy before its runtime has accepted it
        if verified_cli(target, pins):
            try:
                return _installed(target, pins)
            except ProvisionError as error:
                if error.code != "ENGINE_REFUSED":
                    raise
        archive_bytes = _download(pins["package"], opener)
        with tarfile.open(fileobj=io.BytesIO(archive_bytes), mode="r:gz") as archive:
            executable = _member(archive, "package/" + pins["executable"]["path"].split("/", 1)[1], pins["executable"])
            notice = _member(archive, "package/" + pins["notice"]["path"].split("/", 1)[1], pins["notice"])
        _prepare(target, pins, executable, notice, installed_at=_now())
        return _installed(target, pins)


def _resolve(root: Path, node_path: str | None = None) -> dict:
    # This module uses only Node builtins. Pin the bytes Node imports even during a plugin update.
    script = "scripts/chromatic-runtime.mjs"
    data = (paths.ENGINE_ROOT / script).read_bytes()
    if hashlib.sha256(data).hexdigest() != next(
        e["sha256"] for e in engine_check.loaded_entries() if e["path"] == script
    ):
        raise ProvisionError("ENGINE_NOT_VERIFIED", "The engine's CLI resolver changed during installation.")
    with tempfile.TemporaryDirectory(prefix="resolver-", dir=paths.DEPS_ROOT) as folder:
        runtime = Path(folder) / "chromatic-runtime.mjs"
        runtime.write_bytes(data)
        return _node(
            _RESOLVE % {"runtime": json.dumps(runtime.as_uri())}, str(root / CLI_DIR), cwd=root, node_path=node_path
        )


def _installed(target: str, pins: dict) -> dict:
    require_loaded_engine()
    if not verified_cli(target, pins):
        raise ProvisionError("VERIFY_FAILED", "The installed device CLI did not verify.")
    root = cli_root(target, pins)
    resolved = _resolve(root)
    return {
        "installed": True,
        "target": target,
        "cli_version": resolved["version"],
        "executable": resolved["executable"],
        "executable_sha256": pins["executable"]["sha256"],
        "downloaded_from": pins["package"]["url"],
        "engine_root": str(paths.ENGINE_ROOT),
        "receipt": str(root / "receipt.json"),
    }


def _now() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())


def _require_bundled_engine() -> None:
    bundled = engine_check.check_bundled_engine()
    if not bundled["verified"]:
        raise ProvisionError(
            "ENGINE_NOT_VERIFIED", "The bundled engine does not match its manifest: " + bundled["detail"]
        )


ENGINE_CHANGED = "hermretro's engine changed after Hermes started. Restart Hermes, then try again."


IN_USE = "A game is running from hermretro's engine copy. Close the chats that are running games, then try again."


def require_loaded_engine() -> None:
    if paths.engine_identity() != paths.ENGINE_IDENTITY:
        raise ProvisionError("ENGINE_CHANGED", ENGINE_CHANGED)


def publish(stage: Path, destination: Path) -> None:
    """Publish under the provision lock. No live worker may see its files replaced during a repair."""
    with copy_lease.unused(destination) as unused:
        if not unused:
            raise ProvisionError("IN_USE", IN_USE)
        previous = stage.parent / "previous"
        if destination.exists() or destination.is_symlink():
            os.replace(destination, previous)
        try:
            os.replace(stage, destination)
        except BaseException:
            if previous.exists() or previous.is_symlink():
                os.replace(previous, destination)
            raise


def _prepare(
    target: str, pins: dict, executable: bytes, notice: bytes, node_path: str | None = None, **dates: str | None
) -> None:
    """The caller holds the provision lock. Neither the worker runtime nor an earlier install is edited."""
    require_loaded_engine()
    _require_bundled_engine()
    with tempfile.TemporaryDirectory(prefix="cli.staging-", dir=paths.DEPS_ROOT) as folder:
        stage = Path(folder) / "installation"
        vendor = stage / CLI_DIR
        vendor.mkdir(parents=True)
        for name in _common_files():
            shutil.copyfile(paths.ENGINE_ROOT / CLI_DIR / name, vendor / name)
            (vendor / name).chmod(0o644)
        for pin, data in ((pins["executable"], executable), (pins["notice"], notice)):
            destination = vendor / pin["path"]
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_bytes(data)
            destination.chmod(int(pin["mode"], 8))
        paths.write_json_atomic(
            stage / "receipt.json",
            {
                "schema": 2,
                "target": target,
                "cli_version": pins["version"],
                "package": pins["package"]["name"],
                "url": pins["package"]["url"],
                "archive_sha256": pins["package"]["sha256"],
                "executable": pins["executable"]["path"],
                "vendor_terms": VENDOR_TERMS_URL,
                "vendor_terms_accepted": True,
                **{key: value for key, value in dates.items() if value},
            },
        )
        _tighten(stage)
        problems = _cli_problems(vendor, pins)
        if problems:
            raise ProvisionError("VERIFY_FAILED", engine_tree.describe_problems(problems))
        _resolve(stage, node_path)
        require_loaded_engine()
        publish(stage, cli_root(target, pins))


if __name__ == "__main__":
    # Read-only on purpose: installing goes through the chromatic_studio_device_cli tool, which
    # asks the person for approval. Imported here only, so importing provision never imports prepared_copies.
    from .prepared_copies import summary

    print(json.dumps(summary(), indent=2))
