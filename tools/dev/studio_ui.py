"""python tools/dev ui VERB: drives the sandbox's page and prints what each verb made."""

from __future__ import annotations

import argparse
import json
import shlex

import studio

VERBS = ("shot", "text", "go", "click", "type", "say", "wait", "idle", "eval", "resize", "theme", "reload", "errors",
         "url")  # fmt: skip


def arguments(ui: argparse.ArgumentParser, verbs: tuple[str, ...]) -> None:
    ui.add_argument("verb", choices=verbs)
    ui.add_argument("args", nargs="*", help="what the verb takes: a name, a target, text, a size; run: its steps")
    ui.add_argument("--full", action="store_true", help="shot: the whole scrolling page")
    ui.add_argument("--of", help="shot: only this element (a selector, a button's name or text)")
    ui.add_argument(
        "--widths",
        type=lambda value: [int(width) for width in value.split(",")],
        help="shot: one picture at each of these page widths (comma-separated)",
    )
    ui.add_argument(
        "--themes", type=lambda value: value.split(","), help="shot: one picture in each of these themes (dark,light)"
    )
    ui.add_argument("--into", help="type: the field to type into (default the message box)")
    ui.add_argument("--submit", action="store_true", help="type: press Enter after")
    ui.add_argument("--no-wait", action="store_true", help="say: return once sent, not when the turn ends")
    ui.add_argument("--ms", type=int, help="wait: this many milliseconds")


def call(args) -> dict:
    rest, verb = args.args, args.verb
    if verb == "shot":
        return studio.call(
            "shot",
            name=rest[0] if rest else None,
            full=args.full,
            target=args.of,
            widths=args.widths,
            themes=args.themes,
        )
    if verb == "text":
        return studio.call("text", target=rest[0] if rest else None)
    if verb in {"go", "click"}:
        return studio.call(verb, **{"page" if verb == "go" else "target": " ".join(rest)})
    if verb == "type":
        return studio.call("type", text=" ".join(rest), target=args.into, submit=args.submit)
    if verb == "say":
        return studio.call("say", text=" ".join(rest), wait=not args.no_wait)
    if verb == "wait":
        return studio.call("wait", target=" ".join(rest) or None, ms=args.ms)
    if verb == "eval":
        return studio.call("eval", js=" ".join(rest))
    if verb == "resize":
        return studio.call("resize", width=int(rest[0]), height=int(rest[1]) if len(rest) > 1 else None)
    if verb == "theme":
        return studio.call("theme", mode=rest[0] if rest else "dark")
    return studio.call(verb)


def show(result: dict) -> None:
    for key in ("file", "text", "url"):
        if key in result:
            print(result[key])
            return
    if "files" in result:
        print("\n".join(result["files"]))
    elif result:
        print(json.dumps(result, indent=2))


def steps(lines: list[str]) -> list[argparse.Namespace]:
    """Every step is read before the first runs: a mistyped one stops the run before it changes the page."""
    step = argparse.ArgumentParser(prog="python tools/dev ui run: a step", add_help=False)
    arguments(step, VERBS)
    return [step.parse_args(shlex.split(line)) for line in lines]


def run(args) -> int:
    with studio.held():
        if args.verb != "run":
            show(call(args))
            return 0
        for line, step in zip(args.args, steps(args.args), strict=True):
            try:
                show(call(step))
            except studio.StudioError as error:
                raise studio.StudioError(f"step {line!r}: {error}") from error
    return 0
