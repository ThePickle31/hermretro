// The stock GB Studio 4.3.2 web player can run make:rom's output when the web build would use
// the same game code and settings. Unknown compiler bytes and project formats keep make:web.
import { lstat } from "node:fs/promises";
import path from "node:path";
import { observeReviewedCompiler } from "./reviewed-compiler.js";
import { entries, readResource, RESOURCE_TOPS, settingsResources } from "./gb-studio-settings.js";

const PROFILE = {
  id: "gb-studio-4.3.2",
  files: [
    ["out/cli/gb-studio-cli.js", 3609876, "78961636939edb44b0539ae26badfa07055be38124dbf08e3b84ec5608a2e627"],
    ["out/cli/buildWorker.js", 4103789, "43a2d6ff1146dd1fcafc97c2b3b94dc05a414774d75437500bbc3853f4c20a5f"],
    [
      "appData/webTemplates/binjgb/index.html",
      1149,
      "2ceb6b8e194d9cf3e9da0988c5c48d2babfed5d5a2a0f9feb8f8220a510e2771",
    ],
    [
      "appData/webTemplates/binjgb/gbstudio.web-template.json",
      108,
      "84b083934f3925c3cec45cf6a169369a552da74b2973f16363e125271d755e28",
    ],
    [
      "appData/webTemplates/binjgb/css/style.css",
      6607,
      "5a1d25ef322248b938a0b69a586ac742ae454d921af257579c4e04a90891f62d",
    ],
    [
      "appData/webTemplates/binjgb/js/script.js",
      39668,
      "b6e02a156d6f3e72090063118c611617413827cd0fd437a474c441bf65416650",
    ],
    [
      "appData/webTemplates/binjgb/js/debugger.js",
      18195,
      "c6b1b6bfa0ff19e07b498a1e9723fb8e71e30220d57f11a575b10605cc8f3a12",
    ],
    ["appData/wasm/binjgb/binjgb.js", 13922, "0d8d628de318d0867f223797e16e8d598760ccf7f2c5a23aad12d4e46bc18cac"],
    ["appData/wasm/binjgb/binjgb.wasm", 98840, "69aa17be45fec5fde585af4f39ed850b5d64107ec094a6482f316fef2fe7c945"],
  ].map(([path, bytes, sha256]) => ({ path, bytes, sha256 })),
};
const COMPILER_SHA256 = PROFILE.files[0].sha256;
const CONTROLS = {
  Up: ["ArrowUp", "w"],
  Down: ["ArrowDown", "s"],
  Left: ["ArrowLeft", "a"],
  Right: ["ArrowRight", "d"],
  A: ["Alt", "z", "j"],
  B: ["Control", "k", "x"],
  Start: ["Enter"],
  Select: ["Shift"],
};
const DEFAULTS = {
  batterylessEnabled: false,
  customHead: "",
  webTemplate: "",
  romFilename: "",
  colorMode: "mixed",
  customColorsBlack: "202850",
  colorCorrection: "default",
  ...Object.fromEntries(Object.entries(CONTROLS).map(([button, keys]) => ["customControls" + button, keys])),
};
const ROM = /^build\/game\.gbc?$/u;

function supportedValue(key, value) {
  switch (key) {
    case "customColorsBlack":
      return typeof value === "string" && /^[\da-f]{6}$/iu.test(value);
    case "batterylessEnabled":
      return value === false;
    case "customHead":
    case "webTemplate":
      return value === "";
    case "romFilename":
      return typeof value === "string" && value.length <= 200;
    case "colorMode":
      return ["mono", "mixed", "color"].includes(value);
    case "colorCorrection":
      return ["none", "default"].includes(value);
    default:
      return (
        Array.isArray(value) &&
        value.length <= 32 &&
        value.every((key) => typeof key === "string" && key.length <= 64 && key.isWellFormed())
      );
  }
}

