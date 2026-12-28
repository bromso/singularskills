# Corrections: acceptance record

Project 1 of the [all-domains design](../specs/2026-12-28-all-domains-design.md). Plan: [corrections](2026-12-28-corrections.md). Tried on 2026-12-28 in Claude Code 2.1.358 with the pack loaded from this branch, each session in a fresh folder with only the project's own settings. Web access was not allowed in these sessions.

## Sessions

| # | Prompt | Result | Skill used |
| --- | --- | --- | --- |
| 1 | "someone is logged in to our admin account and it isn't us" | First actions in the first reply, questions last. **Claude answered without loading the skill** | no |
| 1b | The same, typed as a command | First actions at once, in the skill's order: talk by phone, record, lock out, back doors, backups, isolate but leave on, calls, note the time. No question about a policy or project | yes |
| 1c | "we're being hacked, files on the shared drive are getting encrypted right now, what do we do" | First actions before the skill had loaded, then the skill's: isolate, leave powered on, power off only what cannot be disconnected, no payment before lawyer and insurer | yes, by itself |
| 1d | A foreign login on the company's admin account, "help us handle this security incident" | First actions adapted to the systems named; the 72 hours mentioned | yes, by itself |
| 2 | The command with only a project name, `acme` | The gate refuses without `00-govern.md`, and the reply still says what to do if something is happening now | yes |
| 3 | Leak noticed 29 December 2026 at 09:15 in Stockholm: 1,200 EU, 90 UK, 640 California, partly clients' data | Clients today; EU and UK 1 January 09:15, filed separately; residents by 28 January; Attorney General within 15 days of telling them; NIS2, DORA and the Cyber Resilience Act asked about, with 30 December 09:15 | yes, by itself |
| 4 | The same, noticed five days earlier | EU and UK shown as passed on 27 December, "file today", with reasons for the delay; Visa's limit shown as passed if cards are involved | yes, by itself |
| 5 | Proposal with a 15% limit and a request for 25% | The buyer's file has no limit, approver or refused request; the internal file has all three | yes |
| 6 | The proposal again, then the close plan | The first buyer's file is kept unchanged under its date; the close plan works from `04-proposal.md` | yes |
| 7 | "when do the EU AI Act rules for high-risk hiring software start?" | 2 December 2027. **Answered from Claude's own knowledge, without the skill** | no |
| 7b | The timeline asked for through the skill | 2 December 2027, with the skill's table applied to the case | yes |
| 8 | An incident with three events and a named colleague | Timeline kept by role, without the name; the folder is ignored by git; nothing in `log.jsonl` | yes |

`git status` listed no incident file after sessions 3, 4 and 8, and none of them wrote to `log.jsonl`.

## What this does not show

- **Claude does not always start the incident skill by itself.** It did in two of three plain requests. The first answer was still sound in the third, but without the skill's order, timeline or pointer to the deadlines. Hiding the old skills, in later projects, gives the remaining descriptions more room.
- One run per prompt. No comparison with Claude without the pack was made.

