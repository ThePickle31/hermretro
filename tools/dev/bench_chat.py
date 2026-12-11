"""How each chat of a bench run starts: the command, the prompt file it is sent and the folder it starts in."""

from __future__ import annotations

import subprocess
from pathlib import Path

from backend.benchmark.told import kind_context

REASONING = "high"
# The studio profile's working folder when its terminal.cwd names none (backend/setup/studio_profile.py): a studio chat
# starts there, so Hermes reads no project's guide into its system prompt, as it would in a checkout.
WORKSPACE = "workspace"


def command(prompt: Path, profile: str) -> list[str]:
    return ["hermes", "-p", profile, "chat", "--query-file", str(prompt), "--oneshot", "-Q", "--reasoning", REASONING]


def query(prompt: Path, kind: str, folder: Path) -> Path:
    """A game made in C is told so after its prompt, as a benchmark batch's run is; a GB Studio game's prompt goes as
    written."""
    told = kind_context(kind)
    if not told:
        return prompt
    sent = folder / prompt.name
    sent.write_text(prompt.read_text(encoding="utf-8").rstrip() + "\n\n" + told + "\n", encoding="utf-8")
    return sent


def workspace(profile: str, home: Path, checkout: Path | None) -> tuple[Path, str | None]:
    """Never inside the checkout, whose guide Hermes would put in every chat's system prompt."""
    asked = subprocess.run(
        ["hermes", "-p", profile, "config", "get", "terminal.cwd"], capture_output=True, text=True, check=False
    )
    configured = Path(asked.stdout.strip()).expanduser() if asked.returncode == 0 and asked.stdout.strip() else None
    fallback = home / WORKSPACE
    if configured is None or not configured.is_absolute():
        return fallback, f"terminal.cwd is not set, so the chats start in {fallback}"
    if not configured.is_dir():
        return fallback, f"terminal.cwd {configured} is not a folder, so the chats start in {fallback}"
    if checkout and (
        configured.resolve().is_relative_to(checkout.resolve())
        or repository(configured) in {repository(checkout)} - {None}
    ):
        return (
            fallback,
            f"terminal.cwd {configured} is inside a checkout of hermretro, so the chats start in {fallback}",
        )
    return configured, None


def repository(folder: Path) -> Path | None:
    asked = subprocess.run(
        ["git", "-C", str(folder), "rev-parse", "--path-format=absolute", "--git-common-dir"],
        capture_output=True,
        text=True,
        check=False,
    )
    return Path(asked.stdout.strip()).resolve() if asked.returncode == 0 and asked.stdout.strip() else None
