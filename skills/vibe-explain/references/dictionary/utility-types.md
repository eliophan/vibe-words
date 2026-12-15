---
term: "utility types"
slug: "utility-types"
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["typescript", "type-transformations"]
level: "intermediate"
short_definition: "Built-in TypeScript helpers that derive a type from existing types through common transformations."
example_prompt: "Use utility types to derive OrderSummary from Order with Pick. Keep only id and total, and leave the runtime response mapping explicit."
vague_phrases: ["reuse the same fields without redeclaring them", "make a type that has only these properties"]
ai_mistake: "It copies property types into a second interface, so changing a field in Order leaves the summary type out of date."
related: ["generics", "union-type"]
sources:
  - title: "TypeScript Handbook, Utility Types"
    url: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
    supports: "Built-in type transformations including Pick, Omit, Partial, and Readonly."
status: reviewed
updated: 2026-12-15
---

## Explanation
Utility types reshape existing type information. Think of using a stencil to copy only the parts of a drawing you need. For example, `Pick` selects named properties and `Partial` makes properties optional in the resulting type.

## Why it exists
Many types are variations of the same data model. Copying a model to make each variation means every change has to be kept in sync across several declarations. Deriving the types carries changes through to their dependents. The application still needs its own code to change or validate runtime data.

## Where the name comes from
A *utility* is a helper for a common job. These helpers operate on types. The handbook uses the label for globally available type transformations. The history of the label is not documented there.

## When prompting AI
Name the source type, fields or modifiers to change, and any matching runtime projection or validation you need.
