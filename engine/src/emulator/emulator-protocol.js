// The emulator worker's protocol, as the service speaks it to scripts/emulator_worker.py: the methods it sends (each
// one the worker's dispatch answers), those that start a worker of their own, and those that read a recording
// without a session. The limits both sides hold are in emulator-limits.js; tests/repo/test_emulator_protocol.py holds
// the worker to both.
/** Every method the service sends. */
export const WORKER_METHODS = Object.freeze([
  "open",
  "replay",
  "state",
  "close",
  "control",
  "play_step",
  "step",
  "input",
  "timeline",
  "capture_timeline",
  "observe",
  "screenshot",
  "inspect",
  "audio",
  "recent_frames",
  "checkpoint_save",
  "checkpoint_restore",
  "recording_status",
  "recording_export",
  "recording_review",
  "recording_stop",
  "clip",
]);
/** The methods that start a worker when none is running: a ROM opened, or a recording replayed. */
export const OPENING_METHODS = Object.freeze(["open", "replay"]);
/** The methods that read a recording named by its path, with a worker of their own when no session runs. */
export const RECORDING_METHODS = Object.freeze(["recording_status", "recording_export", "recording_review", "clip"]);
