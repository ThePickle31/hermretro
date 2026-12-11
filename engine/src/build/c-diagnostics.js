import path from "node:path";

const ERROR =
  /\b(?:fatal error|error(?:\s+\d+)?\s*[:#]|undefined (?:symbol|global)|unresolved symbol|syntax error)(?:\s|$)/i;
const SOURCE_LOCATION = /(?:^|[\s'"(])((?:src|assets)[/\\][^\r\n'"():]*?\.(?:c|h|s|inc))(?:[:(](\d+))?/i;
const WARNING = /^(.+?):(\d+)(?::\d+)?: warning\b/i;
const TOO_LARGE_FOR_BANK =
  /^BankPack: ERROR! Area \S+, bank \d+, size (\d+) is too large for bank size (\d+) \(file (?:build\/obj\/)?(.+?)(?:\.o)?\)$/;
const OUT_OF_BANKS = /^BankPack: ERROR! Failed to assign bank for Area \S+, bank \d+, size (\d+)\. Out of banks!$/;
const UNDEFINED = /^\?ASlink-Warning-Undefined Global '(.+)' referenced by module '(.*)'$/;
const DUPLICATE = /^Multiple definition of (\S+)$/;
const CLEANUP_UNCONFIRMED = /compiler process cleanup could not be confirmed/i;

/** How a game's file defines `symbol`, as the linker spells it: in C without the linker's leading _, in assembly as an
 * exported label. */
function definitions(symbol) {
  const label = `${symbol}:: in a .s file`;
  return symbol.startsWith("_") ? `${symbol.slice(1)} in a .c file or ${label}` : label;
}

function located(line) {
  const match = SOURCE_LOCATION.exec(line);
  const resourcePath = match?.[1]?.replaceAll("\\", "/");
  if (!resourcePath || resourcePath.length > 1024) return {};
  const number = Number(match[2]);
  return { resourcePath, ...(Number.isSafeInteger(number) && number > 0 ? { line: number } : {}) };
}

const folded = (name) => name.normalize("NFC").toLowerCase();

/** The staged file the compiler names `reported`, as it was staged: on a disk that ignores letter case another
 * spelling opens it, and `onDisk`, the staged copy's lookup, finds that spelling. */
async function stagedSpelling(reported, staged, onDisk) {
  if (staged.includes(reported)) return reported;
  const same = staged.find((name) => folded(name) === folded(reported));
  return same && (await onDisk(reported)) ? same : undefined;
}

async function warning(line, staged, onDisk) {
  const match = WARNING.exec(line);
  const resourcePath = match && (await stagedSpelling(path.posix.normalize(match[1]), staged, onDisk));
  return (
    resourcePath && {
      severity: "warning",
      code: "COMPILER_WARNING",
      message: line,
      resourcePath,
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
      suggestedAction: `Make what ${resourcePath} holds fit in one bank, then rebuild: split hand-written data into several files, each starting with #pragma bank 255 and holding at most 16 KiB, and convert a picture again with graphics_to_c in pieces whose tables each fit in a bank (a background's take 2 bytes a map tile and 16 a distinct tile).`,
    };
  }
  const outOfBanks = OUT_OF_BANKS.exec(line);
  if (outOfBanks) {
    return {
      code: "ROM_OUT_OF_BANKS",
      message: `The game's banked files need more than the 255 switchable banks of 16 KiB that GBDK's bank packer fills for this cartridge: it had no bank left for an area of ${outOfBanks[1]} bytes. Nothing was replaced.`,
      suggestedAction:
        "Make the game's banked data and code smaller (fewer or smaller pictures and tables), then rebuild.",
    };
  }
  const undefinedSymbol = UNDEFINED.exec(line);
  if (undefinedSymbol) {
    const [, symbol, module] = undefinedSymbol;
    return {
      code: "UNDEFINED_SYMBOL",
      message: `${symbol} is used ${module ? `in module ${module}` : "in an assembly file"} but defined in none of the files the build linked, the game's or GBDK's. Nothing was replaced.`,
      symbol,
      suggestedAction: `Define it once under src/, as ${definitions(symbol)}, correct its name, or remove its use, then rebuild.`,
    };
  }
  const duplicate = DUPLICATE.exec(line);
  if (duplicate) {
    const [, symbol] = duplicate;
    return {
      code: "SYMBOL_DEFINED_TWICE",
      message: `${symbol} is defined more than once among the files the build linked: in more than one of the game's, or in one of them and in GBDK, which defines some names itself. Nothing was replaced.`,
      symbol,
      suggestedAction: `If several of the game's files define it (as ${definitions(symbol)}), keep one definition and have the others use it (declared extern in C, a shared header does it once; a .s file uses it by name), or make each file's own private (static in C, a label with one colon in a .s file); if only one does, GBDK has that name: rename the game's. Then rebuild.`,
    };
  }
  return undefined;
}

async function lineDiagnostic(line, success, staged, onDisk) {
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
  const found = await warning(line, staged, onDisk);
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

/** What a C build's commands printed, as diagnostics: errors, the link's refusals, and the compiler's warnings in the
 * game's files, the paths it staged (`staged`), which `onDisk` looks up in the staged copy. */
export async function cOutputDiagnostics({ stdout, stderr, success, staged, onDisk }) {
  const lines = `${stderr}\n${stdout}`
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return (await Promise.all(lines.map((line) => lineDiagnostic(line, success, staged, onDisk)))).filter(Boolean);
}
