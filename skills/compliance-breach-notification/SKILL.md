---
name: compliance-breach-notification
description: "Determine who must be told about a data breach or security incident, and by when: regulators, individuals, customers, card brands and insurers, under EU, UK and US rules. Use when the user has had a breach or a leak, or wants to check in advance that they could meet the deadlines. Not for stopping an attack; see /security-incident-response."
metadata:
  argument-hint: "[project] [what happened]"
---

# Breach notification

Work out who must be told about "$ARGUMENTS", and by when, from `references/breach-deadlines.md`. If a breach or a leak has happened or may have happened, follow **If it has happened**. If the user wants to prepare, follow **To check in advance**. When it is unclear, treat it as having happened.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

Nothing is required, and nothing here may delay the first answer. `<project>` is the project the user names, else the only folder in `.singularskills/compliance/`, else the affected system's name (for example `customer-portal`); never stop to ask for one. When the user names an incident file or notes, read them as a source. Read `.singularskills/compliance/<project>/00-scope.md` and an earlier `.singularskills/compliance/<project>/01-assess/breach-notification.md` when they exist.

If the attack may still be going on, say first that `/security-incident-response` gives the actions that stop it, then continue here: the clocks are already running.

## Process

### If it has happened

1. **Counsel first.** Open the reply by telling the user to call counsel, before anyone writes about causes, and to check the notice clause of the cyber insurance policy today. What is written now may be read later by a regulator or a court.

2. **Answer with what is known.** In the same first reply, give the deadlines that can already be computed (steps 4 and 5). Do not wait for more answers.

3. **Ask once, all together,** only for what is still missing:
   - what happened, when it was first noticed (date, time, place) and by whom, as a role;
   - in which countries the company is established, and where its main establishment is;
   - whose data, which kinds, and roughly how many people per country and per US state;
   - whether the data is the user's own or a customer's: many companies are both controller and processor;
   - the sector, whether its shares or bonds are traded and where, whether it falls under NIS2 or a financial regulator, and whether it is one of the kinds listed under **Only for certain kinds of company** in the file;
   - whether card, health or identity data is involved, whether it was encrypted, and whether the key was taken too;
   - what customer contracts and the insurance policy say about notice.

4. **List every regime that applies or may apply,** with who files it. Go through every entry of `references/breach-deadlines.md`. A regime that cannot be ruled out from what the user said is marked **ask**, with the question that settles it; never drop it. Leave out only the entries the facts clearly exclude, and name those in one line. The European Union and the United Kingdom are filed separately. Under the GDPR, a company with its main establishment in the EU files with one authority; one without any establishment there files in every member state where affected people live. The file covers the European Union, the United Kingdom, Switzerland and the United States only: for every other country where affected people live or the company operates, add the line "not covered here: ask local counsel today, some limits are three days or less", and never present the list as complete. For data held on a customer's behalf, telling the customer comes first and does not wait for a risk assessment.

5. **Compute each deadline with a script** from the moment that starts that regime's own clock, in the user's time zone with its UTC offset: hours as hours, days as calendar days, business days only where the entry says so. If the time zone is not known, use the one of the place the user names, else this computer's, and say which. If the clock's starting moment is not known yet (for example a materiality decision), say what starts it instead of giving a date. Mark each one:
   - **due**: the date and time, and how long is left;
   - **passed**: the date and time it passed, and the entry's rule for late filing. The duty remains: file now;
   - **ask**: the date it would have if the regime applies.

6. **Draft the most urgent notice** from known facts only, with `<unknown>` for the rest. For the GDPR and the UK GDPR it covers the nature of the breach, the categories and approximate numbers of people and records, a contact point, the likely consequences, and the measures taken or proposed. Say that missing information may follow in phases.

7. **Never send or file anything.** The user and counsel do.

8. **Write the file.** First write `.singularskills/compliance/<project>/incidents/.gitignore` holding the single line `*`, unless it exists, so nothing here reaches git. Then write `.singularskills/compliance/<project>/incidents/<date>-<slug>.md`, where `<date>` is today as `YYYY-MM-DD` and `<slug>` is two to four words naming the affected system, never a person. Keep the script in the same folder. The file has the sections **Facts and times**, **Who must be told, and by when**, **Still to find out** and **Draft notice**. It has no section on causes, no conclusions about fault, and no names or contact details of affected people; staff appear by role. When the file exists, update it and keep the earlier times.

During an incident, append nothing to `.singularskills/log.jsonl`: that file is shared.

### To check in advance

Append this line to `.singularskills/log.jsonl` before you start (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"compliance-breach-notification","workflow":"compliance","phase":null,"project":"<project>","event":"started","artifact":"breach-readiness.md","note":""}`.

1. **Regimes:** go through every entry of `references/breach-deadlines.md` and list those that apply or may apply, with the shortest deadline first. Ask where the company is established and where customers, patients or cardholders live, by country and US state. List the countries the file does not cover, for local counsel.
2. **Contracts:** collect the notice clauses of customer agreements, data processing agreements, business associate agreements, supplier agreements and the insurance policy. Note where a contract is stricter than the law.
3. **Detection to decision:** who decides that the company is aware, or that an incident is material, and is that moment written down?
4. **Severity and risk:** is there a written method for judging the risk to individuals (GDPR), the four-factor assessment (HIPAA) and significance (NIS2)?
5. **Safe harbors:** which data is encrypted or redacted, and are the keys kept apart? Definitions of personal information differ by US state.
6. **Who files:** for each regime, the role that files, a stand-in for weekends and holidays, and access to the portal (supervisory authority, CSIRT, HHS, Attorney General) tested in advance.
7. **Templates:** a draft per regime with the content it requires, reviewed by counsel; letters to individuals; a notice to customers.
8. **Reaching people:** email, post, website and media notices, a support line, and credit monitoring where it is expected.
9. **Records:** a register of every breach, also those that were not notified, with the reasons. Agree with counsel in advance how the investigation is kept privileged and what is preserved.
10. **Score:** mark each of steps 1 to 9 Compliant, Partial or Non-Compliant with its evidence, then readiness = (Compliant + 0.5 × Partial) ÷ applicable steps, as a percentage.

Write the result to `.singularskills/compliance/<project>/breach-readiness.md` with the sections **Regimes and deadlines**, **Readiness** (a row per step), **Decision tree** (from detection to each filing), **Gaps** (ranked, each with an owner and a date), **Decisions** and **Open questions**. It opens with this frontmatter:

```yaml
---
skill: compliance-breach-notification
workflow: compliance
phase: null
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: none
---
```

Then append the `started` line again with `"event":"finished"`.

## Output

**If it has happened:** the deadlines first, soonest at the top, passed ones marked, each with who must be told, who files and the source; then what is still unknown and which deadlines it could change; then where the file is. If an entry used was checked more than six months ago, say so. **In advance:** the shortest deadline and whether the company could meet it today, the readiness score, and the three gaps to close first.

The reply ends with the same paragraph as the file.

End the artifact with this paragraph, verbatim:

> **Not legal or audit advice.** This artifact supports preparation for compliance work; certification, attestation and regulatory conclusions require a qualified auditor or counsel.
