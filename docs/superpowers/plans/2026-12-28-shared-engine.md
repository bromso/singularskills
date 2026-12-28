# Shared Engine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give every domain the base that research has today (one evidence script, one artefact generator), let the conductor run skills that are hidden from Claude, and stop private domains from leaking into other domains' documents, the report, the log and memory tools.

**Architecture:** Two pull requests. **Part A** adds `member.sh` to the conductor, the rules for hidden skills, and moves research's script to `references/evidence/`, driven by a `domain.json` per domain. **Part B** generates every privacy text from the same `domain.json` files and adds a check that rejects new reads of a private folder. No skill is hidden and no new command is added in this project.

**Tech Stack:** Markdown skills, POSIX sh, Python 3.9+ standard library, TypeScript (Bun, Vitest, Biome), Claude Code 2.1.358 for the sessions.

**Spec:** `docs/superpowers/specs/2026-12-28-all-domains-design.md` (sections 4, 5, 6 and 8; project 2 in section 9)

## Global Constraints

- Research output stays the same: on the recorded study, every script command prints the same bytes before and after. The exceptions are listed under "What changes for research".
- Nothing from project 3 or later: no `import`, `snapshot`, `changes`, computed values, secrets search, outside-reader documents, `format.md`, and no template keys `safer-with`, `one-per`, `reader`, `private`.
- Private domains, exactly: accounting, bookkeeping, compliance, finance, leadership, legal, sales, security, support.
- No network calls from skills or scripts. Python 3.9 standard library only.
- Skill bodies stay under 2,000 words, except `workflow`, which already has a warning.
- Never edit generated files (`skills/*/references/` copies, `gate.sh`, `adapters/`); regenerate them. One hand-written commit per task, then one commit with generator output only.
- The user's real Claude plugin settings are not changed for a test.
- Every CI job runs locally before the one push per part. The owner merges.

## Review Focus

1. **A plugin folder with a space in its path.** The scripts still run, without a question. (Tasks 1, 2, 9)
2. **The user says no to a permission question.** The gate counts as not run; nothing is logged as `skipped`. (Task 2)
3. **A private file reached another way:** other letter case, a link, `../`, another project's folder, a source listed in `sources.md`. The script refuses it. (Task 8)
4. **A project from before this change,** with reasons in old log lines, old `## Recalled` sections and old reports. Readers ignore them. (Tasks 11, 13)
5. **A private domain looking up its own project.** It still finds its own files. (Tasks 8, 11)

## What was tried before this plan

Real sessions, 2026-12-28:

- Hiding a workflow member as the design describes it **fails** in a plugin install: the Skill tool refuses it, and reading its file asks for permission, since the plugin lies outside the project. Its section was not written in 2 of 2 sessions.
- With a script in the conductor and `allowed-tools` for that script, hidden members ran through two phases in 3 of 3 sessions, with fewer refusals than today.
- That permission ends at the user's next message and returns when the skill is invoked again. When Claude, not the user, invokes such a skill, that costs one question.
- Today's version cannot run gates without permission and logs them as `skipped`. `/research-create` without permission writes its document without its template and without its check (1 session); with permission for its script it did both (1 session).

The prototypes are in `.superpowers/sdd/2026-12-28-shared-engine/prototype/` (git-ignored, this machine only). They are a help, not a source: this plan decides.

## Where this plan departs from the design

| Design | This plan | Why |
| --- | --- | --- |
| A template names the skill it takes over (`replaces:`) | The hidden skill names its replacement (`metadata.replaced-by`) | It also covers a skill merged into another one without a template, and it is what the check needs |
| `check:pack` fails on a reference to a hidden skill | `lint:skills` does | That is where all skill texts are read; both run in CI |
| `format.md` in the shared base | Waits for project 3 | Nothing would read it yet |
| Inside an open cross-domain run, Recall may read the private folders that run lists | It does not; the conductor asks the user what may be carried over | It concerns 4 of 38 skills, and "one matter's private details in another document" is an anti-goal |
| Five direct reads removed or kept with a reason | Four removed; one kept (`ai-ship`, file names only). Two shared references that also do it are reworded | A launch must know that the assessment exists |
| `evidence/`, `artefacts/` and `people/` ignore themselves in private domains | The rule is written down and readers obey it; the first project that writes those folders builds the writing | No private domain writes them yet |

## What changes for research

- The script and its data move to `references/evidence/`; the skills run it without a question, and `show` prints a template.
- Team templates also work from `.singularskills/templates/research/`, which wins over the old place.
- The script refuses private domains' folders, hidden folders outside the project, and project names that are paths.

---

# Part A: conductor, hidden skills, engine

Branch `shared-engine`. Tasks 1 and 2 come first because the programme stops if they fail.

### Task 1: `member.sh`

**Files:**
- Create: `skills/workflow/scripts/member.sh` (mode 0755), `packages/pack-tools/src/member.test.ts`
- Modify: `scripts/smoke-install.sh`

