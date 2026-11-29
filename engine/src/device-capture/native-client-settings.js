/// <reference lib="dom" />
// The capture page's settings dialog: its Connection and Recording tabs, chosen with a click or the arrow, Home and
// End keys.
const TABS = ["connection", "recording"];
/** The dialog in the view's `element(id)`s; opening a tab closes the device `picker`. */
export function mountSettings(element, picker) {
  const settings = element("settings-dialog");
  function tab(name, focus = false) {
    picker.close();
    for (const kind of TABS) {
      const button = element(`settings-${kind}`);
      button.setAttribute("aria-selected", String(kind === name));
      button.tabIndex = kind === name ? 0 : -1;
      element(`settings-${kind}-panel`).hidden = kind !== name;
      if (focus && kind === name) button.focus();
    }
  }
  function open(name = "connection") {
    tab(name);
    if (!settings.open) settings.showModal();
    element("settings-title").focus({ preventScroll: true });
  }
  element("settings-open").addEventListener("click", () => open());
  element("settings-close").addEventListener("click", () => settings.close());
  settings.addEventListener("close", () => {
    picker.close();
    element("settings-open").focus({ preventScroll: true });
  });
  for (const kind of TABS) {
    const button = element(`settings-${kind}`);
    button.addEventListener("click", () => tab(kind));
    button.addEventListener("keydown", (event) => {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        tab(
          event.key === "Home"
            ? "connection"
            : event.key === "End"
              ? "recording"
              : kind === "connection"
                ? "recording"
                : "connection",
          true,
        );
      }
    });
  }
  return { open, close: () => settings.close() };
}
