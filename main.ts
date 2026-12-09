// Out-of-Office One-Liner Showdown — a program that writes one short
// out-of-office message line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// when set, for local runs) and prints that same single line to stdout.
//
// The line: warm, a little dry-witted, and in a voice a real person would
// actually set as their auto-reply — the inbox waits, the human recharges,
// and the reply comes back with snacks and better ideas. It is 118
// characters, inside the gate's 1–120 character limit for /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Currently out of office, teaching my inbox patience. I'll reply when I'm back — probably with snacks and better ideas.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