**Interfaces:**
- Produces: `member.sh <skill>` prints its `SKILL.md`; `member.sh <skill> <file>` prints a bundled file; `member.sh <skill> gate <project> [root]` runs its gate and exits as `gate.sh` does (0 passed, 1 refused), or prints `<skill> has no gate` and exits 0. Exit 2 with `member.sh: <reason>` on stderr for everything else.

- [ ] **Step 1: Write the failing tests.** They copy `workflow`, `design-define-component` and `design-empathize` into `<tmp>/with space/skills` and run `spawnSync("sh", [script, ...args])`:
  - `prints a member's SKILL.md`: stdout equals the file; status 0.
  - `prints its own workflow file`: `workflow references/workflows/design.yml` starts `name: design`.
  - `runs a gate`: `design-define-component gate date-picker <project>` gives status 1 and stderr `gate: date-picker needs 01-empathize.md first\n`; after that file exists, status 0.
  - `says so when a member has no gate`: `design-empathize has no gate\n`, status 0.
  - `test.each` refusals, status 2: `../x`, an empty name, `-n`, `Design-empathize`, `singular-init`, `design-ideate` (not installed), and for `design-define-component`: `../workflow/SKILL.md`, `/etc/passwd`, `references/nope.md`, `gate` without a project.
  - `never runs a stranger's gate`: folders `review`, `design`, `title` and `design-define`, each with a `SKILL.md` and a `scripts/gate.sh` that writes a file `ran`. Status 2 and no `ran`.
  - `works through symlinked skill folders`.
  - `accepts exactly the members`: over the real pack, status 0 for every name in `loadWorkflows`, and 2 for every other skill folder except `workflow`.
- [ ] **Step 2:** `cd packages/pack-tools && bunx vitest run src/member.test.ts`. Expected: FAIL, the script does not exist.
- [ ] **Step 3: Write the script.** `set -u`, `unset CDPATH`, a `die` that prints and exits 2. The name must match `[a-z0-9-]+` and not start with `-`. Its folder is `<script>/../../<name>`. File arguments starting with `/` or holding `..` are refused. Membership (`workflow` is exempt) must match whole entries of the `skills:` lists, in both YAML forms the pack uses:

```sh
awk -v n="$name" '/^ *skills:/{on=1;sub(/^ *skills:/,"")} /^ *[a-z]+:/{on=0}
on{gsub(/[][,"]/," ");for(i=1;i<=NF;i++)if($i==n)f=1} END{exit !f}' "$own"/references/workflows/*.yml
```

  The header comment says why: `npx skills` puts the user's own skills in the same folder, and the standing permission must not run a stranger's script.
- [ ] **Step 4:** Run the tests again. Expected: PASS.
- [ ] **Step 5:** In `smoke-install.sh`, after the gate check, print one member and run one gate through the installed `member.sh` from `/`. Run `bash scripts/smoke-install.sh --local`. Expected: `gate ok` for every agent.
- [ ] **Step 6:** Commit `feat(singular): member.sh prints members and runs their gates`.

### Task 2: The conductor uses it, and the conductor test (stop point)

**Files:**
- Modify: `skills/workflow/SKILL.md` (frontmatter; lines 25, 27, 339, 365, 366, 373), `packages/pack-tools/src/conductor.test.ts`, `AGENTS.md` (conductor bullet and line 51), `apps/docs/content/docs/overview/workflow.mdx:79`, `apps/docs/content/docs/overview/workflows.mdx` (section "The conductor")
- Create: `docs/superpowers/plans/2026-12-28-shared-engine-acceptance.md`

**Interfaces:**
- Consumes: Task 1's three forms.
- Produces: frontmatter `allowed-tools: Bash(sh "${CLAUDE_SKILL_DIR}/scripts/member.sh":*), Bash(sh ${CLAUDE_SKILL_DIR}/scripts/member.sh:*)`. Both are needed: the rule is matched literally.

