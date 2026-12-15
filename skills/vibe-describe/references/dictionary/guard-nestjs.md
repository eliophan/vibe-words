---
term: "guard"
slug: "guard-nestjs"
sense: "NestJS"
aliases: ["NestJS guard"]
fields: ["backend-database", "security"]
topics: ["nestjs", "request-lifecycle", "authorization"]
level: "intermediate"
short_definition: "A request gate in NestJS that decides whether a route handler may run."
example_prompt: "Add a NestJS guard to orders.controller.ts that allows only managers to cancel orders. Return 403 for authenticated users without that role."
vague_phrases: ["check permission before the route runs", "keep some users out of this handler"]
ai_mistake: "It checks authorization inside the service after cancellation has already started."
related: ["middleware", "controller-nestjs", "decorator-nestjs"]
confused_with:
  - slug: "type-guard"
    difference: "A NestJS guard decides whether a request can reach a handler, while a type guard gives TypeScript evidence about a value."
sources:
  - title: "NestJS, Guards"
    url: "https://docs.nestjs.com/guards"
    supports: "The CanActivate contract, route authorization, and access to execution context."
status: reviewed
updated: 2026-12-15
---

## Explanation
A guard examines the request and handler context and decides whether Nest should continue. Think of a door attendant checking whether a guest is on the list before opening the door. Nest can apply a guard to a route, a controller, or the whole application.

## Why it exists
Permission depends on who made the request and which action they are trying to perform. A check buried in business logic can run after a side effect or be omitted from a new route. A guard makes the decision before the handler runs.

## Where the name comes from
A *guard* controls entry. In NestJS, the protected point is the route handler and the `CanActivate` contract expresses the entry decision. The NestJS guide documents that role. The history of the label is not documented there.

## When prompting AI
Name the protected handler, where the identity comes from, the permission rule, and the expected status for denied requests.
