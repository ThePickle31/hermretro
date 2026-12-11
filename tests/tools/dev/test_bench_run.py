"""The gateway and `hermes` are stand-ins here; nothing reaches a real Hermes."""

import importlib.util
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from contextlib import ExitStack, redirect_stderr, redirect_stdout
from pathlib import Path
from unittest import mock

from tests.support import isolated_home, registered_hook

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))

import bench
import bench_chat

_spec = importlib.util.spec_from_file_location("dev_cli", TOP / "tools" / "dev" / "__main__.py")
cli = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cli)


class CurrentGatewayTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.checkout = self.root / "checkout"
        self.checkout.mkdir()
        plugins = self.root / "profiles" / "hermretro" / "plugins"
        plugins.mkdir(parents=True)
        self.link = plugins / "hermretro"
        self.link.symlink_to(self.checkout)
        clean = {key: value for key, value in os.environ.items() if key != bench.REMOTE_GATEWAY}
        self.enterContext(mock.patch.dict(os.environ, clean, clear=True))

    def check(self, answers, reload_result=0):
        reloads = []

        def reload():
            reloads.append(1)
            return reload_result

        with (
            mock.patch.object(bench.hermes, "stale_plugin", side_effect=answers) as stale,
            redirect_stdout(io.StringIO()) as output,
        ):
            try:
                bench.current_gateway(self.root, "hermretro", self.checkout, reload)
            finally:
                self.output = output.getvalue()
        for asked in stale.call_args_list:
            self.assertEqual(asked.args, ("hermretro", self.checkout))
        return len(reloads)

    def test_a_current_gateway_is_left_alone(self):
        self.assertEqual(self.check([None]), 0)

    def test_a_stale_gateway_is_reloaded_and_asked_again(self):
        self.assertEqual(self.check(["/x changed since it loaded", None]), 1)
        self.assertIn("older hermretro code (/x changed since it loaded): reloading", self.output)

    def test_still_stale_after_the_reload_refuses(self):
        with self.assertRaisesRegex(bench.BenchError, "still runs older hermretro code .* restart Hermes"):
            self.check(["old", "old"])

    def test_a_failed_reload_refuses(self):
        with self.assertRaisesRegex(bench.BenchError, "reload failed"):
            self.check(["old"], reload_result=1)

    def test_no_gateway_refuses(self):
        error = bench.hermes.GatewayError("the gateway did not answer plugin.hermretro.status: no gateway")
        with self.assertRaisesRegex(bench.BenchError, "no gateway: the games need a running gateway"):
            self.check(error)

    def test_a_profile_on_another_checkout_refuses_before_asking(self):
        other = self.root / "other"
        other.mkdir()
        self.link.unlink()
        self.link.symlink_to(other)
        with self.assertRaisesRegex(bench.BenchError, f"loads {other}, not {self.checkout}: python tools/dev live"):
            self.check(AssertionError("the gateway is not asked"))
        self.link.unlink()
        with self.assertRaisesRegex(bench.BenchError, "loads no checkout, not .*python tools/dev live"):
            self.check(AssertionError("the gateway is not asked"))

    def test_a_remote_gateway_refuses_before_asking(self):
        with mock.patch.dict(os.environ, {bench.REMOTE_GATEWAY: "wss://elsewhere.example/gateway"}):
            with self.assertRaisesRegex(bench.BenchError, f"{bench.REMOTE_GATEWAY} sends the chats .*: unset it"):
                self.check(AssertionError("the gateway is not asked"))

    def other_copy(self, plugin_root, lanes, code=0):
        report = {"hello": {"plugin_root": plugin_root}, "stats": {"lanes": lanes}}
        asked = mock.Mock(returncode=code, stdout=json.dumps(report) if code == 0 else "")
        with mock.patch.object(bench.subprocess, "run", return_value=asked):
            bench.no_other_copy_games(self.checkout)

    def test_another_copy_holding_game_workers_refuses(self):
        with self.assertRaisesRegex(bench.BenchError, r"\(/other/copy\) holds 1 game worker.*UNAVAILABLE"):
            self.other_copy("/other/copy", [{"alive": True}, {"alive": False}])

    def test_no_broker_this_checkouts_or_an_idle_other_copy_goes_ahead(self):
        self.other_copy("/other/copy", [], code=2)
        self.other_copy(str(self.checkout), [{"alive": True}])
        self.other_copy("/other/copy", [{"alive": False}])

    def cli(self, *arguments):
        error = io.StringIO()
        with (
            mock.patch.object(cli.shutil, "which", return_value="/bin/tool"),
            mock.patch.object(cli.hermes, "hermes_root", return_value=self.root),
            mock.patch.object(cli, "TOP", self.checkout),
            mock.patch.object(cli.bench.hermes, "stale_plugin", return_value="old") as stale,
            mock.patch.object(cli, "reload_profiles", return_value=0) as reload,
            mock.patch.object(cli.bench, "run") as run,
            redirect_stdout(io.StringIO()),
            redirect_stderr(error),
        ):
            self.assertEqual(cli.main(["bench", "run", *arguments]), 1)
        run.assert_not_called()
        return stale, reload, error.getvalue()

    def test_run_starts_no_game_on_a_gateway_it_cannot_bring_current(self):
        stale, reload, error = self.cli()
        reload.assert_called_once_with(self.root, ["hermretro"])  # every profile that loads hermretro
        self.assertEqual(stale.call_count, 2)
        self.assertIn("still runs older hermretro code (old): restart Hermes", error)

    def test_an_unknown_game_ends_it_before_the_gateway_is_asked(self):
        stale, reload, error = self.cli("no-such-game")
        stale.assert_not_called()
        reload.assert_not_called()
        self.assertIn("no game matches no-such-game", error)


