---
term: "constraint"
slug: constraint
aliases: []
fields: ["vibe-coding"]
topics: ["requirements", "scope"]
level: beginner
short_definition: "A limit that a solution must respect."
example_prompt: "Update InvoiceList.tsx with this constraint: the change must use existing components and add zero dependencies."
vague_phrases:
  - "keep within this limit"
  - "make this work without a new package"
ai_mistake: "An AI may install a new table package for a change the existing components can handle."
related: ["requirement", "out-of-scope"]
sources:
  - title: "Wiktionary, Constraint"
    url: "https://en.wiktionary.org/wiki/constraint"
    supports: "Defines a constraint as a restriction."
status: reviewed
updated: 2026-12-15
---

## Explanation
A constraint narrows the solutions that are allowed. It is like choosing a sofa that has to fit through a 75 cm doorway. Even a comfortable sofa will cause trouble if it is wider than the opening.

## Why it exists
A request can describe the goal while leaving the practical limits implicit. An AI can then meet the visible goal by using time, space, or access that the project cannot spare.

## Where the name comes from
Constraint means a restriction. The same word describes restrictions in ordinary usage. The cited source does not document when software teams adopted it.

## When prompting AI
Give the exact limit and name the files or actions it applies to. Ask the AI to flag any conflict with the requested outcome before making changes.
