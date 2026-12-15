---
term: "type narrowing"
slug: "type-narrowing"
aliases: ["narrowing"]
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["typescript", "control-flow", "type-modeling"]
level: "intermediate"
short_definition: "The compiler's use of checks and control flow to reduce the possible types of a value at a point in code."
example_prompt: "Use type narrowing in price.ts to format string and number inputs. Call toFixed only in the number branch and keep string inputs unchanged."
vague_phrases: ["check what kind of value it is first", "help TypeScript figure out which branch this is"]
ai_mistake: "It casts the input to number to silence the checker, so a valid string can crash at runtime."
related: ["union-type", "discriminated-union", "type-guard", "unknown-typescript"]
sources:
  - title: "TypeScript Handbook, Narrowing"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    supports: "Control flow analysis and how guards reduce the types possible in a branch."
status: reviewed
updated: 2026-12-15
---

## Explanation
A check such as `typeof value === "string"` gives TypeScript evidence about what can reach a branch. Think of a doctor ruling out possible causes after seeing test results. In that branch, the compiler can let you call string methods because it has eliminated the other possibilities.

## Why it exists
A broad type can accurately describe an input while leaving some operations unsafe. TypeScript needs evidence before it can accept an operation that only some possible values support. Branches based on checks supply that evidence.

## Where the name comes from
*Narrowing* means making the range smaller. Here the range is the possible types of a value at one point in the code. The TypeScript handbook describes that reduction. The history of the label is not documented there.

## When prompting AI
Name the starting type, the condition that proves a case, and the operation that should be allowed in that branch.
