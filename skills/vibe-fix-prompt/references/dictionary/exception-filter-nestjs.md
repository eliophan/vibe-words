---
term: "exception filter"
slug: "exception-filter-nestjs"
sense: "NestJS"
aliases: ["NestJS exception filter"]
fields: ["backend-database", "testing-debugging", "vibe-coding"]
topics: ["nestjs", "request-lifecycle", "error-handling"]
level: "intermediate"
short_definition: "A NestJS component that catches selected exceptions and controls how they become responses."
example_prompt: "Add a NestJS exception filter for OrderNotFoundError that returns 404 with code ORDER_NOT_FOUND. Leave unhandled errors to Nest's default layer."
vague_phrases: ["turn this thrown error into our API shape", "map missing orders to a 404 everywhere"]
ai_mistake: "It adds a catch-all that turns unrelated failures into 404 responses and hides server errors."
related: ["interceptor-nestjs", "controller-nestjs", "pipe-nestjs"]
sources:
  - title: "NestJS, Exception filters"
    url: "https://docs.nestjs.com/exception-filters"
    supports: "The built-in exception layer, @Catch selection, and control of the response body and status."
status: reviewed
updated: 2026-12-15
---

## Explanation
Nest uses filters to handle exceptions that escape request handling. Think of a help desk that routes a missing-item report to a known process and sends back the appropriate notice. A custom filter can recognize a specific error and choose the HTTP status and body for it.

## Why it exists
An internal exception tells code what failed, while a client needs a stable response it can interpret. If every handler translates exceptions separately, identical failures can yield different status codes or leak internal details. A filter gives selected failures one translation point.

## Where the name comes from
An *exception* is an error condition raised during execution. A *filter* selects which conditions it handles. The NestJS guide documents this selection through `@Catch()`. The history of the framework label is not documented there.

## When prompting AI
Name the exception types, response status and body, and how failures outside that set should be handled.
