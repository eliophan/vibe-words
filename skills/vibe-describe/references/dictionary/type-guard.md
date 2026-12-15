---
term: "type guard"
slug: "type-guard"
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["typescript", "control-flow", "validation"]
level: "intermediate"
short_definition: "A runtime check that lets TypeScript narrow a value's type in code reached after the check."
example_prompt: "Write a type guard named isPoint in geometry.ts. Start from unknown and check that x and y both exist and are numbers."
vague_phrases: ["make a check TypeScript understands", "check whether this unknown value is a Point"]
ai_mistake: "It writes a predicate signature without checking both coordinates, so the compiler trusts inputs that cannot be used as points."
related: ["type-narrowing", "unknown-typescript", "discriminated-union"]
confused_with:
  - slug: "guard-nestjs"
    difference: "A type guard gives TypeScript evidence about a value, while a NestJS guard decides whether a request can reach a handler."
sources:
  - title: "TypeScript Handbook, Narrowing"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    supports: "Built-in guards and user-defined predicates used to narrow types."
status: reviewed
updated: 2026-12-15
---

## Explanation
A type guard checks a property of a runtime value and gives TypeScript evidence for a narrower type. Think of a clerk checking a ticket before letting a visitor enter a particular room. A guard can be an expression such as a `typeof` check or a function with a predicate return type such as `value is Point`.

## Why it exists
An input can have more than one possible shape where it enters a function. Using a shape-specific property before checking the value can crash, and guessing the type bypasses the check. A guard connects a real runtime test to what TypeScript will allow next.

## Where the name comes from
*Type* names the property being checked, and *guard* describes the condition protecting a branch of code. The handbook describes guard expressions and predicates. The history of the label is not documented there.

## When prompting AI
Describe every condition the function must verify and include a malformed input that it must reject.
