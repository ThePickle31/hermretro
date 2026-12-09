/// <reference lib="dom" />
import { DEVICE_COLORS } from "../web-annotations/device-colors.js";
import { numberClick, rememberPick, rememberedClick, rememberedColor } from "../web-annotations/view-colors.js";
const COULD_NOT_LOAD = "That color could not load. Try another color.";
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
  async function chooseColor(color, click) {
    if (color.id === loading?.color.id) {
      // Picked again (or first, as a restore loads it): that click is the pick's.
      if (click !== undefined) loading.click = click;
      return;
    }
    const generation = ++colorGeneration;
    loading = undefined;
    // A newer pick clears only the could-not-load notice, never another (an annotation's answer).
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
    // A pick still loading that was clicked later wins over the remembered color.
    restore() {
      paint();
      if (loading?.click !== undefined && loading.click > rememberedClick(window)) return;
      const remembered = rememberedColor(window);
      if (remembered) void chooseColor(remembered);
    },
    dispose() {
      colorGeneration++;
    },
  };
}
