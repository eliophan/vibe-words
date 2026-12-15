---
term: "discriminated union"
slug: "discriminated-union"
aliases: ["tagged union"]
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["typescript", "type-modeling", "state"]
level: "intermediate"
short_definition: "A union whose members share a tag field with distinct literal values that let code identify each member."
example_prompt: "Model upload state in upload.ts as a discriminated union with a kind field. Require bytesSent only for uploading and an error message only for failed."
vague_phrases: ["give every possible state its own labeled shape", "make the compiler require the fields for each state"]
ai_mistake: "It uses one object with optional fields and allows a failed upload with no error message."
related: ["union-type", "type-narrowing", "type-guard"]
sources:
  - title: "TypeScript Handbook, Narrowing"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    supports: "Literal discriminant properties, matching union members, and exhaustiveness checking."
status: reviewed
updated: 2026-12-15
---

## Explanation
A discriminated union gives every variant a shared label, such as a `kind` field set to `success` or `failure`. Think of labeled drawers where the label tells you what belongs inside. Checking the label narrows the value to the corresponding variant and its fields.

## Why it exists
Several states may need different data. In one object full of optional fields, the compiler cannot see which fields belong together, so invalid combinations can slip through. A tag ties each state to its own shape and can help reveal branches that forgot a case.

## Where the name comes from
To *discriminate* is to distinguish between possibilities, and a *union* groups the alternatives. The handbook calls a common property with distinct literal values the *discriminant*. The history of the programming label is not documented there.

## When prompting AI
Specify the tag, the fields each case requires, and where the compiler should verify that every case is handled.
