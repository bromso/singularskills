---
name: sales-solution
description: Build the value case and proof plan for a deal — value tied to the buyer's own metrics and computed only from their numbers, what each stakeholder needs to see, and the fit gaps stated honestly. Use when discovery is done and the seller must show the buyer why this is worth it. Not for the team's general demo talking points; see /marketing-sales-enablement.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: sales
  phase: 3
  artifact: 03-solution.md
---

# Solution

Show the buyer in "$ARGUMENTS" why the solution is worth it, in their own numbers, and what each person needs to see.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"sales-solution","workflow":"sales","phase":3,"project":"<project>","event":"skipped","artifact":"03-solution.md","note":"reason not logged"}`.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

**Which deal.** Settle this before you append the `started` line. When the first word typed is not a deal's name (nothing was typed, or it begins the notes), take the deal from the request, the notes or this conversation; when they do not show it, ask, and list the folders in `.singularskills/sales/` except `playbook`. When `<project>` has no folder there but a similar name has, ask whether that one is meant. A name with no similar folder is a new deal: say so in your reply.

## Prerequisites

**Part of a workflow.** This skill is phase 3 (Solution) of the Deal Cycle workflow (`sales`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `sales` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"sales-solution","workflow":"sales","phase":3,"project":"<project>","event":"started","artifact":"03-solution.md","note":""}`.

Read `.singularskills/sales/<project>/02-discovery.md`, when it exists, for the pains, metrics, criteria and committee.

When one is missing, use what the user gives instead: call notes, mails, the buyer's own documents, a proposal written elsewhere. List what is still missing as unknown in the internal file; never fill it with a guess. With nothing from the buyer at all, ask once; if there is still nothing, write no file, append the `finished` line of **Record the run** with `"note":"nothing from the buyer; nothing written"`, say so and stop. When `02-discovery.md` was finished after a file you build on, read its **What changed** first: what the buyer said last counts, so recompute or leave out each figure, date or person that changed, and say in your reply which earlier file is out of date.

## Process

1. **Map pains to capabilities:** for each pain the buyer named, what in the product addresses it, and how well (fully, partly, not at all).

2. **Build the value case** from the metrics the buyer gave: the saving or return, computed with a script written to `.singularskills/sales/<project>/` and included beside the result, with every input and its source, and a range where an input is uncertain. Scripts read the user's files where they keep them and write results under `.singularskills/`; contact details (emails, phone numbers) never go into any file there. Without the buyer's numbers, a figure is an **illustration** and says so; never present it as the buyer's result.

3. **Plan the proof per stakeholder:** what each person in the committee needs to see or try (a demo of a workflow, a pilot, a reference customer, a security document), tied to their criteria.

4. **State the fit gaps honestly:** what the product does not do for this buyer, and the workaround or the answer, if any.

5. **Honest selling.** No false urgency, no fake scarcity, no misrepresentation of the product or a competitor, and no commitment (discount, term, date, feature) beyond the policy the user stated; anything beyond it is marked **for approval**, with who approves.

6. **Write the artifact** to `.singularskills/sales/<project>/03-solution.md` with sections **Pains to capabilities**, **Value case**, **Proof plan**, **Fit gaps**. If it already exists, first move it to `03-solution-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it.

## Output

The solution written to `.singularskills/sales/<project>/03-solution.md`. Present a summary to the user highlighting:
- The value case and whether it is computed or an illustration
- The proof each key stakeholder needs
- The fit gaps

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"sales-solution","workflow":"sales","phase":3,"project":"<project>","event":"finished","artifact":"03-solution.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: sales-solution
workflow: sales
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
