---
name: ops-alerting
description: Design alerting for a service — multiwindow, multi-burn-rate alerts on each SLO, symptom alerts only where no SLO covers a user-facing failure, page or ticket for every alert, and a runbook named for every page, written in the service's monitoring syntax. Use when a team pages too often, too late, or on the wrong things. Not for security event alerting; see /security-monitoring-strategy.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: ops
  phase: 3
  artifact: 03-alerting.md
  stack-aware: true
---

# Alerting

Alert on what hurts users of "$ARGUMENTS", fast enough to matter and rarely enough to be trusted, as `references/slos-and-alerting.md` describes.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"ops-alerting","workflow":"ops","phase":3,"project":"<project>","event":"skipped","artifact":"03-alerting.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the system that is run; a service or a journey that belongs to a system with a folder goes in that folder. When the first word typed is not its name, use the only folder in `.singularskills/ops/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Part of a workflow.** This skill is phase 3 (Alerting) of the Reliability Cycle workflow (`ops`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `ops` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

**Stack.** Before you build, test, lint, run or generate code, read the `Stack` section of the project's `AGENTS.md`, or of `CLAUDE.md` when `AGENTS.md` has none. Use its commands exactly as written, its `layout` for where files go and its `rules` as requirements. If it names a `profile`, also read the file `<profile>.md` in the `stacks` folder of this skill's bundled references for the full commands, layout and rules; the project's own keys win where both speak. If there is no `Stack` section, run the `singular-detect` skill, state what you inferred in one line, and tell the user that typing `/singular-init` writes the section. Never assume a package manager, test runner or formatter the project did not declare.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"ops-alerting","workflow":"ops","phase":3,"project":"<project>","event":"started","artifact":"03-alerting.md","note":""}`.

Read `.singularskills/ops/<project>/02-slos.md`, when it exists, for the SLOs and budgets. Read `.singularskills/ops/<project>/01-inventory.md` for the **Tooling** section and the alerts that exist today, when it exists.

**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: the target, and the monitoring tool. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer. Without an agreed target, show the result for a proposed one, marked `proposal`, and say that it can trigger no freeze.

**No secret is written down.** Never write the value of a password, key, token or webhook address, whole or in part, in a file, a reply or a command: give its type and where it stands or is kept. Look for them only with commands that print no value. In a line you quote, or an earlier text you keep, put `[key]` in its place and say so.

**Files you leave.** When the user names a file for the result, write it there, without frontmatter, **Decisions** and **Open questions**; what that file already holds stays. Those stand in this skill's own file, which keeps what it already holds, or is created, and adds the line `This part stands in <path>`. In your reply the answer comes first. Last, in a few lines, stand what you took for granted, the files you wrote, scripts included, and, in a git repository, that git takes what lies in `.singularskills/`, unless it ignores that folder (in a workflow, say this once).

## Process

1. **Burn-rate alerts on each SLO.** Start from the multiwindow, multi-burn-rate thresholds: 14.4× over 1 hour and 5 minutes (**page**), 6× over 6 hours and 30 minutes (**page**), 1× over 3 days and 6 hours (**ticket**). Compute each alert's error-rate threshold for the SLO's **own** target (burn rate × (1 − target)) and the budget consumed when it fires (burn rate × long window ÷ SLO window), with a script written to `.singularskills/ops/<project>/` and included beside the result. Scripts read the user's files where they keep them and write results under `.singularskills/`. A script writes only its own result file, never one the user asked for, and holds no name or initials.

   **An alert that can never fire, or fires on one failure.** When burn rate × (1 − target) is 100% or more, use a burn rate below 1 ÷ (1 − target), say what error rate it then takes, and pick one the service could reach; a longer window alone does not help. When fewer valid requests than 1 ÷ (burn rate × (1 − target)) arrive in the long window at the quietest time, one failure sets it off: require a minimum number of failures, take a longer window, or make it a ticket.

2. **Symptom alerts only where no SLO covers a user-facing failure** (a queue backing up, a certificate about to expire); no alerts on CPU, memory or disk alone.

3. **Page or ticket for every alert,** with the reason: a page means a person must act now.

4. **Name every alert by what users see** ("Checkout failing for 2% of users"), and give every page the name of the runbook phase 4 writes for it.

5. **Write the rules** in the monitoring query language recorded under **Tooling** in `01-inventory.md` (PromQL, Datadog, CloudWatch). With the tool unknown, write each rule as a plain condition and mark it **rule to fill in**; never invent a syntax.

6. **Existing alerts:** with an export of today's alerts, audit them as `/ops-alert-audit` does (actionable ratio, keep, tune, demote or delete); without one, list the alerts named in `01-inventory.md` and what replaces each.

7. **Never touch live systems.** Do not run any command against a live system, and never say a command, alert or runbook was tested or verified; you write them for people to apply.

8. **Write the artifact** to `.singularskills/ops/<project>/03-alerting.md` with sections **Burn-rate alerts** (a table: SLO, burn rate, windows, severity, threshold, budget consumed, runbook), **Symptom alerts**, **Rules**, **Existing alerts** and **Pages per shift** (from an export of past alerts or requests, otherwise `not measured`, beside a common rule of thumb, 2–3 actionable pages per 12-hour shift). When the file exists, read it first and keep what this request does not change.


## References

- `references/stacks/bun-react-ts.md` and `references/stacks/rust-gpui.md`: the shipped stack profiles

## Output

The alerting written to `.singularskills/ops/<project>/03-alerting.md`.

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"ops-alerting","workflow":"ops","phase":3,"project":"<project>","event":"finished","artifact":"03-alerting.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: ops-alerting
workflow: ops
phase: 3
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
