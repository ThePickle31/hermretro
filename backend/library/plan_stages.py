from __future__ import annotations

import time

STAGES = ("brief", "style", "art", "title", "cover", "level", "levels")
PICKED = ("style", "title", "cover")
BUTTONS = ("D-pad", "Up", "Down", "Left", "Right", "A", "B", "Start", "Select")
WRITERS = ("user", "agent", "open")
TASK_STATES = ("done", "now", "next")

_AUTHORING = (
    "asset_import",
    "asset_update",
    "asset_delete",
    "sprite_edit",
    "palette_create",
    "palette_update",
    "palette_assign",
    "palette_paint",
    "music_compose",
    "scene_create",
    "scene_update",
    "scene_delete",
    "scene_apply",
    "actor_create",
    "actor_update",
    "actor_delete",
    "trigger_create",
    "trigger_update",
    "trigger_delete",
    "tilemap_atlas_create",
    "tilemap_create",
    "tilemap_edit",
    "tilemap_compile",
    "script_edit",
    "script_transition",
    "dialogue_update",
    "variable_set",
    "variable_delete",
)
WAITS_FOR = {
    "chromatic_project_create": ("brief",),
    "chromatic_project_create_blank": ("brief",),
    **{f"chromatic_{name}": () for name in _AUTHORING},
    "chromatic_build_report": STAGES,
}


