# singularskills

Instructions for agents working on this repository. singularskills is one pack of Agent Skills for digital production work: 343 skills across 21 domains, ordered into gated workflows. Users install it with `npx skills add bromso/singularskills` (any agent) or as the `singularskills` Claude Code plugin; this file is about changing the pack, not using it.

## Layout

```
skills/<domain>-<skill>/     # the pack, flat: SKILL.md, scripts/gate.sh (when gated), references/
skills/workflow/             # the conductor skill: runs a workflow phase by phase
workflows/<name>.yml         # one workflow: phases, member skills, artifact, requires
references/<domain>/         # canonical reference docs shared by several skills of a domain, and domain.json (see "Domains")
references/evidence/         # the evidence script every domain can bundle, and two generated lists
skills/research-create/references/artefacts/  # artefact templates (see "Artefact templates")
references/stacks/           # stack profiles (empty until project 2; see "Stack" below)
evals/<skill>/               # claude plugin eval cases: prompt.md, graders/, fixtures, scaffold
adapters/claude/             # generated: gates.json, gate-hook.sh; hooks.json is written by hand
adapters/gemini/commands/    # generated: Gemini CLI command wrappers
.claude-plugin/              # the one Claude plugin manifest and its marketplace entry
packages/skill-validator/    # validates every SKILL.md (lint:skills)
packages/pack-tools/         # pack checks and generators (check:pack, gen-*)
apps/docs/                   # the docs site (Fumadocs + Next.js, static export)
scripts/                     # run-evals.sh, smoke-install.sh, check-rename.sh
docs/superpowers/            # specs and plans (history; not rewritten)
```

The domains are `accessibility`, `accounting`, `ai`, `analytics`, `bookkeeping`, `branding`, `coaching`, `compliance`, `design`, `development`, `finance`, `leadership`, `legal`, `marketing`, `ops`, `project-management`, `research`, `sales`, `security`, `support` and `singular` (the cross-domain skills). A skill's folder name is `<domain>-<skill>` and equals its frontmatter `name`; it is invoked as `/<domain>-<skill>`.

## How a skill, a workflow file and a gate relate

- A **workflow file** (`workflows/design.yml`) lists phases. Each phase names its member `skills`, the `artifact` it writes (for example `02-define.md`) under `.singularskills/<folder>/<project>/`, and the artifacts it `requires` from earlier phases.
- A **skill** carries `metadata.workflow`, `metadata.phase` and `metadata.artifact` in its frontmatter, matching its workflow file. Its Prerequisites section tells the agent to run `scripts/gate.sh <project>` and to stop if it fails; the prose names the required files too, so the gate holds in agents that do not run scripts.
- A **gate** (`skills/<skill>/scripts/gate.sh`) is generated from the workflow file by `gen-gates`: it exits 1 naming each missing required artifact, else 0. In Claude Code, `adapters/claude/gate-hook.sh` (with `gates.json`, also generated) blocks the write itself. `--skip-checks` bypasses a gate and appends a `skipped` line to the run log, `.singularskills/log.jsonl`.
- The **conductor** (`skills/workflow`) reads the workflow file, runs each phase's members, and records `run-started` and `phase-approved` lines in the run log; a phase is complete only when approved. A member skill hands off to the conductor when you ask for the whole process rather than one step: its Prerequisites open with a generated handoff paragraph that first checks the run log for an open run (the conductor's own run), then the request's intent; a first-phase member picked without being named and without a run asks whether you want just that step or the whole workflow, and a later-phase member runs on its own behind its gate. A member with `metadata.replaced-by` leads to that skill instead.
- A member that writes **one file per item** (`compliance-assess`, one per framework) has a hand-written `scripts/items.sh`: `items.sh missing <project>` prints `complete` only when every item on the project's list has a finished file. The conductor asks it, through `member.sh`, before it offers the phase for approval.

Edit the workflow file, never a generated gate or adapter, then regenerate.

## Skills that lead to another

When a command with templates takes over what an older skill made, the old name stays and leads there: `metadata.replaced-by: <skill> [<template>]` (several separated by commas) names what makes the document now. The skill must be visible and the template must exist in its `references/artefacts/`.

- **Workflow member:** keeps its full text, with its `## Process`, and its gate. In a run it writes its section as before; outside one, its generated handoff paragraph sends the agent to the replacement. All its templates belong to one skill.
- **Pointer:** a skill that no workflow lists is cut down to a few lines that name the replacement and pass on `$ARGUMENTS`. Take it out of every workflow first, the cross-domain ones included. It needs no Output section, disclaimer or compute paragraph.

