---
name: branding-strategy
description: Define a brand platform — purpose, vision, mission, values, positioning, personality and differentiation. Use when the user asks what their brand stands for, what personality it should have, or how it should stand apart from competitors. Not for voice, product messaging or critiquing a strategy; see /branding-verbal, /marketing-product-marketing-context or /coaching-strategy.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: branding
  phase: 2
  artifact: 02-strategy.md
---

# Strategy

Define the brand strategy for "$ARGUMENTS". Synthesize discovery findings into a clear positioning, values, personality, and differentiation framework.

See also `/marketing-product-marketing-context` for the product positioning, messaging framework and go-to-market context built on this brand platform.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"branding-strategy","workflow":"branding","phase":2,"project":"<project>","event":"skipped","artifact":"02-strategy.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the brand, a client's too, never a competitor, an agency or a person. When the first word typed is not its name, use the only folder in `.singularskills/branding/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

## Prerequisites

**Part of a workflow.** This skill is phase 2 (Strategy) of the Brand Identity Process workflow (`branding`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `branding` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"branding-strategy","workflow":"branding","phase":2,"project":"<project>","event":"started","artifact":"02-strategy.md","note":""}`.

Read `.singularskills/branding/<project>/01-discover.md`, when it exists.

**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: who the brand is for, what it offers them, and what the owner has already decided. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer.

## Process

1. **Read context files:**
   - Read `.singularskills/branding/<project>/01-discover.md`, when it exists, for research findings
   - Read `references/brand-platform-template.md` for output structure
   - Read `references/brand-prism-guide.md` for the six brand facets

2. **Define brand purpose, vision, and mission:**
   - Purpose: why does this brand exist?
   - Vision: where is the brand going?
   - Mission: what does it do, for whom, and how?

3. **Define brand values:**
   - 3-5 core values that guide all brand decisions
   - For each value: description and how it manifests in behavior

4. **Craft positioning statement:**
   - For [target audience] who [need], [brand] is the [category] that [benefit] because [reason]

5. **Define brand personality:**
   - 3-5 personality traits (e.g., bold, approachable, expert, playful)
   - For each trait: how it influences communication

6. **Map competitive differentiation:**
   - What sets this brand apart from each key competitor?
   - The unique value proposition

7. **Write the artifact** to `.singularskills/branding/<project>/02-strategy.md` following the brand platform template. When the file exists, read it first and keep what this request does not change.

## Output

The brand strategy written to `.singularskills/branding/<project>/02-strategy.md`. Present a summary to the user highlighting:
- The positioning statement
- Core values
- Key personality traits
- Primary differentiator

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"branding-strategy","workflow":"branding","phase":2,"project":"<project>","event":"finished","artifact":"02-strategy.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: branding-strategy
workflow: branding
phase: 2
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
