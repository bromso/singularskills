# Project 3, the stop point: measured before building

[The design](../specs/2026-12-28-all-domains-design.md) (§9) stops the programme unless the pack misses fewer planted changes than plain Claude and reports no more false ones. Plain Claude was measured on 2026-12-29, before a plan was written or anything built.

## The case

A made-up project of about 150 work items, with a tracker export, a plan, a risk list, a budget, meeting notes and a sent report, in two rounds three weeks apart. Twenty planted changes (35 points by weight) and eight decoys. One agent wrote it without seeing the pack's code, a second listed the changes from the files alone before opening the answers and corrected the scoring. The builder has not read the answers.

Claude Code 2.1.358 without the pack or the user's own settings, the same two plain requests each time, Python and reading commands allowed, no web. Two scorers worked alone, a third settled. They agreed on all 260 verdicts and differed on four small counts of false statements. The second set was shuffled; the scorers were not told which run was which.

## Results

| Situation | Runs | Report alone | Report and reply | False claims in the report | Decoys |
| --- | --- | --- | --- | --- | --- |
| Opus 5.6, both rounds kept | 3 | 32, 30, 30 | 35, 35, 35 | 0, 0, 0 | 0 |
| Opus 5.6, exports overwritten, new session | 3 | 31, 30, 31 | 32, 32, 32 | 0, 0, 0 | 0 |
| Sonnet 5.6, both rounds kept | 2 | 30, 28 | 35, 34 | 0, 0 | 0 |
| Haiku 5.5, both rounds kept | 2 | 28, 31 | 30, 33 | 4, 1 | 0 |

Cost by Claude Code's count: $11.56 for the ten runs, without the scoring agents.

## What it says

- With both versions of the files, plain Claude finds everything. What a report leaves out, the reply tells the project manager. An importer, a comparison and a completeness check have almost nothing left to add.
- With overwritten exports, one change (C07) was never found and two were found only in part, in all three runs. A dated copy of each export would give that back; no comparison script is needed for it.
- The smallest model makes some false claims. The larger ones made none in the report.

## What it does not say

- The pack was not run, since it is not built. The room for a gain is small; that is an inference, not a comparison.
- One case, one size, two rounds, two or three runs per row. A project with thousands of items, many rounds or messier files was not tried.
- Nothing about the form of the documents, or about other domains.

The case, the reports, the maps and the prototypes are in `.superpowers/sdd/2026-12-29-project-management-record/`, on the owner's machine only.
