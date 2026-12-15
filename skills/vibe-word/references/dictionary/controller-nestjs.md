---
term: "controller"
slug: "controller-nestjs"
sense: "NestJS"
aliases: ["NestJS controller"]
fields: ["backend-database", "vibe-coding"]
topics: ["nestjs", "http", "request-lifecycle"]
level: "beginner"
short_definition: "A NestJS class that maps incoming requests to handlers and sends the resulting responses."
example_prompt: "Add a NestJS controller for GET /orders/:id. Delegate the lookup to OrdersService and return 404 when the order does not exist."
vague_phrases: ["add the class that handles this URL", "receive the request and send back JSON"]
ai_mistake: "It puts database queries and business rules directly in the route handler, so other callers cannot reuse them through the existing service."
related: ["module-nestjs", "provider-nestjs", "dto", "middleware"]
sources:
  - title: "NestJS, Controllers"
    url: "https://docs.nestjs.com/controllers"
    supports: "Request handling, routes, inputs, and response behavior."
status: reviewed
updated: 2026-12-15
---

## Explanation
A controller gives incoming requests a place to land. Think of a front-desk clerk who recognizes the request, asks the relevant department to do the work, and passes back the answer. NestJS route decorators tell the framework which handler goes with a path and method.

## Why it exists
The transport has its own concerns, such as URL parameters and status codes, while business operations can be called from other contexts. If those concerns are mixed together, changes to HTTP behavior can spread into reusable business logic. A controller gives the transport behavior its own home.

## Where the name comes from
A *controller* is something that directs an operation. Here it directs the application-side handling of a request. The NestJS guide describes that role and how routing finds it. The history of the framework label is not documented there.

## When prompting AI
Give the HTTP method and route, the service call it should delegate to, and the status and body for each outcome.
