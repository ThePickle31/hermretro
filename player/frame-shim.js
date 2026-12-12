/**
 * hermretro — the player frame shim. GENERATED FILE, do not edit.
 * Source: page/frame/. Rebuild: node tools/bundle/bundle.mjs
 * Inlined first in the player frame page by the player backend (backend/player/); imports nothing.
 * build: esbuild 0.28.2
 * sources: sha256 eb6f2e3319b155a7a0791d9b2a0efe5e658acedd0c31041eecb7c1adf9363a93
 * body: sha256 536e1ad3fad320526ea1cbd7fd5c1e8e4da91476d61318fc90d6b89fbb99e17f
 */
(() => {
  // page/shared/player/protocol.js
  var TO_FRAME = "cmd";
  var CMD = Object.freeze({
    KEY: "key",
    SNAP: "snap",
    HOLD: "hold",
    RELEASE: "release",
    THEME: "theme",
    VIEW: "view",
    PRESS: "press",
    FINISH: "finish",
    ANNOTATE: "annotate",
    MARK_COLOR: "mark-color",
    MARK_REMOVE: "mark-remove",
    MARKS_TAKE: "marks-take",
    FLUSH: "flush",
    RESUME: "resume"
  });
  var FROM_FRAME = Object.freeze({
    LISTENING: "listening",
    LOG: "log",
    FOCUS: "focus",
    KEYS: "keys",
    SNAP: "snap",
    NOTE: "annotate",
    STATE: "state",
    MARKS: "marks",
    TAKEN: "marks-taken",
    FLUSHED: "flushed"
  });
  var VIEWS = Object.freeze(["full", "screen", "device"]);
  var PRESSABLE = Object.freeze(["play", "sound", "restart", "history", "screenshot", "record-video", "annotate"]);
  var DEVICE_RATIO = 850 / 1440;

  // page/frame/crop.js
  function frameImage(canvas) {
    try {
      return canvas ? canvas.toDataURL("image/png") : "";
    } catch {
      return "";
    }
  }
  function closeUp(canvas, box, { pad = 3, size = 96 } = {}) {
    if (!canvas || !box) {
      return "";
    }
    const unitX = canvas.width / 160;
    const unitY = canvas.height / 144;
    const left = Math.max(0, Math.floor(box.x * canvas.width - pad * unitX));
    const top = Math.max(0, Math.floor(box.y * canvas.height - pad * unitY));
    const width = Math.min(canvas.width - left, Math.ceil(box.w * canvas.width + 2 * pad * unitX));
    const height = Math.min(canvas.height - top, Math.ceil(box.h * canvas.height + 2 * pad * unitY));
    if (width <= 0 || height <= 0) {
      return "";
    }
    const zoom = Math.max(1, Math.floor(size / Math.max(width, height)));
    const out = document.createElement("canvas");
    out.width = width * zoom;
    out.height = height * zoom;
    const context = out.getContext("2d");
    context.imageSmoothingEnabled = false;
    context.drawImage(canvas, left, top, width, height, 0, 0, out.width, out.height);
    try {
      return out.toDataURL("image/png");
    } catch {
      return "";
    }
  }

  // page/shared/player/targets.js
  var KIND_WORDS = { sprite: "Sprite", background: "Background tile", window: "Window tile", frame: "Whole screen" };
  function targetKind(role) {
    return String(role ?? "").replace(/^game-/, "") || "frame";
  }
  function targetLabel(name, role) {
    const kind = targetKind(role);
    const group = /group;\s*(\d+)\s*parts/i.exec(String(name ?? ""));
    if (kind === "sprite") {
      return group ? `Sprite · ${group[1]} parts` : "Sprite part";
    }
    return KIND_WORDS[kind] ?? "Part of the screen";
  }

  // page/frame/note-card.js
  function openNoteCard(overlay, target, { onAsk, onCancel }) {
    overlay.root.querySelector(".hr-card")?.remove();
    const bounds = overlay.bounds();
    const card = document.createElement("div");
    const title = document.createElement("b");
    const kind = document.createElement("small");
    const note = document.createElement("textarea");
    const actions = document.createElement("div");
    const cancel = document.createElement("button");
    const ask = document.createElement("button");
    card.className = "hr-card";
    title.textContent = targetLabel(target.name, target.role);
    kind.textContent = target.name || "Part of the screen";
    note.placeholder = "What should HermRetro change or check here?";
    cancel.textContent = "Cancel";
    ask.textContent = "Ask HermRetro";
    ask.dataset.primary = "true";
    actions.append(cancel, ask);
    card.append(title, kind, note, actions);
    const below = bounds.top + (target.box.y + target.box.h) * bounds.height + 10;
    card.style.left = `${Math.min(innerWidth - 300, Math.max(8, bounds.left + target.box.x * bounds.width))}px`;
    card.style.top = `${Math.min(innerHeight - 180, below)}px`;
    cancel.addEventListener("click", () => {
      card.remove();
      onCancel();
    });
    ask.addEventListener("click", () => onAsk(note.value));
    card.addEventListener("pointerdown", (event) => event.stopPropagation());
    card.addEventListener("keydown", (event) => event.stopPropagation());
    overlay.root.append(card);
    note.focus();
  }

  // page/frame/overlay.js
  var element = (className, text) => {
    const node = document.createElement("div");
    node.className = className;
    if (text !== void 0) {
      node.textContent = text;
    }
    return node;
  };
  function boxIn(rect, bounds) {
    return {
      x: (rect.x - bounds.left) / bounds.width,
      y: (rect.y - bounds.top) / bounds.height,
      w: rect.width / bounds.width,
      h: rect.height / bounds.height
    };
  }
  function createOverlay(surfaceElement, { tip = null, onMove, onDown }) {
    const root = element("hr-ann");
    const layer = element("hr-layer");
    root.append(element("hr-veil"), layer, element("hr-frozen", "Frozen"));
    if (tip) {
      root.append(element("hr-tip", tip));
    }
    let bounds = surfaceElement.getBoundingClientRect();
    const place = () => {
      bounds = surfaceElement.getBoundingClientRect();
      Object.assign(root.style, { left: `${bounds.left}px`, top: `${bounds.top}px`, width: `${bounds.width}px`, height: `${bounds.height}px` });
    };
    const boxNode = (className, box) => {
      const node = element(`hr-box ${className}`);
      Object.assign(node.style, {
        left: `${box.x * bounds.width}px`,
        top: `${box.y * bounds.height}px`,
        width: `${box.w * bounds.width}px`,
        height: `${box.h * bounds.height}px`
      });
      return node;
    };
    const draw = ({ hovered, marks, selectedId }) => {
      const nodes = [];
      for (const mark of marks) {
        const node = boxNode(mark.id === selectedId ? "mark on" : "mark", mark.box);
        const badge = element("hr-n", String(mark.n));
        badge.classList.toggle("in-top", mark.box.y * bounds.height < 10);
        badge.classList.toggle("in-right", (mark.box.x + mark.box.w) * bounds.width > bounds.width - 10);
        node.append(badge);
        nodes.push(node);
      }
      if (hovered && !marks.some((mark) => mark.id === hovered.id)) {
        nodes.push(boxNode("hov", hovered.box));
        const label = element("hr-label", targetLabel(hovered.name, hovered.role));
        Object.assign(label.style, { left: `${Math.min(hovered.box.x * bounds.width, bounds.width - 140)}px`, top: `${Math.max(hovered.box.y * bounds.height, 30)}px` });
        nodes.push(label);
      }
      layer.replaceChildren(...nodes);
    };
    root.addEventListener("pointermove", (event) => onMove(event));
    root.addEventListener("pointerdown", (event) => onDown(event));
    addEventListener("resize", place);
    place();
    document.body.append(root);
    return {
      root,
      place,
      draw,
      bounds: () => bounds,
      remove() {
        removeEventListener("resize", place);
        root.remove();
      }
    };
  }

  // page/frame/post.js
  function post(message) {
    try {
      parent.postMessage(message, "*");
    } catch {
    }
  }
  function withoutToken(text, pathname = location.pathname) {
    const token = pathname.split("/")[1];
    return token ? text.replaceAll(token, "…") : text;
  }

  // page/frame/view.css.js
  var FULL = `
html:not([data-hr-ui=inline]) .codex-game-view .cgv-player,
html:not([data-hr-ui=inline]) .codex-game-view .cgv-mode-views{width:max(220px,min(calc((100svh - 136px)*850/1440),calc(100vw - 112px)));max-width:none}
`;
  var INLINE = `
html[data-hr-ui=inline],html[data-hr-ui=inline] body{margin:0;width:100%;height:100%;overflow:hidden!important;background:transparent!important}
html[data-hr-ui=inline] .codex-game-view{position:fixed;inset:0;display:grid;place-items:center;margin:0;padding:0;gap:0;min-height:0}
html[data-hr-ui=inline] .codex-game-view :is(.cgv-header,.cgv-colors,.cgv-recording,.cgv-source-modes,.cgv-hint-area,.cgv-install-slot,.cgv-device-view){display:none!important}
html[data-hr-ui=inline] .codex-game-view .cgv-mode-views{width:100vw;height:100vh;max-width:none;display:grid;place-items:center}
html[data-hr-ui=inline] .codex-game-view :is(.cgv-views-stage,.cgv-player,.cgv-device-stage){width:100%;height:100%;display:grid;place-items:center;margin:0}
html[data-hr-ui=inline] .codex-game-view .cgv-shared-footer{position:fixed;left:50%;bottom:8px;transform:translateX(-50%);width:min(320px,calc(100vw - 16px));margin:0;z-index:5}
html[data-hr-ui=inline] .codex-game-view .cgv-handheld{width:min(100vw,calc(100vh*850/1440));filter:none;overflow-clip-margin:0}
html[data-hr-ui=inline][data-hr-view=screen] .codex-game-view .cgv-handheld{width:min(100vw,calc(100vh*10/9));aspect-ratio:10/9;overflow:hidden;border-radius:4px}
html[data-hr-ui=inline][data-hr-view=screen] .codex-game-view :is(.cgv-shell,.cgv-title,.cgv-device-controls){display:none!important}
html[data-hr-ui=inline][data-hr-view=screen] .codex-game-view .cgv-screen{inset:0;top:0;left:0;width:100%;height:100%}
`;
  var ENGINE_ANNOTATE = `
body>div[aria-hidden=true][style*="z-index: 999"]{display:none!important}
html[data-hr-ui=inline] .codex-game-view[data-annotating=true] .cgv-status{display:none!important}
`;
  var OVERLAY = `
.hr-ann{position:fixed;z-index:40;cursor:crosshair;--hr-a:var(--hr-accent,#3d7bff);font:600 11.5px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.hr-ann .hr-veil{position:absolute;inset:0;background:#0a0f1950;pointer-events:none;border-radius:2px}
.hr-ann .hr-box{position:absolute;pointer-events:none;border-radius:3px}
.hr-ann .hr-box.hov{outline:2px dashed var(--hr-a);background:color-mix(in srgb,var(--hr-a) 14%,transparent)}
.hr-ann .hr-box.mark{outline:2px solid var(--hr-a);box-shadow:0 0 0 4px color-mix(in srgb,var(--hr-a) 30%,transparent)}
.hr-ann .hr-box.mark.on{outline-width:3px}
.hr-ann .hr-n{position:absolute;top:-9px;right:-9px;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--hr-a);color:#fff;font:700 10.5px/1 ui-monospace,monospace}
.hr-ann .hr-n.in-top{top:2px}
.hr-ann .hr-n.in-right{right:2px}
.hr-ann .hr-label{position:absolute;transform:translateY(calc(-100% - 6px));white-space:nowrap;pointer-events:none;background:#141b29ee;color:#e8edf6;border:1px solid #ffffff22;border-radius:7px;padding:3px 8px;box-shadow:0 6px 16px #0006}
.hr-ann .hr-frozen{position:absolute;left:8px;bottom:8px;pointer-events:none;background:#000b;color:#fff;border-radius:6px;padding:3px 8px;font:600 11px/1.2 ui-monospace,monospace}
.hr-ann .hr-tip{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);pointer-events:none;white-space:nowrap;background:#000b;color:#fff;border-radius:999px;padding:4px 10px}
.hr-card{position:fixed;z-index:41;width:min(290px,calc(100vw - 16px));padding:12px;border-radius:12px;background:#141b29;color:#e8edf6;border:1px solid #ffffff22;box-shadow:0 18px 50px #0008;display:flex;flex-direction:column;gap:8px;cursor:default;font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.hr-card small{color:#9aa8c0;margin-top:-6px}
.hr-card textarea{min-height:60px;resize:vertical;border:1px solid var(--hr-accent,#3d7bff);border-radius:8px;padding:7px 9px;font:inherit;color:inherit;background:#0d1320}
.hr-card div{display:flex;justify-content:flex-end;gap:6px}
.hr-card button{min-height:30px;padding:5px 11px;border:0;border-radius:8px;background:transparent;color:#9aa8c0;font:600 12.5px inherit;cursor:pointer}
.hr-card button[data-primary]{background:var(--hr-accent,#3d7bff);color:#fff}
`;
  var FRAME_CSS = FULL + INLINE + ENGINE_ANNOTATE + OVERLAY;

  // page/frame/view.js
  var html = document.documentElement;
  function installStyles() {
    const add = () => {
      const style = document.createElement("style");
      style.id = "hr-frame";
      style.textContent = FRAME_CSS;
      document.head.append(style);
    };
    if (document.head) {
      add();
    } else {
      addEventListener("DOMContentLoaded", add, { once: true });
    }
  }
  function setView(view) {
    if (!VIEWS.includes(view)) {
      return;
    }
    if (view === "full") {
      delete html.dataset.hrUi;
      delete html.dataset.hrView;
    } else {
      html.dataset.hrUi = "inline";
      html.dataset.hrView = view;
    }
    dispatchEvent(new Event("resize"));
  }
  var inlineUi = () => html.dataset.hrUi === "inline";

  // page/frame/annotate-host.js
  var SURFACE_ID = "hermretro";
  var clone = (value) => {
    try {
      return JSON.parse(JSON.stringify(value ?? null));
    } catch {
      return null;
    }
  };
  function installAnnotateHost() {
    let surface = null;
    let active = false;
    let overlay = null;
    let hovered = null;
    let marks = [];
    let selectedId = null;
    const announce = (on) => document.dispatchEvent(new CustomEvent("oaiannotationmodechange", { detail: { active: on } }));
    const describeMarks = () => marks.map(({ n, id, name, role, metadata, colors, original, box }) => ({ n, id, name, role, metadata, colors, original, image: closeUp(surface?.element, box) }));
    const publish = () => post({ cs: FROM_FRAME.MARKS, marks: describeMarks() });
    const draw = () => overlay?.draw({ hovered, marks, selectedId });
    const select = (id) => {
      selectedId = id;
      try {
        surface?.renderSelection?.({ selectedId: id, hoveredId: null });
      } catch {
      }
      draw();
    };
    const hit = (event) => {
      try {
        const target = surface?.hitTest({ clientX: event.clientX, clientY: event.clientY });
        return target?.rect ? { ...target, box: boxIn(target.rect, overlay.bounds()) } : null;
      } catch {
        return null;
      }
    };
    const finishWithNote = (target, note) => {
      post({
        cs: FROM_FRAME.NOTE,
        target: { name: target.name, role: target.role, metadata: clone(target.metadata) },
        note,
        image: frameImage(surface?.element)
      });
      setActive(false);
    };
    const onDown = (event) => {
      const target = hit(event);
      if (!target) {
        return;
      }
      hovered = null;
      if (!inlineUi()) {
        const cancel = () => {
          marks = [];
          select(null);
        };
        marks = [{ ...target, n: 1, colors: null, original: null }];
        select(target.id);
        openNoteCard(overlay, target, { onAsk: (note) => finishWithNote(target, note), onCancel: cancel });
        return;
      }
      if (!marks.some((mark) => mark.id === target.id)) {
        marks = [...marks, { ...target, n: marks.length + 1, metadata: clone(target.metadata), colors: null, original: null }];
      }
      select(target.id);
      publish();
    };
    const onMove = (event) => {
      const next = hit(event);
      if (next?.id !== hovered?.id) {
        hovered = next;
        draw();
      }
    };
    function setActive(on) {
      if (active === on || on && !surface) {
        return;
      }
      active = on;
      hovered = null;
      marks = [];
      selectedId = null;
      overlay?.remove();
      overlay = on ? createOverlay(surface.element, { tip: inlineUi() ? null : "Click a thing in the game · Esc to finish", onDown, onMove }) : null;
      draw();
      if (inlineUi()) {
        publish();
      }
      announce(on);
    }
    const onControls = (controls) => {
      const mark = marks.find((entry) => entry.id === selectedId);
      if (!mark || !Array.isArray(controls)) {
        return;
      }
      mark.colors = controls.map((control) => control.currentValue);
      mark.original ??= [...mark.colors];
      publish();
    };
    const setColor = (id, index, value) => {
      const mark = marks.find((entry) => entry.id === id);
      const original = mark?.original?.[index];
      if (!mark || !original || !surface?.element) {
        return;
      }
      select(id);
      surface.element.dispatchEvent(
        new CustomEvent("oaiannotationcontrolchange", {
          detail: {
            action: value ? "preview" : "reset",
            callback: `palette-${index}`,
            value: value || original,
            virtualTarget: { surfaceId: SURFACE_ID, targetId: id }
          }
        })
      );
    };
    const removeMark = (id) => {
      marks = marks.filter((mark) => mark.id !== id).map((mark, index) => ({ ...mark, n: index + 1 }));
      select(marks.at(-1)?.id ?? null);
      publish();
    };
    const takeMarks = (id) => {
      post({ cs: FROM_FRAME.TAKEN, id, image: frameImage(surface?.element), marks: describeMarks() });
      setActive(false);
    };
    addEventListener(
      "keydown",
      (event) => {
        if (active && event.key === "Escape") {
          event.stopPropagation();
          setActive(false);
        }
      },
      true
    );
    document.oai = Object.assign(document.oai || {}, {
      annotation: {
        registerSurface(options) {
          surface = options;
          return {
            dispose() {
              if (surface === options) {
                setActive(false);
                surface = null;
              }
            },
            invalidate() {
              overlay?.place();
              draw();
            }
          };
        },
        registerControls() {
          return { update: (state) => onControls(state?.controls), dispose() {
          } };
        },
        isActive: () => active,
        toggle(on) {
          if (!surface) {
            return { accepted: false };
          }
          setTimeout(() => setActive(Boolean(on)));
          return { accepted: true };
        },
        request() {
          if (!surface) {
            return { accepted: false };
          }
          setTimeout(() => setActive(true));
          return { accepted: true };
        }
      }
    });
    return { setActive, setColor, removeMark, takeMarks, isActive: () => active };
  }

  // page/shared/player/keys.js
  var defaults = {
    Down: ["ArrowDown", "s"],
    Left: ["ArrowLeft", "a"],
    Right: ["ArrowRight", "d"],
    Up: ["ArrowUp", "w"],
    A: ["z", "j", "Alt"],
    B: ["x", "k", "Control"],
    Start: ["Enter"],
    Select: ["Shift"]
  };
  var symbols = { arrowup: "↑", arrowdown: "↓", arrowleft: "←", arrowright: "→", enter: "Enter", " ": "Space" };
  var cap = (key) => Object.hasOwn(symbols, key) ? symbols[key] : key.length === 1 ? key.toUpperCase() : key;
  var modifiers = /* @__PURE__ */ new Set(["shift", "control", "alt", "meta", "tab", "escape"]);
  function bindingsFor(custom) {
    const owner = /* @__PURE__ */ new Map();
    for (const [button, standard2] of Object.entries(defaults)) {
      const override = custom?.[button.toLowerCase()];
      const keys = Array.isArray(override) && override.length ? override : standard2;
      for (const key of keys) {
        if (typeof key === "string" && key && key.length <= 24 && !modifiers.has(key.toLowerCase())) owner.set(key.toLowerCase(), button);
      }
    }
    owner.set("p", "Select");
    const buttons = Object.fromEntries(Object.keys(defaults).map((name) => [name, []]));
    for (const [key, button] of owner) buttons[button].push(cap(key));
    for (const [button, primary, alias] of [["A", "Z", "J"], ["B", "X", "K"]]) {
      if (buttons[button].includes(primary) && buttons[button].includes(alias)) {
        buttons[button] = buttons[button].filter((key) => key !== alias);
      }
    }
    return { buttons, owner };
  }
  var standard = bindingsFor();
  var BUTTON_KEYS = standard.buttons;
  function gameKey(key, bindings = standard) {
    if (typeof key !== "string") return null;
    const name = key.toLowerCase();
    const button = bindings.owner.get(name);
    if (!button) return null;
    return cap(name);
  }

  // page/frame/engine.js
  var ROOT = ".codex-game-view";
  var playerRoot = () => document.querySelector(ROOT);
  var gameCanvas = () => document.querySelector("#mainCanvas");
  function press(action) {
    if (!PRESSABLE.includes(action)) {
      return false;
    }
    const button = playerRoot()?.querySelector(`[data-action="${action}"]`);
    if (!button || button.disabled) {
      return false;
    }
    button.click();
    return true;
  }
  function chooseFinish(id) {
    const swatch = /^[a-z0-9-]{1,40}$/.test(String(id)) ? playerRoot()?.querySelector(`[data-device-color="${id}"]`) : null;
    swatch?.click();
    return Boolean(swatch);
  }
  function readState(root) {
    const indicator = root.querySelector(".cgv-record-indicator");
    return {
      ready: true,
      paused: root.dataset.paused === "true",
      muted: root.dataset.muted === "true",
      annotating: root.dataset.annotating === "true",
      recording: Boolean(indicator && !indicator.hidden)
    };
  }
  function watchState(onBindings = () => {
  }) {
    let controls;
    document.defaultView?.addEventListener("hermretro-player-runtime", ({ detail }) => {
      controls = detail.controls;
    }, { once: true });
    let last = "";
    const report = (root) => {
      const state = readState(root);
      const key = JSON.stringify(state);
      if (key !== last) {
        last = key;
        post({ cs: FROM_FRAME.STATE, ...state, controls: controls?.() });
      }
    };
    const watch = async (root) => {
      if (document.documentElement.dataset.hrView !== "screen") {
        await root.querySelector("img.cgv-shell")?.decode?.().catch(() => {
        });
      }
      const custom = controls?.();
      onBindings(bindingsFor(custom));
      const observer = new MutationObserver(() => report(root));
      observer.observe(root, { subtree: true, attributes: true, attributeFilter: ["data-paused", "data-muted", "data-annotating", "hidden"] });
      report(root);
    };
    const existing = playerRoot();
    if (existing) {
      void watch(existing);
      return;
    }
    const waiting = new MutationObserver(() => {
      const root = playerRoot();
      if (root) {
        waiting.disconnect();
        void watch(root);
      }
    });
    waiting.observe(document.documentElement, { childList: true, subtree: true });
  }

  // page/frame/commands.js
  var setTheme = (css) => {
    let style = document.getElementById("hermes-theme");
    if (!style) {
      style = document.createElement("style");
      style.id = "hermes-theme";
      document.head.append(style);
    }
    style.textContent = typeof css === "string" ? css : "";
  };
  var PAGE = "page";
  function listenForCommands(annotate, saves2, hold3) {
    const handlers = {
      // Dispatched on the body: the player's handlers call target.closest and ignore keys aimed at its
      // own buttons, and the event still bubbles up to window where the game reads it.
      [CMD.KEY]: ({ key, code, down }) => (document.body || document.documentElement).dispatchEvent(new KeyboardEvent(down ? "keydown" : "keyup", { key, code, bubbles: true, cancelable: true })),
      [CMD.SNAP]: ({ id }) => post({ cs: FROM_FRAME.SNAP, id, url: frameImage(gameCanvas()) }),
      [CMD.HOLD]: () => hold3(PAGE, true),
      [CMD.RELEASE]: () => hold3(PAGE, false),
      [CMD.THEME]: ({ css }) => setTheme(css),
      [CMD.VIEW]: ({ view }) => setView(view),
      [CMD.PRESS]: ({ action }) => press(action),
      [CMD.FINISH]: ({ id }) => chooseFinish(id),
      // Entering goes through the player's own button, so the engine freezes the frame and tracks it.
      [CMD.ANNOTATE]: ({ on }) => annotate && (on ? !annotate.isActive() && press("annotate") : annotate.setActive(false)),
      [CMD.MARK_COLOR]: ({ id, index, value }) => annotate?.setColor(id, index, value),
      [CMD.MARK_REMOVE]: ({ id }) => annotate?.removeMark(id),
      [CMD.MARKS_TAKE]: ({ id }) => annotate?.takeMarks(id),
      [CMD.FLUSH]: ({ id }) => void saves2?.flush().then((kept) => post({ cs: FROM_FRAME.FLUSHED, id, kept })),
      [CMD.RESUME]: () => saves2?.resume()
    };
    addEventListener("message", (event) => {
      const data2 = event.data;
      if (event.source === parent && data2 && data2.cs === TO_FRAME) {
        handlers[data2.type]?.(data2);
      }
    });
    let bindings;
    const held = /* @__PURE__ */ new Set();
    const publish = () => post({ cs: FROM_FRAME.KEYS, keys: [...held] });
    const highlight = (event) => {
      const key = gameKey(event.key, bindings);
      if (!key || event.repeat) return;
      if (event.type === "keydown") {
        if (event.ctrlKey || event.altKey || event.metaKey || event.target?.closest?.("textarea,input,select,[contenteditable]")) return;
        held.add(key);
      } else if (!held.delete(key)) return;
      publish();
    };
    addEventListener("keydown", highlight, true);
    addEventListener("keyup", highlight, true);
    addEventListener("blur", () => {
      held.clear();
      publish();
    });
    addEventListener("focus", () => post({ cs: FROM_FRAME.FOCUS, value: true }));
    addEventListener("blur", () => post({ cs: FROM_FRAME.FOCUS, value: false }));
    post({ cs: FROM_FRAME.LISTENING, saves: Boolean(saves2) });
    return (value) => {
      bindings = value;
    };
  }

  // page/frame/playback.js
  var RUNTIME_READY = "hermretro-player-runtime";
  function hold(player) {
    if (!player.isPaused || player.isRewinding) {
      player.windowBlur();
    }
    let resumeOnRelease = !player.isPaused;
    if (resumeOnRelease) {
      player.cancelAnimationFrame();
      player.audio.pause();
    }
    const resume = player.resume;
    player.resume = () => {
      resumeOnRelease = true;
    };
    return () => {
      player.resume = resume;
      if (resumeOnRelease) {
        resume.call(player);
      }
      return resumeOnRelease;
    };
  }
  function installPlaybackHold() {
    const reasons = /* @__PURE__ */ new Set();
    let player = null;
    let audioContext = null;
    let release = null;
    let suspendedBeforeInput = false;
    const sync = () => {
      if (!reasons.size && !document.hidden) {
        const resumed = release?.();
        release = null;
        if (resumed && suspendedBeforeInput && !player.audio.started) {
          void audioContext.resume().catch(() => {
          });
        }
        suspendedBeforeInput = false;
      } else if (player && !release) {
        release = hold(player);
        if (!player.audio.started && audioContext?.state === "running") {
          suspendedBeforeInput = true;
          void audioContext.suspend().catch(() => {
          });
        }
      }
    };
    addEventListener(RUNTIME_READY, ({ detail }) => {
      const { Emulator, currentPlayer, context } = detail;
      const start = Emulator.start;
      Emulator.start = function(...args) {
        const result = start.apply(this, args);
        release = null;
        player = currentPlayer();
        audioContext = context;
        sync();
        return result;
      };
    }, { once: true });
    document.addEventListener("visibilitychange", sync);
    return (reason, held) => {
      if (held) {
        reasons.add(reason);
      } else {
        reasons.delete(reason);
      }
      sync();
    };
  }

  // page/frame/saves.js
  var SAVE_KEY = "extram";
  var KEEPALIVE_BYTES = 64 * 1024;
  var RUNTIME_READY2 = "hermretro-player-runtime";
  var RESTART = '.codex-game-view [data-action="restart"]';
  var SAVING = "battery-save";
  function batterySave({ save, saveRevision }, hold3) {
    if (save === void 0) {
      return null;
    }
    let revision = saveRevision;
    let held = save ? JSON.stringify(Array.from(atob(save), (character) => character.charCodeAt(0))) : null;
    let wanted = held;
    let refused = false;
    let running = null;
    let vm = null;
    const send = async (value) => {
      const body = Uint8Array.from(JSON.parse(value));
      try {
        const response = await fetch(`./codex-save?revision=${encodeURIComponent(revision)}`, { method: "POST", body, keepalive: body.length <= KEEPALIVE_BYTES });
        const answer = response.ok ? await response.json() : null;
        refused = response.status === 409;
        if (typeof answer?.revision !== "string") {
          return false;
        }
        revision = answer.revision;
        held = value;
        return true;
      } catch {
        return false;
      }
    };
    const run = async () => {
      while (!refused && wanted !== held) {
        if (!await send(wanted)) {
          break;
        }
      }
      return refused || wanted === held;
    };
    const drain = () => {
      running ??= run().finally(() => {
        running = null;
      });
      return running;
    };
    const flush = () => {
      hold3(SAVING, true);
      if (vm?.extRamUpdated) {
        vm.extRamUpdated = false;
        vm.updateExtRam();
      }
      return drain();
    };
    const resume = () => hold3(SAVING, false);
    addEventListener(RUNTIME_READY2, ({ detail }) => {
      vm = detail.vm;
    }, { once: true });
    addEventListener("pagehide", flush);
    let restarting = false;
    document.addEventListener("click", (event) => {
      const restart = event.target?.closest?.(RESTART);
      if (restart && !restarting) {
        event.stopImmediatePropagation();
        event.preventDefault();
        void flush().then((kept) => {
          if (kept) {
            restarting = true;
            restart.click();
            restarting = false;
          }
          setTimeout(resume);
        });
      }
    }, true);
    return {
      seed: held,
      write(value) {
        if (JSON.parse(value).length) {
          wanted = value;
          void drain();
        }
      },
      flush,
      resume
    };
  }

  // page/frame/sandbox.js
  var describe = (value) => {
    if (value instanceof Error) {
      return value.stack || value.message;
    }
    if (typeof value === "object") {
      try {
        return JSON.stringify(value);
      } catch {
        return String(value);
      }
    }
    return String(value);
  };
  function forwardLogs() {
    const send = (level, values) => post({ cs: FROM_FRAME.LOG, level, text: withoutToken(values.map(describe).join(" ")).slice(0, 2e3) });
    for (const level of ["warn", "error"]) {
      const original = console[level].bind(console);
      console[level] = (...values) => {
        send(level, values);
        original(...values);
      };
    }
    addEventListener("error", (event) => send("error", [`${event.message} @${event.lineno}`]));
    addEventListener("unhandledrejection", (event) => send("error", ["unhandled: ", event.reason]));
  }
  function memoryStorage(seed = {}, written = () => {
  }) {
    const items = new Map(Object.entries(seed));
    return {
      getItem: (key) => items.has(String(key)) ? items.get(String(key)) : null,
      setItem: (key, value) => {
        items.set(String(key), String(value));
        written(String(key), String(value));
      },
      removeItem: (key) => {
        items.delete(String(key));
      },
      clear: () => items.clear(),
      key: (index) => [...items.keys()][index] ?? null,
      get length() {
        return items.size;
      }
    };
  }
  function installStorage(params2, defaultColor, colorKey, saves2) {
    const asked = params2.get("color") || "";
    const color = /^[a-z0-9-]{1,40}$/.test(asked) ? asked : defaultColor;
    const seed = { [colorKey]: color };
    if (saves2?.seed) {
      seed[SAVE_KEY] = saves2.seed;
    }
    const local = saves2 ? memoryStorage(seed, (key, value) => key === SAVE_KEY && saves2.write(value)) : memoryStorage(seed);
    Object.defineProperty(window, "localStorage", { value: local, configurable: true });
    Object.defineProperty(window, "sessionStorage", { value: memoryStorage(), configurable: true });
  }
  function installFetch() {
    const realFetch = window.fetch.bind(window);
    window.fetch = (input, init) => {
      if (init && init.mode === "same-origin") {
        init = { ...init, mode: "cors", credentials: "omit" };
      }
      if (input instanceof Request && input.mode === "same-origin") {
        input = new Request(input, { mode: "cors", credentials: "omit" });
      }
      return realFetch(input, init);
    };
  }

  // page/frame/index.js
  var params = new URLSearchParams(location.search);
  var data = document.currentScript.dataset;
  var hold2 = installPlaybackHold();
  var saves = batterySave(data, hold2);
  forwardLogs();
  installStorage(params, "__DEFAULT_COLOR__", "__COLOR_KEY__", saves);
  installFetch();
  setView(params.get("view") || "full");
  installStyles();
  var setBindings = listenForCommands("guest" in data ? null : installAnnotateHost(), saves, hold2);
  watchState(setBindings);
})();
