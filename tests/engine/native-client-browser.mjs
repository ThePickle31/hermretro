// The capture page's client (engine/src/device-capture/native-client.js) in jsdom, as a browser runs it against a
// capture session's view (native-capture-fixture.mjs, the native helper a stand-in): the page's markup, the window's
// globals the client reads, and a fetch that sends what a browser sends, records each request (and counts the controls
// still `sending`) and can lose or change one. jsdom leaves out what the client also needs, here stand-ins as small as
// the client's use of them: a dialog's showModal and close, an image's decode (a JPEG's size read from its own bytes),
// the clipboard and the annotation host. What a test reads of the page is `changes()`: each element with an id, as the
// user meets it, that changed; and `diagnostics()`, the shape of the measurements the client writes on its frame.
import { resolveObjectURL } from "node:buffer";

import { JSDOM } from "jsdom";

import { NATIVE_CAPTURE_PAGE } from "../../engine/src/device-capture/native-page.js";

// Node's own fetch, for what the page loads without a script asking (an image's bytes).
const load = globalThis.fetch;
// The globals the client and the modules it imports read from the window; the rest are Node's, as a browser's are its
// own: fetch (this browser's), URL and its blob URLs, AbortSignal, performance and the timers.
const WINDOW = [
  "window",
  "document",
  "navigator",
  "localStorage",
  "Event",
  "KeyboardEvent",
  "Option",
  "Image",
  "Node",
  "HTMLElement",
  "MutationObserver",
  "getComputedStyle",
  "requestAnimationFrame",
  "cancelAnimationFrame",
];
const ATTRIBUTES = [
  "role",
  "aria-label",
  "aria-pressed",
  "aria-selected",
  "aria-hidden",
  "title",
  "data-tooltip",
  "data-recording",
];
// The view's own frame data: what a test cannot pin (a run's durations) is left out of what it reads.
const DURATIONS = /Ms$/;
// Diagnostic readings that follow the polls' timing rather than the steps: only the rest of their shape is read.
const TIMED = new Set(["activity", "inFlight", "lastEvent", "buckets"]);

/**
 * A window on the page at `url` (the session's view), its globals in place until the test ends. `page` is the capture
 * page's markup (the standalone page, by default). `fetch` goes through `browser`'s log and faults; each of `unload`
 * runs before the window closes.
 */
