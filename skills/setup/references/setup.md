# Check a toolchain installation

Use the [setup workflow](../SKILL.md) for the smallest supported installation. The editor is separate.

## Bundled compiler

The plugin includes the GB Studio 4.3.2 command-line compiler and GBVM. Setup checks the bundled
archive against its pinned SHA-256, unpacks it and verifies the version. `BUILD.json` records the source
revisions, patches and lock digest. Setup downloads native GBDK tools and PyBoy 2.7.0 as needed.
It reuses a working source-built CLI and leaves older caches and separate roots intact.

A damaged bundled archive requires plugin repair through Hermes. Report it and stop. Never fall back
to a source build or try to reinstall the plugin as ordinary dependency setup.

## Read doctor results correctly

Setup planning and MCP `chromatic_toolchain_doctor` use the
same dependency definitions. Default detection reads bounded files and version metadata; it
does not run compilers, import Python packages, load a ROM, or install anything.

Each component reports `ready`, `missing`, `broken`, `incompatible`, or
`unsupported`, its required and detected version, selected path, provenance,
evidence, and next steps. `ready` means **compatible metadata**, not executable
health or a successful game build. Missing version evidence is not silently
treated as readiness; the bundled engine alone has no version, and is ready
when its files are there.

Check only the task in question. The doctor's `roots.setupRoot` identifies the selected installation.
The default is the toolchain inside hermretro's cache. A configured root can differ. Do not switch it,
overwrite unowned folders, edit receipts or change the active toolchain to work around an error.

## Failure, retry, and cancellation

In a chat for a game installed without source, the doctor can run but preparation is refused
(`INSTALLED_WITHOUT_SOURCE`). Report the failed probe and point to **Repair game tools** in Settings
when offered. Do not try to repair it from that chat.

For a broken or incompatible component, check the path and run the relevant probe. If the managed
component fails, prepare only its group and probe again. Keep an external installation intact.
For an emulator alone, judge `emulator-import` separately from the combined `play` readiness.

- `ready` after preparation means run the named probes and then the original task.
- `incomplete` preserves components that finished. Read the first failure and check the remaining
  component. Retry it only once the cause is resolved.
- `blocked` can mean a separately configured installation or an inapplicable plan. Report which and stop.
- `OPERATION_IN_PROGRESS` means another operation owns the computer. Let it finish.
  `WORKER_STILL_RUNNING` means the previous installer could not confirm closure. Follow the tool's
  recovery instructions before starting any replacement. Do not clear a lock by hand.
- After cancellation, verify what finished with the doctor. Keep the original failure and distinguish
  an unsupported target or a missing dependency from a game build error.

See the [tool cards](../../game-development/references/tools/toolchain.md) for arguments and refusals.

## Preparation is not activation or gameplay acceptance

Building and playing locally require no hardware CLI. Its passive status returns the relevant location.
Installation needs separate agreement to ModRetro's terms. Driver setup, activation in ModRetro Updater,
USB capture, streaming and writes each have their own [device workflow](../../deployment/SKILL.md).
A successful setup does not verify any of those operations or the game's behaviour.
