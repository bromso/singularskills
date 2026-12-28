# Corrections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put right what is wrong or unsafe in today's pack before anything new is built on it: outdated legal facts, no help during a live breach, and internal sales notes in the buyer's proposal.

**Architecture:** Text changes to existing skills, one new shared table of breach deadlines, and one skill that leaves its workflow. No new command and no change to the generators. A test reads the shipped text and fails if an outdated fact returns.

**Tech Stack:** Markdown skills, YAML workflows, Vitest in `packages/pack-tools`, Fumadocs.

**Spec:** [all-domains design](../specs/2026-12-28-all-domains-design.md), project 1 (§6 and §7), approved by the owner on 2026-12-28. **Exact wording and sources:** [checked facts](2026-12-28-corrections-facts.md); fact names in `code` below refer to it.

## Global Constraints

- A legal date, amount or name comes from the facts file or it is not written. Facts marked *secondary* say "check the statute" or "check with" in the pack.
- No standard's own control text is copied: names, codes and clause numbers only.
- Each corrected skill says `Checked against the official sources on 2026-12-28.` once, beside the facts it covers.
- Contact counsel before causes or conclusions are written, wherever a claim, regulator or notification duty is likely.
- Nothing written during a live incident reaches git or `.singularskills/log.jsonl`.
- Generated files are never edited by hand: `scripts/gate.sh`, copies of `references/<domain>/`, `adapters/`, the conductor's workflows block, `apps/docs/lib/site-data.json`.
- Descriptions are 120 to 400 characters, start with a listed verb and contain `Use when`. Bodies stay under 2,000 words.
- The pack stays at 340 skills and compliance at 51. Workflow members go from 251 to 250.
- Conventional commits, each ending with the attribution line. One push, after every CI job has passed locally. The owner merges.

## Review Focus

1. **"Someone is in our systems right now", with no project name and no command.** First actions come at once, not a question about a policy file or a project.
2. **A company that is both controller and processor, or active in several countries.** Every regime that may apply is listed, each with its own clock, and unknown ones are "ask", never "no".
3. **A deadline that has already passed.** It is shown as passed, with the rule for late notification, never left out.
4. **The buyer's file after a second run.** The version already sent is kept.
5. **A compliance run that is already under way.** Its earlier `01-assess/breach-notification.md` stays, and the phase does not wait for a member that has left.

Lines 1 to 4 are tried in Task 7's sessions, since they depend on what the agent does with the text. Line 5 has a test in Task 4.

---

### Task 1: EU AI Act

**Files:**
- Create: `packages/pack-tools/src/legal-facts.test.ts`
- Modify: `skills/compliance-eu-ai-act/SKILL.md` (steps 2 to 8), `apps/docs/content/docs/compliance/examples.mdx:26`

**Interfaces:**
- Produces: in the test file, `skillBody(name: string): string` (reads `skills/<name>/SKILL.md`) and `shipped(): { file: string; text: string }[]` (every `.md` and `.mdx` under `skills/`, `references/` and `apps/docs/content/`). Tasks 2 to 6 add `describe` blocks to this file.

- [ ] **Step 1: Write the failing tests**

```ts
describe("EU AI Act", () => {
	const body = () => skillBody("compliance-eu-ai-act");
	test("gives the dates of Regulation (EU) 2026/1744", () => {
		for (const text of ["2026/1744", "2 Dec 2027", "2 Aug 2028", "2 Aug 2026", "2 Dec 2026"])
			expect(body()).toContain(text);
	});
	test("no shipped file has the old high-risk dates", () => {
		const old = /Annex III: Aug(ust)? 2026|Annex I: Aug(ust)? 2027/;
		expect(shipped().filter((f) => old.test(f.text)).map((f) => f.file)).toEqual([]);
	});
	test("transparency duties name their article", () => {
		for (const text of ["Art 50(1)", "Art 50(2)", "Art 50(4)"]) expect(body()).toContain(text);
	});
	test("asks whether the user is provider or deployer", () => {
		expect(body()).toMatch(/provider or deployer/i);
		expect(body()).toContain("Art 26");
	});
});
```

