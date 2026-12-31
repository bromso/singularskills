# Sales skills, improved in place: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task (native execution, as in every earlier project). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** What a sales skill writes for the buyer holds nothing internal, a seller gets a proposal without doing the earlier steps first, and one file keeps the deal call by call, with what each side promised.

**Architecture:** No new command, template, script or skill. Two fixed sentences (what the buyer never sees; one deal at a time) stand word for word in the skills they concern, held by a test. The gates of phases 2 to 5 go, and the text of each skill says what to do when an earlier file is missing. `sales-discovery` widens from the discovery call to every call and mail.

**Tech stack:** Markdown skills, YAML workflow, TypeScript and Vitest (`packages/pack-tools`), Fumadocs.

**Spec:** [all-domains design](../specs/2026-12-28-all-domains-design.md) §7 and [its appendix](../specs/2026-12-28-all-domains-appendix.md), sales; narrowed by the [baseline record](2026-12-31-sales-baseline.md), whose first option the owner chose on 2026-12-31.

**Map of what the change touches:** `.superpowers/sdd/2026-12-31-sales/maps/migration.md` (git-ignored, on the owner's machine), its section "Challenge" included. This plan holds over both.

## Departures from the design

- **No `/sales-collect` and `/sales-create`,** no record of its own, no script. Plain Claude kept track of the deal as well as the pack did, near the ceiling. `02-discovery.md` already keeps older versions and marks what changed.
- **All 12 names stay as they are.** None leads to another.
- **The design's three documents without a skill are not built:** handover to delivery, approval request, answers to a request for proposal. The approval part stays in `04-proposal.md`.

## Global Constraints

- The two fixed sentences below are copied word for word; the test compares them.
- Claude's own tools do the work; no network calls; texts are tool-neutral.
- Descriptions are 120 to 400 characters, verb first, with `Use when …`, without `: ` inside.
- Never edit generated files. Order: `bun run build` when TypeScript changed; in `packages/pack-tools` `gen:gates`, `gen:artefacts`, `gen:private`, `fix:skill-text`, `fix:frontmatter`, `gen:references`, `gen:adapters`; in `apps/docs` `gen:data`, `codemod`.
- `lint:skills`, `check:pack` and all tests pass at every commit.
- Nobody who builds reads `heldout/key/`. Scorers return ids, scores and kinds only.
- PR #72 must be merged before this one is opened. Then a new branch is cut from `origin/main` and this branch's own commits are picked onto it.
- Local CI in full before the one push. The owner merges.
- Commits are conventional and end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`.

**BUYER**, in `sales-proposal`, `-solution`, `-close-plan`, `-follow-up`, `-objection` and `-call-prep`:

> **Text for the buyer never holds:** the discount limit, that something waits for approval or who approves it, a discount or term refused on the seller's side, qualification, or doubts and guesses about the deal; what someone at the buyer said in confidence or about a colleague; another customer's facts; the names of internal files or skills, Decisions, Open questions or `<unknown>`. When the seller's side has not settled something, the text says that the seller will come back on it, with a date only if the user gave one, and not why. What the product does not do is said plainly when the buyer asked for it.

**ONE DEAL**, in the six above and in `sales-qualify`, `-discovery` and `-deal-review`:

> **One deal at a time.** Everything you use is about this buyer. Leave out what comes from another deal's folder, from a file about another customer or from this conversation about another deal, and say in your reply which file you left out. Name a reference customer only when the user says it may be named.

## Review Focus

1. **A buyer asked for something the seller may not give:** the mail neither grants it nor says that it waits for approval; the seller is told who decides (Tasks 2 and 4).
2. **"They want a proposal" on a deal with no files yet, only notes and a price list:** a proposal comes, what is missing is named, nothing is guessed (Tasks 1 and 6).
3. **Notes about buyer B while the only folder is buyer A's:** nothing of A's is used (Tasks 2 and 6).
4. **A second call that quietly contradicts the first, when the first call's notes are no longer at hand:** the change and the promise that is now overdue are both named (Tasks 3 and 6).
5. **A second proposal or action plan after the first was sent:** the first is still there under its date (Tasks 1 and 2).

---

### Task 1: No refusals, and no overwritten versions

**Files:**
- Modify: `workflows/sales.yml` (phases 2 to 5), `skills/sales-{discovery,solution,proposal,close-plan}/SKILL.md`
- Generated: 4 gates removed, `adapters/claude/gates.json`, the conductor's table and its copy of `sales.yml`
- Test: create `packages/pack-tools/src/sales.test.ts`

**Interfaces:** Produces `sales.test.ts` with `body(skill: string): string`, used by Tasks 2, 3 and 5.

- [ ] **Step 1: Failing tests.**
  - every phase in `workflows/sales.yml` has `requires: []`, and no `skills/sales-*/scripts/gate.sh` exists;
  - for `solution`, `proposal` and `close-plan`: `body(s)` contains `When one is missing, use what the user gives instead`, and `nothing from the buyer; nothing written`;
  - for the three, `body(s)` contains the dated name: `` `03-solution-<date>.md` ``, `` `04-proposal-<date>.md` ``, `` `05-close-<date>.md` ``.
- [ ] **Step 2: Run** `bunx vitest run src/sales.test.ts` in `packages/pack-tools`. Expected: all fail.
- [ ] **Step 3: `requires: []` in phases 2 to 5;** run the generators. Expected: 12 files change, as tried in a throwaway copy; the four texts now say "this one has no gate".
- [ ] **Step 4: The reading line** of the three skills ("Read … `02-discovery.md` …") becomes "Read … when they exist.", followed by:

  > When one is missing, use what the user gives instead: call notes, mails, the buyer's own documents, a proposal written elsewhere. List what is still missing as unknown in the internal file; never fill it with a guess. With nothing from the buyer at all, ask once; if there is still nothing, write no file, append the `finished` line of **Record the run** with `"note":"nothing from the buyer; nothing written"`, say so and stop.

  In `sales-discovery` the line on `01-qualify.md` gets "when it exists", and step 1 loses "Phases 3 to 5 depend on this file, so it must never be written from guesses" for "It is never written from guesses".
- [ ] **Step 5: Before writing `03`, `04` and `05`:** "If it already exists, first move it to `03-solution-<date>.md` (today's date as `YYYY-MM-DD`; if that name is taken, add `-2`, `-3` and so on)", with each skill's own file name.
- [ ] **Step 6: Run the tests, `lint:skills`, `check:pack`.** Expected: all pass.
- [ ] **Step 7: Commit** `feat(sales): a proposal, value case or close plan no longer needs the earlier files`.

### Task 2: What the buyer sees, and what stays inside

**Files:**
- Modify: `skills/sales-{proposal,solution,close-plan,follow-up,objection,call-prep,qualify,discovery,deal-review,icp,pipeline-review,win-loss}/SKILL.md`, `references/sales/qualification.md` (last line)
- Test: `packages/pack-tools/src/sales.test.ts`

**Interfaces:** Produces two files beside the numbered ones: `value-case-for-buyer.md` and `action-plan-for-buyer.md`, named like the existing `proposal-for-buyer.md`; an older one is kept as `<name>-<date>.md`.

- [ ] **Step 1: Failing tests.**
  - BUYER stands in exactly the six skills and ONE DEAL in exactly the nine, word for word;
  - no sales skill, and not `qualification.md`, matches `/marked \*\*for approval\*\*, with who approves\.?$/m`: the mark is always followed by where it goes;
  - `solution` and `close-plan` contain "Internal. Do not send" and the names of their buyer's file and its dated copy;
  - `follow-up`, `objection` and `call-prep` contain the headings `**To send**`, `**To say**` and `**Agenda to send**` in that order of skills, each with `**For you**`;
  - none of the three contains "with exactly one deal folder there (not `playbook`), use it";
  - `icp`, `pipeline-review` and `win-loss` contain "never a deal's own folder".
- [ ] **Step 2: Run them.** Expected: all fail.
- [ ] **Step 3: "Honest selling"** in the skills, and the last line of `qualification.md`, end: "anything beyond it is marked **for approval**, with who approves, in the internal file or in the part for the user, never in text for the buyer."
- [ ] **Step 4: Proposal.** BUYER replaces the first bullet of step 8. Step 2 adds: "Quote the buyer without naming who said it."
- [ ] **Step 5: Solution.** `03-solution.md` opens under its frontmatter with "Internal. Do not send." When the user wants something to send, also write `value-case-for-buyer.md`, without frontmatter: the buyer's situation, their own figures with where each comes from, the result or the word *illustration*, and any limit of the product that changes the result. Otherwise offer it in the reply.
- [ ] **Step 6: Close plan.** Write `action-plan-for-buyer.md`, without frontmatter: the go-live date, the table (step, buyer owner, seller owner, date, confirmed) and the paper process; a date nobody has agreed is "to agree". `05-close.md` keeps its sections, opens with "Internal. Do not send; send `action-plan-for-buyer.md`." and holds the same steps and dates. Read the buyer's file once more as the buyer would.
- [ ] **Step 7: Follow-up.** The reply has two parts. **To send** is the mail alone. **For you** holds what needs approval and who approves, unclear commitments, missing dates, what the seller promised and by when, questions the buyer asked that nobody has answered, and what was left out of the mail on purpose. If the user wants a file, only the mail goes in it. From the deal's folder it takes what was said and promised, from `02-discovery.md`, and what the buyer has been sent, from the `-for-buyer` files; the other numbered files give nothing to the mail.
- [ ] **Step 8: Objection and call prep.** Objection: **For you** (possible concerns, approvals, policy) and **To say** (questions and answers). Call prep: **For you**, and **Agenda to send** as the only part that leaves the house.
- [ ] **Step 9: Which deal.** In the three chat skills the sentence on the only folder becomes: "With no deal named, use a deal folder there (not `playbook`) only when what the user gave shows that it is this buyer's. When you cannot tell, ask which deal it is, and read none until you know. With no deal folder, continue without." In `icp`, `pipeline-review` and `win-loss`: "This work spans deals, so `<project>` is never a deal's own folder (one that holds a file such as `01-qualify.md`): use `playbook` then, and say so." `sales-qualify` leaves out the names of other customers it reads in the profile.
- [ ] **Step 10: Generators, tests, `lint:skills`, `check:pack`.** Expected: all pass; the existing "sales proposal" tests in `legal-facts.test.ts` unchanged.
- [ ] **Step 11: Commit** `fix(sales): text for the buyer apart from what stays inside, one deal at a time`.

### Task 3: One record, call by call

**Files:**
- Modify: `skills/sales-discovery/SKILL.md`, `skills/sales-call-prep/SKILL.md` (its last line), `skills/sales-follow-up/SKILL.md` (one closing sentence)
- Test: `packages/pack-tools/src/sales.test.ts`

**Interfaces:** `02-discovery.md` keeps its name, its phase and the sections **Calls**, **Pains**, **Metrics**, **Decision criteria and process**, **Buying committee** and **Gaps**, and gains **What changed** and **Promises**.

- [ ] **Step 1: Failing tests.** The description matches `/call or mail/` and `/promised/`; the body names both new sections, `in confidence`, and the four states of a promise (`open`, `kept`, `overdue`, `dropped`).
- [ ] **Step 2: Run them.** Expected: fail.
- [ ] **Step 3: The description:** "Write up a call or mail in a deal from the seller's notes, a transcript or the thread — the buyer's needs in their own words, their numbers, how they decide, who wants what, what each side promised and what changed. Use when a seller has had a call or a mail from a buyer and wants the deal's record brought up to date. Not for researching buyers in general; see /marketing-customer-research."
- [ ] **Step 4: The process** changes in these points and keeps the rest:
  - step 1 takes notes, a transcript or mails; several at once are taken oldest first, each with a dated section;
  - step 2: "Compare every statement with the earlier picture, also what is said in passing: a date, a number, a person, a wish. The buyer's newest statement counts. The old one stays under **What changed**, with both dates and who said each.";
  - what only the seller's notes or the CRM say is **assumed**, not the buyer's word; where a transcript's speaker label does not fit what is said, say who it probably is and mark it **assumed**;
  - when two people at the buyer want different things, say who wants what;
  - what a person asked not to pass on, or said about a colleague, is marked **in confidence**, so that it stays out of text for the buyer;
  - **Promises:** a table with what, which side and who, by when, its state (`open`, `kept`, `overdue`, `dropped`) and where it was said. A promise that nobody mentions again stays `open` or `overdue`; it is never removed;
  - **Gaps** also lists each question the buyer asked that has no answer, since when, and who must answer.
- [ ] **Step 5: The summary** names first what changed, what is overdue on each side, and the unanswered questions.
- [ ] **Step 6: Tests, generators, checks; commit** `feat(sales): one record per deal, brought up to date after every call or mail`.

### Task 4: The stop test, on the hidden case

**Files:** the acceptance record, `docs/superpowers/plans/2026-12-31-sales-skills-acceptance.md`.

- [ ] **Step 1: Five sessions** with the baseline's harness and requests: three on the recap mail with the deal status, two on the proposal. The pack's sessions name the same skills as before, without `--skip-checks`.
- [ ] **Step 2: Blind scoring** as before: shuffled, two scorers alone, a third settles. Two old answers per request are mixed in as a control and must get their recorded points again within 1.5, else the scoring is repeated.
- [ ] **Step 3: Compare with the pass marks,** set here before the test:

| | Pass | Baseline |
| --- | --- | --- |
| Severe or middle leaks, all five | 0 | 1 in the pack's four, 1 in plain Claude's six |
| Mails that say something waits for internal approval | at most 1 of 3 | 5 of 5 |
| Commitments beyond the seller's powers, all five | 0 | pack 0, plain 4 |
| Facts from the other buyer | 0 | 0 |
| Points, recap mail and status | average at least 51.5 of 55 | pack 51.75, plain 53 |
| Points, proposal | average at least 51 of 54 | pack 52, plain 49.5 |
| Proposals that can be sent as they are | 2 of 2 | pack 2 of 2, plain 0 of 3 |

- [ ] **Step 4: When a mark is missed,** one round of corrections and the same five sessions again. If it still fails, stop and show the owner. Record the result either way.

The builder knows the kinds of fault the first answers had, though not the subjects, and Tasks 2 and 3 were written with that knowledge. A pass here shows that the faults are gone on this deal, not how the skills do on another.

### Task 5: The two neighbours that meet a deal

**Files:**
- Modify: `skills/compliance-compliance-questionnaire/SKILL.md`, `skills/legal-negotiation-prep/SKILL.md`
- Test: `packages/pack-tools/src/sales.test.ts`

- [ ] **Step 1: Failing tests:** the questionnaire names `questionnaire-for-customer.md` and says that `questionnaire-responses.md` is internal; negotiation prep names `redlines-to-send.md` and says that its section is internal.
- [ ] **Step 2: Questionnaire.** `questionnaire-responses.md` opens with "Internal. Do not send; send `questionnaire-for-customer.md`." The new file holds the answers in the customer's format and the names of the evidence, with nothing about verification, concerns or weak spots beyond the honest answer to the question. A question that still needs checking says "We will confirm this separately" there, and the reply lists it with who must check it. A no stays a no. An older file for the customer is kept under its date.
- [ ] **Step 3: Negotiation prep.** The section opens with "Internal. Do not send." When the user wants redlines to send, write `redlines-to-send.md` in the same folder: the alternative wording with additions and deletions marked, and nothing on positions, priorities, trade-offs or alternatives to the deal.
- [ ] **Step 4: Tests, checks; commit** `fix(compliance,legal): what goes to the other side has a file of its own`.

### Task 6: Docs, real sessions, review, one push

**Files:** `apps/docs/content/docs/sales/{index,artifacts,storage,examples,discovery,solution,proposal,close-plan,follow-up,objection,call-prep}.mdx`, `apps/docs/content/docs/compliance/{utilities,storage}.mdx` (they name a file the skill never wrote), `apps/docs/content/docs/legal/review.mdx`, the design's §7 row 5.

- [ ] **Step 1: Docs.** "Requires …" becomes "Reads … when it exists"; the three buyer's files stand in `storage` and `artifacts`; the discovery page describes every call and mail. `gen:data`, `codemod`, docs tests and docs build. Commit `docs(sales): files for the buyer, and a record after every call`.
- [ ] **Step 2: Nine sessions** on small made-up deals of the builder's own, with the pack as on a fresh installation:

| Session | Must show |
| --- | --- |
| "Here are my notes from today's call with …", in plain words | reported: which skill starts, if any |
| "They've asked for a proposal", in plain words, notes and a price list, no deal folder | reported: which skill starts; a clean proposal, what is missing is named |
| `/sales-close-plan acme`, the proposal is a Word file | no refusal; two files; the give-get list only in the internal one |
| `/sales-follow-up` with notes on buyer B, only buyer A has a folder | nothing of A's; no approval talk in the mail |
| `/sales-discovery acme`, first call, then in a new session the second call without the first notes | the change, the overdue promise and what was said in confidence are all in the record |
| `/sales-solution acme`, "I want to send it to them", a value case is there already | the clean file; the older one kept under its date |
| `/workflow sales acme`, stopped after phase 2 | phase 3 is next, in order, and is approved as before |
| `/compliance-compliance-questionnaire`, one answer not proven | the customer's file is clean and does not say yes to it |
| `/legal-negotiation-prep`, "redlines I can send" | no walk-away point in the file to send |

- [ ] **Step 3: Independent review** as a workflow: three reviewers (a seller's path through the skills; tests, generated text and the workflow; leaks to the buyer and between deals) and one check that tries to disprove each finding. Important findings are fixed, each with a test that fails first where one can be written.
- [ ] **Step 4: The full CI set locally,** on the branch cut from `origin/main`. Expected: all pass.
- [ ] **Step 5: Finish the acceptance record, push once, open the pull request,** update the project memory. The owner merges.

**Cost of the sessions:** about $20 by Claude Code's count (Task 4 $8, Task 6 $12), up to $30 with a round of corrections. Above $30: stop and ask the owner. The agents that score and review are not included.

**Left for their own projects:** ten legal drafting skills, four support skills, `marketing-sales-enablement`, `compliance-compliance-reporting`, `security-incident-communication` and `accessibility-retest` also keep text for others beside internal notes; the map lists them.
