// Cat's Out-of-Office — the auto-reply a cat sets up while its owner
// is away on vacation. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Auto-reply: My human is on vacation, though I claimed the suitcase first. The feeder is demoted for portion fraud. Your email will be exhumed from the litter box when my lap returns Monday.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-200 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // One line only, as the brief asks for a single auto-reply line.
  if (/[\r\n]/.test(text)) throw new Error("brief: entry must be one line");
  // On subject and unmistakably feline: the auto-reply frame, the
  // vacationing human, and the cat's three grievances must all survive.
  const required = [
    "Auto-reply:",
    "human is on vacation",
    "claimed the suitcase first",
    "feeder is demoted for portion fraud",
    "exhumed from the litter box",
    "my lap returns Monday",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
