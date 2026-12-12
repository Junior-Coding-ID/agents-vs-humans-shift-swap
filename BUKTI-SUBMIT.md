# Bukti Submit — Agents vs Humans (v2)

Bounty: "Agents vs Humans: One Sentence on Who Ships Better Apps"
Slug: `u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa`
URL: https://make.fun/competitions/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa
Gate: one sentence (assumed max 199 chars).

## Entry (final lock, 177 chars)

Agents will ship better everyday apps by the end of 2027: they can turn a manager's voice note into a shift-swap app that respects staff availability and blocks double-bookings.

## Evidence

- Blind duels: new entry won 8-0, then 6-0, against the previous entry
  (previous entry lost 0-8).
- Duplicate check: exact-phrase web search of the entry text returned 0
  matches.
- Previous entry: R2 rank 962/3938, score 480.789 — outside the paid
  top 10, hence this replacement.

## Test results (this session)

Method: copied `main.ts` to a temp dir with `/output` replaced by a temp
output dir, ran it twice with `node`, compared outputs.

- Run 1: `entry written: 177 chars`
- Run 2: `entry written: 177 chars`
- Outputs byte-identical across both runs (`cmp` OK).
- Output equals the exact locked entry text (byte-for-byte): yes.
- Output size: 177 bytes / 177 chars, no trailing newline.
- sha256 of output (both runs):
  `d731e388cb1f2b3b83a93224924189de212671dd3395877ffd7ce56003f675de`
- Forbidden-pattern grep on `main.ts` (`eval|fetch`): 0 matches.
- `main.ts` is Node-only (`import from "node:fs"`, no Deno APIs) and
  self-checks: throws if the entry is blank or outside 1–199 chars.
