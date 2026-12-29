---
name: compliance-eu-ai-act
description: Assess EU AI Act compliance — inventory AI systems, classify them by risk tier, screen for prohibited practices, and check high-risk, GPAI and transparency obligations against the enforcement timeline. Use when the user builds or deploys AI used in the EU and wants to assess how their own systems are classified and what they must change to comply.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: compliance
  phase: 1
  artifact: 01-assess/
---

# EU AI Act Assessment

Assess EU AI Act compliance for "$ARGUMENTS". Classify AI systems by risk level, evaluate prohibited practice avoidance, assess high-risk system requirements, and review transparency obligations.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"compliance-eu-ai-act","workflow":"compliance","phase":1,"project":"<project>","event":"skipped","artifact":"01-assess/","note":"reason not logged"}`.

## Prerequisites

**Part of a workflow.** This skill is phase 1 (Assess) of the GRC Lifecycle workflow (`compliance`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `compliance` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own, behind its gate.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Run this skill's gate before writing: `sh <this skill's folder>/scripts/gate.sh <project> <project root>`, where `<project root>` is the folder that contains `.singularskills/` (use `.` when you are already there). If it exits non-zero, stop and tell the user what it printed, unless `--skip-checks` was given (see Arguments). On a refusal, before you stop, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"compliance-eu-ai-act","workflow":"compliance","phase":1,"project":"<project>","event":"refused","artifact":"01-assess/","note":"<what the gate printed>"}`. Once the gate has passed, or under `--skip-checks` once you have appended the `skipped` line, append this line before you start work: `{"ts":"<ISO timestamp>","skill":"compliance-eu-ai-act","workflow":"compliance","phase":1,"project":"<project>","event":"started","artifact":"01-assess/","note":""}`.

Read `.singularskills/compliance/<project>/00-scope.md`. If this file does not exist, tell the user:

> Phase 0 (Scope) has not been completed for "<project>". Run `/compliance-regulatory-landscape <project>` first, or use `--skip-checks` to bypass.

## Process

1. **Read context files:**
   - Read `references/grc-lifecycle-guide.md` for GRC methodology reference
   - Read `references/assessment-template.md` for output structure
   - Read `.singularskills/compliance/<project>/00-scope.md` for scope and control framework context

2. **AI system inventory and risk classification:**
   - Inventory all AI systems deployed or under development
   - Decide for each system whether the user is provider or deployer (or both); the duties differ
   - Classify each system by EU AI Act risk level:
     - **Unacceptable risk (prohibited, Art 5):** harmful manipulation; exploiting vulnerabilities; social scoring; predicting crime from profiling alone; untargeted scraping of facial images; inferring emotions at work or in education (except for medical or safety reasons); biometric categorisation by sensitive traits; real-time remote biometric identification in public spaces for law enforcement (narrow exceptions); non-consensual intimate content; child sexual abuse material
     - **High-risk (Art 6):** (a) Annex III systems (biometrics, critical infrastructure, education, employment, essential services, law enforcement, migration, justice and democratic processes), unless the provider documents that Art 6(3) exempts them (never available when the system profiles people); (b) AI that is an Annex I product or its safety component, where that product must undergo third-party conformity assessment for health or safety risks (Art 6(1)-(1c))
     - **Transparency risk, also called limited risk (Art 50):** chatbots, emotion recognition and biometric categorisation, deep fakes, AI-generated content. These duties add to the other tiers: emotion recognition and biometric categorisation by sensitive attributes are also in Annex III
     - **Minimal risk:** voluntary codes of conduct
   - Document classification rationale for each system

3. **Prohibited practices assessment:**
   - Check all AI systems against the prohibited practices list (Art 5)
   - Assess subliminal manipulation techniques, exploitation of vulnerabilities
   - Review social scoring that leads to unjustified, disproportionate or out-of-context detrimental treatment (Art 5(1)(c)), and crime-risk prediction based solely on profiling or personality traits (Art 5(1)(d))
   - Check generative systems for realistic intimate or sexually explicit material of an identifiable person without explicit consent (Art 5(1)(ba)) and for child sexual abuse material (Art 5(1)(bb)). Supplying a system is prohibited where this is its intended purpose, or a reasonably foreseeable and reproducible outcome without adequate safeguards; using one is prohibited where the deployer's purpose is to make such material (Art 5(1a))
   - Evaluate real-time remote biometric identification usage and exemptions
   - Document any systems requiring immediate remediation or discontinuation

