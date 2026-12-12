# Author native project resources

Use the smallest focused tool that preserves GB Studio's native resource IDs,
unknown fields, event branches, source assets, and neighboring authored files.
[Project authoring](project-authoring.md) has worked examples for each.

## The tools by resource

Use the [tool map](tool-map.md) for names and examples. Keep numeric checkbox values, opaque collision
cells and custom event arguments intact. For a bound tilemap [replace cells with the same pixel hashes](tools/palettes.md)
to change only colours. For a same-size redraw keep the [existing asset ID](tools/art.md) or
[copy palette assignments](tools/assets.md) to a new path. See also [music and sound](music-and-sound.md).

## Relationships

Relationship queries use stable project resource identities:

```text
chromatic_world_dependencies {"node":{"type":"variable","id":"0"},"direction":"incoming","depth":2,"limit":25}
```

Page relationships with `nextCursor` → `cursor` and diagnostics with `coverage.pagination.nextCursor` →
`coverageCursor`. Advance each independently until its cursor ends. The 32 KiB limit can leave one stream
empty while the other has more. A coverage request prioritizes whole limitations and reviewed custom events,
with exact totals and returned counts. `coverage.complete` describes overall semantic coverage. Restart both
when the query or project freshness changes.

Distinguish executable relationships from conservative structural preservation
edges. Preserve extension-defined event arguments instead of assigning unknown
custom events privileged semantics. Dependency evidence never proves that a
cartridge was compiled or that runtime behavior was observed.

## Batched scene edits

For `chromatic_script_edit` or a `script.edit` operation, put `eventId` beside `target` or inside it
(`"target": {"sceneId": "<id>", "eventId": "<id>"}`). If a scene, actor, trigger, event or branch appears
twice across targets, `input` or the operation, the IDs must match or the batch applies nothing.

`chromatic_scene_apply` accepts 1–100 ordered operations, an optional `dryRun`, and an
expected project revision. A batch may reference actors or triggers created
earlier in that batch. Distributed native project resources receive deterministic
best-effort rollback on recoverable failures, not instantaneous cross-file
atomicity. Concurrent external rollback conflicts surface as
`TRANSACTION_RECOVERY_CONFLICT` instead of overwriting user changes.

For a long batch, write the operations to a JSON file (a list of operations, or an object whose `operations` is
that list) and pass its path as `operationsPath` instead of `operations`. Write it in the game's `scratch/` folder
and pass the relative path (`scratch/ops.json`): a relative path is read from the project folder. The file must be
inside the game's project (or the profile's shared scratch folder, `<Hermes home>/cache/scratch`), at most 1 MiB. hermretro reads it in place of inline `operations`; everything else about the call is the same.
Leave the file unchanged between the `dryRun` call and the one that applies it, so what is applied is what was checked.

## Dialogue, assets and custom events

Dialogue writes preserve requested text and existing page boundaries by
default. With a selected project font, successful writes return at most eight
`fitWarnings` and a compact `dialogueFit` summary. Explicit
`validation: "reject"` fails with `DIALOGUE_OVERFLOW` before writing; text is
rewritten only when `wrap: "word"` or `paginate: true` is explicitly requested.
Setting an unknown `defaultFontId` fails with `FONT_NOT_FOUND` before changing
project settings.

For new assets, choose the actual resource type and sprite profile, preserve
the project's `mono`, `mixed`, or `color` mode, and follow the distinct native
background/sprite source-color and transparency conventions. Never silently
resize, recolor, overwrite, or import a file outside the selected project.

Write game-specific behavior with existing native `EVENT_TEXT` and other
installed commands where appropriate. Preserve opaque project-defined custom
event definitions and arguments. Add an extension only when requested behavior
cannot be expressed cleanly through the existing project.
