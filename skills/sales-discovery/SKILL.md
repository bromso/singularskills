---
name: sales-discovery
description: Write up a call or mail in a deal from the seller's notes, a transcript or the thread — the buyer's needs in their own words, their numbers, how they decide, who wants what, what each side promised and what changed. Use when a seller has had a call or a mail from a buyer and wants the deal's record brought up to date. Not for researching buyers in general; see /marketing-customer-research.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: sales
  phase: 2
  artifact: 02-discovery.md
---

# Discovery

Keep the record of the deal in "$ARGUMENTS": what the buyer actually said, call by call, what each side promised and what changed.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"sales-discovery","workflow":"sales","phase":2,"project":"<project>","event":"skipped","artifact":"02-discovery.md","note":"reason not logged"}`.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

**Which deal.** Settle this before you append the `started` line. When the first word typed is not a deal's name (nothing was typed, or it begins the notes), take the deal from the request, the notes or this conversation; when they do not show it, ask, and list the folders in `.singularskills/sales/` except `playbook`. When `<project>` has no folder there but a similar name has, ask whether that one is meant. A name with no similar folder is a new deal: say so in your reply.

**One deal at a time.** Every fact about a customer that you use is about this buyer. The seller's own price list, policy, product material, guides and customer profile may be used, without the names or facts of the customers behind them. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal; when the user gave you such a file, say so in the part of your reply that is for the user. Name a reference customer only when the user says that it may be named.

## Prerequisites

**Part of a workflow.** This skill is phase 2 (Discovery) of the Deal Cycle workflow (`sales`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `sales` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"sales-discovery","workflow":"sales","phase":2,"project":"<project>","event":"started","artifact":"02-discovery.md","note":""}`.

Read `.singularskills/sales/<project>/01-qualify.md`, when it exists, for the qualification and its unknowns.

## Process

1. **Get the record of the contact:** notes, a transcript or mails from a call or a thread that has happened, from the user. Ask once if none was given. Take several oldest first, each with a dated section of its own. **With nothing, write nothing:** say that this skill records a call or a mail that has happened, and to plan a call with `/sales-call-prep`, append the `finished` line of **Record the run** to `.singularskills/log.jsonl` with `"artifact":null` and `"note":"no call record; nothing written"`, so the run is not left open, then stop. The record is never written from guesses.

2. **When `02-discovery.md` already exists,** read it in full. Before you write the new one, first move it to `02-discovery-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it.
   - **Compare every statement with the earlier picture,** also what is said in passing: a date, a number, a person, a wish. The buyer's newest statement counts. The old one stays under **What changed**, with both dates and who said each.
   - **Carry over from the previous file** every call's dated section, every line under **What changed**, every promise and every mark **in confidence**. Only the overall picture is rewritten.
   - When the previous file has no **Promises** or **What changed** (an older version wrote it), read it and its dated copies once, enter the promises and next steps they hold with their dates, and say in your reply that earlier promises may be missing.

3. **The buyer's pains,** in their words: quote them, with who said it. Do not paraphrase a pain into something the buyer did not say.

4. **Metrics they gave:** numbers the buyer stated (hours, costs, volumes, targets), with who gave them; these feed the value case in phase 3.

5. **Decision criteria and process,** as stated: what they will judge on, the steps, the people and the dates. When two people at the buyer want different things, say who wants what.

6. **Label each fact.** What the notes record the buyer as saying is **known**, with the notes and their date as the source. What the seller or the CRM believes, without saying that the buyer said it, is **assumed**, with why. What nobody said is **unknown**. Where a transcript's speaker label does not fit what is said, say who it probably is and mark it **assumed**.

7. **The buying committee:** each person mentioned, their role, what they care about, their stance, and **identified** or **engaged**. Name contacts only as the user supplied them, with their role; no personal details beyond what the deal needs. What a person asked not to pass on, or a judgement or complaint about a colleague, is marked **in confidence**, in as few words as the deal needs; roles, tasks and dates are not.

8. **Promises:** a table with what was promised, which side and who, by when, its state (`open`, `kept`, `overdue` or `dropped`) and where it was said. A promise that nobody mentions again stays `open`, or `overdue` once its date has passed; it is never removed. A request the seller's side has already refused is shown as refused, with who said so, not as waiting.

9. **Gaps for the next call:** each question the buyer asked that has no answer, since when, and who must answer; then the MEDDPICC elements still unknown, as open questions to ask, one at a time, following up on the buyer's words, as `references/qualification.md` describes.

10. **Write the artifact** to `.singularskills/sales/<project>/02-discovery.md` with sections **What changed**, **Promises**, **Calls** (date, attendees, what was said), **Pains**, **Metrics**, **Decision criteria and process**, **Buying committee** and **Gaps**.

## Output

The record written to `.singularskills/sales/<project>/02-discovery.md`, or, with nothing to record, nothing written and the reason. Present a summary to the user highlighting:
- What changed since the last contact, and which of `03-solution.md`, `04-proposal.md` and `05-close.md` exist and rest on it
- What is overdue, on each side, and the buyer's questions without an answer
- The buyer's top pain, in their words, and the metrics they gave
- The gaps to close on the next call

When the record holds something in confidence, say once that everyone who can open the repository can read it, unless the team keeps the folder out of git.

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"sales-discovery","workflow":"sales","phase":2,"project":"<project>","event":"finished","artifact":"02-discovery.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: sales-discovery
workflow: sales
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
