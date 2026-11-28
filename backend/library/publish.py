"""Publishing a game with its source to GitHub, for ``chromatic_game_publish`` (``publish_tools.py``): ``check`` (may it
be published, where, as which version; it changes nothing in the game or on GitHub) and ``push``. Standard library
only; the network is reached only through ``publish_github`` (``gh``) and ``publish_git`` (git).

A push works on a private copy (``publish_copy``). Under the game id's lock (``install_swap.id_lock``, which installs
and updates of the same id take) and, while copying, the game folder's lock, the files a publish holds are copied with
the scan's no-follow reads into a staging folder in ``<games>/.hermretro-installs/``. The release's writes
(``release.prepare_release``: version, changelog entry, licence and author, ``organization.tidy``) are made there,
and readiness, the scan and the install checks run on that copy against the library's record of the last build. The
commit holds exactly the copy's files. Before the push ``release.record_pending`` names what it will make; once
GitHub accepted it, the same release writes are made in the game and ``release.record_publish`` keeps the copy's
payload digest, so an edit made during the upload stays unpublished. A call that finds a pending record reconciles it
first (``_reconcile``): a ref at its commit finishes it, refs as they were drop it, and while GitHub cannot say it is
kept (``PUBLISH_UNCONFIRMED``).

The version comes from the last publish, never the card: the first is the card's ``gameVersion`` (a new game's
0.0.1), each later one ``release.next_version`` of the last (``bump``). An installed game is never published
(``NOT_YOURS``: remix it). A first publish goes only to an existing (``REPO_MISSING``), empty (``REPO_NOT_EMPTY``: no
ref at all) repository the account may push to (``NO_ACCESS``), on its default branch; an update only to the
recorded repository (``OTHER_REPO``), on the recorded branch while it is the default (``BRANCH_CHANGED``) and its
head is the recorded commit (``REMOTE_MOVED``). The push is atomic with exact expectations for both refs, never
forced: it cannot replace anyone else's push.
"""

from __future__ import annotations

import re
import time
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path

from . import game_card, install_git, install_swap, layout, licence, publish_copy, publish_git, publish_github, release
from .game_cover import cover_path

LOCK_WAIT = 10
FALLBACK_NAME = "chromatic-game"


