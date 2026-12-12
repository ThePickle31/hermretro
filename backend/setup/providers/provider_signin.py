"""Run a supported browser sign-in in a private Hermes home. The caller commits only the fresh grant."""

from __future__ import annotations

import os
import subprocess
import tempfile
from pathlib import Path

from ...hermes import api
from ...toolchain import first_run_store as store
from . import provider_files

BROWSER = {"openrouter": ()}


def login(provider):
    if provider not in BROWSER:
        raise store.FirstRunError("NATIVE_SIGN_IN", "Sign in using Hermes Accounts for the HermRetro profile.")
    with tempfile.TemporaryDirectory(prefix="hermretro-sign-in-") as directory:
        scratch = Path(directory)
        # Forward desktop services needed to open the browser; runtime provider settings belong to the new home.
        env = {
            k: v
            for k, v in os.environ.items()
            if k
            in {
                "PATH",
                "HOME",
                "LANG",
                "LC_ALL",
                "DISPLAY",
                "WAYLAND_DISPLAY",
                "XDG_RUNTIME_DIR",
                "DBUS_SESSION_BUS_ADDRESS",
                "TMPDIR",
                "SYSTEMROOT",
                "__CF_USER_TEXT_ENCODING",
            }
        }
        env["HERMES_HOME"] = directory
        try:
            proc = subprocess.run(
                [*api.hermes_command(), "auth", "add", provider, "--type", "oauth", *BROWSER[provider]],
                cwd=directory,
                env=env,
                stdin=subprocess.DEVNULL,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=300,
                check=False,
            )
            entries = (provider_files.read(scratch)[2].get("credential_pool") or {}).get(provider, [])
            if proc.returncode == 0:
                for row in entries:
                    if row.get("access_token") and row.get("source") == "manual:openrouter_pkce":
                        return row["access_token"]
        except (OSError, ValueError, subprocess.TimeoutExpired):
            pass
    raise store.FirstRunError("SIGN_IN_INCOMPLETE", "Sign-in did not finish. Try again or skip this provider.")
