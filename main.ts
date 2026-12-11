// A dying laptop has no reason left to keep secrets.
// At one percent, politeness is the first process to close.
// This tiny program writes down its final confession.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The single deliverable line for this entry.
// Kept as one literal so the exact wording is easy to audit:
// a resigned confession, then the sticker punchline, nothing wasted.
const ENTRY_LINE: string =
  "At 1%, confession: I saw everything. That webcam sticker? Purely decorative.";

// The competition allows between 1 and 120 characters.
const MINIMUM_LENGTH: number = 1;
const MAXIMUM_LENGTH: number = 120;
// A confession this short should still read as a complete thought:
// enough words to land, few enough to stay a one-liner.
const MINIMUM_WORDS: number = 5;
const MAXIMUM_WORDS: number = 20;

// Where the finished entry file should be placed.
// The harness may point us at a folder through the environment;
// otherwise the conventional output folder is used.
function outputFolder(): string {
  const fromEnvironment: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment !== undefined && fromEnvironment.trim().length > 0) {
    return resolve(fromEnvironment.trim());
  }
  return "/output";
}

// Fail loudly instead of writing a broken entry.
// Every rule below mirrors a requirement of the one-line format.
function checkEntry(candidate: string): void {
  if (candidate.length < MINIMUM_LENGTH) {
    throw new Error("The entry line must not be empty.");
  }
  if (candidate.length > MAXIMUM_LENGTH) {
    throw new Error(
      `The entry line has ${candidate.length} characters; the limit is ${MAXIMUM_LENGTH}.`,
    );
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("The entry line must stay on a single line.");
  }
  if (candidate !== candidate.trim()) {
    throw new Error("The entry line must not carry stray surrounding spaces.");
  }
  if (candidate.includes("  ")) {
    throw new Error("The entry line must not contain double spaces.");
  }
  const wordCount: number = candidate.split(" ").length;
  if (wordCount < MINIMUM_WORDS || wordCount > MAXIMUM_WORDS) {
    throw new Error(
      `The entry line has ${wordCount} words; expected ${MINIMUM_WORDS}-${MAXIMUM_WORDS}.`,
    );
  }
  for (const character of candidate) {
    const code: number = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("The entry line must not contain control characters.");
    }
    if (code > 0x7e) {
      throw new Error("The entry line must contain ASCII characters only.");
    }
  }
}

// Validate first, then create the destination folder if needed,
// then write the line followed by one trailing newline.
function main(): void {
  checkEntry(ENTRY_LINE);
  const folder: string = outputFolder();
  mkdirSync(folder, { recursive: true });
  const destination: string = join(folder, "entry.txt");
  writeFileSync(destination, `${ENTRY_LINE}\n`, "utf8");
  console.log(`Wrote ${ENTRY_LINE.length} characters to ${destination}`);
}

main();