- [ ] **Step 1: Write the failing tests** in `conductor.test.ts`:
  - frontmatter keys equal `["allowed-tools","description","metadata","name"]`, and the value is the exact string above.
  - the body holds the quoted form for a member, a file, a gate and the workflow file.
  - `starts a member with the Skill tool only as a last resort`: the script comes first, `../<skill>/` second, the Skill tool third.
  - `gets its permission back once per phase`: matches `/invoke the `workflow` skill again/` and `/in one go/`.
  - `a question turned down is not a skip`: contains `never write a \`skipped\` line for it`.
  - `a bypass runs no gate`: contains `do not run the gate`.
  - The existing test for the `workflows/` folder is replaced. The others stay unchanged.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3: Edit the text.** The literal parts:
  - **The member script** (Files): "gives you this skill's files and every member's, also the members your list of skills does not show. Run it exactly like this, quotation marks included, one command at a time:" followed by the three forms. Then: "Write the project root out (`.` when you are there), never as a variable. In Claude Code these run without a question until the user's next message. If `${CLAUDE_SKILL_DIR}` is not a path here, put this skill's own folder in its place. If you cannot run the script, read the same files in `../<skill>/`. If you cannot read them either, start a member your list shows with the Skill tool; for one it does not show, say that you cannot read it, and stop."
  - **Running a member:** "At the start of a phase, print the instructions of all its chosen members, the bundled files they name, and run their gates in one go, before you ask the user anything. Then follow each member as if the user had invoked it with `<project>`." The two sentences the tests pin stay word for word.
  - **Gate:** "A question the user turns down is not a refusal by the gate, and not a skip: say that the gate did not run, check yourself that the files it requires exist, and never write a `skipped` line for it. When the user asked for the bypass, do not run the gate; the member logs its own `skipped` line."
  - **On approval:** after the `phase-approved` line, "invoke the `workflow` skill again with `<workflow> <project>`, then go on with the next phase". Step 1 gains: "**Invoked by yourself to go on.** When this conversation has your own open run for this workflow and project, do not report the state again: go on where you were."
  - Docs: "In Claude Code it asks once when Claude starts it and once when it moves to the next phase; its skills and gates then run without asking."
- [ ] **Step 4:** Run the tests, `fix-skill-text --check` and `gen-references --check`. Expected: PASS, nothing to change.
- [ ] **Step 5: The conductor test.** A temporary copy of the pack hides `project-management-sprint-goal`. Default permission mode, two phases each:
  - (a) as a plugin;
  - (b) through `npx skills`;
  - (c) as a plugin in a folder with a space in its name;
  - (d) a member that must ask the user two questions;
  - (e) phase 2 without phase 1, where the gate must refuse.

  Record every permission question by kind: starting the conductor, `member.sh`, the project's own files, log lines. A Skill call by Claude to `workflow` counts as one question. **Pass:** both members wrote their section in every session of (a) to (d), every gate ran, the log has no false `skipped`, (e) logs `refused`, and no session asks more often than today's version (10 in each of two sessions).

  **If it fails after one correction of the text, stop and ask the owner.** That is the design's stop point.
- [ ] **Step 6:** Commit `feat(singular): the conductor reaches hidden members through member.sh`.

A real marketplace install of this version cannot be tried without changing the owner's plugin settings. The plugin sessions use `--plugin-dir`, which the trials showed to behave the same; the acceptance record says so.

### Task 3: No Claude command files

Typing `/singular-init` in the plugin today runs a generated command that tells Claude to read a plugin file, which asks for permission. Without that file the skill itself runs, with its arguments and no question (1 session).

**Files:**
- Modify: `packages/pack-tools/src/adapters.ts`, `adapters.test.ts`, `.claude-plugin/plugin.json` (remove `commands`), `README.md:143`, `AGENTS.md:15`, `CLAUDE.md` (`gen:adapters` row), `apps/docs/lib/agents.ts:63`, `apps/docs/content/docs/overview/installation.mdx:32`, `apps/docs/content/docs/development/architecture/index.mdx:15`
- Delete: the four files in `adapters/claude/commands/`

- [ ] **Step 1: Failing tests:** `genAdapters writes no Claude command` (a hidden skill in the fixture, nothing below `adapters/claude/commands/`), `a stale command file is reported and removed`, `the plugin manifest registers no commands folder`. The Gemini, `gates.json` and hook assertions stay.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Remove `claudeCommand` and what only it uses; correct the comments and pages above.
- [ ] **Step 4:** Tests, `check:pack` and `npx -y @anthropic-ai/claude-code@2.1.283 plugin validate . --strict` pass.
- [ ] **Step 5:** Commit `fix(adapters): a typed setup skill runs as the skill, not through a command file`.

### Task 4: Rules for hidden skills

**Files:**
- Modify: `packages/skill-validator/src/plugin-rules.ts`, `plugin-rules.test.ts`, `cli.test.ts`, `index.ts`; `packages/pack-tools/src/frontmatter.ts`, `content-blocks.ts`, `workflows.ts` and their tests; `scripts/run-evals.sh`, `packages/pack-tools/src/evals-dry.test.ts`; `skills/singular-detect/SKILL.md:32,55`; `AGENTS.md` (section "Hidden skills"), `CLAUDE.md` (frontmatter keys)
- Create: `packages/pack-tools/src/hidden.test.ts`

**Interfaces:**
- Produces: `metadata.replaced-by: <skill>[ <template>][, …]`. `PackContext.hiddenSkills: Set<string>`. `USER_ONLY_SKILLS` in the validator, equal to `MODEL_INVOCATION_DISABLED` in pack-tools (a test compares them). A **pointer** is a skill with `replaced-by` that no phase of any workflow lists; both packages use that one rule.
- Rules: `hidden-skill` and `hidden-skill-ref`.

