"""What a batch makes its games in, as it recorded it when it started, and what a run's result says its game was
made in. A record from before batches named their kind is GB Studio's. Standard library only (the broker reads a
run's kind)."""

from __future__ import annotations

KINDS = ("gbdk", "gbstudio")


def made_in(batch: dict) -> str:
    return "gbdk" if batch.get("kind") == "gbdk" else "gbstudio"


def game_kind(result: dict) -> str | None:
    """Null for a run that made no game."""
    if "kind" in result:
        return result["kind"] if result["kind"] in KINDS else None
    game = result.get("game")
    return "gbstudio" if isinstance(game, dict) and game.get("folder") else None