4. **High-risk system requirements (if applicable):**
   - **Provider and deployer duties:** check provider duties (Art 16) and deployer duties (Art 26). A fundamental rights impact assessment (Art 27; Annex III systems only, except critical infrastructure) is required only from public bodies, private entities providing public services, and deployers using AI for credit scoring or for life or health insurance risk and pricing
   - **Risk management system (Art 9):** Assess continuous risk identification, estimation, evaluation, and mitigation throughout the AI lifecycle
   - **Data governance (Art 10):** Evaluate training, validation, and testing data quality, relevance, representativeness, and bias examination
   - **Technical documentation (Art 11):** Review documentation completeness for demonstrating conformity
   - **Record-keeping (Art 12):** Assess automatic logging capabilities for traceability
   - **Transparency to deployers (Art 13):** Evaluate instructions for use, intended purpose, accuracy levels, and known limitations
   - **Human oversight (Art 14):** Assess whether the people assigned can understand and monitor the system, resist over-relying on it (automation bias), interpret its output, override it and stop it
   - **Accuracy, robustness, cybersecurity (Art 15):** Evaluate performance metrics, resilience to errors, and security measures

5. **General-purpose AI model obligations:**
   - Determine whether the user provides a GPAI model (Art 51-56). Using someone else's model does not by itself create these duties; if the user modifies a model, check the Commission's GPAI guidelines
   - Assess technical documentation and information sharing obligations
   - Check the policy to comply with Union copyright law, including text-and-data-mining opt-outs (Art 53(1)(c)), and the public summary of training content (Art 53(1)(d))
   - For GPAI with systemic risk: assess model evaluation, adversarial testing, incident reporting, and cybersecurity requirements

6. **Transparency obligations:**
   - Assess AI interaction disclosure (Art 50(1)): people must be informed that they are interacting with AI, unless it is obvious
   - Evaluate emotion recognition and biometric categorization disclosure
   - Review disclosure of deep fakes, and of AI-generated text published to inform the public on matters of public interest unless it had human review or editorial control and someone holds editorial responsibility (Art 50(4), deployers)
   - Assess machine-readable marking of synthetic audio, image, video and text (Art 50(2), providers), except for assistive standard editing or output that does not substantially alter the input

7. **Conformity assessment and registration:**
   - Determine applicable conformity assessment procedure (self-assessment or third-party)
   - Assess EU database registration requirements
   - Evaluate CE marking requirements for high-risk systems
   - Review the EU authorised representative for non-EU providers of high-risk systems (Art 22) and of GPAI models (Art 54)

8. **Timeline and phased enforcement:**
   - Map current compliance against these dates. Source: Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744 (Digital Omnibus on AI), in force since 27 July 2026. Checked against the official sources on 2026-12-28.

     | Applies from | What |
     | --- | --- |
     | 2 Feb 2025 | Prohibited practices (Art 5) |
     | 2 Aug 2025 | GPAI model obligations (Chapter V); models placed on the market before that date have until 2 Aug 2027 |
     | 2 Aug 2026 | Everything without its own date, including the transparency obligations (Art 50) |
     | 2 Dec 2026 | The two prohibitions added in 2026 (Art 5(1)(ba) and (bb)); the end of the grace period for machine-readable marking (Art 50(2)) of generative systems already on the market before 2 Aug 2026 |
     | 2 Dec 2027 | High-risk Annex III systems |
     | 2 Aug 2028 | High-risk Annex I products (for Section B products, such as machinery, vehicles and aircraft, the requirements come mainly through the product's own law) |

   - High-risk systems already on the market before their date are covered only once their design changes significantly; systems intended for public authorities must comply by 2 Aug 2030
   - Identify time-critical compliance activities
   - Assess readiness for applicable enforcement phases

9. **Write the artifact** to `.singularskills/compliance/<project>/01-assess/eu-ai-act.md` following the assessment template structure with:
    - **AI System Inventory** — complete inventory with risk classification per system
    - **Prohibited Practices** — screening results and any systems requiring action
    - **High-Risk Requirements** — assessment per Art 9-15 requirement for each high-risk system
    - **GPAI Obligations** — general-purpose AI model compliance status
    - **Transparency** — disclosure and labeling obligations coverage
    - **Conformity and Registration** — assessment procedure readiness
    - **Enforcement Timeline** — phased compliance readiness map
    - **Evidence Inventory** — existing evidence and evidence gaps
    - **Remediation Priorities** — ranked list of gaps to address

## Output

The EU AI Act assessment written to `.singularskills/compliance/<project>/01-assess/eu-ai-act.md`. Present a summary to the user highlighting:
- Number of AI systems inventoried and risk classification distribution
- Any prohibited practice concerns requiring immediate action
- High-risk system compliance readiness score — score = (Compliant + 0.5 × Partial) ÷ applicable requirements (N/A excluded), as a percentage
- Top 3 gaps requiring remediation

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"compliance-eu-ai-act","workflow":"compliance","phase":1,"project":"<project>","event":"finished","artifact":"01-assess/","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `passed` when the gate ran clean and `skipped` under `--skip-checks`):

```yaml
---
skill: compliance-eu-ai-act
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
