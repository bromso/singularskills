---
name: project-management-decision-log
description: Document a project decision — question, constraints, alternatives with pros, cons and reversibility, the choice and rationale, and when to revisit. Use when the team has made or is making a project, technical or process call and wants a record of why. Not for a legal call and its accepted risk, or coaching on a management call; see /legal-decision-memo or /leadership-decision.
metadata:
  argument-hint: "[project] [--skip-checks]"
---

# Decision Log

Document a decision for "$ARGUMENTS" with full context, alternatives considered, and rationale. Capture the decision question, constraints, options evaluated, final choice, and conditions for revisiting.

See also `/legal-decision-memo` for recording a legal decision with its accepted risk and approvers, rather than a project or technical call.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"project-management-decision-log","workflow":"project-management","phase":null,"project":"<project>","event":"skipped","artifact":"<artifact file>","note":"<reason or \"none given\">"}`.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

None — this is a utility skill. It can be run at any time, with or without existing project artifacts.

If `.singularskills/project-management/<project>/` exists, read any available artifacts for context. If it does not exist, proceed based on information the user provides.

## Process

1. **Gather context:**
   - If `.singularskills/project-management/<project>/decision-log.md` exists, read it for previous decisions and established patterns
   - If `.singularskills/project-management/<project>/` exists, read available artifacts for project scope and constraints
   - Understand what decision needs to be made — ask the user if not clear

2. **Capture the decision question clearly:**
   - Frame the decision as a specific question: "Should we X or Y?" or "How should we approach Z?"
   - A vague decision question leads to a vague decision — sharpen it until it is precise
   - Note the urgency: is this blocking work? can it wait for more information?
   - Identify who needs to be involved in making this decision

3. **Document context and constraints:**
   - **Why is this decision needed now?** — what triggered it (new requirement, technical discovery, timeline pressure, team feedback)
   - **What constraints apply?** — budget, timeline, technical limitations, team skills, organizational policies, compliance requirements
   - **What assumptions are we making?** — state them explicitly so they can be challenged
   - **What do we already know?** — relevant data, prior experience, industry standards, previous decisions that constrain this one
   - **What don't we know?** — gaps in information, uncertainties that affect the decision

4. **List alternatives considered (minimum 2-3):**
   - Always include at least 2-3 genuine alternatives — if there is only one option, the decision is already made
   - Include "do nothing" or "defer" as an explicit option when applicable
   - For each alternative, provide a brief description of what it entails
   - Ensure alternatives are meaningfully different, not just minor variations

5. **Evaluate each alternative with pros and cons:**
   - For each alternative, list:
     - **Pros** — benefits, advantages, what it enables
     - **Cons** — drawbacks, risks, what it costs or constrains
     - **Effort** — rough estimate of implementation cost (time, money, complexity)
     - **Reversibility** — how easy is it to change course later? (one-way door vs. two-way door)
   - Use consistent evaluation criteria across all alternatives for fair comparison
   - Note any strong opinions or preferences from team members or stakeholders

6. **Record the final decision and rationale:**
   - State the decision clearly in one sentence
   - Explain why this option was chosen over the others — what tipped the balance?
   - Acknowledge trade-offs: what are we giving up with this choice?
   - If the decision was contentious, note dissenting views respectfully
   - Record the decision-making method used (consensus, leader decides, majority vote, delegation)

7. **Note who made or approved the decision and when:**
   - **Decision maker(s)** — who had the final say
   - **Consulted** — who provided input
   - **Informed** — who needs to know about this decision
   - **Date** — when the decision was made
   - **Effective date** — when the decision takes effect (if different from decision date)

8. **Define review and revisit conditions:**
   - Under what circumstances should this decision be reconsidered?
   - Examples: "If X assumption proves wrong," "If costs exceed Y," "After Z months of experience," "If the team grows beyond N people"
   - Set a review date if applicable (e.g., "Revisit in 3 months")
   - Note any one-way-door aspects: after what point is this decision effectively irreversible?

9. **Tag with relevant area:**
   - Categorize the decision: architecture, process, product, team, tooling, vendor, security, compliance, or other relevant area
   - Tags help when searching for related decisions later

10. **Write the artifact** — append to `.singularskills/project-management/<project>/decision-log.md` under a `## Decision [N]: [Decision Title]` section. Create the file with a `# Decision Log — <project>` heading if it does not exist; if a `## Decision [N]: [Decision Title]` section already exists, replace only that section. The section contains:
    - **Date** — when the decision was made
    - **Status** — decided, superseded, or under review
    - **Area** — category tag
    - **Question** — the decision question
    - **Context** — constraints and background
    - **Alternatives Considered** — each option with pros, cons, effort, and reversibility
    - **Decision** — the chosen option and rationale
    - **Decision Makers** — who decided, consulted, and informed
    - **Revisit Conditions** — when to reconsider

## Output

Decision appended to `.singularskills/project-management/<project>/decision-log.md`. Present a summary highlighting:
- Decision question and chosen option
- Key rationale (why this over alternatives)
- Main trade-off acknowledged
- Revisit conditions
