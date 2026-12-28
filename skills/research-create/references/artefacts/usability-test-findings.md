---
slug: usability-test-findings
title: Usability test findings
aliases: [usability report, usability findings]
group: understand
needs:
  any: [usability]
safer-from:
  participants: 5
---

## What it is for

Telling a team what stopped or slowed people when they tried to use something, in the order it should be fixed.

## When to use something else

- For opinions gathered without watching anyone use it, create a research readout.
- To check a design against accessibility rules, use `/accessibility-evaluate`.

## Sections

1. **What was tested:** the version, the tasks, how many people, and how the sessions were run.
2. **Task results:** a table with *task*, *finished* (`3 of 5 participants`), *finished with help* and *where they got stuck*.
3. **Issues:** a table sorted by severity: *issue*, *severity*, *participants*, *where it happens*, *finding*.
4. **What worked:** what should survive a redesign.
5. **What to fix first:** three to five issues, each with a suggested change marked `(assumption)`.

## Rules

- Severity is one of three: **stops people** (cannot finish), **slows people** (finish with a detour or help), **annoys people** (finish, and notice it). Decide on what happened, not on how easy the fix is.
- Describe what people did and expected before proposing a change: "looked for the total under the basket icon", not "the total is badly placed".
- No success percentages and no average times from a handful of people.
- An issue one person met is listed, with that count. If it stops people, it can still come first.
- What people said they liked is weaker than what they did. Show both when they differ.

## Common mistakes

- A list of design opinions with "users" as the subject.
- Forty issues with no order.
- A fix without the problem it solves.
