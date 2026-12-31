---
name: sales-close-plan
description: Plan how a deal closes — a mutual action plan worked back from the buyer's go-live date with an owner on each side for every step, legal, security and procurement in parallel, the risks to the date, and a give-get list for negotiation within policy. Use when a proposal is out and the seller needs the steps to signature agreed. Not for legal negotiation strategy; see /legal-negotiation-prep.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: sales
  phase: 5
  artifact: 05-close.md
---

# Close plan

Plan, with the buyer, the steps from proposal to go-live for "$ARGUMENTS", as `references/qualification.md` describes.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"sales-close-plan","workflow":"sales","phase":5,"project":"<project>","event":"skipped","artifact":"05-close.md","note":"reason not logged"}`.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

**Which deal.** Settle this before you append the `started` line. When the first word typed is not a deal's name (nothing was typed, or it begins the notes), take the deal from the request, the notes or this conversation; when they do not show it, ask, and list the folders in `.singularskills/sales/` except `playbook`. When `<project>` has no folder there but a similar name has, ask whether that one is meant. A name with no similar folder is a new deal: say so in your reply.

**One deal at a time.** Every fact about a customer that you use is about this buyer. The seller's own price list, policy, product material, guides and customer profile may be used, without the names or facts of the customers behind them. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal; when the user gave you such a file, say so in the part of your reply that is for the user. Name a reference customer only when the user says that it may be named.

## Prerequisites

**Part of a workflow.** This skill is phase 5 (Close plan) of the Deal Cycle workflow (`sales`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `sales` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"sales-close-plan","workflow":"sales","phase":5,"project":"<project>","event":"started","artifact":"05-close.md","note":""}`.

Read `.singularskills/sales/<project>/04-proposal.md` for the options, price and next steps and `.singularskills/sales/<project>/02-discovery.md` for the decision process and committee, when they exist.

When one is missing, use what the user gives instead: call notes, mails, the buyer's own documents, a proposal written elsewhere. List what is still missing as unknown in the internal file; never fill it with a guess. With neither a proposal nor anything from the buyer, ask once; if there is still nothing, write no file, append the `finished` line of **Record the run** with `"artifact":null` and `"note":"no proposal and nothing from the buyer; nothing written"`, say so and stop. When `02-discovery.md` was finished after a file you build on, read its **What changed** first: what the buyer said last counts, so recompute or leave out each figure, date or person that changed, and say in your reply which earlier file is out of date.

## Process

**Text for the buyer never holds:** the discount limit, that something waits for approval or who approves it, or a discount or term discussed only on the seller's side (also when the sources do not show that the buyer raised it: ask the user); qualification, or doubts and guesses about the deal; what someone at the buyer said in confidence, or a judgement or complaint about a colleague (who decides, and who does what by when, may be said); another customer's facts; the names of internal files or skills, Decisions, Open questions or `<unknown>`.

**It never misleads the buyer about where they stand.** What the seller's side has not settled is called not agreed yet: the seller will come back on it, with a date only if the user gave one, and not why. If the seller has already said yes to it, the text says that this yes is not final. A no is said plainly when the buyer has heard it or the user says that it is the answer; otherwise tell the user that the buyer is owed that no, give the sentence with it, and leave the point out of the text: something refused is never called open or not agreed yet. What the product does not do is said plainly when the buyer asked for it or said that they need it.

**The newest statement counts.** Before you use a number, a date, a person or a scope, look for it in every source you have, also in what is said in passing in a call or a mail. Where sources differ, the buyer's newest statement counts for their side, and the user's newest for the seller's. Use it without asking about it again, and say in your reply which older one it replaces. What was said in confidence does not count here: use the last one said openly, and tell the user first in your reply.

1. **Start from the buyer's go-live date** (the date they need the outcome), not the seller's quarter. If the buyer has not given one, it is **unknown** and the first step is to agree it.

2. **Work back to today:** every step to signature and go-live (decision meeting, security review, legal review, procurement, signature, kickoff), each with an owner on the buyer's side, an owner on the seller's side, and a date.

3. **Run the paper process in parallel:** legal, security and procurement start as soon as the buyer is likely to proceed, not after the commercial decision. Link `/legal-contract-review` for the contract.

4. **Name the risks to the date:** a missing economic buyer, a champion who is only identified, an unknown step, and what to do about each.

5. **The give-get list:** what the seller may give in negotiation (within the policy from `04-proposal.md` or from the user) and what it asks for in return; anything beyond policy is marked **for approval** in `05-close.md`. Link `/legal-negotiation-prep` for the legal side.

6. **Agree it with the buyer:** the plan is a draft until the buyer has seen and accepted it; say so, and mark which steps the buyer has confirmed. A date worked back from go-live that the buyer has not agreed is "proposed <date>"; "to agree" stands only where there is nothing to work back from.

7. **Honest selling.** No false urgency, no fake scarcity, no misrepresentation of the product or a competitor, and no commitment (discount, term, date, feature) beyond the policy the user stated; anything beyond it is marked **for approval**, with who approves, in the internal file or in the part for the user, never in text for the buyer.

8. **Write the buyer's file** to `.singularskills/sales/<project>/action-plan-for-buyer.md`, without frontmatter: the go-live date, the table (step, buyer owner, seller owner, date, confirmed) and the paper process. A person at the buyer who has not taken part yet stands by role. If it already exists, first move it to `action-plan-for-buyer-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it. When the user names the file, write the buyer's text there and only there, keep an earlier version of it in the same way, and give that name in the internal file.

9. **Write the artifact** to `.singularskills/sales/<project>/05-close.md` with sections **Go-live date**, **Mutual action plan** (a table: step, buyer owner, seller owner, date, confirmed), **Paper process**, **Our own steps** (a table of approvals and reviews on the seller's side, with owner and date), **Risks** and **Give-get**. Its first line under the frontmatter is "Internal. Do not send; send `action-plan-for-buyer.md`." The steps and dates in the plan are the same as in the buyer's file. If it already exists, first move it to `05-close-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it.

10. **Read the buyer's file once more as the buyer would,** and remove anything internal that slipped in.

## Output

The plan to send, `.singularskills/sales/<project>/action-plan-for-buyer.md`, and the internal file, `.singularskills/sales/<project>/05-close.md`. Say which one to send and that the other stays inside. Present a summary to the user highlighting:
- The go-live date and whether the buyer confirmed it
- The steps on the critical path
- The biggest risk to the date

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"sales-close-plan","workflow":"sales","phase":5,"project":"<project>","event":"finished","artifact":"05-close.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: sales-close-plan
workflow: sales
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
