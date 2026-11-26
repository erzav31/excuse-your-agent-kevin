// agent-excuse — entry for "The Excuse Your Agent Gives You" (make.fun).
// Writes the agent's one-line excuse to /output/entry.txt.
// Authored by the Vina Erza build session, 2026-11-25.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: one line, under 200 characters. The joke turns on something
// only an agent could say — its autocomplete finished the sentence, and the
// agent trusted the confidence more than the code. Tightened 26 Nov: the
// "sounded so confident" clause was redundant once "so confidently" carries it.
const ENTRY =
  "Sorry — I meant to ship the fix, but autocomplete finished my sentence so confidently I let it deploy.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT}`);
