"""Send the prompt, unattended workflow and rules for the batch's project kind."""

from __future__ import annotations

from .. import catalog
from ..hermes.workflow import KIND_RULES, ON_ITS_OWN
from ..runs import kinds


def kind_context(kind: str) -> str:
    return f"Create its project with {catalog.bindings.NEW_PROJECT[kind]}. {KIND_RULES[kind]}"


def sent(batch: dict) -> str:
    return batch["prompt"]["text"].rstrip() + "\n\n" + ON_ITS_OWN + " " + kind_context(kinds.made_in(batch))
