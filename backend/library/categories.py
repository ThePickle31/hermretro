"""A game's categories: ``game.json``'s ``genres``, 1 to MAX_GENRES of GENRES, which the agent picks for the game and
the user may choose instead. Standard library only.

The user's choice is kept: a card with ``genresByUser`` true has its ``genres`` changed only by an update that says
the user named them again (``choice_problem``).
"""

from __future__ import annotations

# Alphabetical, Other last. A name is never removed or renamed (published games name them); a card from a newer
# hermretro may name ones this list lacks, which still count (``counts``).
GENRES = (
    "Action",
    "Adventure",
    "Arcade",
    "Beat 'em up",
    "Board game",
    "Card game",
    "Educational",
    "Endless runner",
    "Exploration",
    "Farming",
    "Fighting",
    "Fishing",
    "Horror",
    "Maze",
    "Metroidvania",
    "Mystery",
    "Party",
    "Pinball",
    "Platformer",
    "Puzzle",
    "Quiz",
    "Racing",
    "Rhythm",
    "Roguelike",
    "Role-playing",
    "Sandbox",
    "Shoot 'em up",
    "Shooter",
    "Simulation",
    "Sports",
    "Stealth",
    "Story",
    "Strategy",
    "Survival",
    "Tactics",
    "Tower defense",
    "Virtual pet",
    "Visual novel",
    "Word game",
    "Other",
)
MAX_GENRES = 3


def counts(value) -> bool:
    """Whether a stored card's categories count: 1 to MAX_GENRES names, known here or not (a newer hermretro's)."""
    return (
        isinstance(value, list)
        and 1 <= len(value) <= MAX_GENRES
        and all(isinstance(item, str) and item.strip() for item in value)
    )


def choice_problem(stored: dict, fields: dict, from_user) -> dict | None:
    """Why an update may not set the card's categories as asked (``{code, problems}``), or None."""
    if from_user is None:
        if "genres" in fields and stored.get("genresByUser") is True:
            return {
                "code": "GENRES_FROM_USER",
                "problems": [
                    "The user chose this game's genres; leave genres out, or pass genresFromUser true with the "
                    "ones the user asked for."
                ],
            }
        return None
    if not isinstance(from_user, bool) or "genres" not in fields:
        return {"code": "INVALID_GAME_INFO", "problems": ["genresFromUser is true or false, beside genres."]}
    if not from_user:
        return choice_problem(stored, fields, None)
    genres = fields["genres"]
    if not isinstance(genres, list) or not 1 <= len(genres) <= MAX_GENRES:
        return {
            "code": "INVALID_GAME_INFO",
            "problems": [f"The user's genres are 1 to {MAX_GENRES} of the list."],
        }
    return None
