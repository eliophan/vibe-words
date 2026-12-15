---
term: CQRS
slug: cqrs
aliases: [Command Query Responsibility Segregation]
fields: [backend-database, vibe-coding]
topics: [architecture-patterns, data-modeling]
level: advanced
short_definition: A pattern that uses one model for changing data (commands) and a separate model for reading it (queries).
example_prompt: "Orders are written to a normalized orders table, but the dashboard needs fast reads. Apply CQRS: keep the write model as is and build a denormalized order_summary read model updated by order events."
vague_phrases:
  - separate reads from writes
  - the read side needs a different shape
  - the same model is slow for both
ai_mistake: An AI may apply CQRS to a simple CRUD app, adding two models, sync code and eventual consistency for no benefit.
related: [event-driven-architecture, domain-driven-design, side-effect]
english_example: "We used CQRS so the search page reads from a view built for it, not from the transactional tables."
sources:
  - title: "Martin Fowler: CQRS"
    url: "https://martinfowler.com/bliki/CQRS.html"
    supports: "definition; first heard from Greg Young; separate models for update and read; adds risky complexity for most systems"
  - title: "Wikipedia: Command Query Responsibility Segregation"
    url: "https://en.wikipedia.org/wiki/Command_Query_Responsibility_Segregation"
    supports: "origin usually attributed to Greg Young in 2010; Udi Dahan as precursor"
  - title: "Wikipedia: Command–query separation"
    url: "https://en.wikipedia.org/wiki/Command%E2%80%93query_separation"
    supports: "CQS devised by Bertrand Meyer; a method is either a command or a query, not both"
status: reviewed
updated: 2026-12-15
---

## Explanation
Changing data and reading data are different jobs, so give them different models.
A restaurant has an order pad for the kitchen and a printed menu for guests. Both describe food, but each is shaped for its own use.

## Why it exists
One model that must support both complex rules for updates and many views for reads tends to do neither well.
Fowler says that in complicated domains a single model for commands and queries leads to a more complex model that does neither well.
The root problem is that reads and writes pull the shape of the data in opposite directions. Splitting them lets each side be simple and be tuned on its own.

## Where the name comes from
CQRS stands for Command Query Responsibility Segregation. It follows the vocabulary of command–query separation (CQS), devised by Bertrand Meyer: a method either performs an action (command) or returns data (query), not both.
Fowler says he first heard CQRS described by Greg Young, and Wikipedia says its origin is usually attributed to Young in 2010, with Udi Dahan as a precursor in 2008.

## When prompting AI
Say why you need it ("read load is 100 times write load") and how the read model is updated.
Fowler warns CQRS adds risky complexity in most systems, so ask the AI to confirm plain CRUD is not enough.
