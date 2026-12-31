---
name: support-health-review
description: Review support health from a ticket export — volumes, response and resolution times, satisfaction, SLA attainment and the churn signals that mark accounts at risk — and compare it with the previous review. Use when the user wants to know how support is performing and which customers may be about to leave. Not for designing retention offers or win-back campaigns; see /marketing-churn-prevention.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: support
  phase: 7
  artifact: 07-health.md
---

# Health

Review how support is performing for "$ARGUMENTS" over a period, against the service levels, and find the accounts whose contacts say they may be about to leave.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"support-health-review","workflow":"support","phase":7,"project":"<project>","event":"skipped","artifact":"07-health.md","note":"reason not logged"}`.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

**Which project.** Settle this before you append the `started` line. The project is the user's own product or company, never a customer. When the first word typed is not its name, take the project from the request or this conversation, or use the only folder in `.singularskills/support/`; when none of these gives it, ask. When `<project>` has no folder there but a similar name has, ask whether that one is meant.

## Prerequisites

**Part of a workflow.** This skill is phase 7 (Health) of the Support Operations Cycle workflow (`support`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `support` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"support-health-review","workflow":"support","phase":7,"project":"<project>","event":"started","artifact":"07-health.md","note":""}`.

Read `.singularskills/support/<project>/02-taxonomy.md` for the categories and priorities and `.singularskills/support/<project>/06-service-levels.md` for the targets, when they exist.

**Earlier periods.** The previous review is the one among `07-health*.md`, or a report the user gives, whose period ends last before this one starts; of two for the same period, the one finished last counts. Before you write, look at the period of `07-health.md`: when it ends later, leave it, and write this review to `07-health-<start>-to-<end>.md`, with that name in the `finished` line. Otherwise move it to `07-health-<its start>-to-<its end>.md` (add `-2`, `-3` and so on when that name is taken). Only a review of this same period that you wrote earlier in this conversation is replaced without being moved.

**When one is missing,** use what the user gives instead: an export, tickets, a policy, their own report or an answer. Ask once, together with any other question, for what is still needed: a ticket export for the period. When something useful can be written without the answer, write it and put the question in your reply. List what is missing under **Open questions** and never fill it with a guess. With nothing at all to build on, write no file, append the `finished` line of **Record the run** with `"artifact":null` and `"note":"no material; nothing written"`, say so and stop.

## Process

1. **Get the data:** list every file the user gave or named that may hold tickets, ratings, targets, support hours or who is away. Ask, once and together with any other question, for what no file shows: a ticket export covering the period (a CSV or JSON file path), the period's start and end, the targets, the number of active customers, and who is away. With an export in hand, do not wait for answers: compute, label the reading you used, and put the questions in your reply.

2. **Compute the metrics** in `references/support-metrics.md` that the exports allow, with a script written to `.singularskills/support/<project>/health.py` and included beside the results. When the previous review left one, read it, run it with `python3 -I` on the new export, and change only what the export requires; say what you changed. Scripts read the export where the user keeps it and write only counts, times, shares, ticket numbers and `acct-` identifiers, never ticket text, names, emails, phone numbers or raw account IDs. `acct-` identifiers go only to `private/`. None of what is forbidden stands in the script itself either; the address of an automatic sender may. Count as **How to count** in that file says. The metrics: volume by category and channel, contact rate, first-response and resolution time (median and p90), first-contact resolution, reopen rate, backlog age, and CSAT (top-2-box share first, then mean, with the response count), by team, channel, category or priority, never per agent. Label every number `computed` or `not measured`, following the inputs table. Never report NPS alone. When a figure has improved, look for the channel, category or priority where it got worse, and say so beside it.

3. **Check SLA attainment:** the share of tickets that met the internal target for their priority and channel, for first response and for resolution, and the worst misses by category. What is published to customers gets a row of its own. Say which target each share is measured against.

4. **Find what drives volume:** the categories with the most contacts and the fastest growth, how serious each is, and which of them look like product or documentation problems. One ticket about lost data can matter more than fifty about passwords.

5. **Find the churn signals** for each account in the period: three or more contacts, an unresolved P1 or P2, a satisfaction rating of 1 or 2, or a contact whose category or text is about cancelling, downgrading or a competitor. An account with two or more signals is at risk.

6. **Identify accounts without personal data:** list each at-risk account as `acct-` followed by the first 8 hex digits of the SHA-256 of its account or customer ID, computed with the script in `references/support-metrics.md`, which goes into the artifact so the user can map identifiers back over their own export; never write its output to a file. If the export has no account or customer ID column, or its values look like emails, phone numbers or names, write `not measured: no account ID in the export` in place of the list; never hash names or emails instead. Quote from tickets only what the evidence needs, with names, emails, phone numbers and account or order numbers replaced by placeholders.

7. **Compare with the previous review,** if there is one: for each metric computed in both periods, the change; and the at-risk accounts present in both periods, which need attention first. Never compare periods that are the same or overlap; write "no earlier period to compare" under Trend.

8. **Write the artifact** to `.singularskills/support/<project>/07-health.md`, or to the name that **Earlier periods** gives, with sections:
   - **Period** — the dates and the data used
   - **Open work** — as `references/support-metrics.md` describes it
   - **Metrics** — each metric, `computed` with the script or `not measured`
   - **SLA attainment** — per priority and channel, with the worst misses
   - **Volume drivers** — the categories behind most contacts, with how serious each is
   - **At-risk accounts** — identifiers, signals and evidence
   - **Trend** — the comparison with the previous period, or "first review"
   - **How it was measured** — the period and the date of the export, each file with its rows read, counted and left out, and each reading used, so that the next review can count the same way

9. **Write for the reader.** When the user names a file for the report, or says who reads it, write the report for that reader in that file, or in `report-<start>-to-<end>.md`, without frontmatter, file paths or skill names; `07-health.md` then holds the figures, **How it was measured**, **Open work** and the name of that file. A report for the product team goes to the file the user names, or to `problems-for-product-<start>-to-<end>.md`: per problem the volume, its change, how serious it is, how many accounts, one clear request, and up to three ticket numbers, never beside a quote; no account identifiers or targets.

## Output

The health review written to `.singularskills/support/<project>/07-health.md`. Present a summary to the user highlighting:
- The most serious open work, and what has no owner
- CSAT top-2-box and SLA attainment for P1 and P2
- The two categories driving the most volume
- The number of at-risk accounts, and how many were at risk last period too
- When there are at-risk accounts: the next step is `/marketing-churn-prevention`, which designs the interventions

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"support-health-review","workflow":"support","phase":7,"project":"<project>","event":"finished","artifact":"07-health.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: support-health-review
workflow: support
phase: 7
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: none
---
```

End the artifact with `## Decisions` and `## Open questions`, in this shape:

```markdown
## Decisions
- <what was chosen> — <why> — <what was rejected>

## Open questions
- <what the next phase or a reviewer must settle>
```
