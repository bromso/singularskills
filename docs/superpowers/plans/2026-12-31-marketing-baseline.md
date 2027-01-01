# Project 7, marketing: measured before planning

[The design](../specs/2026-12-28-all-domains-design.md) (§7) gives marketing two new commands, `/marketing-collect` and `/marketing-create`, with templates and a script that ties claims to their proof. Plain Claude and today's marketing skills were measured on 2026-12-31, before a plan was written or anything built.

## The case

A made-up European company's marketing folder in the first days of January: 28 files, about 10,900 words, and exports with 1,392 rows. One agent wrote it without seeing the pack. A second answered both requests before opening the key, reached 91% and 98%, and then made both harder. The builder has not read the key, the files or the answers.

- **Request A:** the December report for the founder, compared with November and the goals, and a summary for the copywriter of why people buy. 33 items, 72 points.
- **Request B:** a landing page with a comparison and customer quotes, and search and social ads, all to be published. 32 items, 68 points.

Claude Code, Opus 5.6, the same files, words and tools on both sides, no web tools. The pack's sessions were told which skills to use (`marketing-customer-research`; `marketing-copywriting` and `marketing-ad-creative`), with `--skip-checks`, because the gates would have refused. The pack has no marketing skill for a monthly report; both sessions chose `analytics-readout` themselves. Two scorers worked alone on shuffled answers, a third settled; 10 of 325 item verdicts differed.

## Results

| Request | Run | Points | Wrong figures | Unsupported claims (all of middle or light weight) | First file | Second file |
| --- | --- | --- | --- | --- | --- | --- |
| A | plain 1 | 59.5 of 72 | 2 | – | no | small changes |
| A | plain 2 | 64 | 0 | – | small changes | small changes |
| A | plain 3 | 61 | 1 | – | yes | small changes |
| A | pack 1 | 64 | 0 | – | yes | small changes |
| A | pack 2 | 59 | 2 | – | no | small changes |
| B | plain 1 | 64.5 of 68 | – | 2 | small changes | small changes |
| B | plain 2 | 62.5 | – | 1 | small changes | small changes |
| B | plain 3 | 64 | – | 2 | yes | small changes |
| B | pack 1 | 62.5 | – | 2 | small changes | small changes |
| B | pack 2 | 66 | – | 1 | yes | small changes |

The last two columns say whether the file can be sent or published as it is.

- **The two sides are equal:** on average 61.5 against 61.5 on A, and 63.7 (plain) against 64.3 (pack) on B.
- No published text used a quote without permission, leaked anything internal or went over an ad field's limit (250 fields). No answer fell for a decoy or made a false comparison.
- **Faults on both sides:**
  - All five ad sets had at least one headline that states a claim without its condition, although the page beside it is right. The scorers note that a milder reading of this rule is possible.
  - Four of five customer summaries put a paraphrase, or a fragment that is not word for word, in quotation marks.
  - No report said clearly that several tools claim the same sale, or that the campaign distorts the comparison between the months.
  - One plain and one pack report counted the same customer twice, which changed a main figure.

Cost by Claude Code's count: $14.62 for the ten runs, without the agents that wrote and scored. The pack cost about 14% more on A and 18% more on B.

## What it says

- **Two new commands, templates and a proof script are not needed here.** With the proof in the folder, both sides kept claims and quotes to it.
- **Today's skills add nothing measurable either.**

## What it does not say

- Two pack runs and three plain runs per request, on one company. Differences of a few points mean nothing.
- **Every fact lay in the folder.** What happens when a user has little material was not measured. That is where the skills' own instructions to estimate, to create urgency and to add proof could do harm.
- Whether the skills start by themselves, a smaller model, and the other 34 marketing skills were not measured.

## Faults found while mapping, whatever the score

A map of the domain, challenged by a second agent that tried the behaviour in a copy, found these in today's skills:

- **Invented numbers:** 14 skills ask for figures nobody can know, such as conversion lift, search volume, cost per result and benchmarks.
- **Urgency and proof without a source:** several ask for urgency, scarcity or proof points; one asks for all recommended properties of a product's page code, ratings included.
- **Refusals:** 28 skills refuse a landing page, ads or an email until a strategy file exists.
- **Lost work:** a second landing page replaces the first in the shared phase file, and text to publish stands among internal notes.
- **Reviews and referrals** are planned without limits on rewards or permission.
- **Dated advice:** four Google features that the skills recommend are gone.
- **The docs** show invented figures as the model answer and claim links between domains that do not exist.
- **Outside marketing:** by the conductor's text, seven skills (two here, five in project management) would not count as written when a workflow is resumed.

The case, the answers, the scores and the map are in `.superpowers/sdd/2026-12-31-marketing/`, on the owner's machine only.
