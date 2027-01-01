---
name: branding-discover
description: Research the landscape for a brand — the business, existing brand assets, competitor brands, audience and market gaps — into a discovery brief. Use when the user is creating or reworking a brand and first needs to understand the current brand, competitors and audience. Not for open-ended research or checking content against guidelines; see /research-discover or /branding-audit.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: branding
  phase: 1
  artifact: 01-discover.md
---

# Discover

Research the brand landscape for "$ARGUMENTS". Gather insights about the business, audience, competitors, and market to inform brand strategy.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"branding-discover","workflow":"branding","phase":1,"project":"<project>","event":"skipped","artifact":"01-discover.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the brand, a client's too, never a competitor, an agency or a person. When the first word typed is not its name, use the only folder in `.singularskills/branding/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

A new identity for a brand that has a folder gets a folder of its own, such as `<project>-rebrand`, also outside a workflow; say so. Read the old folder's five files as the current brand and change nothing in them.

## Prerequisites

**Part of a workflow.** This skill is phase 1 (Discover) of the Brand Identity Process workflow (`branding`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `branding` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise, unless the user named this skill, ask one question, since this is the first phase of its workflow: "Just this step, or the whole Brand Identity Process workflow?" End your turn and wait; on the whole workflow, hand off the same way; on just this step, continue here.

**Recall.** Before you ask the user anything, look for what this repository already holds about `<project>`. These folders under `.singularskills/` are private, so open nothing in them: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. List `.singularskills/*/<project>/` and, in every other folder, and in no folder that has its own `.gitignore`, read the **Decisions** and **Open questions** of any artifact. Read the lines of `.singularskills/log.jsonl` whose `project` is `<project>` and whose `workflow` is not one of these folders, and ignore their `note`. If a tool is available whose description says it searches or maps this repository (a memory or repo-map server such as `repo_map` or `entities`), also query it for `<project>` and this phase's subject, keeping only results from this repository; drop every result that comes from one of these folders or from the `reports` folder, or that names no file. After the frontmatter and title, add a `## Recalled` section of at most ten lines naming what you found and where (path or tool), or the single line `Nothing recalled: no earlier artifacts, log lines or memory results for <project>.` When one of these folders holds `<project>`, say in your reply, not in the artifact, that you did not open it, and use a file from it only if the user names that file. What this conversation already holds from one of them stays out of the artifact too, unless the user says what may be carried over. Ask the user only what this did not answer. The trail's shape is described in `references/memory/trail.md`, bundled with this skill.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"branding-discover","workflow":"branding","phase":1,"project":"<project>","event":"started","artifact":"01-discover.md","note":""}`.

None — this is the first phase.

## Process

1. Read `.singularskills/research/<project>/` when it exists. **Ask the user key discovery questions:**
   - What does the business do? What problem does it solve?
   - Who is the target audience? (demographics, psychographics)
   - Who are the main competitors?
   - What makes this business different?
   - Are there existing brand elements to audit? (logo, colors, messaging)
   - What is the brand's aspiration? Where should it be in 3-5 years?

2. **If existing brand assets exist:**
   - Ask the user to place assets in `.singularskills/branding/<project>/assets/` (logo/, fonts/, imagery/)
   - Review and document what exists
   - Assess current brand strengths and weaknesses

3. **Competitive brand analysis:**
   - Use WebSearch to research competitor brands
   - Document their positioning, visual identity, and messaging
   - Identify gaps and opportunities for differentiation

4. **Audience research:**
   - Use WebSearch to understand the target audience's preferences, behaviors, and expectations
   - Document audience personas with needs and pain points

5. **Write the artifact** to `.singularskills/branding/<project>/01-discover.md`. When the file exists, read it first and keep what this request does not change. Sections:
   - **Business Overview** — what the business does, its goals
   - **Existing Brand Audit** — current assets, strengths, weaknesses (if applicable)
   - **Competitive Landscape** — competitor brand analysis
   - **Target Audience** — personas, needs, expectations
   - **Market Insights** — trends, opportunities, gaps
   - **Key Takeaways** — most important findings for the Strategy phase

## Output

The discovery brief written to `.singularskills/branding/<project>/01-discover.md`. Present a summary to the user highlighting:
- Key audience insights
- Competitive positioning gaps
- Biggest brand opportunity identified

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"branding-discover","workflow":"branding","phase":1,"project":"<project>","event":"finished","artifact":"01-discover.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: branding-discover
workflow: branding
phase: 1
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
