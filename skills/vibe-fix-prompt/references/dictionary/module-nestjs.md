---
term: "module"
slug: "module-nestjs"
sense: "NestJS"
aliases: ["NestJS module"]
fields: ["backend-database", "vibe-coding"]
topics: ["nestjs", "dependency-injection", "application-structure"]
level: "intermediate"
short_definition: "A NestJS class with metadata that groups application features and defines which dependencies are available inside or outside that group."
example_prompt: "Create an Orders NestJS module in orders.module.ts. Register OrdersController and OrdersService, and export only OrdersService."
vague_phrases: ["group the order feature in Nest", "make the order service available to another feature"]
ai_mistake: "It registers the service in both features, which bypasses the intended import and can create separate instances."
related: ["provider-nestjs", "controller-nestjs", "decorator-nestjs"]
sources:
  - title: "NestJS, Modules"
    url: "https://docs.nestjs.com/modules"
    supports: "The Module decorator, imports, exports, and grouping controllers and providers."
status: reviewed
updated: 2026-12-15
---

## Explanation
A module groups related controllers and providers. Think of a department that keeps most of its work internal but gives other departments a contact for shared services. In NestJS, the metadata states what a module imports, registers, and exports.

## Why it exists
As an application grows, code in one feature needs some services from other features. With no declared boundary, it is hard to see who owns a dependency or which components are intended for outside use. Module metadata makes those connections explicit to Nest.

## Where the name comes from
A *module* is a distinct unit within a larger system. NestJS uses the name for a unit of application structure assembled through `@Module()` metadata. The NestJS guide explains that structure. The history of the framework label is not documented there.

## When prompting AI
Name the module's controllers, providers, imports, and exports. Specify which provider other modules need to use.
