"""A game's licence: the card's ``license`` and the ``LICENSE`` file hermretro writes from it. Standard library only.

The licences a game may name are the ones below: short enough to write in full, or ones whose text a game may name by
its address (the Creative Commons licences let a work give their URI instead of a copy). A game made here starts with
``DEFAULT``; an older game names none until its author chooses, and publishing waits for one
(``publish_ready.readiness``: ``NO_LICENSE``).
"""

from __future__ import annotations

import re
import time
from pathlib import Path

LICENSE_FILE = "LICENSE"
# The licence a new game starts with.
DEFAULT = "MIT"

_MIT = """MIT License

Copyright (c) {year} {holder}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
"""

_CREATIVE_COMMONS = """{title}
Copyright (c) {year} {holder}

This work is licensed under the Creative Commons {name} License ({short}).
To view a copy of this license, visit {url}
"""

_CC0 = """{title}

To the extent possible under law, {holder} has waived all copyright and related or
neighboring rights to {title}, under the Creative Commons CC0 1.0 Universal Public Domain
Dedication: {url}
"""

_RESERVED = """{title}
Copyright (c) {year} {holder}. All rights reserved.
"""

# The card's ``license`` value -> (the LICENSE text, its fields).
LICENSES = {
    "MIT": (_MIT, {}),
    "CC-BY-4.0": (
        _CREATIVE_COMMONS,
        {
            "name": "Attribution 4.0 International",
            "short": "CC BY 4.0",
            "url": "https://creativecommons.org/licenses/by/4.0/",
        },
    ),
    "CC-BY-SA-4.0": (
        _CREATIVE_COMMONS,
        {
            "name": "Attribution-ShareAlike 4.0 International",
            "short": "CC BY-SA 4.0",
            "url": "https://creativecommons.org/licenses/by-sa/4.0/",
        },
    ),
    "CC-BY-NC-4.0": (
        _CREATIVE_COMMONS,
        {
            "name": "Attribution-NonCommercial 4.0 International",
            "short": "CC BY-NC 4.0",
            "url": "https://creativecommons.org/licenses/by-nc/4.0/",
        },
    ),
    "CC0-1.0": (_CC0, {"url": "https://creativecommons.org/publicdomain/zero/1.0/"}),
    "All-Rights-Reserved": (_RESERVED, {}),
}


# The statement of a licence's text that names its holder: a line that is a copyright notice (``Copyright (c) <year>
# <holder>``, the sign ``(c)``, ``(C)``, ``©`` or none, a year, a range or a list of them, or none), and for CC0 its
# waiver (``To the extent possible under law, <holder> has waived``).
_COPYRIGHT = re.compile(r"copyright\b\s*(?:(?:\(c\)|©)\s*)*(?:\d{4}(?:\s*[-–,]\s*\d{4})*,?\s+)?(?P<holder>.*)", re.I)
_WAIVER = re.compile(r"to the extent possible under law,\s+(?P<holder>.+?)\s+has waived", re.I)
# What may close a copyright line after the holder: an email address, "All rights reserved", punctuation.
_AFTER_HOLDER = re.compile(r"(?:\s*<[^<>]*>)?(?:[\s.,;]*all rights reserved)?[\s.,;]*$", re.I)


def problem(value) -> str | None:
    """Why ``value`` is not a licence a game may name, or None."""
    if isinstance(value, str) and value in LICENSES:
        return None
    return "license must be one of: " + ", ".join(LICENSES) + "."


def chosen(card: dict) -> str | None:
    """The licence the card names, or None when it names none (or one that is not allowed)."""
    value = card.get("license")
    return value if isinstance(value, str) and value in LICENSES else None


def text(root: Path, card: dict) -> str | None:
    """The ``LICENSE`` file for the card's licence, or None when it names none. The holder is the card's ``author``,
    else the authors of the game; the year is when the game was made."""
    key = chosen(card)
    if key is None:
        return None
    template, fields = LICENSES[key]
    title = (
        card.get("title").strip() if isinstance(card.get("title"), str) and card["title"].strip() else Path(root).name
    )
    author = card.get("author")
    holder = author.strip() if isinstance(author, str) and author.strip() else f"the authors of {title}"
    return template.format(title=title, holder=holder, year=_year(card.get("createdAt")), **fields)


def agrees(written: str, key: str, holder: str) -> bool:
    """Whether a ``LICENSE`` someone wrote states the licence ``key`` and the copyright ``holder``: it names the licence
    (MIT's own name, a Creative Commons licence's short name or address, CC0, or all rights reserved), and the holder
    its statement names (``holders``: a copyright line, CC0's waiver) is ``holder``, letter case and spacing aside. A
    name found anywhere else in the text never counts."""
    if key not in LICENSES or not _plain(holder):
        return False
    _template, fields = LICENSES[key]
    marks = {"MIT": ["mit license"], "CC0-1.0": ["cc0"], "All-Rights-Reserved": ["all rights reserved"]}.get(
        key, [fields.get("short", "").lower(), fields.get("url", "").lower()]
    )
    text = " ".join(written.split()).lower()
    return _plain(holder) in holders(written, key) and any(mark and mark in text for mark in marks)


def holders(written: str, key: str) -> set[str]:
    """The holders a ``LICENSE`` text of the licence ``key`` names where that licence's own text does (``LICENSES``):
    CC0's waiver, every other's copyright lines; each without the year, an email address or "All rights reserved",
    letter case and spacing aside."""
    if key == "CC0-1.0":
        found = [match["holder"] for match in _WAIVER.finditer(" ".join(written.split()))]
    else:
        found = [match["holder"] for line in written.splitlines() if (match := _COPYRIGHT.match(line.strip()))]
    return {name for name in (_plain(_AFTER_HOLDER.sub("", holder)) for holder in found) if name}


def _plain(name: str) -> str:
    return " ".join(name.split()).casefold().rstrip(".")


def _year(created) -> int:
    """The year of the card's ``createdAt`` (seconds), or this year when it is not one."""
    if isinstance(created, (int, float)) and not isinstance(created, bool):
        try:
            return time.gmtime(created).tm_year
        except (OverflowError, OSError, ValueError):
            pass
    return time.gmtime().tm_year
