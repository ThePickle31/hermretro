# Platform and setup boundaries

Hermretro runs on macOS and Linux. Use its configured toolchain and returned paths.
When a dependency is missing use [setup](../../setup/SKILL.md).
Avoid global installations and changes inside plugin or toolchain caches.

## Check readiness

Once MCP is available, `chromatic_toolchain_doctor {}` reads metadata without executing
compilers or Python. Inspect component states, required/detected versions,
provenance, roots, and readiness for the requested task. `ready` is compatible
metadata, not a successful build or emulator session. For explicit executable
checks, select only the needed named probes:

```text
chromatic_toolchain_doctor {"tasks":["authoring","projectBuild","play"]}
chromatic_toolchain_doctor {"tasks":["play"],"probes":["cli-version","gbdk-version","emulator-import"]}
```

## Prepare what the task needs

Use the [toolchain cards](tools/toolchain.md) for component names, consent and refusal details.
Prepare only missing components with `chromatic_toolchain_prepare`. Keep the requested task and
selection when checking again. A successful doctor probe still needs the actual build or playtest.
For physical device actions use [deployment](../../deployment/SKILL.md) and get specific approval.
