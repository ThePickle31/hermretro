const ERROR =
  /\b(?:fatal error|error(?:\s+\d+)?\s*[:#]|undefined (?:symbol|global)|unresolved symbol|syntax error)(?:\s|$)/i;
const SOURCE_LOCATION = /(?:^|[\s'"(])((?:src|assets)[/\\][^\r\n'"():]*?\.(?:c|h|s|inc))(?:[:(](\d+))?/i;
const WARNING = /^((?:src|assets)[/\\][^\r\n'"():]*?\.(?:c|h|s|inc)):(\d+)(?::\d+)?: warning\b/i;
const TOO_LARGE_FOR_BANK =
  /^BankPack: ERROR! Area \S+, bank \d+, size (\d+) is too large for bank size (\d+) \(file (?:build\/obj\/)?(.+?)(?:\.o)?\)$/;
const UNDEFINED = /^\?ASlink-Warning-Undefined Global '(.+)' referenced by module '(.+)'$/;
const DUPLICATE = /^Multiple definition of (\S+)$/;
const CLEANUP_UNCONFIRMED = /compiler process cleanup could not be confirmed/i;

const cName = (symbol) => symbol.replace(/^_/, "");

function located(line) {
  const match = SOURCE_LOCATION.exec(line);
  const resourcePath = match?.[1]?.replaceAll("\\", "/");
  if (!resourcePath || resourcePath.length > 1024) return {};
  const number = Number(match[2]);
  return { resourcePath, ...(Number.isSafeInteger(number) && number > 0 ? { line: number } : {}) };
}

function warning(line) {
  const match = WARNING.exec(line);
  return (
    match && {
      severity: "warning",
      code: "COMPILER_WARNING",
      message: line,
      resourcePath: match[1].replaceAll("\\", "/"),
      line: Number(match[2]),
      suggestedAction:
        "The compiler went on, but this line may not do what it says (a value that does not fit its type, a function that returns nothing): check it.",
    }
  );
}

function linkFailure(line) {
  const tooLarge = TOO_LARGE_FOR_BANK.exec(line);
  if (tooLarge) {
    const [, size, bank, resourcePath] = tooLarge;
    return {
      code: "BANKED_FILE_TOO_LARGE",
      message: `${resourcePath} is banked and holds ${size} bytes, more than one bank's ${bank}: everything in one banked file goes in one bank. Nothing was replaced.`,
      resourcePath,
      suggestedAction: `Split ${resourcePath} into several files, each starting with #pragma bank 255 and holding at most 16 KiB, then rebuild.`,
    };
  }
  const undefinedSymbol = UNDEFINED.exec(line);
  if (undefinedSymbol) {
    const [, symbol, module] = undefinedSymbol;
    return {
      code: "UNDEFINED_SYMBOL",
      message: `${cName(symbol)} is used in module ${module} but defined in no file the build compiled. Nothing was replaced.`,
      symbol: cName(symbol),
      suggestedAction: `Define ${cName(symbol)} once in a .c or .s file under src/, correct its name, or remove its use, then rebuild.`,
    };
  }
  const duplicate = DUPLICATE.exec(line);
  if (duplicate) {
    return {
      code: "SYMBOL_DEFINED_TWICE",
      message: `${cName(duplicate[1])} is defined in more than one file. Nothing was replaced.`,
      symbol: cName(duplicate[1]),
      suggestedAction: `Keep one definition of ${cName(duplicate[1])}: declare it extern in the others (a shared header does it once), or make each file's own static, then rebuild.`,
    };
  }
  return undefined;
}

function lineDiagnostic(line, success) {
  const severity = success ? "warning" : "error";
  if (CLEANUP_UNCONFIRMED.test(line)) {
    return {
      severity,
      code: "BUILD_CLEANUP_UNCONFIRMED",
      message: line,
      suggestedAction:
        "Inspect the reported compiler process before starting another build. No successful build or debug receipt is claimed.",
    };
  }
  const found = warning(line);
  if (found) return found;
  const failure = linkFailure(line);
  if (failure) return { severity, ...failure };
  if (!ERROR.test(line)) return undefined;
  const where = located(line);
  return {
    severity,
    code: "COMPILER_ERROR",
    message: line,
    suggestedAction:
      where.line === undefined
        ? "Find the source the retained compiler output names for this symbol or file, fix it, then rebuild."
        : "Fix the named source file at that line (the retained compiler output has the rest), then rebuild.",
    ...where,
  };
}

/** What a C build's commands printed, as diagnostics: errors, the link's refusals, and the compiler's warnings. */
export function cOutputDiagnostics({ stdout, stderr, success }) {
  return `${stderr}\n${stdout}`
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => lineDiagnostic(line, success))
    .filter(Boolean);
}