export function browserWindow(t, url, { page = NATIVE_CAPTURE_PAGE } = {}) {
  const dom = new JSDOM(page, { url, pretendToBeVisual: true });
  const { window } = dom;
  const browser = {
    window,
    requests: [],
    faults: new Map(),
    copied: [],
    annotations: [],
    unload: [],
    holds: new Map(),
    retellings: new Map(),
    sending: 0,
  };
  const view = new URL(url);
  browser.fetch = async (address, init = {}) => {
    // A browser resolves an address against the page it is on.
    const target = new URL(address, url);
    const method = init.method ?? "GET";
    const headers = new Headers(init.headers);
    // A browser's own: a request with a body names the page's origin.
    if (method !== "GET" && method !== "HEAD") headers.set("origin", view.origin);
    const entry = {
      method,
      route: target.pathname.slice(view.pathname.length),
      // A JSON body, as the capture page sends; a form (the player's capture) is not read.
      ...(typeof init.body === "string" ? { body: JSON.parse(init.body) } : {}),
    };
    browser.requests.push(entry);
    const sent = () => load(target, { ...init, headers });
    const hold = browser.holds.get(entry.route);
    if (hold) {
      entry.held = true;
      await hold;
    }
    const fault = browser.faults.get(entry.route);
    const control = entry.route === "control";
    if (control) browser.sending++;
    let response;
    try {
      response = await (fault ? fault(sent, entry) : sent());
    } catch (error) {
      if (control) browser.sending--;
      throw error;
    }
    const retelling = browser.retellings.get(entry.route);
    if (retelling && response.status === 200) {
      browser.retellings.delete(entry.route);
      response = await retold(response, retelling);
    }
    entry.status = response.status;
    if (control) {
      // A control is done once the client has read its answer and acted on it: in the tasks after it reads it.
      const read = response.json.bind(response);
      response.json = () => read().finally(() => setTimeout(() => browser.sending--, 0));
    }
    return response;
  };
  /** `fault` for the next request to `route` only: it is given the request (to send) and its log entry. */
  browser.once = (route, fault) =>
    browser.faults.set(route, (sent, entry) => {
      browser.faults.delete(route);
      return fault(sent, entry);
    });
  /** The next answer to `route` that is a 200, whenever its request was sent (a frame's, waiting), `retold` by `change`. */
  browser.retell = (route, change) => browser.retellings.set(route, change);
  /** Whether a request to `route` is being held now. */
  browser.waiting = (route) =>
    browser.requests.some((entry) => entry.route === route && entry.held && entry.status === undefined);
  /** Keeps each request to `route` waiting, unsent, until the function returned is called. */
  browser.hold = (route) => {
    let release;
    browser.holds.set(route, new Promise((resolve) => (release = resolve)));
    return () => {
      browser.holds.delete(route);
      release();
    };
  };
  standIns(window, browser);
  const saved = new Map(WINDOW.map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
  saved.set("fetch", Object.getOwnPropertyDescriptor(globalThis, "fetch"));
  for (const name of WINDOW) {
    const value = window[name];
    Object.defineProperty(globalThis, name, {
      value: typeof value === "function" && /^[a-z]/.test(name) ? value.bind(window) : value,
      configurable: true,
      writable: true,
    });
  }
  Object.defineProperty(globalThis, "fetch", { value: browser.fetch, configurable: true, writable: true });
  t.after(() => {
    for (const unload of browser.unload) unload();
    window.close();
    for (const [name, descriptor] of saved)
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
  });
  return browser;
}

/** What jsdom does not do and the client needs, each as a browser does it. */
function standIns(window, browser) {
  const dialog = window.HTMLDialogElement.prototype;
  dialog.showModal = function () {
    this.setAttribute("open", "");
  };
  dialog.close = function () {
    if (!this.hasAttribute("open")) return;
    this.removeAttribute("open");
    // The close event is a task the browser queues, not part of close().
    setTimeout(() => this.dispatchEvent(new window.Event("close")), 0);
  };
  // A canvas this browser cannot draw on, as where a page is refused one: the timing diagnostics count it.
  window.HTMLCanvasElement.prototype.getContext = () => null;
  const sizes = new WeakMap();
  Object.defineProperties(window.HTMLImageElement.prototype, {
    decode: {
      configurable: true,
      async value() {
        const source = this.getAttribute("src");
        const size = source ? await decoded(source) : undefined;
        if (!size) throw new window.DOMException("The source image cannot be decoded.", "EncodingError");
        sizes.set(this, size);
      },
    },
    naturalWidth: {
      configurable: true,
      get() {
        return sizes.get(this)?.width ?? 0;
      },
    },
    naturalHeight: {
      configurable: true,
      get() {
        return sizes.get(this)?.height ?? 0;
      },
    },
  });
  Object.defineProperty(window.navigator, "clipboard", {
    configurable: true,
    value: { writeText: async (text) => void browser.copied.push(text) },
  });
  window.document.oai = {
    annotation: {
      request: (element, request) => {
        browser.annotations.push({ element: element.id, ...request });
        return { accepted: true };
      },
    },
  };
}

/** An image's size as a decoder finds it: a JPEG's from its frame header, any other image the page loads as served. */
async function decoded(source) {
  if (source.startsWith("blob:")) {
    const blob = resolveObjectURL(source);
    return blob ? jpegSize(Buffer.from(await blob.arrayBuffer())) : undefined;
  }
  const response = await load(source);
  await response.arrayBuffer();
  return response.ok && response.headers.get("content-type")?.startsWith("image/")
    ? { width: 1, height: 1 }
    : undefined;
}

function jpegSize(bytes) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return;
  for (let at = 2; at + 9 <= bytes.length;) {
    if (bytes[at] !== 0xff) return;
    const marker = bytes[at + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
      return { height: bytes.readUInt16BE(at + 5), width: bytes.readUInt16BE(at + 7) };
    at += 2 + bytes.readUInt16BE(at + 2);
  }
}

/**
 * What the page shows, from `roots` (the document's body, or the shadow roots the client draws into): each element with
 * an id, the open dialogs and the frame's data. `changes()` gives what changed since it was last called.
 */
export function pageReader(roots) {
  let last = {};
  const read = () => {
    const shown = {};
    for (const root of roots()) {
      for (const element of root.querySelectorAll("[id]")) shown[`#${name(element.id)}`] = describe(element);
      for (const dialog of root.querySelectorAll("dialog:not([id])"))
        shown[`dialog.${dialog.className}`] = describe(dialog);
    }
    return shown;
  };
  return {
    read,
    /** The shapes of the measurements written on the frame (`frame`, the element), by name. */
    diagnostics: (frame) =>
      Object.fromEntries(
        Object.entries(frame.dataset)
          .filter(([, value]) => value.startsWith("{"))
          .map(([name, value]) => [name, shape(JSON.parse(value))]),
      ),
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

// The error dialogs' and tooltips' ids count every one the page's modules have made in this run of the tests (which
// tests ran before decides them): which one it is is not read.
const name = (id) =>
  id.replace(/^cgv-preview-error-\d+-/, "cgv-preview-error-").replace(/^cgv-tooltip-\d+$/, "cgv-tooltip");

function describe(element) {
  const record = {};
  if (element.hidden) record.hidden = true;
  if (element.disabled) record.disabled = true;
  if (element.tagName === "DIALOG") record.open = element.hasAttribute("open");
  if (["INPUT", "SELECT"].includes(element.tagName)) record.value = element.value;
  for (const name of ATTRIBUTES) if (element.hasAttribute(name)) record[name] = element.getAttribute(name);
  // A blob URL is new for each frame shown: that one is shown, not which.
  if (element.tagName === "IMG" && element.hasAttribute("src"))
    record.src = element.getAttribute("src").startsWith("blob:") ? "<a frame>" : element.getAttribute("src");
  if (!element.querySelector("[id]")) {
    const text = element.textContent.replace(/\s+/g, " ").trim();
    if (text) record.text = text.replace(/● REC \d+:\d\d/, "● REC <elapsed>");
    const links = Array.from(element.querySelectorAll("a[href]"), (link) => link.getAttribute("href"));
    if (links.length) record.links = links;
  }
  const data = Object.entries(element.dataset).filter(([name]) => !["tooltip", "recording"].includes(name));
  if (data.length) record.data = Object.fromEntries(data.map(([name, value]) => [name, datum(name, value)]));
  return record;
}

// A measurement (JSON) changes with every frame: `diagnostics()` reads its shape.
function datum(name, value) {
  return DURATIONS.test(name) ? "<ms>" : value.startsWith("{") ? "<measurement>" : value;
}

// A diagnostic's shape: its names, reasons, flags and the objects that hold them, without its counts and times.
function shape(value) {
  if (Array.isArray(value)) return "<list>";
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key, item]) => !TIMED.has(key) && typeof item !== "number" && item !== null)
      .map(([key, item]) => [key, shape(item)]),
  );
}

/** `response` retold: its `status`, and its `headers` changed (a value, or null to leave a header out). */
export async function retold(response, { status = response.status, headers = {} } = {}) {
  const sent = new Headers(response.headers);
  for (const [name, value] of Object.entries(headers))
    if (value === null) sent.delete(name);
    else sent.set(name, value);
  const body = await response.arrayBuffer();
  return new Response([204, 304].includes(status) ? null : body, { status, headers: sent });
}
