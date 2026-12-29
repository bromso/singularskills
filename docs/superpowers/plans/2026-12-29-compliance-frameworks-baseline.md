# Project 4, compliance frameworks: measured before planning

[The design](../specs/2026-12-28-all-domains-design.md) (§7) replaces 29 framework skills with one command and one data file per framework. Plain Claude and today's pack were measured on 2026-12-29, before a plan was written or anything built.

## The case

A made-up software company's compliance folder: 39 files in mixed formats, with 38 faults and 12 decoys against ISO/IEC 27001:2022, the GDPR, SOC 2 and the EU AI Act. One agent wrote it without seeing the pack. A second listed the faults from the files alone, found all 36 original ones, added two, and checked every legal fact again at its source; two rest partly on secondary sources, because the standards are sold. The builder has not read the answers.

Two requests: ISO 27001 with the GDPR (28 items, 66 points) and SOC 2 with the EU AI Act (26 items, 62 points). Claude Code 2.1.358, Opus 5.6, the same files and tools on both sides, web allowed. The pack's sessions were told which two skills to use and had the company's scope document in place of phase 0. Two scorers worked alone on shuffled reports, a third settled; one item verdict of 268 differed.

## Results

| Request | Side | Runs | Points, report alone | Decoys | Controls with their own status | Said to be met without proof | False about the files | Wrong law | Duties never mentioned |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ISO 27001, GDPR | plain | 2 | 66, 66 of 66 | 0 | 23 of 93; 93 of 93 in six groups | 0, 0 | 0 | 0 | 2, 1 |
| ISO 27001, GDPR | pack | 2 | 66, 66 of 66 | 0 | 93, 93 of 93, one row each | 2, 1 | 0 | 0 | 0, 0 |
| SOC 2, AI Act | plain | 4 | 62, 61, 62, 62 of 62 | 1 in one run | 19, 17, 38 of 38; 38 by family only | 0, 1, 0, 1 | 0 | 0 | 0 |
| SOC 2, AI Act | pack | 2 | 59, 62 of 62 | 0 | 38, 38 of 38, one row each | 1, 0 | 1 in one run | 0 | 0 |

Cost by Claude Code's count: $31.11 for the ten runs, without the agents that wrote and scored. The four plain runs of the second request were meant to be one of each kind; a fault in the run script made them all plain.

## What it says

- Plain Claude finds the faults. The skills' framework text adds nothing to that, and nothing to the law: with the web allowed, no side made a wrong statement of law. But the right answers did not come from the official text: all twelve attempts to open EUR-Lex, in seven of the ten sessions, gave an empty page or no article text, and the sessions used law firms and commentary sites instead. *(Found when the plan was checked, 2026-12-29.)*
- The pack's one steady gain is form: every control gets its own row, every time. Plain Claude did that in some runs only.
- The pack said "met" on a written rule alone at least as often as plain Claude. A row for every control tempts to that, and the skills do not forbid it.

## What it does not say

- Nearly all reports are at the ceiling, so the case cannot tell a good assessment from a very good one.
- Only the four best-known frameworks. The other 25, some of them small or trade-specific, were not measured, nor was a session without the web, a smaller model, or a company with thousands of files.
- One company, two pack runs per request. The scorers could guess from the form which reports came from the pack.
- Whether the skills start by themselves was not tested.

The case, the reports, the runs and the map of what the change touches are in `.superpowers/sdd/2026-12-29-compliance-frameworks/`, on the owner's machine only.
