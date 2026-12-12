"""Git is the only network access here.

Git runs as installs run it (``install_git``): it never prompts, reads none of the user's git configuration, hooks,
credential helpers, attributes or excludes, and every step is bounded with its output capped. The GitHub token goes
to git as a one-shot header in its environment from the first attempt (``install_git.token_config``), redirects
off; the remote is the repository's HTTPS address (``remote_url``), with no credential in it.

The index is written from the file list itself (``hash-object --no-filters``, ``update-index --index-info``), so no
ignore rule drops a file (the ROM under an ignored ``build/``), no attribute changes a byte, and a file the game no
longer has is not in the commit. The parent is fetched as a commit only and never checked out. Before the push the
commit is checked: its one parent is the recorded commit, and its tree holds exactly the copy's files, byte for byte.
"""

from __future__ import annotations

import hashlib
import os
import tempfile
from pathlib import Path

from ... import catalog
from ...catalog import install_git
from ...catalog import publish_github
from .publish_scan import read

CONFIG = (
    "-c", f"core.attributesFile={os.devnull}",
    "-c", f"core.excludesFile={os.devnull}",
    "-c", "core.autocrlf=false",
    "-c", "core.safecrlf=false",
    "-c", "commit.gpgSign=false",
    "-c", "tag.gpgSign=false",
    "-c", "push.gpgSign=false",
    "-c", "gc.auto=0",
    "-c", "init.defaultBranch=main",
)  # fmt: skip
FILE_MODE = "100644"
# What git says when the server cannot take branch and tag in one push.
_NO_ATOMIC = ("does not support --atomic", "atomic push is not supported", "the receiving end does not support")


class PublishGitError(Exception):
    """A git step of a publish that failed: ``code`` (``NO_GIT``, ``TIMEOUT``, ``GIT``, ``NOT_PARENT``, ``TREE``,
    ``REMOTE_MOVED``, ``ATOMIC_UNSUPPORTED``, ``PUSH_FAILED``) and a sentence without the token."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code
        self.message = message


def remote_url(repo: str) -> str:
    """The HTTPS address git pushes ``owner/name`` to."""
    return f"{catalog.install_source.GITHUB}{repo}.git"


def remote_refs(url: str, token: str) -> dict[str, str]:
    """Every ref the remote advertises (``refs/heads/…``, ``refs/tags/…``, any other) and its commit, read outside
    any checkout. An empty repository advertises none."""
    with tempfile.TemporaryDirectory(prefix="hermretro-refs-") as outside:
        output = _git(["ls-remote", "--", url], cwd=Path(outside), token=token)
    refs = {}
    for line in output.splitlines():
        commit, _, name = line.partition("\t")
        if install_git.is_commit(commit.strip()) and name.strip() != "HEAD":
            refs[name.strip()] = commit.strip()
    return refs


def previous_blobs(work: Path, url: str, token: str, commit: str) -> dict[str, str]:
    """Recover an older receipt's missing file list from the verified parent, without checkout."""
    if not install_git.is_commit(commit):
        raise PublishGitError("NOT_PARENT", "The recorded commit is invalid.")
    previous = work / "previous"
    _git(["init", "-q", "--bare", "--", str(previous)], cwd=work)
    _git(
        ["fetch", "-q", "--depth=1", "--no-tags", "--filter=blob:none", "--", url, commit],
        cwd=previous,
        token=token,
        timeout=install_git.CLONE_TIMEOUT,
    )
    output = _git(["ls-tree", "-r", "-z", commit], cwd=previous)
    blobs = {}
    for line in output.split("\0"):
        if line:
            details, name = line.split("\t", 1)
            blobs[name] = details.split()[2]
    return blobs


def blob_id(data: bytes) -> str:
    """The git object id of a file holding ``data``."""
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


def commit(
    work: Path,
    snapshot: Path,
    names: list[str],
    *,
    parent: str | None,
    url: str,
    token: str,
    author: tuple[str, str],
    message: str,
) -> str:
    """Commit exactly ``names`` (relative to ``snapshot``) in a new repository under ``work``, on ``parent`` (fetched
    from ``url`` as a commit only) or as the first commit, ``author`` (name, email) its author and committer. Returns
    the commit, checked against the snapshot."""
    repository = Path(work) / "repo"
    _git(["init", "-q", "--", str(repository)], cwd=Path(work))
    where = ["--git-dir", str(repository / ".git"), "--work-tree", str(snapshot)]
    if parent:
        _git([*where, "fetch", "-q", "--depth=1", "--no-tags", "--", url, parent], cwd=snapshot, token=token,
             timeout=install_git.CLONE_TIMEOUT)  # fmt: skip
        if _git([*where, "cat-file", "-t", parent], cwd=snapshot).strip() != "commit":
            raise PublishGitError("NOT_PARENT", "The last publish's commit could not be fetched.")
    paths = "".join(_quoted(name) + "\n" for name in names).encode()
    ids = _git([*where, "hash-object", "-w", "--no-filters", "--stdin-paths"], cwd=snapshot, stdin=paths).split()
    if len(ids) != len(names):
        raise PublishGitError("TREE", "git did not store every file of the game.")
    index = "".join(f"{FILE_MODE} {blob}\t{name}\0" for blob, name in zip(ids, names, strict=True)).encode()
    _git([*where, "update-index", "--add", "-z", "--index-info"], cwd=snapshot, stdin=index)
    tree = _git([*where, "write-tree"], cwd=snapshot).strip()
    name, email = author
    people = {"GIT_AUTHOR_NAME": name, "GIT_AUTHOR_EMAIL": email, "GIT_COMMITTER_NAME": name,
              "GIT_COMMITTER_EMAIL": email}  # fmt: skip
    arguments = ["commit-tree", tree, *(["-p", parent] if parent else []), "-F", "-"]
    made = _git([*where, *arguments], cwd=snapshot, stdin=message.encode(), identity=people).strip()
    if not install_git.is_commit(made):
        raise PublishGitError("GIT", "git did not report the commit it made.")
    _verify(where, snapshot, names, made, parent)
    return made


