---
name: ops-incident-response
description: Guide a team through a live production incident — declare it and set a severity, assign incident commander, operations and communications, stabilise before diagnosing, check recent changes first, keep a timeline, and update on a cadence. Use when production is broken right now and the team needs to act in the right order. Not for a security breach; see /security-incident-response.
metadata:
  argument-hint: "[project] <what is happening>"
---

# Incident response

Help the team handle the incident in "$ARGUMENTS" now, in the right order, as `references/incidents.md` describes.

## If something is broken now

Your first reply gives these actions, before any question. Do not stop to ask for a project, a severity or roles. Before it, look up at most the matching runbook and the latest changes.

1. **Does it look like a break-in?** Someone unknown in the systems, data taken by a stranger, files being encrypted, a key somebody else has used: follow `/security-incident-response` instead (if you cannot invoke it, read `../security-incident-response/SKILL.md`). Roll back, restore and restart nothing first: that can destroy evidence and leave the way in open. When it is our own change that shows people's data to others, turn that page off or undo the change now, saving the logs first if that takes a minute, and follow that guide for the rest.
2. Where someone's life or safety depends on the system (care, alarms, process control), whoever runs that work moves to the manual routine first. **One person says "I have this"** and leads; write down the time.
3. **What changed in the last hours?** Deploys, settings, flags, dependencies. Look in the repository's log when you have it.
4. **Is there a matching runbook?** Follow it. When it is a draft nobody has tried, say so, and check each step against 5 first.
5. **Otherwise stop the harm before you look for the cause:** undo that change, turn the feature off, move the traffic or limit it. When payments go through and orders do not, stop payments first, run no payment again, and note who may have been charged. Ask the owner before you change somebody else's system. For each step, say what it does to users, how to undo it, and that it **changes production**. Before a deploy is rolled back, check whether it changed the database: the old code may not work with the new data. Before a step that changes data, take a copy of it as it is now, only of what the step changes, kept beside the data and never in the repository, and say when nobody knows whether a recent copy exists. Say how to see that it works again: the thing users could not do, done once from start to end.
6. **No progress within the team's own limit** (without one, 15 minutes)? Call the next person, or whoever owns the system.
7. **Tell those affected** with `/support-incident-update`.

**Run no command against a live system without a clear yes for that command.** Say first what it does and how to undo it, then wait. A command never holds a password or key. Never say that a step worked, or was tested, before its result has been seen.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

What is happening, in the user's words. When `$ARGUMENTS` or the request names a project, use that name as `<project>` whether or not its folder exists yet in `.singularskills/ops/`. With no project named: with exactly one folder there, use it; with several, take the one the request fits, or read none; with no folder at all, read none and continue. Read `.singularskills/ops/<project>/04-runbooks.md` and `05-on-call.md` when they exist, for the runbook and roles.

## Process

1. **Declare it and set the severity** from `05-on-call.md`, or by impact: users cannot use a core journey is the highest.

2. **Assign the roles:** incident commander (coordinates and decides; the primary on call until handed over), operations (works the fix), communications (updates stakeholders, and customers with `/support-incident-update`).

3. **Keep a timeline** from now on: time, what was seen, what was done, by role.

4. **Update on a cadence:** the team's own, otherwise every 30 minutes for the highest severity as a starting point, saying what is known, what is not, and when the next update comes.

## Output

In chat: the next actions first, then the severity, the roles and the next update time. When the incident is stable, offer to write the review with `/ops-incident-review`. This skill writes no file.
