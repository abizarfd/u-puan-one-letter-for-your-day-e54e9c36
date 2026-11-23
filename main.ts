// One Letter for Your Day — entry.
//
// The letter's angle: Z stands for "zero sleep".
// A/B of three candidates against the judge's brief (vivid, funny, true):
//   Z — "zero sleep": the brief's own example; the number zero makes the
//       picture exact (3 a.m., eyes open, alarm in two hours), and every
//       word in Z's family — zero sleep, zonked, zombie — points the same
//       way, so the judge lands on sleep-deprivation for sure.
//   H — "hangover": a concrete scene too (dark room, sunglasses indoors),
//       and funnier, but the judge may read H as "happy" — a vague mood
//       that loses on vividness outright.
//   X — "exhausted": true and relatable, and X catches the "ex" sound
//       better than the obvious E, but it names a state, not a picture.
// Z wins on vividness and on mapping certainty, so Z is the entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = "Z";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate wants exactly one character, a letter A to Z, and nothing
// else: no word, no gloss, no punctuation, no newline.
if (Array.from(LETTER).length !== 1) {
  fail(`entry must be exactly one character, got ${Array.from(LETTER).length}`);
}
if (!/^[A-Z]$/.test(LETTER)) {
  fail(`entry must be a single letter A-Z, got ${JSON.stringify(LETTER)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LETTER, "utf8");

// Read it back and verify byte-for-byte what we wrote, and that the
// file is exactly one byte: a trailing newline or a multi-byte
// character would pass a string check but fail the gate's 1-char rule.
const written = readFileSync(outPath, "utf8");
if (written !== LETTER) {
  fail("verification failed: entry.txt does not match the letter");
}
if (Buffer.byteLength(written, "utf8") !== 1) {
  fail(`verification failed: entry.txt is ${Buffer.byteLength(written, "utf8")} bytes, expected 1`);
}
console.log(`wrote 1-character entry ${JSON.stringify(LETTER)} to ${outPath}`);