def push(work: Path, url: str, token: str, *, commit: str, branch: str, tag: str, old: str | None) -> None:
    """One atomic push of ``commit`` as ``refs/heads/<branch>`` and ``refs/tags/<tag>``: the branch only while it is
    at ``old`` (absent when None), the tag only while it does not exist. Nothing is forced; nothing falls back to
    separate pushes. Raises ``PublishGitError`` (``REMOTE_MOVED``: an expectation failed)."""
    repository = Path(work) / "repo"
    leases = [f"--force-with-lease=refs/heads/{branch}:{old or ''}", f"--force-with-lease=refs/tags/{tag}:"]
    arguments = ["--git-dir", str(repository / ".git"), "push", "--porcelain", "--atomic", "--no-verify", *leases]
    arguments += ["--", url, f"{commit}:refs/heads/{branch}", f"{commit}:refs/tags/{tag}"]
    code, output, error = _run(arguments, cwd=Path(work), token=token, timeout=install_git.CLONE_TIMEOUT)
    if code == 0:
        return
    said = f"{output}\n{error}"
    if "stale info" in said:
        raise PublishGitError("REMOTE_MOVED", "The repository changed since it was read; nothing was pushed.")
    if any(sign in said.lower() for sign in _NO_ATOMIC):
        raise PublishGitError("ATOMIC_UNSUPPORTED", "The server cannot take the branch and the tag in one push.")
    raise PublishGitError("PUSH_FAILED", publish_github.scrub(error or output, token) or "git push failed.")


def _verify(where: list[str], snapshot: Path, names: list[str], made: str, parent: str | None) -> None:
    """The commit's one parent is ``parent`` (none for a first publish) and its tree holds exactly ``names``, each a
    plain file with the snapshot's bytes."""
    parents = _git([*where, "rev-list", "--parents", "-n", "1", made], cwd=snapshot).split()
    if parents != [made, *([parent] if parent else [])]:
        raise PublishGitError("NOT_PARENT", "The new commit is not the last publish's direct child.")
    listing = _git([*where, "ls-tree", "-r", "-z", "--full-tree", made], cwd=snapshot)
    found = {}
    for item in listing.split("\0"):
        if item:
            meta, _, path = item.partition("\t")
            found[path] = tuple(meta.split(" "))
    wanted = {}
    for name in names:
        data, _size = read(snapshot, name)
        if data is None:
            raise PublishGitError("TREE", f"{name} is too large to publish.")
        wanted[name] = (FILE_MODE, "blob", blob_id(data))
    if found != wanted:
        raise PublishGitError("TREE", "The commit does not hold exactly the game's files.")


def _quoted(name: str) -> str:
    """A path as ``hash-object --stdin-paths`` reads it back exactly (C-quoted; a name with a control character is
    refused before it gets here)."""
    return '"' + name.replace("\\", "\\\\").replace('"', '\\"') + '"'


def _git(
    args: list[str],
    *,
    cwd: Path,
    token: str | None = None,
    timeout: int = install_git.QUICK_TIMEOUT,
    stdin: bytes | None = None,
    identity: dict | None = None,
) -> str:
    code, output, error = _run(args, cwd=cwd, token=token, timeout=timeout, stdin=stdin, identity=identity)
    if code != 0:
        raise PublishGitError("GIT", publish_github.scrub(error, token) or "git failed.")
    return output


def _run(
    args: list[str],
    *,
    cwd: Path,
    token: str | None = None,
    timeout: int = install_git.QUICK_TIMEOUT,
    stdin: bytes | None = None,
    identity: dict | None = None,
) -> tuple[int, str, str]:
    git = catalog.github_setup.git()
    if git is None:
        raise PublishGitError("NO_GIT", "git is not installed; install it to publish games.")
    environment = install_git.git_environment(install_git.token_config(token) if token else None)
    environment.update({"GIT_ATTR_NOSYSTEM": "1", **(identity or {})})
    try:
        code, output, error = install_git.run_command(
            [git, *install_git.SAFE_CONFIG, *CONFIG, *args], cwd, environment, timeout, stdin
        )
    except catalog.install_source.SourceError as failure:
        raise PublishGitError(failure.code, publish_github.scrub(failure.message, token)) from failure
    return code, output, error
