/// <reference lib="dom" />
import { DEVICE_COLORS, DEVICE_RAIL_ORDER } from "./device-colors.js";
export const DEVICE_COLOR_KEY = "codex-gb-studio:device-color:v1";
/** The number the last click on a color took, in either view, and the number of the click whose pick is remembered. */
const DEVICE_COLOR_CLICKS_KEY = "hermretro:device-color-clicks:v1";
const DEVICE_COLOR_PICK_KEY = "hermretro:device-color-pick:v1";
// Clicks are numbered so a pick whose artwork loads late never replaces a later click's pick.
export function rememberedColor(view) {
  try {
    return DEVICE_COLORS.find((color) => color.id === view?.localStorage.getItem(DEVICE_COLOR_KEY));
  } catch {
    return undefined; // The colors also work when browser storage is unavailable.
  }
}
function storedNumber(view, key) {
  try {
    return Number(view?.localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}
export function numberClick(view) {
  const click = storedNumber(view, DEVICE_COLOR_CLICKS_KEY) + 1;
  try {
    view?.localStorage.setItem(DEVICE_COLOR_CLICKS_KEY, String(click));
    return click;
  } catch {
    return 0;
  }
}
export function rememberedClick(view) {
  return storedNumber(view, DEVICE_COLOR_PICK_KEY);
}
export function rememberPick(view, id, click) {
  if (click < rememberedClick(view)) return;
  try {
    view?.localStorage.setItem(DEVICE_COLOR_KEY, id);
    view?.localStorage.setItem(DEVICE_COLOR_PICK_KEY, String(click));
  } catch {
    /* Keep the current selection usable. */
  }
}
export function mountColorRail(root, make) {
  const { element, icon, button } = make;
  const doc = root.ownerDocument;
  let destroyed = false;
  const colors = element("div", "cgv-colors");
  colors.setAttribute("role", "group");
  colors.setAttribute("aria-label", "Device color");
  colors.setAttribute("aria-busy", "false");
  const colorFeedback = element("p", "cgv-color-feedback");
  colorFeedback.setAttribute("role", "button");
  colorFeedback.setAttribute("aria-live", "polite");
  colorFeedback.tabIndex = 0;
  let selectedColor = rememberedColor(doc.defaultView) ?? DEVICE_COLORS[0];
  const previousBodyColors = ["--cgv-background", "--cgv-ink"].map((name) => ({
    name,
    value: doc.body.style.getPropertyValue(name),
    priority: doc.body.style.getPropertyPriority(name),
  }));
  for (const color of DEVICE_COLORS) {
    const swatch = button(
      "device-color",
      color.id === "codex" || color.id === "supply-co" ? color.name : `${color.name} device`,
      "cgv-color",
    );
    swatch.dataset.deviceColor = color.id;
    if (Object.prototype.hasOwnProperty.call(DEVICE_RAIL_ORDER, color.id))
      swatch.style.order = String(DEVICE_RAIL_ORDER[color.id]);
    swatch.dataset.tooltip = color.name;
    const chip = element("span", "cgv-color-chip");
    chip.style.backgroundColor = color.id === "codex" || color.id === "supply-co" ? "transparent" : color.background;
    chip.setAttribute("aria-hidden", "true");
    if (color.id === "codex" || color.id === "supply-co") {
      chip.classList.add("cgv-codex-chip");
      chip.style.color = color.id === "supply-co" ? "#9480ab" : "var(--cgv-ink)";
      const logo = icon("codex");
      logo.setAttribute("viewBox", "180 180 356 356");
      logo.setAttribute("fill-rule", "evenodd");
      chip.append(logo);
    }
    swatch.append(chip);
    colors.append(swatch);
  }
  const paintColor = () => {
    root.dataset.deviceColor = selectedColor.id;
    // The live view paints the page in its own colors while it is shown; the emulator's come back with restore().
    if (root.dataset.source !== "device") {
      doc.body.style.setProperty("--cgv-background", selectedColor.background);
      doc.body.style.setProperty("--cgv-ink", selectedColor.ink);
    }
    for (const swatch of Array.from(colors.children)) {
      swatch.setAttribute("aria-pressed", String(swatch.getAttribute("data-device-color") === selectedColor.id));
    }
  };
  const deviceImage = (color) => {
    const image = element("img", "cgv-shell");
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.draggable = false;
    image.decoding = "async";
    image.src = new URL(`./chromatic-${color.id}.${color.id === "supply-co" ? "png" : "webp"}`, import.meta.url).href;
    if (color.id === "supply-co") image.style.cssText = "top:-16.37%;left:-66.3%;width:230.55%;height:135.02%";
    return image;
  };
  let shell = deviceImage(selectedColor);
  paintColor();
  let colorGeneration = 0,
    loading; // The color loading, with the number of the person's last `click` on it when they picked it.
  const selectColor = async (color, click) => {
    if (color.id === loading?.color.id) {
      // Picked again (or first, as a restore loads it): that click is the pick's.
      if (click !== undefined) loading.click = click;
      return;
    }
    const generation = ++colorGeneration;
    colorFeedback.textContent = "";
    if (color.id === selectedColor.id) {
      loading = undefined;
      colors.setAttribute("aria-busy", "false");
      if (click !== undefined) rememberPick(doc.defaultView, color.id, click);
      return;
    }
    const load = (loading = { color, click });
    colors.setAttribute("aria-busy", "true");
    const next = deviceImage(color);
    try {
      await next.decode();
      if (destroyed || generation !== colorGeneration) return;
      shell.replaceWith(next);
      shell = next;
      selectedColor = color;
      paintColor();
      if (load.click !== undefined) rememberPick(doc.defaultView, color.id, load.click);
    } catch {
      if (!destroyed && generation === colorGeneration)
        colorFeedback.textContent = "That color could not load. Try again.";
    } finally {
      if (!destroyed && generation === colorGeneration) {
        loading = undefined;
        colors.setAttribute("aria-busy", "false");
      }
    }
  };
  const colorClick = (event) => {
    const id = event.target?.closest("button[data-device-color]")?.dataset.deviceColor;
    const color = DEVICE_COLORS.find((candidate) => candidate.id === id);
    if (color) void selectColor(color, numberClick(doc.defaultView));
  };
  colors.addEventListener("click", colorClick);
  return {
    colors,
    feedback: colorFeedback,
    get shell() {
      return shell;
    },
    // A pick still loading that was clicked later wins over the remembered color.
    restore() {
      paintColor();
      if (loading?.click !== undefined && loading.click > rememberedClick(doc.defaultView)) return;
      const color = rememberedColor(doc.defaultView);
      if (color) void selectColor(color);
    },
    dispose() {
      destroyed = true;
      colors.removeEventListener("click", colorClick);
      for (const { name, value, priority } of previousBodyColors) {
        if (value) doc.body.style.setProperty(name, value, priority);
        else doc.body.style.removeProperty(name);
      }
    },
  };
}
