// The funniest one-line excuse for being late, in at most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my alarm snoozed me back, so we both needed five more minutes.";

function validate(text: string): void {
  if (text.length > 120) throw new Error(`entry too long: ${text.length} > 120`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (!/late/i.test(text)) throw new Error("entry must be an excuse for being late");
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_DIR = "output";
const FALLBACK_PATH = "output/entry.txt";

validate(ENTRY);
try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY);
} catch {
  mkdirSync(FALLBACK_DIR, { recursive: true });
  writeFileSync(FALLBACK_PATH, ENTRY);
}
console.log(ENTRY);
