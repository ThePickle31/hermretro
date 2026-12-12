"""How a backend feature declares what it adds to Hermes, in its own rpcs.py (*_rpcs.py), tools.py, hooks.py and prompt.py.

Several features may hook the same Hermes hook: it is registered once, at its first declaration's place, and calls
every callback in feature order (``chain``), answering the first result that is not None.
"""

from __future__ import annotations

import importlib
import inspect
from collections.abc import Callable
from dataclasses import dataclass, field
from pathlib import Path

from ..features import rpc_files


def rpc(name: str):
    """Decorates ``rpc_x(ctx)``, which returns the handler ``(params, **kwargs)``."""

    def mark(factory: Callable):
        factory._hermretro_rpc = name
        return factory

    return mark


def hook(name: str, *, needs_ctx: bool = False):
    """``needs_ctx``: the function is a factory given the plugin ctx."""

    def mark(function: Callable):
        function._hermretro_hook = (name, needs_ctx)
        return function

    return mark


def on_studio_start(function: Callable):
    """Callback run once when the plugin registers in the ``hermretro`` studio profile."""
    function._hermretro_studio_start = True
    return function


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


def _local_functions(module):
    for value in vars(module).values():
        if inspect.isfunction(value) and value.__module__ == module.__name__:
            yield value


def collect(package: str, features: list[str]) -> Declared:
    """Read declarations in feature order without retaining state across plugin loads."""
    found = Declared()
    names = set()
    root = Path(importlib.import_module(package).__file__).parent
    for feature in features:
        folder = root / feature
        prefix = f"{package}.{feature}"
        for source in rpc_files(folder):
            part = ".".join(source.relative_to(folder).with_suffix("").parts)
            module = importlib.import_module(f"{prefix}.{part}")
            for function in _local_functions(module):
                if getattr(function, "_hermretro_studio_start", False):
                    found.studio_start.append(function)
                name = getattr(function, "_hermretro_rpc", None)
                if name is not None:
                    if name in names:
                        raise ValueError(f"Duplicate RPC {name} in {module.__name__}")
                    names.add(name)
                    found.rpcs.append((name, function))
        if (folder / "tools.py").is_file():
            tools = importlib.import_module(f"{prefix}.tools").TOOLS
            found.tools.extend(tools() if callable(tools) else tools)
        if (folder / "hooks.py").is_file():
            module = importlib.import_module(f"{prefix}.hooks")
            found.hooks.extend(getattr(module, "HOOKS", ()))
            for function in _local_functions(module):
                if getattr(function, "_hermretro_studio_start", False):
                    found.studio_start.append(function)
                if hook_info := getattr(function, "_hermretro_hook", None):
                    name, needs_ctx = hook_info
                    found.hooks.append((name, function, needs_ctx))
        if (folder / "prompt.py").is_file():
            prompt = importlib.import_module(f"{prefix}.prompt")
            found.sections.extend(prompt.SECTIONS)
            for directory in prompt.SKILL_FOLDERS:
                if directory.is_dir():
                    found.skills.extend(
                        (child.name, child / "SKILL.md")
                        for child in sorted(directory.iterdir())
                        if (child / "SKILL.md").is_file()
                    )
    return found