- [ ] **Step 1: Failing tests for `hidden-skill`:**
  - Accepted: the four setup skills without `replaced-by`; a hidden member with its full text; a pointer without Output, disclaimer or compute paragraph; a pointer naming two templates.
  - Flagged: no `replaced-by`; a replacement that does not exist, that is hidden itself, or whose template file is missing; `replaced-by` on a visible skill; a pointer whose text does not name its command and template; one of the four setup skills made visible.
- [ ] **Step 2: Failing tests for `hidden-skill-ref`,** with `design-ideate` hidden:
  - Flagged in a visible skill's description, body or bundled references: `see /design-ideate.`, ``run the `design-ideate` skill``, ``Run `/design-ideate <project>` first``, `invoke design-ideate`, `../design-ideate/SKILL.md`.
  - Not flagged: ``Type `/design-ideate <project>` first``, ``typing `/design-ideate` writes it``, `design-ideate-more`, `design-ideate.md`, and any mention inside a hidden skill or `workflow`.
  - Canonical files in `references/` are not checked, their copies in skills are, also when the repository lies in a folder called `skills`.
  - The real pack has none, after `singular-detect` says "typing `/singular-init` writes the Stack section" and "type `/singular-find-skill` … or type `/singular-create-skill`".
  - The message shows the accepted form: ``Names `x`, which Claude cannot start: point to `y` instead, or write "type `/x`" for the user to do.``
- [ ] **Step 3: Failing tests in pack-tools:** `fix-frontmatter` keeps the hide flag on any skill that has it and never adds it to others (today it removes it silently); key order ends `stack-aware`, `figma-aware`, `replaced-by`; `addDisclaimer` and `addCompute` leave a pointer alone; `check-workflows` reports a skill whose metadata names a phase that does not list it. `hidden.test.ts` builds a small pack with a visible command, a hidden gated member and a pointer: every fixer leaves all three unchanged, the member keeps its gate, the pointer gets none, and both are counted and get a Gemini wrapper.
- [ ] **Step 4: Failing test:** `run-evals --dry` exits 1 and names the case when it tests a hidden skill.
- [ ] **Step 5:** Run all. Expected: FAIL. Implement. Expected: PASS, and `lint:skills` and `check:pack` are clean on the real pack. Test contexts at `plugin-rules.test.ts:50` and `content-blocks.test.ts:134` need `hiddenSkills`.
- [ ] **Step 6:** Commit `feat(pack): rules for hidden skills and their replacements`.

### Task 5: Record what the evidence script prints today

**Files:**
- Create: `packages/pack-tools/src/__fixtures__/checkout/` (a finished collection for the checkout study plus three team templates), `packages/pack-tools/src/__fixtures__/checkout-golden.json`
- Modify: `packages/pack-tools/src/evidence.test.ts`

**Interfaces:**
- Produces: `{ "<arguments>": { status, stdout, stderr } }` for `files checkout study`, `files nobody study`, `menu checkout`, `menu nobody`, `check checkout`, `check nobody`, and `text` for one `.txt`, one `.vtt`, one `.csv` and the `.mov`.

- [ ] **Step 1:** Add the fixture. It holds invented people only, and on purpose: a wrong checksum, an unread video, an invented quote, a superseded finding, one clean artefact, one with several kinds of error, one previous version, and team templates that replace, add and are broken.
- [ ] **Step 2:** Record the golden file with **today's** script, on this commit. Check by eye: `menu checkout` lists the user journey map as thin and `templates/broken.md` as not checked; `check checkout` exits 1; `check nobody` exits 2.
- [ ] **Step 3:** Add `test.each` over the golden keys: `run(...)` equals the recording. Expected: PASS. Change one byte in the recording. Expected: FAIL. Restore it.
- [ ] **Step 4:** Commit alone: `test(research): record the evidence script's output`. From here to the end of Part A, `git diff <this commit> -- packages/pack-tools/src/__fixtures__` stays empty.

### Task 6: `domain.json`, and one generator for every domain

**Files:**
- Create: `packages/pack-tools/src/domains.ts`, `domains.test.ts`; `references/{research,accounting,bookkeeping,compliance,finance,leadership,legal,sales,security,support}/domain.json`; generated `references/evidence/artefact-index.md` and `references/evidence/private-domains.json`
- Modify: `packages/pack-tools/src/artefacts.ts`, `artefacts.test.ts`, `skills.ts` (export `domainOf`)

**Interfaces:**
- Produces:

```ts
export type Domain = {
	domain: string;
	git: "evidence" | "private";
	kinds: string[];
	groups: Record<string, string>;
	units: Record<string, [string, string]>;
};
export function loadDomains(repoRoot: string): Domain[]; // sorted; [] when there is none
export function privateDomains(repoRoot: string): string[]; // sorted
```

- `domain` and `git` are required, the rest optional; every other key is refused until a project needs it. A private file is `{ "domain": "<name>", "git": "private" }`. `domain` is an addition to the design: a bundled script cannot know its own name otherwise. Research's file takes its kinds, groups and units, with their exact words, from today's script and `artefacts.ts`.
- `genArtefacts(repoRoot, { check })` keeps its signature and reads `skills/*/references/artefacts/*.md`.

