// Late Line, Big Laugh — one believable excuse with a twist.
// A shortcut that becomes a guided tour: straight-faced enough
// to tell a boss, punchy enough to land in one read. The gate
// (1-140 characters, one non-blank line) is checked before writing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — I took a shortcut, and it gave me a guided tour of everywhere except the office.";

const chars = [...excuse].length;
if (chars < 1 || chars > 140 || excuse.trim().length === 0 || /[\r\n]/.test(excuse)) {
  throw new Error(`entry fails the gate: ${chars} chars`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== excuse) {
  throw new Error("entry.txt readback differs from the entry");
}
console.log(`entry.txt: ${chars} chars`);