class PublishError(Exception):
    """A publish that did not happen: ``code``, a sentence, and ``details`` (``problems``, ``status``, ...)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details


@dataclass(frozen=True)
class Options:
    """What the call asks for (checked by ``publish_tools``): the repository (``owner/name``), the changelog line, the
    part of the version an update raises, the licence and the copyright holder (None: the card's, else the
    defaults)."""

    repo: str | None = None
    changes: str = ""
    bump: str = "patch"
    license: str | None = None
    copyright: str | None = None


@dataclass(frozen=True)
class Plan:
    """What this publish makes: the repository, the version and its tag, the licence, the holder, the changelog
    line and its date."""

    repo: str | None
    version: str
    license: str
    holder: str | None
    changes: str
    date: str

    @property
    def tag(self) -> str:
        return f"v{self.version}"

    def release(self) -> dict:
        fields = {"license": self.license, **({"author": self.holder} if self.holder else {})}
        return {"version": self.version, "notes": self.changes, "fields": fields, "date": self.date}


def check(root: Path, game, options: Options) -> dict:
    """``{ok, github, blocking, warnings, files, card, version, repo, licence, copyright, licenceKept, published}``:
    what a push with these options would do (module docstring); ``licenceKept``: the game's own ``LICENSE`` (a remix
    keeps the one it inherited) goes out as it is, with its holder. ``game()`` is the chat's bound library entry (None
    once the chat no longer is the game's). Writes nothing in the game but the record of an earlier push GitHub
    accepted."""
    root = Path(root)
    blocking, account = [], None
    try:
        account = publish_github.identity()
        github = account.public()
    except publish_github.GitHubError as error:
        github = {"installed": error.code != "GH_MISSING", "signedIn": False, "login": None, "name": None, "id": None}
        blocking.append(_finding(error.code, "", error.message, **error.details()))
    with _game_lock(root):
        entry = _entry(game)
        if account is not None:
            try:
                _reconcile(root, account)
            except PublishError as error:
                blocking.append(_finding(error.code, "", error.message, **error.details))
        record = release.published(root)
        plan = _plan(root, record, account, options)
        blocking += _game_findings(root, record, plan, options)
        with publish_copy.staging(root) as work:
            copy = work / "game"
            problems = publish_copy.snapshot(root, copy)
            ready = _ready(copy, plan, entry) if not problems else {"problems": problems, "warnings": []}
            files = release.files(copy, source=True)
        blocking += ready["problems"]
        repo = {}
        if account is not None and plan.repo:
            try:
                repo, found = _destination(account, plan, record)
                blocking += found
            except PublishError as error:
                blocking.append(_finding(error.code, "", error.message, **error.details))
    card = game_card.public(root) or {}
    card.pop("missing", None)
    cover = cover_path(root)
    return {
        "ok": not blocking,
        "github": github,
        "blocking": blocking,
        "warnings": ready["warnings"] + layout.check(root)["warnings"],
        "files": files,
        "card": {**card, "coverPath": str(cover) if cover.is_file() else None},
        "version": plan.version,
        "repo": {"name": plan.repo, **repo},
        "licence": plan.license,
        "copyright": plan.holder,
        "licenceKept": publish_copy.own_licence(root),
        "published": record,
    }


def push(root: Path, game, options: Options) -> dict:
    """Publish the game (module docstring): ``{ok, repo, url, branch, commit, version, tag, files}``. Raises
    ``PublishError`` and changes nothing in the game when it does not happen."""
    root = Path(root)
    account = _github(publish_github.identity)
    seen = _marker(release.published(root))
    with _game_lock(root):
        entry = _entry(game)
        _reconcile(root, account)
        record = release.published(root)
        if _marker(record) != seen:
            raise PublishError("PUBLISHED_MEANWHILE", "The game was published while this call waited.")
        if record is None and options.repo is None:
            raise PublishError("INVALID_ARGUMENTS", "repo, the repository check named, is required to publish.")
        plan = _plan(root, record, account, options)
        if found := _game_findings(root, record, plan, options):
            raise _refusal(found, "NOT_READY")
        destination, found = _destination(account, plan, record)
        if found:
            raise _refusal(found)
        if destination["state"] == "missing":
            raise PublishError("REPO_MISSING", f"{plan.repo} does not exist yet.")
        with publish_copy.staging(root) as work:
            copy = work / "game"
            if (problems := publish_copy.snapshot(root, copy)) or (problems := _ready(copy, plan, entry)["problems"]):
                raise _refusal(problems, "NOT_READY")
            pending, files = _upload(root, work, copy, account, destination, plan)
    return {
        "ok": True,
        "repo": pending["repo"],
        "url": destination["url"],
        "branch": pending["branch"],
        "commit": pending["commit"],
        "version": plan.version,
        "tag": plan.tag,
        "files": files,
    }


def suggested_repo(login: str, title: str, root: Path) -> str:
    """``<login>/<the title as a repository name>``: spaces to dashes, other characters dropped; the folder's name,
    else ``FALLBACK_NAME``, when the title leaves nothing."""
    for text in (title, Path(root).name):
        name = re.sub(r"-{2,}", "-", re.sub(r"[^A-Za-z0-9._-]", "", "-".join(text.split()))).strip(".-")[:100]
        if publish_github.valid_repo(f"{login}/{name}"):
            return f"{login}/{name}"
    return f"{login}/{FALLBACK_NAME}"


# -- the steps -----------------------------------------------------------------------------------


def _plan(root: Path, record: dict | None, account, options: Options) -> Plan:
    card = game_card.load(root)
    if record:
        version, repo = release.next_version(record["version"], options.bump), record.get("repo")
    else:
        version = release.first_version(card)
        title = card.get("title") if isinstance(card.get("title"), str) else ""
        repo = options.repo or (suggested_repo(account.login, title, root) if account else None)
    author = publish_github.clean_name(card.get("author"))
    if options.copyright or publish_copy.own_licence(root):
        holder = options.copyright or author  # the game's own LICENSE (a remix's, its author's) goes out as it is
    else:  # hermretro writes the LICENSE: the publisher's name, never one a remix inherited
        holder = (author if record else None) or (account.name if account else None)
    chosen = options.license or licence.chosen(card) or licence.DEFAULT
    return Plan(repo, version, chosen, holder, options.changes, time.strftime("%Y-%m-%d"))


def _game_findings(root: Path, record: dict | None, plan: Plan, options: Options) -> list[dict]:
    """What about the game itself stops a publish: an install, nothing new since the last publish, another repository
    than the recorded one, a file name git cannot hold."""
    found = []
    if release.installed(root) is not None:
        found.append(_finding("NOT_YOURS", "", "This game was installed from someone else's repository."))
    if options.repo and record and options.repo.lower() != str(record.get("repo")).lower():
        found.append(_finding("OTHER_REPO", "", f"The game is published to {record.get('repo')}, not {options.repo}."))
    card = game_card.load(root)
    same = card.get("license") == plan.license and (plan.holder is None or card.get("author") == plan.holder)
    if record and same and release.unpublished_changes(root) is False:
        found.append(_finding("NO_CHANGES", "", f"Nothing changed since version {record.get('version')} went out."))
    for name in release.files(root, source=True):
        if not _plain_name(name):
            found.append(_finding("BAD_NAME", name, f"{name!r} is not a file name a repository can hold."))
    return found


def _plain_name(name: str) -> bool:
    """A UTF-8 name with no control character: what git's file lists and every disk hold the same."""
    try:
        name.encode("utf-8")
    except UnicodeEncodeError:
        return False
    return name.isprintable()


