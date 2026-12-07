// The One-Sentence Office Joke-Off — make.fun bounty
// u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes one original office joke line to /output/entry.txt.
//
// The line names a person everyone in an office knows — Dave from IT,
// who has been "looking into it" since Tuesday — and escalates with a
// counted detail (214 comments, zero fixes) before the closing twist:
// the ticket now has its own fan club. One sentence, one period, and
// the joke is that the ticket has outlived the problem it was filed for.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: Dave from IT has been "looking into it" since Tuesday,
// the ticket has 214 comments and zero fixes, and it now has its own
// fan club.
const LINE =
  "Dave from IT has been 'looking into it' since Tuesday, and the ticket now has 214 comments, zero fixes, and its own fan club.";

const MAX_CHARS = 199;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
// Sentence-structure guard: exactly one sentence, so exactly one
// terminator, and it must sit at the very end — the brief scores one
// sentence, and a second clause pretending to be a sentence would read
// as a padded version of the same joke.
if ((LINE.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must end with its sentence terminator");
}
// A terminator inside the line must end its sentence cleanly (a space
// and a capital next), and terminators must never double — otherwise
// the ticket's 214-comment thread trips over itself before the
// fan-club punchline.
if (/[.!?]{2,}/.test(LINE)) {
  throw new Error("entry must not contain doubled sentence terminators");
}
for (const m of LINE.matchAll(/[.!?]/g)) {
  const i = m.index ?? 0;
  if (i < LINE.length - 1 && !/^ [A-Z]/.test(LINE.slice(i + 1))) {
    throw new Error(
      "a sentence terminator must be followed by a space and a capital",
    );
  }
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);
