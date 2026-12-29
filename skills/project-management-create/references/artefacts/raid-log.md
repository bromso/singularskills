---
slug: raid-log
title: RAID log
aliases: [risk register, risk log, risk assessment, issue log, RAID, risklogg, risklista]
group: track
---

## What it is for

Keeping risks, assumptions, issues and dependencies in one place, so that the weekly review spends its time on the few that matter.

## When to use something else

- For security holes, use `/security-risk-assessment`; for legal exposure, `/legal-risk-assessment`.
- To tell the steering group, write a status report.

## Sections

1. **Look at these first:** at most five, with why now: happened, rose, without owner, past its review date, or not mentioned in the notes for a month.
2. **Issues:** a table, *number*, *what is wrong*, *what it stops*, *impact*, *owner*, *by when*. They exist, so they come first.
3. **Risks:** a table, *number*, *risk*, *likelihood*, *impact*, *score*, *what we do*, *owner*, *review*, highest score first. Write each as "X may happen, so that Y".
4. **Assumptions:** what is taken for granted, and how and when we will know.
5. **Dependencies:** a table, *number*, *what we wait for*, *from whom*, *needed*, *promised*, *stops*.
6. **Closed since last time.**
7. **Suggested risks:** at most five you see in the material that nobody has raised, each with the lines that make you think so, marked `(proposed)`. Look at technology, people, time, scope and the world outside.

## Rules

- Likelihood and impact run from 1 to 5; the score is one times the other. 15 or more is high, 8 to 14 medium. Where no source gives them, write `not scored` and suggest a value marked `(proposed)`.
- What to do is one of: avoid, reduce, hand over, accept. For high ones also say what will show that it is happening.
- High risks have one owner and a review date. Say so when they do not.
- A risk that has happened is an issue, no longer a risk. It keeps its number and its impact.

## Common mistakes

- "Lack of resources": say what will not be ready, and when.
- Twenty risks at 9.
- Last month's list with a new date.
