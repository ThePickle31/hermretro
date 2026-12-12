import functools
import hashlib
import json
from pathlib import Path

from backend.broker import leases
from backend.hermes import host as hermes_host
from backend.library import layout
from tests.backend.library.playtest_fakes import write_recording
from tests.support import make_library_game

FRAME = b"\x89PNG\r\n\x1a\nframe"
CHECKPOINT = "checkpoint-" + "ab" * 16


def identified_game(home, name="Lantern") -> Path:
    """A library game with the identity a game gets when hermretro first keeps it."""
    _identifier, root = make_library_game(home, name)
    layout.new_identity(root)
    hermes_host._registry().upsert(str(root))
    return root


def attempt(folder: Path, *, session="0123456789abcdef0123456789abcdef", **fields) -> Path:
    """A recorded attempt with everything the engine writes in one: its manifest and journal, a frame, a checkpoint
    and the package-protection markers."""
    write_recording(folder, session=session, **fields)
    (folder / "frames").mkdir()
    (folder / "frames" / f"{hashlib.sha256(FRAME).hexdigest()}.png").write_bytes(FRAME)
    (folder / "checkpoints" / CHECKPOINT).mkdir(parents=True)
    (folder / "checkpoints" / CHECKPOINT / "state.bin").write_bytes(b"state")
    (folder / "checkpoints" / CHECKPOINT / "checkpoint.json").write_text("{}")
    for marker in (".gitignore", ".npmignore"):
        (folder / marker).write_text("*\n")
    return folder


def archived(root: Path, original: Path, name="11111111-2222-3333-4444-555555555555") -> Path:
    """An archive whose mapping names ``original`` (restored there, or its reference folder)."""
    folder = root / "artifacts" / "recording-archives" / name
    folder.mkdir(parents=True)
    for marker in (".gitignore", ".npmignore"):
        (folder.parent / marker).write_text("*\n")
    (folder / "mapping.json").write_text(json.dumps({"schemaVersion": 1, "originalPath": str(original)}))
    return folder


def write_state(root: Path, **state) -> None:
    (root / layout.STATE_DIR / "playtest.json").write_text(json.dumps({"version": 1, **state}))


def lease_on(root: Path, pid: int, token="12345678-1234-1234-1234-123456789abc") -> Path:
    access = root / "artifacts" / ".recording-access"
    access.mkdir(parents=True, exist_ok=True)
    path = access / "lease.json"
    path.write_text(json.dumps({"schemaVersion": 1, "pid": pid, "token": token}) + "\n")
    path.chmod(0o600)
    return path


engine_lease = functools.partial(leases.exclusive, own_groups=set())
