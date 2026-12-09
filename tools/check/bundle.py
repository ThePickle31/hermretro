from __future__ import annotations

from check.common import Skip, need, run, tail


def check_bundle(args) -> str:
    node = need("node")
    result = run([node, "tools/bundle/bundle.mjs", "--check"] + (["--same-esbuild"] if args.strict else []))
    output = (result.stdout + result.stderr).strip()
    if "not found" in output and not args.strict and result.returncode:
        raise Skip(output.splitlines()[-1])
    if result.returncode:
        raise AssertionError(
            tail(output) + "\nFIX: node tools/bundle/bundle.mjs, then commit desktop/plugin.js, player/frame-shim.js, "
            "page/app/rpc-names.js and page/pages/build/workflow.js with your sources (never edit them by hand)"
        )
    return output.splitlines()[-1] if output else "ok"