## Hidden skills

A skill with a top-level `disable-model-invocation: true` is hidden: Claude neither sees nor starts it, but the user can still type its name.

- **Leave a well-named skill visible.** Claude Code shows many skills by name only, so on a new installation a plain request finds the skill whose name says what it makes. Hide one only after a test on a fresh installation shows that plain requests still work without it.
- **Replacement:** except for the four setup skills, a hidden skill needs `metadata.replaced-by`, as above.
- **Workflow member:** the conductor runs a hidden one through `skills/workflow/scripts/member.sh`.
- **References:** a visible skill, its description and its bundled references never send Claude to a hidden skill. Name the replacement, or write "type `/<skill>`" for the user to do.
- **Evals:** move the case to the replacement; `bun run evals --dry` rejects a case for a hidden skill.

`lint:skills` checks this with the rules `hidden-skill`, `hidden-skill-ref` and `workflow-handoff`.

## Checks

Run from the repository root:

```bash
bun install
bun run lint:skills    # skill-validator over every SKILL.md
bun run check:pack     # pack-tools: workflows, gen-gates/gen-references/gen-adapters --check, fixers --check, counts
bun run test           # Vitest in every package
bun run evals --dry    # list the eval cases; fails if a prompt names its own skill (spends nothing)
bun run check          # Biome (tabs, width 100)
```

`bun run evals` without `--dry` runs `claude plugin eval` and spends credits (capped by `EVALS_MAX_COST_USD`). `scripts/check-rename.sh` fails on any mention of the old project name outside the history allowlist.

Inside `claude plugin eval` runs the sandbox denies reads of the plugin's own files: skills cannot open their `references/`, and the conductor uses the workflows block built into its SKILL.md instead of the workflow files, and starts members with the Skill tool when its member script cannot run. To be reported upstream; the conductor handoff acceptance record carries the issue link once filed.

To regenerate after editing workflows, references or skill frontmatter, from `packages/pack-tools` (after `bun run build`): `bun run gen:gates`, `bun run gen:artefacts`, `bun run fix:skill-text`, `bun run gen:references`, `bun run gen:adapters`. For the docs site, from `apps/docs`: `bun run gen:data`.

## Stack

This repository's own declaration, read by the stack-aware skills when they run here. A project that uses the pack writes the same kind of section into its own `AGENTS.md` (or `CLAUDE.md` when `AGENTS.md` has none); `/singular-init` writes it from the project's files, and the full key set, the two shipped profiles (`bun-react-ts`, `rust-gpui`, under `references/stacks/`) and how to add one are on the docs site's Stack page and in `references/stacks/README.md`. Only `stack` is required; a key left out falls back to a named `profile`, and this repository names none.

```yaml
stack: TypeScript 5, Bun 1.3 workspaces with Turborepo; Next.js 16 docs site; Vitest 3; Biome
install: bun install
build: bun run build
test: bun run test
lint: bun run check
format: bun run format
run: cd apps/docs && bun run dev
layout: packages/* (pack-tools, skill-validator), apps/docs, skills/*, workflows/*.yml, references/*; tests colocated as *.test.ts
rules: Biome, tabs, width 100. Conventional commits. Never edit generated gates, reference copies or adapters; edit the source and regenerate. lint:skills, check:pack and the docs check stay green at every commit.
```

