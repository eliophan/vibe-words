---
term: "observability"
slug: observability
sense: "software operations"
fields: [deploy-ops, backend-database, testing-debugging, ai-agents]
topics: [reliability, telemetry]
level: intermediate
short_definition: "The ability to infer what a running system is doing from signals it emits."
example_prompt: "Improve observability for POST /checkout so we can tell whether a slow request spent time in payment, inventory, or the database."
vague_phrases:
  - "let us see what happened inside"
  - "make production issues easier to investigate"
ai_mistake: "The AI adds a count of failed requests, leaving responders unable to tell which dependency is slow."
related: [structured-logging, metrics-ops, distributed-tracing]
sources:
  - title: "OpenTelemetry observability primer"
    url: "https://opentelemetry.io/docs/concepts/observability-primer/"
    supports: "Understanding a software system from external signals and asking new questions"
  - title: "Wikipedia on observability in control theory"
    url: "https://en.wikipedia.org/wiki/Observability"
    supports: "The control-theory meaning of inferring internal state from outputs."
status: reviewed
updated: 2026-12-15
---

## Explanation
An observable service gives responders enough evidence to investigate unfamiliar behavior. It is like a mechanic using gauges and sounds to work out what is happening inside an engine. Logs, metrics, and traces can provide different pieces of the answer.

## Why it exists
Production faults often occur in combinations of timing, input, and dependency state that no one predicted. A fixed dashboard can answer the questions it was built for. Observability depends on collecting enough context to ask new questions when a problem appears.

## Where the name comes from
Observability names the ability to observe. In control theory it measures how well a system's internal state can be inferred from its outputs. Software operations uses the same idea when inferring behavior from emitted data. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name a question responders should be able to answer and the services involved. Specify which fields or trace links would let them connect the evidence.
