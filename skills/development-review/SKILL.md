---
name: development-review
description: Review a feature's code changes before merge for bugs, security issues, quality and test coverage, ending in an approve or request-changes verdict. Use when a branch or feature is finished and the user wants it checked before merging or opening a pull request. Not for mentoring feedback on code to learn from; see /coaching-code.
metadata:
  argument-hint: "[project] [--skip-checks]"
  workflow: development
  phase: 4
  artifact: 04-review.md
  stack-aware: true
---

# Review

Review the code changes for "$ARGUMENTS" before merging. Check for bugs, security issues, code quality, and test coverage.

See also `/coaching-code` for a scored coaching report with mentoring feedback to learn from, rather than a merge verdict.

**Arguments.** `$ARGUMENTS` may contain the project name and optional flags. Take the first token as `<project>` and treat `--skip-checks` as a flag; never include flags in file paths. All paths below use `<project>`. If `--skip-checks` is present, skip the prerequisite check and, **before writing any artifact**, append one line to `.singularskills/log.jsonl`: `{"ts":"<ISO timestamp>","skill":"development-review","workflow":"development","phase":4,"project":"<project>","event":"skipped","artifact":"04-review.md","note":"<reason or \"none given\">"}`.

**Which project.** Settle this before you write anything, the run log included. When a workflow runs this skill, the project is the run's. Otherwise it is the feature or the change, never the repository. When the first word typed is not its name, use the only folder in `.singularskills/development/` if the request is about the same one; otherwise give it a short name yourself and say so. Ask only when several folders fit.

## Prerequisites

**Part of a workflow.** This skill is phase 4 (Review) of the Plan-Build-Test-Ship workflow (`development`); cross-domain workflows run it too. First check `.singularskills/log.jsonl` for an open run for this project: a `run-started` line with `"project":"<project>"` and no later `run-finished` line for the same `workflow` and `project`. If one exists, the conductor is running you: continue here. Otherwise, if the user asked to start, run, continue or resume a process or workflow rather than this one step, do not continue here: invoke the `workflow` skill with the workflow the user asked for, or `development` when they named none, followed by `<project>`; it runs this phase in order, asks before it writes and records the run. Otherwise continue here: a later phase runs on its own; this one has no gate, since it needs no earlier artifact.

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

**Stack.** Before you build, test, lint, run or generate code, read the `Stack` section of the project's `AGENTS.md`, or of `CLAUDE.md` when `AGENTS.md` has none. Use its commands exactly as written, its `layout` for where files go and its `rules` as requirements. If it names a `profile`, also read the file `<profile>.md` in the `stacks` folder of this skill's bundled references for the full commands, layout and rules; the project's own keys win where both speak. If there is no `Stack` section, run the `singular-detect` skill, state what you inferred in one line, and tell the user that typing `/singular-init` writes the section. Never assume a package manager, test runner or formatter the project did not declare.

Before you start work, append this line to `.singularskills/log.jsonl` (create the folder and file if missing): `{"ts":"<ISO timestamp>","skill":"development-review","workflow":"development","phase":4,"project":"<project>","event":"started","artifact":"04-review.md","note":""}`.

Read `.singularskills/development/<project>/02-build.md` if it exists, to understand what was built.

**No secret is written down.** Never write the value of a password, key, token or webhook address, whole or in part, in a file, a reply or a command: give its type and where it stands or is kept. Look for them only with commands that print no value. In a line you quote, or an earlier text you keep, put `[key]` in its place and say so.

**Files you leave.** When the user names a file for the result, write it there, without frontmatter, **Decisions** and **Open questions**; what that file already holds stays. Those stand in this skill's own file, which keeps what it already holds, or is created, and adds the line `This part stands in <path>`. In your reply the answer comes first. Last, in a few lines, stand what you took for granted, the files you wrote, scripts included, and, in a git repository, that git takes what lies in `.singularskills/`, unless it ignores that folder (in a workflow, say this once).

