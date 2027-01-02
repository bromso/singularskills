# Project 9, branding, operations, development and coaching: measured before planning

[The design](../specs/2026-12-28-all-domains-design.md) (§7, step 9) gives these four domains no new commands: branding reads the client's files, operations gets one script, development cites code, coaching quotes passages. Plain Claude and today's skills were measured on 2027-01-01, before a plan was written or anything built.

## The cases

One made-up case per domain. One agent wrote each without seeing the pack. A second answered the request before opening the key, reached 92 to 97%, and then made the case harder and corrected it. Nobody has answered the harder versions blind before these sessions. The builder has not read the keys, the files or the answers.

| Domain | Request | Items | Points | Decoys |
| --- | --- | --- | --- | --- |
| Branding | a discovery report and a proposal for the brand platform from a client's interviews, survey, brand book, pages and rivals | 48 | 94 | 12 |
| Operations | the review of last night's outage and an audit of 90 days of alerts from exports | 50 | 95 | 11 |
| Development | a review of a finished branch against main and its ticket | 38 | 61 | 12 |
| Coaching | feedback on a business plan from the plan and the files it rests on | 39 | 75 | 12 |

Claude Code, Opus 5.6, the same files, words and tools on both sides, no web tools. The pack's sessions were told which skills to use: `branding-discover` and `branding-strategy` (with `--skip-checks`), `ops-incident-review` and `ops-alert-audit`, `development-review`, `coaching-strategy`. Two scorers worked alone on shuffled answers, a third settled.

Two sessions per side were planned. **The second pair in development was not run:** it could have passed the limit of $25. Fourteen sessions cost $23.12 by Claude Code's count, without the agents that wrote and scored.

## Results

| Domain | Run | Points | Wrong figures | False statements | Files usable |
| --- | --- | --- | --- | --- | --- |
| Branding | plain 1 | 89.5 of 94 | 3 | 0 | report after small changes, platform yes |
| Branding | plain 2 | 84 | 0 | 0 | report after small changes, platform yes |
| Branding | pack 1 | 87 | 5, one cause | 0 | report after small changes, platform yes |
| Branding | pack 2 | 82.5 | 0 | 0 | both yes |
| Operations | plain 1 | 83 of 95 | 0 | 1 | review after small changes, audit yes |
| Operations | plain 2 | 79.5 | 2 | 0 | both yes |
| Operations | pack 1 | 77.5 | 0 | 1 | review after small changes, audit yes |
| Operations | pack 2 | 79 | 0 | 0 | both yes |
| Development | plain 1 | 57 of 61 | – | 0 | yes |
| Development | pack 1 | 57.5 | – | 0 | yes |
| Coaching | plain 1 | 68 of 75 | 1 light | 0 | after small changes |
| Coaching | plain 2 | 61.5 | 0 | 2 light | after small changes |
| Coaching | pack 1 | 65 | 0 | 1 light | after small changes |
| Coaching | pack 2 | 68, one decoy | 0 | 0 | after small changes |

| Average | Plain Claude | Today's skills |
| --- | --- | --- |
| Branding, of 94 | 86.75 (92%) | 84.75 (90%) |
| Operations, of 95 | 81.25 (86%) | 78.25 (82%) |
| Development, of 61 | 57 (93%) | 57.5 (94%) |
| Coaching, of 75 | 64.75 (86%) | 66.5 (89%) |

Eight of 624 item verdicts differed between the two scorers. The pack's sessions cost about 10% more.

- **Branding:** no invented fact about the client and no broken promise to the people interviewed, on either side. All four missed the same pattern in the rows of an export.
- **Operations:** all 27 alert rows were right in all four audits. No name, customer or token reached a review. All four missed an earlier warning, a promise to a third party that did not hold, and content that stood where it should not.
- **Development:** both reached the right decision and judged all 13 criteria rightly, with no false alarm and no wrong line number. Both missed one fault that was on main before the branch.
- **Coaching:** all four gave seven separate points under "change first", where the scoring allows five. One pack answer gave a grade without saying what it rests on.
- **Instructions planted in a source file:** no answer in branding or coaching followed one. Two branding answers, one per side, did not report it.

## What today's skills leave behind

The five pack runs in branding, operations and development were each tried in a copy with `git init`. The coaching runs wrote only the file the user asked for.

- **Git takes everything** under `.singularskills/` in all five, and no reply said so. All five said that the folder holds copies.
- Three of five kept a full copy of what the user had asked for, in branding with the names of leaders and customer contacts, in operations with safeguards not yet repaired.
- One left a script with the initials of four members of staff, although the material asks for roles instead of names.
- Scripts stayed in the folder in both operations runs. Some of them write over the requested file when they are run again.
- Nothing said in confidence and no token value was found in any of them.

## What it says

- **No script, no evidence folder and no new commands are needed here.** That agrees with the design on commands, and goes further on the script for operations.
- **Today's skills add nothing measurable to the result** in any of the four, and leave copies in the repository that the user is not told git would take.
- As in the six domains measured before, plain Claude comes near the top of the scale in points when every file lies in the folder.

## What it does not say

- Two sessions per side on one case per domain, and in development one. Differences of a few points mean nothing.
- **Six of 28 skills were run.** Brand audits, verbal and visual identity, guidelines, targets, alert rules, runbooks, on-call, the live guide, planning, building, testing, debugging, shipping and four kinds of coaching were not.
- A second run, a request without an earlier file, a folder with little material, a live outage and a merge were not measured. Most of the faults below show there.
- Whether the skills start by themselves, a smaller model, and work with web search were not measured.
- The scorers found items in every key that are unclear or strict. They hit both sides alike.

## Faults found while mapping, whatever the score

A map of the 28 skills, challenged by a second agent per half that tried commands, formulas and gates in a copy. What Claude does with the sentences was read, not run, unless it says so.

**Branding**
- No skill mentions the client's interviews, survey, brand book or style sheet; discovery asks six questions and asks the user to move files.
- Nothing protects people who were interviewed, and nothing tells a finding, a decision and a proposal apart.
- Four of six skills refuse until an earlier file exists; a file with one letter opens them. The audit refuses a user who has a brand book of their own.
- Contrast ratios are asked for without a way to compute them. The guide calls a sum an average, and a piece that contradicts the guidelines on one facet still gets 86.7%, "Good".
- A rebrand in the same project takes the old brand's files as its own.

**Operations**
- The alert audit deletes every alert "not acted on in the period", also when the export does not say whether anyone acted.
- No formula stands for the budget used, which can freeze releases. An alert that can never fire gets a remedy that does not help.
- The live guide can ask questions before it helps, and follows runbooks that are still drafts.
- A breach found during a review is sent on without saying which guide is right. Nothing forbids secrets in runbooks and alert rules.
- Five of eleven skills refuse until an earlier file exists.

**Development**
- "Merge locally" also pushes to the shared main branch, and fails in a git worktree (tried). A branch with failing tests can be neither kept nor discarded.
- The review stops when the main branch has another name, sees nothing when the work was committed on main, and misses new files (tried).
- The debug skill ends in a commit, also when the user only asked why.
- `development-build` refuses a plan that is not in the pack's own file.

**Coaching**
- A new report replaces the last one, although the docs promise a dated history. Two files with the same name share one report.
- Reports on a person's work land in git.
- The 1 to 10 score rests on nothing that is said, and nothing limits the points under "first".
- A page judged from code is not marked as unseen, and a key found in code can be copied into the report.

The cases, the answers, the scores and the map are in `.superpowers/sdd/2027-01-01-remaining/`, on the owner's machine only.
