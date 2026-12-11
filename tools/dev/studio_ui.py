"""python tools/dev ui VERB: drives the sandbox's page and prints what each verb made."""

from __future__ import annotations

import argparse
import json
import os
import shlex
from pathlib import Path

import studio

VERBS = ("shot", "text", "go", "click", "hover", "scroll", "type", "key", "say", "wait", "idle", "eval", "resize",
         "theme", "reload", "errors", "url")  # fmt: skip


TAKES = {
    "go": "a page's name: go games",
    "click": "a target: a selector, a button's name or text on the page",
    "hover": "a target: a selector, a button's name or text on the page",
    "key": "the keys to press where the focus is, in order: key ArrowRight Enter, key Control+z",
    "say": "the message to send",
    "eval": "the JavaScript to run",
    "resize": "a width and, after it, a height: resize 900 700",
}


def widths(value: str) -> list[int]:
    return [int(width) for width in value.split(",")]


def themes(value: str) -> list[str]:
    names = value.split(",")
    if set(names) - {"dark", "light"}:
        raise ValueError(value)
    return names


LITERAL = "\0"  # no command-line word holds it


def arguments(ui: argparse.ArgumentParser, verbs: tuple[str, ...]) -> None:
    ui.add_argument("verb", choices=verbs)
    ui.add_argument("args", nargs="*", help="what the verb takes: a name, a target, text, a size; run: its steps")
    ui.add_argument("--full", action="store_true", help="shot: the whole scrolling page")
    ui.add_argument("--of", help="shot: only this element (a selector, a button's name or text)")
    ui.add_argument("--widths", type=widths, help="shot: one picture at each of these page widths (comma-separated)")
    ui.add_argument("--themes", type=themes, help="shot: one picture in each of these themes (dark,light)")
    ui.add_argument("--by", type=int, help="scroll: this many pixels down (up when negative), over the target if any")
    ui.add_argument("--into", help="type: the field to type into (default the message box)")
    ui.add_argument("--submit", action="store_true", help="type: press Enter after")
    ui.add_argument("--no-wait", action="store_true", help="say: return once sent, not when the turn ends")
    ui.add_argument("--ms", type=int, help="wait: this many milliseconds; key: hold each key this long")
    ui.add_argument("--timeout", type=int, help="say, wait, idle: give up after this many seconds")


def parsed(words: list[str]) -> argparse.Namespace:
    """Words and options in any order: Python 3.11's parse_args ends the words at the first option."""
    ui = argparse.ArgumentParser(prog="python tools/dev ui")
    arguments(ui, (*VERBS, "run"))
    return intermixed(ui, words, argparse.Namespace(command="ui", run=run))


def intermixed(parser: argparse.ArgumentParser, words: list[str], namespace=None) -> argparse.Namespace:
    """Words and options in any order, and every word after the first ``--`` a word as written: Python 3.11's
    intermixed parse reads options again after ``--``, so a word there that looks like one is marked until parsed."""
    cut = words.index("--") if "--" in words else len(words)
    literal = (LITERAL + word if word.startswith("-") else word for word in words[cut + 1 :])
    args = parser.parse_intermixed_args([*words[: cut + 1], *literal], namespace)
    args.args = [word.removeprefix(LITERAL) for word in args.args]
    return args


def request(args) -> tuple[str, dict]:
    """The browser call a parsed `ui` command stands for."""
    rest, verb = args.args, args.verb
    limit = {"timeout": args.timeout} if args.timeout else {}  # left out, the browser's own limit for the verb
    if verb in TAKES and not " ".join(rest).strip():
        raise studio.StudioError(f"{verb} takes {TAKES[verb]}")
    if verb == "shot":
        return verb, {
            "name": placed(rest[0]) if rest else None,
            "full": args.full,
            "target": args.of,
            "widths": args.widths,
            "themes": args.themes,
        }
    if verb == "text":
        return verb, {"target": rest[0] if rest else None}
    if verb in {"go", "click", "hover"}:
        return verb, {"page" if verb == "go" else "target": " ".join(rest)}
    if verb == "scroll":
        if not rest and args.by is None:
            raise studio.StudioError("scroll takes a target to bring into view, or --by PIXELS")
        return verb, {"target": " ".join(rest) or None, "by": args.by}
    if verb == "key":
        if args.into:
            raise studio.StudioError("key presses where the focus is: click the target first")
        return verb, {"keys": rest, "ms": args.ms}
    if verb == "type":
        return verb, {"text": " ".join(rest), "target": args.into, "submit": args.submit}
    if verb == "say":
        return verb, {"text": " ".join(rest), "wait": not args.no_wait, **limit}
    if verb == "wait":
        return verb, {"target": " ".join(rest) or None, "ms": args.ms, **limit}
    if verb == "idle":
        return verb, limit
    if verb == "eval":
        return verb, {"js": " ".join(rest)}
    if verb == "resize":
        if not all(size.isdigit() for size in rest[:2]):
            raise studio.StudioError(f"resize takes {TAKES[verb]}")
        return verb, {"width": int(rest[0]), "height": int(rest[1]) if len(rest) > 1 else None}
    if verb == "theme":
        return verb, {"mode": rest[0] if rest else "dark"}
    return verb, {}


def placed(name: str) -> str:
    """A shot named with a folder goes there, read from where the command runs; a bare name goes in the slot."""
    return str(Path(name).absolute()) if os.sep in name else name


def show(result: dict) -> None:
    for key in ("file", "text", "url"):
        if key in result:
            print(result[key])
            return
    if "files" in result:
        print("\n".join(result["files"]))
    elif result:
        print(json.dumps(result, indent=2))


class Step(argparse.ArgumentParser):
    def error(self, message: str):
        raise studio.StudioError(message)


def requests(lines: list[str]) -> list[tuple[str, dict]]:
    """Every step is read before the first runs: a mistyped one stops the run before it changes the page."""
    step = Step(add_help=False)
    arguments(step, VERBS)
    calls = []
    for line in lines:
        try:
            calls.append(request(intermixed(step, shlex.split(line))))
        except (ValueError, studio.StudioError) as error:
            raise studio.StudioError(f"step {line!r}: {error}") from error
    return calls


def play(lines: list[str], made=lambda result: None) -> None:
    for line, (verb, words) in zip(lines, requests(lines), strict=True):
        try:
            made(studio.call(verb, **words))
        except studio.StudioError as error:
            raise studio.StudioError(f"step {line!r}: {error}") from error


def run(args) -> int:
    with studio.held():
        studio.sealed()
        if args.verb == "run":
            play(args.args, show)
        else:
            verb, words = request(args)
            show(studio.call(verb, **words))
    return 0
