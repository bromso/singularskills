---
name: coaching-code
description: Review code as a senior engineer would — SOLID, clean code, security, performance, database and testing — in a scored coaching report with top suggestions. Use when the user wants mentoring feedback on a file or module they wrote to learn how to make it better. Not for a pre-merge review of a feature; see /development-review.
metadata:
  argument-hint: "[file-or-topic]"
  stack-aware: true
---

# Code Coaching

Review "$ARGUMENTS" through the lens of a senior software engineer. Provide mentorship feedback on code quality, architecture patterns, security, performance, and testing.

See also `/development-review` for a pre-merge approve/request-changes verdict on a feature's changes, rather than mentoring feedback to learn from.

**What is reviewed, and where the report goes.** When neither the request nor this conversation says what to review, ask once. In a workflow `<project>` is the run's project, and a new report goes above the old one, whatever that was about. Otherwise it is the name of the file, folder or page, without its ending; for text in the chat, what it is about, or the name of the report already there on the same text. When the report already there is about another path (its `Reviewed:` line tells, otherwise its text), leave it alone and put as many parent folders first as it takes to tell them apart (`auth-index`). A new date or commit of the same path is the same report. When the user names a file for the report, write it there instead; what that file already holds stays.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

**Stack.** Before you build, test, lint, run or generate code, read the `Stack` section of the project's `AGENTS.md`, or of `CLAUDE.md` when `AGENTS.md` has none. Use its commands exactly as written, its `layout` for where files go and its `rules` as requirements. If it names a `profile`, also read the file `<profile>.md` in the `stacks` folder of this skill's bundled references for the full commands, layout and rules; the project's own keys win where both speak. If there is no `Stack` section, run the `singular-detect` skill, state what you inferred in one line, and tell the user that typing `/singular-init` writes the section. Never assume a package manager, test runner or formatter the project did not declare.

None — this is a utility skill that can run anytime.

**No secret is written down.** Never write the value of a password, key, token or webhook address, whole or in part, in a file, a reply or a command: give its type and where it stands or is kept. Look for them only with commands that print no value. In a line you quote, or an earlier text you keep, put `[key]` in its place and say so.

## Process

1. **Read the target:**
   - Read the source code files specified in "$ARGUMENTS"
   - If it's a folder, read the key files and name what you did not read
   - Understand the context: what does this code do?

2. **Read reference material:**
   - Read `references/code-principles.md` for engineering principles
   - Read `references/feedback-format.md` for output structure

**Feedback that can be used.** Quote each passage you comment on, with its place. Put at most three points under what to change first, one change in each; the rest follow by weight. A rewrite adds no fact, figure or promise. Say in one sentence what the score rests on, and name what you did not read. Link only a page you opened. Change nothing in the work under review.

3. **Evaluate against engineering principles.** The project's own rules win over these principles.
   - **SOLID:** Single responsibility, open/closed, Liskov, interface segregation, dependency inversion
   - **Clean code:** Naming clarity, function size, abstraction levels, self-documenting code
   - **DRY/YAGNI/KISS:** Appropriate abstraction level, no premature optimization
   - **Security:** Input validation, injection prevention, secrets management, auth patterns
   - **Performance:** N+1 queries, appropriate data structures, caching, lazy loading
   - **Database:** Normalization, indexing, query patterns, transactions
   - **Testing:** Coverage, behavior vs. implementation testing, test quality
   - **Error handling:** Appropriate error types, no swallowed errors, graceful degradation

4. **Write the coaching report** to `.singularskills/coaching/<project>/code-review.md` following the feedback format.

   **The report belongs to the author.** Before you write under `.singularskills/coaching/<project>/`, write `.gitignore` there with the single line `*` if it is missing, also when older reports already lie there. Open an earlier report by its path, since a search may not list it. Begin with `Reviewed: <path, address, or text in the chat>, <date>, <commit or version, if it has one>`, then what has been taken up since last time and what has come back, then the new review; the earlier report stays below, word for word apart from a secret. Say last in your reply that the report exists only here and that `/singular-report`, and git where there is one, leave it out; when `git ls-files` lists it, say instead that git goes on taking it until `git rm --cached <path>` is run, and that its history keeps the old version. In a file the user named, say only whether git takes that file.

## References

- `references/stacks/bun-react-ts.md` and `references/stacks/rust-gpui.md`: the shipped stack profiles

## Output

The code coaching report written to `.singularskills/coaching/<project>/code-review.md`. Present the score and top 3 suggestions to the user.
