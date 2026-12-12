"""Front door: what other features may use. Setup owns the Setup page's RPCs, tools, hooks, studio profile,
and factory reset; shared stdlib toolchain primitives live in ``backend.toolchain``.
"""

__all__: list[str] = []

EVENTS: dict[str, str] = {}
