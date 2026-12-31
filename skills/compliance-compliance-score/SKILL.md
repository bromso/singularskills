---
name: compliance-compliance-score
description: Calculate a weighted compliance score across all assessed regulations, with per-regulation and per-domain RAG ratings, weakest areas, trend and gap to target. Use when the user asks how compliant they are overall, wants a single compliance number, or asks which regulation is in the worst shape.
metadata:
  argument-hint: "[project] [--skip-checks]"
---

# Compliance Score

Calculate the overall compliance score for "$ARGUMENTS" across all assessed regulations, providing a weighted scorecard with per-regulation breakdowns and trend analysis.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"compliance-compliance-score","workflow":"compliance","phase":null,"project":"<project>","event":"skipped","artifact":"<artifact file>","note":"reason not logged"}`.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

None — this is a utility skill.

## Process

1. **Read context files:**
   - Read `references/grc-lifecycle-guide.md` for GRC methodology reference
   - Read all assessment files from `.singularskills/compliance/<project>/01-assess/` if they exist
   - Read `.singularskills/compliance/<project>/breach-readiness.md` if it exists; it replaces an older `01-assess/breach-notification.md`
   - Read `.singularskills/compliance/<project>/00-scope.md` for compliance priorities and weights (if available)

2. **Per-regulation scoring:**
   - **Status words.** The assessments use Met, Partial, Gap, Not shown and N/A. In older files: compliant, operating effectively, implemented, conforming, in place, in place with remediation, pass = Met; partial, designed effectively, partially implemented, minor nonconformity = Partial; non-compliant, gap, planned, not implemented, major nonconformity, not in place, fail = Gap; CSP managed = Met where the file names a current certification of the provider that covers it, else Partial. In an older file these words may rest on a policy or a claim alone: say so beside its result, and suggest assessing it again. A file with maturity levels or without status words gets no score: name it, and suggest `/compliance-assess <project> <framework>`.
   - Name the frameworks on the `**Frameworks to assess:**` line of `00-scope.md` that have no finished file (none, or one with frontmatter and no `## Open questions`), and the assessments whose official text was not opened, read only in part or not looked up: a line under their title says so.
   - For each regulation with a finished assessment: count the requirements by status
   - Score = (Met + 0.5 × Partial) ÷ (all rows except N/A), as a percentage
   - `Not shown` counts as 0, and is given as a number of its own beside the score: "61%, with 14 of 93 not shown by the files"
   - A duty marked *applies from* a later date is left out until that date, and listed with it
   - Document the scoring methodology transparently

3. **Weighted overall score:**
   - If compliance priorities exist (from Phase 0): use business importance weights
   - If no priorities exist: weight equally across all assessed regulations
   - Calculate weighted overall compliance score
   - Present as percentage with confidence indicator (based on assessment completeness)

4. **Analysis:**
   - Identify weakest areas — regulations or control domains with lowest scores
   - Identify strongest areas — regulations where compliance is highest
   - Calculate gap-to-target — how much improvement is needed to reach target score (e.g., 90%)
   - If previous scores exist: show trend analysis (improving, stable, declining)

5. **Scorecard presentation:**
   - Overall weighted score with RAG rating
   - Per-regulation score with RAG rating
   - Per-domain score (access control, data protection, incident response, etc.)
   - Comparison to industry benchmarks where available

6. **Present scorecard to user** with:
   - **Overall Compliance Score** — weighted score with confidence level
   - **Per-Regulation Breakdown** — individual regulation scores
   - **Weakest Areas** — domains and regulations needing the most attention
   - **Strongest Areas** — domains and regulations in good standing
   - **Trend Analysis** — improvement over time (if previous data exists)
   - **Gap-to-Target** — effort needed to reach compliance goals

## Output

The scorecard is the artifact; present it in chat and write no file. Highlight:
- Overall weighted compliance score
- Per-regulation scores with RAG ratings
- Top 3 weakest areas requiring attention
- Trend direction (if historical data available)
- Recommended next steps to improve score

End the artifact with this paragraph, verbatim:

> **Not legal or audit advice.** This artifact supports preparation for compliance work; certification, attestation and regulatory conclusions require a qualified auditor or counsel.