Skills with `metadata.stack-aware: true` (18 today, four of them in operations: `ops-service-inventory`, `ops-alerting`, `ops-runbooks` and `ops-change-review`) open their Prerequisites with a generated **Stack** step that reads the section, uses its commands exactly, reads the named profile bundled under their own `references/stacks/` for the rest, and runs `singular-detect` when there is no section. Every stack-aware skill links every profile in `references/stacks/` (the validator's `stack-step` rule checks this), so adding a profile means adding its link line to those 18 skills and, when a match rule exists, to `singular-init` and `singular-detect`.

## Domains

`references/<domain>/domain.json` says how a domain treats its files. Two keys are required; the others are for a domain that makes artefacts from evidence:

- `domain`: the folder's name;
- `git`: `private` when nothing the domain writes may be read by, or reported to, another domain; else `evidence`;
- `kinds`: the kinds of source material its templates may ask for;
- `groups`: the menu's groups in order, each with its heading in the docs;
- `copies`: `true` when `evidence.py keep` may save dated copies of the user's files;
- `units`: what `safer-from` may count (`participants`, `answers`, `kinds`), each as singular and plural.

`gen:artefacts` checks these files and writes the private domains to `references/evidence/private-domains.json`. The evidence script refuses to read another private domain's folder, and any hidden file outside the project it runs in.

## Private domains

A domain whose `domain.json` says `"git": "private"` keeps its files to itself. That one key drives everything below; no list is kept by hand:

- The **Recall** step of every first-phase skill names the other private folders and opens nothing in them (`fix-skill-text`).
- Every other skill carries the shorter **Private folders** step with the same list (`fix-skill-text`), except `singular-report`, `singular-status` and `workflow`, which have rules of their own.
- A `skipped` line in a private domain says `reason not logged` instead of asking for the reason (`fix-args`).
- `singular-report`, `singular-status`, the `workflow` conductor, `run-log.md`, `references/memory/trail.md` and the docs' Storage page carry the list between `private:start` and `private:end` markers, written by `gen:private`. The sentences around it are written by hand.
- `check-private`, part of `check:pack`, rejects any skill, reference, workflow or script that names another domain's private folder, or that has the whole of `.singularskills/` read or searched. It cannot see prose ("read the sales notes"), a `<folder>` placeholder or `../sales/`, so do not write those either. Let the user name the file.

An exception needs an entry with a reason in `ALLOWED_PRIVATE_READS` (`packages/pack-tools/src/private.ts`), per skill, and the folder in the domain's `CROSS_DOMAIN_READS` (`packages/skill-validator/src/plugin-rules.ts`). The two lists must agree; a test compares them. Today there is one: `ai-ship` lists the names of the compliance assessments.

These are instructions to an agent, not a lock: only `evidence.py` refuses to open a file.

## Artefact templates

The research domain pairs two commands with many templates: `research-collect` turns a user's files into numbered evidence, and `research-create` makes an artefact from it with the template of that name. `references/evidence/evidence.py` with `reading.py` (standard library only, Python 3.9 or later) reads the files, prints the menu and the templates, and checks quotes, citations, counts and names. It knows its domain from the `domain.json` beside it. Both skills bundle a copy, and their `allowed-tools` lets Claude Code run it without a permission question until the user's next message, after which the skill has to be invoked again; that works only while the text and the rule name the same command, which a test checks.

To give another domain the script, write its `domain.json`, and let its skills link `references/evidence/`, `references/domain.json` and `references/artefact-catalogue.md` and carry the same `allowed-tools` line. A name (slug, title or alias) is unique across the pack; case, spaces and hyphens do not count.

To add an artefact, write `skills/research-create/references/artefacts/<slug>.md`, at most 120 lines, with this frontmatter and the five sections the existing ones have:

- `slug` (the file name), `title`, `aliases`, and `group`: one of the domain's groups (research: `before`, `understand`, `map` or `decide`);
- `needs`: `any` and `all`, lists of the domain's kinds; leave it out when no evidence is needed;
- `safer-from`: the least number of `participants`, `answers` or `kinds` for a dependable result.

Then, in `packages/pack-tools`, run `gen:artefacts` and `gen:references`; `check:pack` fails when the catalogue, the index of all artefacts, their copies or the docs gallery are out of date. No new skill, command or docs page is needed.

## Figma

Nine design skills carry `metadata.figma-aware: true` (`design-empathize`, `design-define-component`, `design-ideate`, `design-prototype`, `design-test`, `design-a11y-audit`, `design-design-review`, `design-export-tokens`, `design-system-overview`). Each opens its Prerequisites, after the handoff, recall and stack paragraphs, with a generated **Figma** step (owned by `fix-skill-text`, pinned by the validator's `figma-step` rule) that binds the capabilities its steps name (`read-tokens`, `find-components`, `read-node`, `screenshot`, `write-design`, `write-figjam`, `write-slides`) to whatever Figma MCP server the user connected, and records the binding in the artifact's `## Tools` section. The contract is `references/design/figma-capabilities.md`; the checks a skill computes itself are in `references/design/a11y-checks.md`; both are bundled by `gen-references`. Process steps use the form `*Figma (<capabilities>):* … *Without Figma:* …` and never name a server's tool: the validator's `no-server-tool-names` rule rejects any `figma_*` or `figjam_*` identifier. The pack ships no server and makes no network calls.
