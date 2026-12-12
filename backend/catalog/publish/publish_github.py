"""``gh`` is the only network access here. Every call is bounded (a timeout, capped output), never prompts and goes
to ``github.com`` only. ``identity`` reads the active credential once (``gh auth token --hostname github.com``) and
passes it as ``GH_TOKEN`` to every later call of the same publish (the ``GITHUB_TOKEN`` and enterprise variables
taken out), so the account it describes is the account that pushes. Of the account it keeps only ``id``, ``login``
and ``name``. A failure is ``GitHubError`` with its code, the HTTP status and, when GitHub says it, the seconds to
wait; its text never holds the token.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import time
from dataclasses import dataclass, field

from . import github_setup

HOST = "github.com"
TIMEOUT = 30
MAX_OUTPUT_BYTES = 1024 * 1024
MAX_ERROR_CHARS = 400
MAX_NAME_CHARS = 100
LOGIN = re.compile(r"^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$")
REPO_NAME = re.compile(r"^[A-Za-z0-9._-]{1,100}$")
# A branch name as GitHub reports one, safe to give git (no option, no range, no lock file).
BRANCH = re.compile(r"^(?!-)(?!.*\.\.)(?!.*//)[A-Za-z0-9._/-]{1,200}(?<![./])(?<!\.lock)$")
EMAIL_SHAPED = re.compile(r"\S+@\S+")
# Variables that would make gh or git use another account than the one this publish read.
TOKEN_VARIABLES = ("GH_TOKEN", "GITHUB_TOKEN", "GH_ENTERPRISE_TOKEN", "GITHUB_ENTERPRISE_TOKEN")
_TOKENS = re.compile(r"\bgh[pousr]_[A-Za-z0-9_]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}", re.I)
_STATUS = re.compile(r"^HTTP/[0-9.]+ (\d{3})")


class GitHubError(Exception):
    """``gh`` could not answer: ``code`` (``GH_MISSING``, ``GH_SIGNED_OUT``, ``GITHUB_UNAVAILABLE``), a sentence,
    and ``status`` (the HTTP status, None when there was none) and ``retry_after`` (seconds) when known."""

    def __init__(self, code: str, message: str, *, status: int | None = None, retry_after: int | None = None):
        super().__init__(message)
        self.code = code
        self.message = message
        self.status = status
        self.retry_after = retry_after

    def details(self) -> dict:
        found = {"status": self.status, "retryAfter": self.retry_after}
        return {key: value for key, value in found.items() if value is not None}


@dataclass(frozen=True)
class Identity:
    """The account a publish goes out as: its token (never shown), id, login and display name."""

    token: str = field(repr=False)
    id: int
    login: str
    name: str

    @property
    def email(self) -> str:
        """GitHub's private address for the account: the user's own email never reaches GitHub."""
        return f"{self.id}+{self.login}@users.noreply.github.com"

    def public(self) -> dict:
        return {"installed": True, "signedIn": True, "login": self.login, "name": self.name, "id": self.id}


def find_gh() -> str | None:
    """The ``gh`` executable, found as Node is (``node_discovery.find_command``)."""
    return github_setup.find_gh()


def identity(login: str | None = None) -> Identity:
    """The signed-in account: ``GH_MISSING`` without ``gh``, ``GH_SIGNED_OUT`` without a usable sign-in."""
    gh = find_gh()
    if gh is None:
        raise GitHubError("GH_MISSING", "The GitHub CLI (gh) is not installed.")
    selected = login
    args = ["auth", "token", "--hostname", HOST]
    if login:
        if not isinstance(login, str) or not LOGIN.fullmatch(login):
            raise GitHubError("GH_SIGNED_OUT", "Choose a signed-in GitHub account.")
        args.extend(["--user", login])
    code, output, _error = _run(gh, args, None, **({"local": True} if login else {}))
    if (code or not output.strip()) and (github_setup.config() / "hosts.yml").is_file():
        code, output, _error = _run(gh, args, None, local=True, managed=True)
    token = output.strip()
    if code != 0 or not token or len(token) > 1024 or any(char.isspace() for char in token):
        raise GitHubError("GH_SIGNED_OUT", "The GitHub CLI is not signed in to github.com.")
    status, _headers, data = _api(gh, "user", token)
    if status == 401 and not selected and (github_setup.config() / "hosts.yml").is_file():
        code, output, _error = _run(gh, args, None, local=True, managed=True)
        if not code and output.strip():
            token = output.strip()
            status, _headers, data = _api(gh, "user", token)
    if status == 401:
        raise GitHubError("GH_SIGNED_OUT", "GitHub refused the CLI's sign-in; sign in again.", status=status)
    if status != 200 or not isinstance(data, dict):
        raise _unavailable(status, _headers, "GitHub did not say who is signed in.")
    login, number = data.get("login"), data.get("id")
    if not (isinstance(login, str) and LOGIN.match(login)) or not _positive(number):
        raise GitHubError("GITHUB_UNAVAILABLE", "GitHub answered an account this cannot read.", status=status)
    if selected and login.lower() != selected.lower():
        raise GitHubError("GH_SIGNED_OUT", "GitHub did not confirm the selected account.")
    return Identity(token=token, id=number, login=login, name=clean_name(data.get("name")) or login)


def repository(account: Identity, repo: str, *, expected_id=None) -> dict:
    """What ``owner/name`` is on GitHub for this account: ``{state: missing}`` (404: none, or one it may not see),
    ``{state: found, id, fullName, url, defaultBranch, canPush, owner, ownerType, public}`` (``fullName`` its canonical
    name, ``owner`` its owner's login, ``ownerType`` ``User`` or ``Organization``), or ``{state: unknown, status,
    retryAfter?}`` when GitHub did not say (a 403, a rate limit, a timeout): never taken for missing."""
    gh = find_gh()
    if gh is None:
        raise GitHubError("GH_MISSING", "The GitHub CLI (gh) is not installed.")
    try:
        if not valid_repo(repo):
            raise GitHubError("INVALID_ARGUMENTS", "Invalid repository name.")
        status, headers, data = _api(gh, f"repos/{repo}", account.token)
        if _positive(expected_id) and (
            status == 404 or (status == 200 and isinstance(data, dict) and data.get("id") != expected_id)
        ):
            alternate = _api(gh, f"repositories/{expected_id}", account.token)
            if alternate[0] != 404:
                status, headers, data = alternate
    except GitHubError as error:
        if error.code != "GITHUB_UNAVAILABLE":
            raise
        return {"state": "unknown", **error.details()}
    if status == 404:
        return {"state": "missing"}
    if status == 401:
        raise GitHubError("GH_SIGNED_OUT", "GitHub refused the CLI's sign-in; sign in again.", status=status)
    if status != 200 or not isinstance(data, dict):
        return {"state": "unknown", **_unavailable(status, headers, "").details()}
    branch, full = data.get("default_branch"), data.get("full_name")
    permissions = data.get("permissions") if isinstance(data.get("permissions"), dict) else {}
    owner = data.get("owner") if isinstance(data.get("owner"), dict) else {}
    login, kind = owner.get("login"), owner.get("type")
    if not _positive(data.get("id")) or not (isinstance(full, str) and valid_repo(full)):
        return {"state": "unknown", "status": status}
    if not (isinstance(login, str) and LOGIN.match(login) and isinstance(kind, str)):
        return {"state": "unknown", "status": status}
    return {
        "state": "found",
        "id": data["id"],
        "fullName": full,
        "url": f"https://{HOST}/{full}",
        "defaultBranch": branch if isinstance(branch, str) and BRANCH.match(branch) else None,
        "canPush": permissions.get("push") is True,
        "owner": login,
        "ownerType": kind,
        "public": data.get("private") is False and data.get("visibility", "public") == "public",
    }


def create(account: Identity, repo: str) -> int:
    gh = find_gh()
    if not gh or not valid_repo(repo) or repo.split("/")[0].lower() != account.login.lower():
        raise GitHubError("OTHER_ACCOUNT", "Choose your own repository.")
    code, out, _ = _run(
        gh,
        [
            "api",
            "--hostname",
            HOST,
            "--method",
            "POST",
            "-f",
            "name=" + repo.split("/")[1],
            "-F",
            "private=false",
            "--",
            "user/repos",
        ],
        account.token,
    )
    try:
        data = json.loads(out)
    except ValueError:
        data = None
    if (
        code
        or not isinstance(data, dict)
        or not _positive(data.get("id"))
        or not valid_repo(data.get("full_name"))
        or data["full_name"].lower() != repo.lower()
        or data.get("private") is not False
    ):
        raise GitHubError("CREATE_UNKNOWN", "Check whether GitHub created the repository before trying again.")
    return data["id"]


def accounts() -> list[str]:
    gh = find_gh()
    if not gh:
        return []
    args = [
        "auth",
        "status",
        "--hostname",
        HOST,
        "--json",
        "hosts",
        "--jq",
        '.hosts["github.com"][] | select(.state=="success") | .login',
    ]
    _, out, _ = _run(gh, args, None, local=True)
    if (github_setup.config() / "hosts.yml").is_file():
        _, managed, _ = _run(gh, args, None, local=True, managed=True)
        out += "\n" + managed
    return list(dict.fromkeys(name for name in out.splitlines() if LOGIN.fullmatch(name)))


def valid_repo(repo) -> bool:
    """Whether ``repo`` is ``owner/name`` as GitHub allows them."""
    if not isinstance(repo, str) or repo.count("/") != 1:
        return False
    owner, name = repo.split("/")
    return (
        bool(LOGIN.match(owner) and REPO_NAME.match(name))
        and not name.startswith("-")
        and name not in (".", "..")
        and not name.endswith(".git")
    )


def clean_name(value) -> str | None:
    """A display or copyright name fit for public metadata, or None: text, one line, at most ``MAX_NAME_CHARS``, and
    nothing shaped like an email address."""
    if not isinstance(value, str):
        return None
    text = " ".join(value.split())
    if not text or len(text) > MAX_NAME_CHARS or EMAIL_SHAPED.search(text) or not text.isprintable():
        return None
    return text


def scrub(text: str, token: str | None = None) -> str:
    """``text`` without the token or anything shaped like a GitHub token, shortened."""
    if token:
        text = text.replace(token, "[token]")
    return _TOKENS.sub("[token]", text).strip()[:MAX_ERROR_CHARS]


def _api(gh: str, path: str, token: str) -> tuple[int | None, dict, object]:
    """``(status, headers, parsed body)`` of one GET to the REST API (``gh api --include``: gh prints the status line
    and headers before the body, also for an error status)."""
    code, output, error = _run(gh, ["api", "--include", "--hostname", HOST, "--", path], token)
    head, _, body = output.replace("\r\n", "\n").partition("\n\n")
    lines = head.split("\n")
    match = _STATUS.match(lines[0]) if lines else None
    if match is None:
        if code != 0 and "auth login" in error:
            raise GitHubError("GH_SIGNED_OUT", "The GitHub CLI is not signed in to github.com.")
        raise GitHubError("GITHUB_UNAVAILABLE", "GitHub could not be reached: " + (scrub(error, token) or "no answer."))
    headers = {}
    for line in lines[1:]:
        name, _, value = line.partition(":")
        headers[name.strip().lower()] = value.strip()
    try:
        data = json.loads(body) if body.strip() else None
    except ValueError:
        data = None
    return int(match.group(1)), headers, data


def _unavailable(status: int | None, headers: dict, message: str) -> GitHubError:
    """A GitHub answer that is neither yes nor no, with when to try again."""
    retry = None
    if headers.get("retry-after", "").isdigit():
        retry = int(headers["retry-after"])
    elif headers.get("x-ratelimit-remaining") == "0" and headers.get("x-ratelimit-reset", "").isdigit():
        retry = max(0, int(headers["x-ratelimit-reset"]) - int(time.time()))
    text = message or f"GitHub answered HTTP {status}."
    return GitHubError("GITHUB_UNAVAILABLE", text, status=status, retry_after=retry)


def _run(gh: str, args: list[str], token: str | None, *, local=False, managed=False) -> tuple[int, str, str]:
    """``(exit code, output, error text)`` of one ``gh`` command: no prompt, no pager, no update check, github.com,
    and with ``token`` that account alone."""
    environment = {key: value for key, value in os.environ.items() if not ((token or local) and key in TOKEN_VARIABLES)}
    environment.update(
        {
            "GH_HOST": HOST,
            "GH_PROMPT_DISABLED": "1",
            "GH_NO_UPDATE_NOTIFIER": "1",
            "GH_NO_EXTENSION_UPDATE_NOTIFIER": "1",
            "GH_SPINNER_DISABLED": "1",
            "GH_PAGER": "",
            "NO_COLOR": "1",
        }
    )
    if managed:
        environment["GH_CONFIG_DIR"] = str(github_setup.config())
    if token:
        environment["GH_TOKEN"] = token
    try:
        completed = subprocess.run(
            [gh, *args], env=environment, stdin=subprocess.DEVNULL, capture_output=True, timeout=TIMEOUT
        )
    except subprocess.TimeoutExpired as exc:
        raise GitHubError("GITHUB_UNAVAILABLE", f"GitHub did not answer within {TIMEOUT} seconds.") from exc
    except OSError as exc:
        raise GitHubError("GH_MISSING", f"The GitHub CLI could not run: {exc.strerror or exc}.") from exc
    output = completed.stdout[:MAX_OUTPUT_BYTES].decode("utf-8", "replace")
    return completed.returncode, output, completed.stderr[-4000:].decode("utf-8", "replace")


def _positive(value) -> bool:
    return isinstance(value, int) and not isinstance(value, bool) and value > 0
