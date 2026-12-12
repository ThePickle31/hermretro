"""A fake ``gh`` answering from a fixture file, and local bare repositories standing in for GitHub's
(``publish_git.remote_url`` points at them: local transports only in tests, as installs allow them)."""

import json
import os
import stat
import sys
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.catalog import build_record, game_card, layout
from backend.library.publish import package, publish_copy, publish_git, publish_tools
from backend.catalog.publish import publish_github
from backend.catalog.project import file_sha256
from tests.support import git, isolated_home, make_library_game, make_rom, recorded_build

CHAT = "chat-publish"
TOKEN = "gho_" + "T0k3n" * 8  # a fake token, shaped like gh's
ACCOUNT = {"id": 4242, "login": "pixel-maker", "name": "Pixel Maker"}
REPO = "pixel-maker/Space-Game"
NOREPLY = "4242+pixel-maker@users.noreply.github.com"

FAKE_GH = """#!{python}
import json, os, sys

fixture = json.load(open(os.environ["FAKE_GH"]))
args = sys.argv[1:]
with open(os.environ["FAKE_GH"] + ".log", "a") as log:
    log.write(json.dumps({{"args": args, "token": os.environ.get("GH_TOKEN"), "other": os.environ.get("GITHUB_TOKEN"),
                          "prompt": os.environ.get("GH_PROMPT_DISABLED"), "host": os.environ.get("GH_HOST")}}) + "\\n")
if args[:2] == ["auth", "token"]:
    if fixture.get("token"):
        print(fixture["token"])
        sys.exit(0)
    print("no oauth token found for github.com", file=sys.stderr)
    sys.exit(1)
if args[:1] == ["api"]:
    answer = fixture["api"].get(args[-1], {{"status": 404, "body": {{"message": "Not Found"}}}})
    if answer.get("broken"):
        print(answer["broken"], file=sys.stderr)
        sys.exit(1)
    head = ["HTTP/2.0 %d Status" % answer["status"]] + ["%s: %s" % item for item in answer.get("headers", {{}}).items()]
    sys.stdout.write("\\r\\n".join(head) + "\\r\\n\\r\\n" + json.dumps(answer.get("body")))
    sys.exit(0 if answer["status"] < 400 else 1)
sys.exit(2)
"""


def prepare_release(root: Path, last_build: dict | None, *, source=True, checkout=None) -> dict:
    """Stage an ordinary GitHub release. Optionally keep the reviewed files for a local installation."""
    written = {"version": "0.0.1", "notes": "First.", "date": "2026-12-10", "fields": {"license": "MIT"}}
    with publish_copy.staging(root) as work:
        copy = work / "game"
        report = package.prepare(root, copy, {"lastBuild": last_build}, source, written)
        if checkout is not None:
            for item in report["manifest"]:
                name = item["path"]
                (checkout / name).parent.mkdir(parents=True, exist_ok=True)
                (checkout / name).write_bytes((copy / name).read_bytes())
        return report


