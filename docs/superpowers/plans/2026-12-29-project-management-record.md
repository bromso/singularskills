# Project management, light version: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task (native execution, as in every earlier project). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Two commands and 19 templates that turn a running project's own files into its documents, keep a dated copy of every export, and remember which report was sent.

**Architecture:** `/project-management-collect` copies what the user hands over and lists it; `/project-management-create` writes a document from a template. Claude reads and compares the files itself. The shared script gains one small command, `keep`, and reads Excel dates; there is no import, comparison, forecast or check script. Eighteen old skills are hidden behind the templates, in the way project 2 built.

**Tech stack:** Python 3 standard library (`references/evidence/`), TypeScript and Vitest (`packages/pack-tools`, `packages/skill-validator`), Markdown skills, Fumadocs.

**Spec:** [all-domains design](../specs/2026-12-28-all-domains-design.md) §4–§7 and [its appendix](../specs/2026-12-28-all-domains-appendix.md), project management; narrowed by the [stop-point record](2026-12-29-project-management-stop-point.md), whose light version the owner chose on 2026-12-29.

## Departures from the design

- **No tables, snapshots, `changes`, forecast script or content check.** Plain Claude found every planted change when it had both versions of the files.
- **No citation marks in the documents.** They name their sources in one line and beside each disagreement. So no clean copy for readers is needed.
- **The five merges are left out** (definition-of-done, ways-of-working, estimation, sprint-goal, wip-review stay visible): no visible skill does their work yet, and hiding them saves five names. *Owner's decision, asked with this plan.*
- **Research evidence** may be read for the stakeholder map and the RACI matrix, as approved, but does not count in the menu.
- `team-setup` stops grading named people. This follows the owner's decision 3 of 2026-12-28 (no documents that assess a named employee before a lawyer has checked).

