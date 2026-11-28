// The error source debugging reports, with the code its caller reads.
export class SourceDebugError extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "SourceDebugError";
  }
}
export function fail(code, message) {
  throw new SourceDebugError(code, message);
}