class NoPicturesTest(unittest.TestCase):
    """The studio's own hook, asked while the command runs. The gateway's hermretro home is outside the Hermes
    root, and the gateway says where it is."""

    def setUp(self):
        home = isolated_home(self)
        os.environ.pop(bench.REMOTE_GATEWAY, None)
        self.root = home.base / "hermes"
        self.root.mkdir()
        self.status = {"plugin": {"home": str(home.home)}}
        self.enterContext(mock.patch.object(bench.hermes, "plugin_rpc", side_effect=lambda *_: self.status))

    def generates(self):
        hook = registered_hook("pre_tool_call", mock.Mock(get_config=lambda key, default=None: default))
        return hook(tool_name="image_generate", args={}, conversation_id="chat", session_id="chat") is None

    def test_the_studio_generates_nothing_while_the_command_runs(self):
        checkout, plugins = self.root / "checkout", self.root / "profiles" / "hermretro" / "plugins"
        checkout.mkdir()
        plugins.mkdir(parents=True)
        (plugins / "hermretro").symlink_to(checkout)
        seen = []
        with (
            mock.patch.object(cli.shutil, "which", return_value="/bin/tool"),
            mock.patch.object(cli.hermes, "hermes_root", return_value=self.root),
            mock.patch.object(cli, "TOP", checkout),
            mock.patch.object(cli.bench.hermes, "stale_plugin", return_value=None),
            mock.patch.object(cli.bench, "no_other_copy_games"),
            mock.patch.object(cli.bench, "run", side_effect=lambda *_: seen.append(self.generates()) or self.root),
            mock.patch.object(cli.bench, "reports", return_value={}),
            mock.patch.object(cli.bench, "table", return_value=""),
            redirect_stdout(io.StringIO()),
        ):
            self.assertEqual(cli.main(["bench", "run"]), 0)
        self.assertEqual((seen, self.generates()), ([False], True))

    def test_runs_side_by_side_each_keep_it_off(self):
        with bench.no_pictures("hermretro"):
            with self.assertRaises(KeyboardInterrupt), bench.no_pictures("hermretro"):
                raise KeyboardInterrupt
            self.assertFalse(self.generates())
        self.assertTrue(self.generates())

    def test_the_lock_is_where_the_gateway_says_whatever_the_commands_own_home(self):
        with ExitStack() as run:
            with mock.patch.dict(os.environ, {"HERMRETRO_HOME": "studio-data"}):
                run.enter_context(bench.no_pictures("hermretro"))
            self.assertFalse(self.generates())
        self.assertTrue(self.generates())

    def test_a_gateway_that_names_no_home_starts_no_run(self):
        self.status = {"plugin": {"root": "/old/checkout"}}
        with (
            self.assertRaisesRegex(bench.BenchError, "predates this checkout: restart Hermes"),
            bench.no_pictures("hermretro"),
        ):
            self.fail("the run started")


