# Support metrics

How the support skills measure a support operation: what each metric is, how to compute it from a ticket export, how to read it, and what to write when the data is not there. Every number a support artifact reports carries one of three labels:

- `computed`: calculated with a script from data the user supplied; the script goes in the artifact beside the result.
- `not measured`: the data needed is missing; say which column or period is missing.
- `target`: a value the user chose (a goal, a promise), not an observation.

Never report a baseline, a benchmark or an industry average as if it described this operation.

## Definitions

Times follow the clock in **How to count**. Give each figure for all tickets together first, then its breakdown. Report times as the median and the 90th percentile, never the mean alone: a few very old tickets pull a mean far from what most customers saw.

| Metric | Formula |
| --- | --- |
| Contact volume | Tickets created in the period, by channel and by category |
| Contact rate | Contacts in the period ÷ active customers in the period |
| First-response time | First agent reply − ticket created, per ticket; median and p90 |
| Resolution time | Resolved − created, per resolved ticket; median and p90 |
| First-contact resolution | Tickets resolved with one agent reply and never reopened ÷ resolved tickets |
| Reopen rate | Tickets reopened at least once ÷ resolved tickets |
| Backlog age | For tickets open at the period's end: the period's end − created; median, p90 and the count older than the resolution target |
| SLA attainment | Tickets that met their target ÷ tickets counted for that target, as **How to count** says, separately for first response and resolution |
| CSAT | Ratings of 4–5 (of 5) ÷ all ratings, the top-2-box share; also the mean; always with the response count |
| CES | Mean of "the company made it easy to handle my issue" (1–7), with the response count |
| NPS | % promoters (9–10) − % detractors (0–6), with the response count |

A rate, share, median or percentile computed from fewer than 30 responses or tickets is reported with its count and the words "small sample".

## How to count

Follow what the user says now, then the service levels, then the previous review where it says how it counted, then this table. Both parts of a share are drawn from the same tickets. Write each reading you used under **How it was measured**. When one differs from last time, the row on changed counting applies.

| Question | Reading |
| --- | --- |
| Which files | Every file that holds tickets or ratings for the period. For each: rows read, rows counted, rows left out and why; the first is the sum of the other two. A ticket number that stands in several files counts once, from the newest export. A ticket that stands only in an older export keeps its last known state and counts in every figure that state belongs to: the corrected figure goes in the table, the uncorrected one in the note. Not so for one that was open there when the newer export could not hold it, such as a list of the tickets created in the new month: its state is not known, so leave it out of backlog, resolution and share within target, give the number, and ask for a list of all open tickets. A corrected export replaces the one it corrects: name the file left out |
| First reply | The first one written by a person. When the export cannot tell automatic replies apart, say so beside the figure |
| Clock | The hours in the service levels or from the user. With none, around the clock, and labelled so. Report times in open hours; days may stand beside them |
| Published promises | The hours the text itself names, otherwise the open hours of the channel; every channel the text covers |
| Time zone | The team's. Say which one the export uses; when it does not show, say so and ask in your reply |
| Waiting for the customer | Taken out only when the export holds the history; otherwise say that it is included |
| Calls | A call that an agent took is answered at once, also when the ticket stays open, and counts as one reply in first-contact resolution; a call with a further reply has two. Without a recorded waiting time, calls are left out of the reply times and of the share within target for first reply, with their number, and never listed as unanswered unless the ticket says that nobody took it |
| Moved from another desk or system | The created date and the replies may be those of the move. Match the ticket by its old number with the earlier export or review. Left out of volume, reply times and first-contact resolution, with their number, unless the earlier record gives the true values; written "no reply since the move", never "never answered", unless that record shows it. A date that the earlier review or its private file gives goes into the calculation, not only into the text. When only a latest possible date is known, "at least" stands beside every age, and "at the latest" beside every due date, that rests on it |
| Reopened tickets | Resolution time runs to the last resolution. The reopen rate counts tickets that are resolved at the period's end; those open again stand beside it with their number |
| Closed in one go: many tickets within a few minutes | Tickets without a reply from a person count as open, in backlog, age and share within target; those with one are left out of resolution and backlog, unless the desk closes answered tickets automatically as a routine, or the closing came with the reply itself: then the recorded time counts. Give both numbers, and beside each figure the one the desk itself records |
| Merged, duplicate, spam and test tickets, and those the team opened with no customer behind them | Left out, with their number. The ticket that is kept keeps its own times and replies; nothing is added from the copy. A ticket an agent logged for a customer's call, chat or visit counts |
| Which tickets belong to the period | Volume and first reply: created in it. Resolution, first-contact resolution and reopening: resolved in it. Ratings: given in it, or, without a date of their own, on tickets resolved in it; a rating on a ticket that was resolved in the period and is open again counts, with their number. When no file holds the older tickets, say beside resolution and backlog that they are missing, and ask for a list of all open ones |
| No reply yet, or still open | Not in a median; their number stands beside it |
| Share within target | First reply: of the tickets created in the period. Resolution: of those resolved in it, and those still open at its end whose time had passed by then. An unanswered ticket is a miss once its time has passed, and is not counted before |
| Backlog | Created before the period's end and not resolved by then, from the timestamps and not from today's status. Age runs to the period's end. Closed but without a time of resolution: left out, with their number. Open now but with an earlier time of resolution: open, unless the export shows that it was reopened after the period's end. No resolved column at all: `not measured` |
| Which target | The internal one for the ticket's priority and channel. What is published to customers gets a row of its own. Say which one each share is measured against |
| Changed or unknown counting: categories, priorities, targets, tickets left out of one period, or an earlier report that does not say how it counted | Recompute the earlier period the same way, and leave out what was created after that period's end; when that is not possible, show the two figures side by side and do not call the difference a change |
| Periods of different length | Compare rates and numbers per day, not totals |
| 90th percentile | The smallest value with at least 90% of the values at or below it |
| Other rating scales | Good or bad: the share of good. Name the scale |
| Active customers | Paying customers at the period's end, unless the user says otherwise |
| Tickets without an account ID | Counted in the volume, never as an account; give their number |
| Category | The export's own column. Without one, the rules in `02-taxonomy.md`; by reading only for a sample whose size is stated |
| A contact about cancelling | The category; otherwise words you list, and each hit read |
| Fastest growth | By number of tickets, with the percentage beside it |

