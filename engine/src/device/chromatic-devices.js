// The devices the vendor tool lists: each a row with its player, grouped by player, and what discovery tells beside
// them: a conflict when devices share a player number, and an association issue when USB functions match no device.
import { isObject } from "../shared/values.js";
import { ChromaticDeviceError, playerConflictRecovery, associationRecovery } from "./chromatic-errors.js";
export function deviceRows(vendor) {
  const result = vendor.result;
  if (
    !isObject(result) ||
    !Array.isArray(result.devices) ||
    result.devices.length > 64 ||
    !Array.isArray(result.unmatched)
  ) {
    throw new ChromaticDeviceError(
      "CHROMATIC_DISCOVERY_SCHEMA",
      "Device discovery did not return the supported device-list shape. No device was selected.",
    );
  }
  for (const device of result.devices) {
    if (
      !isObject(device) ||
      !Number.isSafeInteger(device.player) ||
      Number(device.player) < 1 ||
      Number(device.player) > 8 ||
      !isObject(device.location) ||
      typeof device.location.bus_id !== "string" ||
      device.location.bus_id.length === 0 ||
      device.location.bus_id.length > 64 ||
      !Array.isArray(device.location.port_chain) ||
      device.location.port_chain.length === 0 ||
      device.location.port_chain.length > 16 ||
      device.location.port_chain.some((port) => !Number.isSafeInteger(port) || port < 1 || port > 255) ||
      !isObject(device.gwu2x) ||
      device.gwu2x.vendor_id !== 0x33aa ||
      device.gwu2x.product_id !== 0x0120 ||
      !isObject(device.player_function) ||
      device.player_function.vendor_id !== 0x374e ||
      device.player_function.product_id !== 0x0100 + Number(device.player)
    ) {
      throw new ChromaticDeviceError(
        "CHROMATIC_DISCOVERY_SCHEMA",
        "Discovery returned an incomplete, ambiguous, or unrecognized device identity. No device was selected.",
      );
    }
  }
  return result.devices;
}
export function groupDevicesByPlayer(devices) {
  const groups = new Map();
  for (const device of devices) {
    const player = Number(device.player);
    const group = groups.get(player) ?? [];
    group.push(device);
    groups.set(player, group);
  }
  return groups;
}
export function discoveryDiagnostics(groups, unmatched, platform) {
  const diagnostics = [...groups]
    .filter(([, devices]) => devices.length > 1)
    .map(([player]) => playerConflictRecovery(player));
  if (unmatched.length) diagnostics.push(associationRecovery(platform, unmatched));
  return diagnostics;
}