class StudioKind(unittest.TestCase):
    """`bench run` makes its games in the kind Custom games names in the gateway, which keeps it for each of its chats
    from their first turn."""

    def run_gets(self, answer):
        top = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, top, ignore_errors=True)
        with (
            mock.patch.object(cli.shutil, "which", return_value="/bin/tool"),
            mock.patch.object(cli.hermes, "hermes_root", return_value=top),
            mock.patch.object(cli.bench, "current_gateway"),
            mock.patch.object(cli.bench, "no_other_copy_games"),
            mock.patch.object(cli.bench, "no_pictures"),
            mock.patch.object(cli.bench.hermes, "plugin_rpc", side_effect=[answer]) as asked,
            mock.patch.object(cli.bench, "run", return_value=top) as run,
            mock.patch.object(cli.bench, "reports", return_value={}),
            redirect_stdout(io.StringIO()),
            redirect_stderr(io.StringIO()) as error,
        ):
            code = cli.main(["bench", "run", "bolt"])
        asked.assert_called_once_with("hermretro", "status", {"sync": False})
        if code:
            run.assert_not_called()
            return error.getvalue()
        (prompts, *_where, kind) = run.call_args.args
        self.assertEqual([prompt.stem for prompt in prompts], ["2-bolt"])
        return kind

    def test_run_makes_its_games_in_the_kind_the_gateways_switch_names(self):
        self.assertEqual(self.run_gets({"flags": []}), "gbstudio")
        self.assertEqual(self.run_gets({"flags": ["benchmark", "custom_games"]}), "gbdk")

    def test_a_gateway_that_does_not_answer_starts_no_run(self):
        said = self.run_gets(bench.hermes.GatewayError("the gateway did not answer"))
        self.assertIn("the gateway did not answer: restart Hermes, then run again", said)

    def test_no_option_asks_for_another_kind_than_the_switch(self):
        with redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
            cli.main(["bench", "run", "--custom-games"])


class GamesTest(unittest.TestCase):
    def test_the_committed_games_name_no_kind(self):
        prompts = bench.games([])
        self.assertEqual(
            [prompt.stem for prompt in prompts], ["1-lantern", "2-bolt", "3-starling", "4-burrow", "5-tidepool"]
        )
        for prompt in prompts:
            text = prompt.read_text(encoding="utf-8")
            self.assertIn("Make a new Game Boy Color game", text)
            for kind in ("GB Studio", "GBDK", " in C"):
                self.assertNotIn(kind, text)

    def test_choosing_games_by_name(self):
        self.assertEqual([prompt.stem for prompt in bench.games(["bolt", "tide"])], ["2-bolt", "5-tidepool"])
        with self.assertRaises(bench.BenchError):
            bench.games(["nothing"])