def _destination(account, plan: Plan, record: dict | None) -> tuple[dict, list[dict]]:
    """Where the push goes: ``{state, fullName, url, id, branch, old, available}`` and what stops it. Only a public
    repository of the signed-in account itself, under the very name asked for (``OTHER_ACCOUNT``, ``REPO_PRIVATE``,
    ``REPO_RENAMED``): a repository of an organization or of another account is not published to."""
    problems = []
    if plan.repo.split("/")[0].lower() != account.login.lower():  # before the skill is told to create it
        problems.append(_finding("OTHER_ACCOUNT", "", f"{plan.repo} is not a repository of {account.login}."))
    found = publish_github.repository(account, plan.repo)
    state = found["state"]
    if state == "missing":  # a first publish's is made by the skill (gh repo create), after the user said ready
        gone = [_finding("REPO_GONE", "", f"{plan.repo} no longer exists.")] if record else []
        return {"state": state, "available": not record and not problems}, problems + gone
    if state == "unknown":
        details = {key: found[key] for key in ("status", "retryAfter") if key in found}
        text = f"GitHub did not say whether {plan.repo} exists."
        return {"state": state, **details}, [*problems, _finding("REPO_UNKNOWN", "", text, **details)]
    branch = found["defaultBranch"]
    refs = _git(lambda: publish_git.remote_refs(publish_git.remote_url(found["fullName"]), account.token))
    old = refs.get(f"refs/heads/{branch}") if record else None
    info = {"state": "occupied" if refs else "empty", "fullName": found["fullName"], "url": found["url"],
            "id": found["id"], "branch": branch, "old": old, "available": not refs}  # fmt: skip
    if not problems and (found["owner"].lower() != account.login.lower() or found["ownerType"] != "User"):
        problems.append(_finding("OTHER_ACCOUNT", "", f"{found['fullName']} is not a repository of {account.login}."))
    if found["fullName"].lower() != plan.repo.lower():
        problems.append(_finding("REPO_RENAMED", "", f"GitHub knows {plan.repo} as {found['fullName']}.",
                                 fullName=found["fullName"]))  # fmt: skip
    if not found["public"]:
        problems.append(_finding("REPO_PRIVATE", "", f"{plan.repo} is private: no one else could install the game."))
    if not found["canPush"]:
        problems.append(_finding("NO_ACCESS", "", f"The account {account.login} cannot push to {plan.repo}."))
    if branch is None:
        problems.append(_finding("REPO_UNKNOWN", "", f"GitHub did not name {plan.repo}'s default branch."))
    elif record and (found["id"] != record.get("repoId") or found["fullName"].lower() != record["repo"].lower()):
        problems.append(_finding("OTHER_REPO", "", f"{plan.repo} is not the repository this game was published to."))
    elif record and branch != record.get("branch"):
        problems.append(_finding("BRANCH_CHANGED", "", f"{plan.repo}'s default branch is now {branch}."))
    elif record and old != record.get("commit"):
        problems.append(_finding("REMOTE_MOVED", "", f"{plan.repo} changed since the last publish."))
    elif not record and refs:
        problems.append(_finding("REPO_NOT_EMPTY", "", f"{plan.repo} already holds commits or tags."))
    if f"refs/tags/{plan.tag}" in refs and not problems:
        problems.append(_finding("TAG_EXISTS", "", f"{plan.repo} already has the tag {plan.tag}."))
    return info, problems


