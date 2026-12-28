---
slug: opportunity-solution-tree
title: Opportunity solution tree
aliases: [OST, opportunity tree]
group: decide
needs:
  any: [interview, diary, usability, survey, support]
safer-from:
  kinds: 2
---

## What it is for

Connecting an outcome the team wants to the needs that stand in its way, and those to ideas worth testing, so that ideas are compared against needs and not against each other.

## When to use something else

- With one clear problem already chosen, create a problem statement and HMW.
- To put a decided list in order for a sprint, use `/project-management-backlog-creation`.

## Sections

1. **Outcome:** what should change, and how it is measured, as the user or an `internal` source stated it. If nobody has, write "not agreed", take the likeliest as `(assumption)` and make it the first open question.
2. **The tree:** a Mermaid `flowchart TD` from outcome to opportunities to ideas. Quote every label. At most three levels of opportunity.
3. **Opportunities:** a table with *opportunity*, *participants*, *evidence* and *belongs under*. Every box in the tree has a row here.
4. **Which one first:** the opportunity to work on, and why it beats the next two: how many people, how much it costs them, how close to the outcome.
5. **Ideas:** two or three for that opportunity only, each marked `(assumption)`.
6. **What to test first:** for each idea, what must be true for it to work, and the cheapest way to find out.

## Rules

- An opportunity is a need, a pain or a wish in the user's words: "I can't tell if it will arrive in time". A feature is an idea, not an opportunity.
- Opportunities on one level do not overlap, and each could be solved without the others.
- A wish from a single participant may stay in the tree, with its count, but is not the one to start with unless numbers support it.
- Do not score with invented numbers. Compare in words and with counts from the evidence.

## Common mistakes

- A list of features drawn as a tree.
- One idea per opportunity, so nothing is compared.
- An outcome that is an output ("launch the new checkout").
