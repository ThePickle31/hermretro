/// <reference lib="dom" />
/**
 * The player view's saved-states menu, opened from `history` (its button in More): the states newest first, moved
 * through by the keyboard as a menu is, and closed by a choice, Escape, Tab, a press or focus outside it, or the window
 * losing focus. `make` is the view's way of making elements (view-elements.js); `available()` says whether the menu
 * can show (the view is on the page and More is open).
 */
export function mountHistoryMenu(history, make, available) {
  const { element, button } = make;
  const doc = history.ownerDocument;
  let destroyed = false;
  const historyMenu = element("div", "cgv-history");
  historyMenu.id = "codex-history-menu";
  historyMenu.hidden = true;
  historyMenu.tabIndex = -1;
  historyMenu.setAttribute("role", "menu");
  historyMenu.setAttribute("aria-label", "Saved states");
  const historyHeading = element("p", "cgv-history-heading");
  historyHeading.textContent = "Saved states";
  historyHeading.setAttribute("aria-hidden", "true");
  let historyItems = [];
  let historyGeneration = 0;
  const historyWindow = doc.defaultView;
  const historyDate = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });
  const closeHistory = (restoreFocus) => {
    const wasOpen = !historyMenu.hidden;
    historyMenu.hidden = true;
    history.setAttribute("aria-expanded", "false");
    historyGeneration++;
    doc.removeEventListener("pointerdown", outsideHistory, true);
    doc.removeEventListener("focusin", outsideHistory, true);
    historyWindow?.removeEventListener("blur", blurHistory);
    if (wasOpen && restoreFocus && !destroyed && !history.disabled && history.isConnected)
      history.focus({ preventScroll: true });
  };
  const outsideHistory = (event) => {
    const path = event.composedPath();
    if (!path.includes(historyMenu) && !path.includes(history)) closeHistory(false);
  };
  const blurHistory = () => closeHistory(false);
  const focusHistory = (index) => {
    if (historyItems.length === 0) {
      historyMenu.focus({ preventScroll: true });
      return;
    }
    const selected = ((index % historyItems.length) + historyItems.length) % historyItems.length;
    historyItems.forEach((item, at) => {
      item.tabIndex = at === selected ? 0 : -1;
    });
    historyItems[selected]?.focus({ preventScroll: true });
    historyItems[selected]?.scrollIntoView({ block: "nearest" });
  };
  const historyKeyDown = (event) => {
    if (historyMenu.hidden) return;
    event.stopPropagation();
    const selected = historyItems.indexOf(doc.activeElement);
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusHistory(selected + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusHistory(selected < 0 ? -1 : selected - 1);
        break;
      case "Home":
        event.preventDefault();
        focusHistory(0);
        break;
      case "End":
        event.preventDefault();
        focusHistory(historyItems.length - 1);
        break;
      case "Escape":
        event.preventDefault();
        closeHistory(true);
        break;
      case "Tab":
        closeHistory(true);
        break;
    }
  };
  const historyKeyUp = (event) => event.stopPropagation();
  historyMenu.addEventListener("keydown", historyKeyDown);
  historyMenu.addEventListener("keyup", historyKeyUp);
  return {
    menu: historyMenu,
    /** A request for the states: the function returned says whether the menu still waits for them. */
    begin() {
      const generation = ++historyGeneration;
      return () => !destroyed && available() && generation === historyGeneration;
    },
    /** The menu open on `states`; choosing one closes it and calls `choose` with the state's id. */
    show(states, choose) {
      if (destroyed || !available()) return;
      const focusedId = historyItems.find((item) => item === doc.activeElement)?.dataset.stateId;
      const generation = ++historyGeneration;
      historyItems = [];
      const entries = states
        .map((state) => ({ state, timestamp: Date.parse(state.createdAt) }))
        .sort(
          (left, right) =>
            (Number.isFinite(right.timestamp) ? right.timestamp : -Infinity) -
            (Number.isFinite(left.timestamp) ? left.timestamp : -Infinity),
        );
      const rows = doc.createDocumentFragment();
      rows.append(historyHeading);
      for (const { state, timestamp } of entries) {
        const item = button("open-history-state", "", "cgv-history-item");
        item.removeAttribute("aria-label");
        item.removeAttribute("title");
        delete item.dataset.tooltip;
        item.setAttribute("role", "menuitem");
        item.dataset.stateId = state.id;
        item.tabIndex = -1;
        const date = element("time", "");
        date.textContent = Number.isFinite(timestamp) ? historyDate.format(timestamp) : "Time unavailable";
        if (Number.isFinite(timestamp)) date.dateTime = new Date(timestamp).toISOString();
        item.append(date);
        item.addEventListener("click", () => {
          if (destroyed || historyMenu.hidden || generation !== historyGeneration) return;
          closeHistory(true);
          choose(state.id);
        });
        historyItems.push(item);
        rows.append(item);
      }
      if (historyItems.length === 0) {
        const empty = element("p", "cgv-history-empty");
        empty.id = "codex-history-empty";
        empty.textContent = "No saved moments yet.";
        rows.append(empty);
        historyMenu.setAttribute("aria-describedby", empty.id);
      } else historyMenu.removeAttribute("aria-describedby");
      historyMenu.replaceChildren(rows);
      historyMenu.hidden = false;
      history.setAttribute("aria-expanded", "true");
      doc.addEventListener("pointerdown", outsideHistory, true);
      doc.addEventListener("focusin", outsideHistory, true);
      historyWindow?.addEventListener("blur", blurHistory);
      const previous = historyItems.findIndex((item) => item.dataset.stateId === focusedId);
      focusHistory(previous < 0 ? 0 : previous);
    },
    /** The menu closed, focus back on its button when `restoreFocus` and the menu was open. */
    close: closeHistory,
    dispose() {
      destroyed = true;
      closeHistory(false);
      historyMenu.removeEventListener("keydown", historyKeyDown);
      historyMenu.removeEventListener("keyup", historyKeyUp);
      historyItems = [];
      historyMenu.replaceChildren();
    },
  };
}