## Process

1. **Gather the changes.** Find the branch this one is to be merged into, whatever it is called; take the remote's copy (`origin/<name>`) unless the local one is ahead of it. Run `git merge-base <target> HEAD` on its own first; if it fails, find the right name before you go on. Then read `git diff <that commit>` with the exclusion below: it covers what is committed, staged and not yet staged. Read every new file that `git ls-files --others --exclude-standard ':/'` lists; leave out `.singularskills/`. Read each changed file whole, not only the changed lines. On the target itself, compare from the commit before the work began, as `02-build.md`, the remote's copy or the user says. An empty diff is reported, never approved.
   - Leave out `.singularskills/`, which holds artifacts and not code: add `-- ':(top)' ':(top,exclude).singularskills'` to the `git diff` command
   - Read the ticket or plan the user names, and judge each criterion
   - If the tests use a database or service that may be live, run nothing and ask. Otherwise run them, or say that you did not; name the commit, and what you did not read

2. **Check for bugs:**
   - Logic errors, off-by-one, null/undefined handling
   - Race conditions or state management issues
   - Missing error handling at system boundaries

3. **Check for security issues:**
   - Input validation at system boundaries (user input, external APIs)
   - No secrets, tokens, or credentials in code, nor in an earlier commit of the branch: `git log -G'<pattern>' --format=%h --name-only <target>..HEAD` names the commits and prints no value. A key that has been committed must be replaced; removing the line is not enough.
   - No injection vulnerabilities (SQL, XSS, command injection)
   - In each changed file, go through every route, query and file access, also outside the changed lines: who may call it, as its neighbours and the documentation say, and what somebody else would get
   - Whether a found key works, or an open door has been used, is `not known` until somebody has checked

4. **Check code quality:**
   - Naming clarity — do names describe what things do?
   - Unnecessary complexity — can anything be simplified?
   - Consistency with existing codebase patterns
   - No dead code, commented-out code, or TODO placeholders

5. **Check tests:**
   - Do tests exist for new functionality?
   - Do tests verify behavior, not implementation?
   - Are edge cases covered?

6. **Write the artifact** to `.singularskills/development/<project>/04-review.md`. When `04-review.md` exists, say which of its issues are fixed before you replace it. Sections:
   - **Verdict** — approve or request changes, and what was reviewed
   - **Issues** — by severity (critical, important, minor), each with file, line, and the input that makes it fail

   A fault that was there before is named as older and does not stop the merge. A security hole that was there before this change goes in your reply, not in the file, which git takes. The file says only how many findings were given to the user directly; offer to keep it with `/security-vulnerability-assessment`, in a folder git leaves out.

## References

- `references/stacks/bun-react-ts.md` and `references/stacks/rust-gpui.md`: the shipped stack profiles

## Output

The review report written to `.singularskills/development/<project>/04-review.md`. Present a summary to the user highlighting:
- The verdict (approve / request changes)
- Critical issues (if any)

**Record the run.** After you have written the artifact, append this line to `.singularskills/log.jsonl` (the `started` line of Prerequisites, with `"event":"finished"`): `{"ts":"<ISO timestamp>","skill":"development-review","workflow":"development","phase":4,"project":"<project>","event":"finished","artifact":"04-review.md","note":""}`.

Open the artifact with this frontmatter (`agent` is the agent you run in, or `unknown`; `gate` is `none`, as this phase has no gate):

```yaml
---
skill: development-review
workflow: development
phase: 4
project: <project>
started: <ISO timestamp>
finished: <ISO timestamp>
agent: <the agent you run in, or "unknown">
gate: none
---
```

End the artifact with `## Decisions` and `## Open questions`, in this shape:

```markdown
## Decisions
- <what was chosen> — <why> — <what was rejected>

## Open questions
- <what the next phase or a reviewer must settle>
```
