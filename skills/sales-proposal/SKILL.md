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

**Which deal.** Settle this before you append the `started` line. When the first word typed is not a deal's name (nothing was typed, or it begins the notes), take the deal from the request, the notes or this conversation; when they do not show it, ask, and list the folders in `.singularskills/sales/` except `playbook`. When `<project>` has no folder there but a similar name has, ask whether that one is meant. A name with no similar folder is a new deal: say so in your reply.

**One deal at a time.** Every fact about a customer that you use is about this buyer. The seller's own price list, policy, product material, guides and customer profile may be used, without the names or facts of the customers behind them. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal; when the user gave you such a file, say so in the part of your reply that is for the user. Name a reference customer only when the user says that it may be named.

## Prerequisites

**Part of a workflow.** This skill is phase 4 (Proposal) of the Deal Cycle workflow (`sales`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `sales` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"sales-proposal","workflow":"sales","phase":4,"project":"<project>","event":"started","artifact":"04-proposal.md","note":""}`.

Read `.singularskills/sales/<project>/02-discovery.md` for the buyer's situation and `.singularskills/sales/<project>/03-solution.md` for the value case and fit, when they exist.

When one is missing, use what the user gives instead: call notes, mails, the buyer's own documents, a proposal written elsewhere. List what is still missing as unknown in the internal file; never fill it with a guess. With nothing from the buyer at all, ask once; if there is still nothing, write no file, append the `finished` line of **Record the run** with `"artifact":null` and `"note":"nothing from the buyer; nothing written"`, say so and stop. When `02-discovery.md` was finished after a file you build on, read its **What changed** first: what the buyer said last counts, so recompute or leave out each figure, date or person that changed, and say in your reply which earlier file is out of date.

## Process

**Text for the buyer never holds:** the discount limit, that something waits for approval or who approves it, or a discount or term discussed only on the seller's side (also when the sources do not show that the buyer raised it: ask the user); qualification, or doubts and guesses about the deal; what someone at the buyer said in confidence, or a judgement or complaint about a colleague (who decides, and who does what by when, may be said); another customer's facts; the names of internal files or skills, Decisions, Open questions or `<unknown>`.

**It never misleads the buyer about where they stand.** What the seller's side has not settled is called not agreed yet: the seller will come back on it, with a date only if the user gave one, and not why. If the seller has already said yes to it, the text says that this yes is not final. A no is said plainly when the buyer has heard it or the user says that it is the answer; otherwise tell the user that the buyer is owed that no, give the sentence with it, and leave the point out of the text: something refused is never called open or not agreed yet. What the product does not do is said plainly when the buyer asked for it or said that they need it.

**The newest statement counts.** Before you use a number, a date, a person or a scope, look for it in every source you have, also in what is said in passing in a call or a mail. Where sources differ, the buyer's newest statement counts for their side, and the user's newest for the seller's. Use it without asking about it again, and say in your reply which older one it replaces. What was said in confidence does not count here: use the last one said openly, and tell the user first in your reply.

1. **Get the pricing policy:** list prices, the discount the seller may give without approval, who approves more, and standard terms. Ask once if not given; read the seller's own marketing project in `.singularskills/marketing/*/` (marketing projects are named after the seller's product or company, not the buyer: with exactly one folder there, use it; with several, ask once which is the seller's) for pricing work when it exists; a price marked `proposal` there is not a list price until the user confirms it. Never invent a price.

2. **Open with the buyer's situation,** in their words, so the buyer recognises their problem. Quote the buyer without naming who said it.

3. **Scope and outcomes:** what is included, what is not, and the outcomes tied to the buyer's metrics, using the value case from `03-solution.md`, when there is one, with its label (computed or illustration).

4. **Options:** two or three where useful (for example, a smaller start and the full scope), each priced from the policy. A discount or term the buyer asked for beyond the policy is not offered: the internal file marks it **for approval**, with who approves; the buyer's file states the price and the terms that apply. When the buyer asked for or was told something else, one neutral sentence says that these terms apply instead. Use the list price, or the discount that the user names or that the buyer has been offered within policy. Never use the largest discount in the policy on your own; when the price does use it, say so in your reply.

5. **Assumptions and terms:** what the price assumes, and terms to confirm with legal (`/legal-contract-review` for the contract itself).

6. **Next steps** with dates, which become the start of the close plan.

7. **Honest selling.** No false urgency, no fake scarcity, no misrepresentation of the product or a competitor, and no commitment (discount, term, date, feature) beyond the policy the user stated; anything beyond it is marked **for approval**, with who approves, in the internal file or in the part for the user, never in text for the buyer.

8. **Write the buyer's file** to `.singularskills/sales/<project>/proposal-for-buyer.md`: the situation, scope, outcomes, options with prices, assumptions, terms and next steps, ready to send, without frontmatter. If it already exists, first move it to `proposal-for-buyer-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it.
   - It follows the two rules on text for the buyer at the top of this process. When the user names the file, write the buyer's text there and only there, keep an earlier version of it in the same way, and give that name in the internal file.
   - Where a fact is missing, leave the sentence out and list the gap in the internal file. If the buyer asked about it, say that the seller will come back on it. If the gap makes the proposal unfit to send (no price, no scope), say so in your reply.

9. **Write the artifact** to `.singularskills/sales/<project>/04-proposal.md`, the internal file, with the options and their price against the policy, the assumptions, the next steps and the approvals. If it already exists, first move it to `04-proposal-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it. Its first line under the frontmatter is "Internal. Do not send; send `proposal-for-buyer.md`." Its sections:
   - **Options:** a table with each option, what it includes, its price with the quantity behind each price (the source and its date), and its position against the policy;
   - **Assumptions**, with the source of each and what is still a guess;
   - **Next steps**, with dates and an owner on each side;
   - **For approval:** anything beyond policy, who approves, and what the buyer asked for. A request the seller's side has already refused is shown as refused, with who said so, not as waiting.
   - **Terms to confirm with legal:** each term, and what is unclear. The buyer's file states only terms the policy or legal has settled.

10. **Read the buyer's file once more as the buyer would,** and remove anything internal that slipped in, comments, tracked changes and hidden sheets included. Take out every request to confirm something that is already settled: the file states it as a fact, and a doubt of yours goes in the reply to the user. What is really open stays, as an assumption or a question to the buyer. The prices and next steps are the same in both files.

## Output

The proposal to send, `.singularskills/sales/<project>/proposal-for-buyer.md`, and the internal file, `.singularskills/sales/<project>/04-proposal.md`. Say which one to send and that the other stays inside. Present a summary to the user highlighting:
- The options and their prices
- **What must be settled before it goes out:** each approval, open question of the buyer's, term for legal and missing document, with who alone can settle it or what must be supplied
- The next steps proposed to the buyer

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"sales-proposal","workflow":"sales","phase":4,"project":"<project>","event":"finished","artifact":"04-proposal.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: sales-proposal
workflow: sales
phase: 4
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
