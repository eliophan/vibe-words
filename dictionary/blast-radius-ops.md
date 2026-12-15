---
term: "blast radius"
slug: blast-radius-ops
sense: "systems operations"
fields: [deploy-ops, security, backend-database, testing-debugging]
topics: [reliability, rollouts]
level: intermediate
short_definition: "The users, systems, or data that a single failure or change can affect."
example_prompt: "Estimate the blast radius of replacing the shared checkout cache and identify which regions and services use it."
vague_phrases:
  - "how much could break"
  - "who else goes down if this fails"
ai_mistake: "The AI lists the service being changed but leaves out callers and regions that share the same dependency."
related: [canary-release, incident-ops]
sources:
  - title: "AWS on cell-based architecture"
    url: "https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/what-is-a-cell-based-architecture.html"
    supports: "Isolation limits the scope of an operational failure"
  - title: "Wikipedia on blast radius"
    url: "https://en.wikipedia.org/wiki/Blast_radius"
    supports: "Literal area affected by an explosion."
status: reviewed
updated: 2026-12-15
---

## Explanation
A blast radius describes how far a failure can spread. It is like tracing which rooms will lose power if one circuit trips. In a software system, the boundary may follow shared data, credentials, infrastructure, or traffic.

## Why it exists
Two services can look separate while depending on the same component. A failure in that component can cross service or team boundaries and affect more users than the change itself suggests. Knowing the scope helps a team choose where to put isolation.

## Where the name comes from
A literal blast radius describes the reach of an explosion. In operations, the image describes the reach of a failure through the systems that depend on the affected part. The cited documentation does not give a naming history for this usage.

## When prompting AI
Tell the AI which change or failure to assume and what counts as impact. Ask it to trace upstream and downstream dependencies and name the limits of its evidence.
