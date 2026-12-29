---
name: sales-proposal
description: Draft the proposal for a deal — the buyer's situation, scope, outcomes tied to their metrics, two or three options priced from the seller's policy, assumptions, terms to confirm with legal, and next steps — with anything beyond policy marked for approval. Use when the buyer has asked for a proposal or pricing. Not for setting list prices or packaging; see /marketing-pricing-strategy.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: sales
  phase: 4
  artifact: 04-proposal.md
---

# Proposal

Draft the proposal for "$ARGUMENTS": the buyer's situation, what they get, what it costs, and what happens next. It becomes two files: a clean one to send to the buyer, and an internal one with the policy, the approvals and the open questions.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"sales-proposal","workflow":"sales","phase":4,"project":"<project>","event":"skipped","artifact":"04-proposal.md","note":"reason not logged"}`.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Part of a workflow.** This skill is phase 4 (Proposal) of the Deal Cycle workflow (`sales`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `sales` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own, behind its gate.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Run this skill's gate before writing: `sh <this skill's folder>/scripts/gate.sh <project> <project root>`, where `<project root>` is the folder that contains `.singularskills/` (use `.` when you are already there). If it exits non-zero, stop and tell the user what it printed, unless `--skip-checks` was given (see Arguments). On a refusal, before you stop, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"sales-proposal","workflow":"sales","phase":4,"project":"<project>","event":"refused","artifact":"04-proposal.md","note":"<what the gate printed>"}`. Once the gate has passed, or under `--skip-checks` once you have appended the `skipped` line, append this line before you start work: `{"ts":"<ISO timestamp>","skill":"sales-proposal","workflow":"sales","phase":4,"project":"<project>","event":"started","artifact":"04-proposal.md","note":""}`.

Read `.singularskills/sales/<project>/02-discovery.md` for the buyer's situation and `.singularskills/sales/<project>/03-solution.md` for the value case and fit.

## Process

1. **Get the pricing policy:** list prices, the discount the seller may give without approval, who approves more, and standard terms. Ask once if not given; read the seller's own marketing project in `.singularskills/marketing/*/` (marketing projects are named after the seller's product or company, not the buyer: with exactly one folder there, use it; with several, ask once which is the seller's) for pricing work when it exists. Never invent a price.

2. **Open with the buyer's situation,** in their words from `02-discovery.md`, so the buyer recognises their problem.

3. **Scope and outcomes:** what is included, what is not, and the outcomes tied to the buyer's metrics, using the value case from `03-solution.md` with its label (computed or illustration).

4. **Options:** two or three where useful (for example, a smaller start and the full scope), each priced from the policy. A discount or term the buyer asked for beyond the policy is not offered: the internal file marks it **for approval**, with who approves, and the buyer's file shows the price within policy without mentioning the request, the limit or the approval.

5. **Assumptions and terms:** what the price assumes, and terms to confirm with legal (`/legal-contract-review` for the contract itself).

6. **Next steps** with dates, which become the start of the close plan.

7. **Honest selling.** No false urgency, no fake scarcity, no misrepresentation of the product or a competitor, and no commitment (discount, term, date, feature) beyond the policy the user stated; anything beyond it is marked **for approval** in the internal file, with who approves.

8. **Write the buyer's file** to `.singularskills/sales/<project>/proposal-for-buyer.md`: the situation, scope, outcomes, options with prices, assumptions, terms and next steps, ready to send, without frontmatter. If the file exists, first rename it to `proposal-for-buyer-<date>.md`, where `<date>` is today as `YYYY-MM-DD` (add `-2`, `-3` when that name is taken): it may already have been sent.
   - It never holds the discount limit, a note about approval or who approves, a request that was turned down, internal qualification or doubts about the deal, the names of internal files or skills, Decisions, Open questions or `<unknown>`.
   - Where a fact is missing, leave the sentence out and list the gap in the internal file. If the gap makes the proposal unfit to send (no price, no scope), say so in your reply.

9. **Write the artifact** to `.singularskills/sales/<project>/04-proposal.md`, the internal file, with the options and their price against the policy, the assumptions, the next steps and the approvals. Its first line under the frontmatter is "Internal. Do not send; send `proposal-for-buyer.md`." Its sections:
   - **Options:** a table with each option, what it includes, its price, and its position against the policy;
   - **Assumptions**, with the source of each and what is still a guess;
   - **Next steps**, with dates and an owner on each side;
   - **For approval:** anything beyond policy, who approves, and what the buyer asked for;
   - **Terms to confirm with legal:** each term, and what is unclear. The buyer's file states only terms the policy or legal has settled.

10. **Read the buyer's file once more as the buyer would,** and remove anything internal that slipped in. The prices and next steps are the same in both files.

## Output

The proposal to send, `.singularskills/sales/<project>/proposal-for-buyer.md`, and the internal file, `.singularskills/sales/<project>/04-proposal.md`. Say which one to send and that the other stays inside. Present a summary to the user highlighting:
- The options and their prices
- Anything marked for approval, and who approves; terms still to confirm with legal
- The next steps proposed to the buyer

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"sales-proposal","workflow":"sales","phase":4,"project":"<project>","event":"finished","artifact":"04-proposal.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `passed` when the gate ran clean and `skipped` under `--skip-checks`):

```yaml
---
skill: sales-proposal
workflow: sales
phase: 4
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: <passed|skipped>
---
```

End the artifact with `## Decisions` and `## Open questions`, in this shape:

```markdown
## Decisions
- <what was chosen> — <why> — <what was rejected>

## Open questions
- <what the next phase or a reviewer must settle>
```
