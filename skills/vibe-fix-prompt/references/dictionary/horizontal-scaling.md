---
term: "horizontal scaling"
slug: horizontal-scaling
aliases: ["scaling out", "scale out"]
fields: ["deploy-ops", "backend-database", "ai-data-analysis", "ai-agents"]
topics: ["scaling", "capacity", "traffic"]
level: intermediate
short_definition: "Increasing system capacity by adding instances that can share the work."
example_prompt: "Plan horizontal scaling for the API from two to six replicas. Identify local session state and run a load test through the load balancer at both sizes."
vague_phrases:
  - "add more copies of the service"
  - "spread the requests across several machines"
ai_mistake: "An AI may add replicas while leaving session data in one replica's memory, causing sessions to disappear when a later request goes elsewhere."
related: ["load-balancer", "throughput", "bottleneck"]
confused_with:
  - slug: vertical-scaling
    difference: "Horizontal scaling adds instances, while vertical scaling increases the resources of an instance."
sources:
  - title: "Azure Architecture Center, Autoscaling"
    url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling"
    supports: "Defines scaling out and in as changing instance count and scaling up and down as resizing a resource."
status: reviewed
updated: 2026-12-15
---

## Explanation
A store can open another checkout lane and send some shoppers there. In the same way, adding service instances can give independent requests more places to run.

## Why it exists
One instance has finite capacity. Some work can run in parallel, but extra instances only help if the application can route work and manage any state that each instance needs.

## Where the name comes from
Horizontal means adding instances alongside existing ones. Azure also calls this scaling out. The naming history of the direction metaphor is not documented in the source.

## When prompting AI
Name the service, the replica counts, and the shared dependencies. Ask how the new instances receive work and what happens to state that was local to a single instance.
