"""``chromatic_game_publish``: publish the chat's game with its source to GitHub (``publish.py``), one step of the
``hermretro-game-uploading`` skill at a time. Taken into ``tools.py``'s TOOLS; its push asks the user's approval
first (``host.make_pre_tool_call``)."""

from __future__ import annotations

import json
import os
from pathlib import Path

from .. import benchmark
from ..hermes import host
from ..hermes.declare import Tool
from . import licence, publish, publish_github, release
from .tool_args import tool_error, tool_project

logger = host.logger

NAME = "chromatic_game_publish"
SKILL = "hermretro:hermretro-game-uploading"
ACTIONS = ("check", "push")
FIELDS = {"action", "repo", "changes", "bump", "license", "copyright"}
MAX_CHANGES_CHARS = 300

PUBLISH_TOOL = {
    "name": NAME,
    "description": (
        f"Publish this chat's game, with its source, to a GitHub repository. Load the skill {SKILL} first and follow "
        "its steps in order. 'check' (steps 2, 3 and 5) changes nothing on GitHub: whether gh is installed and signed "
        "in, what blocks the publish (fix every one), the files, the game card with its coverPath (show it with a "
        "MEDIA:<coverPath> line), the version this publish gets, the repository (the recorded one, else "
        "<login>/<the title> suggested; its state missing, empty, occupied or unknown), the licence, the copyright "
        "name and licenceKept. Given the options push will get (repo, changes, bump, license, copyright), it answers "
        "and scans exactly what that push would publish. 'push' (step 7: only after the user said it is ready, and "
        "on a first publish once the repository exists) asks the user's approval, then publishes exactly that: repo "
        "(owner/name), changes (the changelog line), bump (an update's version: patch by default, minor or major), "
        "and license and copyright only when the user chose others. It never overwrites anyone's push. Never git "
        "push by hand."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "action": {
                "type": "string",
                "enum": list(ACTIONS),
                "description": "check (steps 2, 3, 5) or push (step 7).",
            },
            "repo": {
                "type": "string",
                "maxLength": 140,
                "description": "owner/name of the repository; a first publish's push needs it, an update uses the "
                "recorded one.",
            },
            "changes": {
                "type": "string",
                "maxLength": MAX_CHANGES_CHARS,
                "description": "This version's changelog line (one line, step 4): push needs it; check scans it.",
            },
            "bump": {
                "type": "string",
                "enum": list(release.VERSION_PARTS),
                "description": "An update's version: patch (the default: 0.0.1 to 0.0.2), minor or major.",
            },
            "license": {
                "type": "string",
                "enum": list(licence.LICENSES),
                "description": "Only when the user chose another licence than the game's (MIT by default).",
            },
            "copyright": {
                "type": "string",
                "maxLength": publish_github.MAX_NAME_CHARS,
                "description": "Only when the user chose another copyright name than their GitHub name.",
            },
        },
        "required": ["action"],
        "additionalProperties": False,
    },
}

