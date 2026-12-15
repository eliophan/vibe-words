---
term: "pipe"
slug: "pipe-nestjs"
sense: "NestJS"
aliases: ["NestJS pipe"]
fields: ["backend-database", "vibe-coding"]
topics: ["nestjs", "request-lifecycle", "validation"]
level: "intermediate"
short_definition: "A NestJS component that validates or transforms a route argument before the handler receives it."
example_prompt: "Use a NestJS pipe on the page parameter in posts.controller.ts so page=2 reaches the handler as a number and page=abc returns 400."
vague_phrases: ["turn this query string into a number", "reject bad input before running the handler"]
ai_mistake: "It changes only the TypeScript annotation, so the handler still receives an unchecked string at runtime."
related: ["dto", "controller-nestjs", "exception-filter-nestjs"]
sources:
  - title: "NestJS, Pipes"
    url: "https://docs.nestjs.com/pipes"
    supports: "Validation and transformation of arguments before they reach route handlers."
status: reviewed
updated: 2026-12-15
---

## Explanation
A pipe takes input such as a query parameter, checks it or converts it, and passes the result to the handler. Think of a water filter that sits just before a tap. For example, `ParseIntPipe` turns a valid integer string into a number and rejects an invalid value.

## Why it exists
HTTP requests carry values from outside the application. A TypeScript annotation alone cannot turn a string into a number or verify a request was formed correctly. A pipe handles those runtime checks at the point where Nest prepares a handler's arguments.

## Where the name comes from
An ordinary *pipe* carries something between points. In NestJS, the input passes through a validation or transformation step on its way to the handler. The NestJS guide documents those steps. The history of the label is not documented there.

## When prompting AI
Name the parameter or DTO, its required runtime type, and example values that must be accepted and rejected.
