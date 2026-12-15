---
term: "distributed tracing"
slug: distributed-tracing
fields: [deploy-ops, backend-database, testing-debugging, ai-agents]
topics: [telemetry, distributed-systems]
level: intermediate
short_definition: "Following a single request across services by linking records of the work done at each step."
example_prompt: "Add distributed tracing from checkout-api to payments and inventory and verify one test request shows both downstream spans under its trace ID."
vague_phrases:
  - "show what this request did in each service"
  - "find where one request got slow across the system"
ai_mistake: "The AI creates independent trace IDs in each service, leaving the viewer with disconnected pieces."
related: [observability, structured-logging]
sources:
  - title: "OpenTelemetry on traces"
    url: "https://opentelemetry.io/docs/concepts/signals/traces/"
    supports: "Request paths, spans, context propagation, and parent-child relationships."
status: reviewed
updated: 2026-12-15
---

## Explanation
A trace links records of work called spans into one view of a request. It is like following a parcel through scans at several sorting centers. A span can show how long one step took and which other steps it called.

## Why it exists
Services often record only the work they see locally. During concurrent traffic, matching separate records by timestamp can connect the wrong requests or conceal parallel steps. Passing trace context keeps each service's observations attached to the right request.

## Where the name comes from
Tracing means following a path. Distributed describes the work being spread across components that each record part of that path. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the flow and the services that should appear in one trace. Ask the AI to verify that trace context survives each network call and that the spans show parent-child relationships.
