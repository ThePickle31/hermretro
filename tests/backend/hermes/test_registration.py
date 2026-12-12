"""The plugin's tools, skills, hooks and prompt exist only in the hermretro profile; the page's RPCs answer
in every profile the plugin is on (the profile it was installed into sets the studio profile up)."""

import hashlib
import importlib.util
import json
import os
import re
import sys
import unittest
from pathlib import Path
from unittest import mock

from tests.support import fake_profile_config, isolated_home

ROOT = Path(__file__).resolve().parents[3]
DECLARED_TOOLS = re.findall(r"^  - (chromatic_\w+)$", (ROOT / "plugin.yaml").read_text(encoding="utf-8"), re.M)


def load_plugin():
    spec = importlib.util.spec_from_file_location(
        "hermretro_registration", ROOT / "__init__.py", submodule_search_locations=[str(ROOT)]
    )
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


def plugin_module(plugin, dotted: str):
    return importlib.import_module(f"{plugin.__name__}.{dotted}")


def plugin_storage(plugin, base: Path):
    """Patch the loaded copy's view of Hermes storage into ``base`` (its profile home): tests.support's isolated_home
    patches the repository's own host module, not this copy's. Use it around every register()."""
    host_mod = plugin_module(plugin, "backend.hermes.host")
    return mock.patch.object(host_mod, "data_dir", lambda: base / "plugin-data" / "hermretro")


MEMORY_OFF = {"memory": {"memory_enabled": False, "user_profile_enabled": False}}


class Recorder:
    """A fake plugin ctx: ``calls``, the names registered by kind, and ``given``, what each call handed Hermes."""

    def __init__(self, profile):
        self.profile_name = profile
        self.calls = {"tool": [], "skill": [], "rpc": [], "hook": [], "section": []}
        self.given = {kind: [] for kind in self.calls}

    def get_config(self, _key, default=None):
        return default

    def _note(self, kind, name, detail):
        self.calls[kind].append(name)
        self.given[kind].append((name, detail))

    def register_tool(self, name, toolset=None, emoji=None, handler=None, **_kwargs):
        self._note("tool", name, handler)

    def register_skill(self, name, path, *, description=""):
        self._note("skill", name, (Path(path), description))

    def register_rpc(self, name, handler):
        self._note("rpc", name, handler)

    def register_hook(self, name, handler):
        self._note("hook", name, handler)

    def register_system_prompt_section(self, name, text, **options):
        self._note("section", name, (text, options))