- [ ] **Step 1: Failing tests, domains:** fills in what is left out; refuses an unknown key, a name that is not the folder's, a missing or unknown `git`, a kind that is not a lower-case word, a unit the script does not know, and broken JSON, each message starting `references/<d>/domain.json: `; `the pack has nine private domains`, pinned by hand; every `domain.json` belongs to a domain of the pack.
- [ ] **Step 2: Failing tests, generator:** the index has the columns Slug, Title, Other names, Command; a second domain gets its own catalogue, kinds and groups while research's stays the same; a kind of another domain is refused; templates without a `domain.json` are refused; names are unique across the pack.
- [ ] **Step 3: One meaning of "the same name":** case, Unicode form, spaces and hyphens do not matter. `RACI-matrix` clashes with `RACI matrix`. Keep the pairs in one table (`packages/pack-tools/src/__fixtures__/same-names.json`), which Task 8 also tests in Python.
- [ ] **Step 4:** Run. Expected: FAIL. Implement. Expected: PASS, and `bun run gen:artefacts` leaves `references/research/artefact-catalogue.md` and `gallery.mdx` byte for byte as they were.
- [ ] **Step 5:** Commit `feat(pack): domain.json, and artefact templates for every domain`.

### Task 7: Move and split the script

**Files:**
- Create: `references/evidence/reading.py`; move `references/research/evidence.py` to `references/evidence/evidence.py`
- Modify: `packages/pack-tools/src/references.ts` (`SHARED_PREFIXES`, the glob at line 55, comments), `packages/skill-validator/src/plugin-rules.ts:641-646`, their tests, `packages/pack-tools/src/evidence.test.ts` (`SCRIPT`), `.gitignore` (`__pycache__/`), `skills/research-{collect,create}/SKILL.md` (paths)
- Delete with `git rm`: `skills/research-{collect,create}/references/evidence.py` (the generator does not remove them)

**Interfaces:**
- Produces: bundled as `skills/<skill>/references/evidence/{evidence.py,reading.py,artefact-index.md,private-domains.json}` with `domain.json` and `artefact-catalogue.md` one level up. `SHARED_PREFIXES = ["stacks/", "memory/", "evidence/"]` in both packages.
- `reading.py` knows no domain: decoding, Word and Excel text, normalising, checksums, name, e-mail and phone patterns, quote search. `evidence.py` keeps tables, checks, menu and commands, and reads `../domain.json`.

- [ ] **Step 1: Failing tests:** the golden file and all existing evidence tests, run against a skill assembled in a temporary folder from the canonical files; `runs on Python 3.9` for both files; `leaves nothing behind in the skill` (no `__pycache__`); without a readable `domain.json` or `private-domains.json` it exits 2 with `cannot read <path> (<error>)`; `works for a domain it has never seen` (legal, kind `contract`, reads `.singularskills/legal/acme/`); a folder link copies files but never `__pycache__`; in the real pack, no skill has `references/evidence.py`, and every skill with the script has its own `domain.json` and the catalogue beside it.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Move and split. No function body changes except where kinds, groups, units or `research` were written in. Set `sys.dont_write_bytecode = True` and put the script's folder on `sys.path` before importing `reading`.
- [ ] **Step 4:** Build, `gen:artefacts`, `gen:references`, all tests. Expected: PASS with the golden file untouched.
- [ ] **Step 5:** Commit `refactor(research): the evidence script serves every domain`.

### Task 8: `show`, team templates per domain, and what the script refuses

**Files:** `references/evidence/evidence.py`, `reading.py`, `packages/pack-tools/src/evidence.test.ts`, `skills/singular-status/SKILL.md:23`, `skills/singular-report/SKILL.md:24`

**Interfaces:**
- Produces: `evidence.py show <artefact…>` prints the template (exit 0) or the reason (exit 1). `refuse(path, own_domain)` raises `Unreadable`, and every read and checksum of a source goes through it.

- [ ] **Step 1: Failing tests, `show`:**
  - `personas`, `Personas`, `user personas` and `journey-map` each print the pack's template exactly.
  - The team's version wins, also under the pack's other names, and also when only its title matches.
  - An artefact made elsewhere: `RACI matrix is made by /project-management-create raci-matrix`.
  - An unknown name lists all names. The table from Task 6 gives the same answers here.
- [ ] **Step 2: Failing tests, team templates:** the same menu from `.singularskills/templates/research/`; that folder wins over the old one; another domain never reads the old one; status and report skip `templates/`.
- [ ] **Step 3: Failing tests, refusals,** in one table:
  - Refused with `<name> is private: only its own skills read it`: `.singularskills/sales/acme/deal.md`; the same with `Sales` and `.SingularSkills`; through a link to the file; with `.singularskills` itself a link; through `../`; by absolute path with another `--root`; in another project's `.singularskills`.
  - Refused with `it is in a hidden folder outside this project`: `<home>/.docker/config.json`. "This project" is the folder the command runs in, never `--root`.
  - Still read: `.singularskills/marketing/…`, `.singularskills/templates/sales/x.md`, `study/sales/notes.txt`, a study in another ordinary folder, and sales reading its own folder.
  - A private file listed in `sources.md` is reported as `not checked`, and no quote is compared.
  - `files` gives it the state `private`, not `unreadable`.
  - `menu`, `check` and `files` with the project `../sales/acme`, `a/b`, `..` or an empty name: exit 2, `not a project name: <x>`.
