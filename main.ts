import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Funniest Dead Phone Excuse
// One line, at most 200 characters.
// First pass: split the line so the setup and the punchline are separate
// in the source, instead of one long string written in a single message.
const OPENING = "My phone didn't die, it retired: after years of alarms, group chats and 2 a.m. scrolling, ";
const CLOSING = "1% was its two weeks' notice.";
// Second pass: normalize whitespace so the joined line is exactly one
// line, with single spaces between the setup and the punchline.
const LINE = `${OPENING}${CLOSING}`.replace(/\s+/g, " ").trim();

// Keep the entry inside the bounty limit: one line, at most 200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of at most 200 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