# What the agent does about each refusal, by the skill's step.
_STEP_3 = f"Step 3 of {SKILL}: fix every finding in problems, then run check again; never publish around them."
_STOP = f"Stop and tell the user (step 3 of {SKILL}); nothing was overwritten. Never push by hand."
_PUSH = f"Step 7 of {SKILL}: nothing was published and the game is unchanged; tell the user, then check again."
# The git steps' codes: the push did not happen.
_PUSH_CODES = frozenset({"PUSH_FAILED", "TIMEOUT", "GIT", "NOT_PARENT", "TREE", "ATOMIC_UNSUPPORTED", "NO_GIT"})
NEXT_STEPS = {
    "GAME_CHAT_ONLY": f"Step 1 of {SKILL}: publish only from the game's own chat; tell the user to open the game on "
    "the hermretro Build page and ask there.",
    "GH_MISSING": f"Step 2 of {SKILL}: help the user install the GitHub CLI (gh, https://cli.github.com), then check "
    "again.",
    "GH_SIGNED_OUT": f"Step 2 of {SKILL}: ask the user to run `gh auth login` themselves (GitHub.com, HTTPS) and to "
    "tell you when they are done, then check again.",
    "NOT_YOURS": f"Step 3 of {SKILL}: this game was installed from someone else's repository and is published only as "
    "a remix of the user's own; tell the user.",
    "NO_CHANGES": f"Step 3 of {SKILL}: nothing changed since the last publish; tell the user there is nothing new.",
    "LICENSE_CONFLICT": f"Step 5 of {SKILL}: the game's own LICENSE (the user's, or the one a remix keeps from the "
    "game it came from) states another licence or name than this publish. Show the user the conflict and ask which "
    "licence and copyright name to publish with (license, copyright); never delete or rewrite the LICENSE.",
    "INVALID_ARGUMENTS": f"Fix the argument the error names (step 4 of {SKILL} for changes) and call again.",
    "REPO_MISSING": f"Step 6 of {SKILL}: the user said it is ready, so create it with `gh repo create <repo> "
    "--public` (no other options), then push again.",
    "REPO_NOT_EMPTY": f"Step 5 of {SKILL}: the repository already holds commits or tags; ask the user for another "
    "name and check it. Never push into it.",
    "REPO_GONE": _STOP,
    "OTHER_REPO": f"Step 5 of {SKILL}: the game goes only to the repository it was published to; leave repo out.",
    "OTHER_ACCOUNT": f"Step 5 of {SKILL}: a game is published only to a repository of the signed-in account "
    "(<github.login>/<name>), not an organization's or another account's; ask the user for a name under their own "
    "account and check it. Create nothing elsewhere.",
    "REPO_PRIVATE": f"Step 5 of {SKILL}: the repository is private, so no one else could install the game; ask the "
    "user to make it public on GitHub or to choose another name, then check again.",
    "REPO_RENAMED": f"Step 5 of {SKILL}: GitHub knows this repository by another name (fullName); show the user and "
    "check again with the name they choose.",
    "PUBLISH_UNCONFIRMED": f"Step 7 of {SKILL}: whether GitHub took the push is not known yet; tell the user nothing "
    "about it yet. Run check again (it settles the recorded push), waiting a minute first, and only then tell the "
    "user what went out. When the error says GitHub does not show the repository, tell the user what it says. Never "
    "push again before check settles it.",
    "NO_ACCESS": f"Step 2 of {SKILL}: the signed-in account cannot push there; ask the user to sign in with the "
    "right account (`gh auth login`) or to choose a repository of their own.",
    "REMOTE_MOVED": _STOP,
    "BRANCH_CHANGED": _STOP,
    "TAG_EXISTS": _STOP,
    "REPO_UNKNOWN": f"GitHub did not answer: wait retryAfter seconds when given, then run check again (step 3 of "
    f"{SKILL}); tell the user if it keeps failing.",
    "PUBLISHED_MEANWHILE": f"Step 3 of {SKILL}: run check again and show the user the new summary before any push.",
    "GAME_BUSY": "Another install, update or publish of this game is running; call again in a minute.",
}
NEXT_STEPS["GITHUB_UNAVAILABLE"] = NEXT_STEPS["REPO_UNKNOWN"]
# Check's own next step when one of these blocks it (the first found): signing in only for GH_SIGNED_OUT.
_CHECK_FIRST = ("GH_MISSING", "GH_SIGNED_OUT", "GITHUB_UNAVAILABLE", "PUBLISH_UNCONFIRMED")
DRAFT = (
    f"Step 4 of {SKILL}: draft the changelog line, then run check again with the options push will get (repo, "
    "changes, bump, license, copyright) for the summary of step 5."
)
CHECKED = (
    f"Step 5 of {SKILL}: show the user the summary from this check (made with the options push will get) with the "
    "cover as a MEDIA:<coverPath> line, and ask \"ready to upload, or change something?\". Then, on a first publish "
    "whose repo state is missing, create it (step 6), and push (step 7) with exactly these options."
)
PUSHED = f"Step 8 of {SKILL}: give the user the link (url) and the version that went out."
# Check's next step when it settled an earlier push (settled.result): that push is reported, no new one started.
SETTLED = {
    "finished": f"Step 8 of {SKILL}: the earlier push went out. Give the user its link (settled.url) and the version "
    "that went out (settled.version); start no new publish unless the user asks for one.",
    "dropped": f"Step 7 of {SKILL}: the earlier push of version settled.version did not reach GitHub; nothing was "
    "published and the game is unchanged. Tell the user, and publish again only if they still want to: from step 4, "
    "with a new summary and their answer to it.",
}


