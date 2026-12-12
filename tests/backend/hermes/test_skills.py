import json
import re
import unittest
from pathlib import Path

from backend.features import FEATURES
from backend.hermes import declare
from tests.acceptance.studio import schema_problem

ROOT = Path(__file__).resolve().parents[3]
SKILLS = ROOT / "skills"

# Mentions of Codex that deliberately name ModRetro's Codex product or keep a real path/URL.
CODEX_ALLOWED = (
    re.compile(r"https://github\.com/OpenAI-Partners/ModRetro-Chromatic-Plugin-for-Codex/\S*"),
    re.compile(r"ModRetro's Codex plugin"),
    re.compile(r"~/\.codex-gb-studio/chromatic"),
)


def markdown_files():
    return sorted(SKILLS.rglob("*.md"))


def plugin_tools() -> set[str]:
    text = (ROOT / "plugin.yaml").read_text()
    block = text.split("provides_tools:", 1)[1]
    return set(re.findall(r"^\s+-\s+(chromatic_\w+)\s*$", block, re.M))


def engine_tools(plugin: set[str]) -> set[str]:
    own = {"chromatic_studio_device_cli", "chromatic_present_game", "chromatic_game_info", "chromatic_build_report"}
    return {name[len("chromatic_") :] for name in plugin - own}


def fenced(lines):
    inside = False
    for line in lines:
        if line.lstrip().startswith("```"):
            inside = not inside
            yield line, True
        else:
            yield line, inside


def slug(heading: str) -> str:
    text = re.sub(r"[`*_]|\[([^\]]*)\]\([^)]*\)", lambda m: m.group(1) or "", heading.strip().lower())
    return re.sub(r"[^\w\- ]", "", text).replace(" ", "-")


def anchors(path: Path) -> set[str]:
    found, counts = set(), {}
    for line, inside in fenced(path.read_text().splitlines()):
        m = None if inside else re.match(r"#{1,6} (.+)$", line)
        if m:
            base = slug(m.group(1))
            n = counts.get(base, 0)
            counts[base] = n + 1
            found.add(base if n == 0 else f"{base}-{n}")
    return found


