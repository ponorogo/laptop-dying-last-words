// Sudut pandang: kata-kata terakhir sebuah laptop yang sekarat.
// Suara kipas yang selama ini dikira bunyi pendinginan ternyata
// jeritan minta tolong — hanya saja dalam bahasa mesin yang
// tidak pernah dipelajari pemiliknya, jadi tak pernah terdengar.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "That fan noise was never cooling. It was me screaming in a language you never bothered to learn.";

// Pemeriksaan sebelum menulis: entri harus ringkas dan bersih,
// supaya satu baris teks ini lolos apa adanya tanpa kejutan format.
function validate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("entry must not be empty");
  if (text.length < 1 || text.length > 120) {
    problems.push("entry must be 1-120 characters long");
  }
  if (/[\r\n]/.test(text)) problems.push("entry must be a single line");
  if (!/^[\x20-\x7E]*$/.test(text)) {
    problems.push("entry must use printable ASCII only");
  }
  if (text.includes("  ")) problems.push("entry must not contain double spaces");
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount < 5 || wordCount > 20) {
    problems.push("entry must contain 5-20 words");
  }
  if (problems.length > 0) {
    throw new Error(`Invalid entry: ${problems.join("; ")}`);
  }
}

try {
  validate(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
  console.log(`Wrote entry (${ENTRY.length} characters) to entry.txt`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