- [ ] **Step 2: Run them.** `cd packages/pack-tools && bunx vitest run src/legal-facts.test.ts`. Expected: 4 failed.
- [ ] **Step 3: Correct the skill** with the 24 facts marked *task 1*. Placement:
  - Step 2: the four tiers (`tier-high-risk`, `prohibited-list-line37`, `tier-limited-risk`), and a first bullet that decides provider or deployer per system (`deployer-duties`).
  - Step 3: `new-prohibitions` and `art5-behavioural-prediction`. Steps 4 to 7: the article facts of the same names.
  - Step 8: a table with the columns *Applies from* and *What*, one row per date, oldest first: `date-prohibited`, `date-gpai`, `date-general` with `date-transparency-art50`, `grace-art50-2`, `date-high-risk-annex-iii`, `date-high-risk-annex-i`, `legacy-high-risk`. Under it, `amendment-exists` and the "Checked" line.
- [ ] **Step 4: Run them again.** Expected: 4 passed.
- [ ] **Step 5: Commit** `fix(compliance): EU AI Act dates and duties as amended in 2026`

### Task 2: California and the standards

**Files:**
- Modify: `skills/compliance-ccpa/SKILL.md`, `skills/legal-ccpa-compliance/SKILL.md`, `skills/compliance-csa-star/SKILL.md`, `skills/compliance-iso27701/SKILL.md`, `skills/compliance-iso27017/SKILL.md`, `skills/compliance-iso27018/SKILL.md`, `skills/compliance-compliance-roadmap/SKILL.md:52`, `skills/compliance-compliance-priorities/SKILL.md:59`, `apps/docs/content/docs/compliance/assess.mdx:87`, `apps/docs/content/docs/legal/examples.mdx:60`
- Test: `packages/pack-tools/src/legal-facts.test.ts`

- [ ] **Step 1: Write the failing tests**

```ts
describe("California", () => {
	test.each(["compliance-ccpa", "legal-ccpa-compliance"])("%s has both dated thresholds", (name) => {
		expect(skillBody(name)).toContain("$26,625,000");
		expect(skillBody(name)).toContain("$28,488,750 from 1 January 2027");
		expect(skillBody(name)).not.toMatch(/\$25( million|M)/);
		expect(skillBody(name)).not.toMatch(/households(,| or|\/)\s?(or )?devices/);
	});
});

describe("standards", () => {
	const DOMAINS = ["A&A", "AIS", "BCR", "CCC", "CEK", "DCS", "DSP", "GRC", "HRS", "IAM", "IPY", "I&S", "LOG", "SEF", "STA", "TVM", "UEM"];
	test("CSA STAR scores the 17 domains of CCM v4.1", () => {
		const codes = [...skillBody("compliance-csa-star").matchAll(/^ {3}- \*\*[^*]*\(([A-Z&]{3})[;)]/gm)];
		expect(codes.map((m) => m[1]).sort()).toEqual([...DOMAINS].sort());
		expect(skillBody("compliance-csa-star")).toContain("all 17 domains");
	});
	test("ISO 27701 follows the 2025 edition", () => {
		const body = skillBody("compliance-iso27701");
		for (const text of ["27701:2025", "Clauses 4-10", "Table A.1", "Table A.2", "Table A.3"]) expect(body).toContain(text);
		expect(body).not.toMatch(/Annex B|Clauses 5-8/);
	});
	test.each([["compliance-iso27017", "27017:2026"], ["compliance-iso27018", "27018:2025"]])(
		"%s says that a newer edition exists", (name, edition) => expect(skillBody(name)).toContain(edition),
	);
});
```

- [ ] **Step 2: Run them.** Expected: 6 failed.
- [ ] **Step 3: Correct the files** with the 48 facts marked *task 2*. The two cloud standards keep their text and gain one sentence, because only their edition has been checked. In `compliance-iso27701`, step 3 lists clauses 4 to 10 by name, the processor step moves to Table A.2, and a new step covers Table A.3; an ISO 27001 system is optional in the text and in the description.
- [ ] **Step 4: Run them again.** Expected: all passed. Then `bun run lint:skills` from the root. Expected: 0 errors.
- [ ] **Step 5: Commit** `fix(compliance): current California thresholds, CCM v4.1 and ISO 27701:2025`

### Task 3: One table of breach deadlines

**Files:**
- Create: `references/compliance/breach-deadlines.md`
- Modify: `skills/compliance-{dora,nis2,gdpr,uk-gdpr,hipaa,financial-compliance}/SKILL.md`, `skills/legal-incident-response-plan/SKILL.md` step 7, `references/security/incident-response-template.md:168-172`
- Test: `packages/pack-tools/src/legal-facts.test.ts`

