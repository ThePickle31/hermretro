---
name: deployment
description: "Discover, capture, stream and flash a Chromatic."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, hardware, flash, cartridge]
    related_skills: [hermretro:rom-debugging, hermretro:setup]
---

# Work with a physical Chromatic

Use the main conversation and public tools only. Never operate a device for a software playtest.
**Hardware is off by default.** For `HARDWARE_DISABLED` tell the user about **Chromatic hardware tools**
in Settings > Plugins > hermretro. Stop until enabled. Never bypass a refusal, use the CLI directly or
press Install on Chromatic for the user. See [setup](../setup/SKILL.md#in-hermretro) for the separate CLI
and agreement to ModRetro's terms.

Confirm the user requested this specific operation. Hermes asks on every setup, live play, flash,
capture connection and recording start unless Approvals are off. A denial or unanswered prompt stops
that action. Turning off prompts grants no consent. Use `confirm:true` only for a specifically requested
setup, live play or write. For discovery, setup, stream and flash, give each attempt a fresh `requestId`.
Keep its operation ID. Capture uses its own identifiers.

## Choose the device and ROM

`chromatic_device {"command":"status"}` reports requirements without probing USB. For discovery use
`chromatic_device {"command":"list_devices","requestId":"<unique ID>"}`. Check diagnostics, conflicts
and unmatched devices. Select the intended `deviceToken` explicitly. Never assume player 1.
Tokens last five minutes. After reconnection, enumeration changes, expiry, accepted detection, play or
flash, rediscover and reselect. Resolve ambiguity before continuing.

For streaming or flashing, inspect the exact authorized file with `chromatic_rom_inspect`.
Show the user the device, path, `sizeBytes` and SHA-256. Pass exactly those values.

## Choose the requested action

Open only the relevant guide with `skill_view("hermretro:deployment", file_path="references/chromatic-device-testing.md")`
or the indicated shorter page.

- **Drivers or detection**. Use [setup commands](references/chromatic-device-testing.md#driver-setup-depends-on-the-platform)
  with `chromatic_setup`. Explain system-wide Linux USB access. macOS needs no driver install. Detection
  can reconfigure the FPGA. It requires separate permission.
- **Stream**. [Live play](references/chromatic-device-testing.md#stream-a-live-demo) with `chromatic_play`
  runs on the host without writing the cartridge. Confirm the duration and save handling.
- **Capture**. Use `chromatic_device_capture` and the [physical feed](references/chromatic-device-testing.md#capture-the-physical-device).
  Check permission, list matching devices and connect the selected one. macOS requires the user's enablement
  and OS permission. Audio must belong to that player. Linux is video only. Ask before recording.
  Preserve recovery downloads. A feed alone cannot identify the ROM.
- **Flash**. Verify eligibility and erasure consent below before using `chromatic_flash`.

## Prepare a first write on a new computer

For a known unactivated computer or `feature.developer_mode_required`, use the
[official updater](references/chromatic-device-testing.md#activate-with-modretro-updater).
Never ask for, accept or inspect activation codes. A generic failure cannot diagnose activation.
After the user completes activation, rediscover and apply the normal write rules.

## Check the ROM and get first-flash consent

Verify [eligibility](references/eligibility.md), including checksums for installed games. Refuse known
third-party commercial ROMs. If uncertain, ask only for missing evidence. Never substitute a different file.

Before the first flash on a device, explain that it **will erase the selected
cartridge’s existing game data, saves may be lost, and no backup is made**. Get
explicit acknowledgement and permission to write; a bare flash request is not
enough. A request that already acknowledges the loss and approves this write
satisfies it. Use that consent for later user-requested writes on the same device
without asking again; a fresh discovery token alone does not reset it.
Ask only if consent is unavailable or narrower, or device identity has changed or
is uncertain.

Every subsequent write still needs a specific user request and its own tool approval when enabled.
Use the [flash checklist](references/chromatic-device-testing.md#flash-the-exact-inspected-rom).
Report the original write outcome. Mark gameplay unverified until observed.

## Recover an interrupted action

One hardware or setup operation runs at a time. For capture use `chromatic_device_capture` with
`action:"status"` and the returned `captureId` when known. Never replay a timed-out command.
For discovery, setup, stream or flash, read `chromatic_device` with `command:"operation_status"`
using the original `operationId` or the original direct request ID if its reply was lost.
Use [recovery](references/recovery.md) for preview IDs, cancellations or missing results. Never retry an
uncertain operation, remove a reservation or infer closure from a process ID.

## Use the reported recovery guidance

Keep the original failure and distinguish process closure from verified cartridge outcome. Follow
`error.details.recovery` or `result.recovery`. Leave unknown causes unknown. See
[diagnosis](references/chromatic-device-testing.md#use-the-original-failure-to-choose-recovery).
