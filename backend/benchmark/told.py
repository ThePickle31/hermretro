"""What a run's chat is sent: its batch's prompt, a blank line and ``ON_ITS_OWN``; a C batch's runs then what a New
Game chat is told while Custom games is on."""

from __future__ import annotations

from .. import catalog
from ..hermes.workflow import KIND_RULES, ON_ITS_OWN
from ..runs import kinds


def kind_context(kind: str) -> str:
    """Nothing for a GB Studio run: it is told what a run was told before kinds."""
    return (
        ""
        if kind == "gbstudio"
        else f"Create its project with {catalog.bindings.NEW_PROJECT[kind]}. {KIND_RULES[kind]}"
    )


def sent(batch: dict) -> str:
    told = " ".join(filter(None, (ON_ITS_OWN, kind_context(kinds.made_in(batch)))))
    return batch["prompt"]["text"].rstrip() + "\n\n" + told
