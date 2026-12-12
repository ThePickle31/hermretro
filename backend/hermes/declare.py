"""How a backend feature declares what it adds to Hermes, in its own rpcs.py (*_rpcs.py), tools.py, hooks.py and prompt.py.

Several features may hook the same Hermes hook: it is registered once, at its first declaration's place, and calls
every callback in feature order (``chain``), answering the first result that is not None.
"""

from __future__ import annotations

import importlib
import inspect
import sys
from collections.abc import Callable
from dataclasses import dataclass, field
from pathlib import Path

PARTS = ("rpcs", "tools", "hooks", "prompt")

_declared: dict[str, list[tuple]] = {}  # declaring module -> [(kind, ...)] for section/skills declarations


def _record(entry: tuple, depth: int = 2) -> None:
    module = sys._getframe(depth).f_globals.get("__name__", "?")
    _declared.setdefault(module, []).append(entry)


def rpc(name: str):
    """Decorates ``rpc_x(ctx)``, which returns the handler ``(params, **kwargs)``."""

    def mark(factory: Callable):
        factory._hermretro_rpc = name
        return factory

    return mark


def hook(name: str, *, needs_ctx: bool = False):
    """``needs_ctx``: the function is a factory given the plugin ctx."""

    def mark(function: Callable):
        hooks = list(getattr(function, "_hermretro_hooks", ()))
        entry = (name, needs_ctx)
        if entry not in hooks:
            hooks.append(entry)
            function._hermretro_hooks = tuple(hooks)
        module = sys._getframe(1).f_globals.get("__name__", "?")
        recorded = _declared.setdefault(module, [])
        item = ("hook", name, function, needs_ctx)
        if item not in recorded:
            recorded.append(item)
        return function

    return mark


def on_studio_start(function: Callable):
    """Callback run once when the plugin registers in the ``hermretro`` studio profile."""
    function._hermretro_studio_start = True
    return function


def section(name: str, text: str, **options) -> None:
    """Registered with ``ctx.register_system_prompt_section``."""
    _record(("section", name, text, options))


def skills(folder: Path) -> None:
    _record(("skills", Path(folder)))


@dataclass(frozen=True)
class Tool:
    """``handler(args, **kwargs)``, or ``make(ctx)`` returning the handler. ``step_words``: (while it runs, once it is
    done) for the Build page's step list; None hides the step."""

    schema: dict
    handler: Callable | None = None
    step_words: tuple[str, str] | None = None
    make: Callable | None = None
    emoji: str = "🎮"

    @property
    def name(self) -> str:
        return self.schema["name"]

    def handler_for(self, ctx) -> Callable:
        return self.make(ctx) if self.make is not None else self.handler


def chain(callbacks: list[Callable]) -> Callable:
    """Each callback gets the keyword arguments it accepts, as Hermes does for separate callbacks."""

    def call(callback, kwargs):
        try:
            parameters = inspect.signature(callback).parameters.values()
        except (TypeError, ValueError):
            return callback(**kwargs)
        if any(p.kind is p.VAR_KEYWORD for p in parameters):
            return callback(**kwargs)
        accepted = {p.name for p in parameters if p.kind in (p.KEYWORD_ONLY, p.POSITIONAL_OR_KEYWORD)}
        return callback(**{key: value for key, value in kwargs.items() if key in accepted})

    def chained(**kwargs):
        answer = None
        for callback in callbacks:
            result = call(callback, kwargs)
            if answer is None:
                answer = result
        return answer

    chained.callbacks = tuple(callbacks)
    return chained


@dataclass
class Declared:
    rpcs: list[tuple[str, Callable]] = field(default_factory=list)
    tools: list[Tool] = field(default_factory=list)
    skills: list[tuple[str, Path]] = field(default_factory=list)
    hooks: list[tuple[str, Callable, bool]] = field(default_factory=list)
    sections: list[tuple[str, str, dict]] = field(default_factory=list)
    studio_start: list[Callable] = field(default_factory=list)

    def hook_names(self) -> list[str]:
        return list(dict.fromkeys(name for name, _function, _needs_ctx in self.hooks))

    def hook(self, name: str, ctx=None) -> Callable:
        callbacks = [
            function(ctx) if needs_ctx else function
            for hook_name, function, needs_ctx in self.hooks
            if hook_name == name
        ]
        if not callbacks:
            raise KeyError(name)
        return callbacks[0] if len(callbacks) == 1 else chain(callbacks)


def _rpc_modules(feature_dir: Path) -> list[str]:
    """rpcs.py first, then any *_rpcs.py module inside the feature folder (including subpackages)."""
    modules: list[str] = []
    if (feature_dir / "rpcs.py").is_file():
        modules.append("rpcs")
    for path in sorted(feature_dir.rglob("*_rpcs.py")):
        rel = path.relative_to(feature_dir).with_suffix("")
        modules.append(".".join(rel.parts))
    return modules


def _collect_rpcs(module, found: Declared, seen: set[str]) -> None:
    for value in vars(module).values():
        rpc_name = getattr(value, "_hermretro_rpc", None)
        if isinstance(rpc_name, str) and rpc_name not in seen:
            seen.add(rpc_name)
            found.rpcs.append((rpc_name, value))


def _collect_hooks(module, found: Declared) -> None:
    seen: set[tuple[str, Callable, bool]] = set()
    for entry in _declared.get(module.__name__, []):
        if entry[0] == "hook":
            item = entry[1:]
            if item not in seen:
                seen.add(item)
                found.hooks.append(item)
    for value in vars(module).values():
        for hook_name, needs_ctx in getattr(value, "_hermretro_hooks", ()):
            item = (hook_name, value, needs_ctx)
            if item not in seen:
                seen.add(item)
                found.hooks.append(item)


def _collect_studio_start(module, found: Declared, seen: set[Callable]) -> None:
    for value in vars(module).values():
        if getattr(value, "_hermretro_studio_start", False) and value not in seen:
            seen.add(value)
            found.studio_start.append(value)


def collect(package: str, features: list[str]) -> Declared:
    """``package`` is the backend package as imported (``backend`` or ``<plugin>.backend``)."""
    found = Declared()
    seen_rpcs: set[str] = set()
    seen_starts: set[Callable] = set()
    root = Path(importlib.import_module(package).__file__).parent
    for feature in features:
        feature_dir = root / feature
        for rpc_mod in _rpc_modules(feature_dir):
            module = importlib.import_module(f"{package}.{feature}.{rpc_mod}")
            _collect_rpcs(module, found, seen_rpcs)
            _collect_studio_start(module, found, seen_starts)
        for part in ("tools", "hooks", "prompt"):
            if not (feature_dir / f"{part}.py").is_file():
                continue
            module = importlib.import_module(f"{package}.{feature}.{part}")
            if part == "hooks":
                _collect_hooks(module, found)
            _collect_studio_start(module, found, seen_starts)
            for entry in _declared.get(module.__name__, []):
                kind = entry[0]
                if kind == "section":
                    found.sections.append(entry[1:])
                elif kind == "skills":
                    found.skills += (
                        [
                            (child.name, child / "SKILL.md")
                            for child in sorted(entry[1].iterdir())
                            if child.is_dir() and (child / "SKILL.md").is_file()
                        ]
                        if entry[1].is_dir()
                        else []
                    )
            if part == "tools":
                declared = getattr(module, "TOOLS", ())
                found.tools += list(declared() if callable(declared) else declared)
    return found
