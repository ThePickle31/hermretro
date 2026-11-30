/// <reference lib="dom" />
import { ICONS } from "./icons.js";
/**
 * The screenshot and recording controls on `host` and the toast that reports a capture on `noticeHost` (or
 * `host`): each as an element, with `element(tag, className)` and `action(label, className)`, how they and
 * the toast's links and buttons are made.
 */
export function mountRecordingElements(host, noticeHost) {
  const doc = host.ownerDocument;
  host.dataset.previewRecording = "";
  const element = (tag, className) => {
    const node = doc.createElement(tag);
    node.className = className;
    return node;
  };
  const action = (label, className = "") => {
    const control = element("button", ("cgv-action " + className).trim());
    control.type = "button";
    control.textContent = label;
    return control;
  };
  const icon = (path, filled = false) => {
    const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const shape = doc.createElementNS("http://www.w3.org/2000/svg", "path");
    shape.setAttribute("d", path);
    if (filled) shape.setAttribute("fill", "currentColor");
    svg.append(shape);
    return svg;
  };
  const actions = element("div", "cgv-capture-actions");
  actions.setAttribute("role", "group");
  actions.setAttribute("aria-label", "Game captures");
  const screenshot = action("", "cgv-capture-button cgv-screenshot-button");
  screenshot.dataset.action = "screenshot";
  screenshot.setAttribute("aria-label", "Screenshot");
  screenshot.dataset.tooltip = "Screenshot";
  screenshot.append(icon("M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"));
  const button = action("", "cgv-capture-button cgv-record-button");
  button.dataset.action = "record-video";
  button.setAttribute("aria-description", "Keep the preview visible while recording.");
  const recordIcon = element("span", "cgv-record-idle");
  recordIcon.append(icon(ICONS.record));
  const badge = element("span", "cgv-record-indicator");
  badge.setAttribute("aria-hidden", "true");
  const stopIcon = element("span", "cgv-record-stop");
  stopIcon.append(icon("M6 6h12v12H6Z", true));
  const elapsed = element("time", "cgv-record-time");
  elapsed.textContent = "0:00";
  badge.append(stopIcon, elapsed);
  badge.hidden = true;
  button.append(recordIcon, badge);
  actions.append(screenshot, button);
  const toast = element("div", "cgv-capture-toast");
  toast.setAttribute("role", "region");
  toast.setAttribute("aria-label", "Capture result");
  toast.tabIndex = -1;
  toast.hidden = true;
  const toastHeading = element("div", "cgv-toast-heading");
  const status = element("span", "cgv-capture-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  const dismiss = action("", "cgv-toast-dismiss");
  dismiss.setAttribute("aria-label", "Dismiss");
  dismiss.dataset.tooltip = "Dismiss capture notification";
  dismiss.append(icon("M6 6l12 12M18 6 6 18"));
  toastHeading.append(status, dismiss);
  const detail = element("p", "cgv-toast-detail");
  const links = element("div", "cgv-toast-actions");
  const copyInput = element("input", "cgv-copy-path");
  copyInput.readOnly = true;
  copyInput.setAttribute("aria-label", "Saved capture path");
  copyInput.hidden = true;
  toast.append(toastHeading, detail, links, copyInput);
  host.append(actions);
  (noticeHost ?? host).append(toast);
  return {
    element,
    action,
    screenshot,
    button,
    recordIcon,
    badge,
    elapsed,
    toast,
    status,
    dismiss,
    detail,
    links,
    copyInput,
  };
}
