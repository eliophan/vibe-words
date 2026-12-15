---
term: "provider"
slug: "provider-nestjs"
sense: "NestJS"
aliases: ["NestJS provider"]
fields: ["backend-database", "vibe-coding"]
topics: ["nestjs", "dependency-injection", "application-structure"]
level: "intermediate"
short_definition: "A dependency registered with NestJS so the framework can supply it to another component."
example_prompt: "Register BillingClient as a NestJS provider in billing.module.ts and inject it into BillingService. Use a test replacement with the same token."
vague_phrases: ["make Nest pass the service in", "register this thing so the controller can use it"]
ai_mistake: "It constructs a BillingClient inside every consumer, skipping shared configuration and making it hard to substitute a test client."
related: ["module-nestjs", "controller-nestjs"]
sources:
  - title: "NestJS, Providers"
    url: "https://docs.nestjs.com/providers"
    supports: "Provider registration and injection of dependencies."
  - title: "NestJS, Modules"
    url: "https://docs.nestjs.com/modules"
    supports: "Visibility of registered and exported providers across modules."
status: reviewed
updated: 2026-12-15
---

## Explanation
A provider makes an object or value available for injection under a token. Think of a building's supply desk issuing equipment to people who request it by name. Nest can create the dependency or supply an existing value, depending on how the provider is registered.

## Why it exists
If each class creates its own dependencies, it also has to know how to configure them. That repeats setup and ties the class to specific implementations. A provider lets Nest supply the registered dependency to a caller that asks for it.

## Where the name comes from
A *provider* is something that supplies what another party needs. NestJS uses that role for injectable dependencies. The NestJS guide documents how the framework supplies them. The history of the framework label is not documented there.

## When prompting AI
Name the injection token, what value or class it supplies, and the modules that need access to it.
