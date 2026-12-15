---
term: "union type"
slug: "union-type"
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["typescript", "type-modeling"]
level: "beginner"
short_definition: "A type that accepts values from any of two or more member types."
example_prompt: "Use a union type for status in upload.ts with idle, uploading, done, and failed as the only allowed strings."
vague_phrases: ["let this variable be a string or a number", "allow exactly these four status values"]
ai_mistake: "It types status as string, so misspellings such as uploding compile and skip the intended rendering branch."
related: ["discriminated-union", "type-narrowing"]
sources:
  - title: "TypeScript Handbook, Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    supports: "Combining member types and using values compatible with any member."
status: reviewed
updated: 2026-12-15
---

## Explanation
In TypeScript, `string | number` allows a value that fits either member type. It is like a ticket desk that accepts a passport or a driver's license as ID. Code can use operations common to the members or check the value before using an operation specific to one member.

## Why it exists
Real inputs and states can take several valid forms. Typing the value too broadly hides which forms are expected, and picking only one form excludes valid cases. A union keeps the alternatives visible to the compiler and the reader.

## Where the name comes from
A *union* brings sets together. A union type brings together the values allowed by its member types. The TypeScript handbook describes how a value can have any one of those types. The history of the programming label is not documented there.

## When prompting AI
List the allowed members and say what each branch should do when it receives one.
