/// <reference lib="dom" />
// The capture page's device colors: the finish drawn around the live view, picked from the skin buttons and shown once
// its artwork has loaded, painted on the page while it is shown, and remembered in this browser (view-colors.js).
import { DEVICE_COLORS } from "../web-annotations/device-colors.js";
import { rememberColor, rememberedColor, rememberedPicks } from "../web-annotations/view-colors.js";
/**
 * The colors in the view's `element(id)`s, their artwork from the session's view at `base`. `shown()` says whether the
 * page may paint its own colors now.
 */
export function mountDeviceColors(element, base, shown) {
  let selectedColor = DEVICE_COLORS[0],
    colorGeneration = 0,
    loading; // The color loading; `picked` by the person, with the picks remembered (`since`) when they last did.
  function paint() {
    if (shown()) {
      document.body.style.setProperty("--cgv-background", selectedColor.background);
      document.body.style.setProperty("--cgv-ink", selectedColor.ink);
    }
    for (const color of DEVICE_COLORS)
      element(`skin-${color.id}`).setAttribute("aria-pressed", String(color.id === selectedColor.id));
  }
  /** Shows `color` once its artwork has decoded; one the person `picked` is remembered then (rememberedColor). */
  async function chooseColor(color, picked = false) {
    if (color.id === loading?.color.id) {
      // Picked again (or first, as a restore loads it): the person's newest pick.
      if (picked) Object.assign(loading, { picked, since: rememberedPicks(window) });
      return;
    }
    const generation = ++colorGeneration;
    loading = undefined;
    if (color.id === selectedColor.id) {
      if (picked) rememberColor(window, color.id);
      return;
    }
    const load = (loading = { color, picked, since: picked ? rememberedPicks(window) : undefined });
    const image = document.createElement("img");
    image.className = "shell";
    image.id = "device-shell";
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.draggable = false;
    if (color.id === "supply-co") image.style.cssText = "top:-16.37%;left:-66.3%;width:230.55%;height:135.02%";
    image.src = new URL(`assets/devices/chromatic-${color.id}.${color.id === "supply-co" ? "png" : "webp"}`, base).href;
    try {
      await image.decode();
      if (generation !== colorGeneration) return;
      element("device-shell").replaceWith(image);
      selectedColor = color;
      paint();
      if (load.picked && rememberedPicks(window) === load.since) rememberColor(window, color.id);
    } catch {
      element("view-feedback").textContent = "That color could not load. Try another color.";
    } finally {
      if (generation === colorGeneration) loading = undefined;
    }
  }
  for (const color of DEVICE_COLORS)
    element(`skin-${color.id}`).addEventListener("click", () => {
      void chooseColor(color, true);
    });
  return {
    /** Paints the color shown, then shows the one this browser remembers once its artwork loads, unless its own pick
     * is still loading and no newer one was remembered since. */
    restore() {
      paint();
      if (loading?.picked && rememberedPicks(window) === loading.since) return;
      const remembered = rememberedColor(window);
      if (remembered) void chooseColor(remembered);
    },
    /** Drops a color still loading. */
    dispose() {
      colorGeneration++;
    },
  };
}
