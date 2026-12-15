---
term: "specification"
slug: specification
aliases: [spec]
fields: [vibe-coding]
topics: [coding-workflow, requirements]
related: [acceptance-criteria, out-of-scope, prd]
confused_with:
  - slug: prd
    difference: A specification describes concrete behavior for any system or change, while a PRD focuses on product goals, target users, and release success criteria.
level: beginner
short_definition: "A written description of what a system or change must do."
example_prompt: "Draft a specification for CSV import that covers valid columns, duplicates, and how rejected rows are reported. Wait for my review before coding."
vague_phrases: ["write down what the feature should do","turn my notes into requirements"]
ai_mistake: "The AI chooses an import policy that conflicts with the intended product behavior."
sources:
  - title: "GitHub Spec Kit"
    url: "https://github.github.com/spec-kit/"
    supports: "Defining what to build before planning the implementation."
status: reviewed
updated: 2026-12-15
---

## Explanation

A written description of what a system or change must do. A specification is like an order form describing the meal before the kitchen starts preparing it.

## Why it exists

An idea can leave behavior undecided. Writing the expected behavior first makes those decisions visible before implementation.

## Where the name comes from

A specification states requirements with concrete detail. The source does not document the history of the term.

## When prompting AI

Give the AI the goal, examples, and constraints. Resolve open behavior choices before approving the spec.
