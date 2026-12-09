export const WORKER_METHODS = Object.freeze({
  open: "open",
  replay: "replay",
  state: "state",
  close: "close",
  control: "control",
  playStep: "play_step",
  observe: "observe",
  inspect: "inspect",
  audio: "audio",
  checkpointSave: "checkpoint_save",
  checkpointRestore: "checkpoint_restore",
  recordingStatus: "recording_status",
  recordingExport: "recording_export",
  recordingReview: "recording_review",
  recordingStop: "recording_stop",
  clip: "clip",
});
export const OPENING_METHODS = Object.freeze([WORKER_METHODS.open, WORKER_METHODS.replay]);
export const RECORDING_METHODS = Object.freeze([
  WORKER_METHODS.recordingStatus,
  WORKER_METHODS.recordingExport,
  WORKER_METHODS.recordingReview,
  WORKER_METHODS.clip,
]);
