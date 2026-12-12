"""The backend features, in registration order: one line each.

The plugin's ``__init__.register`` collects what each feature declares (rpcs.py, tools.py, hooks.py,
prompt.py; see backend/hermes/declare.py) in this order, and events (backend/system/events.py) load each
feature's listeners.py in this order. Adding a feature: make ``backend/<name>/`` (front door ``__init__.py``
with ``__all__`` and ``EVENTS``, README.md) and add its line here.
"""

from pathlib import Path

FEATURES = [
    "hermes",  # the engine tools, approval and subagent hooks, skills and the prompt section
    "toolchain",  # stdlib-only toolchain provisioning, prepared copies, install recovery, first-run store
    "setup",  # the Setup page: removal, the studio profile, ModRetro's CLI, factory reset
    "catalog",  # shared game records, project metadata and checks
    "library",  # games, the Build binding,  the plugin's game tools
    "assets",  # game images: kept versions, the asset viewer
    "history",  # build snapshots and restoring them
    "runs",  # isolated benchmark storage and chat policy
    "benchmark",  # the Benchmark page (behind its flag): saved prompts, the remembered setup and the batches
    "player",  # the loopback player server, captures and skins
    "broker",  # the broker process (no declarations; used through its front door)
]


def rpc_files(feature: Path) -> list[Path]:
    """The same ordered inputs for gateway registration and page generation."""
    return sorted(
        (path for path in feature.rglob("*rpcs.py") if path.name == "rpcs.py" or path.name.endswith("_rpcs.py")),
        key=lambda path: (path != feature / "rpcs.py", path),
    )
