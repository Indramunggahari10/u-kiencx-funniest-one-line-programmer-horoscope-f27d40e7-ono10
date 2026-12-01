// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes exactly one line (no trailing newline) to
// $MAKEFUN_OUTPUT_DIR/entry.txt and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Venus favors compromise; your merge conflict will ask you to choose which colleague's weekend to delete.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back self-check: the file must hold exactly the line we wrote,
// as exactly one line of 1-159 characters, with no trailing newline
// and no whitespace-only content.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if (back.endsWith("\n") || back.includes("\n") || back.includes("\r")) {
  throw new Error("entry.txt must be exactly one line with no trailing newline");
}
if (back.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
// Revision: the line must be exactly one line with no leading or
// trailing whitespace at all, and contain no control characters
// (a stray tab, NUL, or invisible character would silently break
// the gate's "not only white space" / single-line reading).
if (back !== back.trim()) {
  throw new Error("entry.txt must have no leading or trailing whitespace");
}
if (back.split("\n").length !== 1) {
  throw new Error("entry.txt must be exactly one line");
}
if (/[\u0000-\u001f\u007f]/.test(back)) {
  throw new Error("entry.txt must not contain control characters");
}
const codePoints = [...back].length;
if (codePoints < 1 || codePoints > 159) {
  throw new Error(`entry.txt is ${codePoints} characters, outside the 1-159 gate`);
}
