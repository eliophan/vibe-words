---
term: "load balancer"
slug: load-balancer
fields: ["deploy-ops", "backend-database", "security"]
topics: ["networking", "traffic", "availability"]
level: intermediate
short_definition: "A component that accepts incoming requests or connections and distributes them among multiple backends."
example_prompt: "Configure the load balancer for api.example.com to route to three API replicas. Use /ready for health checks and verify an unhealthy replica stops receiving new requests."
vague_phrases:
  - "send incoming requests to different servers"
  - "route around a server when it goes down"
ai_mistake: "An AI may point DNS at one replica and leave all requests failing when that replica becomes unhealthy."
related: ["horizontal-scaling", "throughput", "bottleneck"]
sources:
  - title: "AWS documentation, What is an Application Load Balancer?"
    url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html"
    supports: "Explains distributing requests among targets and using target health to guide routing."
status: reviewed
updated: 2026-12-15
---

## Explanation
A host at a busy restaurant directs guests to available tables. A load balancer similarly gives clients an entry point and chooses a backend for their traffic. It can use health checks to avoid sending new work to a failing backend.

## Why it exists
Clients need a stable place to send requests while backend instances are added, removed, or restarted. If each client chooses and tracks individual backends itself, traffic can pile onto one instance and failures can linger in client-side routing.

## Where the name comes from
Load means the demand arriving at the system. A balancer spreads that demand across available targets using a routing rule. The naming history is not documented in the source.

## When prompting AI
Name the traffic protocol, target group, readiness check, and what to do during shutdown. If requests depend on session state, say how any replica can access it.
