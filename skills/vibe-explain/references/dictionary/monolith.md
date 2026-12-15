---
term: monolith
slug: monolith
aliases: [monolithic application, monolithic architecture]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [architecture-styles, deployment]
level: intermediate
short_definition: An application whose main features are built and released together as one unit.
example_prompt: "Keep this as a monolith for now. Add the invoicing feature as a separate module inside the existing app with its own folder and public interface, so it could be split out later."
vague_phrases:
  - one big app with everything
  - should I split it into services
  - deploy the whole thing at once
ai_mistake: Asked to design a new app, an AI often proposes many microservices, message brokers and Kubernetes before there is a single user.
related: [microservices, coupling, cohesion]
confused_with:
  - slug: microservices
    difference: A monolith is deployed as one unit; microservices split the system into many small services deployed independently.
english_example: "Our monolith deploys in ten minutes, which is fine for a team of four."
sources:
  - title: "Wikipedia: Monolithic application"
    url: "https://en.wikipedia.org/wiki/Monolithic_application"
    supports: "definition: single unified, self-contained application; name from mono (single) and lith (rock)"
  - title: "Martin Fowler: Monolith First"
    url: "https://martinfowler.com/bliki/MonolithFirst.html"
    supports: "Fowler's observation that the successful microservice stories he knew started as a monolith that grew too big"
status: reviewed
updated: 2026-12-15
---

## Explanation
A monolith is one program that contains everything: login, products, payments, emails.
You build it together and release it together, like a single block of stone.

## Why it exists
Early in a project, teams may not yet know where to split the application. Releasing the features together avoids coordinating several independent releases while those boundaries are still changing. As teams and features grow, a shared release can make independent changes harder.

## Where the name comes from
Wikipedia explains the word as "a large single (mono) rock (lith)": a single block of stone.
In software it is borrowed to mean one unified block, often with the idea that it is hard to split. Fowler observed that almost all the successful microservice stories he knew began with a monolith that grew too large and was split.

## When prompting AI
Say "modular monolith" if you want one deployable app with clean internal boundaries.
State the scale (users, team size). Without it, an AI over-designs.
