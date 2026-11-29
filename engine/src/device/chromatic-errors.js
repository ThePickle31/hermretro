// The errors a Chromatic operation reports, with the code a caller reads, and how the user recovers from each: a
// cartridge that is not read, another player on the device, device access, association, HID and the vendor tool's own.
import { isObject } from "../shared/values.js";
export class ChromaticDeviceError extends Error {
  code;
  details;
  constructor(code, message, details) {
    super(message);
    this.code = code;
    this.details = details;
  }
}
export function required(value, name) {
  if (!value || value.length > 4096 || value.includes("\0"))
    throw new ChromaticDeviceError("CHROMATIC_INVALID_INPUT", `${name} is required.`);
  return value;
}
export const CARTRIDGE_RECOVERY =
  "Only ModRetro cartridges are supported. Ask the user to clean the contacts on their cartridge and re-seat it into Chromatic before another authorized attempt.";
export function playerConflictRecovery(player) {
  return {
    code: "CHROMATIC_PLAYER_AMBIGUOUS",
    action: "change_player_numbers",
    message: `${player === undefined ? "A player number is" : `Player ${player} is`} used by more than one Chromatic. To use these devices, give them different player numbers in the on-device settings menu, then unplug and replug Chromatic. Discover devices again before selecting one.`,
    ...(player === undefined ? {} : { diagnostics: { player } }),
  };
}
function deviceAccessRecovery(platform) {
  return {
    code: "CHROMATIC_DEVICE_ACCESS_REQUIRED",
    action: platform === "darwin" ? "check_device_access" : "install_drivers",
    message:
      platform === "darwin"
        ? "Check OS USB access and the device connection. macOS needs no additional vendor driver."
        : "Ensure the required Chromatic drivers and USB device permissions are properly installed. When setup is needed, run bundled chromatic-cli install-drivers --format json --yes through setup command install_drivers under the user's authorization for these system changes. Reuse existing permission. An installer success alone does not verify device access.",
  };
}
export function associationRecovery(platform, unmatched) {
  return {
    code: "CHROMATIC_DEVICE_ASSOCIATION_INCOMPLETE",
    action: "check_device_association",
    message: `Some Chromatic USB functions could not be associated with a complete device. ${deviceAccessRecovery(platform).message} After setup, unplug and replug Chromatic, then discover devices again.`,
    diagnostics: {
      source: "vendor-reported",
      unmatchedCount: unmatched.length,
      driverHealth: "not_checked",
      checks: [
        "Review the unmatched USB functions and their association reasons.",
        "Verify that both the GWU2X programmer and player interface appear for the intended Chromatic.",
      ],
    },
  };
}
function hidRecovery(error, causes, platform) {
  if (error.code !== "device.input_unavailable") return undefined;
  const match = /expected one accessible gamepad on the selected Chromatic, found (\d+); check HID permissions/iu.exec(
    causes,
  );
  const count = match ? Number(match[1]) : undefined;
  const matchingGamepads = Number.isSafeInteger(count) ? count : undefined;
  const status =
    matchingGamepads === 0
      ? "missing"
      : matchingGamepads !== undefined && matchingGamepads > 1
        ? "ambiguous"
        : /permission denied|access denied|LIBUSB_ERROR_ACCESS/iu.test(causes)
          ? "permission_denied"
          : "unavailable";
  const needsAccess = status === "missing" || status === "permission_denied";
  const checks = [
    platform === "linux"
      ? "Check that the selected Chromatic exposes streaming USB (VID 0x374e, PID 0x010f) and a HID gamepad with readable hidraw permissions."
      : platform === "win32"
        ? "Check that the selected Chromatic's USB and HID gamepad interfaces appear in Device Manager without device-access errors."
        : "Check that the selected Chromatic's USB and HID gamepad interfaces are visible and accessible to this application.",
  ];
  const access = deviceAccessRecovery(platform);
  return {
    code: needsAccess ? access.code : "CHROMATIC_HID_INPUT_UNAVAILABLE",
    action: needsAccess ? access.action : "check_hid_input",
    message: `${
      status === "missing"
        ? "No accessible HID gamepad was found for the selected Chromatic."
        : status === "ambiguous"
          ? "Multiple HID gamepads matched the selected Chromatic; the input association is ambiguous."
          : status === "permission_denied"
            ? "Access to the selected Chromatic's HID input was denied."
            : "The selected Chromatic's HID input is unavailable; the cause has not been established."
    } ${checks[0]} ${needsAccess ? access.message + " " : ""}After the original operation finishes, unplug and replug Chromatic, then rediscover before another authorized attempt.`,
    diagnostics: {
      source: "vendor-reported",
      component: "hid_input",
      status,
      ...(matchingGamepads === undefined ? {} : { matchingGamepads }),
      driverHealth: "not_checked",
      checks,
    },
  };
}
/** Guidance for a completed vendor failure; never dispatch recovery or retry here. */
export function vendorRecovery(error, command, platform) {
  if (command === "write-homebrew" && error.code === "feature.developer_mode_required")
    return {
      code: "CHROMATIC_DEVELOPER_MODE_REQUIRED",
      action: "use_modretro_updater",
      message: chromaticErrorMessage(error),
    };
  // Several CLI operations wrap USB access failures in a phase-specific code.
  const causes = [error.message, ...(Array.isArray(error.causes) ? error.causes : [])]
    .filter((value) => typeof value === "string")
    .join("\n");
  const deviceCommand = ["list-devices", "detect-cart", "write-homebrew", "live-demo"].includes(command);
  if (deviceCommand && error.code === "device.player_ambiguous") {
    const player = isObject(error.details) ? error.details.requested_player : undefined;
    return playerConflictRecovery(
      Number.isSafeInteger(player) && Number(player) >= 1 && Number(player) <= 8 ? Number(player) : undefined,
    );
  }
  if (command === "live-demo") {
    const hid = hidRecovery(error, causes, platform);
    if (hid) return hid;
  }
  const usbFailure = typeof error.code === "string" && /^(?:device|usb|cartridge|flash)\./u.test(error.code);
  if (
    deviceCommand &&
    (error.code === "device.permission_denied" ||
      (usbFailure &&
        /permission denied|access denied|LIBUSB_ERROR_ACCESS|install-drivers|driver (?:is )?(?:not installed|missing)/iu.test(
          causes,
        )))
  )
    return deviceAccessRecovery(platform);
  const phase = isObject(error.details) ? error.details.phase : undefined;
  if (
    ["detect-cart", "write-homebrew"].includes(command) &&
    (error.code === "cartridge.not_readable" ||
      (error.code === "cartridge.inspect_failed" && ["detect", "read_header", "probe_flash"].includes(String(phase))) ||
      error.code === "flash.unsupported" ||
      (error.code === "flash.write_failed" && phase === "identify"))
  )
    return {
      code: "CHROMATIC_CARTRIDGE_NOT_DETECTED",
      action: "clean_and_reseat_cartridge",
      message: CARTRIDGE_RECOVERY,
    };
  return undefined;
}
/** Public diagnostics never echo activation codes, credentials or raw vendor details. */
export function chromaticErrorMessage(error) {
  const value = isObject(error) ? error : {};
  const message = typeof value.message === "string" ? value.message : "The device operation failed.";
  // This changes wording only: it does not establish activation state or a safe retry.
  if (
    value.code === "feature.developer_mode_required" ||
    /developer[ -]mode|activation|not activated/iu.test(message)
  ) {
    return "Use ModRetro Updater to activate Developer Mode on this computer, then return here to install your game.";
  }
  return message
    .replace(/\bauthorization\b["']?\s*[:=]\s*[^\r\n;,]*/giu, "Authorization: [redacted]")
    .replace(/\b(?:Bearer|Basic)\s+\S+/giu, "[redacted authorization]")
    .replace(
      /\b(authorization|password|passphrase|client[_ -]?secret|secret|access[_ -]?token|refresh[_ -]?token|id[_ -]?token|token|api[_ -]?key)\b["']?\s*[:=]\s*(?:"[^"]*"|'[^']*'|[^\s,;]+)/giu,
      "$1=[redacted]",
    )
    .replace(/https?:\/\/\S+/giu, "[URL omitted]")
    .replace(/\b[A-Za-z0-9_-]{40,}\b/gu, "[redacted]")
    .replace(/[\u0000-\u001f\u007f]/gu, " ")
    .slice(0, 1000);
}
