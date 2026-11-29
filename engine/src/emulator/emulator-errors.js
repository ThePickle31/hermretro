// The errors the emulator reports: a failure with what is known of its execution, and a timeline that stopped part way
// with how far it got.
export class EmulatorError extends Error {
  execution;
  imageDelivery;
  cleanup;
  constructor(message, options) {
    super(message, options);
    this.name = "EmulatorError";
  }
}
export class EmulatorTimelineError extends EmulatorError {
  failedActionIndex;
  advancedFrames;
  startFrame;
  frame;
  activeButtons;
  recordingSpan;
  sampledButtons;
  appliedButtons;
  constructor(message, details) {
    super(message);
    this.name = "EmulatorTimelineError";
    this.failedActionIndex = details.failedActionIndex;
    this.advancedFrames = details.advancedFrames;
    this.startFrame = details.startFrame;
    this.frame = details.frame;
    this.activeButtons = details.activeButtons;
    this.recordingSpan = details.recordingSpan;
    this.sampledButtons = details.sampledButtons;
    this.appliedButtons = details.appliedButtons;
  }
}
