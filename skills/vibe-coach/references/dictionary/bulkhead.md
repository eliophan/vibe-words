---
term: bulkhead
slug: bulkhead
aliases: [bulkhead pattern, bulkhead isolation]
fields: [backend-database, deploy-ops]
topics: [reliability, fault-tolerance, distributed-systems]
level: advanced
short_definition: Separating resources into bounded groups to limit how a failure or overload in one workload affects others.
example_prompt: "Apply the bulkhead pattern in src/db.ts by giving background export jobs their own 5-connection database pool separate from the 20-connection pool serving live user API requests."
vague_phrases:
  - keep slow background jobs from starving live user requests
  - separate connection pools so one broken feature doesn't take down the rest
  - isolate failures to one part of the app
ai_mistake: An AI usually puts all routes, webhooks, and background jobs on one shared database or HTTP connection pool, so one slow reporting query freezes login and checkout for every user.
related: [circuit-breaker, graceful-degradation, timeout]
english_example: "Putting PDF generation behind its own worker bulkhead stopped a spike in exports from slowing down checkout."
sources:
  - title: "Microsoft Learn: Bulkhead pattern"
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead"
    supports: "definition of bulkhead isolation into resource pools and origin of the name from watertight partitions in a ship's hull"
status: reviewed
updated: 2026-12-15
---

## Explanation
A bulkhead splits shared capacity—such as database connection pools, worker threads, or queue consumers—into separate, bounded pools for different features or tenants.
If a feature fills its own pool, other features can still use their pools. Shared dependencies can still cause failures across pools.
Think of a ship's hull divided into watertight compartments: if a rock tears a hole in one section, only that compartment floods and the ship stays afloat.

## Why it exists
When every feature shares one global pool of connections or threads, a slow third-party API or heavy export job quietly consumes every slot.
Soon, completely unrelated endpoints—like health checks or user logins—cannot get a connection and time out too.
Bulkheads cap how much shared capacity any single workload is allowed to take, containing the blast radius of a failure.

## Where the name comes from
The pattern is named directly after the watertight dividing walls ("bulkheads") built inside a ship's hull to stop flooding in one compartment from spreading to the whole vessel.
The exact person who first used the term for software architecture is not documented in the sources above.

## When prompting AI
Name which workloads need separate bulkheads (for example, "interactive user API vs background jobs" or "free tier vs paid tier") and give explicit pool or concurrency limits for each compartment.
Ask what should happen when a bulkhead is full: queue briefly with a timeout, or reject immediately with HTTP `429` / `503`.
