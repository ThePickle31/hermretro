/// <reference lib="dom" />
// The capture page's device colors: the finish drawn around the live view, chosen from the skin buttons once its
// artwork has loaded, painted on the page while it is shown, and remembered in this browser.
import { DEVICE_COLORS } from "../web-annotations/device-colors.js";
import { DEVICE_COLOR_KEY } from "../web-annotations/view-colors.js";
/**
 * The colors in the view's `element(id)`s, their artwork from the session's view at `base`. `shown()` says whether the
 * page may paint its own colors now.
 */
export function mountDeviceColors(element, base, shown) {
  let selectedColor = DEVICE_COLORS[0],
    colorGeneration = 0;
  function paint() {
    if (shown()) {
      document.body.style.setProperty("--cgv-background", selectedColor.background);
      document.body.style.setProperty("--cgv-ink", selectedColor.ink);
    }
    for (const color of DEVICE_COLORS)
      element(`skin-${color.id}`).setAttribute("aria-pressed", String(color.id === selectedColor.id));
  }
  async function chooseColor(color) {
    const generation = ++colorGeneration;
    if (color.id === selectedColor.id) return;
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
      try {
        localStorage.setItem(DEVICE_COLOR_KEY, color.id);
      } catch {
        /* Optional preference only. */
      }
    } catch {
      element("view-feedback").textContent = "That color could not load. Try another color.";
    }
  }
  for (const color of DEVICE_COLORS)
    element(`skin-${color.id}`).addEventListener("click", () => {
      void chooseColor(color);
    });
  return {
    /** Paints the color chosen, then the one this browser remembers, once its artwork loads. */
    restore() {
      paint();
      try {
        const stored = DEVICE_COLORS.find((c) => c.id === localStorage.getItem(DEVICE_COLOR_KEY));
        if (stored) void chooseColor(stored);
      } catch {
        /* Optional preference only. */
      }
    },
    /** Drops a color still loading. */
    dispose() {
      colorGeneration++;
    },
  };
}
