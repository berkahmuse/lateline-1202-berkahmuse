// Late Line, Big Laugh — one believable excuse with a twist.
// A shortcut that becomes a guided tour: straight-faced enough
// to tell a boss, punchy enough to land in one read.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — I took a shortcut, and it gave me a guided tour of everywhere except the office.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`entry.txt: ${excuse.length} chars`);
