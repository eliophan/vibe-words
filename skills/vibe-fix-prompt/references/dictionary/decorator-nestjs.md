---
term: "decorator"
slug: "decorator-nestjs"
sense: "NestJS"
aliases: ["NestJS decorator"]
fields: ["backend-database", "vibe-coding"]
topics: ["nestjs", "metadata", "routing"]
level: "intermediate"
short_definition: "An at-sign annotation in NestJS that declares framework information or configures behavior on a class, method, property, or parameter."
example_prompt: "Add a custom NestJS decorator called CurrentUser to orders.controller.ts that returns the user set by the existing authentication guard."
vague_phrases: ["put an at-sign label on this handler", "use a custom annotation for the logged-in user"]
ai_mistake: "It injects the raw request object into every handler to read req.user directly instead of extracting it with a reusable decorator."
related: ["module-nestjs", "controller-nestjs", "guard-nestjs"]
sources:
  - title: "NestJS, Custom route decorators"
    url: "https://docs.nestjs.com/custom-decorators"
    supports: "Custom decorators and request-context extraction."
  - title: "NestJS, Controllers"
    url: "https://docs.nestjs.com/controllers"
    supports: "Controller and handler decorators used to define routes."
  - title: "NestJS, Modules"
    url: "https://docs.nestjs.com/modules"
    supports: "The Module decorator attaches metadata used to organize Nest applications."
status: reviewed
updated: 2026-12-15
---

## Explanation
Decorators such as `@Controller()` tell Nest how to treat a class, while a custom parameter decorator can tell Nest how to obtain a handler argument. Think of adding a routing label to a parcel so a sorting machine knows where to send it. The framework acts on the label at the relevant point.

## Why it exists
The framework needs to know which classes and methods handle requests and which arguments to pass them. Keeping those rules in distant registration code can make them harder to match with the affected class or method. A decorator puts the framework instruction next to that code.

## Where the name comes from
To *decorate* something is to add something to it. Here the addition is framework information or behavior attached to a declaration. The NestJS guides document examples of those additions. The history of this framework label is not documented there.

## When prompting AI
Name the decorator target, the information it declares or extracts, and the framework behavior you expect when it runs.
