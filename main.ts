// The Funniest One-Line Excuse for Being Late (v2) — Make.fun program/v1 entry.
// Writes exactly one line (117 chars, verified) to entry.txt.
// Node 22, TypeScript run as-is, built-ins only. No network, no git history,
// no environment secrets, no files outside this repo. Never chmods /output.
// Twist: the narrator wrote the snooze button — his own shipped code snoozed
// him, and his team's standup notes filed him as "the snooze guy".
// Gate checks: length 1-120, non-blank, single line, UTF-8 write, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I wrote the snooze button. It gave me 47 extra minutes, and my standup notes read 'late — shipped by the snooze guy'.";

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`line must be 1-120 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
