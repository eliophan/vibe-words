---
term: "any"
slug: "any-typescript"
sense: "TypeScript"
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["typescript", "type-safety", "migration"]
level: "intermediate"
short_definition: "A TypeScript type that accepts values of every kind and permits unchecked operations on them."
example_prompt: "Confine any to legacy-adapter.ts. Validate the adapter output and return a typed Order so the rest of the application keeps type checking."
vague_phrases: ["let the compiler ignore this legacy value", "temporarily turn off the type errors here"]
ai_mistake: "It makes the entire adapter return any, so misspelled fields and unchecked calls spread through every consumer."
related: ["type-narrowing"]
confused_with:
  - slug: "unknown-typescript"
    difference: "Any allows unchecked operations on a value, while unknown generally requires code to narrow it before use."
sources:
  - title: "TypeScript Handbook, Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    supports: "What operations TypeScript allows on an any value and how that disables type checking."
  - title: "TypeScript 3.0 release notes"
    url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-0.html"
    supports: "The semantic distinction between any and unknown."
status: reviewed
updated: 2026-12-15
---

## Explanation
TypeScript lets code read properties or call values typed `any` without checking that the operations fit. Think of an all-access badge that opens every door without checking who holds it. If the runtime value lacks the property or is unable to perform the call, the program can still fail.

## Why it exists
Programs sometimes contain legacy JavaScript or libraries whose types are missing. A migration can need a narrow escape hatch to keep that code callable while better types are added. If the unchecked value escapes that boundary, the compiler cannot catch many mistakes in callers.

## Where the name comes from
*Any* means that any value may fit. The TypeScript handbook also explains that the compiler accepts unchecked operations on such values. The history of the keyword is not documented there.

## When prompting AI
Specify why any is needed, the smallest scope that needs it, and what typed value should come out of that scope.
