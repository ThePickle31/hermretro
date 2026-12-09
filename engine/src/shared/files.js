export function isSystemError(error, code) {
  return typeof error === "object" && error !== null && "code" in error && error.code === code;
}

export function sameFile(left, right) {
  return left.dev === right.dev && left.ino === right.ino;
}
