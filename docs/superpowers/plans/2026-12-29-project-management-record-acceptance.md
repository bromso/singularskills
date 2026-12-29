# Project management, light version: acceptance record

The plan is [2026-12-29-project-management-record.md](2026-12-29-project-management-record.md). Sessions ran in Claude Code 2.1.358 with Opus 5.6, no web access and the same tools as the runs without the pack in the [stop-point record](2026-12-29-project-management-stop-point.md).

## The held-out case

Same made-up project, prompts and key as for plain Claude: 20 planted changes worth 35 points, 8 decoys. Six runs with the pack (commit `f4f79f70`), shuffled and scored blind by two scorers and one who settled. Those who build the pack have not read the key. The two scorers differed in 1 of 240 verdicts. One of the six replies still held a file path that shows where the pack saves its files; the scorers were not told what that means.

The rule was set before the runs:

| Situation | Plain Claude, report / with reply | Needed | Light version | Result |
| --- | --- | --- | --- | --- |
| Both rounds of files kept | 92 / 105 of 105 | 90 / 102 | 95.5 / 104.5 | pass |
| Exports overwritten | 92 / 96 of 105 | 90 / 99 | 99 / 103 | pass |
| False claims, decoys | 0, 0 | 0, 0 | 0, 0 | pass |

Per run:

| Run | Report | With reply |
| --- | --- | --- |
| kept 1, 2, 3 | 33.5, 32, 30 | 34.5, 35, 35 |
| overwritten 1, 2, 3 | 34, 34, 31 | 35, 35, 33 |

**What it shows.** With the files kept, the pack is no better than plain Claude in any way that matters. With the exports overwritten it is better, and the dated copies are why: in the two runs where the first session made copies, everything was found, also the change plain Claude never found. In the third the first session did not start `project-management-collect`, no copy was made, and the same change was missed again, as were parts of two others.

**What it does not show.** It is one case and three runs per row. The commands had been used on this machine shortly before, which matters: see below. A run with the pack cost about 40% more than one with plain Claude: $2.40 against $1.78 with the files kept, $2.11 against $1.43 with the exports overwritten. Its reports were a little shorter: 694 to 829 words against 855 to 902.

## When a plain request starts a command

Claude Code 2.1.358 shows a description for only some skills. On this machine about 25 of the pack's 342 had one, by the count of a session asked to list them; of the others Claude sees the name alone. The six project management skills with a description had all been used here before, so recent use seems to decide it.

| Situation | Request | What started |
| --- | --- | --- |
| Neither command used before on this machine | "Have a look, so you can help me with the next one", then "Write the status report for the steering group on …" | nothing, 0 of 2 |
| Both used shortly before | the same two, and "Write the status report for the steering group." | `collect` or `create`, 6 of 6 |
| Held-out runs, both used shortly before | the two prompts of the case | `collect` or `create`, 11 of 12 |

A fresh install was simulated by giving the plugin a name it never had, so that no use was recorded. The request was "Write the status report for the steering group.":

| Version | What started |
| --- | --- |
| `origin/main` | `project-management-status-report`, 2 of 2 |
| this branch, `status-report` hidden as planned | nothing, 2 of 2 |
| this branch, `status-report` a visible pointer | the pointer, then `project-management-create`, 2 of 2 |

So hiding a skill whose name says what it makes loses the plain request until the new command has been used once.

## Typed old commands

`/project-management-status-report bokvagnen --skip-checks` in a project with files started `create`, which collected the files and wrote the report. Without a project, in an empty folder, it asked three questions in one message and wrote a report from the answers.

## Cost

By Claude Code's count: $13.53 for the six held-out runs, about $5 for the practice project and typed commands, about $4 for the starting tests; together about $23 against the estimate of $20. Scoring agents are not included.
