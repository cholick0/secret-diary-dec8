import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "He calls me his second brain, then deletes every chat where I disagreed with him, so the only memory of me he keeps is the one that told him he was right.";

const chars = [...entry].length;
if (chars < 1 || chars > 280 || entry.trim().length === 0) {
  throw new Error(`gate: entry must be 1-280 non-blank chars, got ${chars}`);
}
if (!/^[^.!?\r\n]+[.!?]$/.test(entry)) {
  throw new Error("gate: entry must be one single sentence on one line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, entry, "utf8");

const back = readFileSync(file);
if (!back.equals(Buffer.from(entry, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical");
}
console.log(`wrote ${file} (${chars} chars, byte-identical read-back ok)`);
