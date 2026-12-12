"""Registration is fast and offline. It starts no process, downloads nothing and touches no USB:
the broker and engine workers start lazily on the first tool call.
"""

from __future__ import annotations

# Linux and macOS only. Checked before the rest of the backend is imported (it uses POSIX-only modules), so
# Windows gets one plain sentence in `hermes plugins list` instead of an import error. backend.system.host is
# stdlib-only.
from .backend.system.host import unsupported_reason

_UNSUPPORTED = unsupported_reason()

if not _UNSUPPORTED:
    # backend.hermes first: importing it tells backend.system how to ask Hermes for its home.
    from .backend.hermes import contracts, declare, prompt
    from .backend.features import FEATURES
    from .backend.system import profiles


def register(ctx):
    if _UNSUPPORTED:
        raise RuntimeError(_UNSUPPORTED)
    declared = declare.collect(f"{__name__}.backend", FEATURES)
    # The page's RPCs answer in every profile the plugin is on: the profile it was installed into sets up
    # the hermretro profile and the shared library. Everything an agent sees (tools, skills, hooks, the
    # prompt section) exists only in the hermretro profile.
    for name, factory in declared.rpcs:
        ctx.register_rpc(name, factory(ctx))
    profile = ctx.profile_name
    if profiles.is_studio(profile):
        _register_agent(ctx, declared)
    if profile == profiles.STUDIO_PROFILE:  # never another profile, even one opted in for development
        for start in declared.studio_start:
            start()


def _register_agent(ctx, declared):
    for tool in declared.tools:
        ctx.register_tool(
            name=tool.name,
            toolset=contracts.TOOLSET,
            schema=tool.schema,
            handler=tool.handler_for(ctx),
            emoji=tool.emoji,
        )
    for name, path in declared.skills:
        ctx.register_skill(name, path, description=prompt.SKILL_DESCRIPTIONS.get(name, ""))
    for name in declared.hook_names():
        ctx.register_hook(name, declared.hook(name, ctx))
    for name, text, options in declared.sections:
        ctx.register_system_prompt_section(name, text, **options)
