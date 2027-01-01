---
name: ops-reliability-review
description: Review a service's reliability over a period — SLO attainment and error budget consumed, the policy actions they trigger, alert volume and actionable ratio, pages per shift, incidents and whether their action items are done — compared with the last review. Use when a team holds its regular reliability review or must decide whether to freeze releases. Not for setting the targets; see /ops-slos.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: ops
  phase: 6
  artifact: 06-review.md
---

# Review

Look back at how reliable "$ARGUMENTS" was, and decide what the error budget policy says to do now.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"ops-reliability-review","workflow":"ops","phase":6,"project":"<project>","event":"skipped","artifact":"06-review.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the system that is run; a service or a journey that belongs to a system with a folder goes in that folder. When the first word typed is not its name, use the only folder in `.singularskills/ops/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Part of a workflow.** This skill is phase 6 (Review) of the Reliability Cycle workflow (`ops`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `ops` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"ops-reliability-review","workflow":"ops","phase":6,"project":"<project>","event":"started","artifact":"06-review.md","note":""}`.

Read `.singularskills/ops/<project>/02-slos.md`, when it exists, for the SLOs, budgets and policy. Read `03-alerting.md` and `05-on-call.md` when they exist, and any incident reviews in `.singularskills/ops/<project>/incidents/`.

If `.singularskills/ops/<project>/06-review.md` already exists, keep it as `06-review-<date>.md` (the date of its own `finished` line, not today's, as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on) before you write, and compare against it.

**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: the targets, what was agreed to happen when they are missed, and counts of good and valid events. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer. Without an agreed target, show the result for a proposed one, marked `proposal`, and say that it can trigger no freeze.

## Process

1. **Get the data:** the SLI data over the period (good and valid events, or the SLO tool's report), page and alert history, and the incidents. Without data, the review lists what to measure and every number is `not measured`.

2. **Compute per SLO** with a script written to `.singularskills/ops/<project>/` and included beside the result: attainment over the window, error budget consumed, and the burn rate now. Scripts read the user's files where they keep them and write results under `.singularskills/`.

3. **Apply the policy:** what `02-slos.md`'s error budget policy says for each SLO at its consumption (for example, a freeze at over 100%), stated plainly as the policy's action, not a new decision.

4. **Alert and on-call health:** alert volume, the actionable ratio, and pages per shift against the target, computed from the history.

5. **Incidents and action items:** the incidents in the period, their impact, and whether each action item from their reviews is done, late or not started.

6. **Compare with the previous review** when one was kept: the change in attainment, budget and pages.

7. **Write the artifact** to `.singularskills/ops/<project>/06-review.md` with sections **Period**, **SLOs and budgets**, **Policy actions**, **Alerts and on-call**, **Incidents and action items** and **Compared with last review**.

## Output

The review written to `.singularskills/ops/<project>/06-review.md`. Present the policy actions first (freeze or not), then the SLOs at risk, then overdue action items.

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"ops-reliability-review","workflow":"ops","phase":6,"project":"<project>","event":"finished","artifact":"06-review.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: ops-reliability-review
workflow: ops
phase: 6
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
