---
slug: post-mortem
title: Project post-mortem
aliases: [post mortem, lessons learned, project review, efterhandsanalys, lärdomar]
group: learn
---

## What it is for

Learning from something that went wrong, or well, in how a project was run.

## When to use something else

- For an outage, use `/ops-incident-review`; for a security incident, `/security-incident-response`, or `/security-lessons-learned` when it has been handled.
- After an ordinary sprint, hold a retrospective.
- When a dispute or a claim is likely, talk to a lawyer before causes are written down.

## Sections

1. **What happened and what it cost:** three sentences.
2. **Timeline:** a table, *when*, *what*, *source*. Say where there are gaps.
3. **Why:** from the event back to something in how we work, each step with what supports it, or `(proposed)`.
4. **What made it worse, what made it better.**
5. **What we change:** a table, *change*, *owner*, *by when*, *how we will see it*. At most five.
6. **When we check** that it was done.

## Rules

- Roles, not names, except as owner of a change. Never a person as the cause: ask what made the mistake easy to make.
- What was known at the time, not what is known now.
- One side's notes only: say whose, and what the others should be asked.

## Common mistakes

- Stopping at "human error".
- Twenty actions nobody owns.
