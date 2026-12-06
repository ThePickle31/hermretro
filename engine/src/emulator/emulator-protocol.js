// The emulator worker's protocol, as the service speaks it to scripts/emulator_worker.py: each method it sends, named
// once here and sent by that name (every one a method the worker's dispatch answers), those that start a worker of their
// own, and those that read a recording without a session. The limits both sides hold are in emulator-limits.js;
// tests/repo/test_emulator_protocol.py holds the worker to both.
/** Every method the service sends, by the name the service uses for it. */
export const WORKER_METHODS = Object.freeze({
  open: "open",
  replay: "replay",
  state: "state",
  close: "close",
  control: "control",
  playStep: "play_step",
  step: "step",
  input: "input",
  timeline: "timeline",
  captureTimeline: "capture_timeline",
  observe: "observe",
  reachPlan: "reach_plan",
  smokeRun: "smoke_run",
  screenshot: "screenshot",
  inspect: "inspect",
  audio: "audio",
  recentFrames: "recent_frames",
  checkpointSave: "checkpoint_save",
  checkpointRestore: "checkpoint_restore",
  recordingStatus: "recording_status",
  recordingExport: "recording_export",
  recordingReview: "recording_review",
  recordingStop: "recording_stop",
  clip: "clip",
});
/** The methods that start a worker when none is running: a ROM opened, or a recording replayed. */
export const OPENING_METHODS = Object.freeze([WORKER_METHODS.open, WORKER_METHODS.replay]);
/** The methods that read a recording named by its path, with a worker of their own when no session runs. */
export const RECORDING_METHODS = Object.freeze([
  WORKER_METHODS.recordingStatus,
  WORKER_METHODS.recordingExport,
  WORKER_METHODS.recordingReview,
  WORKER_METHODS.clip,
]);
