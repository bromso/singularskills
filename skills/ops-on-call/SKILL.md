---
name: ops-on-call
description: Set up on-call for a service — the rotation, primary and secondary, the handoff checklist, severity levels, incident roles, the escalation path, and load limits on pages per shift with recovery after a heavy one. Use when a team is starting on-call or its current rotation is burning people out. Not for a security incident response plan; see /security-incident-response.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: ops
  phase: 5
  artifact: 05-on-call.md
---

# On-call

Set up on-call for "$ARGUMENTS" so pages get answered and people stay well.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"ops-on-call","workflow":"ops","phase":5,"project":"<project>","event":"skipped","artifact":"05-on-call.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the system that is run; a service or a journey that belongs to a system with a folder goes in that folder. When the first word typed is not its name, use the only folder in `.singularskills/ops/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Part of a workflow.** This skill is phase 5 (On-call) of the Reliability Cycle workflow (`ops`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `ops` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"ops-on-call","workflow":"ops","phase":5,"project":"<project>","event":"started","artifact":"05-on-call.md","note":""}`.

Read `.singularskills/ops/<project>/03-alerting.md` for the pages and expected load and `.singularskills/ops/<project>/04-runbooks.md` for the runbooks, each when it exists.

**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: how many are in the rotation, in which time zones, and the hours to cover. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer.

**Files you leave.** When the user names a file for the result, write it there, without frontmatter, **Decisions** and **Open questions**; what that file already holds stays. Those stand in this skill's own file, which keeps what it already holds, or is created, and adds the line `This part stands in <path>`. In your reply the answer comes first. Last, in a few lines, stand what you took for granted, the files you wrote, scripts included, and, in a git repository, that git takes what lies in `.singularskills/`, unless it ignores that folder (in a workflow, say this once).

## Process

1. **The rotation:** who is in it (roles or teams), shift length, hours covered, primary and secondary, and how swaps work. Read the rota in the paging tool when the user gives it; names and phone numbers stay there; the file says where.

2. **The handoff checklist** at every shift change: what is muted and why, and until when; risky changes in flight; open incidents and their state; anything the next person should watch.

3. **Severity levels** (SEV1 to SEV3 or P1 to P3): each with a test a responder can apply ("users cannot check out"), who is paged, and how fast.

4. **Incident roles:** incident commander, operations and communications, who takes each by default (the primary on call is incident commander until someone else is), and when to hand over.

5. **Escalation:** from primary to secondary to the owning team's lead, with times; the security contact when it may be a breach (`/security-incident-response`); customer communication with `/support-incident-update`.

6. **Load limits:** the load only when `03-alerting.md` marks it as measured; the limit the team sets, for example 2–3 actionable pages per 12-hour shift (a common rule of thumb, `proposal`), what happens when a shift exceeds it (the alert gets reviewed), and recovery time after a heavy or overnight shift.

7. **Write the artifact** to `.singularskills/ops/<project>/05-on-call.md` with sections **Rotation**, **Handoff checklist**, **Severities**, **Roles**, **Escalation** and **Load limits**. When the file exists, read it first and keep what this request does not change.

## Output

The on-call setup written to `.singularskills/ops/<project>/05-on-call.md`. Present a summary to the user highlighting:
- The rotation and who is in it
- The handoff checklist
- The load limit and what happens when it is exceeded

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"ops-on-call","workflow":"ops","phase":5,"project":"<project>","event":"finished","artifact":"05-on-call.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: ops-on-call
workflow: ops
phase: 5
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
