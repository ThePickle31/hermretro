#!/usr/bin/env python3
"""Compare (or update with --write) the live engine's tool contracts against the pinned baseline.

Starts one private engine process, enumerates every tool, and diffs name,
description, inputSchema, outputSchema and annotations against the pinned file.
The server's name and title are pinned there too.
Exits non-zero on any missing, extra, duplicate or altered contract.

    python tools/engine/reconcile_schemas.py [--write] [engine/contract/tools.json] [report.json]
"""

from __future__ import annotations

import hashlib
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from engine_dev import EngineProcess, node_discovery, paths

FIELDS = ("description", "inputSchema", "outputSchema", "annotations", "title")


def canonical_hash(value) -> str:
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def live_contracts(root: Path) -> dict:
    engine = EngineProcess(root, node=node_discovery.find_node()["path"], client_name="chromatic-studio-baseline")
    try:
        initialize = engine.start()
        tools, pages = engine.list_tools()
        return {
            "initialize": initialize,
            "tools": tools,
            "pages": pages,
        }
    finally:
        engine.close()


def pinned_document(live: dict) -> dict:
    init = dict(live["initialize"])
    server_info = {k: v for k, v in (init.get("serverInfo") or {}).items() if k != "version"}
    init["serverInfo"] = server_info
    return {"initialize": init, "tools": live["tools"], "pages": live["pages"]}


def compare(pinned_doc: dict, live: dict, pinned_path: Path) -> dict:
    pinned = pinned_doc["tools"]
    live_tools, server_info = live["tools"], live["initialize"].get("serverInfo") or {}
    pinned_names = [t["name"] for t in pinned]
    live_names = [t["name"] for t in live_tools]
    pinned_by = {t["name"]: t for t in pinned}
    live_by = {t["name"]: t for t in live_tools}
    altered = {}
    for name in sorted(set(pinned_by) & set(live_by)):
        fields = [f for f in FIELDS if pinned_by[name].get(f) != live_by[name].get(f)]
        extra_keys = sorted(set(pinned_by[name]) ^ set(live_by[name]))
        if fields or extra_keys:
            altered[name] = {"fields": fields, "key_difference": extra_keys}
    try:
        shown_path = pinned_path.resolve().relative_to(paths.PLUGIN_ROOT.resolve()).as_posix()
    except ValueError:
        shown_path = pinned_path.as_posix()
    report = {
        "pinned_file": shown_path,
        "pinned_file_sha256": hashlib.sha256(pinned_path.read_bytes()).hexdigest(),
        "pinned_tools_canonical_sha256": canonical_hash(pinned),
        "live_tools_canonical_sha256": canonical_hash(live_tools),
        "live_server_info": {key: value for key, value in server_info.items() if key != "version"},
        "pinned_server_info": pinned_doc.get("initialize", {}).get("serverInfo"),
        "pages": live["pages"],
        "pinned_count": len(pinned_names),
        "live_count": len(live_names),
        "live_unique": len(set(live_names)),
        "duplicates": sorted({n for n in live_names if live_names.count(n) > 1}),
        "missing_from_live": sorted(set(pinned_names) - set(live_names)),
        "extra_in_live": sorted(set(live_names) - set(pinned_names)),
        "order_identical": pinned_names == live_names,
        "altered": altered,
    }
    report["passed"] = (
        not report["duplicates"]
        and not report["missing_from_live"]
        and not report["extra_in_live"]
        and not altered
        and report["live_server_info"] == report["pinned_server_info"]
    )
    return report


def main() -> int:
    argv = list(sys.argv[1:])
    write_mode = "--write" in argv
    argv = [a for a in argv if a != "--write"]
    if len(argv) > 2:
        print(__doc__)
        return 2
    pinned_path = Path(argv[0]) if argv else paths.ENGINE_ROOT / "contract" / "tools.json"
    report_path = (
        Path(argv[1])
        if len(argv) == 2
        else (paths.ENGINE_ROOT / "contract" / "schema-reconcile.json" if write_mode and not argv else None)
    )
    live = live_contracts(paths.ENGINE_ROOT)
    if write_mode:
        names = [tool["name"] for tool in live["tools"]]
        if not names or len(set(names)) != len(names):
            print("Refusing to pin an empty or duplicate tool list", file=sys.stderr)
            return 1
        doc = pinned_document(live)
        pinned_path.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    report = compare(json.loads(pinned_path.read_text()), live, pinned_path)
    text = json.dumps(report, indent=2)
    print(text)
    if report_path is not None:
        report_path.write_text(text + "\n", encoding="utf-8")
    return 0 if report["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
