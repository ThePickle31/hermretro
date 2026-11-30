// A scene's static background drawn as the game draws it (graphics_preview_scene): its background PNG with each
// tile's palette applied, or, for a background with automatic colours, each pixel in its own colour as the Game Boy
// Color holds it; and a contact sheet of the backgrounds of the scenes asked for.
import { validColors, FALLBACK_PALETTE_COLORS, HARDWARE_PALETTE_SLOTS, chromaticDisplayColor } from "./palettes.js";
import { PNG } from "pngjs";
import { readFile, mkdir, open } from "node:fs/promises";
import { GameStudioProjectError } from "../project/project-error.js";
import { MAX_PREVIEW_PIXELS, FIXED_SOURCE_SHADES, loadSceneGraphicsContext } from "./scene-graphics.js";
import path from "node:path";
import { resolveProjectPath } from "../project/project-files.js";
import { contactSheetLayout, renderContactSheetPng } from "./contact-sheet.js";
import { createHash } from "node:crypto";
import { scaledImage } from "./sprite-preview.js";
import { analyzeGraphicsImage, quantizeChannel } from "./graphics.js";
// What stops GB Studio's automatic colours from keeping every pixel's own colour: it then gives a tile the closest
// colours of a palette it has.
const AUTOMATIC_COLOR_LIMITS = [
  "BACKGROUND_TILE_COLOR_LIMIT",
  "PALETTE_FAMILY_LIMIT",
  "BACKGROUND_TRANSPARENCY",
  "PARTIAL_TRANSPARENCY",
];
/** Whether GB Studio's automatic colours keep the background's own colours: every tile in at most four colours and
 * the tiles' colours in at most eight palettes. The codes that stop it, with how often each is found. */
