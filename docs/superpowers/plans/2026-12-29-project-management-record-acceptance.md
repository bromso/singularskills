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

**The owner's decision, 2026-12-29:** all eighteen old names stay visible and lead to the new command.

## The finished branch in real sessions

One session each, with commit `ac254e2a`. The plain requests ran on simulated fresh installs.

| Request | What happened |
| --- | --- |
| Write the status report; make a risk register; log a decision | the old name, then `create`, once each |
| An outage to review | `ops-incident-review`, which is right |
| "Make minutes from this transcript", "When will this be done?", "Here is a new Jira export" | no skill started; the same on `origin/main` |
| "Make personas from these interview transcripts" | `design-empathize`, not `research-create`; not compared with `origin/main` |
| Typed `decision-log` with an old log | both old decisions carried over, the new one added, the old file untouched |
| Typed `sprint-metrics` during a workflow run | wrote its section in `03-review.md`, as before |
| `/singular-report` with a private stakeholder map | not opened, not quoted, named in the reply |

## The independent review

Three reviewers read the whole change, and a second reader per part tried to disprove what they found. Of 28 findings 27 held up, some reported by two reviewers, and all 27 are corrected in `cf57e43a`. The ones that mattered most:

- **Copies.** Hours in Excel came out as fractions of a day. Calendars, saved e-mail and older Office files got no copy. The evidence folder was not out of git when nothing could be copied.
- **Overwritten exports.** When the user named one new file, the others were not checked.
- **Three old names were refused** in projects run with this pack, because the numbers in its own phase files did not count.
- **A report could be compared with one sent to other readers.**
- **A team's own stakeholder map template** put the map where git and other skills could see it.

The script corrections and the hand-over rule have tests that failed first. The corrections to instructions have fifteen pinned sentences in `hidden.test.ts`, none of which the commit before had.

Two sessions on the corrected version, both on cases that were refused before by the text: typed `sprint-metrics` with only the pack's phase files gave a sprint report with the right sums, and a pasted transcript gave minutes. **The held-out case was not run again after these corrections.**

## Cost

By Claude Code's count: $13.53 for the six held-out runs, about $5 for the practice project and typed commands, about $4 for the starting tests, $4.31 for the finished branch and $1.00 for the two after the review; together about $28. The estimate was $20, and the owner approved about $5 more. Scoring and review agents are not included.
