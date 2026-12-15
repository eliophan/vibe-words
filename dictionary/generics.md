---
term: "generics"
slug: "generics"
aliases: ["generic types", "generic function"]
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["typescript", "type-parameters", "reuse"]
level: "intermediate"
short_definition: "A way to write reusable code that takes types as inputs and preserves relationships between them."
example_prompt: "Use generics in cache.ts so Cache<User> returns User or undefined from get and rejects set calls with values of the wrong type."
vague_phrases: ["make the same function work with several types", "keep the return type tied to the input type"]
ai_mistake: "It uses any for stored values, so reads lose the item type and invalid writes pass type checking."
related: ["utility-types", "union-type"]
sources:
  - title: "TypeScript Handbook, Generics"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
    supports: "Reusable code parameterized by type and preservation of relationships between types."
status: reviewed
updated: 2026-12-15
---

## Explanation
A generic function or class takes a type parameter that stands for a type chosen or inferred at each use. Think of a set of stackable trays sold in several sizes. The design stays the same, and each stack uses the size that fits. For example, a generic identity function can return the very type it received.

## Why it exists
Reusable code often needs to preserve something about the data it accepts. Copying the implementation for each type creates duplicate maintenance, while using a broad type can hide what the result will contain. A type parameter keeps that connection while sharing one implementation.

## Where the name comes from
*Generic* means applicable across a range of cases. TypeScript uses the term for code that takes a type parameter and can work across several concrete types. The handbook documents that design. The history of the programming label is not documented there.

## When prompting AI
Name the relationship the generic should preserve, such as the input element type becoming the output element type. Specify any operations that require a constraint.
