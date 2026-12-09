// One Line, One Whole Story — the make.fun entry point (Node 22, stdlib only).
//
// The entry is a single line holding a complete tiny story. This program
// writes that line, byte for byte, to entry.txt inside the output
// directory: the grader runs it with /output, and locally
// MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness, no clock reads: the same line comes out of
// every run, so the judge always reads exactly this story.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The story, in one line. The character is a widower, forty years into a
// habit: two plates every night. The turn is tonight — one plate, not
// two. The ending lands in the last clause: he catches himself reaching
// for the second plate, and smiles, because for the first time it doesn't
// hurt. The grief hasn't vanished; it has changed shape, and the smile is
// the proof. Nothing in the line is decoration: every clause is the
// character, the change, or the landing.
const ENTRY =
  `For forty years he set two plates every night, and tonight he set one — then caught himself reaching for the second, and smiled, because for the first time, it didn't hurt.`;

// The gate is the brief itself: 1 to 240 characters, a single line, no
// line breaks, no links. The brief's first test is wholeness, so the
// guard checks that too: the line must carry its hinge — the em dash
// where the story turns from the forty-year habit to tonight — and land
// on a full stop. A line without the turn is a mood, not a story.
// Fail loudly here instead of shipping a bad entry.txt.
if (
  !ENTRY ||
  [...ENTRY].length < 1 ||
  [...ENTRY].length > 240 ||
  ENTRY.includes('\n') ||
  !ENTRY.includes(' — ') ||
  !ENTRY.endsWith('.') ||
  /https?:\/\//.test(ENTRY)
) {
  throw new Error(`entry line violates the brief (${[...ENTRY].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');

console.log(`wrote entry.txt (${ENTRY.length} characters)`);
