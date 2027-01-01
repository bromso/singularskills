---
name: branding-verbal
description: Develop a brand's verbal identity — voice, tone per context, messaging pillars, taglines and style rules. Use when the user wants to define how their brand sounds, settle on a tagline, or align tone across channels. Not for positioning and personality, or product messaging per audience; see /branding-strategy or /marketing-product-marketing-context.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: branding
  phase: 3
  artifact: 03-verbal.md
---

# Verbal Identity

Develop the verbal identity for "$ARGUMENTS". Create the voice, tone, messaging framework, and language guidelines that bring the brand personality to life in words.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"branding-verbal","workflow":"branding","phase":3,"project":"<project>","event":"skipped","artifact":"03-verbal.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the brand, a client's too, never a competitor, an agency or a person. When the first word typed is not its name, use the only folder in `.singularskills/branding/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

## Prerequisites

**Part of a workflow.** This skill is phase 3 (Verbal) of the Brand Identity Process workflow (`branding`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `branding` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"branding-verbal","workflow":"branding","phase":3,"project":"<project>","event":"started","artifact":"03-verbal.md","note":""}`.

Read `.singularskills/branding/<project>/01-discover.md` and `.singularskills/branding/<project>/02-strategy.md`, each when it exists.

**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: who reads the texts, and two or three of the brand's own texts. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer.

## Process

1. **Read context files:**
   - Read `.singularskills/branding/<project>/01-discover.md`, when it exists, for audience insights
   - Read `.singularskills/branding/<project>/02-strategy.md`, when it exists, for personality, values, and positioning

2. **Define brand voice:**
   - Voice is consistent — it's WHO the brand is
   - Describe the voice using the personality traits from Strategy
   - Provide "We are / We are not" examples
   - Example: "We are confident but not arrogant. We are friendly but not casual."

3. **Define tone variations:**
   - Tone adapts to context — it's HOW the brand speaks in different situations
   - Define tone for: marketing, support, social media, formal communications, error messages
   - For each context: tone description + example copy

4. **Create messaging pillars:**
   - 3-5 key messages the brand consistently communicates
   - For each pillar: headline, supporting statement, proof point

5. **Develop tagline/endline options:**
   - Generate 3-5 tagline candidates
   - Evaluate each against the positioning and personality
   - Recommend the strongest option

6. **Language guidelines:**
   - Preferred vocabulary and phrases
   - Words and phrases to avoid
   - Grammar and style preferences (e.g., Oxford comma, contractions, capitalization)

7. **Write the artifact** to `.singularskills/branding/<project>/03-verbal.md`. When the file exists, read it first and keep what this request does not change.

## Output

The verbal identity written to `.singularskills/branding/<project>/03-verbal.md`. Present a summary to the user highlighting:
- Voice description in one sentence
- Top tagline recommendation
- Messaging pillars overview

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"branding-verbal","workflow":"branding","phase":3,"project":"<project>","event":"finished","artifact":"03-verbal.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: branding-verbal
workflow: branding
phase: 3
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: none
---
```

End the artifact with `## Decisions` and `## Open questions`, in this shape:

```markdown
## Decisions
- <what was chosen> — <why> — <what was rejected>

## Open questions
- <what the next phase or a reviewer must settle>
```