class PublishBase(unittest.TestCase):
    """A library game bound to ``CHAT``, ready to publish, a fake ``gh`` signed in as ``ACCOUNT`` and a GitHub of
    local bare repositories."""

    def setUp(self):
        self.home = isolated_home(self)
        self.game_id, self.root = make_library_game(self.home, "Space Game", chat=CHAT)
        (self.root / "build" / "game.gbc").write_bytes(make_rom())
        (self.root / "README.md").write_text("# Space Game\n\nFly a tiny ship through a meteor field.\n")
        game_card.set_fields(self.root, {"license": "MIT"})
        layout.ensure(self.root)
        self.rebuild()
        self.bin, self.remotes = self.home.base / "bin", self.home.base / "remotes"
        self.bin.mkdir()
        gh = self.bin / "gh"
        gh.write_text(FAKE_GH.format(python=sys.executable))
        gh.chmod(gh.stat().st_mode | stat.S_IXUSR)
        self.fixture_file = self.bin / "gh.json"
        self.fixture = {"token": TOKEN, "api": {"user": {"status": 200, "body": dict(ACCOUNT)}}}
        self.write_fixture()
        self.enterContext(mock.patch.dict(os.environ, {"FAKE_GH": str(self.fixture_file)}))
        # Only the fake: a gh installed on this machine is never run.
        self.enterContext(mock.patch.object(publish_github, "find_gh", lambda: str(gh)))
        self.enterContext(mock.patch.object(publish_git, "remote_url", lambda repo: self.remote(repo).as_uri()))

    def rebuild(self) -> None:
        """What a successful build records: the card's ROM hash and the library's last build of the sources as they
        stand."""
        rom = self.root / "build" / "game.gbc"
        build_record.record_build(self.root, str(rom), file_sha256(rom), None)
        hermes_host.registry().upsert(str(self.root), build=recorded_build(self.root))

    def folder_bytes(self) -> dict:
        """Every file of the game folder and its bytes, its records but the folder lock included."""
        return {
            path.relative_to(self.root).as_posix(): path.read_bytes()
            for path in sorted(self.root.rglob("*"))
            if path.is_file() and path.name != game_card.LOCK_FILE
        }

    def call(self, chat: str = CHAT, **args) -> dict:
        return json.loads(publish_tools.publish_handler(args, conversation_id=chat, session_id=chat))

    def reviewed_push(self, chat: str = CHAT, **args) -> dict:
        checked = self.call(chat, action="check", **args)
        self.assertIn("review", checked, checked)
        return self.call(chat, action="push", review=checked["review"])

    def publish(self, changes: str = "First release.", **args) -> dict:
        answer = self.reviewed_push(repo=REPO, changes=changes, **args)
        self.assertTrue(answer.get("ok"), answer)
        return answer

    def write_fixture(self) -> None:
        self.fixture_file.write_text(json.dumps(self.fixture))

    def github_repo(self, repo: str = REPO, *, status: int = 200, branch: str = "main", push: bool = True,
                    number: int = 77, headers: dict | None = None, empty_bare: bool = True, private: bool = False,
                    full_name: str | None = None, owner_type: str = "User") -> Path:  # fmt: skip
        """``repo`` as GitHub's API answers it (``full_name`` its canonical name, else ``repo``), and its bare
        repository (``branch`` its default)."""
        full = full_name or repo
        body = {"id": number, "full_name": full, "default_branch": branch, "permissions": {"push": push},
                "owner": {"login": full.split("/")[0], "type": owner_type}, "private": private,
                "visibility": "private" if private else "public"}  # fmt: skip
        self.fixture["api"][f"repos/{repo}"] = {"status": status, "body": body, "headers": headers or {}}
        self.write_fixture()
        bare = self.remote(full)
        if status == 200 and empty_bare and not bare.exists():
            bare.parent.mkdir(parents=True, exist_ok=True)
            git(bare.parent, "init", "-q", "--bare", f"--initial-branch={branch}", bare.name)
        return bare

    def remote(self, repo: str) -> Path:
        return self.remotes / f"{repo}.git"

    def refs(self, repo: str = REPO) -> dict:
        output = git(self.home.base, "ls-remote", "--", self.remote(repo).as_uri())
        return {name: commit for commit, name in (line.split("\t") for line in output.splitlines()) if name != "HEAD"}

    def gh_calls(self) -> list[dict]:
        log = Path(str(self.fixture_file) + ".log")
        return [json.loads(line) for line in log.read_text().splitlines()] if log.exists() else []

    def push_from_elsewhere(self, repo: str = REPO, ref: str = "refs/heads/main") -> str:
        """Someone else's commit pushed to ``ref``: returns it."""
        other = self.home.base / "elsewhere"
        if not other.exists():
            other.mkdir()
            git(other, "init", "-q")
        (other / "note.txt").write_text(f"{ref}\n")
        git(other, "add", "-A")
        git(other, "commit", "-q", "-m", "Someone else's")
        git(other, "push", "-q", "--force", self.remote(repo).as_uri(), f"HEAD:{ref}")
        return git(other, "rev-parse", "HEAD")
