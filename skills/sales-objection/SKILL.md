---
name: sales-objection
description: Draft a response to one objection in one live deal — questions that find what lies behind it before assuming, and an answer grounded in the deal's facts — never deceptive or pressuring. Use when a buyer has raised a concern in a deal and the seller needs to respond well. Not for the team's objection-handling guide; see /marketing-sales-enablement.
metadata:
  argument-hint: "[deal] <objection>"
---

# Objection

Help the seller respond to the objection in "$ARGUMENTS".

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

**One deal at a time.** Every fact about a customer that you use is about this buyer. The seller's own price list, policy, product material, guides and customer profile may be used, without the names or facts of the customers behind them. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal; when the user gave you such a file, say so in the part of your reply that is for the user. Name a reference customer only when the user says that it may be named.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

The objection, in the buyer's words if possible, and the context. When `$ARGUMENTS` or the request names a deal, use that name as `<deal>` whether or not its folder exists yet in `.singularskills/sales/`. When it has none but a similar name has, ask whether that one is meant. With no deal named, use a deal folder there (not `playbook`) only when what the user gave shows that it is this buyer's. When you cannot tell, ask which deal it is, and read none until you know. When no folder there is this buyer's, read none and continue. Read the team's objection guide in the seller's own marketing project in `.singularskills/marketing/*/` (marketing projects are named after the seller's product or company, not the buyer: with exactly one folder there, use it; with several, ask once which is the seller's) when it exists.

## Process

**Text for the buyer never holds:** the discount limit, that something waits for approval or who approves it, or a discount or term discussed only on the seller's side (also when the sources do not show that the buyer raised it: ask the user); qualification, or doubts and guesses about the deal; what someone at the buyer said in confidence, or a judgement or complaint about a colleague (who decides, and who does what by when, may be said); another customer's facts; the names of internal files or skills, Decisions, Open questions or `<unknown>`.

**It never misleads the buyer about where they stand.** What the seller's side has not settled is called not agreed yet: the seller will come back on it, with a date only if the user gave one, and not why. If the seller has already said yes to it, the text says that this yes is not final. A no is said plainly when the buyer has heard it or the user says that it is the answer; otherwise tell the user that the buyer is owed that no, give the sentence with it, and leave the point out of the text: something refused is never called open or not agreed yet. What the product does not do is said plainly when the buyer asked for it or said that they need it.

**The newest statement counts.** Before you use a number, a date, a person or a scope, look for it in every source you have, also in what is said in passing in a call or a mail. Where sources differ, the buyer's newest statement counts for their side, and the user's newest for the seller's. Use it without asking about it again, and say in your reply which older one it replaces. What was said in confidence does not count here: use the last one said openly, and tell the user first in your reply.

1. **Do not assume what it means.** The same words ("too expensive", "we'll keep using spreadsheets", "not now") can mean different things. Write two or three possible concerns behind it, each marked **possible**, not known.

2. **Questions to ask first:** open questions that let the buyer say what lies behind it ("what would have to be true for this to be worth it?", "what's working well about the spreadsheets today?"), one at a time.

3. **A response for each likely concern,** grounded in the deal's facts (the buyer's own pains and metrics from the deal's artifacts) and in what the product really does. If the objection is right (the product does not fit), say so and suggest the honest next step.

4. **Honest selling.** No false urgency, no fake scarcity, no misrepresentation of the product or a competitor, and no commitment (discount, term, date, feature) beyond the policy the user stated; anything beyond it is marked **for approval**, with who approves, in the internal file or in the part for the user, never in text for the buyer.

## Output

In chat, in two parts:

1. **For you**, first: the possible concerns, what the policy allows, what needs approval and who approves, and anything else you have to tell the user. Leave out what is empty.
2. **To say**, last: the questions to ask first and the answers, in words the seller can use with the buyer, with nothing after it.

This skill writes no file.
