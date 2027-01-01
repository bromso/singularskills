---
name: branding-visual
description: Define a brand's visual identity — logo usage rules and variations, a color palette with contrast ratios, typography and type scale, and photography, illustration and icon style. Use when the user needs to settle their brand colors, fonts, logo rules or imagery style, or formalize the visual assets they already have.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: branding
  phase: 4
  artifact: 04-visual.md
---

# Visual Identity

Define the visual identity system for "$ARGUMENTS". Create specifications for logo usage, color palette, typography, and imagery that express the brand visually.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"branding-visual","workflow":"branding","phase":4,"project":"<project>","event":"skipped","artifact":"04-visual.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the brand, a client's too, never a competitor, an agency or a person. When the first word typed is not its name, use the only folder in `.singularskills/branding/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

## Prerequisites

**Part of a workflow.** This skill is phase 4 (Visual) of the Brand Identity Process workflow (`branding`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `branding` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"branding-visual","workflow":"branding","phase":4,"project":"<project>","event":"started","artifact":"04-visual.md","note":""}`.

Read `.singularskills/branding/<project>/02-strategy.md` and `.singularskills/branding/<project>/03-verbal.md`, each when it exists.

**When an earlier file is missing,** use what the user gives instead: a file, a page, an export or an answer. Do what was asked now, say in your reply what you took for granted, and ask there, once, only for what would change the result: the logo, colours and typefaces in use, and where they are used. List what is missing under **Open questions** and never fill it with a guess. Ask first only when nothing useful can be written without the answer.

## Process

1. **Read context files:**
   - Read `.singularskills/branding/<project>/02-strategy.md`, when it exists, for personality and positioning
   - Read `.singularskills/branding/<project>/03-verbal.md`, when it exists, for voice and tone

2. **If the user has existing assets:**
   - Review logo files in `.singularskills/branding/<project>/assets/logo/`
   - Review fonts in `.singularskills/branding/<project>/assets/fonts/`
   - Review imagery in `.singularskills/branding/<project>/assets/imagery/`
   - Document and formalize what exists

3. **If creating from scratch, define:**

   **Logo usage rules:**
   - Minimum size, clear space requirements
   - Approved variations (primary, icon, monochrome, reversed)
   - Prohibited uses
   - Ask the user to provide/create logo files and place in `.singularskills/branding/<project>/assets/logo/`

   **Color palette:**
   - Primary colors (2-3) with hex, RGB values
   - Secondary colors (2-4) with hex, RGB values
   - Neutral colors for backgrounds and text
   - Accessibility: contrast ratios for text on each background

   **Typography:**
   - Primary typeface: name, weights, usage (headings vs. body)
   - Secondary typeface (if needed)
   - Type scale: sizes, weights, line heights for each level
   - Ask the user to provide font files and place in `.singularskills/branding/<project>/assets/fonts/`

   **Imagery style:**
   - Photography style (mood, composition, subjects)
   - Illustration style (if applicable)
   - Icon style
   - Do's and don'ts

4. **Write the artifact** to `.singularskills/branding/<project>/04-visual.md`. When the file exists, read it first and keep what this request does not change.

## Output

The visual identity written to `.singularskills/branding/<project>/04-visual.md`. Present a summary to the user highlighting:
- Primary color palette
- Typography choices
- Logo variations defined
- Imagery direction

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"branding-visual","workflow":"branding","phase":4,"project":"<project>","event":"finished","artifact":"04-visual.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: branding-visual
workflow: branding
phase: 4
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