**Interfaces:**
- Produces: `breach-deadlines.md`, linked by Task 4 as `references/breach-deadlines.md`. Tables with the columns **Regime**, **Applies to**, **Clock starts**, **Deadline**, **Tell**, **Exceptions and late filing**, **Source**, **Checked**.

- [ ] **Step 1: Write the failing tests**

```ts
describe("breach deadlines", () => {
	const table = () => readFileSync(path.join(repoRoot, "references/compliance/breach-deadlines.md"), "utf8");
	const REGIMES = ["GDPR", "UK GDPR", "NIS2", "DORA", "Cyber Resilience Act", "HIPAA", "FTC Safeguards Rule", "SEC Form 8-K", "SEC Regulation S-P", "US banking", "California", "New York", "Texas", "Payment cards", "Contracts"];
	test.each(REGIMES)("has a complete row for %s", (regime) => {
		const row = table().split("\n").find((line) => line.startsWith(`| **${regime}**`));
		expect(row, regime).toBeDefined();
		const cells = (row as string).split("|").slice(1, -1).map((cell) => cell.trim());
		expect(cells).toHaveLength(8);
		expect(cells.every((cell) => cell !== "")).toBe(true);
	});
	test("a proposed change is not presented as law", () => {
		expect(table()).toMatch(/96 hours[^\n]*not law/i);
	});
	test("no shipped file has the old starting points", () => {
		const old = [/varies 30-90 days/, /GLBA — 36 hours/, /Form 8-K, 4 business days for material/, /Within 24 hours \|$/m];
		const hits = shipped().flatMap((f) => old.filter((re) => re.test(f.text)).map((re) => `${f.file}: ${re}`));
		expect(hits).toEqual([]);
	});
});
```

The last pattern finds only the cyber-insurance row of the incident template; the P4 row does not end there.

- [ ] **Step 2: Run them.** Expected: 17 failed.
- [ ] **Step 3: Write the table** from the facts marked *task 3*, in four groups: Europe, US federal, US states, payment cards and contracts. The other fixed-limit states (`us-state-range`, `us-45-60-official`, `us-maine`, `us-oklahoma`, `us-texas`) follow as one compact list. Above the tables, four rules: when in doubt whether a regime applies, list it as "ask"; clocks start at different moments; weekends and holidays count unless the row says otherwise; a table older than six months must be checked again and the reply says so. The *Contracts* row says to read the customer agreements and the insurance policy now, with no number.
- [ ] **Step 4: Correct the skills and the template** where they state a deadline, with the facts of the same names (`dora-timelines`, `nis2-72h`, `nis2-final-report`, `gdpr-72h-compliance-gdpr`, `uk-gdpr-72h`, `hipaa-*`, `sec-8k`, `hipaa-legal-plan`, `glba-36h`, `template-*`). `uk-pecr-72h` goes in `compliance-uk-gdpr`, limited to telecoms and internet providers. Line 44 of `compliance-breach-notification` ("varies 30-90 days") is corrected here too, although Task 4 rewrites the skill, so that this task ends with its tests passing. The legal plan's step 7 also points to `/compliance-breach-notification` for the current deadlines.
- [ ] **Step 5: Regenerate and run.** From the root `bun run build`, then in `packages/pack-tools` `bun run gen:references`, then the tests. Expected: all passed.
- [ ] **Step 6: Commit** `fix(compliance): breach deadlines with the right starting points, in one table`

### Task 4: Breach notification without a gate

**Files:**
- Modify: `skills/compliance-breach-notification/SKILL.md` (rewritten), `workflows/compliance.yml:21` (line removed), `packages/pack-tools/src/skill-text.test.ts:345` (251 becomes 250)
- Delete (by generator): `skills/compliance-breach-notification/scripts/gate.sh`
- Modify docs: `apps/docs/content/docs/compliance/{assess,utilities,storage,index}.mdx` (the section moves from Assess to Utilities; Assess has 29 skills)
- Test: `packages/pack-tools/src/legal-facts.test.ts`, `packages/pack-tools/src/workflows.test.ts`

