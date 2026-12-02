// SPDX-License-Identifier: MIT
// The Houseplant's Complaint, One Line — entry program (Node 22, stdlib only).
// Writes one text message (<=140 chars) to /output/entry.txt.
//
// The line is the single text a houseplant sends its owner after a week
// without water, in the plant's own voice: a dry, deadpan accusation.
// "Day seven" is the timestamp; the soil becoming a crime scene is the
// consequence of the neglect arriving inside the line; the owner's reply
// 'lol' is the reacting second actor, and it is also the sting, landing
// as the final clause — the strongest word at the end.
//
// Playbook §36 element check: 1 (Day seven) ✓, 2 (owner replied 'lol') ✓,
// 3 (soil now a crime scene) ✓, 5 (sting in the final clause) ✓.
// Duel table (3 rounds, 9 candidates, 10 same-type one-liner winner refs,
// both orders, brief criteria 2–5): this line won the table at 2W 7D 1L
// (5.5/10) — the only candidate with a single loss; the next best was
// its longer twin at 2W 6D 2L (5.0/10).

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// The complaint. One line, 13 words, 63 characters, no leading/trailing
// whitespace.
const ENTRY =
  "Day seven. My soil is now a crime scene, and you replied 'lol'.";

// The gate in the kit's rules: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. Enforce it here so a bad
// line can never be shipped by accident.
function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The leaderboard's Size column is bytes, and exact ties break on
  // smaller text — report the byte length so the build stays honest
  // about how much room the line actually takes.
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes > MAX_CHARS) {
    throw new Error(`entry must be at most ${MAX_CHARS} bytes, got ${bytes}`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // mkdirSync only — never remove the output dir (the grader mounts it).
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read back and confirm exactly what was written.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("round-trip check failed: entry.txt differs from ENTRY");
  }
  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
}

main();
