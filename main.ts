// One Word for Your Wi-Fi — u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72
// Writes one original word describing Wi-Fi to /output/entry.txt.
// Deterministic, no network, no input besides this file.
//
// The word: "Ghosted" — Wi-Fi that vanishes mid-call, mid-download,
// mid-sentence, without a word of goodbye. The dating word for the
// oldest home-network annoyance: it was just here, and now it is gone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Ghosted";

// Sealed gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8 text
// of 1 to 20 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 20;

const charCount = [...WORD].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry word is ${charCount} code points, outside the sealed gate of ${MIN_CHARS}–${MAX_CHARS}`,
  );
}
if (WORD.trim().length === 0) {
  throw new Error("entry word is only white space");
}
if (/[\u0000-\u001F\u007F]/.test(WORD)) {
  throw new Error("entry word must not contain control characters");
}
if (WORD !== WORD.trim()) {
  throw new Error("entry word must not have leading or trailing white space");
}
// One word, exactly: no internal white space of any kind — a space would
// still pass the sealed gate (1–20 chars) but would break the task's
// "one word" requirement.
if (/\s/.test(WORD)) {
  throw new Error("entry must be exactly one word (no white space inside it)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Read-back verification: the file on disk must be byte-identical to the word.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== WORD) {
  throw new Error("read-back verification failed: /output/entry.txt differs from the entry word");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(WORD, "utf8")) {
  throw new Error("read-back verification failed: byte length mismatch");
}
if ([...written].length !== charCount) {
  throw new Error("read-back verification failed: code point count mismatch");
}

console.log(
  `wrote /output/entry.txt (${charCount} code points, ${Buffer.byteLength(WORD, "utf8")} bytes)`,
);
