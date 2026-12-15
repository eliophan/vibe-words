---
term: MVP
slug: mvp
aliases: [minimum viable product]
fields: [dev-slang, vibe-coding, deploy-ops]
topics: [product, releasing]
level: beginner
short_definition: The smallest working version of a product that real users can try so you can test your assumptions early.
example_prompt: "Scope an MVP for a bookmark manager in Next.js: list only the 3 core features needed for a first user to save and search links, and explicitly cut everything else."
vague_phrases:
  - smallest first version
  - basic usable prototype to launch
  - stripped-down version to test the idea
ai_mistake: Asked to build a new app without specifying an MVP, an AI builds auth roles, billing webhooks, admin dashboards, and email templates before the core feature even works.
related: [ship-it, scope-creep, greenfield, dogfooding]
english_example: "Let's launch the MVP with email login only and add SSO once ten teams actually ask for it."
sources:
  - title: "Wikipedia: Minimum viable product"
    url: "https://en.wikipedia.org/wiki/Minimum_viable_product"
    supports: "definition as a version with just enough features for early customers to give feedback; coined by Frank Robinson in 2001 and popularized by Steve Blank and Eric Ries"
status: reviewed
updated: 2026-12-15
---

## Explanation
MVP stands for "Minimum Viable Product": the simplest real, working version of a product that early users can actually use and react to.
Think of opening a small food cart with two dishes to see if people like your cooking before signing a five-year lease on a full restaurant.
"Minimum" means cutting extras; "viable" means the core job still works reliably enough to be useful.

## Why it exists
Teams often spend months building polished features for assumptions they never tested, only to launch and discover users wanted something completely different.
Shipping a tiny working version early turns guesses into real user feedback while the cost of changing direction is still low.
Without the MVP discipline, projects drown in scope creep before a single customer ever sees them.

## Where the name comes from
MVP is an initialism of "minimum viable product."
According to Wikipedia, Frank Robinson coined and defined the term in 2001, and Steve Blank and Eric Ries later made it popular in startup culture.

## When prompting AI
Say "build an MVP" and explicitly name the one core user flow that must work, plus 2 to 3 things to leave out for now (such as multi-tenant billing or custom themes).
That keeps the AI focused on a clean, shippable first version instead of an over-engineered giant.