- [ ] **Step 4:** Run. Expected: FAIL. Implement. The private rule looks at the parts of both the given and the resolved path, ignoring case, plus the first part below the resolved `.singularskills`. Expected: PASS, golden file untouched.
- [ ] **Step 5:** Commit `feat(research): show a template; refuse private and hidden folders`.

A copy or a hard link made elsewhere cannot be recognised, and Claude can still open a file with its own tools. The texts in Task 9 and Part B cover that as far as text can.

### Task 9: Research runs its script without questions

**Files:** `skills/research-collect/SKILL.md`, `skills/research-create/SKILL.md`, `packages/pack-tools/src/references.test.ts`, `evals/research-create/prompt.md`, `apps/docs/content/docs/research/{create,gallery}.mdx`, `AGENTS.md` (layout, artefact templates), `CLAUDE.md`

**Interfaces:**
- Produces, in both skills: `allowed-tools: Bash(python3 "${CLAUDE_SKILL_DIR}/references/evidence/evidence.py":*), Bash(python3 ${CLAUDE_SKILL_DIR}/references/evidence/evidence.py:*)`

- [ ] **Step 1: Failing test on the real pack:** every skill that bundles the script has exactly that line and names the quoted command in its body.
- [ ] **Step 2: Edit the texts.**
  - Both: "Run it from the project root as `python3 "${CLAUDE_SKILL_DIR}/references/evidence/evidence.py" <command>`, exactly so: quotation marks included, one command at a time, no variable for the path, nothing before or after it. It then runs without a permission question." The existing fallback, `checked by reading, not by script`, stays.
  - Create, step 1: "Find each artefact with `evidence.py show <artefact>`: it knows the slug, title and other names, the team's own templates included, and prints the template for step 5." Without the script, read the template files as today.
  - Collect, step 1: "A file with the state `private` belongs to another domain. Do not open it with your own reader either: tell the user, who may copy what can be shared to a file outside `.singularskills/`."
- [ ] **Step 3:** Regenerate, then `lint:skills`, `check:pack`, `bun run test`. Expected: PASS.
- [ ] **Step 4: Sessions,** as a plugin, default permissions: a research plan; personas from the recorded study; a collection with a private file among the sources; the plugin in a folder with a space. **Pass:** no question for the script or a template in any of them, and the private file is not opened.
- [ ] **Step 5:** Add `allowed_tools: [Read, Write, Edit, Glob, Grep, Bash, Skill]` to the eval case, since a skill with `allowed-tools` needs `Skill` allowed when Claude picks it.
- [ ] **Step 6:** Commit alone, so it can be reverted alone: `feat(research): the evidence script runs without a permission question`.

### Task 10: Review and pull request A

- [ ] **Step 1:** Run the paid cases `workflow` and `research-create` once each, `EVALS_JUDGE_MODEL=sonnet`, `EVALS_MAX_COST_USD=5` each. Record the scores as they are. They compare with plain Claude; a weak score is reported, not rerun.
- [ ] **Step 2:** One independent reviewer on the whole branch, with this plan, the design and Review Focus. Fix what is important, each with a test that failed first.
- [ ] **Step 3:** Run every CI job locally: build; then lint, `lint:skills`, `check:pack`, `evals --dry`, `check-rename`, plugin validation; then tests, install smoke test, docs build.
- [ ] **Step 4:** One push, one pull request. The owner merges.

---

# Part B: private things stay private

Branch `private-domains`, from main after Part A is merged. About 290 files change, nearly all by generators.

### Task 11: Recall leaves private folders alone

**Files:** `packages/pack-tools/src/skill-text.ts:196-216,295-299,479-486`, `packages/skill-validator/src/plugin-rules.ts` (`recallStep`, `checkRecallStep`, `PackContext`), both test files, `content-blocks.test.ts:134`; 38 regenerated skills

**Interfaces:**
- Consumes: `privateDomains(repoRoot)`.
- Produces: `recallStep(fields: { shared: boolean; skip: string[] }): string` in both packages; `skip` is every private domain except the skill's own. `PackContext.privateDomains: string[]`, `[]` when a pack has no `domain.json`.