class RunTest(unittest.TestCase):
    """`run` with a stand-in `hermes` on PATH that prints its arguments and a session id, as a quiet chat does."""

    def setUp(self):
        folder = Path(tempfile.mkdtemp()).resolve()
        self.addCleanup(shutil.rmtree, folder, ignore_errors=True)
        self.folder = folder
        bin_ = folder / "bin"
        bin_.mkdir()
        hermes = bin_ / "hermes"
        # Each stand-in waits (up to 10 s) until both have started, so they finish only when run side by side.
        hermes.write_text(
            '#!/bin/sh\nif [ "$3" = config ]; then\n'
            '  if [ -n "$BENCH_CWD" ]; then echo "$BENCH_CWD"; exit 0; fi\n'
            '  echo "Config key not set: $5"; exit 1\nfi\n'
            'echo "$@"\npwd\nprompt="$5"\nname=$(basename "$prompt" .txt)\n'
            'touch "$BENCH_STARTED/$name"\ni=0\n'
            'while [ "$(ls "$BENCH_STARTED" | wc -l)" -lt 2 ] && [ $i -lt 100 ]; do sleep 0.1; i=$((i + 1)); done\n'
            'if [ "$(ls "$BENCH_STARTED" | wc -l)" -lt 2 ]; then echo alone; exit 4; fi\n'
            'if [ "$name" = "2-fails" ]; then echo boom >&2; exit 3; fi\n'
            'echo "Done."\necho\necho "session_id: local-$name"\n',
            encoding="utf-8",
        )
        started = folder / "started"
        started.mkdir()
        hermes.chmod(0o755)
        patcher = mock.patch.dict(
            os.environ, {"PATH": f"{bin_}{os.pathsep}{os.environ['PATH']}", "BENCH_STARTED": str(started)}
        )
        patcher.start()
        self.addCleanup(patcher.stop)
        self.prompts = []
        for name in ("1-works", "2-fails"):
            prompt = folder / f"{name}.txt"
            prompt.write_text(f"Make {name}.\n", encoding="utf-8")
            self.prompts.append(prompt)

    def test_runs_every_game_at_once_and_records_each_session(self):
        with mock.patch("sys.stdout"):
            folder = bench.run(self.prompts, "hermretro", self.folder / "home", self.folder / "runs", None, "gbstudio")
        record = json.loads((folder / "run.json").read_text(encoding="utf-8"))
        works, fails = record["games"]["1-works"], record["games"]["2-fails"]
        self.assertEqual((works["exit"], works["session"]), (0, "local-1-works"))
        self.assertEqual((fails["exit"], fails["session"]), (3, None))
        self.assertEqual((works["prompt"], record["kind"]), ("Make 1-works.\n", "gbstudio"))
        self.assertEqual(record["home"], str((self.folder / "home").resolve()))
        self.assertLessEqual(works["started"], works["ended"])
        log = (folder / "1-works.log").read_text(encoding="utf-8").splitlines()
        prompt = self.prompts[0]
        self.assertEqual(log[0], f"-p hermretro chat --query-file {prompt} --oneshot -Q --reasoning high")
        # Each chat starts in the profile's working folder, as a studio chat does, not in the checkout: with no
        # terminal.cwd set, the studio's own.
        self.assertEqual(Path(log[1]).resolve(), (self.folder / "home" / "workspace").resolve())
        self.assertEqual(record["cwd"], str(self.folder / "home" / "workspace"))
        self.assertIn("boom", (folder / "2-fails.log").read_text(encoding="utf-8"))

    def test_each_chat_is_sent_its_prompt_as_written_and_the_run_records_the_kind_it_is_held_to(self):
        with mock.patch("sys.stdout"):
            folder = bench.run(self.prompts, "hermretro", self.folder / "home", self.folder / "runs", None, "gbdk")
        record = json.loads((folder / "run.json").read_text(encoding="utf-8"))
        self.assertEqual(record["kind"], "gbdk")
        self.assertEqual(list(folder.glob("*.txt")), [])
        for prompt in self.prompts:
            with self.subTest(prompt=prompt.stem):
                self.assertEqual(record["games"][prompt.stem]["prompt"], f"Make {prompt.stem}.\n")
                log = (folder / f"{prompt.stem}.log").read_text(encoding="utf-8").splitlines()
                self.assertEqual(log[0], f"-p hermretro chat --query-file {prompt} --oneshot -Q --reasoning high")

    def test_the_chats_start_in_the_profiles_working_folder(self):
        home, checkout, games = self.folder / "home", self.folder / "checkout", self.folder / "games"
        (checkout / "notes").mkdir(parents=True)
        games.mkdir()
        with mock.patch.dict(os.environ, {"BENCH_CWD": str(games)}):
            self.assertEqual(bench_chat.workspace("hermretro", home, checkout), (games, None))
        with mock.patch.dict(os.environ, {"BENCH_CWD": str(checkout / "notes")}):
            cwd, why = bench_chat.workspace("hermretro", home, checkout)
        self.assertEqual(
            (cwd, why),
            (
                home / "workspace",
                f"terminal.cwd {checkout / 'notes'} is inside a checkout of hermretro, so the chats start in "
                f"{home / 'workspace'}",
            ),
        )
        with mock.patch.dict(os.environ, {"BENCH_CWD": str(games / "gone")}):
            self.assertIn("is not a folder", bench_chat.workspace("hermretro", home, checkout)[1])
        self.assertIn("is not set", bench_chat.workspace("hermretro", home, checkout)[1])

    def test_another_worktree_of_the_checkout_is_the_checkout(self):
        main, worktree = self.folder / "main", self.folder / "worktree"
        main.mkdir()
        for command in (
            ["init", "-q"],
            ["-c", "user.name=t", "-c", "user.email=t@example.com", "commit", "-q", "--allow-empty", "-m", "x"],
            ["worktree", "add", "-q", str(worktree)],
        ):
            subprocess.run(["git", "-C", str(main), *command], check=True, capture_output=True)
        with mock.patch.dict(os.environ, {"BENCH_CWD": str(main)}):
            cwd, why = bench_chat.workspace("hermretro", self.folder / "home", worktree)
        self.assertEqual(cwd, self.folder / "home" / "workspace")
        self.assertIn("inside a checkout of hermretro", why)
