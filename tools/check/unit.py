from __future__ import annotations

from check import unit_shards
from check.common import ROOT, run, short_tmp


def check_unit(args) -> str:
    row, failure = unit_shards.run_suite(ROOT, lambda cmd, **kw: run(cmd, **kw), short_tmp(), args.unit_part)
    if failure:
        raise AssertionError(failure)
    return row
