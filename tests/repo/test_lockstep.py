"""Names that must agree between the backend, the page and the manifest. A failure says which to edit.

Backend features declare what they add in their own folder (backend/hermes/declare.py); registration, counts and
order follow from those declarations. What is left to keep in step by hand:

Declare plugin tools in a feature's tools.py and in plugin.yaml. The page generates tool-words.js from
Tool.step_words, and rpc-names.js from rpcs.py and *_rpcs.py anywhere in each feature.
Adding a hook: @hook(...) in backend/<feature>/hooks.py; a hook name no feature used before also goes under
provides_hooks in plugin.yaml.
Adding a feature flag with a switch (2 places): its line in page/app/flags.js with `setting: true`, and a
`flag_<name>` bool with `default: false` in plugin.yaml's config_schema.
Tool and skill counts elsewhere in the tests are derived, not typed.
"""

import importlib.util
import json
import re
import tempfile
import unittest
from pathlib import Path

from backend.features import FEATURES
from backend.hermes import declare, tools as hermes_tools
from backend.system import flags, paths
from tests.backend.hermes.test_registration import Recorder, load_plugin, plugin_storage
from tests.support import home_isolation

ROOT = Path(__file__).resolve().parents[2]
# The ModRetro release the engine started from (the tag engine-upstream-1.0.34).
MODRETRO_RELEASE = "1.0.34"
# Hermes's own tools that the Build page names in its step list (not plugin tools).
HERMES_TOOLS_WITH_WORDS = {
    "browser_exec",
    "clarify",
    "delegate_task",
    "desktop_preview",
    "execute_code",
    "image_generate",
    "memory",
    "patch",
    "read_file",
    "search_files",
    "session_search",
    "skill_manage",
    "skill_view",
    "skills_list",
    "terminal",
    "todo",
    "tool_call",
    "tool_describe",
    "tool_search",
    "vision_analyze",
    "web_extract",
    "web_search",
    "write_file",
}


def collect():
    return declare.collect("backend", FEATURES)


def set_literal(source: str, name: str) -> set[str]:
    match = re.search(rf"{name} = new Set\(\[([^\]]*)\]\)", source)
    assert match, f"{name} not found in step-words.js"
    return set(re.findall(r"'(\w+)'", match.group(1)))


def read(rel: str) -> str:
    return (ROOT / rel).read_text(encoding="utf-8")


def manifest_list(manifest: str, key: str) -> list[str]:
    """Every item of a top-level list in plugin.yaml, which writes each as `  - name`: an item in any other form
    fails here instead of being skipped by a pattern that only matches the usual one."""
    found = re.search(rf"^{key}:\n", manifest, re.M)
    if not found:
        raise AssertionError(f"plugin.yaml has no {key} list")
    items = []
    for line in manifest[found.end() :].splitlines():
        if line and not line.startswith(" "):
            break
        if line.strip():
            if not re.fullmatch(r"  - \w+", line):
                raise AssertionError(f"plugin.yaml {key}: {line.strip()!r} is not a plain `  - name` item")
            items.append(line[4:])
    return items


def page_flags(source: str) -> dict[str, bool]:
    """Each flag in page/app/flags.js and whether it has a switch, from its one line
    `  name: { hides: '...', setting: true|false },`: a line in any other form fails here instead of being skipped."""
    found = re.search(r"^export const FLAGS = Object\.freeze\(\{\n(.*?)^\}\)", source, re.M | re.S)
    if not found:
        raise AssertionError("page/app/flags.js has no `export const FLAGS = Object.freeze({` ... `})`")
    listed = {}
    for line in found.group(1).splitlines():
        if line.strip():
            match = re.fullmatch(r"  ([a-z][a-z0-9_]*): \{ hides: '[^']+', setting: (true|false) \},?", line)
            if not match:
                raise AssertionError(
                    f"page/app/flags.js: {line.strip()!r} is not `  name: {{ hides: '...', setting: true|false }},`"
                )
            listed[match[1]] = match[2] == "true"
    return listed