def _options(args: dict, pushing: bool) -> publish.Options:
    repo, changes, bump = args.get("repo"), args.get("changes", ""), args.get("bump", "patch")
    if repo is not None and not publish_github.valid_repo(repo):
        raise publish.PublishError("INVALID_ARGUMENTS", "repo must be owner/name, as GitHub allows them.")
    if not isinstance(changes, str) or not changes.isprintable() or len(changes) > MAX_CHANGES_CHARS:
        raise publish.PublishError(
            "INVALID_ARGUMENTS", f"changes is one line of at most {MAX_CHANGES_CHARS} characters."
        )
    if pushing and not changes.strip():
        raise publish.PublishError("INVALID_ARGUMENTS", "changes, this version's changelog line, is required.")
    if bump not in release.VERSION_PARTS:
        raise publish.PublishError("INVALID_ARGUMENTS", "bump is patch, minor or major.")
    if args.get("license") is not None and licence.problem(args["license"]):
        raise publish.PublishError("INVALID_ARGUMENTS", licence.problem(args["license"]))
    holder = args.get("copyright")
    if holder is not None and publish_github.clean_name(holder) is None:
        raise publish.PublishError("INVALID_ARGUMENTS", "copyright is a name of at most 100 characters, not an email.")
    return publish.Options(repo, changes.strip(), bump, args.get("license"), publish_github.clean_name(holder))


def _same_folder(one, other) -> bool:
    try:
        return os.path.samefile(one, other)
    except (OSError, TypeError, ValueError):
        return False


def _check_step(answer: dict, options: publish.Options) -> str:
    """Check's next step: an earlier push it settled first, then what blocks it, then the skill's next step."""
    if answer["settled"]:
        return SETTLED[answer["settled"]["result"]]
    blocking = {item["code"] for item in answer["blocking"]}
    first = next((code for code in _CHECK_FIRST if code in blocking), None)
    if first:
        return NEXT_STEPS[first]
    return _STEP_3 if blocking else CHECKED if options.changes else DRAFT


def _refusal(error: publish.PublishError) -> str:
    step = NEXT_STEPS.get(error.code) or (_PUSH if error.code in _PUSH_CODES else _STEP_3)
    return json.dumps({"ok": False, "error": error.message, "code": error.code, "nextStep": step, **error.details})


def publish_handler(args: dict, **kwargs) -> str:
    """``chromatic_game_publish``: check or push the chat's own game."""
    try:
        args = args if isinstance(args, dict) else {}
        action = args.get("action")
        if action not in ACTIONS:
            return tool_error("action must be check or push.", "INVALID_ARGUMENTS")
        unknown = sorted(set(args) - FIELDS)
        if unknown:
            return tool_error(f"{NAME} takes no {', '.join(unknown)}.", "INVALID_ARGUMENTS")
        conversation, session = str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or "")
        if host._is_child(session):
            return tool_error("Only the main conversation publishes the game.", "PARENT_ONLY")
        if benchmark.session_of([conversation, session]) is not None:
            return tool_error(benchmark.EMULATOR_ONLY[1], benchmark.EMULATOR_ONLY[0], "Carry on without publishing.")
        root, refused = tool_project(NAME, args, kwargs)
        if refused or root is None:  # narrows root to str for pyright: tool_project gives one or the other
            return refused or tool_error(f"{NAME}: no project folder.", "NO_PROJECT")
        bound = host._bound_game(conversation, session)
        if bound is None or not _same_folder(bound.get("projectRoot"), root):
            raise publish.PublishError("GAME_CHAT_ONLY", "A game is published only from its own chat.")
        options = _options(args, pushing=action == "push")

        def game() -> dict | None:  # the chat's game as the library has it now
            entry = host._bound_game(conversation, session)
            return entry if entry is not None and entry.get("id") == bound.get("id") else None

        if action == "check":
            answer = publish.check(Path(root), game, options)
            answer["nextStep"] = _check_step(answer, options)
            return json.dumps(answer)
        return json.dumps({**publish.push(Path(root), game, options), "nextStep": PUSHED})
    except publish.PublishError as error:
        return _refusal(error)
    except Exception as error:  # a handler must never raise
        logger.exception(f"{NAME} failed")
        return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")


TOOLS = (Tool(PUBLISH_TOOL, publish_handler, step_words=("Working with GitHub", "Worked with GitHub")),)
