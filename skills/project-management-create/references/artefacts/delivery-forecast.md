---
slug: delivery-forecast
title: Delivery forecast
aliases: [forecast, velocity analysis, when will it be done, completion date, Monte Carlo forecast, leveransprognos]
group: report
needs:
  all: [tracker]
---

## What it is for

Answering "when will it be done?" with two dates and how sure each is, from how much was really finished week by week.

## When to use something else

- To ask for a later date or less scope, write an escalation brief.
- For how one sprint went, write a sprint report.
- With no history of finished work there is no forecast: use the team's own estimate, and call it that.

## Sections

1. **The answer:** `Half of the tries were done by 12 March, 85 of 100 by 2 April.` Then the agreed date, and how many of 100 tries made it.
2. **What it rests on:** the open items, the weeks looked at, how many items were finished and how many were added per week, and closed weeks.
3. **What would change it:** the two dates with a fifth less left to do, and with nothing more added.
4. **What it cannot know:** at most four lines: people leaving or joining, a stop outside the team, items much larger than usual, holidays not given.

## Rules

- **How to compute it.** Count the items finished and the items added in each whole week, Monday to Sunday, over the last 12 before the tracker's date. Then, 10,000 times: start with the open items, draw one of those weeks at random, take away what it finished, add what it added, and go on until nothing is left. Skip weeks that are closed, such as a holiday. Do it with a script saved in `evidence/scripts/`, with a fixed random seed, so that the same export gives the same dates.
- **When to give no date,** and say why instead: fewer than 6 whole weeks of history; as much added as finished, or more; the later of the two dates is more than a year away; the export has no date for when items were finished; or it has none for when they were created, and there are no two dated copies to count added work from.
- Always both dates, never one alone. Never "will be done", and never "safe to promise": what to promise is the reader's decision.
- No words such as percentile, Monte Carlo or throughput outside *What it rests on*.
- It counts items, not points or hours, and nothing per person.
- When the pace changed much inside the weeks, say so beside the answer, not at the end.
- Dropped items, such as duplicates, are neither finished, open nor added: leave them out of all three counts.

## Common mistakes

- Reading the earlier date as the plan: half the time it is missed.
- Leaving out that work is still being added.
- Taking the day an item was last changed for the day it was finished.
