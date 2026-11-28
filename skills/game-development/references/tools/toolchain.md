# The toolchain

These tools check and install what building and playing a game need on this computer: the GB Studio CLI and GBDK
for builds, Python with PyBoy for the local emulator. Everything goes into hermretro's own folder in the Hermes home.
Follow the [setup skill](../../../setup/SKILL.md) for any setup work: it holds what to install for which task and
what never to do instead.

## `chromatic_toolchain_doctor`

Reads the installed components' metadata and reports readiness for each task, without running anything. Named probes
run the compiler or import the emulator for real.

- **Inputs:** `tasks`: which readiness to report (`authoring`, `projectBuild`, `cBuild`, `play`, `desktop`); omit
  for the default set. `probes`: `cli-version`, `gbdk-version`, `emulator-import`; omit for metadata only.
- **Use it:** when a build or the emulator reports missing tools, before `chromatic_toolchain_prepare`; after it, with
  the probes, to verify. `ready` is compatible metadata, not a working build: when the request includes a build, the
  real build is the check. `roots.setupRoot` should be `~/.hermes/hermretro/.cache/toolchain` (or a root the user
  configured); if it points anywhere else, stop and report it.
- **Example:** `chromatic_toolchain_doctor {"tasks": ["projectBuild", "play"], "probes": ["cli-version", "gbdk-version", "emulator-import"]}`
- **More:** [check readiness](../platform-and-setup.md#check-readiness),
  [setup in hermretro](../../../setup/SKILL.md#in-hermretro).

## `chromatic_toolchain_prepare`

Installs the missing compiler or emulator components through the plugin's managed setup, each download checked
against pinned SHA-256 digests. It never installs plugins or device drivers.

- **Inputs:** `components`: `["build"]` to build or preview a game, `["emulator"]` to play an existing ROM, both to
  build and playtest.
- **Use it:** when `chromatic_toolchain_doctor` (or a build) reports missing dependencies for the task the user asked
  for; that request already covers the setup, so add no approval step. A first install downloads about 0.7 GB and
  can take minutes: tell the user once and do not call it again meanwhile. Then verify with the doctor's probes and
  continue the original build or preview. Never install these tools another way (setup scripts, `pip`, `npm`, a
  manual download): a manual install is not recognised.
- **Results:** `success` with `stage` `ready`: continue the original task. `incomplete`: finished components are
  kept; read the result before any retry. `blocked`: the session uses a separately configured toolchain, or the plan
  cannot apply; keep that installation and report it.
- **Refusals:** `OPERATION_IN_PROGRESS`: another setup or hardware operation is running on this computer; wait for
  it, never start a replacement. `WORKER_STILL_RUNNING`: the page's last installer did not confirm it stopped; the
  user quits and reopens Hermes before any new setup. `PARENT_ONLY`: a delegated subagent called it; setup runs in
  the main conversation.
- **Example:** `chromatic_toolchain_prepare {"components": ["build", "emulator"]}`
- **More:** [install only missing dependencies](../../../setup/SKILL.md#install-only-missing-dependencies),
  [prepare what the task needs](../platform-and-setup.md#prepare-what-the-task-needs).
