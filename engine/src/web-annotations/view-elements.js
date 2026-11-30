/// <reference lib="dom" />
import { ICONS } from "./icons.js";
const SVG_NS = "http://www.w3.org/2000/svg";
/** How the player view makes its elements in `doc`: one with a class, an icon, a button and a button with an icon. */
export function viewElements(doc) {
  const element = (tag, className) => {
    const node = doc.createElement(tag);
    node.className = className;
    return node;
  };
  const icon = (name) => {
    const svg = doc.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const path = doc.createElementNS(SVG_NS, "path");
    path.setAttribute("d", ICONS[name]);
    svg.append(path);
    return svg;
  };
  const button = (action, label, className) => {
    const node = element("button", className);
    node.type = "button";
    node.dataset.action = action;
    node.setAttribute("aria-label", label);
    node.dataset.tooltip = label;
    return node;
  };
  const iconButton = (action, label, name) => {
    const node = button(action, label, "cgv-icon-button");
    node.append(icon(name));
    return node;
  };
  return { element, icon, button, iconButton };
}