class SkillsTest(unittest.TestCase):
    def test_discovery_and_entry_pages(self):
        # Keep detail in references, loaded by job. Registration checks the indexed descriptions.
        entries = {p.parent.name: p for p in SKILLS.glob("*/SKILL.md")}
        self.assertTrue(entries)
        names = {f"hermretro:{key}" for key in entries}
        for name, path in entries.items():
            with self.subTest(skill=name):
                text = path.read_text()
                head, end, _ = text.partition("\n---\n")
                self.assertTrue(head.startswith("---\n") and end)
                self.assertIn(f"\nname: {name}\n", head + "\n")
                self.assertLessEqual(len(text.split()), 800)
                related = re.search(r"^ +related_skills: \[([^\]]+)\]$", head, re.M)
                self.assertIsNotNone(related)
                for skill in related[1].split(","):
                    self.assertIn(skill.strip(), names)

    def test_every_chromatic_tool_named_exists(self):
        tools = plugin_tools()
        self.assertTrue(tools)  # the full set is checked against registration by test_lockstep
        for path in markdown_files():
            for name in re.findall(r"\bchromatic_[a-z0-9_]*[a-z0-9]\b", path.read_text()):
                if name == "chromatic_emulator":  # the `chromatic_emulator_*` family
                    continue
                self.assertIn(name, tools, f"{path.relative_to(ROOT)} names unknown tool {name}")

    def test_no_bare_engine_tool_calls(self):
        names = engine_tools(plugin_tools())
        multi = {n for n in names if "_" in n}
        single = names - multi
        problems = []
        for path in markdown_files():
            for number, (line, inside) in enumerate(fenced(path.read_text().splitlines()), 1):
                where = f"{path.relative_to(ROOT)}:{number}"
                if inside:
                    m = re.match(r"\s*([a-z][a-z0-9_]*)( \{|$)", line)
                    if m and m.group(1) in names:
                        problems.append(where)
                    continue
                for span in re.findall(r"`([^`]+)`", line):
                    m = re.match(r"([a-z][a-z0-9_]*)(.*)$", span)
                    if not m:
                        continue
                    name, rest = m.groups()
                    if (
                        (name in multi and (rest == "" or rest[0] in " .'"))
                        or (name in single and rest.startswith(" {"))
                        or (name.endswith("_") and rest == "*" and not name.startswith("chromatic_"))
                    ):
                        problems.append(f"{where} `{span}`")
        self.assertEqual(problems, [])

    def test_no_codex_host_wording(self):
        problems = []
        for path in SKILLS.rglob("*"):
            if not path.is_file() or path.suffix not in (".md", ".mjs"):
                continue
            for number, line in enumerate(path.read_text().splitlines(), 1):
                for allowed in CODEX_ALLOWED:
                    line = allowed.sub("", line)
                if re.search(r"codex", line, re.I) and not (path.suffix == ".mjs" and "imagegen" in line):
                    problems.append(f"{path.relative_to(ROOT)}:{number}: {line.strip()[:80]}")
        self.assertEqual(problems, [])
        for path in markdown_files():
            self.assertNotIn("built-in browser", path.read_text(), path)
            self.assertNotIn("modretro-chromatic-", path.read_text(), path)

    def test_recording_is_asked_only_for_the_runs_that_need_it(self):
        # recording:{} always boots fresh and every attempt counts against the recordings folder's quota.
        for path in markdown_files():
            self.assertNotRegex(path.read_text(), r"(?i)\b(start|record|play) every run\b", path)
        page = (SKILLS / "game-development" / "references" / "emulator-playtesting.md").read_text()
        self.assertIn("Record (`recording:{}`) only the runs that need it", page)
        self.assertIn("will save checkpoints in", page)

    def test_relative_links_resolve_and_every_page_is_reachable(self):
        problems = []
        links = {path: set() for path in markdown_files()}
        for path in links:
            for line, inside in fenced(path.read_text().splitlines()):
                if inside:
                    continue
                for target in re.findall(r"\]\(([^)\s]+)\)", line):
                    if re.match(r"[a-z][a-z0-9+.-]*:", target):
                        continue
                    file_part, _, anchor = target.partition("#")
                    resolved = (path.parent / file_part).resolve() if file_part else path
                    where = f"{path.relative_to(ROOT)} -> {target}"
                    if not resolved.is_file() or SKILLS.resolve() not in resolved.parents:
                        problems.append(where)
                    elif resolved.suffix == ".md":
                        links[path].add(resolved)
                        if anchor and anchor not in anchors(resolved):
                            problems.append(where + " (anchor)")
        self.assertEqual(problems, [])

        # Even a pair of pages linking to one another needs a route from an entry page.
        pending = list(SKILLS.glob("*/SKILL.md"))
        seen = set()
        while pending:
            page = pending.pop()
            if page not in seen:
                seen.add(page)
                pending.extend(links[page])
        self.assertEqual(sorted(path.relative_to(SKILLS) for path in links.keys() - seen), [])


class UploadingSkillTest(unittest.TestCase):
    """The publishing skill keeps its name and the owner's steps in their order."""

    SKILL = SKILLS / "hermretro-game-uploading" / "SKILL.md"

    def test_its_description_distinguishes_local_export_and_github(self):
        head = self.SKILL.read_text().split("\n---\n", 1)[0]
        self.assertIn("\nname: hermretro-game-uploading\n", head)
        self.assertIn('description: "Export locally or publish a game to GitHub."', head.splitlines())

    def test_its_steps_go_in_order_and_never_push_by_hand(self):
        text = self.SKILL.read_text()
        steps = re.findall(r"^(\d)\. \*\*(.+?)\*\*", text, re.M)
        self.assertEqual([number for number, _ in steps], [str(n) for n in range(1, 9)])
        order = ['{"action":"preview"', '{"action":"check"}', "Share → GitHub", "Draft a one-line changelog",
                 "MEDIA:<card.coverPath>", "Ask the user to confirm", "approved push itself",
                 "returned `review` key", "public link"]  # fmt: skip
        found = [text.index(part) for part in order]
        self.assertEqual(found, sorted(found))
        for command in ("git push", "gh repo create", "gh auth login"):
            self.assertNotIn(command, text)
        self.assertIn("never run a repository command", text.lower().replace("\n", " "))


