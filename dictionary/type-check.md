---
term: "type check"
slug: type-check
aliases: [typecheck, type checking]
fields: [vibe-coding, testing-debugging]
topics: [coding-workflow, static-checks]
related: [lint-check, unit-test]
level: beginner
short_definition: "Checking whether code uses values in ways allowed by their types."
example_prompt: "Run the project type check after changing UserProfile. Fix the call sites that pass the old shape."
vague_phrases: ["check if my TypeScript types still match","find mismatched data shapes"]
ai_mistake: "The AI fixes the component but misses callers that still use the old type."
sources:
  - title: "TypeScript Handbook, The Basics"
    url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
    supports: "A static type checker checks expected values before running the program."
status: reviewed
updated: 2026-12-15
---

## Explanation

Checking whether code uses values in ways allowed by their types. A type checker is like checking whether the plug and socket fit before switching on a device.

## Why it exists

Several parts of a program can depend on the same data shape. Checking types finds disagreements before execution.

## Where the name comes from

Type is the category or shape of a value. Check means testing whether the rules are satisfied. The source does not document the history of the term.

## When prompting AI

Run the repository's configured type command. Ask the agent to keep runtime tests for behavior that types cannot prove.
