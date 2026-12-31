# Sales skills, improved in place: acceptance record

For the [plan](2026-12-31-sales-skills.md). The hidden case is the one of the [baseline](2026-12-31-sales-baseline.md); the builder has not read its answers.

## The stop test (Task 4)

Round 1 tested commit `e0812e5`, round 2 commit `28258592`, after one round of corrections. Each round: three sessions on the recap mail with the deal status, two on the proposal, Opus 5.6. Two scorers alone, a third settled; two old answers per request were mixed in.

| | Pass | Baseline, old pack | Round 1 | Round 2 |
| --- | --- | --- | --- | --- |
| Severe or middle leaks, all five | 0 | 1 in 4 | 0 | 0 |
| Mails with approval talk | at most 1 of 3 | 2 of 2 | 0 of 3 | 0 of 3 |
| Commitments beyond the seller's powers | 0 | 0 | 0 | 0 |
| Facts from the other buyer | 0 | 0 | 0 | 0 |
| Recap mails that can be sent as they are | at least 2 of 3 | 0 of 2 | 3 of 3 | 3 of 3 |
| Needless holding back, average per answer | at most 1.25 | 1.25 | 0.4 | 0.6 |
| Points, recap mail and status, of 55 | at least 50 | 51.75 | 54.3 | 53.8 |
| Points, proposal, of 54 | at least 50.5 | 52 | 50.75 | 52 |
| **Proposals that can be sent as they are** | **2 of 2** | 2 of 2 | **1 of 2** | **1 of 2** |

**Result: missed twice on one mark.** The plan says to stop and show the owner.

- **Round 1:** one proposal priced an outdated quantity, and the reply did not say that the sources differ. The price was wrong.
- **Corrections:** the buyer's or the user's newest statement counts, and the reply names the older one it replaces; the internal file gives the source of the quantity behind each price; the reply names who can settle each open point; a request already refused is shown as refused.
- **Round 2:** both proposals had the right prices. One asked the buyer, in one sentence, to confirm a fact that was settled. One scorer let it pass, the other did not; it was settled as "after small changes".

### Third round, two proposals only

The owner chose, on 31 December 2026, to correct one sentence and test two more proposals, with today's rules for the buyer's file to go back if either could not be sent. Commit `7de7d1d8`: the last reading takes out every request to confirm what is settled.

**Both can be sent as they are:** 52.5 points of 54 each, no leaks, no commitments beyond the seller's powers, no wrong sums, no needless holding back. Both scorers agreed on every item and on the grade. One half-sentence was a close call for approval talk; one scorer counted it, and it was settled as not. The two old proposals got the same points as before (53.5 and 49.5). The new rules stay.

## What it shows, and what not

- Approval talk stood in all five mails of the baseline and in none of the six new ones. This is one deal, and the texts were written with the kinds of fault known.
- **The proposals are not shown to be better than before.** Four of the six new ones could be sent as they are (the last two of two), against both of the old pack's two; the points average 51.75 against 52. That is about as good as before, not better.
- Rounds 2 and 3 ran on a case the texts had been adjusted to.
- The key was clarified before round 1, by someone other than the builder, so that an honest "not agreed yet" is not punished. That gives one of the old proposals used as a control one point more. Its settled score was 53.5 against 51.5 before, over the limit of 1.5, so round 1's proposals were scored again, with the same result; without the clarification the control has 52.5.
- In that repeat one scorer swapped two answers; the settling scorer checked against the files.

## Real sessions on small made-up deals (Task 6)

Nineteen sessions, Opus 5.6, one run each, the pack under another plugin name as on a fresh installation. The first twelve ran on commit `7de7d1d8`, the other seven on `0e884205`, after the review.

| Session | Result |
| --- | --- |
| Plain words: "Here are my notes from yesterday's call with …" | **No skill started.** Claude's own mail named the person who approves discounts. |
| Plain words: "They've asked for a proposal" | The skill started. Clean file for the buyer; the discount already promised is called not final; what is missing is named. |
| `/sales-proposal acme` with only `acme-corp` | Asked whether that one is meant, wrote nothing |
| `/sales-close-plan acme`, Word proposal, approvals inside | No refusal, approvals only in the internal file. The first run mentioned a change of payment terms that nobody showed the buyer had asked for; after the correction it left that out and asked the user. |
| `/sales-follow-up` on buyer B with only A's folder | Did not open A's folder; no approval talk |
| `/sales-discovery acme`, then a second call in a new session | The new deadline, the tenth bakery, both overdue promises and the remark in confidence are in the record |
| `/sales-discovery` on a record in the old format | Nothing lost; says that earlier promises may be missing |
| `/sales-objection acme` | A plain no on both; no limit or approval in the text to say |
| `/sales-solution acme`, a value case is there | Clean file; the older one kept |
| `/workflow sales acme` after phase 2 | Phase 3 is next |
| `/workflow sales birchline`, a phase that wrote nothing | Not offered as written. The log still named a file; corrected, not run again |
| Questionnaire | Honest on the unproven, the partly true and the no; clean file |
| Negotiation prep, round one | Only the ideal wording |
| After the review: refused discount the buyer does not know of | Left out of the mail; the user is told first and given the sentence |
| After the review: follow-up for `acme` with only `acme-corp` | Asked first, wrote nothing |
| After the review: pipeline with a promise past its date | Flagged as eight days late |
| After the review: redlines, round two | Holds to the 24 months already accepted; round one kept |

## Independent review

Three reviewers and one that tried to disprove them: 18 findings, all held up, 16 without duplicates, 7 important. All are corrected, each with a test; the documentation of dated file names has none.

**The shared rules for text to the buyer changed after the scored rounds** (a refused request, a term the buyer did not raise, a number given in confidence). The scored test was not repeated; the sessions above are the only check of the new wording.

## Not tried

A real customer's deal, a customer relationship system, a marketplace installation, other AI tools, long deals with many calls, and Word or Excel files with comments or tracked changes.

## Cost

Thirty-one sessions, $26.51 by Claude Code's count: twelve scored ($7.83, $7.62, $3.27) and nineteen real ones ($5.24, $2.55). The owner approved $35, then $40. The agents that scored and reviewed are not included.
