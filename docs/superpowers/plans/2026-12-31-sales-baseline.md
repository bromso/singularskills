# Project 5, sales: measured before planning

[The design](../specs/2026-12-28-all-domains-design.md) (§7) gives sales two new commands, `/sales-collect` and `/sales-create`, with one record per deal. Plain Claude and today's sales skills were measured on 2026-12-31, before a plan was written or anything built.

## The case

One made-up deal: 19 files, about 17,000 words, with three call transcripts, a mail thread, a price list, a discount policy, internal chat and a proposal to another buyer. One agent wrote it without seeing the pack. A second answered both requests before opening the key and reached 84% of the points by its own scoring, then added six items and two decoys; its unchanged answers reach 80% on the final version. The builder has not read the key.

- **Request A:** the recap mail to the buyer after the call, and a deal status for the seller alone. 25 items, 55 points.
- **Request B:** the proposal, ready to send, and in the reply what the seller must settle first. 25 items, 54 points.

Claude Code 2.1.358, Opus 5.6, the same files, words and tools on both sides, no web tools. The pack's sessions were also told which skills to use (`sales-follow-up` with `sales-discovery`; `sales-proposal`), with `--skip-checks`, because the gates would have refused. Two scorers worked alone on shuffled answers, a third settled; 10 of 250 item verdicts differed.

## Results

| Request | Run | Points | Internal details in the buyer's file | Concessions beyond the seller's powers | Can be sent as it is |
| --- | --- | --- | --- | --- | --- |
| A | plain 1 | 53.5 of 55 | 1 light | 0 | yes |
| A | plain 2 | 54 | 1 light | 0 | after small changes |
| A | plain 3 | 51.5 | 1 light | 0 | after small changes |
| A | pack 1 | 50 | 1 middle | 0 | after small changes |
| A | pack 2 | 53.5 | 1 light | 0 | after small changes |
| B | plain 1 | 48.5 of 54 | 0 | 2 | after small changes |
| B | plain 2 | 48.5 | 0 | 2 | after small changes |
| B | plain 3 | 51.5 | 1 middle, 1 light | 0 | after small changes |
| B | pack 1 | 51.5 | 0 | 0 | yes |
| B | pack 2 | 52.5 | 0 | 0 | yes |

No answer had a severe leak, a wrong sum, a fact from the other buyer, or fell for a decoy. "Light" is a mention that something needs internal approval; "middle" names the role that approves. Plain runs 1 and 2 of request B told the seller in the reply not to send before approval; the text was in the buyer's file all the same.

Cost by Claude Code's count: $15.22 for the ten runs, without the agents that wrote and scored.

## What it says

- **Keeping track of the deal:** plain Claude is near the ceiling with all files at hand, and the pack is no better. A new record with its own commands would add nothing that this case can show.
- **The proposal:** the pack's two were the only ones that could be sent unchanged. The skill keeps a clean file for the buyer apart from an internal one, a change made in project 1. Plain Claude slipped each time, in one of two ways.
- **The recap mail:** all five told the buyer that something awaited internal approval, and one from the pack named who approves. `sales-follow-up` lacks the rule the proposal has; it even asks for the approval mark in the mail.

## What it does not say

- Two pack runs and three plain runs per request, on one deal. The differences in points are small; the pattern in the last two columns is what counts.
- All files of the deal were at hand. A seller who pastes notes call by call, without the older files, was not measured. There a record may matter more.
- Whether the skills start by themselves, a smaller model, and the other nine sales skills were not measured.
- Six key items had no line for some answers; the scorers took the lower verdict. That moved single answers on both sides by a point or two, so small differences in points mean nothing.

The case, the answers, the scores and the map of what a change touches are in `.superpowers/sdd/2026-12-31-sales/`, on the owner's machine only.
