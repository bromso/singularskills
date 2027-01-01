---
name: development-ship
description: Finish a development branch — merge it locally, open a pull request, keep it or discard it. Use when the work is done and the user asks to merge, open the PR, wrap up or clean up the branch. Not for checking the code first; see /development-review.
metadata:
  argument-hint: "[project]"
  stack-aware: true
---

# Ship

Finish the work on "$ARGUMENTS". Merge locally, create a pull request, keep the branch, or discard it, as the user chooses.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

**Stack.** Before you build, test, lint, run or generate code, read the `Stack` section of the project's `AGENTS.md`, or of `CLAUDE.md` when `AGENTS.md` has none. Use its commands exactly as written, its `layout` for where files go and its `rules` as requirements. If it names a `profile`, also read the file `<profile>.md` in the `stacks` folder of this skill's bundled references for the full commands, layout and rules; the project's own keys win where both speak. If there is no `Stack` section, run the `singular-detect` skill, state what you inferred in one line, and tell the user that typing `/singular-init` writes the section. Never assume a package manager, test runner or formatter the project did not declare.

None — this is a utility skill that runs when development is complete.

## Process

1. **What does the user want?** Merge, pull request, keep or discard. When the request says it, do that; otherwise show the four and end your turn. On the target itself there is nothing to merge: say so. Without a remote, leave out what needs one. With no branch checked out, offer to give the commits a branch name first, for **Keep** too.
2. **For a merge or a pull request,** first:
   - Find the target: the branch this one left, whatever it is called. Name it. With a remote, `git fetch`, and say when its copy of the target has commits this computer lacks.
   - Uncommitted changes: name them and ask which belong, unless the request says. Stash nothing. Commit only the files that belong to this change, by name, never with `git add -A`. Do not add an untracked file under `.singularskills/` on your own: it can hold prices, contract terms or security findings. Name those files to the user, ask which belong in git, and leave the rest untracked.
   - Run the full test suite. If the tests use a database or service that may be live, run nothing and ask. Say which command you ran, its result, and whether a file that stays uncommitted was there while it ran. Without tests, say so. A test that fails here but not on the target stops a merge until the user, told which, says to go on; one that fails there too is named and stops nothing. A pull request can be opened as a draft that says which fail.

**Merge locally:** merge into the target on this computer. Push nothing. When git refuses to switch because of an unfinished file, never force it: name the file and offer to merge in a temporary worktree of the target; a test that cannot run there for want of packages or settings is no failure, say that it was not run. On a conflict, `git merge --abort`, name the files and ask. Run the tests again if the target had moved; when one fails that failed on neither side before, and the user has not accepted it, undo with `git reset --keep ORIG_HEAD`. Once the merge stands, delete the branch with `git branch -d`, never `-D` here; when git refuses, leave the branch and say why. Say that nothing is pushed and give the command; do not ask whether to push. Push only when a message of the user's names the push: "go on", or a yes to something else, does not. In a worktree, git refuses to switch to a branch that is open in another folder: name that folder, and merge there only after a yes, or offer a pull request.

**Pull request:** push the branch and open it by the project's own template: what changed and why, which tests ran with what result, and what nobody has checked. Name no security hole that is still open in the title, the text or a commit message; remind the user of it in your reply. When the push is rejected, name the commits only the remote has and ask; never force it. Keep the branch.

**Keep:** change nothing. Name the branch and what is uncommitted.

**Discard:** list the commits that are nowhere else, and the uncommitted and new files of this work; give the last commit's hash, which brings the commits back for a while, and say that the files cannot be brought back. When a file also holds changes that belong to something else, name them and take back only this work's lines. Only after a yes to that list: put back each listed file that git knows with `git restore --staged --worktree <file>`, delete each listed new file by name, switch to the target (with `--detach` when it is open in another folder), then `git branch -D` this branch; never `git reset --hard` or `git clean`. Changes that belong to something else stay; when git refuses to switch because of them, keep the branch and name the file. A branch on the remote or an open pull request is named and left alone unless the user says so for it.

**Remove no worktree unasked,** except a temporary one you made: remove that once the merge stands or is undone. Before a yes to any other, show what `git status --short --ignored` lists there, and name the files in a `.singularskills/` folder that it shows as one line: git deletes what it ignores without a warning.

## References

- `references/stacks/bun-react-ts.md` and `references/stacks/rust-gpui.md`: the shipped stack profiles

## Output

No artifact — executes the chosen shipping action and reports the result to the user.
