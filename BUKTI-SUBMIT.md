# Bukti — Agents vs Humans v2

Bounty: https://make.fun/competitions/u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa

## Entry (177 chars)

> Agents will ship better everyday apps by the end of 2027: they can turn a manager's voice note into a shift-swap app that respects staff availability and blocks double-bookings.

## Gate evidence (from parent brief)

- Blind duel: 8-0, then a confirming duel 6-0.
- Duplicate check: 0 duplicates found.
- Previous entry (R2): rank 962 / 3,938.

## Local test results (this rebuild session)

Staged clean-room rebuild in this session:

1. Wrote `main.ts` v1 (Node-only, `node:fs`) writing the exact entry text to
   `/output/entry.txt`, with a basic 1–199 length self-check.
2. Tested v1 from a `/tmp` copy with `/output` redirected to a temp dir
   (Node v24.22.1): exit 0, `wrote 177 chars`, output 178 bytes
   (177 chars + newline), exact byte match against the expected entry.
3. Edited `main.ts` to strengthen the self-checks — non-blank, single-line,
   no leading/trailing whitespace, exact 177-character gate inside 1–199 —
   and expanded the comments. Entry text unchanged.
4. Tested the edited version twice from a fresh `/tmp` copy:
   - Run 1: exit 0, `wrote 177 chars`, sha256
     `cfd2f93598ca685d6d3bf7747966fbe16676e0a6027bf87b5885749efd83c826`
   - Run 2: exit 0, `wrote 177 chars`, sha256
     `cfd2f93598ca685d6d3bf7747966fbe16676e0a6027bf87b5885749efd83c826`
   - `cmp` run1 vs run2: byte-identical.
   - Output verified exact: 178 bytes, 177 chars excluding the newline.

No submission and no GitHub push were performed in this rebuild session;
this file records the gate evidence supplied in the brief plus the local
test results above.
