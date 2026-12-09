/// <reference lib="dom" />
const DISMISSED = ["state", "view-feedback", "recovery", "screenshot-recovery"];
export class CaptureNotices {
  #element;
  #base;
  #onError;
  #stateKey = "";
  #dismissedState = "";
  #recoveryPath = "";
  #dismissedRecovery = "";
  #capture = "";
  #toast;
  constructor(element, base, footer, onError) {
    this.#element = element;
    this.#base = base;
    this.#onError = onError;
    if (!footer) return;
    for (const id of DISMISSED) {
      const notice = element(id);
      notice.setAttribute("role", "button");
      notice.setAttribute("aria-live", "polite");
      notice.title = "Dismiss message";
      notice.tabIndex = 0;
      const dismiss = () => {
        if (id === "state") this.#dismissedState = this.#stateKey;
        else if (id === "recovery") this.#dismissedRecovery = this.#recoveryPath;
        notice.textContent = "";
        if (id === "recovery" || id === "screenshot-recovery") notice.hidden = true;
      };
      notice.addEventListener("click", dismiss);
      notice.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          dismiss();
        }
      });
    }
  }
  state(label, recording) {
    const key = recording ? "recording" : label;
    if (key !== this.#stateKey) {
      this.#stateKey = key;
      this.#dismissedState = "";
    }
    this.#element("state").textContent = key === this.#dismissedState ? "" : label;
    this.#element("state").dataset.recording = String(recording);
  }
  recovery(path) {
    const recovery = this.#element("recovery");
    if (path !== this.#recoveryPath) {
      this.#recoveryPath = path;
      this.#dismissedRecovery = "";
    }
    recovery.hidden = !path || path === this.#dismissedRecovery;
    recovery.textContent = "A partial recording was saved. Ask Hermes to recover it.";
  }
  saved(capture) {
    if (!capture || capture.id === this.#capture) return;
    this.#capture = capture.id;
    const saved = this.#element("saved");
    saved.hidden = false;
    const link = document.createElement("a");
    link.href = new URL(`captures/${capture.id}`, this.#base).href;
    link.textContent = capture.kind === "video" ? "Download clip" : "View image";
    link.target = "_blank";
    link.rel = "noopener";
    const copy = document.createElement("button");
    copy.textContent = "Copy path";
    const path = capture.path;
    copy.addEventListener("click", () => {
      void navigator.clipboard.writeText(path).catch(this.#onError);
    });
    saved.replaceChildren(
      document.createTextNode(capture.kind === "video" ? "Recording saved. " : "Screenshot saved. "),
      link,
      document.createTextNode(" · "),
      copy,
    );
    clearTimeout(this.#toast);
    this.#toast = setTimeout(() => {
      saved.hidden = true;
    }, 8000);
  }
  dispose() {
    clearTimeout(this.#toast);
  }
}