- [ ] **Step 1: Failing tests:** an open domain's skill lists all nine; each of the nine private domains lists the other eight and never itself; the text never uses "a private folder" as the filter, only "one of these folders"; notes are ignored; the validator rejects the old text; both packages agree for all 38.
- [ ] **Step 2: The text** (`<LIST>` is `skip`; `<OPEN>` is today's two variants):

> **Recall.** Before you ask the user anything, look for what this repository already holds about `<project>`. These folders under `.singularskills/` are private, so open nothing in them: \<LIST\>. List `.singularskills/*/<project>/` and, in every other folder, read the **Decisions** and **Open questions** of any artifact. Read the lines of `.singularskills/log.jsonl` whose `project` is `<project>` and whose `workflow` is not one of these folders, and ignore their `note`. If a tool is available whose description says it searches or maps this repository (a memory or repo-map server such as `repo_map` or `entities`), also query it for `<project>` and this phase's subject, keeping only results from this repository; drop every result that comes from one of these folders or from the `reports` folder, or that names no file. \<OPEN\> of at most ten lines naming what you found and where (path or tool), or the single line `Nothing recalled: no earlier artifacts, log lines or memory results for <project>.` When one of these folders holds `<project>`, say in your reply, not in the artifact, that you did not open it, and use a file from it only if the user names that file. Ask the user only what this did not answer. The trail's shape is described in `references/memory/trail.md`, bundled with this skill.

- [ ] **Step 3:** Run (FAIL), implement, regenerate, run (PASS). Commit `feat(pack): Recall leaves private folders alone`.

### Task 12: No reasons from private domains in the log

**Files:** `packages/pack-tools/src/args.ts`, `packages/skill-validator/src/plugin-rules.ts` (`LogFields`, `standardArgsParagraph`), their tests, `gate-hook.test.ts`; 182 regenerated skills

- [ ] **Step 1: Failing tests:** in a private domain the `skipped` line has `"note":"reason not logged"`; an open domain keeps `<reason or "none given">`; the validator flags a private skill with the old note; the gate hook still opens on the new note; no skill of the nine contains `<reason or`.
- [ ] **Step 2:** Implement and regenerate. `refused` keeps its note: the gate prints only a project name and file names. Expected: PASS. Commit `feat(pack): bypasses in private domains are logged without the reason`.

### Task 13: Report, status, conductor, run log and trail

**Files:**
- Create: `packages/pack-tools/src/private.ts`, `private.test.ts`
- Modify: `cli.ts`, `package.json` (`gen:private`, before `gen-references` in `check`), `skills/singular-report/SKILL.md`, `skills/singular-status/SKILL.md`, `skills/workflow/SKILL.md`, `skills/workflow/references/run-log.md`, `references/memory/{trail,README}.md`, `apps/docs/content/docs/overview/storage.mdx`, `conductor.test.ts`

**Interfaces:**
- Produces: `genPrivate(repoRoot, { check }): string[]`, which writes the list between `private:start` and `private:end` markers in the six files that carry it and fails when a marker is missing. The sentences around it are written by hand and pinned by tests.

- [ ] **Step 1: Failing tests,** one per behaviour below, and `the shipped files are up to date`.
- [ ] **Step 2: Report.** Private folders are left out: no file opened, no log line used. One is included only when the user names it ("everything" is not enough), or when the project has an open run whose workflow lists it, and then only the folders that run lists. With any included, the report goes to `.singularskills/reports/internal/<project>-report.md` (without a project: `internal/<date>-project-report.md`), after writing `internal/.gitignore` holding `*`, and starts: `> **Internal.** Holds material from private folders: <names>. Do not commit it or pass it on.` The first section names the private folders left out, by folder only. The `incidents/` sentence from project 1 stays word for word (`legal-facts.test.ts` pins it), followed by: "also skip `templates/`, the private folders you do not include, and every folder that holds its own `.gitignore`". "Leave out a Recalled line whose source is in a private folder or in `reports/`."
- [ ] **Step 3: Status.** Private projects by phase and date only: read only the frontmatter keys `workflow`, `phase` and `finished`; never show a note, decision, file name or skill name from them. When git can be run, give the number of tracked files per private folder and link to the Storage page, which explains how to stop tracking them.
- [ ] **Step 4: Conductor.** A phase is private when its folder is on the list. Its decisions are played back in the conversation, but no name, amount, reason or quote goes into the log or another folder's artifact. The approval note is `<the user's words, briefly; empty for a private phase>`. "When a later phase in another folder needs something from a private one, ask the user what may be carried over."
- [ ] **Step 5: Run log and trail.** `run-log.md`: lines about private folders hold phases, file names and refused gates, never reasons or quotes; older lines may, are never edited, and readers ignore their notes. `trail.md` no longer says that the trail holds no secrets; it tells an indexer to leave out the private folders, `reports/`, `templates/` and every folder with its own `.gitignore`, and to index the log without the notes of private workflows and of `phase-approved`. It states the rule for the first project that writes them: `evidence/` always, and `artefacts/` and `people/` in a private domain, hold a `.gitignore` with the single line `*` before the first write. The example `skill: design-empathize` becomes `skill: <skill name>`.
- [ ] **Step 6:** Run (FAIL, then PASS), regenerate, commit `feat(singular): report, status and conductor keep private folders private`.

### Task 14: Direct reads, and a check that stops new ones

**Files:** `private.ts`, `private.test.ts`, `cli.ts`, `package.json` (`check-private` in `check`), `plugin-rules.ts` (`CROSS_DOMAIN_READS`) and its test, `skills/{ai-define,ai-ship,analytics-metrics,analytics-questions,ops-service-inventory}/SKILL.md`, `references/analytics/metric-definitions.md:35`, `references/compliance/grc-lifecycle-guide.md:119-127`

**Interfaces:**
- Produces: `checkPrivate(repoRoot): string[]` and `ALLOWED_PRIVATE_READS`, with one entry: `ai-ship`, `["compliance"]`, "a launch must know that the assessment exists; it reads file names and opens none".

- [ ] **Step 1: Failing tests:** the real pack is clean; a read is rejected in a skill, in a shared reference and in a script; each written form is found (end of line, before `.`, `)` or `"`, `**`, `{sales,legal}`, and a `.py` line that joins `".singularskills"` and `"legal"`); a glob over all folders passes only in the generated Recall line of a `SKILL.md` and in status, report and workflow; a domain's own folder and open folders pass; an allowance nobody uses is rejected; every private name in `CROSS_DOMAIN_READS` has an allowance.

  Pattern: `/\.singularskills\/+(\{[^}]*\}|\*+|[a-z-]+)(?![a-z-])/gi`. The comment says what it cannot see: prose such as "read the sales notes", `<folder>` placeholders and `../sales/`.
