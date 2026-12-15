---
term: "interceptor"
slug: "interceptor-nestjs"
sense: "NestJS"
aliases: ["NestJS interceptor"]
fields: ["backend-database", "testing-debugging", "vibe-coding"]
topics: ["nestjs", "request-lifecycle", "observability"]
level: "intermediate"
short_definition: "A NestJS component that wraps handler execution and can observe or change what happens before or after it."
example_prompt: "Add a NestJS interceptor to orders.controller.ts that records elapsed time for both successful and failed requests and preserves the response."
vague_phrases: ["time all these handlers", "wrap route calls with logging"]
ai_mistake: "It starts a timer inside each route and logs only successful returns, so errors disappear from latency measurements."
related: ["middleware", "controller-nestjs", "exception-filter-nestjs"]
sources:
  - title: "NestJS, Interceptors"
    url: "https://docs.nestjs.com/interceptors"
    supports: "Hooks before and after handler execution, response transformation, and error handling."
status: reviewed
updated: 2026-12-15
---

## Explanation
An interceptor can run code before a handler starts and work with the handler's result afterward. Think of a clerk who records when a package enters a workshop and checks the label when it leaves. NestJS also lets an interceptor replace or transform a result.

## Why it exists
Some behavior needs both the start of a request and its outcome. A timing field, for example, is incomplete if a request fails before logging its end. Wrapping the handler lets one component apply the same behavior on both paths.

## Where the name comes from
To *intercept* is to meet something on its way elsewhere. This component sits on the way into handler execution and can act on the result coming back. The NestJS guide documents those hooks. The history of the label is not documented there.

## When prompting AI
Specify the handler scope, what happens on success and error, and whether the caller should see any change to the result.
