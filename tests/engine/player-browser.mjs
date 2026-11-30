// The player's browser files (engine/src/web-annotations/) in jsdom, on a game's page: browserWindow
// (native-client-browser.mjs) with what the player also needs that jsdom leaves out, each a stand-in as small as the
// player's use of it: a ResizeObserver, scrolling into view, pointer capture, an image's decode the test settles, laid-out elements (a box for each one
// shown), a keyboard user's focus (`:focus-visible`) and dates in one locale and time zone. What a test reads is
// `treeReader`'s: every element of the page under a name made from its place, as the user meets it, and what changed.
import { createHash } from "node:crypto";

import idl from "jsdom/lib/generated/idl/utils.js";

import { browserWindow } from "./native-client-browser.mjs";

// GB Studio's web export as the player finds it: the game's canvas in #game, with something after it.
export const GAME_PAGE =
  '<!doctype html><html><head><title> Hello Color </title></head><body><main><div id="game"><canvas id="mainCanvas"></canvas></div><p id="after"></p></main></body></html>';
// Where the player's own files are: an address under it is read as one relative to that folder.
const FILES = new URL("../../engine/src/web-annotations/", import.meta.url).href;
const ATTRIBUTE_ORDER = (a, b) => (a.name < b.name ? -1 : 1);

/**
 * A window on `page` (a game's, by default) at `url`, its globals in place until the test ends: browserWindow's, the
 * page's location and session storage, a ResizeObserver, `Intl` formatting dates in en-US and UTC, and `decode`, how each image decodes (`decode(image)`
 * returns its promise; by default each one decodes). `browser.keyboard` makes focus a keyboard user's.
 */
