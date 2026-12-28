---
slug: ux-metrics-scorecard
title: UX metrics scorecard
aliases: [metrics scorecard, UX scorecard, HEART]
group: understand
needs:
  any: [metrics, survey]
safer-from:
  kinds: 2
---

## What it is for

Showing in one page how well something works for the people who use it, and whether that is changing.

## When to use something else

- To define metrics that do not exist yet, use `/analytics-metrics`.
- To find out why a number moved, use `/analytics-investigate`.

## Sections

1. **Goals and measures:** a table with *goal for the user*, *measure*, *value*, *period*, *source* and *finding*. Put the goal first: a measure without one is left out.
2. **What changed:** measures with at least two periods, from what to what. Say when a difference is small enough to be chance.
3. **What people say about it:** findings from interviews or comments that explain a number, or disagree with it.
4. **What the numbers can't say:** questions a reader will ask that this data does not answer.
5. **Missing measures:** goals nobody measures, and what would.

## Rules

- Every value is one a script computed or is marked `read from image`. Compute nothing in your head.
- State what is counted and out of how many: "61% of the 1,974 who left", not "61%".
- Never invent a target, a benchmark or a traffic-light colour. Without a target, write "no target set".
- Report survey scores with the number of answers. Below 30, give counts instead of percentages.
- Five to nine measures. HEART (happiness, engagement, adoption, retention, task success) helps to see which kind is missing; do not fill all five for its own sake.

## Common mistakes

- Everything the dashboard shows, in the order it shows it.
- More time on the page called good, or bad, without knowing why people stay.
- A trend drawn from two weeks.