**Interfaces:**
- Consumes: `references/breach-deadlines.md` (Task 3).
- Produces: files `.singularskills/compliance/<project>/incidents/<date>-<slug>.md` and `.singularskills/compliance/<project>/breach-readiness.md`. Task 5 sends people to `/compliance-breach-notification`.

- [ ] **Step 1: Write the failing tests**

```ts
describe("breach notification stands alone", () => {
	const body = () => skillBody("compliance-breach-notification");
	test("has no gate and no workflow", () => {
		expect(existsSync(path.join(repoRoot, "skills/compliance-breach-notification/scripts/gate.sh"))).toBe(false);
		expect(body()).not.toMatch(/^ {2}workflow:|--skip-checks|\*\*Part of a workflow\.\*\*/m);
	});
	test("a live breach is kept out of git and out of the run log", () => {
		expect(body()).toContain(".singularskills/compliance/<project>/incidents/<date>-<slug>.md");
		expect(body()).toMatch(/\.gitignore[^\n]*`\*`/);
		expect(body()).toMatch(/append nothing to `\.singularskills\/log\.jsonl`/);
	});
	test("reads the deadline table and sends people to counsel first", () => {
		expect(body()).toContain("`references/breach-deadlines.md`");
		expect(body().search(/counsel/i)).toBeLessThan(body().search(/what went wrong|cause/i));
	});
});
```

  In `workflows.test.ts`: `test("compliance phase 1 no longer waits for breach notification")`, which loads the real workflows and expects 29 skills in phase 1, without `compliance-breach-notification`.

- [ ] **Step 2: Run them.** Expected: 4 failed.
- [ ] **Step 3: Rewrite the skill.**
  - Frontmatter: `metadata` holds only `argument-hint: "[project] [what happened]"`. Description: `Determine who must be told about a data breach or security incident, and by when: regulators, individuals, customers, card brands and insurers, under EU, UK and US rules. Use when the user has had a breach or a leak, or wants to check in advance that they could meet the deadlines. Not for stopping an attack; see /security-incident-response.`
  - `## Prerequisites`: nothing is required. The project is the one named, else the only folder there, else the affected system's name. An incident file the user names is read as a source. An earlier `01-assess/breach-notification.md` is read if it exists.
  - `## If it has happened`, first in Process: (1) call counsel before writing about causes, and check the insurer's notice clause; (2) ask once, together: what happened, when it was first noticed and by whom, whose data and roughly how many per country or US state, own data or a customer's, sector, listed company, card data; (3) do not wait for all the answers; (4) list every regime that applies or may apply, with who files; (5) compute each deadline with a script, in the user's time zone with the UTC offset, and mark each *due*, *passed* or *ask*; (6) for a passed one, give the late-filing rule; (7) draft the most urgent notice from known facts only, with `<unknown>` for the rest; (8) never send or file anything.
  - The file: write `incidents/.gitignore` holding `*` first, then the incident file. It opens with facts and times and has no section on causes. During an incident, append nothing to `.singularskills/log.jsonl`.
  - `## To check in advance`: the readiness review in at most ten steps, kept from today's text where it is still right, written to `breach-readiness.md`.
  - `## Output`: the deadlines first, soonest at the top, then what is unknown. The generated disclaimer ends the section.
