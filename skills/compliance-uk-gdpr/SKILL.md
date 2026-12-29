---
name: compliance-uk-gdpr
description: Assess UK GDPR compliance — divergences from EU GDPR, ICO expectations, UK transfer mechanisms (IDTA and addendum), PECR cookie and marketing rules, and UK breach reporting. Use when the user processes personal data of people in the UK and wants to assess what their own program must change for UK GDPR and PECR beyond EU GDPR.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: compliance
  phase: 1
  artifact: 01-assess/
---

# UK GDPR Assessment

Assess UK General Data Protection Regulation compliance for "$ARGUMENTS". Evaluate UK-specific divergences from EU GDPR, ICO requirements, and UK international transfer mechanisms.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"compliance-uk-gdpr","workflow":"compliance","phase":1,"project":"<project>","event":"skipped","artifact":"01-assess/","note":"reason not logged"}`.

## Prerequisites

**Part of a workflow.** This skill is phase 1 (Assess) of the GRC Lifecycle workflow (`compliance`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `compliance` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own, behind its gate.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Run this skill's gate before writing: `sh <this skill's folder>/scripts/gate.sh <project> <project root>`, where `<project root>` is the folder that contains `.singularskills/` (use `.` when you are already there). If it exits non-zero, stop and tell the user what it printed, unless `--skip-checks` was given (see Arguments). On a refusal, before you stop, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"compliance-uk-gdpr","workflow":"compliance","phase":1,"project":"<project>","event":"refused","artifact":"01-assess/","note":"<what the gate printed>"}`. Once the gate has passed, or under `--skip-checks` once you have appended the `skipped` line, append this line before you start work: `{"ts":"<ISO timestamp>","skill":"compliance-uk-gdpr","workflow":"compliance","phase":1,"project":"<project>","event":"started","artifact":"01-assess/","note":""}`.

Read `.singularskills/compliance/<project>/00-scope.md`. If this file does not exist, tell the user:

> Phase 0 (Scope) has not been completed for "<project>". Run `/compliance-regulatory-landscape <project>` first, or use `--skip-checks` to bypass.

## Process

1. **Read context files:**
   - Read `references/grc-lifecycle-guide.md` for GRC methodology reference
   - Read `references/assessment-template.md` for output structure
   - Read `.singularskills/compliance/<project>/00-scope.md` for scope and control framework context

2. **UK GDPR applicability and divergences:**
   - Assess whether UK GDPR applies (UK establishment, offering goods/services to UK, monitoring UK individuals)
   - Identify areas where UK GDPR diverges from EU GDPR
   - Review ICO as the supervisory authority and its enforcement approach
   - Assess dual compliance obligations if both EU and UK GDPR apply

3. **Lawful basis and consent (UK approach):**
   - Assess lawful basis per processing activity under UK GDPR
   - Evaluate UK-specific legitimate interest balancing test (ICO three-part test)
   - Review age of consent for information society services (13 in UK vs 16 in EU)
   - Assess Age Appropriate Design Code (Children's Code) applicability

4. **International transfers (UK mechanisms):**
   - Map all transfers outside the UK
   - Assess UK adequacy decisions (which countries have UK adequacy)
   - Evaluate UK International Data Transfer Agreement (IDTA) usage
   - Review UK addendum to EU Standard Contractual Clauses
   - Assess UK Transfer Risk Assessments (TRAs)
   - Evaluate transfers between UK and EEA (bridging provisions)

5. **PECR (Privacy and Electronic Communications Regulations):**
   - Assess cookie consent compliance (PECR requirements)
   - Evaluate direct marketing consent (email, SMS, phone)
   - Review electronic communication security obligations
   - Assess cookie banner implementation and consent mechanisms

6. **UK-specific governance:**
   - Assess DPO appointment under UK GDPR
   - Review ICO registration (data protection fee)
   - Evaluate UK representative appointment (if required for non-UK organizations)
   - Assess records of processing activities

7. **Breach notification (UK requirements):**
   - Assess breach notification to the Information Commission (formerly the Information Commissioner's Office, ICO): without undue delay and, where feasible, within 72 hours of becoming aware, unless a risk to individuals is unlikely; give reasons if later; information may follow in phases. Checked against the official sources on 2026-12-28.
   - For providers of public electronic communications services only (telecoms, internet providers): assess the PECR reg. 5A duty to notify any personal data breach within 72 hours of becoming aware, where feasible, and affected subscribers without undue delay if they are likely to be adversely affected
   - Evaluate data subject notification procedures
   - Review breach severity assessment aligned with ICO guidance
   - Check breach register maintenance

8. **Write the artifact** to `.singularskills/compliance/<project>/01-assess/uk-gdpr.md` following the assessment template structure with:
   - **UK Applicability** — territorial scope and dual compliance assessment
   - **Divergence Analysis** — UK vs EU GDPR differences with compliance impact
   - **Lawful Basis Assessment** — UK-specific approach including legitimate interest
   - **Transfer Mechanisms** — IDTA, UK addendum, adequacy, TRA status
   - **PECR Compliance** — cookies, direct marketing, electronic communications
   - **ICO Governance** — registration, DPO, representative requirements
   - **Breach Readiness** — ICO notification capability
   - **Evidence Inventory** — existing evidence and evidence gaps
   - **Remediation Priorities** — ranked list of gaps to address

## Output

The UK GDPR assessment written to `.singularskills/compliance/<project>/01-assess/uk-gdpr.md`. Present a summary to the user highlighting:
- Overall UK GDPR compliance score — score = (Compliant + 0.5 × Partial) ÷ applicable requirements (N/A excluded), as a percentage
- Key divergences from EU GDPR requiring separate compliance effort
- PECR compliance status
- Top 3 gaps requiring remediation

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"compliance-uk-gdpr","workflow":"compliance","phase":1,"project":"<project>","event":"finished","artifact":"01-assess/","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `passed` when the gate ran clean and `skipped` under `--skip-checks`):

```yaml
---
skill: compliance-uk-gdpr
workflow: compliance
phase: 1
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: <passed|skipped>
---
```

End the artifact with `## Decisions` and `## Open questions`, in this shape:

```markdown
## Decisions
- <what was chosen> — <why> — <what was rejected>

## Open questions
- <what the next phase or a reviewer must settle>
```

End the artifact with this paragraph, verbatim:

> **Not legal or audit advice.** This artifact supports preparation for compliance work; certification, attestation and regulatory conclusions require a qualified auditor or counsel.
