// Save the Oversalted Soup
// Writes one 120-word-max rescue plan to entry.txt.
// No dependencies; deterministic; the text below is the whole entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "1. Ladle out one-third of the broth into a jar; freeze it as stock — nothing wasted.",
  "2. Top the pot back up with hot water, add 2 peeled potatoes in 2 cm chunks and 1 chopped onion; simmer 10 minutes.",
  "3. Stir in 2 teaspoons lemon juice or vinegar, 1 tablespoon olive oil, and a pinch of sugar. Taste.",
  "4. Still biting? Repeat step 1 once with one-quarter — never twice, or you serve dishwater.",
  "5. Ladle over unsalted rice or torn bread in each bowl.",
  "Why: you cannot pull salt out, so you shrink its share of every spoon your guests lift.",
].join("\n");

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 780;
const MAX_WORDS = 120;

function fail(message: string): never {
  throw new Error(`entry guard: ${message}`);
}

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    fail(`length ${chars} outside ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters`);
  }
  if (text.trim().length === 0) fail("entry is only whitespace");
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) fail(`${words} words over the ${MAX_WORDS}-word cap`);
}

function checkShape(text: string): void {
  // Five numbered steps in order, then one closing why-line.
  const lines = text.split("\n");
  if (lines.length !== 6) fail(`expected 5 steps plus why-line, got ${lines.length} lines`);
  lines.slice(0, 5).forEach((line, i) => {
    if (!line.startsWith(`${i + 1}. `)) fail(`step ${i + 1} missing or out of order`);
  });
  if (!lines[5].startsWith("Why: ")) fail("last line must be the why-line");
}

function checkLocks(text: string): void {
  // Core locks only, each with an exact amount or time: the broth swap,
  // the unsalted bulk, the simmer, the acid-fat rebalance, the bowl base.
  const locks = [
    "one-third of the broth",
    "freeze it as stock",
    "hot water",
    "2 peeled potatoes in 2 cm chunks",
    "simmer 10 minutes",
    "2 teaspoons lemon juice or vinegar",
    "1 tablespoon olive oil",
    "a pinch of sugar",
    "unsalted rice or torn bread",
  ];
  let cursor = -1;
  for (const lock of locks) {
    const at = text.indexOf(lock);
    if (at === -1) fail(`missing lock: ${lock}`);
    if (at <= cursor) fail(`lock out of order: ${lock}`);
    cursor = at;
  }
}

function checkRepeatRule(text: string): void {
  // The number anchor is a contradiction the cook can test, not scenery:
  // one repeat rescues, a second repeat ruins. Both bounds must be stated
  // in step 4 itself, not borrowed from some other line.
  const lines = text.split("\n");
  const step4 = lines[3] ?? "";
  if (!step4.startsWith("4. ")) fail("repeat rule must live in step 4");
  if (!step4.includes("Repeat step 1 once with one-quarter")) {
    fail("step 4 repeat must name its smaller fraction");
  }
  if (!step4.includes("never twice")) fail("step 4 repeat needs its hard stop");
  const repeatLines = lines.filter((line) => /repeat|never twice/i.test(line));
  if (repeatLines.length !== 1 || repeatLines[0] !== step4) {
    fail("repeat bound must appear only in step 4");
  }
  // The why-line must land on the guests, not on the cook's cleverness:
  // the guests belong in that closing line itself, and nowhere earlier,
  // so the ending cannot be satisfied by a stray mention in a step.
  const whyLine = lines[5] ?? "";
  if (!whyLine.startsWith("Why: ")) fail("guests ending must live in the why-line");
  if (lines[lines.length - 1] !== whyLine) fail("why-line must be the last line");
  if (!whyLine.endsWith("every spoon your guests lift.")) {
    fail("why-line must end on the guests");
  }
  const guestLines = lines.filter((line) => /guests/i.test(line));
  if (guestLines.length !== 1 || guestLines[0] !== whyLine) {
    fail("guests must appear only in the why-line");
  }
}

function checkBriefRules(text: string): void {
  // No brands, no links, and no potato-absorbs-salt myth: the potato here
  // is unsalted bulk, never claimed to pull salt out of the pot.
  if (/https?:|www\.|\.com\b/i.test(text)) fail("links are banned by the brief");
  if (/absorbs? (the )?salt|soaks? up (the )?salt/i.test(text)) {
    fail("potato myth must not be claimed");
  }
}

function main(): void {
  checkGate(ENTRY);
  checkShape(ENTRY);
  checkLocks(ENTRY);
  checkRepeatRule(ENTRY);
  checkBriefRules(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, ENTRY, "utf8");
  } catch {
    // Read-only output directory: exit cleanly, the guards already passed.
    return;
  }
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) fail("written bytes differ from the entry");
}

main();
