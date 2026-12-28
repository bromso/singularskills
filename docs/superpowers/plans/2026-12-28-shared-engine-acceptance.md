# Shared engine: acceptance record

What was tried by hand for [the plan](2026-12-28-shared-engine.md), with real Claude Code sessions (2.1.358, default permission mode, a separate project).

## Part A

### The conductor test (Task 2): passed on 2026-12-28

A copy of the pack hid `project-management-sprint-goal`, a gated member, from Claude. `standup`, `sprint-review` and `release-notes` stayed visible. A question is a permission refused in the unattended session, plus one for each time Claude itself started the conductor, since a skill with `allowed-tools` asks then.

| Session | Questions | `member.sh` refused | Result |
| --- | --- | --- | --- |
| Today's version, two sessions of two phases | 10 and 10 | – | Gates could not run and were logged as `skipped` |
| (a) plugin, two phases | 5 | 0 | All four sections written, gates ran, log correct |
| (b) `npx skills`, two phases | 4 | 0 | The same |
| (c) plugin in a folder with a space, two phases | 4 | 0 | The same |
| (d) plugin, one phase, the user answers three times | 3 | 0 | Both sections written, log correct (`finished` twice for the member that was updated) |
| (e) plugin, the required file missing | 2 | 0 | Both members logged `refused`, the run ended, nothing was written |

- The questions that remain are the start of the conductor (one per phase), and compound shell commands on the project's own files and log. This project does not change the latter.
- Claude invoked the conductor again after the approval in every two-phase session, before using the script.
- The plugin was loaded with `--plugin-dir`. Installing this version from a marketplace would have changed the owner's own plugin settings, so that was not tried.
- Cost by Claude Code's count: $11.65.

## Research without questions (Task 9)

Six sessions with Claude Code 2.1.358, as a plugin, default permissions, $3.71 by its own count. Writing files, starting skills and a few shell commands (`mkdir`, `date`, `echo`, `printf`, `mv`) were allowed beforehand, so that only questions about the pack's own files stood out.

| Session | Script runs | Refused, script | Refused, pack's files | Result |
| --- | --- | --- | --- | --- |
| Research plan, plain request | 3 | 0 | 0 | written and checked |
| Personas from the recorded study, plain request | 4 | 0 | 1 | written and checked |
| Collect, with a sales file among the sources | 4 | 0 | 0 | sales file not opened, user told to copy what can be shared |
| Research plan, plugin in a folder with a space | 3 | 0 | 0 | written and checked |
| Personas again, after the text was changed (twice) | 4, 5 | 0 | 0 | written and checked |

- In the first personas session Claude had the team's template and still asked to read the pack's. The skill now says that the team's replaces it.
- A plain request costs one question to start the skill, as designed: it was allowed beforehand here.
- Other shell commands still ask, such as a script Claude writes itself to count a survey.
- In two of three personas sessions the old file was overwritten before it was archived, and Claude wrote it back from what it had read; once because the move itself was refused. The instruction was no clearer before this change; whether it happened then was not tried. The skill now says to look and move first, and what to do when the move is refused. That last sentence has not been tried in a session.

## Paid evals (Task 10)

Once each on 2026-12-28, two runs per arm, sonnet as judge, no Bash, $5.09 together. Not rerun.

| Case | With the pack | Without | Skill started | Cost |
| --- | --- | --- | --- | --- |
| `workflow` | 1.0 | 0.5 | 2 of 2 | $2.99 |
| `research-create` | 1.0 | 0 | 2 of 2 | $2.10 |

- `research-create` is the first paid result where the skill does better than plain Claude. In the pilot's second eval it never started. Two runs per arm is little, and the judge gives no reasons, so which criterion plain Claude failed is not known.
- Without Bash the evidence script could not run, so this says nothing about the script's checks. The case's `allowed_tools` changed in this branch; that may be why the skill started, but it was not tested separately.
- In `workflow`, one of the four scored criteria is the pack's own run log, which plain Claude cannot pass. On the other three it passed one in one run and all three in the other.

## After the review (Task 10)

Two more sessions of two turns each, plugin, default permissions, $2.57. The first turn ends with a question to the user, whose answer takes the script's permission away.

| Session | Script after the answer | Refused, script | Result |
| --- | --- | --- | --- |
| `/research-create checkout`, then "an opportunity solution tree, please" | skill invoked again, 3 runs | 0 | written and checked |
| `/workflow design`, then the project name | skill invoked again, 7 runs | 0 | first phase written, stopped for approval |

- What was refused in these sessions, three times in all, were compound shell commands on the project's own files and log.
- Not tried in a real setting: Google Drive (its folder layout was rebuilt), Windows (the error was simulated), and an agent without `CLAUDE_SKILL_DIR`.

## Independent review (Task 10)

Four reviewers read the branch at `ee0123de`, each with a second one who tried to disprove the findings: 24 findings, 22 held. Two did not: a message in an install damaged by hand, and short names of neighbour skills that no plan hides. Of the 22, 21 are fixed, each with a test that failed first where code or a pinned text changed.

Left for project 3: when a template is renamed, other skills' texts that name it are not checked.
