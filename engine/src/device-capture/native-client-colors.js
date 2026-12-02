/// <reference lib="dom" />
// The capture page's device colors: the finish drawn around the live view, picked from the skin buttons and shown once
// its artwork has loaded, painted on the page while it is shown, and remembered in this browser (view-colors.js).
import { DEVICE_COLORS } from "../web-annotations/device-colors.js";
import { numberClick, rememberPick, rememberedClick, rememberedColor } from "../web-annotations/view-colors.js";
const COULD_NOT_LOAD = "That color could not load. Try another color.";
/**
 * The colors in the view's `element(id)`s, their artwork from the session's view at `base`. `shown()` says whether the
 * page may paint its own colors now.
 */
export function mountDeviceColors(element, base, shown) {
  let selectedColor = DEVICE_COLORS[0],
    colorGeneration = 0,
    loading; // The color loading, with the number of the person's last `click` on it when they picked it.
  function paint() {
    if (shown()) {
      document.body.style.setProperty("--cgv-background", selectedColor.background);
      document.body.style.setProperty("--cgv-ink", selectedColor.ink);
    }
    for (const color of DEVICE_COLORS)
      element(`skin-${color.id}`).setAttribute("aria-pressed", String(color.id === selectedColor.id));
  }
  /** Shows `color` once its artwork has decoded; one the person picked with `click` is remembered then (rememberPick). */
  async function chooseColor(color, click) {
    if (color.id === loading?.color.id) {
      // Picked again (or first, as a restore loads it): that click is the pick's.
      if (click !== undefined) loading.click = click;
      return;
    }
    const generation = ++colorGeneration;
    loading = undefined;
    // A pick after one that could not load: that notice no longer holds. The notice can say something else (an
    // annotation's answer), which stays.
    if (element("view-feedback").textContent === COULD_NOT_LOAD) element("view-feedback").textContent = "";
    if (color.id === selectedColor.id) {
      if (click !== undefined) rememberPick(window, color.id, click);
      return;
    }
    const load = (loading = { color, click });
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
      if (load.click !== undefined) rememberPick(window, color.id, load.click);
    } catch {
      // Only the color picked last says it could not load; one picked since has loaded, or is loading.
      if (generation === colorGeneration) element("view-feedback").textContent = COULD_NOT_LOAD;
    } finally {
      if (generation === colorGeneration) loading = undefined;
    }
  }
  for (const color of DEVICE_COLORS)
    element(`skin-${color.id}`).addEventListener("click", () => {
      void chooseColor(color, numberClick(window));
    });
  return {
    /** Paints the color shown, then shows the one this browser remembers once its artwork loads, unless its own pick
     * still loading was clicked later. */
    restore() {
      paint();
      if (loading?.click !== undefined && loading.click > rememberedClick(window)) return;
      const remembered = rememberedColor(window);
      if (remembered) void chooseColor(remembered);
    },
    /** Drops a color still loading. */
    dispose() {
      colorGeneration++;
    },
  };
}
