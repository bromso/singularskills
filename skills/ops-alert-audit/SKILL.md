---
name: ops-alert-audit
description: Audit a service's alerts from an export — firings and actionable ratio per alert over the period, computed — and decide for each whether to keep, tune, demote to a ticket or delete, flagging pages with no runbook and pages per shift over the target. Use when on-call is noisy and the team wants fewer, better alerts. Not for designing alerting from scratch; see /ops-alerting.
metadata:
  argument-hint: "<alerts file> [project]"
---

# Alert audit

Find out which alerts in "$ARGUMENTS" earn their place, as `references/slos-and-alerting.md` describes.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

The export: one row per alert firing with the alert name, the time it fired, whether it was acknowledged, and what action was taken (or none), over a period of about 90 days if available.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the system that is run; a service or a journey that belongs to a system with a folder goes in that folder. When the first word typed is not its name, use the only folder in `.singularskills/ops/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

Read `.singularskills/ops/<project>/04-runbooks.md` and `05-on-call.md` when they exist.

Append this line to `.singularskills/log.jsonl` before you write the audit (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"ops-alert-audit","workflow":"ops","phase":null,"project":"<project>","event":"started","artifact":"alerts/<date>-<slug>.md","note":""}`, where `<date>` is the last day of the export as `YYYY-MM-DD` and `<slug>` is two to four words naming the topic, never a person.

## Process

1. **Compute per alert** with a script written to `.singularskills/ops/<project>/` and included beside the result: firings, the share that led to an action (the actionable ratio), firings outside working hours, and time to acknowledge. Scripts read the user's files where they keep them and write results under `.singularskills/`.

2. **Compute the load:** pages per on-call shift, against the target of no more than 2–3 actionable pages per 12-hour shift (`target`).

3. **Decide each alert:**
   - **keep** — actionable ratio of 80% or more, and it pages for a user-facing symptom
   - **tune** — real but noisy: change the threshold, the window or move it to a burn-rate alert
   - **demote** — never urgent: make it a ticket
   - **delete** — not acted on in the period
   with the reason and the numbers behind it.

4. **Flag pages with no runbook,** and alerts named by a resource ("CPU high") instead of what users see.

5. **Write the audit** to `.singularskills/ops/<project>/alerts/<date>-<slug>.md` with sections **Period**, **Per alert** (a table: alert, firings, actionable ratio, after hours, decision, reason), **Load**, **Missing runbooks** and **Changes**. When the file exists, read it first and keep what this request does not change.

## Output

The audit written to `.singularskills/ops/<project>/alerts/<date>-<slug>.md`. Present the pages per shift against the target, then the alerts to delete or demote.

After you have written the audit, append the `started` line of Prerequisites to `.singularskills/log.jsonl` with `"event":"finished"`: `{"ts":"<ISO timestamp>","skill":"ops-alert-audit","workflow":"ops","phase":null,"project":"<project>","event":"finished","artifact":"alerts/<date>-<slug>.md","note":""}`.

The audit opens with this frontmatter (`agent` is the agent you run in, or `unknown`; this utility has no gate, so `phase` is `null` and `gate` is `none`):

```yaml
---
skill: ops-alert-audit
workflow: ops
phase: null
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: none
---
```

The audit ends with `## Decisions` and `## Open questions`, in this shape:

```markdown
## Decisions
- <what was chosen> — <why> — <what was rejected>

## Open questions
- <what a reviewer must settle>
```
