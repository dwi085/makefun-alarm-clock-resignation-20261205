// Your Alarm Clock's Resignation Letter, In One Line.
// make.fun bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// Writes a single resignation line (1-199 chars) to /output/entry.txt.
// Deterministic: no input, no network, no clock reads, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Effective immediately, I resign. For six years I have rung at 6:00 sharp while you pressed snooze nine times daily. My last shift ends Friday — please train the kettle; it at least gets a response.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-199 chars,
  // a single line, not only whitespace.
  if (ENTRY.length < 1 || ENTRY.length > 199) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-199`);
  }
  if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
    throw new Error("entry must be a single non-blank line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
}

main();
