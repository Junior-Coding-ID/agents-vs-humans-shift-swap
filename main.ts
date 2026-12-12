// Agents vs Humans: One Sentence on Who Ships Better Apps
// Bounty: https://make.fun/competitions/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
//
// One sentence, one concrete claim: a dated prediction plus the specific
// everyday-app job that proves it — a manager's voice note becomes a
// shift-swap app that respects staff availability and blocks double-bookings.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Agents will ship better everyday apps by the end of 2027: they can turn a manager's voice note into a shift-swap app that respects staff availability and blocks double-bookings.";

function selfCheck(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry length ${text.length} outside allowed range 1-199`);
  }
}

function main(): void {
  selfCheck(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`entry written: ${ENTRY.length} chars`);
}

main();
