"""What the studio profile's tests share: two profiles in an isolated home, and Hermes stood in for."""

import json
import sys
import unittest
import unittest.mock
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.setup import studio_profile as sp  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402 - the repository root goes on sys.path first


def read_profile_config(home):
    """The tests' profiles write config.yaml as JSON (YAML reads it the same)."""
    try:
        return json.loads((home / "config.yaml").read_text())
    except FileNotFoundError:
        return {}


def read_profile_env(home):
    try:
        lines = (home / ".env").read_text().splitlines()
    except FileNotFoundError:
        return {}
    return dict(line.split("=", 1) for line in lines if "=" in line)


class StudioFixture(unittest.TestCase):
    """A profile the plugin was installed into, a studio profile to finish, and Hermes's commands played on it."""

    def setUp(self):
        root = self.base = isolated_home(self).base
        self.home = root / "profiles" / "work"  # where the user installed the plugin
        self.target = root / "profiles" / sp.STUDIO_PROFILE
        (self.home / "plugins" / "my-provider").mkdir(parents=True)
        (self.home / "plugins" / "my-provider" / "plugin.yaml").write_text("name: my-provider\nkind: model-provider\n")
        (self.home / "plugins" / "other").mkdir()
        (self.home / "plugins" / "other" / "plugin.yaml").write_text("name: other\nkind: tool\n")
        self.commands = []
        self.notifications = []
        for name, effect in (
            ("prepare_profile", self.prepare_profile),
            ("notify_profile_created", self.notifications.append),
            ("read_profile_config", read_profile_config),
            ("read_profile_env", read_profile_env),
            ("provider_env_keys", lambda: {"MY_PROVIDER_API_KEY"}),
        ):
            patch = unittest.mock.patch.object(sp.hermes_api, name, side_effect=effect)
            patch.start()
            self.addCleanup(patch.stop)

    @staticmethod
    def prepare_profile(staging, *, description, soul):
        (staging / "profile.yaml").write_text(f"description: '{description}'\n")
        (staging / "SOUL.md").write_text(soul)
        (staging / "config.yaml").write_text('{"model": {"provider": "example"}}')

    def created(self, description=sp.DESCRIPTION):
        """An existing profile created before setup staged its preferences."""
        self.target.mkdir(parents=True)
        (self.target / "profile.yaml").write_text(f"description: '{description}'\n")
        (self.target / "SOUL.md").write_text("default soul")
        (self.target / "config.yaml").write_text("{}")

    @staticmethod
    def read_config(target):
        return json.loads((target / "config.yaml").read_text())

    # The settings a repair decides from the profile's config: `config set` and `unset` are played on the file for these.
    KEPT_SETTINGS = {
        "agent.max_turns": int,
        "compression.threshold_tokens": int,
        "agent.disabled_toolsets": str,  # Hermes keeps the JSON text it was given
        "terminal.cwd": str,
    }

    def run_command(self, target, *args):
        self.commands.append((target, args))
        if args[:2] == ("config", "set") and args[2] in self.KEPT_SETTINGS:
            section, key = args[2].split(".")
            config = self.read_config(target)
            config.setdefault(section, {})[key] = self.KEPT_SETTINGS[args[2]](args[3])
            (target / "config.yaml").write_text(json.dumps(config))
        if args[:2] == ("config", "unset") and args[2] in self.KEPT_SETTINGS:
            section, key = args[2].split(".")
            config = self.read_config(target)
            config.get(section, {}).pop(key, None)
            (target / "config.yaml").write_text(json.dumps(config))

    def finish(self, *, create=False, run=None):
        return sp.finish(
            self.home,
            target=self.target,
            enabled=["my-provider", "other", "gone"],
            run=run or self.run_command,
            create=create,
        )
