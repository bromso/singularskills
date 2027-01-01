---
name: compliance-compliance-questionnaire
description: Answer a customer security or compliance questionnaire (SIG, CAIQ, VSAQ or custom) from existing compliance artifacts, flagging answers that need verification or may worry the customer. Use when a prospect or customer sends a security questionnaire or vendor assessment and the user needs it filled in.
metadata:
  argument-hint: "[project] [--skip-checks]"
---

# Compliance Questionnaire

Answer customer security and compliance questionnaires for "$ARGUMENTS" by leveraging existing compliance artifacts, evidence, and organizational knowledge to provide accurate, evidence-backed responses.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"compliance-compliance-questionnaire","workflow":"compliance","phase":null,"project":"<project>","event":"skipped","artifact":"<artifact file>","note":"reason not logged"}`.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

None — this is a utility skill.

## Process

1. **Read context files:**
   - Ask once for the company's own policies, reports and earlier answers, if the user has not named them
   - Read `references/grc-lifecycle-guide.md` for GRC methodology reference
   - Read any existing compliance artifacts in `.singularskills/compliance/<project>/` for context (if they exist)

2. **Understand the questionnaire:**
   - Identify questionnaire type — SIG (Standardized Information Gathering), CAIQ (Consensus Assessments Initiative Questionnaire), VSAQ, or custom
   - Parse questionnaire structure and question categories
   - Identify total number of questions and sections
   - Note any specific format requirements for responses

3. **Answer each question:**
   - For each question: determine the most accurate response based on current compliance posture
   - Cite existing evidence where available (SOC 2 report, ISO certificate, policies)
   - Use standard compliance language appropriate to the questionnaire type
   - For yes/no questions: answer honestly, provide brief justification
   - For descriptive questions: provide concise, factual responses with evidence references

4. **Flag and annotate:**
   - Flag questions that require internal verification before submission
   - Where an answer rests on an assessment: Met supports a yes, with the file it names. `Not shown` is never a yes: put the question under **Items Requiring Verification** with the record that would settle it
   - Identify answers that might concern the customer — provide mitigation context
   - Note questions where the organization is non-compliant — suggest compensating controls or roadmap items
   - Mark questions as N/A where genuinely not applicable (with justification)

5. **Quality assurance:**
   - Verify consistency across answers (no contradictions)
   - Ensure all questions are addressed (no blanks)
   - Check that evidence references are accurate and current
   - Review tone — professional, confident, but honest about gaps

6. **Write the internal file** to `.singularskills/compliance/<project>/questionnaire-responses.md`. If it already exists, first move it to `questionnaire-responses-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it. Its first line is "Internal. Do not send; send `questionnaire-for-customer.md`." Its sections:
   - **Questionnaire Summary** — type, customer, date, total questions
   - **Responses** — per-section answers in the customer's requested format, each with its source and what must be checked; details of a weakness stay in the source
   - **Items Requiring Verification** — flagged questions needing internal review
   - **Customer Concern Areas** — potential concerns with mitigation context
   - **Evidence References** — index of all evidence cited in responses

7. **Write the customer's file** to `.singularskills/compliance/<project>/questionnaire-for-customer.md`, or to the file the user names: the answers in the customer's format and the names of the evidence, and nothing about verification, concerns or weak spots beyond the honest answer to the question. If it already exists, first move it to `questionnaire-for-customer-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on), unless you wrote it earlier in this conversation and the user has not said that it was sent; then replace it.
   - A question that still needs checking says "We will confirm this separately". List it in your reply, with who must check it.
   - A no stays a no. An answer that is true only in part says which part is in place and which is not, also when the form offers only yes or no.
   - A planned control or a date is given only when the user confirms that it is decided.
   - An earlier questionnaire for another customer may show where the evidence is; nothing agreed with, true only for or naming that customer goes in. When you move its files, add that customer's name to the file name.
   - Evidence is named as the customer would receive it (title, issuer, date), never by a path or as an internal assessment.
   - The closing paragraph on legal and audit advice stands only in the internal file.
   - Read the file once more as the customer would, and remove anything internal that slipped in.

## Output

The answers to send, `.singularskills/compliance/<project>/questionnaire-for-customer.md`, and the internal file, `.singularskills/compliance/<project>/questionnaire-responses.md`. Say which one to send and that the other stays inside, what the internal file holds, and whether git takes it. Present a summary to the user highlighting:
- Total questions answered
- Number of items flagged for verification
- Potential customer concern areas
- Overall questionnaire completion status

End the artifact with this paragraph, verbatim:

> **Not legal or audit advice.** This artifact supports preparation for compliance work; certification, attestation and regulatory conclusions require a qualified auditor or counsel.
