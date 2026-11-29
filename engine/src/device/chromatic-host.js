// The host a Chromatic is used from, as the device tool reports it.
import { selectChromaticTarget } from "../../scripts/chromatic-runtime.mjs";
/** What the host offers the Chromatic: its platform and architecture, whether a bundled vendor target runs on it, the
 * plugin's support for it, its driver setup and its runtime prerequisites. */
export function hostSupport(options) {
  const platform = options.platform ?? process.platform;
  const arch = options.arch ?? process.arch;
  let backend;
  try {
    backend = {
      supported: true,
      target: selectChromaticTarget(options),
      verification: "performed-before-each-vendor-command",
    };
  } catch (error) {
    backend = { supported: false, reason: error instanceof Error ? error.message : String(error) };
  }
  return {
    platform,
    arch,
    backend,
    pluginPlatformSupport:
      platform === "win32"
        ? arch === "x64"
          ? "experimental"
          : "unsupported"
        : "separate-from-vendor-binary-availability",
    drivers: {
      status: platform === "darwin" ? "not_required" : "not_checked",
      requirement:
        platform === "darwin"
          ? "No vendor driver installation is required on macOS."
          : platform === "linux"
            ? "The plugin requests OS consent through pkexec to run the bundled udev-rule installer. A desktop polkit agent is required; no terminal/password fallback is used."
            : platform === "win32"
              ? "The plugin requests Windows administrator consent for the bundled Gowin driver command. Its result reports the observed vendor exit status; vendor console output and driver health are not available through this route."
              : "No supported vendor driver setup is available for this platform.",
      statusProbeAvailable: false,
    },
    runtimePrerequisites:
      platform === "win32"
        ? {
            status: "not_checked",
            required: ["VCRUNTIME140.dll", "Universal C Runtime"],
            bundled: false,
            note: "These Windows prerequisites must be available before the vendor executable can start. Driver setup does not install them.",
          }
        : { status: "described-by-backend-target" },
  };
}