function webRomPath(name, override, colorMode) {
  // getROMFilename in GB Studio's shared/lib/helpers/filePaths.ts. Only serve a plain portable path.
  const strip = (value) => value.replace(/[:/\\?*|"><[\]#%&{}\b\0$!'@‘`“+^]/gu, "").replace(/\.$/u, "");
  const chosen = strip(override).trim() ? override : name.trim().toLocaleLowerCase().replace(/ +/gu, "-");
  const stem = strip(chosen)
    .replace(/\.(?:gbc?|pocket)$/iu, "")
    .trim();
  const safe = stem.replace(/-/gu, "") ? stem : "game";
  if (!/^[a-z0-9 _-][a-z0-9 _.()-]{0,199}$/iu.test(safe)) return null;
  return "rom/" + safe + (colorMode === "color" && !override.endsWith(".gb") ? ".gbc" : ".gb");
}

/** Current distributed resources need no migration. GB Studio overlays schema-checked settings
 * from all three resource trees on the defaults. Refuse ambiguity instead of reimplementing its
 * path sort and schema coercions; the same keys in any order must yield the same player settings. */
export async function directPlayerSettings(root, descriptor) {
  const metadata = await readResource(descriptor);
  if (
    metadata?._resourceType !== "project" ||
    metadata._version !== "4.2.0" ||
    metadata._release !== "10" ||
    ![metadata.name, metadata.author].every(
      (value) => typeof value === "string" && value.length <= 512 && value.isWellFormed(),
    )
  )
    return null;
  if (
    await lstat(path.join(root, "assets", "engine")).catch((error) => {
      if (error?.code === "ENOENT") return null;
      throw error;
    })
  )
    return null;
  // Plugins with executable project code are outside the stock compiler's equivalence guarantee.
  if (
    (await entries(path.join(root, "plugins"))).some(
      (entry) => !entry.isFile() || !["README.md", ".gitkeep"].includes(entry.name),
    )
  )
    return null;

  const observed = new Map();
  for (const top of RESOURCE_TOPS) {
    for await (const settings of settingsResources(path.join(root, top))) {
      for (const key of Object.keys(DEFAULTS)) {
        if (!Object.hasOwn(settings, key)) continue;
        const value = settings[key];
        if (
          !supportedValue(key, value) ||
          (observed.has(key) && JSON.stringify(observed.get(key)) !== JSON.stringify(value))
        )
          return null;
        observed.set(key, value);
      }
    }
  }
  const effective = { ...DEFAULTS, ...Object.fromEntries(observed) };
  const rom = webRomPath(metadata.name, effective.romFilename, effective.colorMode);
  if (rom === null) return null;
  return {
    config: {
      version: 1,
      rom,
      project: { name: metadata.name, author: metadata.author },
      colorCorrection: effective.colorCorrection,
      customControls: Object.fromEntries(
        Object.keys(CONTROLS).map((button) => [button.toLowerCase(), effective["customControls" + button]]),
      ),
    },
    background: effective.colorMode === "mono" ? null : effective.customColorsBlack,
  };
}

export async function prepareDirectPlayer(before, projectPath, outputPath, toolchainRoot) {
  const romPath = path
    .relative(before.root, path.resolve(before.root, outputPath ?? ""))
    .split(path.sep)
    .join("/");
  const descriptor = path.relative(before.root, projectPath).split(path.sep).join("/");
  if (!ROM.test(romPath) || descriptor.includes("/") || !descriptor.endsWith(".gbsproj")) return null;
  const presentation = await directPlayerSettings(before.root, projectPath);
  if (!presentation) return null;
  const compiler = await observeReviewedCompiler(before.root, [PROFILE], toolchainRoot);
  if (!compiler.profileId) return null;
  return { before, descriptor, romPath, presentation, compiler };
}

export async function directPlayerReceipt(prepared, result, toolchainRoot) {
  const { before, descriptor, romPath, presentation, compiler } = prepared;
  if (
    !result.success ||
    !result.rom?.valid ||
    result.builder !== "gb-studio-cli" ||
    result.args[0] !== compiler.cliPath ||
    result.args[2] !== path.join(before.root, descriptor) ||
    result.outputPath !== path.join(before.root, romPath) ||
    result.rom.path !== result.outputPath
  )
    return null;
  const after = await observeReviewedCompiler(before.root, [PROFILE], toolchainRoot);
  if (compiler.fingerprint !== after.fingerprint || compiler.profileId !== after.profileId) return null;
  return {
    profile: PROFILE.id,
    cliSha256: COMPILER_SHA256,
    sourceRevision: before.revision,
    descriptor,
    romPath,
    romSha256: result.rom.sha256,
    ...presentation,
  };
}