class LockStep(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        ctx = Recorder("hermretro")
        plugin = load_plugin()
        with home_isolation() as isolated, plugin_storage(plugin, isolated.base / "profile"):
            plugin.register(ctx)
        cls.calls = ctx.calls
        cls.tools = set(ctx.calls["tool"])
        cls.rpcs = set(ctx.calls["rpc"])

    def test_the_page_rpc_names_are_generated_from_the_backend_and_current(self):
        spec = importlib.util.spec_from_file_location("rpc_names", ROOT / "tools" / "bundle" / "rpc_names.py")
        generator = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(generator)
        declared = generator.declared()
        self.assertEqual(
            {name for name, _file in declared},
            self.rpcs,
            "@rpc declarations differ from what the plugin registers",
        )
        self.assertEqual(
            read("page/app/rpc-names.js"),
            generator.render(declared),
            "page/app/rpc-names.js is stale\nFIX: " + generator.FIX,
        )

    def test_nested_rpc_sources_and_duplicate_names(self):
        spec = importlib.util.spec_from_file_location("rpc_names", ROOT / "tools" / "bundle" / "rpc_names.py")
        generator = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(generator)
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            folder = root / "backend" / "setup" / "feature"
            folder.mkdir(parents=True)
            code = '@rpc("nested")\ndef handler(ctx): pass\n'
            (folder / "rpcs.py").write_text(code)
            (folder / "notrpcs.py").write_text(code)
            self.assertEqual(generator.declared(root), [("nested", "backend/setup/feature/rpcs.py")])
            for name in ("nested", "Nested", "names"):
                with self.subTest(name=name):
                    (folder / "other_rpcs.py").write_text(code.replace("nested", name))
                    with self.assertRaisesRegex(SystemExit, f"RPC_{name.upper()} already exported"):
                        generator.declared(root)

    def test_the_manifest_declares_exactly_the_tools_and_hooks_registered(self):
        manifest = read("plugin.yaml")
        # Every entry, whatever its form: an unregistered one in the list must fail as much as a missing one.
        listed = manifest_list(manifest, "provides_tools")
        self.assertEqual(set(listed), self.tools, "plugin.yaml provides_tools")
        engine = [tool.name for tool in hermes_tools.TOOLS()]
        # plugin-owned tools first, then the engine's in pinned order: the registration order Hermes sees.
        self.assertEqual(listed[-len(engine) :], engine, "plugin.yaml's tail is not the engine's pinned order")
        self.assertEqual(len(set(listed)), len(listed), "plugin.yaml names a tool twice")
        self.assertEqual(
            set(manifest_list(manifest, "provides_hooks")), set(self.calls["hook"]), "plugin.yaml provides_hooks"
        )

    def test_a_manifest_entry_in_another_form_is_refused_not_skipped(self):
        for entry in ("- unregistered-tool", '- "unregistered_tool"', "-  spaced", "- name # a note"):
            with self.subTest(entry=entry), self.assertRaises(AssertionError) as caught:
                manifest_list(f"provides_tools:\n  - chromatic_a\n  {entry}\nnext: 1\n", "provides_tools")
            self.assertIn(entry, str(caught.exception))
        self.assertEqual(manifest_list("provides_tools:\n  - a\n\n  - b\nnext:\n  - c\n", "provides_tools"), ["a", "b"])

    def test_every_flag_with_a_switch_has_its_setting_and_every_setting_a_flag(self):
        manifest = read("plugin.yaml")
        listed = page_flags(read("page/app/flags.js"))
        self.assertEqual(
            set(flags.switches(manifest)),
            {name for name, setting in listed.items() if setting},
            "a flag_<name> in plugin.yaml's config_schema without `setting: true` in page/app/flags.js, or the other way"
            "\nFIX: give the flag both, or neither (page/app/flags.js says how)",
        )
        schema = flags.config_schema(manifest)
        for name in flags.switches(manifest):
            entry = schema[f"{flags.SETTING_PREFIX}{name}"]
            self.assertEqual(
                (entry.get("type"), entry.get("default")),
                ("bool", "false"),
                f"plugin.yaml {flags.SETTING_PREFIX}{name}\nFIX: a flag's switch is `type: bool` and `default: false`",
            )

    def test_a_flag_line_in_another_form_is_refused_not_skipped(self):
        frame = "export const FLAGS = Object.freeze({{\n{}\n}})\n"
        self.assertEqual(
            page_flags(frame.format("  a: { hides: 'A', setting: true },\n\n  b: { hides: 'B', setting: false }")),
            {"a": True, "b": False},
        )
        self.assertEqual(page_flags(frame.format("")), {})
        for entry in (
            "  a: { setting: true },",
            "  A: { hides: 'A', setting: true },",
            "  // a: { hides: 'A', setting: true },",
        ):
            with self.subTest(entry=entry), self.assertRaises(AssertionError) as caught:
                page_flags(frame.format(entry))
            self.assertIn(entry.strip(), str(caught.exception))

    def test_every_tool_has_step_words_and_every_step_word_names_a_real_tool(self):
        source = read("page/pages/build/transcript/step-words.js")
        table = source[source.index("const STEP_WORDS = {") :]
        words = set(re.findall(r"^  (\w+): ", table[: table.index("\n}\n")], re.M))
        hidden, build = set_literal(source, "HIDDEN_STEPS"), set_literal(source, "BUILD_STEPS")
        words.update(json.loads(read("page/app/tool-words.js").split("export const TOOL_WORDS = ")[1]))
        short = {name.removeprefix("chromatic_") for name in self.tools}
        self.assertEqual(short - words - hidden, set(), "tools the Build page has no words for (step-words.js)")
        self.assertEqual(
            (words | hidden | build) - short - HERMES_TOOLS_WITH_WORDS,
            set(),
            "step-words.js names tools that do not exist (renamed?)",
        )
        self.assertEqual(
            HERMES_TOOLS_WITH_WORDS - words - hidden - build, set(), "stale entries in HERMES_TOOLS_WITH_WORDS"
        )

    def test_plugin_tools_declare_the_step_words_the_page_shows(self):
        source = read("page/pages/build/transcript/step-words.js")
        table = source[source.index("const STEP_WORDS = {") :]
        generated = read("page/app/tool-words.js").split("export const TOOL_WORDS = ")[1]
        labels = json.loads(generated)
        engine_names = {tool.name for tool in hermes_tools.TOOLS()}
        expected = {
            tool.name.removeprefix("chromatic_"): list(tool.step_words) if tool.step_words else None
            for tool in collect().tools
            if tool.name not in engine_names
        }
        self.assertEqual(labels, expected)
        self.assertFalse(set(labels) & set(re.findall(r"^  (\w+): ", table[: table.index("\n}\n")], re.M)))
        self.assertIn("...TOOL_WORDS,", table)

    def test_every_tool_name_the_page_uses_exists(self):
        used = set()
        for path in (ROOT / "page").rglob("*"):
            if path.suffix not in {".js", ".jsx"}:
                continue
            used |= set(re.findall(r"chromatic_[a-z_]+", path.read_text(encoding="utf-8")))
        self.assertEqual(used - self.tools, set())

    def test_hermes_is_reached_only_through_hermes_api(self):
        hermes_modules = r"(hermes_cli|hermes_constants|hermes_state|plugins|tools|agent|gateway)\b"
        outside = []
        sqlite_outside = []
        for source in [*(ROOT / "backend").rglob("*.py"), ROOT / "__init__.py"]:
            is_api = source.parent == ROOT / "backend" / "hermes" and source.name in (
                "api.py",
                "api_chats.py",
                "api_images.py",
            )
            for number, line in enumerate(source.read_text(encoding="utf-8").splitlines(), 1):
                if not is_api and re.match(rf"\s*(from|import) {hermes_modules}", line):
                    outside.append(f"{source.relative_to(ROOT)}:{number}")
                if source != ROOT / "backend" / "hermes" / "api_chats.py" and re.match(
                    r"\s*(from|import) sqlite3\b", line
                ):
                    sqlite_outside.append(f"{source.relative_to(ROOT)}:{number}")
        self.assertEqual(
            outside,
            [],
            "import Hermes only in backend/hermes/api.py, api_chats.py or api_images.py (and list the name in USED)",
        )
        self.assertEqual(
            sqlite_outside,
            [],
            "read Hermes's state.db only through backend/hermes/api_chats.py",
        )

    def test_the_engine_has_one_name_and_no_version(self):
        package = json.loads(read("engine/package.json"))
        self.assertEqual(package["name"], "hermretro-engine")
        self.assertEqual(
            sorted(p.name for p in paths.ENGINE_PINS.iterdir()),
            ["manifest.json", "schema-reconcile.json", "tools.json"],
        )
        manifest = json.loads((paths.ENGINE_PINS / "manifest.json").read_text())
        self.assertEqual(manifest["package_name"], package["name"])
        server = json.loads(paths.PINNED_TOOLS.read_text())["initialize"]["serverInfo"]
        self.assertEqual(server, {"name": package["name"], "title": "hermretro engine"})
        runtime = json.loads(read("engine/scripts/runtime-package.json"))
        lock = json.loads(read("engine/scripts/runtime-package-lock.json"))
        self.assertEqual((runtime["name"], lock["name"], lock["packages"][""]["name"]), (package["name"],) * 3)
        self.assertNotIn("version", package | manifest | server | runtime | lock | lock["packages"][""])
        self.assertNotIn("package_version", manifest)

    def test_the_notices_name_the_release_the_engine_started_from(self):
        # ModRetro's 1.0.34 (the tag engine-upstream-1.0.34).
        notices = read("THIRD_PARTY_NOTICES.md")
        self.assertIn(f"## ModRetro Chromatic Plugin engine {MODRETRO_RELEASE}", notices)
        mentioned = set(re.findall(r"ModRetro's ([0-9]+\.[0-9]+\.[0-9]+)", notices))
        self.assertEqual(mentioned, {MODRETRO_RELEASE}, "engine versions named in THIRD_PARTY_NOTICES.md")
