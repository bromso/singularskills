---
name: sales-call-prep
description: Prepare for one upcoming sales call, including the first discovery call — the goal, an agenda, who attends and what each cares about, open questions for the deal's unknowns, and the one next step to ask for. Use when a seller has a call coming up and wants to walk in prepared. Not for writing up a call that has happened; see /sales-discovery.
metadata:
  argument-hint: "[deal] [call]"
---

# Call prep

Prepare the call in "$ARGUMENTS".

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

**One deal at a time.** Every fact about a customer that you use is about this buyer. The seller's own price list, policy, product material, guides and customer profile may be used, without the names or facts of the customers behind them. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal; when the user gave you such a file, say so in the part of your reply that is for the user. Name a reference customer only when the user says that it may be named.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

When `$ARGUMENTS` or the request names a deal, use that name as `<deal>` whether or not its folder exists yet in `.singularskills/sales/`. When it has none but a similar name has, ask whether that one is meant. With no deal named, use a deal folder there (not `playbook`) only when what the user gave shows that it is this buyer's. When you cannot tell, ask which deal it is, and read none until you know. When no folder there is this buyer's, read none and continue. Read whichever of `01-qualify.md` to `05-close.md` exist for the deal.

## Process

**Text for the buyer never holds:** the discount limit, that something waits for approval or who approves it, or a discount or term discussed only on the seller's side (also when the sources do not show that the buyer raised it: ask the user); qualification, or doubts and guesses about the deal; what someone at the buyer said in confidence, or a judgement or complaint about a colleague (who decides, and who does what by when, may be said); another customer's facts; the names of internal files or skills, Decisions, Open questions or `<unknown>`.

**It never misleads the buyer about where they stand.** What the seller's side has not settled is called not agreed yet: the seller will come back on it, with a date only if the user gave one, and not why. If the seller has already said yes to it, the text says that this yes is not final. A no is said plainly when the buyer has heard it or the user says that it is the answer; otherwise tell the user that the buyer is owed that no, give the sentence with it, and leave the point out of the text: something refused is never called open or not agreed yet. What the product does not do is said plainly when the buyer asked for it or said that they need it.

1. **The goal:** the one thing this call must achieve (learn the decision process, meet the economic buyer, agree the close plan).

2. **Who attends:** each person, their role and what they care about, from the deal's artifacts or the user; anyone important who is not attending, and how to reach them.

3. **The agenda:** a short opening to confirm time and goals, then the buyer talking first.

4. **Questions** for the deal's unknowns, as `references/qualification.md` describes: open, one at a time, following up on the buyer's words, about their situation, problem, its impact and the cost of doing nothing, before any pitch. Take from `02-discovery.md` what changed since the last call, each promise that is `open` or `overdue` on either side, and each question the buyer asked that has no answer. For a first discovery call, cover the MEDDPICC elements that are unknown.

5. **The next step to ask for,** specific and dated.

6. **Honest selling.** No false urgency, no fake scarcity, no misrepresentation of the product or a competitor, and no commitment (discount, term, date, feature) beyond the policy the user stated; anything beyond it is marked **for approval**, with who approves, in the internal file or in the part for the user, never in text for the buyer.

## Output

In chat, in two parts:

1. **For you**, first: what changed, promises open or overdue and unanswered questions, then the goal, attendees, questions, the next step to ask for, and anything else you have to tell the user. Leave out what is empty.
2. **Agenda to send**, last: the agenda alone, the only part that leaves the house, with nothing after it.

This skill writes no file; after the call, `/sales-discovery` brings the deal's record up to date from the notes.
