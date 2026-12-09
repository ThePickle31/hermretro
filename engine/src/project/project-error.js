export class GameStudioProjectError extends Error {
  code;
  resourcePath;
  constructor(code, message, resourcePath) {
    super(message);
    this.code = code;
    this.resourcePath = resourcePath;
    this.name = "GameStudioProjectError";
  }
}
