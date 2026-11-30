/// <reference lib="dom" />
/**
 * A mouse press on one of the toolbar's controls while annotating: the press asks annotations to exit, and a
 * release over the same control then does what the control does (Resume for play and annotate). `toolbarActions` maps
 * each control to what it does; `annotations()` and `busy()` read the player's state when a press starts. What
 * it returns: `resumedClick(event, button)`, whether a click is the one such a press already acted on; `cancel()`;
 * and `pending()`, whether a press waits for its release.
 */
export function watchToolbarPointer({
  listen,
  timers,
  current,
  annotations,
  busy,
  toolbarActions,
  view,
  resume,
  action,
  show,
}) {
  let resumedPointer = null;
  let toolbarPointer = null;
  function resumedClick(event, button) {
    const pointer = event;
    if (
      !resumedPointer ||
      resumedPointer.button !== button ||
      !event.isTrusted ||
      (typeof pointer.pointerId === "number" && pointer.pointerId !== resumedPointer.id)
    )
      return false;
    resumedPointer = null;
    return true;
  }
  function forgetPointerAfterClick() {
    const sequence = resumedPointer;
    const timer = setTimeout(() => {
      if (resumedPointer === sequence) resumedPointer = null;
      timers.delete(timer);
    }, 0);
    timers.add(timer);
  }
  function cancelToolbarPointer() {
    toolbarPointer = null;
    resumedPointer = null;
  }
  // Native selection intercepts at Document capture. A real mouse gesture on
  // our own controls can request the public exit API at Window capture. Only
  // release over the same button commits its action; dragging away cancels it.
  // Do not cancel native events, infer targets by coordinates, or bypass a
  // rejected exit. Space-click remains the host's supported fallback.
  listen(
    window,
    "pointerdown",
    (raw) => {
      const event = raw;
      if (!event.isTrusted || !event.isPrimary || event.pointerType !== "mouse" || event.button !== 0) return;
      cancelToolbarPointer();
      const nativeAnnotations = annotations();
      if (!current() || !nativeAnnotations?.active() || busy()) return;
      const button = event.composedPath().find((node) => toolbarActions.has(node));
      if (!button || button.disabled) return;
      resumedPointer = { id: event.pointerId, button };
      // Native exit can resume the player before pointerup. Preserve the user's
      // original Resume intent instead of toggling that newly running game off.
      const operation = button === view.play || button === view.annotate ? resume : toolbarActions.get(button);
      let exit;
      try {
        exit = nativeAnnotations.exit().catch(() => false);
      } catch {
        exit = Promise.resolve(false);
      }
      toolbarPointer = { id: event.pointerId, button, exit, operation };
    },
    true,
  );
  listen(
    window,
    "pointerup",
    (raw) => {
      const event = raw;
      if (
        !event.isTrusted ||
        !event.isPrimary ||
        event.pointerType !== "mouse" ||
        event.button !== 0 ||
        event.pointerId !== resumedPointer?.id
      )
        return;
      const sequence = toolbarPointer;
      toolbarPointer = null;
      forgetPointerAfterClick();
      if (
        !sequence ||
        sequence.id !== event.pointerId ||
        !current() ||
        sequence.button.disabled ||
        !event.composedPath().includes(sequence.button)
      )
        return;
      void action(async () => {
        if (!(await sequence.exit)) {
          show("Close annotations with Esc, or hold Space and click a control.");
          return;
        }
        if (current()) await sequence.operation();
      });
    },
    true,
  );
  listen(
    window,
    "pointercancel",
    (raw) => {
      if (raw.pointerId !== resumedPointer?.id) return;
      toolbarPointer = null;
      forgetPointerAfterClick();
    },
    true,
  );
  return { resumedClick, cancel: cancelToolbarPointer, pending: () => toolbarPointer !== null };
}