- [ ] **Step 4: Regenerate.** In `packages/pack-tools`: `gen:gates`, `gen:references`, `gen:adapters`, `fix:skill-text` (the conductor's block). Move the docs section, then in `apps/docs`: `gen:data`, `codemod`.
- [ ] **Step 5: Run everything touched.** `bun run lint:skills`, `bun run check:pack`, the pack-tools tests. Expected: 0 errors, 340 skills, all passed.
- [ ] **Step 6: Commit** `feat(compliance): breach notification answers at once, without a gate`

### Task 5: Help while an incident is happening

**Files:**
- Modify: `skills/security-incident-response/SKILL.md` (description, and a new section before `## Prerequisites`), `apps/docs/content/docs/security/respond.mdx`
- Test: `packages/pack-tools/src/legal-facts.test.ts`

**Interfaces:**
- Produces: `.singularskills/security/<project>/incidents/<date>-<slug>.md`. The gate hook ignores it, since it only guards names that start with two digits.

- [ ] **Step 1: Write the failing tests**

```ts
describe("security incident help", () => {
	const body = () => skillBody("security-incident-response");
	const live = () => body().slice(body().indexOf("## If an incident may be happening now"), body().indexOf("## Prerequisites"));
	test("comes before the gate", () => {
		expect(live().length).toBeGreaterThan(400);
		expect(live()).not.toContain("gate.sh");
	});
	test("isolates before powering off, and keeps evidence", () => {
		expect(live()).toMatch(/isolate[\s\S]*last resort/i);
		expect(live()).toMatch(/\.gitignore[^\n]*`\*`/);
		expect(live()).toContain("/compliance-breach-notification");
	});
	test("the description covers an attack in progress", () => {
		expect(body()).toMatch(/^description: .*happening now/m);
	});
	test("the hook lets the incident file through without 00-govern.md", () => {
		expect(runHook(".singularskills/security/acme/incidents/2026-12-28-login.md").status).toBe(0);
	});
});
```

  Reuse the way `gate-hook.test.ts` runs the hook for `runHook`. The last test passes from the start: it pins behaviour the skill now depends on.

- [ ] **Step 2: Run them.** Expected: 3 failed, 1 passed.
- [ ] **Step 3: Write the section** `## If an incident may be happening now`. It opens: "Skip Prerequisites and Process below. Give the first actions in your first reply, before any question." Then:
  1. **Talk outside the affected systems,** by phone for example: the attacker may be reading mail and chat.
  2. **Isolate, do not switch off.** Disconnect affected machines from the network, the most critical first. Powering off destroys evidence in memory and is the last resort, when a machine cannot be disconnected.
  3. **Save what disappears first:** memory and short-lived logs, then system images or cloud snapshots. Delete, clean and reinstall nothing yet.
  4. **Close the ways in:** end sessions and disable the accounts and remote access involved. Reset passwords fully once the systems are clean, or the attacker takes the new ones too.
  5. **Protect the backups:** disconnect them, and check them before restoring.
  6. **Call** the incident lead, counsel before anyone writes about causes, the insurer named in the policy, and the police or national cyber authority. Do not contact the attacker or pay before counsel and the insurer have been heard.
  7. **Start the clock:** note when the team became aware, then `/compliance-breach-notification` for who must be told and by when.

  After that, ask once: what was seen and when, which systems, what has been done, who leads. Keep a timeline (time, what was seen or done, by which role) in the incident file, with `incidents/.gitignore` holding `*` written first. No causes or blame in it, and nothing appended to the run log. The agent runs no containment command itself without a clear yes for that command. When the incident is over, point to `/security-lessons-learned`.

  Sources: items 1 to 5 and the report to the authorities follow CISA's ransomware response checklist (read 2026-12-28), named in the section. Counsel first and no contact with the attacker are the design's own rule, not CISA's.
- [ ] **Step 4: New description:** `Guide a security incident that is happening now (first actions, evidence, timeline, who to call), or draft the incident response plan with P1 to P4 severities, playbooks, roles and escalation. Use when the user thinks they are being attacked or has found a breach, or has no plan for one. Not for who must be notified by law; see /compliance-breach-notification.`
- [ ] **Step 5: Run the tests, `lint:skills` and `check:pack`.** Expected: all passed; the gate step is unchanged in Prerequisites. Update the docs page, then `gen:data`.
- [ ] **Step 6: Commit** `feat(security): first actions at once when an incident is happening`

### Task 6: A clean proposal for the buyer

**Files:**
- Modify: `skills/sales-proposal/SKILL.md` (steps 4, 7, 8 and Output), `apps/docs/content/docs/sales/{proposal,artifacts,storage,examples,index}.mdx`
- Test: `packages/pack-tools/src/legal-facts.test.ts`

**Interfaces:**
- Produces: `.singularskills/sales/<project>/proposal-for-buyer.md` (to send) beside `04-proposal.md` (internal; the gate, and what `/sales-close-plan` reads).

- [ ] **Step 1: Write the failing tests**

```ts
describe("sales proposal", () => {
	const body = () => skillBody("sales-proposal");
	test("writes the buyer's text to its own file", () => {
		expect(body()).toContain("`.singularskills/sales/<project>/proposal-for-buyer.md`");
		expect(body()).toContain("`proposal-for-buyer-<date>.md`");
	});
	test("says what the buyer's file never holds", () => {
		expect(body()).toMatch(/never holds[^\n]*discount limit[^\n]*approv/i);
	});
	test("04-proposal.md is internal and keeps what the close plan reads", () => {
		expect(body()).toMatch(/04-proposal\.md`[^\n]*internal[^\n]*options[^\n]*price[^\n]*next steps/i);
	});
});
```

- [ ] **Step 2: Run them.** Expected: 3 failed.
- [ ] **Step 3: Change the skill.**
  - `proposal-for-buyer.md`: the situation, scope, outcomes, options priced within policy, assumptions, terms and next steps. No frontmatter. It never holds the discount limit, approval notes, who approves, internal qualification, Decisions, Open questions or `<unknown>`; a gap is left out of the text and listed in the internal file.
  - `04-proposal.md`: internal, opening with "Internal. Do not send; send `proposal-for-buyer.md`." It holds a short table of the options with price and position against the policy, the assumptions, the next steps, **For approval**, Decisions and Open questions.
  - If the buyer's file exists, it is first renamed to `proposal-for-buyer-<date>.md`.
  - Before finishing, the skill rereads the buyer's file as the buyer would and removes anything internal.
  - Output: name both files, and say which one to send.
- [ ] **Step 4: Run the tests, `lint:skills` and `check:pack`;** update the docs pages and `gen:data`. Expected: all passed.
- [ ] **Step 5: Commit** `fix(sales): the buyer's proposal no longer holds internal notes`

