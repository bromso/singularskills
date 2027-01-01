---
name: ops-slos
description: Define SLOs for a service — an SLI per critical user journey as good events over valid events, a target and window, the error budget computed, and an error budget policy for what each level of consumption triggers. Use when a team needs to decide how reliable a service must be and what happens when it is not. Not for customer support response targets; see /support-service-levels.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: ops
  phase: 2
  artifact: 02-slos.md
---

# SLOs

Decide how reliable each critical journey of "$ARGUMENTS" must be, and what the team does when it is not, as `references/slos-and-alerting.md` describes.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"ops-slos","workflow":"ops","phase":2,"project":"<project>","event":"skipped","artifact":"02-slos.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the system that is run; a service or a journey that belongs to a system with a folder goes in that folder. When the first word typed is not its name, use the only folder in `.singularskills/ops/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Part of a workflow.** This skill is phase 2 (SLOs) of the Reliability Cycle workflow (`ops`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `ops` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"ops-slos","workflow":"ops","phase":2,"project":"<project>","event":"started","artifact":"02-slos.md","note":""}`.

Read `.singularskills/ops/<project>/01-inventory.md`, when it exists, for the services, tiers and critical journeys.

**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: what users do that must work, and past request counts. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer.

**Files you leave.** When the user names a file for the result, write it there, without frontmatter, **Decisions** and **Open questions**; what that file already holds stays. Those stand in this skill's own file, which keeps what it already holds, or is created, and adds the line `This part stands in <path>`. In your reply the answer comes first. Last, in a few lines, stand what you took for granted, the files you wrote, scripts included, and, in a git repository, that git takes what lies in `.singularskills/`, unless it ignores that folder (in a workflow, say this once).

## Process

1. **Pick the journeys:** the critical user journeys of the tier 1 and tier 2 services in `01-inventory.md`.

2. **Define an SLI per journey** as **good events ÷ valid events**: availability, latency as the share answered within a threshold, correctness or freshness, whichever users notice. Say exactly which events count as valid (excluding health checks and bots) and where the data comes from.

3. **Set the SLO:** the target and the window (a rolling 28 or 30 days unless the business needs calendar months), each labelled `target`. Use the targets a contract or a tool already holds. Set the target where users would start to notice failures; raise it above what the service already achieves only if the team can afford the work. With past data, compute current attainment and say so.

4. **Compute the error budget** with a script written to `.singularskills/ops/<project>/` and included beside the result: 1 − target, in time over the window and in failed requests per thousand. Scripts read the user's files where they keep them and write results under `.singularskills/`. A script writes only its own result file, never one the user asked for, and holds no name or initials.

5. **Write the error budget policy:** what each level of budget consumption triggers (for example normal releases under 50%, a reliability check from 50% to 100%, and a freeze on all changes except fixes of the highest severity and security fixes once the budget is spent), who decides exceptions, and how disputes are settled. Mark it a **draft** until the user records who agreed it (service owners, product owner, on-call).

6. **Write the artifact** to `.singularskills/ops/<project>/02-slos.md` with sections **SLIs**, **SLOs**, **Error budgets**, **Error budget policy** (with its status, draft or agreed, and who agreed) and **Current attainment** (`computed` or `not measured`). When the file exists, read it first and keep what this request does not change. An agreed policy keeps who agreed it and when; a change to it is a draft beside it until somebody agrees.

## Output

The SLOs written to `.singularskills/ops/<project>/02-slos.md`. Present a summary to the user highlighting:
- Each SLO and its error budget in minutes
- What the policy freezes and when
- Who still has to agree the policy

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"ops-slos","workflow":"ops","phase":2,"project":"<project>","event":"finished","artifact":"02-slos.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: ops-slos
workflow: ops
phase: 2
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
