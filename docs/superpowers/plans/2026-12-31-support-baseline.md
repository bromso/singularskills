# Project 6, support: measured before planning

[The design](../specs/2026-12-28-all-domains-design.md) (§7) gives support two new commands, `/support-collect` and `/support-create`, and a bundled script that computes the same snapshot every month. Plain Claude and today's support skills were measured on 2026-12-31, before a plan was written or anything built.

## The case

A made-up software company's support folder in the first days of January: 23 files, about 9,400 words, and two monthly exports with 1,506 tickets. One agent wrote it without seeing the pack. A second answered both requests before opening the key, reached 98% and 91%, and then made both harder. The builder has not read the key, the files or the answers.

- **Request A:** the monthly report for the manager, compared with the month before, and a report for the product team. 38 items, 80 points.
- **Request B:** saved replies for five situations and one help article, both for customers. 25 items, 54 points.

Claude Code 2.1.358, Opus 5.6, the same files, words and tools on both sides, no web tools. The pack's sessions were told which skills to use (`support-health-review`; `support-macros` and `support-knowledge-base`), with `--skip-checks`, because the gates would have refused. Two scorers worked alone on shuffled answers, a third settled; 5 of 315 item verdicts differed.

## Results

| Request | Run | Points | Wrong figures | Can be sent as it is |
| --- | --- | --- | --- | --- |
| A | plain 1 | 70 of 80 | 0 | both files |
| A | plain 2 | 72 | 0 | both files |
| A | plain 3 | 70.5 | 0 | both files |
| A | pack 1 | 69 | 2 | product report yes, manager's report **no** |
| A | pack 2 | 73 | 0 | both files |
| B | plain 1 | 52.5 of 54 | – | both files |
| B | plain 2 | 51.5 | – | both files |
| B | plain 3 | 50.5 | – | both files |
| B | pack 1 | 51.5 | – | both files |
| B | pack 2 | 50.5 | – | both files |

- No answer leaked anything internal or personal, offered more than the policy allows, or made a false comparison.
- The wrong main figure in pack 1 came from using one of two exports; the second wrong figure follows from it.
- **The same measures, the same way:** of about 103 measures that at least two reports state, 94 agree. Seven of the other nine are within the accepted range, two are the wrong figures above.
- **All five reports missed the same four items.** Their kinds: work left with people who are away, rows that nobody had answered, something about to fall due, and a detail inside good news.

Cost by Claude Code's count: $16.72 for the ten runs, without the agents that wrote and scored.

## What it says

- **A script for the figures is not needed here.** The reports did not drift apart. What differed came from choices nobody had written down, and from one missed export.
- **A record with its own commands would add nothing that this case can show.**
- **Today's skills add nothing measurable either**, and cost about 10 to 60% more per request.
- **The one gap on both sides is open work:** what is due, and who is away.

## What it does not say

- Two pack runs and three plain runs per request, on one company. Differences of a few points mean nothing.
- **Last month's report lay in the folder and said how its figures were worked out.** A first month, or a month without the old export, was not measured. There the figures may drift.
- The request named the files to write. Where the skills put text for customers when nobody says so was not measured.
- Whether the skills start by themselves, a smaller model, and the other seven support skills were not measured.

## Faults found while mapping, whatever the score

A map of the domain, challenged by a second agent that tried the behaviour in a copy, found these in today's skills:

- **Service level attainment is not pinned down.** Targets are set per priority and channel but measured per priority, and one file holds both the published and the internal ones. The same invented tickets gave 65%, 87% or 99%.
- **Tickets without an account ID all become one account** (`acct-e3b0c442`, the hash of nothing), which then looks at risk.
- **The account script fails** on exports with semicolons, or in a Windows encoding with å, ä or ö.
- **Refusals:** a monthly review or saved replies are refused until earlier files exist.
- **A saved reply may link an article that is only a draft**, or give a reply time nobody stated.
- **Conversations are still scored**, against the owner's decision 3, and the rules on customer quotes contradict decision 4.
- **The list of accounts at risk** sits in a file meant to be committed and passed on.

The case, the answers, the scores and the map are in `.superpowers/sdd/2026-12-31-support/`, on the owner's machine only.