class StageError(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def begin(record: dict) -> None:
    record["stages"] = {"approved": []}


def carry(entry: dict, record: dict) -> None:
    if isinstance(record.get("stages"), dict) and "stages" not in entry:
        entry["stages"] = record["stages"]


def state(bound) -> dict | None:
    record = bound.get("stages") if isinstance(bound, dict) else None
    if not isinstance(record, dict) or not isinstance(record.get("approved"), list):
        return None
    finished = record.get("finishedAt")
    return {
        "approved": [stage for stage in STAGES if stage in record["approved"]],
        "shown": record.get("shown") if record.get("shown") in STAGES else None,
        "held": record.get("held") is True,
        "closed": record.get("closed") is True,
        "finishedAt": finished if isinstance(finished, (int, float)) else None,
        "questions": _strings(record.get("questions"), 5, 300),
        "sheet": record.get("sheet") if isinstance(record.get("sheet"), list) else [],
        "cards": record.get("cards") if isinstance(record.get("cards"), dict) else {},
        "picked": record.get("picked") if isinstance(record.get("picked"), dict) else {},
        "tasks": record.get("tasks") if isinstance(record.get("tasks"), list) else [],
    }


def open_stage(plan: dict | None) -> str | None:
    return next((stage for stage in STAGES if stage not in plan["approved"]), None) if plan else None


def public(bound) -> dict | None:
    plan = state(bound)
    if plan is None or plan["closed"]:
        return None
    return {
        "all": list(STAGES),
        "approved": plan["approved"],
        "shown": plan["shown"],
        "questions": plan["questions"],
        "building": open_stage(plan) is None,
    }


def refusal(plan: dict | None, tool: str) -> str | None:
    current = open_stage(plan)
    if current is None or tool not in WAITS_FOR:
        return None
    if plan["held"]:
        return f"The user has not answered yet, so {tool} changed nothing. End your turn and wait for them."
    if current not in WAITS_FOR[tool]:
        return None
    return (
        f"{tool} waits for the user's approval of the {current} review, so it changed nothing. Finish that stage, "
        "show it with chromatic_plan_review and end your turn."
    )


def by_game(identifier: str):
    return lambda data: data["games"].get(identifier)


def _change(registry, find, change) -> dict:
    with registry._locked():
        data = registry.load()
        bound = find(data)
        plan = state(bound)
        if plan is None or plan["closed"]:
            raise StageError("NO_PLAN", "This game has no planning session.")
        change(plan)
        bound["stages"] = plan
        registry._save(data)
        return plan


def ask(registry, find, questions, sheet) -> dict:
    asked = _strings(questions, 5, 300)
    if not asked or len(asked) != len(questions):
        raise StageError("INVALID", "questions is one to five questions, each up to 300 characters.")
    noted = _sheet(sheet)

    def change(plan):
        if open_stage(plan) is None:
            raise StageError("NO_STAGE", "Every stage is approved: there is nothing left to ask about.")
        plan.update(questions=asked, held=True, shown=None)
        _note(plan, noted)

    return _change(registry, find, change)


def show(registry, find, stage, card: dict, sheet) -> dict:
    noted = _sheet(sheet)

    def change(plan):
        current = open_stage(plan)
        if current is None:
            raise StageError("NO_STAGE", "Every stage is approved: there is nothing left to review.")
        if stage != current:
            raise StageError("WRONG_STAGE", f"The stage to show now is {current}.")
        plan["cards"] = {**plan["cards"], stage: card}
        plan.update(shown=stage, held=True, questions=[])
        _note(plan, noted)

    return _change(registry, find, change)


def answered(registry, find, *, presented=None) -> None:
    def change(plan):
        plan.update(held=False, questions=[])
        finished = plan["finishedAt"]
        if finished is not None and isinstance(presented, (int, float)) and presented >= finished:
            plan["closed"] = True

    _change(registry, find, change)


def approve(registry, find, stage, *, rest: bool = False, pick=None) -> dict:
    def change(plan):
        if stage != plan["shown"] or stage != open_stage(plan):
            raise StageError("STALE", "That stage is not the one waiting for your review.")
        options = plan["cards"].get(stage, {}).get("options") or []
        if stage in PICKED and options:
            chosen = 0 if len(options) == 1 else pick
            if not isinstance(chosen, int) or isinstance(chosen, bool) or not 0 <= chosen < len(options):
                raise StageError("NO_PICK", "Pick one of the options first.")
            plan["picked"] = {**plan["picked"], stage: chosen}
        plan["approved"] = list(STAGES) if rest else [*plan["approved"], stage]
        plan.update(shown=None, held=False)
        if open_stage(plan) is None:
            plan["finishedAt"] = time.time()

    return _change(registry, find, change)


def progress(registry, find, tasks) -> dict:
    listed = rows(tasks, 12, {"name": 60, "state": TASK_STATES}, "tasks")
    if not listed:
        raise StageError("INVALID", "tasks lists at least one task.")

    def change(plan):
        if open_stage(plan) is not None:
            raise StageError("NOT_BUILDING", "The build's tasks are listed once every stage is approved.")
        plan["tasks"] = listed

    return _change(registry, find, change)


def _note(plan: dict, noted) -> None:
    if noted is not None:
        plan["sheet"] = noted


def text(value, limit: int) -> str | None:
    found = " ".join(value.split()) if isinstance(value, str) else ""
    return found if 0 < len(found) <= limit else None


def _strings(value, most: int, limit: int) -> list[str]:
    if not isinstance(value, list) or len(value) > most:
        return []
    return [found for found in (text(item, limit) for item in value) if found]


def rows(value, most: int, fields: dict, what: str) -> list[dict]:
    if not isinstance(value, list) or len(value) > most:
        raise StageError("INVALID", f"{what} is a list of up to {most}.")
    listed = []
    for item in value:
        item = item if isinstance(item, dict) else {}
        row = {}
        for key, rule in fields.items():
            found = text(item.get(key), rule) if isinstance(rule, int) else item.get(key)
            if found is None or (isinstance(rule, tuple) and found not in rule):
                raise StageError("INVALID", f"Each of {what} needs a valid {key}.")
            row[key] = found
        listed.append(row)
    return listed


def _sheet(value) -> list[dict] | None:
    if value is None:
        return None
    return rows(value, 30, {"section": 30, "text": 120, "by": WRITERS}, "plan")


def brief_card(value) -> dict:
    value = value if isinstance(value, dict) else {}
    title, summary = text(value.get("title"), 60), text(value.get("summary"), 600)
    plays = _strings(value.get("plays"), 8, 200)
    if not title or not summary or not plays:
        raise StageError("INVALID", "brief needs a title, a summary and plays (how the game plays, line by line).")
    return {
        "title": title,
        "summary": summary,
        "plays": plays,
        "controls": rows(value.get("controls") or [], 10, {"action": 40, "button": BUTTONS}, "brief.controls"),
        "details": rows(value.get("details") or [], 12, {"name": 30, "text": 300}, "brief.details"),
    }
