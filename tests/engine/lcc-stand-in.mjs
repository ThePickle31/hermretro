// Stands in for GBDK's lcc in the C build's tests: records each call, then does what the real one would, as far as
// the build can tell. A source steers it with words in its text, which its object carries on to the link:
//   FAIL <message>     the compile fails, naming this line of the source
//   SLEEP <ms>         the compile waits that long first
//   LINK_SLEEP <ms>    the link waits that long first
//   EDIT <path>        the compile appends a line to that file (a game's source edited while it builds)
//   READ <path>        the compile lists that file as read in its dependency file, as the preprocessor would
//   QUOTE <path>       the compile fails quoting that file's first line in an error located in it, before it writes its
//                      dependency file, as sdcc does when it stops before its preprocessor ends; the preprocessor alone
//                      (-Wf-M) lists it
//   NAME <path>        the compile fails with an error located in that file, as a #line directive names it, before it
//                      writes its dependency file
//   UNLISTED           neither the compile nor the preprocessor alone writes a dependency file
//   ASM <line>         the compile writes that line to the assembly it generates, beside the object
//   SPAM <bytes>       the compile prints that many bytes to its standard error
//   SAY <line>         the compile prints that line to its standard error and goes on
//   LINK_FAIL          the link fails on an undefined global
//   LINK_SAY <line>    the link prints that line to its standard output and goes on
//   LINK_STOP          the link fails after printing what it was told to
//   MAP <line>         the link writes that line to its map, which otherwise lists only a fixed-bank area
//   BARE_MAP           the link writes its map without that fixed-bank area
//   BAD_LOGO, BAD_HEADER_CHECKSUM, BAD_GLOBAL_CHECKSUM, BAD_SIZE, BAD_TYPE, BAD_RAM, BAD_COLOR
//                      the link writes a ROM that fails that cartridge check
// Usage: lcc-stand-in.mjs <calls file> <lcc arguments>
import { appendFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const LOGO = "ceed6666cc0d000b03730083000c000d0008111f8889000edccc6ee6ddddd999bbbb67636e0eecccdddc999fbbb9333e";
const RAM_CODES = { "-Wm-ya1": 0x02, "-Wm-ya4": 0x03, "-Wm-ya16": 0x04 };
const FIXED_BANK_AREA = "_CODE                               00000200    00000001 =           1. bytes (REL,CON)";

const [calls, ...args] = process.argv.slice(2);
await appendFile(calls, `${JSON.stringify({ args, cwd: process.cwd(), pid: process.pid })}\n`);
const output = args[args.indexOf("-o") + 1];

const escaped = (file) => file.replaceAll("$", "$$$$").replaceAll("#", "\\#").replaceAll(" ", "\\ ");

function spam(bytes) {
  const line = `${"x".repeat(79)}\n`;
  return new Promise((resolve) => process.stderr.write(line.repeat(Math.ceil(bytes / line.length)), resolve));
}

const words = (lines, word) => lines.filter((line) => line.startsWith(`${word} `)).map((line) => line.slice(word.length + 1));
const rule = (source, files) => `${output}: ${[source, ...files].map(escaped).join(" \\\n ")}\n`;

async function preprocess(text, source) {
  const lines = text.split("\n").map((line) => line.trim());
  const listed = args.find((arg) => arg.startsWith("-Wf-Wp-MG,-MF,")).slice(14);
  if (!lines.includes("UNLISTED")) await writeFile(listed, rule(source, [...words(lines, "READ"), ...words(lines, "QUOTE")]));
}

async function compile(text, source) {
  const stem = output.slice(0, -path.extname(output).length);
  const lines = text.split("\n").map((line) => line.trim());
  const [quoted] = words(lines, "QUOTE");
  if (quoted) {
    process.stdout.write(`${quoted}:1: error 1: Syntax error, declaration ignored at '${(await readFile(quoted, "utf8")).split("\n")[0]}'\n`);
    process.exit(1);
  }
  const [named] = words(lines, "NAME");
  if (named) {
    process.stdout.write(`${named}:7: syntax error: token -> ';' ; column 9\n`);
    process.exit(1);
  }
  if (!lines.includes("UNLISTED")) await writeFile(`${stem}.d`, rule(source, words(lines, "READ")));
  const assembly = lines.filter((line) => line.startsWith("ASM ")).map((line) => line.slice(4));
  if (assembly.length > 0) await writeFile(`${stem}.asm`, `${assembly.join("\n")}\n`);
  for (const [index, line] of lines.entries()) {
    const [word, ...rest] = line.split(" ");
    if (word === "SLEEP") await delay(Number(rest[0]));
    if (word === "EDIT") await appendFile(rest.join(" "), "\n// edited while building\n");
    if (word === "SPAM") await spam(Number(rest[0]));
    if (word === "SAY") process.stderr.write(`${rest.join(" ")}\n`);
    if (word === "FAIL") {
      process.stderr.write(`${source}:${index + 1}: error 20: ${rest.join(" ")}\n`);
      process.exit(1);
    }
  }
}

function rom(markers) {
  const has = (marker) => markers.includes(marker);
  const bytes = Buffer.alloc(has("BAD_SIZE") ? 16 * 1024 : 32 * 1024);
  bytes.set(Buffer.from(LOGO, "hex"), 0x104);
  if (has("BAD_LOGO")) bytes[0x104] ^= 0xff;
  const title = args.find((arg) => arg.startsWith("-Wm-yn"))?.slice(6) ?? "";
  bytes.write(title, 0x134, "ascii");
  bytes[0x143] = has("BAD_COLOR") ? 0x00 : args.includes("-Wm-yc") ? 0x80 : 0xc0;
  const type = Number.parseInt(args.find((arg) => arg.startsWith("-Wm-yt"))?.slice(6) ?? "0", 16);
  bytes[0x147] = has("BAD_TYPE") ? 0x01 : type;
  bytes[0x148] = 0x00;
  bytes[0x149] = has("BAD_RAM") ? 0x05 : (RAM_CODES[args.find((arg) => arg in RAM_CODES)] ?? 0x00);
  let header = 0;
  for (let index = 0x134; index <= 0x14c; index += 1) header = (header - bytes[index] - 1) & 0xff;
  bytes[0x14d] = has("BAD_HEADER_CHECKSUM") ? header ^ 0xff : header;
  let global = 0;
  for (let index = 0; index < bytes.length; index += 1) if (index < 0x14e || index > 0x14f) global += bytes[index];
  bytes.writeUInt16BE((has("BAD_GLOBAL_CHECKSUM") ? global + 1 : global) & 0xffff, 0x14e);
  return bytes;
}

if (args.includes("-Wf-M")) {
  await preprocess(await readFile(args.at(-1), "utf8"), args.at(-1));
} else if (args.includes("-c")) {
  const source = args.at(-1);
  const text = await readFile(source, "utf8");
  await compile(text, source);
  await writeFile(output, text);
} else {
  const objects = args.slice(args.indexOf("-o") + 2);
  const text = (await Promise.all(objects.map((object) => readFile(object, "utf8")))).join("\n");
  const sleep = /^LINK_SLEEP (\d+)$/m.exec(text);
  if (sleep) await delay(Number(sleep[1]));
  const said = text.split("\n").filter((line) => line.startsWith("LINK_SAY "));
  for (const line of said) process.stdout.write(`${line.slice(9)}\n`);
  if (text.includes("LINK_STOP")) process.exit(1);
  if (text.includes("LINK_FAIL")) {
    process.stderr.write("\n?ASlink-Warning-Undefined Global '_nope' referenced by module 'main'\n");
    process.exit(1);
  }
  const base = output.slice(0, -path.extname(output).length);
  await writeFile(output, rom(text));
  for (const extension of ["noi", "sym", "ihx"]) await writeFile(`${base}.${extension}`, `${extension}\n${text}`);
  const map = text.split("\n").filter((line) => line.startsWith("MAP ")).map((line) => line.slice(4));
  await writeFile(`${base}.map`, `${[...(text.includes("BARE_MAP") ? [] : [FIXED_BANK_AREA]), ...map].join("\n")}\n`);
  process.stderr.write(`Converted ${base}.noi to ${base}.sym.\n`);
}