def _ready(copy: Path, plan: Plan, entry: dict) -> dict:
    build = entry.get("lastBuild") if isinstance(entry.get("lastBuild"), dict) else None
    return publish_copy.prepare(copy, plan.release(), build)


def _upload(root: Path, work: Path, copy: Path, account, destination: dict, plan: Plan) -> tuple[dict, int]:
    """Commit the copy, record the push about to be made, push, and record it once GitHub has it. Returns the
    pending record that went out and the number of files."""
    names = release.files(copy, source=True)
    url = publish_git.remote_url(destination["fullName"])
    made = _git(
        lambda: publish_git.commit(
            work, copy, names, parent=destination["old"], url=url, token=account.token,
            author=(account.name, account.email), message=_message(copy, plan),
        )
    )  # fmt: skip
    pending = {
        "repo": destination["fullName"], "repoId": destination["id"], "branch": destination["branch"],
        "old": destination["old"], "commit": made, "tag": plan.tag, "version": plan.version,
        "release": plan.release(), "payload": release.payload_digest(copy, source=True),
    }  # fmt: skip
    release.record_pending(root, pending)
    try:
        publish_git.push(work, url, account.token, commit=made, branch=pending["branch"], tag=plan.tag,
                         old=pending["old"])  # fmt: skip
    except publish_git.PublishGitError as error:
        _reconcile(root, account, failed=error)  # finished, or raises what is known of the push
    else:
        _finish(root, pending)
    return pending, len(names)


