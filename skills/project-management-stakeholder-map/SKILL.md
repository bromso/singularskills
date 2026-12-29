---
name: project-management-stakeholder-map
description: Map a project's stakeholders on a power and interest grid with a communication plan per group, RACI for key decisions and escalation paths. Use when the user needs to work out who to keep informed, who approves what and how often to talk to each group. Not for writing a specific update; see /project-management-stakeholder-update.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: project-management
  phase: 0
  artifact: 00-initiate.md
  replaced-by: project-management-create stakeholder-map, project-management-create raci-matrix
---

# Stakeholder Map

Identify and map all stakeholders for "$ARGUMENTS". Classify them by power and interest, define communication plans per group, and map decision-making authority and escalation paths.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"project-management-stakeholder-map","workflow":"project-management","phase":0,"project":"<project>","event":"skipped","artifact":"00-initiate.md","note":"<reason or \"none given\">"}`.

## Prerequisites

**Part of a workflow.** This skill is phase 0 (Initiate) of the Scrum workflow (`project-management`). First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and `"workflow":"project-management"`, and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `project-management` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise, unless the user names the file `00-initiate.md`, do not continue here: outside a run another skill makes this document. Invoke the `project-management-create` skill with the project first, then `stakeholder-map` (or `raci-matrix`, when that fits the request better), then anything else typed, without flags; with no project typed, leave it out.

**Recall.** Before you ask the user anything, look for what this repository already holds about `<project>`. These folders under `.singularskills/` are private, so open nothing in them: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. List `.singularskills/*/<project>/` and, in every other folder, and in no folder that has its own `.gitignore`, read the **Decisions** and **Open questions** of any artifact. Read the lines of `.singularskills/log.jsonl` whose `project` is `<project>` and whose `workflow` is not one of these folders, and ignore their `note`. If a tool is available whose description says it searches or maps this repository (a memory or repo-map server such as `repo_map` or `entities`), also query it for `<project>` and this phase's subject, keeping only results from this repository; drop every result that comes from one of these folders or from the `reports` folder, or that names no file. After your section's italic line, add a `### Recalled` subsection of at most ten lines naming what you found and where (path or tool), or the single line `Nothing recalled: no earlier artifacts, log lines or memory results for <project>.` When one of these folders holds `<project>`, say in your reply, not in the artifact, that you did not open it, and use a file from it only if the user names that file. What this conversation already holds from one of them stays out of the artifact too, unless the user says what may be carried over. Ask the user only what this did not answer. The trail's shape is described in `references/memory/trail.md`, bundled with this skill.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"project-management-stakeholder-map","workflow":"project-management","phase":0,"project":"<project>","event":"started","artifact":"00-initiate.md","note":""}`.

None — this is a Phase 0 (Initiate) skill and can run first.

## Process

1. **Read existing context:**
   - Read `.singularskills/project-management/<project>/00-initiate.md` if it exists (for project charter context)

2. **Identify all stakeholders:**
   - **Internal stakeholders:** project sponsor, product owner, development team, management, operations, support, finance
   - **External stakeholders:** customers, end users, partners, vendors, regulators, investors
   - For each stakeholder: name/role, organization, primary interest in the project
   - Ask: who is affected by this project? Who can affect this project?

3. **Classify using power/interest grid:**
   - **Manage Closely** (high power, high interest): key players who need active engagement — regular meetings, input on decisions, early reviews
   - **Keep Satisfied** (high power, low interest): senior stakeholders who need executive summaries — periodic updates, escalation path, no information overload
   - **Keep Informed** (low power, high interest): engaged supporters who want visibility — regular status updates, demos, feedback channels
   - **Monitor** (low power, low interest): peripheral stakeholders — minimal communication, available on request
   - Place each stakeholder in the appropriate quadrant with justification

4. **Define communication plan per group:**
   - For each quadrant, specify:
     - **Frequency:** daily, weekly, bi-weekly, monthly, as-needed
     - **Format:** standup, status report, email update, demo, 1:1 meeting, newsletter
     - **Channel:** Slack, email, meetings, dashboard, wiki
     - **Content:** what information they need and at what level of detail
   - Create a RACI-style mapping for key decisions (Responsible, Accountable, Consulted, Informed)

5. **Map decision-making authority and escalation paths:**
   - Who approves scope changes? Budget changes? Timeline changes?
   - Define escalation levels: team → Scrum Master → Product Owner → sponsor → steering committee
   - Document approval thresholds (e.g., scope changes under X hours → PO approval, over X hours → sponsor)
   - Identify single points of failure in decision-making

6. **Identify stakeholder risks:**
   - Disengaged sponsors or absent decision-makers
   - Conflicting stakeholder priorities
   - Stakeholders who may resist change
   - Missing stakeholders who should be involved

7. **Write the artifact** — append to `.singularskills/project-management/<project>/00-initiate.md` under a `## Stakeholder Map` section. Create the file with a `# Initiate — <project>` heading if it does not exist; if a `## Stakeholder Map` section already exists, replace only that section. The section contains:
   - **Stakeholder Register** — name/role, organization, interest, quadrant
   - **Power/Interest Grid** — visual grid with stakeholders placed
   - **Communication Plan** — per-quadrant frequency, format, channel, content
   - **Decision Authority** — RACI for key decisions, approval thresholds
   - **Escalation Path** — levels and triggers
   - **Stakeholder Risks** — identified risks and mitigation

## Output

Stakeholder map appended to `.singularskills/project-management/<project>/00-initiate.md`. Present a summary highlighting:
- Stakeholder count by quadrant
- Key decision-makers and their authority
- Communication cadence for each group

**Record the run.** After you have written your section, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"project-management-stakeholder-map","workflow":"project-management","phase":0,"project":"<project>","event":"finished","artifact":"00-initiate.md","note":""}`.

This artifact is shared by every skill of phase 0 (Initiate). The frontmatter is written once, by whoever creates the file: if you create it, open it with the block below (`skill` is the phase title, `started` the time of that first write; `gate` is `none`, as this phase has no gate); if it already exists, leave the block alone except to update `finished`.

```yaml
---
skill: Initiate
workflow: project-management
phase: 0
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: none
---
```

Open your `## Stakeholder Map` section with one italic line, `*<skill name> · <ISO timestamp> · gate: none*` (your skill name is `project-management-stakeholder-map`).

End your section with `### Decisions` and `### Open questions` (one level under your `## Stakeholder Map` heading, so the section stays one block), in this shape:

```markdown
### Decisions
- <what was chosen> — <why> — <what was rejected>

### Open questions
- <what the next phase or a reviewer must settle>
```