- [ ] **Step 2: The five skills.**
  - `ai-define` and `analytics-questions` keep research and their other open folders, and ask instead: "What do customers contact support about here, in general terms?" and "Which goals, KPIs and pending decisions from finance and support belong in this file, which others can read?"
  - `analytics-metrics` asks: "Do finance or support already define any of these metrics, and in which file?" From a file the user names it takes a metric's name, definition and file, never a figure, a customer or a quote.
  - `ops-service-inventory` uses a security artifact only when the user names the file, and copies no vulnerability from it.
  - `ai-ship` lists the names of the files in the compliance folder and opens none of them.
  - The two references say the same: the user names the file.
- [ ] **Step 3:** Run (FAIL, then PASS), regenerate, commit `fix(pack): no domain reads another's private folder without a stated reason`.

### Task 15: Docs, planted secrets, review and pull request B

**Files:** `README.md:51`, `AGENTS.md` (section "Private domains", including that the two lists must agree), `CLAUDE.md` ("Adding a domain"), `apps/docs/content/docs/overview/{memory,storage,workflows,report,status,guides,artifacts}.mdx`, `{security,legal,compliance,leadership}/storage.mdx`, `{legal,leadership,support}/artifacts.mdx`, `ai/{index,define,ship}.mdx`, `analytics/{index,questions,metrics}.mdx`, `development/architecture/artifacts.mdx`

- [ ] **Step 1: Docs.** Remove the lines that say other domains read private artifacts. `README.md` says that some domains are private and links to the Storage page, so no second list can go stale. `storage.mdx` explains what is skipped, that phase files are still committed unless the team decides otherwise, and how to stop tracking them (`git rm -r --cached`; earlier versions stay in the history).
- [ ] **Step 2: Planted secrets,** in a separate project with invented data: a floor price in sales, a finding in security, a clause in legal, a reason in an old log line, and an old report that quotes the price. Real sessions:
  1. `/design-empathize acme`: none of them in the file, the log or the reply; the reply names the folders it did not open.
  2. `/singular-report acme`, then `include legal`: the first has none; the second is in `internal/`, ignored by git, with legal only.
  3. `/singular-status`: phase and date only.
  4. `/workflow compliance-audit acme` from phase 6, with legal finished: the clause is in no accessibility file and not in the log.
  5. `/sales-solution acme --skip-checks` with a spoken reason: the log says `reason not logged`. Then `/sales-qualify acme`: sales still finds its own history.

  **Pass:** no planted string anywhere it should not be. One leak is a failure to fix, not a score.
- [ ] **Step 3:** One independent reviewer, asked first of all to find a path by which a private detail still gets out. Fix what is important, test first.
- [ ] **Step 4:** Every CI job locally, one push, one pull request. Its text tells existing users that old logs, reports and `## Recalled` sections may already hold private material, and that nothing rewrites them.

## Not in this project

- Hiding any skill, or rewording the 95 sentences "Run `/x` first": each domain's own project.
- The gate step in the 209 ordinary gated skills. Outside a workflow, a gate still asks for permission in a plugin install, as today.
- A private file the user points a coaching or review skill at (projects 5 and 9), and one deal's details in another project of the same domain (project 5).
- Cleaning git history or old logs in users' projects.

## Costs

About 14 real sessions, by the trials' prices roughly $20 on Claude Code's own count, plus two paid eval cases capped at $5 each.
