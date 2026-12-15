---
term: microservices
slug: microservices
aliases: [microservice architecture]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [architecture-styles, deployment]
level: intermediate
short_definition: An architecture where an application is a set of small, independently deployable services, each focused on one business job.
example_prompt: "Split into microservices step by step. First extract notifications from the monolith into its own service with its own database. It receives events from a queue and exposes no direct database access to other services."
vague_phrases:
  - split the app into small services
  - each team deploys on its own
  - one service per feature
ai_mistake: An AI splits the code into services but gives them a shared schema that must change in lockstep, so the services still have to release together.
related: [monolith, message-queue, event-driven-architecture, domain-driven-design, api-contract]
confused_with:
  - slug: monolith
    difference: Microservices split a system into many independently deployed services; a monolith is deployed as one unit.
english_example: "Each microservice owns its data, so the billing team can deploy without asking the search team."
sources:
  - title: "James Lewis and Martin Fowler: Microservices"
    url: "https://martinfowler.com/articles/microservices.html"
    supports: "definition: suites of independently deployable services; term discussed at a workshop near Venice in May 2011 and named 'microservices' in May 2012"
  - title: "Martin Fowler: Monolith First"
    url: "https://martinfowler.com/bliki/MonolithFirst.html"
    supports: "Fowler's observation about troubled microservice systems started from scratch"
status: reviewed
updated: 2026-12-15
---

## Explanation
A system runs as small services that can be deployed independently. A service focuses on a business capability, such as payments or search, and typically owns how its data is stored.
Like a food court instead of one restaurant: each stall can change its menu without closing the whole building.

## Why it exists
In a large monolith, many teams edit one codebase and release together, so they block each other, and one bug can bring everything down.
The root problem is coordination cost as the team and codebase grow. Independent services let teams release and scale separately.
The price is a distributed system: network failures, data spread over many stores, and harder debugging.

## Where the name comes from
Fowler's article says the term "microservice" was discussed at a workshop of software architects near Venice in May 2011, and in May 2012 the same group chose "microservices" as the best name for a style several of them had been exploring.
"Micro" means small, "service" means a separately running program that offers a function over a network.

## When prompting AI
Say who owns which data and how services talk (HTTP API or events).
Ask what needs independent deployment. Fowler reports that many systems he heard about that started as microservices ran into serious trouble.
