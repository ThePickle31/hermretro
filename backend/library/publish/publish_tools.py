"""The push asks the user's approval first (``host.make_pre_tool_call``)."""

from __future__ import annotations

import json
from pathlib import Path

from ... import runs
from ...hermes import host
from ...hermes.declare import Tool
from ...catalog import licence, release
from . import publish_game, reviews, export_game
from ..jobs import JobError
from ...catalog import publish_github
from ...hermes.tool_args import tool_error, tool_project

logger = host.logger

NAME = "chromatic_game_publish"
SKILL = "hermretro:hermretro-game-uploading"
ACTIONS = ("check", "push", "preview", "export")
FIELDS = {
    "action",
    "repo",
    "changes",
    "bump",
    "license",
    "copyright",
    "mode",
    "review",
    "destination",
    "format",
    "name",
    "account",
}
MAX_CHANGES_CHARS = 300

PUBLISH_TOOL = {
    "name": NAME,
    "description": (
        f"Share this chat's game. Load {SKILL} first. Use preview for offline folder/ZIP export or check for GitHub. "
        "Source includes the current ROM when available. Game only requires a current ROM. "
        "Show the reviewed files, warnings and destination. After confirmation call export or push with just the "
        "review returned by preview or check. Push creates a missing public repository only after approval."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "action": {
                "type": "string",
                "enum": list(ACTIONS),
                "description": "preview then export locally, or check then push to GitHub.",
            },
            "review": {"type": "string", "description": "One-use review from preview or check."},
            "mode": {"type": "string", "enum": ["source", "game"]},
            "format": {"type": "string", "enum": ["folder", "zip"]},
            "destination": {"type": "string"},
            "name": {"type": "string"},
            "account": {"type": "string"},
            "repo": {
                "type": "string",
                "maxLength": 140,
                "description": "Optional owner/name for a new repository. An update uses the recorded one.",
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
    "REVIEW_CHANGED": "Run preview or check again, show the new review and ask for fresh confirmation.",
    "REVIEW_REQUIRED": "Run preview or check again, show the new review and ask for fresh confirmation.",
    "NO_GIT": "Open Share → GitHub to set up Git, then check again.",
    "BAD_RECORD": "Check the local publication record before sharing again.",
    "GAME_CHAT_ONLY": f"Step 1 of {SKILL}: publish only from the game's own chat; tell the user to open the game on "
    "the hermretro Build page and ask there.",
    "GH_MISSING": "Step 2: open Share → GitHub to set up GitHub CLI, then check again.",
    "GH_SIGNED_OUT": "Step 2: sign in through Share → GitHub, then check again.",
    "NOT_YOURS": f"Step 3 of {SKILL}: this game was installed from someone else's repository and is published only as "
    "a remix of the user's own; tell the user.",
    "NO_CHANGES": f"Step 3 of {SKILL}: nothing changed since the last publish; tell the user there is nothing new.",
    "LICENSE_CONFLICT": f"Step 5 of {SKILL}: the game's own LICENSE (the user's, or the one a remix keeps from the "
    "game it came from) states another licence or name than this publish. Show the user the conflict and ask which "
    "licence and copyright name to publish with (license, copyright); never delete or rewrite the LICENSE.",
    "INVALID_ARGUMENTS": f"Fix the argument the error names (step 4 of {SKILL} for changes) and call again.",
    "REPO_NOT_EMPTY": f"Step 5 of {SKILL}: the repository already holds commits or tags; ask the user for another "
    "name and check it. Never push into it.",
    "CREATE_UNKNOWN": "Check GitHub again before retrying. The repository may already exist.",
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
    "right account in Share → GitHub or to choose a repository of their own.",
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
    "cover as a MEDIA:<coverPath> line, and ask \"ready to upload, or change something?\". Then, after confirmation "
    "push with just the review key."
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


def options_for(args: dict) -> publish_game.Options:
    repo, changes, bump = args.get("repo"), args.get("changes", ""), args.get("bump", "patch")
    if repo is not None and not publish_github.valid_repo(repo):
        raise publish_game.PublishError("INVALID_ARGUMENTS", "repo must be owner/name, as GitHub allows them.")
    if not isinstance(changes, str) or not changes.isprintable() or len(changes) > MAX_CHANGES_CHARS:
        raise publish_game.PublishError(
            "INVALID_ARGUMENTS", f"changes is one line of at most {MAX_CHANGES_CHARS} characters."
        )
    if bump not in release.VERSION_PARTS:
        raise publish_game.PublishError("INVALID_ARGUMENTS", "bump is patch, minor or major.")
    if args.get("license") is not None and licence.problem(args["license"]):
        raise publish_game.PublishError("INVALID_ARGUMENTS", licence.problem(args["license"]))
    holder = args.get("copyright")
    if holder is not None and publish_github.clean_name(holder) is None:
        raise publish_game.PublishError(
            "INVALID_ARGUMENTS", "copyright is a name of at most 100 characters, not an email."
        )
    if args.get("mode", "source") not in ("source", "game"):
        raise publish_game.PublishError("INVALID_ARGUMENTS", "Choose Source or Game only.")
    return publish_game.Options(
        repo,
        changes.strip(),
        bump,
        args.get("license"),
        publish_github.clean_name(holder),
        args.get("mode", "source"),
        args.get("account"),
    )


from ...system.safe_io import same_folder as _same_folder


def _check_step(answer: dict, options: publish_game.Options) -> str:
    """Check's next step: an earlier push it settled first, then what blocks it, then the skill's next step."""
    if answer["settled"]:
        return SETTLED[answer["settled"]["result"]]
    blocking = {item["code"] for item in answer["blocking"]}
    first = next((code for code in _CHECK_FIRST if code in blocking), None)
    if first:
        return NEXT_STEPS[first]
    if blocking:
        return next((NEXT_STEPS[f["code"]] for f in answer["blocking"] if f["code"] in NEXT_STEPS), _STEP_3)
    return CHECKED if options.changes else DRAFT


def _refusal(error: publish_game.PublishError) -> str:
    step = NEXT_STEPS.get(error.code) or (_PUSH if error.code in _PUSH_CODES else _STEP_3)
    return json.dumps({"ok": False, "error": error.message, "code": error.code, "nextStep": step, **error.details})


def publish_handler(args: dict, **kwargs) -> str:
    """``chromatic_game_publish``: check or push the chat's own game."""
    try:
        args = args if isinstance(args, dict) else {}
        action = args.get("action")
        if action not in ACTIONS:
            return tool_error("Choose preview, export, check or push.", "INVALID_ARGUMENTS")
        unknown = sorted(set(args) - FIELDS)
        if unknown:
            return tool_error(f"{NAME} takes no {', '.join(unknown)}.", "INVALID_ARGUMENTS")
        conversation, session = str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or "")
        if host.is_child(session):
            return tool_error("Only the main conversation publishes the game.", "PARENT_ONLY")
        if runs.session_of([conversation, session]) is not None:
            return tool_error(runs.EMULATOR_ONLY[1], runs.EMULATOR_ONLY[0], "Carry on without publishing.")
        root, refused = tool_project(NAME, args, kwargs)
        if refused or root is None:  # narrows root to str for pyright: tool_project gives one or the other
            return refused or tool_error(f"{NAME}: no project folder.", "NO_PROJECT")
        bound = host.bound_game(conversation, session)
        if bound is None or not _same_folder(bound.get("projectRoot"), root):
            raise publish_game.PublishError("GAME_CHAT_ONLY", "A game is published only from its own chat.")
        scope = ("chat", str(root), conversation, session, "export" if action in ("preview", "export") else "publish")

        def game() -> dict | None:  # the chat's game as the library has it now
            entry = host.bound_game(conversation, session)
            return entry if entry is not None and entry.get("id") == bound.get("id") else None

        if action == "check":
            options = options_for(args)
            answer = publish_game.check(Path(root), game, options, scope)
            answer["nextStep"] = _check_step(answer, options)
            return json.dumps(answer)
        if action == "preview":
            return json.dumps(export_game.export(Path(root), game, args, scope))
        if set(args) - {"action", "review"}:
            raise publish_game.PublishError("INVALID_ARGUMENTS", "Use only action and the review key.")
        review = reviews.get(args.get("review"), scope, consume=True)
        if action == "export":
            return json.dumps(export_game.export(Path(root), game, review.options, scope, review))
        answer = publish_game.check(Path(root), game, publish_game.Options(**review.options), scope, review=review)
        return json.dumps(
            {**answer, "nextStep": _check_step(answer, options_for({})) if answer.get("settled") else PUSHED}
        )
    except JobError as error:
        return tool_error(
            error.message, error.code, NEXT_STEPS.get(error.code, "Correct the export options and preview again.")
        )
    except publish_game.PublishError as error:
        return _refusal(error)
    except Exception as error:  # a handler must never raise
        logger.exception(f"{NAME} failed")
        return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")


TOOLS = (Tool(PUBLISH_TOOL, publish_handler, step_words=("Preparing to share", "Prepared to share")),)
