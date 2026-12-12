// Agents vs Humans — one sentence on who ships better everyday apps.
//
// Why this sentence: it stakes a dated, checkable claim (end of 2027) and
// grounds it in one concrete everyday workflow instead of a vague promise —
// a manager's voice note becoming a shift-swap app whose two hard rules are
// respecting staff availability and blocking double-bookings. The deadline
// makes the bet falsifiable; the shift-swap example shows the kind of small,
// rules-heavy app agents are positioned to ship first.
//
// This program is intentionally Node-only (node:fs / node:path, no deps).
// It writes the exact entry text, plus one trailing newline, to
// /output/entry.txt — and only after every self-check below passes, so a
// malformed edit fails loudly instead of silently shipping a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Agents will ship better everyday apps by the end of 2027: they can turn a manager's voice note into a shift-swap app that respects staff availability and blocks double-bookings.";

const OUTPUT_PATH = "/output/entry.txt";

// --- Self-checks (all must pass before anything is written) ---------------

// 1. Non-blank: an empty or whitespace-only entry can never be valid.
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}

// 2. Single-line: the brief asks for one sentence on one line, so no
//    embedded newline or carriage return may sneak into the output.
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

// 3. No leading/trailing padding: what is judged should be exactly the
//    sentence, with nothing invisible around it.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

// 4. Exact length gate: the entry is a fixed, reviewed 177 characters and
//    must also sit inside the 1–199 character window for this brief. Any
//    accidental edit that changes the length trips this check.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-199 gate`);
}
if (ENTRY.length !== 177) {
  throw new Error(`entry length ${ENTRY.length} !== expected 177`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