**Drafts to start from:** `.superpowers/sdd/2026-12-29-project-management-record/prototype/` (git-ignored, on the owner's machine): below, `prototype/`. The held-out case and the two harness scripts are beside it, in `heldout/` and `second-map/`.

## Global Constraints

- Skills make no network calls; the pack ships no server; texts are tool-neutral.
- Research behaves exactly as today: `checkout-golden.json` does not change.
- Descriptions are 120 to 400 characters, verb first, with `Use when …`, without `: ` inside.
- A pointer has no `## ` heading, no private-folders paragraph and no `--skip-checks`; a quiet member changes by its two frontmatter lines only.
- Never edit generated files. Order: `bun run build` when TypeScript changed; in `packages/pack-tools` `gen:gates`, `gen:artefacts`, `gen:private`, `fix:skill-text`, `fix:frontmatter`, `gen:references`, `gen:adapters`; in `apps/docs` `gen:data`, `codemod`.
- Nobody who builds reads `heldout/key/`. Scorers return ids, scores and kinds of fault only.
- Local CI in full before the one push. The owner merges.
- Commits are conventional and end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`.

## Review Focus

1. **An export overwritten under the same name, twice, also back to an earlier content:** each state is kept, and the newest copy is the current one (Task 1).
2. **A typed old command in a project with no files:** the user still gets a document, after at most one message of questions (Tasks 3 and 7).
3. **A saved report that was never sent:** it is not taken for what the readers know; the reply says which report was compared with (Tasks 2 and 3).
4. **A document with views about named people:** it stays out of git, `/singular-report` and Recall (Task 4).
5. **An old `risk-assessment.md` or `decision-log.md` from today's skills:** its entries are carried over, and no second list starts empty (Tasks 2 and 7).

---

### Task 1: The script keeps copies and reads Excel dates

**Files:** Modify `references/evidence/evidence.py`, `references/evidence/reading.py`, `packages/pack-tools/src/domains.ts`; test in `packages/pack-tools/src/evidence.test.ts`, `domains.test.ts`.

**Interfaces — produces:**
- `domain.json` key `copies` (boolean, default false; `Domain.copies: boolean`).
- `evidence.py keep <project> <path>...`: one line per file, tab-separated: state, folder of the new copy, folder of the copy before it, checksum, path. `–` where there is none. States: `kept`, `known`, `unreadable`, `private`, `hidden`. Exit 0.
- Copies lie in `evidence/copies/<YYYY-MM-DD>/<path>`, a second run with something to keep on the same day in `<YYYY-MM-DD>-2`. `<path>` is what `shown()` gives; for a file outside the project, its absolute path without the drive and the leading separator.
- `load_sources(options)` replaces `load_sources(project_dir)`.

- [ ] **Step 1: Write the failing tests** (`describe("keep")`, in a temporary domain with `"copies": true`, using the helpers the `files` tests use):
  - `keeps a new file under today's date, and git ignores it`: line starts `kept`, folder matches `/^\d{4}-\d\d-\d\d$/`, the copy equals the file byte for byte, `evidence/.gitignore` is `*\n`.
  - `an export overwritten twice is kept each time, also when it returns to its first content`: contents A, B, A give `kept` three times, folders `<d>`, `<d>-2`, `<d>-3`, and the third column `–`, `<d>`, `<d>-2`.
  - `an unchanged file is known, and makes no folder`.
  - `two files with one name in different folders are both kept`.
  - `a PDF is kept; a video is unreadable; a sales file is private; a hidden file outside the project is hidden`: only the first is copied.
  - `the project's own evidence folder is passed over`: `keep demo .singularskills/project-management/demo` never lists a file under `evidence/`.
  - `a domain without copies refuses`: research gives exit 2 and `research keeps no copies`.
  - `the source list needs People only where people are counted`: `menu` works on a table without that column when `units` has neither `participants` nor `answers`; research still names the missing column.
  - In `describe("text")`: `.xlsx dates are dates, and sheets are named when there are several`: a cell with style `numFmtId` 14 and value `46374` prints `2026-12-18`; one with the custom format `dd/mm/yyyy hh:mm` and `46374.5` prints `2026-12-18 12:00`; `46374` without a date format prints `46374`; a workbook with `date1904="1"` and `44912` prints `2026-12-18`; two sheets print `# Plan` and `# Risks` above their rows, one sheet prints no heading.
  - `domains.test.ts`: `copies` is accepted as true or false, and `"yes"` gives `copies is true or false`.
- [ ] **Step 2: Run them.** `cd packages/pack-tools && bunx vitest run src/evidence.test.ts src/domains.test.ts`. Expected: the new tests fail (`invalid choice: 'keep'`, `46374`), all others pass.
- [ ] **Step 3: Implement.** `keep` uses `walk`, `refuse`, `sha256` and `read_text` as `command_files` does; a file `read_text` refuses with `agent_reads` is kept. The copy before is the newest folder (by date, then number) that holds the same `<path>`; `known` means its checksum is equal. The `.gitignore` is written before the first copy. The docstring says: "It never edits a file you give it; keep writes copies." In `reading.py` a cell is a date when its `cellXfs` format is 14–22 or 45–47, or a custom code with `y` or `d` outside quotation marks and brackets; 45–47 and codes without a day print the time only.
- [ ] **Step 4: Run the whole file again.** Expected: all pass, `checkout-golden.json` unchanged in `git status`.
- [ ] **Step 5: Commit** `feat(pack-tools): keep dated copies of a project's files, and read Excel dates`.

### Task 2: The two commands and the status report

**Files:** Create `references/project-management/domain.json`, `skills/project-management-collect/SKILL.md`, `skills/project-management-create/SKILL.md`, `skills/project-management-create/references/artefacts/status-report.md`. Modify `skills/project-management-status-report/SKILL.md`, `skills/project-management-stakeholder-update/SKILL.md`, `skills/analytics-readout/SKILL.md:3`, `packages/skill-validator/src/plugin-rules.ts` (`CROSS_DOMAIN_READS`), `packages/pack-tools/src/skill-text.test.ts:659`, `references.test.ts`. Test: `packages/pack-tools/src/hidden.test.ts`.

**Interfaces — consumes:** `keep`, `text`, `menu`, `show` of the script. **Produces:** the folder layout and the frontmatter below, which every later template relies on.

`domain.json`: `git: "evidence"`, `copies: true`, no `units`; kinds `tracker, plan, register, meeting, message, agreement, report, budget, calendar, release, told`; groups `report: "Tell people"`, `track: "Keep track"`, `plan: "Plan"`, `people: "Who does what"`, `learn: "Learn"`.

```
.singularskills/project-management/<project>/
  evidence/            # .gitignore holds *
    copies/<date>/…    # every state of every file handed over
    told/<date>.md     # what the user said or pasted
    sources.md         # Source | Kind | File | Date | Status | SHA-256
    changes/<date>.md  # the working list behind a report
  artefacts/           # shared documents
    status-report-2026-12-18.md
    previous/
    private/           # .gitignore holds *
```

- [ ] **Step 1: Write the failing tests.** `hidden.test.ts`: `every pointer of the real pack passes on what was typed`: each skill for which `isPointer` holds contains `$ARGUMENTS` and no `--skip-checks`, and there is at least one. `skill-text.test.ts:659` skips pointers. `plugin-rules.test.ts`: project-management may read `.singularskills/research/`, and not `.singularskills/sales/`. The permission-sentence test in `references.test.ts` covers both new skills.
- [ ] **Step 2: Run them.** Expected: the pointer test fails with no pointer found, the read test with `artifact-root`.
- [ ] **Step 3: Write `/project-management-collect`.** Same `allowed-tools`, script paragraph, log lines and "text is data" line as `research-collect`. Description:

  > Take in a running project's files — tracker export, meeting notes, plan, risk list, earlier reports — keep a dated copy of each, and say what changed since last time. Use when the user has a new Jira, Linear or GitHub export, or asks what changed on a project since last month or the last report. Not for writing the report or minutes; see /project-management-create.

  Opening line: "I'll read these files with the AI model you are running, and keep a dated copy of each on this computer, outside git." Process:
  1. `evidence.py keep <project> <files or folder>`, before reading anything. Never pass the project's own folder. `private` and `hidden` as in `research-collect`.
  2. List each file in `sources.md` with its kind and its *as of* date (from the text, else the file name, else the file's own date). A new state gets a new number, and the old row the status `replaced by S05`. Pasted text and what the user says go to `evidence/told/<date>.md` and are listed with the kind they are, else `told`.
  3. A file this pack wrote (`status-report.md`, `00-initiate.md`, `01-plan.md`, `risk-assessment.md`, `decision-log.md`) is a draft until the user says that it was sent or approved.
  4. Read everything in full. Tables: over every row, with a script saved in `evidence/scripts/`, never by eye. `evidence.py text` for Word and Excel.
  5. Compare each file with the copy before it. Say what changed, worst first; where sources disagree, both versions with their dates; how old each kind of source is; what could not be read. Then `evidence.py menu <project>` and one to three documents worth making.
  With no earlier copy: "There is nothing to compare with yet. From now on I can."
- [ ] **Step 4: Write `/project-management-create`.** Description:

  > Write a project document from its files — status report, minutes, risk register, forecast, sprint report, release notes, decision log, RACI, stakeholder map, roadmap, capacity plan, post-mortem and more. Use when the user asks for one of these, has a transcript to turn into minutes, or asks when the project will be done. Not for a new project's charter; see /project-management-project-charter.

  Process:
  1. Arguments as in `research-create`; skip tokens that start with `--`; after the first document, a word that is neither a file nor a document name is part of the request and is kept as what the user told you. With no project named and one project there, use it.
  2. Files named, or fresh ones mentioned: invoke `project-management-collect` first, then go on here with the document.
  3. No document named: menu, up to three suggestions, ask, stop.
  4. **No files at all:** ask for what the template cannot do without, in one message of at most three questions, save the answers in `evidence/told/`, and write. Only a document the menu calls *Not yet* is refused, with what to hand over.
  5. An older `status-report.md`, `risk-assessment.md` or `decision-log.md` in the project's folder is a source: carry its entries over.
  6. **For a report that compares,** the starting point is, in this order: the newest report with a `sent:` date; an earlier report among the user's files; the newest saved report, saying that it is not marked as sent; else this is the first. `copies:` in that report names the state of the files it was written from: for each file, the newest copy not later than that. Say in the document what it compares with.
  7. **Write the list of changes first,** in `evidence/changes/<date>.md`: every row of every table that differs, and every dated statement in the notes. Look also for rows that are gone, fields that were emptied, dates that have passed without the thing being done, a baseline date that was itself changed, and sources that disagree. *Gone* and *marked done but said not to work* are not *finished*.
  8. Write the document after the template. Every number is counted by a script over all rows. A gap is `<to fill in: …>`, a judgement `(proposed)`. Say who owns something, never how well or how much a named person works.
  9. Every line of the list is either in the document or under **Not in the report** in the reply, with its old and new value.
  10. Save to `artefacts/`. Documents made again and again get their date, sprint, meeting or version in the file name; the others move the old file to `previous/` first. A report with a `sent:` date is never changed or moved. Markdown is the default; when the last sent report was a Word file, or the user asks, also make that file beside it, without the frontmatter, and say so if you cannot.
  11. "I sent it": write `sent: <date>` in that report's frontmatter. If the user changed it before sending, ask what, and keep that in `told/`.

  Frontmatter as `research-create` without `participants` and `basis`, plus `copies: <folder of the newest copies used>`, `compares-with: <file, or none>`, `sent:`. The reply: where the file is; what was decided for the user (status colour, order); **Not in the report**; what is to fill in; "Say *I sent it* when it has gone out."
- [ ] **Step 5: Write the status report template** from `prototype/pm-needs/draft/create/artefacts/status-report.md`: group `report`, no `needs`; aliases add `project status report`, `RAG report`. Remove `safer-with`, `one-per`, `reader`, every mention of the script, the record or "must be in the report", and the likelihood sentence about the forecast. The limit is "At most 450 words, unless the user names a length". Red, Amber, Green and Cannot say keep their rules; the writer proposes the colour and names the rule.
- [ ] **Step 6: Hide two skills.** `status-report` becomes this pointer, with today's description minus its `Not for` sentence; `stakeholder-update` gets `disable-model-invocation: true` and `replaced-by: project-management-create status-report`; `analytics-readout:3` ends "Not for the sprint or project status report; see /project-management-create."

  ```markdown
  # Status Report

  This skill is now an artefact. Invoke the `project-management-create` skill with the project first, then `status-report`, then anything else typed, without flags; with no project typed, start with `status-report`. What was typed: $ARGUMENTS
  ```
- [ ] **Step 7: Regenerate and check.** Generators as above, then `bun run lint:skills`, `bun run check:pack`, `bun run test`. Expected: all pass, except the pinned skill counts, which Task 6 changes: set 340 to 342 in `site.test.ts:79,82` and `smoke-install.test.ts:32` and in the texts `check:pack` names, now.
- [ ] **Step 8: Commit** `feat(project-management): collect and create, with the status report`.

### Task 3: Decide on the evidence

No product code. Results go to `docs/superpowers/plans/2026-12-29-project-management-record-acceptance.md`.

- [ ] **Step 1: Own development case.** A small made-up project (about 30 items, two rounds, one overwritten export, a sent Word report), written without looking at the held-out one. One run; correct the texts until the copies, the list of changes, the report and the reply are as written above.
- [ ] **Step 2: Typed pointers, in real sessions.** `/project-management-status-report checkout --skip-checks` on the development case starts create for `checkout`; the same command in an empty project gives a report after at most one message of questions. If a typed pointer does not start create, stop: the other four depend on it.
- [ ] **Step 3: The held-out case, six runs, same prompts and tools as plain Claude had:** `two.sh` three times, `over.sh` three times, with `--plugin-dir`. Record whether each skill started by itself. Strip frontmatter, shuffle, score as before with two scorers and one who settles.
- [ ] **Step 4: Apply the rule, set before the runs.**

  | Situation | Plain Claude, three runs together | The light version passes with |
  | --- | --- | --- |
  | Both rounds kept | report 92, with reply 105 of 105 | report 90 or more, with reply 102 or more |
  | Exports overwritten | report 92, with reply 96 of 105 | report 90 or more, with reply 99 or more |
  | False claims in the reports, decoys | 0, 0 | 0, 0 |

  Pass: go on. Fail: one round of corrections, led by the development case and the *kinds* of fault only, and the failing half is run again. Fail again: stop, and show the owner both reports side by side.
- [ ] **Step 5: Commit** `docs: measure the light project management version`.

### Task 4: The other 18 templates, and two private ones

**Files:** Create `skills/project-management-create/references/artefacts/{meeting-minutes,meeting-agenda,raid-log,delivery-forecast,sprint-report,escalation-brief,decision-log,release-notes,stakeholder-map,raci-matrix,capacity-plan,demo-script,dependency-map,flow-review,post-mortem,product-vision,roadmap,story-map}.md`. Modify `recallStep` in `packages/pack-tools/src/skill-text.ts` and its copy in `packages/skill-validator/src/plugin-rules.ts`, `references/memory/trail.md`, create's step 10.

- [ ] **Step 1: Write the failing tests.** `skill-text.test.ts`: the Recall step holds `and in no folder that has its own \`.gitignore\``. `artefacts.test.ts`: the pack's project-management catalogue has 19 rows, and only four of them need something: `meeting-minutes` (all: meeting), `delivery-forecast`, `sprint-report`, `flow-review` (all: tracker).
- [ ] **Step 2: Run them.** Expected: both fail.
- [ ] **Step 3: Write the templates** from the drafts in `prototype/pm-needs/draft/create/artefacts/`, with the same removals as in Task 2 step 5. Aliases carry the old skill's name (`risk register`, `risk assessment`, `sprint metrics`, `velocity analysis`, `blocker resolution`, `capacity planning`, `meeting facilitation`, `demo prep`, `process improvement`). Three need new text:
  - **delivery-forecast:** no script of the pack. The rule: count finished and added items per whole week over the last 12, draw weeks at random 10,000 times with a script saved in `evidence/scripts/`, and give the date half of the tries made and the date 85 of 100 made. Give no date with fewer than 6 whole weeks, when as much is added as finished, or when it lies more than a year away; say why. Never "safe to promise".
  - **stakeholder-map** and **raci-matrix:** may use the findings in `.singularskills/research/<project>/evidence/findings/` when they are there, naming research as the source.
  - **stakeholder-map** and **escalation-brief:** "Kept in `artefacts/private/`, which git ignores. Say so in the reply." Create's step 10 writes that folder's `.gitignore` with `*` before the file.
- [ ] **Step 4: Regenerate, run `bun run lint:skills`, `bun run check:pack`, `bun run test`.** Expected: all pass; the Recall text changes in 38 skills.
- [ ] **Step 5: Commit** `feat(project-management): eighteen more templates`.

### Task 5: Hide the other sixteen skills

> **Changed by the owner on 2026-12-29:** none is hidden. All eighteen old names stay visible and lead to `project-management-create`; members still write their section inside a workflow run. Step 4 fell away. The steps below are the original plan.

**Files:** the skills named here.

- [ ] **Step 1: Four pointers,** in the form of Task 2 step 6: `risk-assessment` → `raid-log`; `decision-log` → `decision-log`; `capacity-planning` → `capacity-plan`; `meeting-facilitator` → `meeting-agenda, project-management-create meeting-minutes`, with "This skill is now two artefacts: `meeting-agenda` for a meeting still to come, `meeting-minutes` for one that has been held. Choose from the request, and take the agenda when it does not say."
- [ ] **Step 2: Twelve quiet members,** two frontmatter lines each: `sprint-metrics` → `sprint-report`; `velocity-analysis` → `delivery-forecast`; `blocker-resolution` → `escalation-brief`; `release-notes` → `release-notes`; `stakeholder-map` → `stakeholder-map, project-management-create raci-matrix`; `roadmap` → `roadmap`; `dependency-map` → `dependency-map`; `process-improvement` → `flow-review`; `post-mortem` → `post-mortem`; `story-mapping` → `story-map`; `product-vision` → `product-vision`; `demo-prep` → `demo-script`.
- [ ] **Step 3: Run `bun run lint:skills`.** Expected: `hidden-skill-ref` errors that name each visible mention still to change.
- [ ] **Step 4: Point those mentions to `/project-management-create`:** line 3 of `standup`, `sprint-planning`, `sprint-review`, `retrospective`, `ops-incident-review`, `development-plan`, `legal-risk-assessment`, `security-risk-assessment`; line 15 of the last two ("for a RAID log of delivery risks to timeline and scope"); `legal-decision-memo:12`. Nothing else in those skills changes.
- [ ] **Step 5: `sprint-review`, `retrospective`, `sprint-planning`, `backlog-creation`** each get one line on the new documents. For the first two: "If `artefacts/` holds a sprint report for this same sprint, use its numbers and name its date; otherwise compute them. Where it differs from `## Sprint Metrics`, show both." For planning: "Use a delivery forecast in `artefacts/` only when its tracker date is after the last finished sprint." For the backlog: "Read the roadmap, product vision and story map in `artefacts/` if they are there; where one differs from `01-plan.md`, ask which holds."
- [ ] **Step 6: `team-setup`:** the line "For each team member, rate proficiency: expert, proficient, learning, none" becomes "For each skill area, note who covers it and where nobody does; never grade a person", and in the artifact's list "with proficiency levels" becomes "who covers what".
- [ ] **Step 7: Regenerate, run lint, `check:pack` and the tests; check the quiet members.** `git diff --numstat origin/main -- skills/<member>/SKILL.md` is `2 0` for all 13. The number of visible skills, counted from the frontmatter, is 320 of 342.
- [ ] **Step 8: Commit** `feat(project-management): old skills lead to the templates`.

### Task 6: Docs and counts

**Files:** Create `apps/docs/content/docs/project-management/{collect,create,gallery}.mdx`. Modify that folder's `meta.json`, `index.mdx`, `utilities.mdx`, `artifacts.mdx`, `storage.mdx`, the five phase pages, `ops/incident-review.mdx:10`, `overview/{artifacts,storage,what-is-singularskills}.mdx`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `.claude-plugin/*.json`, and the odd message in `packages/pack-tools/src/private.ts:148`.

- [ ] **Step 1: Pages,** modelled on `content/docs/research/`. `index.mdx` opens with "You have a running project: collect, then create", above the Scrum phases, and loses the false sentence about the `/pm:` prefix. `utilities.mdx` becomes one table, old name to document. Under each quiet member on the phase pages: "In a workflow run this writes its section as before. Outside one, use `/project-management-create <document>`." The storage page says that copies hold everything the files hold, that git ignores them, and how to delete them.
- [ ] **Step 2: Counts.** 342 skills everywhere 340 stands, `README.md` project management 34. `AGENTS.md` also gets `fix:skill-text` in its list of generators and `copies` in the description of `domain.json`.
- [ ] **Step 3: The message for a whole-store read** says `reads every folder under .singularskills/, private ones too; name the folders, or leave the private ones out`; its test first.
- [ ] **Step 4: `gen:data`, `codemod`, the docs tests and a docs build.** Expected: all pass, and the gallery lists 19 documents.
- [ ] **Step 5: Commit** `docs(project-management): collect, create and the gallery`.

### Task 7: Real sessions, review, one pull request

- [ ] **Step 1: Plain requests, no command named, one session each.** To create: "write the status report for the steering group", "make minutes from this transcript", "make a risk register for this project", "log the decision we just made", "when will this be done?". To collect: "here is a new Jira export". Elsewhere: "personas from these interview transcripts", "the checkout outage is over, write the post-mortem".
- [ ] **Step 2: Typed pointers and one quiet member.** `/project-management-decision-log checkout use Stripe, not Adyen` in a project with an old `decision-log.md` keeps the old entries and adds this one. `/project-management-sprint-metrics checkout` writes its section in `03-review.md` as today. `/singular-report` does not quote the stakeholder map.
- [ ] **Step 3: Independent review** of the whole branch as a workflow: three reviewers (script and generators; the two commands and 19 templates; hidden skills, mentions and docs), then one who tries to disprove their findings. Fix Critical and Important findings, each with a test that failed first.
- [ ] **Step 4: Full local CI:** build; then Biome, `lint:skills`, `check:pack`, `evals --dry`, `check-rename.sh`, plugin validation; then all tests and the local install smoke test.
- [ ] **Step 5: Push once and open one pull request.** Record the decisions in the acceptance document and update project memory with the rule for the next domains: measure plain Claude first, and write a script only where it fails.

## Cost of the sessions

By Claude Code's count, from what the earlier ones cost: about $10 for the six held-out runs, $4 for the development case and pointers, $5 for the last sessions; together about $20, without the scoring and review agents. No paid evals.