export function playerWindow(t, { url = "https://preview.invalid/game/", page = GAME_PAGE } = {}) {
  const browser = browserWindow(t, url, { page });
  const { window } = browser;
  browser.decode = async () => {};
  browser.keyboard = false;
  browser.resizeObservers = [];
  Object.defineProperty(window.HTMLImageElement.prototype, "decode", {
    configurable: true,
    value() {
      return browser.decode(this);
    },
  });
  // An element shown has a box: jsdom lays nothing out, so each connected element is given its (empty) one.
  window.Element.prototype.getClientRects = function () {
    return this.isConnected ? [this.getBoundingClientRect()] : [];
  };
  // A menu scrolls its row into view: there is nothing to scroll here.
  window.Element.prototype.scrollIntoView = () => {};
  // A pointer held on a control stays its until released: jsdom has no pointer capture.
  window.Element.prototype.setPointerCapture = function (id) {
    this.capturedPointer = id;
  };
  const matches = window.Element.prototype.matches;
  window.Element.prototype.matches = function (selector) {
    if (selector === ":focus-visible") return browser.keyboard && this.ownerDocument.activeElement === this;
    return matches.call(this, selector);
  };
  class ResizeObserver {
    constructor(callback) {
      this.callback = callback;
      this.observed = [];
      browser.resizeObservers.push(this);
    }
    observe(element) {
      this.observed.push(element);
    }
    disconnect() {
      this.observed = [];
    }
  }
  const DateTimeFormat = Intl.DateTimeFormat;
  const fixed = {
    ...Object.fromEntries(Object.getOwnPropertyNames(Intl).map((name) => [name, Intl[name]])),
    DateTimeFormat: function (_locale, options) {
      return new DateTimeFormat("en-US", { ...options, timeZone: "UTC" });
    },
  };
  const globals = [
    ["ResizeObserver", ResizeObserver],
    ["Intl", fixed],
    ["location", window.location],
    ["sessionStorage", window.sessionStorage],
  ];
  const saved = new Map(globals.map(([name]) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
  for (const [name, value] of globals)
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  t.after(() => {
    for (const [name, descriptor] of saved)
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
  });
  return browser;
}

/**
 * `event` dispatched on `target` as the browser dispatches a user's own action (isTrusted), which a page can tell from
 * one a script dispatches: jsdom marks only its own so, and its dispatchEvent clears the mark (a script's is not).
 */
export function dispatchTrusted(target, event) {
  const impl = idl.implForWrapper(event);
  impl.isTrusted = true;
  return idl.implForWrapper(target)._dispatch(impl);
}

/** An image's decode the test settles: `decoding()` gives its promise, and `settle(ok)` ends the oldest one waiting. */
export function heldDecodes(browser) {
  const waiting = [];
  browser.decode = (image) =>
    new Promise((resolve, reject) =>
      waiting.push({
        src: image.getAttribute("src"),
        settle: (ok) => (ok ? resolve() : reject(new browser.window.DOMException("Cannot decode.", "EncodingError"))),
      }),
    );
  return {
    waiting: () => waiting.map((entry) => relative(entry.src)),
    settle: (ok) => waiting.shift().settle(ok),
  };
}

/** What a test records, step by step, and compares with its expected copy (`matches`, expected.mjs). */
export function steps(matches) {
  const recorded = [];
  return {
    add: (step, value) => recorded.push({ step, value }),
    check: (name) => matches(name, JSON.stringify(recorded, null, 2) + "\n"),
  };
}

/**
 * What `document` shows: each element of the body by a name made from its place (its tag, id, first class and, for
 * a control, the action, finish or state it names, with a number when siblings share that name; an element with an id
 * is named from there), the head's styles, and the element with focus. `normalize` is given each attribute's value and
 * each text, for what a test leaves out (a time, a blob's address). `changes()` gives what changed since it was last
 * called.
 */
export function treeReader(document, { normalize = (value) => value } = {}) {
  let last = {};
  const read = () => {
    const shown = {};
    // An element with an id is named by it alone, and the elements inside it from there.
    const visit = (element, parent) => {
      const key = element.id || !parent ? label(element) : `${parent} > ${label(element)}`;
      shown[key] = describe(element, normalize);
      for (const child of element.children) visit(child, key);
    };
    const placed = new Map();
    const label = (element) => {
      if (placed.has(element)) return placed.get(element);
      let name = element.tagName.toLowerCase();
      if (element.id) name += `#${counted(element.id)}`;
      const className = element.tagName === "BODY" ? "" : element.getAttribute("class")?.split(/\s+/)[0];
      if (className) name += `.${className}`;
      // A control by what it does: its action, the finish it shows, the state it opens.
      if (element.tagName === "BUTTON")
        for (const data of ["action", "deviceColor", "stateId"])
          if (element.dataset[data]) name += `[${element.dataset[data]}]`;
      const siblings = Array.from(element.parentElement?.children ?? []).filter(
        (other) => other.tagName === element.tagName && other.getAttribute("class") === element.getAttribute("class"),
      );
      const same = siblings.filter((other) => !other.id && !(other.tagName === "BUTTON" && other.dataset.action));
      if (same.length > 1 && same.includes(element)) name += `:${same.indexOf(element) + 1}`;
      placed.set(element, name);
      return name;
    };
    visit(document.body);
    for (const style of document.head.querySelectorAll("style"))
      shown[`head > style${Object.keys(style.dataset).map((name) => `[${name}]`)}`] = {
        bytes: style.textContent.length,
        sha256: digest(style.textContent),
      };
    const active = document.activeElement;
    shown.focus = active && active !== document.body ? pathOf(active, label) : "body";
    return shown;
  };
  return {
    read,
    changes() {
      const now = read(),
        changed = {};
      for (const [key, value] of Object.entries(now))
        if (JSON.stringify(value) !== JSON.stringify(last[key])) changed[key] = value;
      for (const key of Object.keys(last)) if (!(key in now)) changed[key] = "<removed>";
      last = now;
      return changed;
    },
  };
}

function pathOf(element, label) {
  const names = [];
  for (let at = element; at; at = at.id || at.tagName === "BODY" ? null : at.parentElement) names.unshift(label(at));
  return names.join(" > ");
}

function describe(element, normalize) {
  const record = {};
  const attributes = Array.from(element.attributes)
    .filter((attribute) => !["id", "class"].includes(attribute.name))
    .sort(ATTRIBUTE_ORDER);
  for (const { name, value } of attributes) record[name] = normalize(attributeValue(name, value));
  const classes = element.getAttribute("class")?.split(/\s+/).slice(1).filter(Boolean);
  if (classes?.length) record.classes = classes.join(" ");
  // What jsdom keeps as a property only: an inert element, and a control's state.
  if (element.inert) record.inert = true;
  // A style sheet by its size and digest: what it says is the module's own.
  if (element.tagName === "STYLE")
    return { ...record, bytes: element.textContent.length, sha256: digest(element.textContent) };
  if (!element.children.length) {
    const text = element.textContent.replace(/\s+/g, " ").trim();
    if (text) record.text = normalize(text);
  }
  const comments = Array.from(element.childNodes)
    .filter((node) => node.nodeType === node.COMMENT_NODE)
    .map((node) => node.data);
  if (comments.length) record.comments = comments;
  return record;
}

const digest = (text) => createHash("sha256").update(text).digest("hex");

function attributeValue(name, value) {
  if (name === "d") return `<path ${createHash("sha256").update(value).digest("hex").slice(0, 12)}>`;
  if (name === "src") return relative(value);
  if (["aria-describedby", "aria-labelledby"].includes(name)) return value.split(" ").map(counted).join(" ");
  return value;
}

// A tooltip's and an error dialog's ids count every one made in this run of the tests (which tests ran before decides
// them): which one it is is not read.
const counted = (id) =>
  id.replace(/^cgv-tooltip-\d+$/, "cgv-tooltip").replace(/^cgv-preview-error-\d+-/, "cgv-preview-error-");

/** A file of the player's own by its name in that folder; any other address as it is. */
function relative(address) {
  return address?.startsWith(FILES) ? `./${address.slice(FILES.length)}` : address;
}
