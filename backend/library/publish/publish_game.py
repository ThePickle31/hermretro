"""Review and publish the same manifest under the game lock. Never push a divergent remote."""

from __future__ import annotations

import re
import time
from contextlib import contextmanager, ExitStack
from dataclasses import dataclass, asdict, replace
from pathlib import Path

from ... import catalog
from ...catalog import game_card, layout, licence, release
from ...catalog import install_locks
from . import package, reviews, publish_copy, publish_git, publish_settle
from ...catalog import publish_github

LOCK_WAIT = 10
FALLBACK_NAME = "chromatic-game"


class PublishError(Exception):
    """A publish that did not happen: ``code``, a sentence, and ``details`` (``problems``, ``status``, ...)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details

    def to_dict(self):
        return {"ok": False, "error": self.message, "code": self.code, **self.details}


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
    mode: str = "source"
    account: str | None = None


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


def check(root: Path, game, options: Options, scope=(), *, review=None, job=None) -> dict:
    """Review the staged bytes, or revalidate and consume an already authorized review."""
    blocking, account = [], None
    if not catalog.github_setup.git():
        blocking.append(_finding("NO_GIT", "", "Set up Git in Share → GitHub before publishing."))
    try:
        account = publish_github.identity(options.account) if options.account else publish_github.identity()
        github = account.public()
    except publish_github.GitHubError as error:
        github = {"installed": error.code != "GH_MISSING", "signedIn": False, "login": None, "name": None, "id": None}
        blocking.append(_finding(error.code, "", error.message, **error.details()))
    with _game_lock(root), ExitStack() as stack:
        entry = _entry(game)
        for name in (layout.PENDING_FILE, layout.PUBLISH_FILE):
            path = root / layout.STATE_DIR / name
            if path.is_symlink() or (path.exists() and not layout.state(root, name)):
                raise PublishError("BAD_RECORD", "The publication record cannot be read. Check the game folder.")
        if account is not None:
            try:
                settled = _settle(root, account)
                if settled:
                    return {
                        "ok": False,
                        "github": github,
                        "blocking": [],
                        "warnings": [],
                        "published": release.published(root),
                        "settled": settled,
                    }
            except PublishError as error:
                blocking.append(_finding(error.code, "", error.message, **error.details))
        record = release.published(root)
        if record and (
            not publish_github.valid_repo(record.get("repo"))
            or not isinstance(record.get("version"), str)
            or not layout.VERSION_PATTERN.fullmatch(record["version"])
        ):
            raise PublishError("BAD_RECORD", "Check this game's publication record before sharing again.")
        plan = _plan(root, record, account, options)
        if record and options.repo and options.repo.lower() != str(record.get("repo")).lower():
            blocking.append(_finding("OTHER_REPO", "", f"This game belongs to {record.get('repo')}."))
        work = stack.enter_context(publish_copy.staging(root))
        copy = work / "game"
        ready = package.prepare(root, copy, entry, options.mode == "source", plan.release())
        blocking.extend(ready["problems"])
        if record and not blocking and record.get("source") == (options.mode == "source"):
            card = game_card.load(root)
            if (
                card.get("license") == plan.license
                and card.get("author") == plan.holder
                and bool(ready["rom"])
                == (not record.get("files") or any(name in record["files"] for name in layout.GAME_ROMS))
                and release.unpublished_changes(root) is False
            ):
                blocking.append(
                    _finding("NO_CHANGES", "", f"Nothing changed since version {record.get('version')} went out.")
                )
        destination = {}
        if account and plan.repo and not any(item["code"] == "NO_GIT" for item in blocking):
            try:
                destination, found = _destination(account, plan, record)
                blocking.extend(found)
                if destination.get("fullName") and not found:
                    plan = replace(plan, repo=destination["fullName"])
            except PublishError as error:
                blocking.append(_finding(error.code, "", error.message, **error.details))
        manifest = ready["manifest"]
        files = {item["path"]: item["sha256"] for item in manifest}
        old_files = (record or {}).get("files", {})
        compared = files
        if record and not old_files and not blocking and destination.get("old"):
            old_files = _git(
                lambda: publish_git.previous_blobs(
                    work, publish_git.remote_url(destination["fullName"]), account.token, destination["old"]
                )
            )
            compared = {name: publish_git.blob_id((copy / name).read_bytes()) for name in files}
        # A failed snapshot or a skipped legacy lookup is not an empty tree.
        comparable = not record or bool(files and old_files)
        removed = sorted(set(old_files) - set(files)) if comparable else []
        changed = [name for name, sha in compared.items() if old_files.get(name) != sha] if comparable else []
        card = game_card.public(root) or {}
        card.pop("missing", None)
        cover = catalog.game_card.cover_path(root)
        answer = {
            "ok": not blocking,
            "github": github,
            "blocking": blocking,
            "warnings": ready["warnings"],
            "files": list(files),
            "manifest": manifest,
            "rom": ready["rom"],
            "mode": options.mode,
            "removed": removed,
            "changed": changed,
            "card": {**card, "coverPath": str(cover) if cover.is_file() else None},
            "version": plan.version,
            "repo": {"name": plan.repo, **destination},
            "licence": plan.license,
            "copyright": plan.holder,
            "licenceKept": publish_copy.own_licence(root),
            "published": {k: v for k, v in record.items() if k != "files"} if record else None,
            "settled": None,
            "changes": plan.changes,
        }
        if record and release.ever_shared_source(record) and options.mode == "game":
            answer["warnings"].append(_finding("PUBLIC_HISTORY", "", "Earlier source remains public in Git history."))
        value = [ready, asdict(plan), github, record, destination, blocking, removed]
        if review is None:
            if not blocking and options.changes:
                summary = {key: answer[key] for key in ("version", "licence", "copyright", "mode", "rom", "changes")}
                summary.update(
                    repo=plan.repo,
                    login=github["login"],
                    files=len(files),
                    removed=len(removed),
                    create=destination.get("state") == "missing",
                )
                answer["review"] = reviews.issue(scope, asdict(options), summary, value)
            return answer
        if blocking:
            raise _refusal(blocking, "NOT_READY")
        review.verify(value)
        if job:
            job.commit("creating" if destination["state"] == "missing" else "publishing")
        if destination["state"] == "missing":
            number = _github(lambda: publish_github.create(account, plan.repo))
            destination, found = _destination(account, plan, None)
            if found:
                raise _refusal(found)
            if destination.get("id") != number or destination["state"] != "empty":
                raise PublishError("REPO_UNKNOWN", "Check the new repository before trying again.")
        if job:
            job.step("publishing")
        pending, count = _upload(root, work, copy, account, destination, plan, ready, files)
        return {
            "ok": True,
            "repo": pending["repo"],
            "url": destination["url"],
            "branch": pending["branch"],
            "commit": pending["commit"],
            "version": plan.version,
            "tag": plan.tag,
            "files": count,
            "mode": options.mode,
            "rom": ready["rom"],
        }


def suggested_repo(login: str, title: str, root: Path) -> str:
    """``<login>/<the title as a repository name>``: spaces to dashes, other characters dropped; the folder's name,
    else ``FALLBACK_NAME``, when the title leaves nothing."""
    for text in (title, Path(root).name):
        name = re.sub(r"-{2,}", "-", re.sub(r"[^A-Za-z0-9._-]", "", "-".join(text.split()))).strip(".-")[:100]
        if publish_github.valid_repo(f"{login}/{name}"):
            return f"{login}/{name}"
    return f"{login}/{FALLBACK_NAME}"


def _plan(root: Path, record: dict | None, account, options: Options) -> Plan:
    card = game_card.load(root)
    if record:
        version, repo = release.next_version(record["version"], options.bump), record.get("repo")
    else:
        version = release.first_version(card)
        title = card.get("title") if isinstance(card.get("title"), str) else ""
        repo = options.repo or (suggested_repo(account.login, title, root) if account else None)
    author, name = publish_github.clean_name(card.get("author")), account.name if account else None
    if publish_copy.own_licence(root):  # it goes out as it is, so it must name this holder (a remix's: its author)
        holder = options.copyright or author or name
    else:  # hermretro writes the LICENSE: the publisher's name, never one a remix inherited
        holder = options.copyright or (author if record else None) or name
    chosen = options.license or licence.chosen(card) or licence.DEFAULT
    return Plan(repo, version, chosen, holder, options.changes, time.strftime("%Y-%m-%d"))


def _destination(account, plan: Plan, record: dict | None) -> tuple[dict, list[dict]]:
    """Where the push goes: ``{state, fullName, url, id, branch, old, available}`` and what stops it. Only a public
    repository of the signed-in account itself, under the very name asked for (``OTHER_ACCOUNT``, ``REPO_PRIVATE``,
    ``REPO_RENAMED``): a repository of an organization or of another account is not published to."""
    problems = []
    if plan.repo.split("/")[0].lower() != account.login.lower():
        problems.append(_finding("OTHER_ACCOUNT", "", f"{plan.repo} is not a repository of {account.login}."))
    found = publish_github.repository(account, plan.repo, expected_id=(record or {}).get("repoId"))
    state = found["state"]
    if state == "missing":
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
    if not problems and (
        found["owner"].lower() != account.login.lower()
        or found["fullName"].split("/")[0].lower() != account.login.lower()
        or found["ownerType"] != "User"
    ):
        problems.append(_finding("OTHER_ACCOUNT", "", f"{found['fullName']} is not a repository of {account.login}."))
    if found["fullName"].lower() != plan.repo.lower() and not (record and found["id"] == record.get("repoId")):
        problems.append(_finding("REPO_RENAMED", "", f"GitHub knows {plan.repo} as {found['fullName']}.",
                                 fullName=found["fullName"]))  # fmt: skip
    if not found["public"]:
        problems.append(_finding("REPO_PRIVATE", "", f"{plan.repo} is private: no one else could install the game."))
    if not found["canPush"]:
        problems.append(_finding("NO_ACCESS", "", f"The account {account.login} cannot push to {plan.repo}."))
    if branch is None:
        problems.append(_finding("REPO_UNKNOWN", "", f"GitHub did not name {plan.repo}'s default branch."))
    elif record and (found["id"] != record.get("repoId")):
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


def _upload(
    root: Path, work: Path, copy: Path, account, destination: dict, plan: Plan, ready: dict, files: dict
) -> tuple[dict, int]:
    """Commit the copy, record the push about to be made, push, and record it once GitHub has it. Returns the
    pending record that went out and the number of files."""
    names = list(files)
    url = publish_git.remote_url(destination["fullName"])
    made = _git(
        lambda: publish_git.commit(
            work, copy, names, parent=destination["old"], url=url, token=account.token,
            author=(account.name, account.email), message=_message(copy, plan),
        )
    )  # fmt: skip
    pending = {
        "repo": destination["fullName"],
        "repoId": destination["id"],
        "branch": destination["branch"],
        "old": destination["old"],
        "commit": made,
        "tag": plan.tag,
        "version": plan.version,
        "release": plan.release(),
        "payload": release.payload_digest(copy, source=ready["source"]),
        "files": files,
        "source": ready["source"],
        "original": ready["original"],
        "baseline": ready["baseline"],
    }
    release.record_pending(root, pending)
    try:
        publish_git.push(work, url, account.token, commit=made, branch=pending["branch"], tag=plan.tag,
                         old=pending["old"])  # fmt: skip
    except publish_git.PublishGitError as error:
        _settle(root, account, failed=error)  # finished, or raises what is known of the push
    else:
        publish_settle.finish(root, pending)
    return pending, len(names)


def _settle(root: Path, account, failed: publish_git.PublishGitError | None = None) -> dict | None:
    try:
        return publish_settle.settle(root, account, failed)
    except publish_settle.SettleError as error:
        raise PublishError(error.code, error.message, **error.details) from error


def _message(snapshot: Path, plan: Plan) -> str:
    title = game_card.load(snapshot).get("title")
    return f"{title if isinstance(title, str) else 'Game'} {plan.version}\n\n{plan.changes or 'Published.'}\n"


def _entry(game) -> dict:
    entry = game()
    if not isinstance(entry, dict):
        raise PublishError("GAME_CHAT_ONLY", "This chat is no longer the game's own chat.")
    return entry


@contextmanager
def _game_lock(root: Path):
    identifier = layout.game_identity(root) or "unknown"
    try:
        with install_locks.id_lock(root.parent, identifier, wait=LOCK_WAIT):
            yield
    except install_locks.SwapError as error:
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
