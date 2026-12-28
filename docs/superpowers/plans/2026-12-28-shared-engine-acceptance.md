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
