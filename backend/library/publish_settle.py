"""Settling a push whose outcome was not recorded (``publish.py``): the pending record ``release.record_pending`` keeps
before a push, held against the refs GitHub has. Standard library only; GitHub is reached only through
``publish_github`` and ``publish_git``.

Only the refs decide. Its version tag or its branch at its commit (which only that push could have put there)
finishes it: the release's writes in the game and its record, though the branch may have moved since. Both refs as
they were before the push drop it: nothing went out. Refs that changed without holding its commit are someone else's
push (``REMOTE_MOVED``), and a repository GitHub knows by another id is another repository (``REPO_GONE``): both drop
it. Everything else keeps it (``PUBLISH_UNCONFIRMED``) for a later check that can read the refs: GitHub not
answering, and a 404, which is also what a repository made private or another account's answers.
"""

from __future__ import annotations

from pathlib import Path

from . import game_card, install_git, publish_copy, publish_git, publish_github, release


class SettleError(Exception):
    """What settling found instead of an outcome: ``code``, a sentence and ``details`` (``repo``, ``version``)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details


def settle(root: Path, account, failed: publish_git.PublishGitError | None = None) -> dict | None:
    """The pending push settled (module docstring): ``{result: finished|dropped, repo, version, tag, commit, url}``, or
    None when there is none. With the push's own error ``failed`` and both refs as they were, that error: GitHub
    refused it. Raises ``SettleError`` (``PUBLISH_UNCONFIRMED`` keeps the record)."""
    pending = release.pending(root)
    if not pending:
        return None
    repo, commit = str(pending.get("repo")), pending.get("commit")
    if not publish_github.valid_repo(repo):  # no lookup could ever settle a record that names no repository
        release.clear_pending(root)
        raise SettleError("REPO_GONE", "The record of the last push names no repository.")
    try:
        found = publish_github.repository(account, repo)
    except publish_github.GitHubError as error:
        raise _unconfirmed(pending, error.message) from error
    if found["state"] == "unknown":
        raise _unconfirmed(pending, "GitHub did not answer.")
    if found["state"] == "missing":
        why = (
            f"GitHub shows {account.login} no {repo}: it was made private, deleted, or is another account's. Once it "
            "is public again, or signed in as the account that pushed, check again."
        )
        raise _unconfirmed(pending, why)
    if found["id"] != pending.get("repoId"):
        release.clear_pending(root)
        raise SettleError("REPO_GONE", f"{repo}, where the last push went, is no longer that repository.")
    try:
        refs = publish_git.remote_refs(publish_git.remote_url(repo), account.token)
    except publish_git.PublishGitError as error:
        raise _unconfirmed(pending, error.message) from error
    branch, tag = refs.get(f"refs/heads/{pending.get('branch')}"), refs.get(f"refs/tags/{pending.get('tag')}")
    if install_git.is_commit(commit) and commit in (branch, tag):
        finish(root, pending)
        return _settled("finished", pending)
    release.clear_pending(root)
    if branch == pending.get("old") and tag is None:
        if failed is None:
            return _settled("dropped", pending)
        if failed.code != "REMOTE_MOVED":
            raise SettleError(failed.code, failed.message)
    raise SettleError("REMOTE_MOVED", f"{repo} changed while the game was being published.")


def finish(root: Path, pending: dict) -> None:
    """The release's writes in the game and its record, once GitHub has the push."""
    with game_card.folder_lock(root):
        publish_copy.write_release(root, pending["release"])
        where = {key: pending[key] for key in ("repoId", "branch", "tag")}
        release.record_publish(root, repo=pending["repo"], commit=pending["commit"], version=pending["version"],
                               source=True, payload=pending["payload"], **where)  # fmt: skip
        release.clear_pending(root)


def _settled(result: str, pending: dict) -> dict:
    repo = pending["repo"]
    return {"result": result, "repo": repo, "version": pending.get("version"), "tag": pending.get("tag"),
            "commit": pending.get("commit"), "url": f"https://{publish_github.HOST}/{repo}"}  # fmt: skip


def _unconfirmed(pending: dict, why: str) -> SettleError:
    text = f"Whether {pending.get('repo')} took version {pending.get('version')} is not known yet: {why}"
    return SettleError("PUBLISH_UNCONFIRMED", text, repo=pending.get("repo"), version=pending.get("version"))