def _reconcile(root: Path, account, failed: publish_git.PublishGitError | None = None) -> str | None:
    """Settle a push whose outcome was not recorded: ``finished`` (its version tag, or its branch, holds its commit,
    which only that push could have put there: recorded now, though the branch may have moved since), ``dropped``
    (both refs read as they were: nothing went out) or None (no pending push). With the push's own error ``failed``
    and both refs as they were, that error: it was refused. Raises ``PUBLISH_UNCONFIRMED`` and keeps the pending
    record while GitHub cannot say; ``REPO_GONE`` when its repository is no longer the one pushed to; ``REMOTE_MOVED``
    when no ref holds its commit but the refs changed (someone else pushed: it did not go out)."""
    pending = release.pending(root)
    if not pending:
        return None
    repo, commit = str(pending.get("repo")), pending.get("commit")
    try:
        found = publish_github.repository(account, repo) if publish_github.valid_repo(repo) else {"state": "missing"}
    except publish_github.GitHubError as error:
        raise _unconfirmed(pending, error.message) from error
    if found["state"] == "unknown":
        raise _unconfirmed(pending, "GitHub did not answer.")
    if found["state"] == "missing" or found["id"] != pending.get("repoId"):
        release.clear_pending(root)
        raise PublishError("REPO_GONE", f"{repo}, where the last push went, is no longer that repository.")
    try:
        refs = publish_git.remote_refs(publish_git.remote_url(repo), account.token)
    except publish_git.PublishGitError as error:
        raise _unconfirmed(pending, error.message) from error
    branch, tag = refs.get(f"refs/heads/{pending.get('branch')}"), refs.get(f"refs/tags/{pending.get('tag')}")
    if install_git.is_commit(commit) and commit in (branch, tag):
        _finish(root, pending)
        return "finished"
    release.clear_pending(root)
    if branch == pending.get("old") and tag is None:
        if failed is None:
            return "dropped"
        if failed.code != "REMOTE_MOVED":
            raise PublishError(failed.code, failed.message)
    raise PublishError("REMOTE_MOVED", f"{repo} changed while the game was being published.")


def _unconfirmed(pending: dict, why: str) -> PublishError:
    text = f"Whether {pending.get('repo')} took version {pending.get('version')} is not known yet: {why}"
    return PublishError("PUBLISH_UNCONFIRMED", text, repo=pending.get("repo"), version=pending.get("version"))


def _finish(root: Path, pending: dict) -> None:
    """The release's writes in the game and its record, once GitHub has the push."""
    with game_card.folder_lock(root):
        publish_copy.write_release(root, pending["release"])
        where = {key: pending[key] for key in ("repoId", "branch", "tag")}
        release.record_publish(root, repo=pending["repo"], commit=pending["commit"], version=pending["version"],
                               source=True, payload=pending["payload"], **where)  # fmt: skip
        release.clear_pending(root)


def _message(snapshot: Path, plan: Plan) -> str:
    title = game_card.load(snapshot).get("title")
    return f"{title if isinstance(title, str) else 'Game'} {plan.version}\n\n{plan.changes or 'Published.'}\n"


def _marker(record: dict | None):
    return (record.get("commit"), record.get("version")) if record else None


def _entry(game) -> dict:
    entry = game()
    if not isinstance(entry, dict):
        raise PublishError("GAME_CHAT_ONLY", "This chat is no longer the game's own chat.")
    return entry


@contextmanager
def _game_lock(root: Path):
    identifier = layout.game_identity(root) or "unknown"
    try:
        with install_swap.id_lock(root.parent, identifier, wait=LOCK_WAIT):
            yield
    except install_swap.SwapError as error:
        raise PublishError(error.code, error.message) from error


def _github(step):
    try:
        return step()
    except publish_github.GitHubError as error:
        raise PublishError(error.code, error.message, **error.details()) from error


def _git(step):
    try:
        return step()
    except publish_git.PublishGitError as error:
        raise PublishError(error.code, error.message) from error


def _refusal(found: list[dict], code: str | None = None) -> PublishError:
    """The refusal for ``found``: one finding is its own code; several are ``code`` (else the first's)."""
    if len(found) == 1:  # its own details (a status, when to retry) beside it
        details = {key: value for key, value in found[0].items() if key not in ("code", "path", "message")}
        return PublishError(found[0]["code"], found[0]["message"], problems=found, **details)
    return PublishError(code or found[0]["code"], " ".join(item["message"] for item in found), problems=found)


def _finding(code: str, path: str, message: str, **details) -> dict:
    return {"code": code, "path": path, "message": message, **details}
