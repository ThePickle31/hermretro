/// <reference lib="dom" />
let tooltipSequence = 0;
/** One transient tooltip follows the existing controls; it never handles their actions. */
export function mountControlTooltips(root) {
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  if (!win) return () => {};
  const tooltip = doc.createElement("div");
  tooltip.className = "cgv-tooltip";
  tooltip.id = `cgv-tooltip-${++tooltipSequence}`;
  tooltip.setAttribute("role", "tooltip");
  tooltip.hidden = true;
  root.append(tooltip);
  let hovered;
  let focused;
  let active;
  let dismissed;
  let timer;
  const cleanups = [];
  const listen = (target, name, handler, capture = false) => {
    target.addEventListener(name, handler, capture);
    cleanups.push(() => target.removeEventListener(name, handler, capture));
  };
  const clearTimer = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  };
  const hide = () => {
    clearTimer();
    if (active) {
      const ids = (active.getAttribute("aria-describedby") ?? "").split(/\s+/u).filter((id) => id && id !== tooltip.id);
      if (ids.length) active.setAttribute("aria-describedby", ids.join(" "));
      else active.removeAttribute("aria-describedby");
    }
    active = undefined;
    tooltip.hidden = true;
  };
  const targetOf = (target) => {
    const element = target;
    const control = typeof element?.closest === "function" ? element.closest("[data-tooltip]") : null;
    return control && root.contains(control) ? control : undefined;
  };
  const show = (control) => {
    clearTimer();
    if (
      !control ||
      control === dismissed ||
      !root.contains(control) ||
      control.matches(":disabled") ||
      control.closest("[hidden]") ||
      control.getClientRects().length === 0 ||
      !control.dataset.tooltip
    ) {
      hide();
      return;
    }
    if (active !== control) hide();
    active = control;
    const host = control.closest("dialog[open]") ?? root;
    if (tooltip.parentNode !== host) host.append(tooltip);
    if (tooltip.textContent !== control.dataset.tooltip) tooltip.textContent = control.dataset.tooltip;
    const ids = (control.getAttribute("aria-describedby") ?? "").split(/\s+/u).filter((id) => id && id !== tooltip.id);
    // aria-describedby overrides aria-description; do not hide the recording's elapsed time.
    if (!control.hasAttribute("aria-description")) ids.push(tooltip.id);
    if (ids.length) control.setAttribute("aria-describedby", ids.join(" "));
    else control.removeAttribute("aria-describedby");
    tooltip.hidden = false;
    const bounds = control.getBoundingClientRect();
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    const viewportWidth = doc.documentElement.clientWidth;
    const viewportHeight = win.innerHeight;
    const left = Math.max(8, Math.min(bounds.left + (bounds.width - width) / 2, viewportWidth - width - 8));
    const preferredTop = bounds.top - height - 8;
    const top = Math.max(
      8,
      Math.min(preferredTop >= 8 ? preferredTop : bounds.bottom + 8, viewportHeight - height - 8),
    );
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  };
  const schedule = (control, delay) => {
    clearTimer();
    timer = setTimeout(() => {
      timer = undefined;
      show(control);
    }, delay);
  };
  listen(root, "pointerover", (raw) => {
    if (raw.pointerType === "touch") return;
    if (tooltip.contains(raw.target)) {
      clearTimer();
      return;
    }
    const control = targetOf(raw.target);
    if (control === hovered) return;
    hovered = control;
    dismissed = undefined;
    schedule(hovered ?? focused, 250);
  });
  listen(root, "pointerout", (raw) => {
    const next = raw.relatedTarget;
    if (next && (tooltip.contains(next) || hovered?.contains(next))) return;
    hovered = undefined;
    schedule(focused, 120);
  });
  listen(root, "focusin", (raw) => {
    const control = targetOf(raw.target);
    focused = control?.matches(":focus-visible") ? control : undefined;
    if (focused) {
      dismissed = undefined;
      show(focused);
    }
  });
  listen(root, "focusout", (raw) => {
    const control = targetOf(raw.relatedTarget);
    focused = control?.matches(":focus-visible") ? control : undefined;
    show(focused ?? hovered);
  });
  const dismiss = () => {
    dismissed = active ?? focused ?? hovered;
    hide();
  };
  listen(root, "pointerdown", dismiss);
  listen(
    doc,
    "keydown",
    (raw) => {
      if (raw.key === "Escape") dismiss();
    },
    true,
  );
  listen(doc, "scroll", dismiss, true);
  listen(win, "resize", dismiss);
  listen(win, "blur", dismiss);
  const observer = new MutationObserver((records) => {
    if (
      active &&
      (!root.contains(active) || records.some((record) => record.target === active || record.target.contains(active)))
    )
      show(active);
  });
  observer.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["data-tooltip", "aria-description", "disabled", "hidden", "open"],
  });
  return () => {
    observer.disconnect();
    hide();
    for (const cleanup of cleanups) cleanup();
    tooltip.remove();
  };
}
