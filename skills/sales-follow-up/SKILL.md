---
name: sales-follow-up
description: Draft the follow-up email after a sales call from the seller's notes — what the seller heard, in the buyer's words, what was agreed, and the next step with a date — promising nothing the notes and policy do not support. Use when a seller has just finished a call and needs to send a recap. Not for a cold first email to a new prospect; see /marketing-cold-email.
metadata:
  argument-hint: "[deal] <notes>"
---

# Follow-up

Draft the follow-up for the call in "$ARGUMENTS".

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

**One deal at a time.** Every fact about a customer that you use is about this buyer. The seller's own price list, policy, product material, guides and customer profile may be used, without the names or facts of the customers behind them. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal; when the user gave you such a file, say so in the part of your reply that is for the user. Name a reference customer only when the user says that it may be named.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

The call notes, pasted or as a file. When `$ARGUMENTS` or the request names a deal, use that name as `<deal>` whether or not its folder exists yet in `.singularskills/sales/`. When it has none but a similar name has, ask whether that one is meant. With no deal named, use a deal folder there (not `playbook`) only when what the user gave shows that it is this buyer's. When you cannot tell, ask which deal it is, and read none until you know. When no folder there is this buyer's, read none and continue.

## Process

**Text for the buyer never holds:** the discount limit, that something waits for approval or who approves it, or a discount or term discussed only on the seller's side (also when the sources do not show that the buyer raised it: ask the user); qualification, or doubts and guesses about the deal; what someone at the buyer said in confidence, or a judgement or complaint about a colleague (who decides, and who does what by when, may be said); another customer's facts; the names of internal files or skills, Decisions, Open questions or `<unknown>`.

**It never misleads the buyer about where they stand.** What the seller's side has not settled is called not agreed yet: the seller will come back on it, with a date only if the user gave one, and not why. If the seller has already said yes to it, the text says that this yes is not final. A no is said plainly when the buyer has heard it or the user says that it is the answer; otherwise tell the user that the buyer is owed that no, give the sentence with it, and leave the point out of the text: something refused is never called open or not agreed yet. What the product does not do is said plainly when the buyer asked for it or said that they need it.

**The newest statement counts.** Before you use a number, a date, a person or a scope, look for it in every source you have, also in what is said in passing in a call or a mail. Where sources differ, the buyer's newest statement counts for their side, and the user's newest for the seller's. Use it without asking about it again, and say in your reply which older one it replaces. What was said in confidence does not count here: use the last one said openly, and tell the user first in your reply.

1. **What you heard:** the buyer's situation and pains, in their words from the notes, so they can correct anything wrong.

2. **What was agreed:** decisions, what each side promised, with dates, and who does what; and each question of the buyer's that is still open, as something the seller will come back on.

3. **The next step,** with a date; if none was agreed, propose one.

4. **Promise nothing the notes do not support,** and nothing beyond the policy: no discount, date or feature that was not agreed. **Honest selling.** No false urgency, no fake scarcity, no misrepresentation of the product or a competitor, and no commitment (discount, term, date, feature) beyond the policy the user stated; anything beyond it is marked **for approval**, with who approves, in the internal file or in the part for the user, never in text for the buyer.

5. **Keep it short:** a few sentences per part, in the seller's voice, with the buyer's name only as the user supplied it.

6. **What the deal's folder may give the mail:** what was said and promised, from `02-discovery.md`, and the wording of offers and dates, from the buyer's file that the internal file names or, without an action plan for the buyer, the steps marked confirmed in `05-close.md`. Nothing else in the numbered files goes into the mail. A `-for-buyer` file counts as sent only when the user, a mail or the notes say so; otherwise the mail does not mention it, and **For you** says that it is there.

## Output

In chat, in two parts:

1. **For you**, first: what needs approval and who approves, what was already refused and by whom, unclear commitments, missing dates, what the seller must do and by when, what was left out of the mail on purpose, and anything else you have to tell the user. Leave out what is empty.
2. **To send**, last: the mail alone, with nothing after it.

This skill writes no file unless the user asks for one. Then only the mail goes in it: in the file the user names (an existing one is first moved to its name with `-<date>`), or else in `.singularskills/sales/<deal>/mail-for-buyer-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on). To bring the deal's record up to date from the same notes, offer `/sales-discovery`, under **For you**.
