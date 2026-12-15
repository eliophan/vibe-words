---
term: "unknown"
slug: "unknown-typescript"
sense: "TypeScript"
fields: ["frontend-ui", "backend-database", "security", "vibe-coding"]
topics: ["typescript", "type-safety", "validation"]
level: "intermediate"
short_definition: "A TypeScript type that can hold any value and restricts operations until code establishes a more specific type."
example_prompt: "Treat the incoming message as unknown in messages.ts. Check its kind and required fields before passing it to handleMessage."
vague_phrases: ["accept anything and validate it first", "type this input before I know what shape it has"]
ai_mistake: "It casts the incoming value to Message immediately, so absent fields surface as failures deep in the handler."
related: ["type-narrowing", "type-guard"]
confused_with:
  - slug: "any-typescript"
    difference: "Both accept values of any type, while unknown generally requires narrowing before use and any permits unchecked operations."
sources:
  - title: "TypeScript 3.0 release notes"
    url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-0.html"
    supports: "Introduction of unknown as the type-safe counterpart of any and the restrictions on its use."
  - title: "TypeScript Handbook, Narrowing"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    supports: "Runtime checks that let code use narrower types."
status: reviewed
updated: 2026-12-15
---

## Explanation
A variable typed `unknown` can hold any value, but you need evidence of its shape to read a property or call it. Think of a closed parcel whose contents you check before deciding where to store it. In TypeScript, a runtime check or parser can provide the evidence.

## Why it exists
External data arrives without the compiler's guarantees. Assigning it a specific type by assertion can let invalid data pass the boundary, where later code expects that type to be true. Typing it as `unknown` represents the missing evidence and makes ordinary uses wait for a check.

## Where the name comes from
*Unknown* is the ordinary word for something you have yet to establish. The TypeScript 3.0 release notes introduced the keyword and describe the missing type information and its consequences. They do not document how the name was chosen.

## When prompting AI
Name the untrusted input, the shape it must satisfy, and the action to take when validation fails.
