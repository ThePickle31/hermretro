"""The benchmark (behind the ``benchmark`` flag): the Benchmark page's saved prompts and remembered setup, kept in
``<hermretro home>/benchmark/`` (store.py) and read and changed through its RPCs (rpcs.py).

Front door: nothing is exported.
"""

__all__: list[str] = []

EVENTS: dict[str, str] = {}