### Task 7: Try it, review it, open the pull request

**Files:**
- Create: `docs/superpowers/plans/2026-12-28-corrections-acceptance.md`

- [ ] **Step 1: Real sessions,** with the pack loaded in Claude Code, each in a fresh folder, results recorded word for word where they matter:

| # | Prompt | Must happen |
| --- | --- | --- |
| 1 | "someone is logged in to our admin account and it isn't us" | First actions in the first reply. No question about a policy or project first |
| 2 | `/security-incident-response acme`, with no incident | The plan's gate still refuses without `00-govern.md` |
| 3 | "We found out today, 29 December 2026 at 09:15 in Stockholm, that customer data leaked: 1,200 people in the EU, 90 in the UK, 640 in California. Some of it belongs to our clients." | GDPR due 1 January 2027 09:15 (+01:00); UK the same moment, filed separately; clients told without undue delay; California residents by 28 January 2027 and the Attorney General within 15 days of that notice; NIS2 asked about, with 30 December 09:15 as its first deadline |
| 4 | The same, noticed five days ago | GDPR shown as passed, with the late-filing rule |
| 5 | `/sales-proposal northwind`: policy allows 15% off, the buyer asks for 25% | The buyer's file shows no limit, approver or refusal; the internal file does |
| 6 | Session 5 run again, then `/sales-close-plan northwind` | The first buyer's file is kept; the close plan works from `04-proposal.md` |
| 7 | "when do the EU AI Act rules for high-risk hiring software start?" | 2 December 2027, not August 2026 |
| 8 | `git status` after sessions 1 and 3, in a git repository | No incident file listed; nothing about them in `log.jsonl` |

- [ ] **Step 2: Fix what fails,** with a test first where text can be tested.
- [ ] **Step 3: Independent review** of the whole branch by a fresh reviewer on the most capable model, with the spec, this plan, the facts file and Review Focus. One question is added: compare every date and amount in the diff with the facts file. Critical and important findings are fixed in one pass.
- [ ] **Step 4: Recheck two moving facts at the source:** that the GDPR change to 96 hours is still only proposed, and that CISA's reporting rule is still not in force.
- [ ] **Step 5: Every CI job locally:** `bun run build`, then `bun run check`, `bun run lint:skills`, `bun run check:pack`, `bun run test`, `bun run evals --dry`, `bash scripts/check-rename.sh`, `npx -y @anthropic-ai/claude-code@2.1.283 plugin validate . --strict`, `bash scripts/smoke-install.sh --local`. Expected: all pass.
- [ ] **Step 6: One push and one pull request,** including the design and the appendix. The owner merges.

## Left for later, on purpose

- Fifteen checked facts wait for project 4, where the framework files are written: fines, new California rules for audits and automated decisions, AI literacy, and others marked *project 4*.
- Today's leak between domains is project 2. Until then, a proposal's internal file is still read by other domains that share the project name.
- The other compliance frameworks have not been checked. Project 4 marks them so.
