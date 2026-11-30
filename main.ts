import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'fix: prod died Monday because Friday\'s "temporary" hotfix was still holding everything up with a TODO and a prayer';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 non-blank characters, got ${LINE.length}`);
}
if (Buffer.byteLength(LINE, "utf8") > 200) {
  throw new Error("entry line must be at most 200 bytes");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
