"""Opt-in GitHub CLI installation and sign-in. Existing CLI configuration stays untouched."""

from __future__ import annotations

import hashlib
import os
import platform
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import threading
import urllib.request
import zipfile
from pathlib import Path

from ...system import node_discovery, paths

VERSION = "2.107.0"
# GitHub CLI release assets, pinned independently of the downloaded archive.
DIGESTS = {
    "linux_amd64": "3ff57ee1d323cf8ccb836f8fa4e59b9490aec0ebf596478e90f2ddd796bbb270",
    "linux_arm64": "2aa49071b5cc4665ae6f3af7d513f874fa9a648daf0aa4107f0630444ffbca1f",
    "macOS_amd64": "fdaeb8bc75e2af94ef5beb57723c9d7521e546070479dffa370f98de95f006be",
    "macOS_arm64": "91e143fc21df77ec3130b7e68711f71075dd6aae330296f25fc8819a2f574fbe",
}


def root():
    return paths.deps_root() / "github-cli"


def binary():
    return root() / VERSION / "gh"


def find_gh():
    existing = node_discovery.find_command("gh")
    if existing:
        return existing
    path = binary()
    return str(path) if path.is_file() and not path.is_symlink() and os.access(path, os.X_OK) else None


def git():
    path = node_discovery.find_command("git")
    if sys.platform == "darwin" and path == "/usr/bin/git":
        if subprocess.run(["/usr/bin/xcode-select", "-p"], capture_output=True, timeout=5).returncode:
            return None
    return path


def git_installer():
    if sys.platform == "darwin":
        return ["/usr/bin/xcode-select", "--install"]
    packagekit = shutil.which("pkcon")
    return [packagekit, "-y", "install", "git"] if packagekit else None


def install_git():
    command = git_installer()
    if not git() and (
        not command or subprocess.run(command, stdin=subprocess.DEVNULL, capture_output=True, timeout=240).returncode
    ):
        raise OSError("Install Git using the official guide, then check again.")


def install():
    if find_gh():
        return
    system = {"darwin": "macOS", "linux": "linux"}.get(sys.platform)
    machine = {"aarch64": "arm64", "arm64": "arm64", "x86_64": "amd64"}.get(platform.machine().lower())
    target = f"{system}_{machine}"
    if target not in DIGESTS:
        raise OSError("Use the GitHub CLI installation guide for this system.")
    stem = f"gh_{VERSION}_{target}"
    archive = stem + (".zip" if system == "macOS" else ".tar.gz")
    url = f"https://github.com/cli/cli/releases/download/v{VERSION}/{archive}"
    path = binary()
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=path.parent) as folder:
        package = Path(folder) / archive
        exe = Path(folder) / "gh"
        with urllib.request.urlopen(url, timeout=60) as response, package.open("xb") as out:
            data = response.read(64 * 1024 * 1024 + 1)
            if hashlib.sha256(data).hexdigest() != DIGESTS[target]:
                raise OSError("GitHub CLI download failed verification.")
            out.write(data)
        if system == "macOS":
            with zipfile.ZipFile(package) as bundle:
                exe.write_bytes(bundle.read("bin/gh" if "bin/gh" in bundle.namelist() else stem + "/bin/gh"))
        else:
            with tarfile.open(package) as compressed:
                item = compressed.extractfile(stem + "/bin/gh")
                if not item:
                    raise OSError("GitHub CLI is missing from the download.")
                with item:
                    exe.write_bytes(item.read())
        exe.chmod(0o700)
        os.replace(exe, path)


def config():
    return root() / "config"


class Login:
    """Only the official CLI handles the browser flow. Never forward its output to logs or chat."""

    def __init__(self):
        self.lock = threading.Lock()
        self.process = None
        self.user_code = None
        self.error = None

    def start(self, gh):
        with self.lock:
            if self.process:
                return
            root().mkdir(parents=True, exist_ok=True)
            temp = tempfile.TemporaryDirectory(dir=root())
            env = {k: v for k, v in os.environ.items() if k not in ("GH_TOKEN", "GITHUB_TOKEN")}
            env.update(GH_CONFIG_DIR=temp.name, GH_NO_UPDATE_NOTIFIER="1", NO_COLOR="1", GH_BROWSER="true")
            self.error = self.user_code = None
            self.process = subprocess.Popen(
                [gh, "auth", "login", "--hostname", "github.com", "--git-protocol", "https", "--web", "--skip-ssh-key"],
                env=env,
                stdin=subprocess.DEVNULL,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                errors="replace",
            )
            threading.Thread(target=self._finish, args=(self.process, temp), daemon=True).start()

    def _finish(self, process, temp):
        error = "Sign-in did not finish. Try again."
        try:
            with temp, process.stdout:
                for line in process.stdout:
                    match = re.search(r"one-time code:\s*([A-Z0-9]{4}-[A-Z0-9]{4})", line)
                    if match:
                        with self.lock:
                            self.user_code = match[1]
                if process.wait() == 0:
                    hosts = Path(temp.name) / "hosts.yml"
                    # gh can fall back to file storage. Never retain that configuration.
                    if b"oauth_token:" in hosts.read_bytes():
                        error = "Unlock your system keyring and sign in again."
                    else:
                        config().mkdir(mode=0o700, exist_ok=True)
                        os.replace(hosts, config() / "hosts.yml")
                        error = None
        except OSError:
            pass
        finally:
            with self.lock:
                self.process = self.user_code = None
                self.error = error

    def state(self, cancel=False):
        with self.lock:
            if cancel and self.process:
                self.process.terminate()
            return {"waiting": bool(self.process), "userCode": self.user_code, "error": self.error}


login = Login()