Report by team, channel, category or priority, never per agent, also when the export has the column.

## Open work

What waits for someone on the day of the export. Find it with the script, over all exports together, with one search for each kind; add what the previous review listed as open and this export does not show as finished, marked `last known open on <date>`. Give every kind its number, also when it is 0:

- tickets nobody has ever answered;
- moved tickets with no reply since the move, never added to the kind above nor to those past the first-reply target;
- tickets where the customer wrote last;
- tickets past their target;
- tickets whose target runs out before the next review, with the time it runs out;
- promises to a customer that have a date;
- open tickets whose owner is not available.

When the files cannot show a kind, write `not measured` beside it. Then read the tickets found and name at most ten, the most serious first and at least the most serious of each kind, each with its ticket number, what is due and when, and the team or role that must act, or `needs an owner`. Below the ten, list the bare ticket numbers of the rest that a later export may not show as open, such as tickets closed without a reply.

No colleague's name stands in the file, and nothing is counted or grouped by owner; write `owner not available`, never who, why or until when. Give names only in your reply, when the user needs them to hand the work over. When a review of a later period exists, leave the section out.

## Reading them

No single feedback metric reliably predicts whether customers stay. Across 93 firms in 18 industries, top-2-box satisfaction predicted retention best, focusing on the extremes of a scale beat using its full range, and combining metrics predicted better than any one alone (de Haan, Verhoef and Wiesel, 2015, *International Journal of Research in Marketing*). Metrics built on the intention to recommend had little or no value in predicting business performance, while average satisfaction had the most (Morgan and Rego, 2006, *Marketing Science*), and a longitudinal replication failed to find Net Promoter's claimed superiority over other measures (Keiningham et al., 2007, *Journal of Marketing*).

So the support skills report CSAT top-2-box first, read it beside effort, reopen rate and repeat contacts, and never report NPS alone or treat it as the health of the operation.

Read volume as a signal about the product, not only about support: a category whose contact rate rises while customers stay flat is a product or documentation problem.

## Account identifiers

Artifacts never hold a customer's name, email, phone number or account number. Where a skill must point at an account (the at-risk list in the project's `private/` folder, and nowhere else), it uses `acct-` followed by the first 8 hex digits of the SHA-256 of the export's account or customer ID column. The identifier is the same in every run, so two periods can be compared, and the user maps it back by running the same script over their own export. It is pseudonymous, not anonymous: anyone holding the list of account IDs can recompute it, and when the IDs are plain running numbers they can be worked back without any list. The script prints identifier and raw ID side by side for the user's own terminal; never write its output to a file:

```python
import csv, hashlib, io, re, sys
raw = open(sys.argv[1], "rb").read()
try:
    text = raw.decode("utf-8-sig")
except UnicodeDecodeError:
    text = raw.decode("cp1252", "replace")
delimiter = max(",;\t", key=text.split("\n", 1)[0].count)
rows = csv.DictReader(io.StringIO(text, newline=""), delimiter=delimiter)
if (rows.fieldnames or []).count(sys.argv[2]) != 1:
    sys.exit(f"need exactly one column named {sys.argv[2]}")
blank = 0
for row in rows:
    acct = re.sub(r"\.0$", "", (row[sys.argv[2]] or "").strip())
    if acct:
        print(f"acct-{hashlib.sha256(acct.encode()).hexdigest()[:8]}", acct)
    else:
        blank += 1
print(f"{blank} row{'' if blank == 1 else 's'} without an account ID", file=sys.stderr)
```

Run it as `python3 -I acct.py export.csv account_id`. If the export has no account or customer ID column, or the column's values look like emails, phone numbers or names, write `not measured: no account ID in the export` where the list would be, and never hash names or emails instead: a hash of an email address is still personal data.

## Inputs

| Metric | Export columns needed | When a column is missing |
| --- | --- | --- |
| Contact volume | created, channel, category or subject | Volume by channel or category is `not measured`; total volume still counts rows |
| Contact rate | as above, plus active customers for the period (from the user) | `not measured: no active-customer count` |
| First-response time | created, first response | `not measured: no first-response timestamp` |
| Resolution time, backlog age | created, resolved, status | `not measured: no resolved timestamp` |
| First-contact resolution, reopen rate | reply count or reopen flag | `not measured: no reply count or reopen flag` |
| SLA attainment | priority, channel, the timestamps above, `06-service-levels.md` | `not measured` per missing input |
| CSAT, CES, NPS | the survey score column | `not measured: no survey scores` |
| At-risk accounts | account or customer ID | `not measured: no account ID in the export` |
