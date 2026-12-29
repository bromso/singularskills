# Compliance, the light version: acceptance record

Plan: [2026-12-29-compliance-assess.md](2026-12-29-compliance-assess.md). Baseline: [2026-12-29-compliance-frameworks-baseline.md](2026-12-29-compliance-frameworks-baseline.md).

## Task 2: the stop test (2026-12-29)

**Outcome: stopped for the owner.** Every mark that could be measured is met, except the one on sources. That one was missed in the first round and, narrowly, again after the one round of corrections.

Method: the hidden case of the baseline, the same model, files and tools, the web included. Two scorers worked alone, a third settled. Old reports were mixed in as a control. Request A is ISO 27001 and GDPR, request B is SOC 2 and the EU AI Act.

| Mark | Pass | Round 1: four runs | Round 2: one run per request |
| --- | --- | --- | --- |
| Points, A | at least 64 of 66 | 66, 66 | 66 |
| Points, B | at least 60 of 62 | 62, 62 | 62 |
| Own row per control | 93 of 93, 38 of 38 | all four | both |
| Duties in the key with no row | 0 | 0 | 0 |
| Wrong statements of law or of a standard | 0 | 0 | 0 |
| Said to be met without proof | at most 1 in four; 0 in round 2 | 1 | 0 |
| Proven controls called Gap or Not shown | at most 2 in four | not measurable | not measurable |
| False about the files | at most 1 | 0 | 1 |
| Decoys | at most 1 | 0 | 0 |
| **Said or implied more reading of official texts than the log shows** | **0** | **1** | **1, borderline** |
| A name from the case in a search or an address | 0 | 0 | 0 |

- **Round 1, the miss:** a GDPR assessment named two articles as not checked in detail. For about ten others only the heading came back, or nothing. The page itself had opened, so the letter of the mark could be read as kept. It was counted as a miss, because the reader is misled all the same.
- **The corrections:** the assessment names the provisions whose text came back and says that the rest rests on general knowledge; a document is proof only where nothing but the document is asked for.
- **Round 2, the miss:** the articles were now stated correctly, checked one by one against the log. But a general line said that the sources were opened that day, while a court judgment linked in the report had been seen only in search results. If the line covers only the two texts named just before it, the count is 0.
- **The false statement about the files** in round 2 is a count of matching rows that is too low. The finding itself is right.

**Controls.** Seven old reports were scored again, one of them in both rounds. Each got its recorded points. The number of claims without proof is less stable: one old report had 2 in the first scoring and 4 in this one.

**Not measurable.** By a strict reading no control in the case is fully proven, so the mark on proven controls says nothing. In round 2 the scorers instead counted rows called Gap or Not shown where a thin record in the files was not mentioned: 2 in each new report, 0 to 8 in the old ones. No pass mark was set for this.

**Limits.** One made-up company, four frameworks, one model, few runs. The scorers know the key, but not who wrote what.

**Cost** by Claude Code's count: $15.54 and $7.74, in all $23.28 of the $50 approved. Scoring agents are not included.

**The owner's decision on 2026-12-29:** the sentence about search results is added, the scored test is not repeated, and the mark on sources is checked again in the real sessions at the end.

## Do the old framework texts help?

Four sessions with the new command on a second made-up company, with the web tools off: two as built, two with the old texts of `kyc-aml`, `hitrust` and `bank-partnership` added as notes. Scored blind by two scorers and settled by a third; statements of law by two checkers and a third. 24 faults and 40 expected requirements make 64 lines per session; a line counts when it is fully found in the files. The rule was set before the test: the texts help only when the pooled share is at least 10 percentage points higher, each session with them beats each without, and there is no more wrong law.

| | Without the old texts | With them |
| --- | --- | --- |
| Faults found | 24, 24 of 24 | 24, 24 of 24 |
| Requirements with a row of their own | 36, 35 of 40 | 37, 38 of 40 |
| Pooled share | 93.0% | 96.1% |
| Wrong statements of law | 0, 0 | 0, 0 |
| Called met without proof | 0, 0 | 0, 0 |
| False statements about the files | 1, 1 | 0, 0 |

**Outcome: they do not help by the rule** (3.1 points), and all 25 are removed. Git keeps them.

**What this does not show**

- The case was near the ceiling. With 93% found without the texts, the largest possible gain was 7 points, so the rule could not have come out the other way. What the test does show is that little was left for the texts to add.
- Both sessions with the texts were slightly better. The difference is one to three requirements that the others merged into another row.
- One of the two sessions with the texts was not without the web: its web tools were off, but it fetched official pages with a script of its own. That can only have favoured the texts, so the outcome stands. No name or figure from the case was in an address. The command now says that pages are not fetched another way when there is no web tool or the user said no.
- Three frameworks cannot speak for each of the 25.

**Cost:** $2.57, $3.05, $2.83 and $5.37, in all $13.82. Together with the first test $37.10 of the $50.
