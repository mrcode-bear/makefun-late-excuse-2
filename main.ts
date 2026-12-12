// Funniest One-Line Excuse for Being Late
// Entry for make.fun bounty u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.
// Writes exactly one text (at most 120 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my GPS took me to a different city, and honestly, the other city looked nicer, so I stayed for coffee.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
