---
name: setup
description: "Install or repair compiler and emulator dependencies."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, setup]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:rom-debugging, hermretro:deployment]
---

# Prepare game dependencies

Use for a missing compiler, emulator or tool that cannot start. Hermes manages the plugin itself.
Keep the selected game, configuration, plugin, receipts and existing installations intact.
Hermretro supports Linux and macOS. Node.js 22 or newer normally comes with Hermes.

## Diagnose the failed step

1. Read the first failure. A missing project selection needs [selection](../game-development/references/project-selection.md).
   A compiler diagnostic in game code needs a source fix. A disabled hardware setting needs the user's decision.
   None of these calls for reinstalling anything.
2. Use `chromatic_toolchain_doctor {}` for a passive check. Read the reported paths, versions, provenance
   and task readiness. If tools cannot start, report the concrete startup error. Never create a replacement.
3. If the required component is present, check it with the relevant probe below and retry the original
   task once its cause is resolved. See [diagnostics](references/setup.md) for incompatible or interrupted installs.

## Install only missing dependencies

| User's task | What to request if missing |
| --- | --- |
| Edit source or inspect a project | No compiler or emulator |
| Build a ROM or supported web export | `["build"]` |
| Play an existing ROM locally | `["emulator"]` |
| Build and playtest | `["build","emulator"]` if both are missing |
| Find a device or flash an existing ROM | Only the device CLI below |

The plugin bundles the prebuilt GB Studio CLI. A first install of both groups on Linux x64 downloads
about 135 MB and takes about 470 MB on disk. Other systems vary.

Use `chromatic_toolchain_prepare {"components":["build","emulator"]}` with just the missing components
or an affected managed group whose probe failed. Preparation reuses healthy components and can repair
its own installation. Never replace an unowned directory.
In a source-free install chat, report a failed probe and use the Settings repair option when offered.
A requested build or playtest includes its necessary dependencies. Give one progress update. Never start
a second installer while the first is running. Respect refusal or a separately configured root. Never
install through scripts, package managers or manual downloads.

After a build install check `chromatic_toolchain_doctor {"tasks":["projectBuild"],"probes":["cli-version","gbdk-version"]}`.
For C use `cBuild` with `gbdk-version`. For play use `play` with `emulator-import`.
For an existing ROM check the emulator probe itself. The combined `play` readiness also requires the CLI
and GBDK. If the probe passes, play the ROM without installing compilers just to change that flag.
Continue the requested build or emulator run and verify its real result. For setup alone report the probes.

## In hermretro

Only a hardware request needs `chromatic_studio_device_cli {"action":"status"}`.
For `installed` or `bundled` continue. Report `unsupported` or damage without replacing files.
For `missing`, explain the proprietary download from ModRetro's npm package and show the returned terms
link. **Wait for the user to agree to those terms**, even with Hermes Approvals off. Only then call
`chromatic_studio_device_cli {"action":"install","acceptVendorTerms":true}`. Respect any additional approval
prompt and stop on denial. Verify status and use the CLI from a new chat. Use the reported location.
This installs no driver and touches no device. Follow [deployment](../deployment/SKILL.md) for each action.
