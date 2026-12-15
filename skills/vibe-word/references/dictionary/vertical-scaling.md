---
term: "vertical scaling"
slug: vertical-scaling
aliases: ["scaling up", "scale up"]
fields: ["deploy-ops", "backend-database", "ai-data-analysis", "ai-agents"]
topics: ["scaling", "capacity"]
level: intermediate
short_definition: "Increasing system capacity by giving an existing instance more resources, such as CPU or memory."
example_prompt: "Evaluate vertical scaling for the database from 4 to 8 vCPUs. Replay the same workload, compare query p95, and document expected restart downtime."
vague_phrases:
  - "move the database to a bigger machine"
  - "give the same instance more memory or CPU"
ai_mistake: "An AI may propose a memory upgrade when storage latency is the measured constraint."
related: ["bottleneck", "load-testing"]
confused_with:
  - slug: horizontal-scaling
    difference: "Vertical scaling gives one instance more resources, while horizontal scaling adds instances that can share the work."
sources:
  - title: "Azure Architecture Center, Autoscaling"
    url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling"
    supports: "Defines scaling out and in as changing instance count and scaling up and down as resizing a resource."
status: reviewed
updated: 2026-12-15
---

## Explanation
Imagine making the main oven bigger so it can bake more trays at the same time. A service can similarly move to a larger machine or receive a larger resource limit.

## Why it exists
Some work depends on one process or one shared state store. Splitting that work across instances can require changing how the application works. A larger instance can add capacity when a resource on that instance is the measured constraint.

## Where the name comes from
Vertical means moving to a larger resource size. Azure also calls this scaling up. The naming history of the direction metaphor is not documented in the source.

## When prompting AI
Specify the resource that is saturated and the exact size change. Ask how to measure the result and whether the change requires a restart.
