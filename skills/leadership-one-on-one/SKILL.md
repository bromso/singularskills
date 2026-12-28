---
name: leadership-one-on-one
description: Prepare the agenda for a 1:1 meeting with a team member — check-in prompts, space for their topics, progress, growth goals and any feedback to deliver. Use when the user has an upcoming 1:1 with someone they manage and wants talking points for it.
metadata:
  argument-hint: "[project] [--skip-checks]"
---

# One-on-One

Prepare and structure a 1:1 meeting for "$ARGUMENTS". Create an agenda, prepare talking points, and capture action items.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"leadership-one-on-one","workflow":"leadership","phase":null,"project":"<project>","event":"skipped","artifact":"<artifact file>","note":"reason not logged"}`.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

None — utility skill, run anytime.

## Process

1. **Read context:**
   - Read `references/one-on-one-template.md` for meeting structure
   - If `.singularskills/leadership/` artifacts exist, read them for team member context
   - Ask: Who is the 1:1 with? What's their role and current focus?

2. **Prepare the agenda:**
   - Check-in: conversation starters based on context
   - Their topics: space for what's on their mind
   - Progress: relevant OKRs or project updates to discuss
   - Growth: development goals to check in on
   - Feedback: anything to deliver (using SBI model)

3. **Write the artifact** to `.singularskills/leadership/<project>/one-on-one.md`

## Output

The 1:1 prep written to `.singularskills/leadership/<project>/one-on-one.md`. Present the agenda to the user.