class ToolGuideTest(unittest.TestCase):
    """The game-development skill is the agent's guide to every tool: a new tool cannot ship without its card."""

    GUIDE = SKILLS / "game-development"

    def cards(self) -> dict[str, list[tuple[str, str]]]:
        """Each tool's cards: the page each is on and its body, up to the next heading."""
        found: dict[str, list[tuple[str, str]]] = {}
        for page in sorted((self.GUIDE / "references" / "tools").glob("*.md")):
            for name, body in re.findall(r"^## `(chromatic_\w+)`$\n(.*?)(?=^#|\Z)", page.read_text(), re.M | re.S):
                found.setdefault(name, []).append((page.name, body))
        return found

    def test_every_tool_has_exactly_one_card(self):
        cards = self.cards()
        self.assertEqual(sorted(plugin_tools() - set(cards)), [], "a tool with no card")
        self.assertEqual(sorted(set(cards) - plugin_tools()), [], "a card for a tool that does not exist")
        self.assertEqual(
            {name: len(found) for name, found in cards.items() if len(found) > 1}, {}, "a tool with two cards"
        )
        self.assertEqual(
            sorted(
                name
                for name, found in cards.items()
                for _, body in found
                if not re.search(rf"^- \*\*Example:\*\* `{name} ", body, re.M)
            ),
            [],
            "a card with no body or no example call",
        )

    def test_authoring_entry_calls_match_the_registered_parameters(self):
        schemas = {tool.name: tool.schema["parameters"] for tool in declare.collect("backend", FEATURES).tools}
        calls = re.findall(r"`(chromatic_\w+) (\{[^`]*\})`", (self.GUIDE / "SKILL.md").read_text())
        self.assertIn("chromatic_project_create", [name for name, _ in calls])
        for name, example in calls:
            self.assertIsNone(schema_problem(schemas[name], json.loads(example), name))

    def test_example_validation_checks_lengths_counts_and_values_in_maps(self):
        for schema, bad in (
            ({"minLength": 1}, ""),
            ({"maxLength": 1}, "ab"),
            ({"minItems": 3}, ["red", "blue"]),
            ({"maxItems": 1}, [1, 2]),
            ({"additionalProperties": {"type": "string"}}, {"A": 2}),
            ({"maxProperties": 8}, {str(i): i for i in range(9)}),
            ({"propertyNames": {"pattern": "^[A-Z]+$"}}, {"topdown": "hero"}),
        ):
            with self.subTest(schema=schema):
                self.assertIsNotNone(schema_problem(schema, bad, "example"))

    def test_each_tool_card_example_matches_its_schema(self):
        schemas = {tool.name: tool.schema["parameters"] for tool in declare.collect("backend", FEATURES).tools}
        for name, cards in self.cards().items():
            for page, body in cards:
                examples = re.findall(rf"^- \*\*Example:\*\* `{name} (.+?)`", body, re.M)
                self.assertTrue(examples, name)
                for example in examples:
                    with self.subTest(page=page, tool=name, example=example):
                        schema = {**schemas[name], "additionalProperties": False}
                        # Stand in only for the ids and digests these calls must take from an earlier result.
                        args = json.loads(example)
                        for field, length in (("expectedRevision", 64), ("expectedSha256", 64), ("sessionId", 32)):
                            if re.fullmatch(r"<[^>]+>", str(args.get(field))):
                                args[field] = "a" * length
                        self.assertIsNone(schema_problem(schema, args, name))

    def test_the_map_lists_every_tool_beside_the_page_with_its_card(self):
        self.assertIn("](references/tool-map.md)", (self.GUIDE / "SKILL.md").read_text())
        rows = re.findall(
            r"^\| [^|]+ \| (.+) \| \[[^]]+\]\(tools/([\w-]+\.md)\) \|$",
            (self.GUIDE / "references" / "tool-map.md").read_text(),
            re.M,
        )
        listed = [(name, page) for tools, page in rows for name in re.findall(r"`(chromatic_\w+)`", tools)]
        pages = {name: {page for page, _ in found} for name, found in self.cards().items()}
        self.assertEqual(sorted(plugin_tools() - {name for name, _ in listed}), [], "a tool missing from the map")
        self.assertEqual([(name, page) for name, page in listed if page not in pages.get(name, set())], [])