class Registration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.plugin = load_plugin()

    def setUp(self):
        self.profile_home = isolated_home(self).base / "profile"
        patch = plugin_storage(self.plugin, self.profile_home)
        patch.start()
        self.addCleanup(patch.stop)
        # Registering never writes a config through a Hermes these tests may run beside.
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        patch = mock.patch.object(studio.hermes_api, "write_profile_config_key")
        patch.start()
        self.addCleanup(patch.stop)

    def recorded(self, profile, env=None):
        ctx = Recorder(profile)
        clean = {k: v for k, v in os.environ.items() if k != "HERMRETRO_EVERY_PROFILE"}
        with mock.patch.dict(os.environ, {**clean, **(env or {})}, clear=True):
            self.plugin.register(ctx)
        return ctx

    def register(self, profile, env=None):
        return self.recorded(profile, env).calls

    def test_the_studio_profile_gets_everything(self):
        calls = self.register("hermretro")
        self.assertEqual(len(calls["tool"]), len(DECLARED_TOOLS))
        self.assertIn("chromatic_present_game", calls["tool"])
        self.assertEqual(
            len(calls["skill"]), len([p for p in (ROOT / "skills").iterdir() if (p / "SKILL.md").is_file()])
        )
        # Collection (one name, every callback chained in order) is tested by tests/backend/hermes/test_declare.py.
        self.assertEqual(calls["section"], ["hermretro.guide"])
        self.assertIn("status", calls["rpc"])

    def test_what_hermes_runs_is_usable(self):
        """Hermes stores each handler and calls it later, resolves skill_view by the registered name, runs every hook
        entry it was given, and drops a prompt section longer than its max_chars: each must hold at registration."""
        given = self.recorded("hermretro").given
        for kind in ("tool", "rpc", "hook"):
            broken = [name for name, handler in given[kind] if not callable(handler)]
            self.assertEqual(broken, [], f"{kind}s registered without a callable handler")
        hooks = [name for name, _ in given["hook"]]
        self.assertEqual(sorted(hooks), sorted(set(hooks)), "a hook registered twice runs twice")
        shipped = {
            path.name: path / "SKILL.md" for path in (ROOT / "skills").iterdir() if (path / "SKILL.md").is_file()
        }
        index = plugin_module(self.plugin, "backend.hermes.prompt").SKILL_DESCRIPTIONS
        self.assertEqual(set(index), set(shipped))
        self.assertEqual({name: path for name, (path, _) in given["skill"]}, shipped)
        for name, (path, description) in given["skill"]:
            with self.subTest(skill=name):
                self.assertTrue(description.strip())
                self.assertLessEqual(len(description), 60)  # default Hermes index limit
                head = path.read_text().split("\n---\n", 1)[0]
                self.assertIn(f"\ndescription: {json.dumps(description, ensure_ascii=False)}\n", head + "\n")
        for name, (text, options) in given["section"]:
            self.assertLessEqual(len(text), options["max_chars"], f"{name}: Hermes skips a section over max_chars")
            named = set(re.findall(r"hermretro:([\w-]+)", text))
            self.assertTrue(named, f"{name} names the skills to load")
            self.assertLessEqual(named, set(shipped), f"{name} names skills that are not registered")

    def test_any_other_profile_gets_the_page_rpcs_and_nothing_an_agent_sees(self):
        studio = self.register("hermretro")
        for profile in ("default", "work", "custom", None):
            calls = self.register(profile)
            self.assertEqual(calls["rpc"], studio["rpc"], profile)
            self.assertEqual(
                (calls["tool"], calls["skill"], calls["hook"], calls["section"]), ([], [], [], []), profile
            )

    def test_the_studio_profile_gets_this_releases_soul_in_place_of_an_older_one(self):
        soul = self.profile_home / "SOUL.md"
        older = b"the SOUL an earlier release shipped"
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        with mock.patch.object(studio, "OLDER_SOULS", frozenset({hashlib.sha256(older).hexdigest()})):
            soul.write_bytes(older)
            self.register("default")
            self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
            self.assertEqual(soul.read_bytes(), older, "only the hermretro profile's own SOUL, even when opted in")
            self.register("hermretro")
            self.assertEqual(soul.read_bytes(), studio.SOUL_FILE.read_bytes())
            soul.write_text("edited by the user")
            self.register("hermretro")
            self.assertEqual(soul.read_text(), "edited by the user")

    def configure(self, config: dict) -> None:
        (self.profile_home / "config.yaml").write_text(json.dumps(config))

    def config(self) -> dict:
        return json.loads((self.profile_home / "config.yaml").read_text())

    def test_the_studio_profile_gets_this_releases_compaction_cap_in_place_of_an_older_one(self):
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        written = fake_profile_config(self, api=studio.hermes_api)
        self.configure({"compression": {"threshold_tokens": 200000}, **MEMORY_OFF})
        self.register("default")
        self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(written, [], "only the hermretro profile's own config, even when opted in")
        self.register("hermretro")
        self.assertEqual(self.config(), {"compression": {"threshold_tokens": studio.COMPACT_AT_TOKENS}, **MEMORY_OFF})
        self.configure({"compression": {"threshold_tokens": None}, **MEMORY_OFF})  # the user's: the ratio alone decides
        self.register("hermretro")
        self.assertEqual(written, [("compression.threshold_tokens", studio.COMPACT_AT_TOKENS)])
        with mock.patch.object(studio.hermes_api, "read_profile_config", side_effect=ImportError("no Hermes")):
            self.assertEqual(len(self.register("hermretro")["tool"]), len(DECLARED_TOOLS))

    def test_the_studio_profile_gets_this_releases_disabled_toolsets_in_place_of_an_older_one(self):
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        older = ["tts", "connections", "computer_use", "cronjob"]
        (self.profile_home / studio.MARKER).parent.mkdir(parents=True, exist_ok=True)
        (self.profile_home / studio.MARKER).write_text(json.dumps({"made_by": "hermretro"}))
        written = fake_profile_config(self, api=studio.hermes_api)
        self.configure({"compression": {"threshold_tokens": None}, "agent": {"disabled_toolsets": older}, **MEMORY_OFF})
        self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(written, [], "only the hermretro profile's own config, even when opted in")
        self.register("hermretro")
        self.assertEqual(written, [("agent.disabled_toolsets", list(studio.DISABLED_TOOLSETS))])
        self.configure({"compression": {"threshold_tokens": None}, "agent": {"disabled_toolsets": older}, **MEMORY_OFF})
        self.register("hermretro")
        self.assertEqual(self.config()["agent"]["disabled_toolsets"], older, "once: the user took code_execution off")

    def test_the_studio_profile_gets_hermes_memory_turned_off(self):
        studio = plugin_module(self.plugin, "backend.setup.profile.studio_profile")
        written = fake_profile_config(self, api=studio.hermes_api)
        self.configure({"compression": {"threshold_tokens": None}})
        self.register("default")
        self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(written, [], "only the hermretro profile's own config, even when opted in")
        self.register("hermretro")
        self.assertEqual(self.config(), {"compression": {"threshold_tokens": None}, **MEMORY_OFF})
        self.register("hermretro")
        self.assertEqual(written, [("memory.memory_enabled", False), ("memory.user_profile_enabled", False)], "once")

    def test_registration_goes_on_when_hermes_storage_cannot_be_asked(self):
        def no_storage():
            raise ImportError("no plugins.plugin_storage")

        with mock.patch.object(plugin_module(self.plugin, "backend.hermes.host"), "data_dir", no_storage):
            calls = self.register("hermretro")
        self.assertEqual(len(calls["tool"]), len(DECLARED_TOOLS))

    def test_plugin_development_can_opt_every_profile_in(self):
        calls = self.register("studio-dev", {"HERMRETRO_EVERY_PROFILE": "1"})
        self.assertEqual(len(calls["tool"]), len(DECLARED_TOOLS))
