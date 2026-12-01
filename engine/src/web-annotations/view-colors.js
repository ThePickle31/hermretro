/// <reference lib="dom" />
import { DEVICE_COLORS, DEVICE_RAIL_ORDER } from "./device-colors.js";
export const DEVICE_COLOR_KEY = "codex-gb-studio:device-color:v1";
/** How many picks this browser has remembered, so a view can tell a pick made since its own, even of the same color. */
const DEVICE_COLOR_PICKS_KEY = "hermretro:device-color-picks:v1";
/**
 * The device color this browser remembers: the last one the person picked, in the emulator or the live view, that
 * loaded. Only a pick writes it, once its artwork has loaded and only when no other pick was remembered since it was
 * made (rememberedPicks); each view shows it when it is shown again, unless its own pick is still loading and none was.
 */
export function rememberedColor(view) {
  try {
    return DEVICE_COLORS.find((color) => color.id === view?.localStorage.getItem(DEVICE_COLOR_KEY));
  } catch {
    return undefined; // The colors also work when browser storage is unavailable.
  }
}
/** The count of picks this browser has remembered, unchanged until another is (null without storage or a pick). */
export function rememberedPicks(view) {
  try {
    return view?.localStorage.getItem(DEVICE_COLOR_PICKS_KEY) ?? null;
  } catch {
    return null;
  }
}
/** Remembers the person's pick of the color `id`, and counts it. */
export function rememberColor(view, id) {
  try {
    view?.localStorage.setItem(DEVICE_COLOR_KEY, id);
    view?.localStorage.setItem(DEVICE_COLOR_PICKS_KEY, String((Number(rememberedPicks(view)) || 0) + 1));
  } catch {
    /* Keep the current selection usable. */
  }
}
/**
 * The player view's device colors on `root`: the rail of finishes, the handheld's image in the one chosen (decoded
 * before it is shown, remembered in the browser's storage) and the page painted in its colors while the emulator is
 * shown, with the message when one cannot load. `make` is the view's way of making elements (view-elements.js).
 */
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
    loading; // The color loading; `picked` by the person, with the picks remembered (`since`) when they last did.
  /** Shows `color` once its artwork has decoded; one the person `picked` is remembered then (rememberedColor). */
  const selectColor = async (color, picked = false) => {
    const picks = () => rememberedPicks(doc.defaultView);
    if (color.id === loading?.color.id) {
      // Picked again (or first, as a restore loads it): the person's newest pick.
      if (picked) Object.assign(loading, { picked, since: picks() });
      return;
    }
    const generation = ++colorGeneration;
    colorFeedback.textContent = "";
    if (color.id === selectedColor.id) {
      loading = undefined;
      colors.setAttribute("aria-busy", "false");
      if (picked) rememberColor(doc.defaultView, color.id);
      return;
    }
    const load = (loading = { color, picked, since: picked ? picks() : undefined });
    colors.setAttribute("aria-busy", "true");
    const next = deviceImage(color);
    try {
      await next.decode();
      if (destroyed || generation !== colorGeneration) return;
      shell.replaceWith(next);
      shell = next;
      selectedColor = color;
      paintColor();
      if (load.picked && picks() === load.since) rememberColor(doc.defaultView, color.id);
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
    if (color) void selectColor(color, true);
  };
  colors.addEventListener("click", colorClick);
  return {
    colors,
    feedback: colorFeedback,
    /** The handheld's image, in the color shown. */
    get shell() {
      return shell;
    },
    /** Back in the emulator: its color painted again, and the one remembered shown, unless its own pick is still
     * loading and no newer one was remembered since. */
    restore() {
      paintColor();
      if (loading?.picked && rememberedPicks(doc.defaultView) === loading.since) return;
      const color = rememberedColor(doc.defaultView);
      if (color) void selectColor(color);
    },
    /** The page's own colors back, and no color shown after this. */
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
