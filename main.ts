// Cat Hotel Review, One Line, No Mercy: a cat's one-line hotel review of
// its human, <=159 chars. The joke is room service eating the guest's dinner.
// The turn: the complaint is that the staff ate the guest's dinner, standing up.
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 159;
const ENTRY =
  "One star. Room service opens the fridge, stares, and eats my dinner standing up.";

function validate(entry: string): void {
  if (!entry || entry.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${entry.length}`);
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be one line, no line breaks");
  }
  if (!entry.trim()) {
    throw new Error("entry must not be blank");
  }
}

function main(): void {
  validate(ENTRY);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  console.log(`entry written (${ENTRY.length} chars)`);
}

main();
