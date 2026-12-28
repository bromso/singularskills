---
name: leadership-conflict
description: Resolve a conflict between team members by mapping each side's interests, finding the root cause and planning a facilitated conversation with ground rules and follow-up. Use when two people on the user's team keep clashing, or a disagreement is hurting the team's work.
metadata:
  argument-hint: "[project] [--skip-checks]"
---

# Conflict Resolution

Work through a team conflict for "$ARGUMENTS". Understand perspectives, find common ground, and reach a constructive resolution.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"leadership-conflict","workflow":"leadership","phase":null,"project":"<project>","event":"skipped","artifact":"<artifact file>","note":"reason not logged"}`.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

None — utility skill, run anytime.

## Process

1. **Understand the conflict:**
   - Ask: Who is involved? What happened? How long has this been going on?
   - What's the surface disagreement vs. the underlying issue?
   - What has already been tried?

2. **Map perspectives:**
   - What does each party want? What are their concerns?
   - What are the shared interests?
   - Where is there genuine disagreement vs. miscommunication?

3. **Identify the root cause:**
   - Is this about: roles/ownership, priorities, communication style, values, or resources?
   - Is there a structural issue that enables this conflict?

4. **Develop resolution options:**
   - Find solutions that address both parties' core concerns
   - Identify compromises and trade-offs
   - Determine if structural changes are needed (clearer ownership, process changes)

5. **Plan the conversation:**
   - How to facilitate a constructive discussion
   - Ground rules (listen first, focus on behavior not character, seek solutions)
   - Expected outcome and follow-up

6. **Write the artifact** to `.singularskills/leadership/<project>/conflict-resolution.md`

## Output

The resolution plan written to `.singularskills/leadership/<project>/conflict-resolution.md`. Present the approach to the user.