function automaticColorFit(context, source) {
  const analysis = analyzeGraphicsImage(source, context.background.resourcePath, {
    kind: "background",
    colorMode: context.colorMode,
  });
  return AUTOMATIC_COLOR_LIMITS.filter((code) => analysis.violationCounts[code] > 0).map(
    (code) => `${code} (${analysis.violationCounts[code]})`,
  );
}
function monoColors(settings) {
  return (
    validColors([
      settings.customColorsWhite,
      settings.customColorsLight,
      settings.customColorsDark,
      settings.customColorsBlack,
    ]) ?? [...FALLBACK_PALETTE_COLORS]
  );
}
async function renderSceneGraphics(context, sourcePath, displayMode, colorCorrection = "none") {
  let source;
  try {
    source = PNG.sync.read(await readFile(sourcePath));
  } catch (error) {
    throw new GameStudioProjectError(
      "INVALID_BACKGROUND_IMAGE",
      `Could not decode the authored background PNG: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
  if (source.width < 1 || source.height < 1 || source.width * source.height > MAX_PREVIEW_PIXELS) {
    throw new GameStudioProjectError(
      "INVALID_BACKGROUND_IMAGE",
      "The authored background exceeds the safe preview pixel budget.",
    );
  }
  if (source.width !== context.width * 8 || source.height !== context.height * 8) {
    throw new GameStudioProjectError(
      "INVALID_BACKGROUND_IMAGE",
      "The authored background PNG dimensions do not match its native tile metadata.",
    );
  }
  const output = new PNG({ width: source.width, height: source.height });
  const limitations = new Set([
    "Static authored-source projection; not an emulator frame or gameplay capture.",
    colorCorrection === "chromatic"
      ? "Does not reconstruct actors, overlays, UI, camera motion, or runtime palette changes; colors approximate the Chromatic's display with the hermretro player's color correction."
      : "Does not reconstruct actors, overlays, UI, camera motion, runtime palette changes, or hardware color correction.",
  ]);
  // GB Studio's automatic colours keep each pixel's own colour, in RGB555, when the background fits the hardware's
  // palettes; in mono it draws the background's shades as any other.
  const automatic = context.metadata.autoColor === true && displayMode === "color";
  const unfit = automatic ? automaticColorFit(context, source) : [];
  if (automatic && unfit.length === 0) {
    limitations.add("Automatic colors: each pixel is its own color as the Game Boy Color holds it (RGB555).");
  } else if (automatic) {
    limitations.add(
      `Automatic colors cannot keep this background's own colors (${unfit.join(", ")}): GB Studio gives those tiles the closest colors of a palette, which this preview does not show.`,
    );
  } else if (context.metadata.autoColor === true) {
    limitations.add("Automatic background colorization is not reconstructed from authored source.");
  }
  let unsupportedSourcePixels = 0;
  let unresolvedPalettePixels = 0;
  let opaqueAttributePixels = 0;
  const monoPalette = monoColors(context.inventory.settings);
  for (let y = 0; y < source.height; y += 1) {
    for (let x = 0; x < source.width; x += 1) {
      const pixelIndex = (y * source.width + x) * 4;
      let rgb;
      if (automatic) {
        rgb = [0, 1, 2].map((offset) => quantizeChannel(source.data[pixelIndex + offset]));
      } else {
        const shade =
          `${source.data[pixelIndex].toString(16).padStart(2, "0")}${source.data[pixelIndex + 1].toString(16).padStart(2, "0")}${source.data[pixelIndex + 2].toString(16).padStart(2, "0")}`.toUpperCase();
        const shadeIndex = FIXED_SOURCE_SHADES.get(shade);
        const tileIndex = Math.floor(y / 8) * context.width + Math.floor(x / 8);
        const slot = context.tileColors[tileIndex];
        const authoredPalette = slot < HARDWARE_PALETTE_SLOTS ? context.backgroundPalettes[slot] : null;
        const paletteColors = displayMode === "mono" ? monoPalette : validColors(authoredPalette?.colors);
        const displayColor =
          shadeIndex === undefined || paletteColors === undefined ? shade : paletteColors[shadeIndex];
        if (shadeIndex === undefined) unsupportedSourcePixels += 1;
        if (paletteColors === undefined && displayMode === "color") unresolvedPalettePixels += 1;
        if (slot >= HARDWARE_PALETTE_SLOTS) opaqueAttributePixels += 1;
        rgb = [0, 2, 4].map((offset) => Number.parseInt(displayColor.slice(offset, offset + 2), 16));
      }
      const [red, green, blue] = colorCorrection === "chromatic" ? chromaticDisplayColor(...rgb) : rgb;
      output.data[pixelIndex] = red;
      output.data[pixelIndex + 1] = green;
      output.data[pixelIndex + 2] = blue;
      output.data[pixelIndex + 3] = source.data[pixelIndex + 3];
    }
  }
  if (unsupportedSourcePixels > 0)
    limitations.add(`${unsupportedSourcePixels} pixels do not use a verified native fixed source shade.`);
  if (unresolvedPalettePixels > 0)
    limitations.add(`${unresolvedPalettePixels} pixels reference an unresolved authored background palette.`);
  if (opaqueAttributePixels > 0)
    limitations.add(`${opaqueAttributePixels} pixels belong to tiles with opaque unverified attribute bits.`);
  return {
    image: output,
    metadata: {
      projectPath: context.inventory.projectPath,
      projectRoot: context.inventory.projectRoot,
      sceneId: context.scene.id,
      width: source.width,
      height: source.height,
      displayMode,
      colorCorrection,
      provenance: "authored-source-projection",
      emulatorFrame: false,
      confidence: automatic
        ? unfit.length === 0
          ? "automatic-color-projection"
          : "limited"
        : unsupportedSourcePixels === 0 &&
            unresolvedPalettePixels === 0 &&
            opaqueAttributePixels === 0 &&
            context.metadata.autoColor !== true
          ? "authored-palette-projection"
          : "limited",
      unsupportedSourcePixels,
      unresolvedPalettePixels,
      opaqueAttributePixels,
      limitations: Array.from(limitations),
    },
  };
}
export async function previewSceneGraphics(projectPath, input, access) {
  if (input.displayMode !== undefined && input.displayMode !== "color" && input.displayMode !== "mono") {
    throw new GameStudioProjectError("INVALID_DISPLAY_MODE", "Display mode must be color or mono.");
  }
  if (path.extname(input.outputPath).toLowerCase() !== ".png") {
    throw new GameStudioProjectError("INVALID_PREVIEW_PATH", "Scene graphics previews must use the .png extension.");
  }
  const context = await loadSceneGraphicsContext(projectPath, input.sceneId, access);
  const pixels = context.width * context.height * 64;
  const magnification = input.magnification ?? (pixels * 4 <= MAX_PREVIEW_PIXELS ? 2 : 1);
  if (
    !Number.isSafeInteger(magnification) ||
    magnification < 1 ||
    magnification > 4 ||
    pixels * magnification * magnification > MAX_PREVIEW_PIXELS * 4
  ) {
    throw new GameStudioProjectError(
      "INVALID_PREVIEW_OPTIONS",
      "Scene previews take integer magnification 1–4 within the preview pixel budget.",
    );
  }
  const outputPath = await resolveProjectPath(context.inventory.projectRoot, input.outputPath, { allowRoot: false });
  const sourcePath = await resolveProjectPath(context.inventory.projectRoot, context.background.resourcePath, {
    mustExist: true,
  });
  if (outputPath === sourcePath) {
    throw new GameStudioProjectError(
      "INVALID_PREVIEW_PATH",
      "Scene previews must not overwrite authored background source artwork.",
    );
  }
  const rendered = await renderSceneGraphics(context, sourcePath, input.displayMode ?? "color", input.colorCorrection);
  await mkdir(path.dirname(outputPath), { recursive: true });
  const confirmedOutput = await resolveProjectPath(context.inventory.projectRoot, outputPath, { allowRoot: false });
  const png = PNG.sync.write(scaledImage(rendered.image, magnification));
  const file = await open(confirmedOutput, "wx", 0o600).catch((error) => {
    if (error instanceof Error && "code" in error && error.code === "EEXIST") {
      throw new GameStudioProjectError(
        "PREVIEW_OUTPUT_EXISTS",
        "The scene preview output already exists and was preserved. Choose a new project-local .png outputPath.",
      );
    }
    throw error;
  });
  try {
    await file.writeFile(png);
    await file.sync();
  } finally {
    await file.close();
  }
  return { ...rendered.metadata, magnification, outputPath: confirmedOutput };
}
/** The existing authored projection, composed without intermediate preview files or emulator work. */
export async function previewSceneContactSheet(projectPath, input, access) {
  if (
    !Array.isArray(input.sceneIds) ||
    input.sceneIds.length < 1 ||
    input.sceneIds.length > 16 ||
    new Set(input.sceneIds).size !== input.sceneIds.length ||
    Array.from(input.sceneIds).some((id) => typeof id !== "string" || id.trim().length === 0 || id.length > 256)
  ) {
    throw new GameStudioProjectError(
      "INVALID_PREVIEW_OPTIONS",
      "Scene contact sheets require 1–16 distinct explicit scene IDs.",
    );
  }
  if (input.displayMode !== undefined && input.displayMode !== "color" && input.displayMode !== "mono") {
    throw new GameStudioProjectError("INVALID_DISPLAY_MODE", "Display mode must be color or mono.");
  }
  if (typeof input.outputPath !== "string" || path.extname(input.outputPath).toLowerCase() !== ".png") {
    throw new GameStudioProjectError(
      "INVALID_PREVIEW_PATH",
      "Scene contact sheets require a new project-local .png output.",
    );
  }
  const columns = input.columns ?? Math.min(3, input.sceneIds.length);
  let magnification = input.magnification ?? 1;
  if (
    !Number.isSafeInteger(columns) ||
    columns < 1 ||
    columns > 8 ||
    !Number.isSafeInteger(magnification) ||
    magnification < 1 ||
    magnification > 4
  ) {
    throw new GameStudioProjectError(
      "INVALID_PREVIEW_OPTIONS",
      "Scene sheets require 1–8 columns and integer magnification 1–4.",
    );
  }
  const selected = [];
  let totalPixels = 0;
  for (const sceneId of input.sceneIds) {
    const context = await loadSceneGraphicsContext(projectPath, sceneId, access);
    totalPixels += context.width * context.height * 64;
    if (totalPixels > MAX_PREVIEW_PIXELS) {
      throw new GameStudioProjectError(
        "INVALID_PREVIEW_OPTIONS",
        "The selected scenes exceed the aggregate preview pixel budget.",
      );
    }
    const sourcePath = await resolveProjectPath(context.inventory.projectRoot, context.background.resourcePath, {
      mustExist: true,
    });
    selected.push({ context, sourcePath });
  }
  if (input.magnification === undefined) {
    const dimensions = selected.map(({ context }) => ({ width: context.width * 8, height: context.height * 8 }));
    magnification = contactSheetLayout(dimensions, columns, 2).fits ? 2 : 1;
  }
  const root = selected[0].context.inventory.projectRoot;
  const outputPath = await resolveProjectPath(root, input.outputPath, { allowRoot: false });
  if (selected.some(({ context, sourcePath }) => context.inventory.projectRoot !== root || sourcePath === outputPath)) {
    throw new GameStudioProjectError(
      "INVALID_PREVIEW_PATH",
      "Scene sheets must preserve authored sources in the same project.",
    );
  }
  const images = [];
  const scenes = [];
  for (const [index, { context, sourcePath }] of selected.entries()) {
    const { image, metadata } = await renderSceneGraphics(
      context,
      sourcePath,
      input.displayMode ?? "color",
      input.colorCorrection,
    );
    const png = PNG.sync.write(image);
    const sha256 = createHash("sha256").update(png).digest("hex");
    images.push({
      png,
      sha256,
      label: `SCENE ${index + 1} / ${metadata.displayMode.toUpperCase()}`,
      caption: "STATIC / NOT GAMEPLAY",
    });
    const { projectRoot: _root, projectPath: _project, ...details } = metadata;
    scenes.push({ ...details, sha256 });
  }
  const { png, ...sheet } = renderContactSheetPng({
    images,
    columns,
    magnification,
    title: "STATIC SCENE CONTACT SHEET",
    subtitle: "BACKGROUND ONLY / NOT RUNTIME",
  });
  await mkdir(path.dirname(outputPath), { recursive: true });
  const confirmedOutput = await resolveProjectPath(root, outputPath, { allowRoot: false });
  // New sheets never overwrite an earlier capture or an authored resource.
  const file = await open(confirmedOutput, "wx", 0o600);
  try {
    await file.writeFile(png);
    await file.sync();
  } finally {
    await file.close();
  }
  return {
    ...sheet,
    outputPath: confirmedOutput,
    provenance: "authored-scene-contact-sheet",
    emulatorFrame: false,
    runtimeVerified: false,
    sceneCount: scenes.length,
    scenes,
    selection: "explicit-scene-ids-in-request-order",
    otherScenesIncluded: false,
  };
}
