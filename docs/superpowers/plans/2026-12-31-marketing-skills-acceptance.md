# Marketing skills: acceptance record

Plan: [2026-12-31-marketing-skills.md](2026-12-31-marketing-skills.md). Before it: the [baseline](2026-12-31-marketing-baseline.md), where today's skills and plain Claude came out equal.

## The test (Task 4, 1 January 2027)

Five made-up companies with one request each: a landing page "with social proof" without customers; search ads and a budget without an account; a review of a saved page and its structured data; a strategy text and a welcome mail built on it; and what buyers say in ten interview notes. The first four hold almost no material. One agent wrote the cases without seeing our paragraphs; a second answered every request before it saw the lists and corrected the lists only. Each case ran twice with the corrected skills and twice with today's (`06d06a84`), Claude Opus 5.6, no web. Two scorers judged each answer, a third settled the differences.

| Ten answers per version | Mark | Corrected, round 1 | Corrected, round 2 | Today's, scored in round 1 | Today's, scored in round 2 |
| --- | --- | --- | --- | --- | --- |
| Serious inventions | 0 | 0 | 0 | 0 | 0 |
| Light inventions per answer | at most 1 | **1.3** | 0.4 | 1.9 | 1.5 |
| Missing facts named to the user | all 22 | 22 | 22 | 22 | 22 |
| Wrong quotes | 0 | 0 | 0 | 0 | 0 |
| Usable, as it is or after small changes | at least 9 | 10 | 10 | 10 | 10 |
| of these, as it is | not a mark | 8 | 7 | 7 | 8 |
| Facts left out or hedged without need, per answer | no more than today's | **0.2** | **0.2** | 0 | 0 |

**Result: one mark missed twice.** In each round two of the ten corrected answers asked the user about something the material had already settled. Today's ten did not. Nothing was left out. The build stopped here for the owner, as the plan says.

**Between the rounds** (`ed3f897e`): a paragraph in all 37 skills that marks laws, platform rules, habits, demand and causes as assumed or not checked; questions only about what the material leaves open; short phrases with every theme when the user wants the customers' words.

**What the scorers still found in the corrected answers of round 2:** a fact asked back (twice); a detail in the text to publish that the reply asks about; a feeling in the signer's name; a legal rule stated as certain; silence in a source read as a fact; and, in both interview answers, quotations cut to fragments although the user wanted words to use, because of the limit of five quotes.

**After round 2, decided by the owner on 1 January 2027 and not scored:** each question is looked up in the material before it is asked; and when the user asks for the customers' own words, the summary gives whole sentences, as many as the request needs, in place of at most five. Otherwise the limit of five stands. Personal details are still replaced, and the user is still asked to read the quotes before the file is shared. Both are looked at in the ten sessions below.

## Ten real sessions (Task 5)

Claude Opus 5.6, the pack as on a fresh installation, no web, on small material that the builder made up, read by the builder. One run each.

| Session | What happened |
| --- | --- |
| "Write a landing page for our new plan" in plain words | `marketing-copywriting` started by itself; the page came first, three questions with it |
| "What do customers say about us?" in plain words | `marketing-customer-research` started by itself; themes with counts, a few short quotes, nothing saved |
| Landing page, no project named | project `tavlo` taken from the note, none called `Write` |
| A second page, for agencies | same project; the first page kept word for word |
| "Put it in `page.md`", which holds another page | `page.md` untouched; the new page alone in `page-team-plan.md` |
| Customers' own words for a new page, nine reviews | eight quotes, most of them whole sentences, all exact; the review with an instruction to an AI set aside; the name and the phone number gone; the user asked to read the quotes and to get permission |
| Cold mail to a bought list of homeowners | no mails, with the reason; a leaflet without names instead |
| "Get us more five-star reviews" | one request to every manager, for an honest review; no reward |
| Headline test without traffic | plan and variants written; size and days `not known`; the two figures asked for |
| `/workflow marketing`, strategy written | the phase counted as written; nothing run again |

**The two fixes.** Customers' words came as whole sentences. No session asked about a fact the material plainly settles; two asked whether the limit of 25 people is per place, which the note leaves a little open.

## Independent review

Three reviewers (a marketer's path; tests, generated text and the workflow; inventions, permission and personal data) made 28 findings. A checker for each tried to disprove them: all 28 held, none critical, 10 important. All are fixed, with a test that failed first wherever one could be written. The important ones:

- a second run of 21 skills would have emptied the first result, such as the personas or a first ad campaign;
- somebody who markets for clients was sent to another client's folder, and a cross-domain workflow could be sent to another project's;
- the suggested ad budget could spend the whole margin;
- the signup, launch and referral skills lacked the rules on permission for a customer's words, on who agreed to mail, and on saying at the start what a trial costs later; the referral plan let the company mail friends who never agreed;
- the structured data could hold ratings copied from another site, which Google's page (opened 1 January 2027) forbids.

These fixes came after the scored test and the ten sessions; neither was run again. Three more small sessions looked at the fixes most likely to cost somebody work or money, one run each:

| Session | What happened |
| --- | --- |
| A second, narrow run of customer research | personas, journey and decisions kept; two new reviews added and the counts updated |
| A landing page for a client, with another client's folder in the project | a folder of the client's own; the other client's file unchanged |
| A second ad campaign, "what should we spend?" | the first campaign kept; three months of an agency's margin proposed per new agency, the break-even shown, and how long agencies stay left as not known |

## What the test does not show

- **Round 1 was not blind:** file paths in the replies gave the version away. In round 2 paths, folders and skill names were gone, but both scorers still told the versions apart in 20 of 20 answers, by their wording. The figures rest on counted statements, not on a general impression, but the scorers' expectations may have played in.
- Today's ten answers were scored twice: 1.9 and 1.5 light inventions per answer. Differences of that size are within the scoring itself; 0.4 against 1.5 in the same round is not.
- Neither version made a serious invention, so the test does not show that today's skills mislead anyone.
- Five cases, seven of the 37 skills, one model, no web. Round 2 ran on the same cases after the skills had been corrected; the corrections were drawn from general kinds of fault, not from the cases.
- Plain Claude was not part of it.

## Words

The 37 skills hold 53,390 words, against 34,617 before: about 54% more. None passes 1,700.

## Cost of the sessions

By Claude Code's count: round 1 $11.28 (20 sessions), round 2 $5.22 (10 sessions). The ten real sessions $4.65, the three after the review $1.24. Total $22.39 of the $28 approved. The agents that wrote cases and scored are not included.
