"""Markdown anchor links land on a real heading slug (GitHub's rule).

Checks ``[x](#anchor)`` and ``[x](other.md#anchor)`` in Markdown and explicit repository paths
ending in a heading slug in source. Quoted prose does not define links.
"""

import re
import unittest
from pathlib import Path

from tests.repo.markdown import split_code_spans, without_fences
from tests.repo.test_layout import files

ROOT = Path(__file__).resolve().parents[2]
SKIPPED = ("engine/", "tools/npm/", "desktop/", "player/")  # vendored or generated
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$", re.M)
ANCHOR_LINK = re.compile(r"\]\(([^()\s]*?)#([^()\s]+)\)")
SOURCE_LINK = re.compile(r"(?<![\w./-])([\w.-][\w./-]*\.md)#([\w-]+)")
EMPHASIS_UNDERSCORE = re.compile(r"(?<![^\W_])_+|_+(?![^\W_])")  # a run of _ not inside a word


def heading_text(raw: str) -> str:
    """The heading as rendered: a link's text, emphasis markers dropped, a code span's text kept literally
    (underscores included, as in an identifier)."""
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", raw)
    parts = []
    for piece, code in split_code_spans(text):
        parts.append(piece if code else EMPHASIS_UNDERSCORE.sub("", piece.replace("*", "")))
    return "".join(parts).strip()


def headings(text: str) -> list[str]:
    return [heading_text(found) for found in HEADING.findall(without_fences(text))]


def slugs(text: str) -> set[str]:
    """GitHub's anchors: lower case, punctuation dropped, spaces to hyphens, a -N suffix for a repeat."""
    seen: dict[str, int] = {}
    result = set()
    for heading in headings(text):
        slug = re.sub(r"[^\w\- ]", "", heading.lower()).replace(" ", "-")
        count = seen.get(slug, 0)
        seen[slug] = count + 1
        result.add(slug if not count else f"{slug}-{count}")
    return result


def broken(text: str, source: str, read, tracked: set[str]) -> list[str]:
    found = []
    if source.endswith(".md"):
        for target, anchor in ANCHOR_LINK.findall(without_fences(text)):
            if target.startswith(("http://", "https://")):
                continue
            path = (Path(source).parent / target).as_posix() if target else source
            path = Path(path).as_posix()
            normalised = "/".join(_normalise(path.split("/")))
            if normalised not in tracked:
                continue  # a missing file is another test's concern
            if anchor not in slugs(read(normalised)):
                found.append(f"{source}: #{anchor} is not a heading of {normalised}")
    else:
        for target, anchor in SOURCE_LINK.findall(text):
            if target in tracked and anchor not in slugs(read(target)):
                found.append(f"{source}: #{anchor} is not a heading of {target}")
    return found


def _normalise(parts: list[str]) -> list[str]:
    out: list[str] = []
    for part in parts:
        if part == "..":
            out = out[:-1]
        elif part not in ("", "."):
            out.append(part)
    return out


class DocLinks(unittest.TestCase):
    def test_every_pointer_lands_on_a_heading(self):
        tracked = set(files())

        def read(name: str) -> str:
            return (ROOT / name).read_text(encoding="utf-8")

        found = []
        for name in sorted(tracked):
            if (
                name.endswith((".md", ".py", ".js", ".jsx", ".mjs"))
                and not name.startswith(SKIPPED)
                and (ROOT / name).is_file()
            ):
                found += broken(read(name), name, read, tracked)
        self.assertEqual(
            found,
            [],
            "\n  ".join(["", *found])
            + "\nFIX: point at the heading as it is now written (or add the heading); for an anchor, the heading's "
            "slug: lower case, punctuation dropped, spaces to hyphens",
        )

    def test_the_rule_catches_a_renamed_heading(self):
        docs = {"README.md": "# Tool\n## Install\nFor development, link it.\n", "docs/A.md": "## Mine `x`\n"}
        tracked = set(docs) | {".github/CONTRIBUTING.md"}

        def check(text: str, source: str = ".github/CONTRIBUTING.md") -> list[str]:
            return broken(text, source, docs.__getitem__, tracked)

        self.assertEqual(len(check("[here](../README.md#develop)")), 1)
        self.assertEqual(check("[here](../README.md#install) [mine](../docs/A.md#mine-x)"), [])
        self.assertEqual(check("// docs/A.md#mine-x", "page/flags.js"), [])
        self.assertEqual(len(check("# docs/A.md#missing", "backend/test.py")), 1)
        self.assertEqual(len(check("[top](#nowhere)", "docs/A.md")), 1)

    def test_anchors_keep_underscores(self):
        """GitHub keeps underscores (in code spans and identifiers) in a heading's anchor and its text."""
        docs = {"docs/C.md": "### `asset_info` RPC\n### `studio_profile` — no params\n## *Bold* and __strong__\n"}
        tracked = set(docs) | {"docs/B.md"}

        def check(text: str) -> list[str]:
            return broken(text, "docs/B.md", docs.__getitem__, tracked)

        self.assertEqual(
            check("[a](C.md#asset_info-rpc) [s](C.md#studio_profile--no-params) [b](C.md#bold-and-strong)"), []
        )
        self.assertEqual(len(check("[a](C.md#assetinfo-rpc)")), 1)

    def test_a_code_span_drops_one_padding_space_and_an_escaped_backtick_opens_none(self):
        self.assertEqual(headings("# `` `x` `` tips\n"), ["`x` tips"])
        self.assertEqual(headings("# ``a`b`` and `c` d\n"), ["a`b and c d"])
        self.assertEqual(headings("# A \\`not_code\\` b\n"), ["A \\`not_code\\` b"])
