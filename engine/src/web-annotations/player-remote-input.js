/// <reference lib="dom" />
/**
 * What the preview asks of the game's input through `remoteInput` (input-owner.js; absent on a runtime without one):
 * whether it may hold the game's buttons now, and holding them. A hold is refused, with nothing applied, unless input
 * is ready and the game is the preview's checked build (`verifiedBuild()`), still current, before and after the check.
 */
export function remoteInputControls({ remoteInput, player, current, verifiedBuild }) {
  function inputReadiness() {
    const state = remoteInput?.readiness() ?? { generation: 0, ready: false, reason: "unsupported_runtime" };
    // A controller's first poll may not emit its already-held buttons. Do not
    // take ownership while any browser gamepad is connected or unreadable.
    try {
      if (typeof navigator.getGamepads === "function" && [...navigator.getGamepads()].some((pad) => pad?.connected)) {
        return { ...state, ready: false, reason: "human_controller" };
      }
    } catch {
      return { ...state, ready: false, reason: "human_controller_unknown" };
    }
    return state;
  }
  return {
    inputReadiness,
    async holdInput(command) {
      const rejected = () => ({
        id: command.id,
        generation: command.generation,
        outcome: "rejected",
        reason: "unavailable",
        applied: false,
        requestedDurationMs: command.durationMs,
        observedHoldMs: 0,
        startFrame: Math.floor(player.ticks / 70_224),
        endFrame: Math.floor(player.ticks / 70_224),
        mcpButtonsReleased: true,
      });
      if (!remoteInput || !inputReadiness().ready) return rejected();
      try {
        await verifiedBuild();
      } catch {
        return rejected();
      }
      if (!current() || !inputReadiness().ready) return rejected();
      return remoteInput.hold(command);
    },
  };
}
