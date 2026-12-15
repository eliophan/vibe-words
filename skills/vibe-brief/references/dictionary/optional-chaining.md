---
term: "optional chaining"
slug: "optional-chaining"
aliases: ["optional chaining operator"]
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["javascript", "typescript", "nullability"]
level: "beginner"
short_definition: "JavaScript syntax that stops an access chain and returns undefined when the value at an optional step is null or undefined."
example_prompt: "Use optional chaining in profile.ts to read user.settings.theme when settings may be missing. Default to system with nullish coalescing."
vague_phrases: ["read this nested field if it exists", "avoid a crash when part of this object is missing"]
ai_mistake: "It fills the code with truthiness checks that can treat a valid false or zero as missing."
related: ["type-narrowing", "union-type"]
sources:
  - title: "MDN, Optional chaining"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining"
    supports: "The ?. operator, evaluation on null or undefined, and short-circuit behavior in a continuous chain."
status: reviewed
updated: 2026-12-15
---

## Explanation
Optional chaining uses `?.` at an access that may encounter `null` or `undefined`. Think of looking for a receipt in a box inside a drawer and stopping if the box is missing. For example, `user.settings?.theme` returns `undefined` if `settings` is nullish, assuming `user` exists.

## Why it exists
An application often reads nested data with legitimately missing parts. Ordinary access throws when it tries to read a property of `null` or `undefined`. Optional chaining marks where absence is expected and stops the access there.

## Where the name comes from
*Chaining* refers to linked property accesses or calls. *Optional* marks a step that runs only if its base value exists. MDN documents the syntax and when it short-circuits. The history of the label is not documented there.

## When prompting AI
Name which values may be nullish, what default should apply, and which missing fields should still be errors.
