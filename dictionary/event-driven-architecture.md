---
term: event-driven architecture
slug: event-driven-architecture
aliases: [EDA, event-driven design]
fields: [backend-database, deploy-ops, frontend-ui]
topics: [architecture-styles, messaging]
level: advanced
short_definition: A way of building systems where parts communicate by announcing events, and other parts react to them.
example_prompt: "Redesign order handling as an event-driven architecture: the order service emits OrderPlaced, and inventory and billing react to it. Show the event fields and what happens if billing is down."
vague_phrases:
  - when X happens, do Y automatically
  - services react to changes
  - don't call the other service directly
ai_mistake: An AI may call an architecture "event-driven" while services still call each other in a chain, or emit events with no schema so consumers break silently.
related: [pub-sub, message-queue, cqrs, inversion-of-control, microservices]
english_example: "In our event-driven system, shipping starts when the PaymentConfirmed event arrives."
sources:
  - title: "Wikipedia: Event-driven architecture"
    url: "https://en.wikipedia.org/wiki/Event-driven_architecture"
    supports: "definition: architecture paradigm concerning the production and detection of events; complex and hard to test"
  - title: "Martin Fowler: What do you mean by 'Event-Driven'?"
    url: "https://martinfowler.com/articles/201701-event-driven.html"
    supports: "Event notification, event-carried state transfer, and event sourcing are distinct patterns. CQRS may accompany them and can also be used without events."
status: reviewed
updated: 2026-12-15
---

## Explanation
Parts of the system publish notices when something happens, such as an order being placed. Other parts react to the notices. A fire alarm works similarly: it announces danger, and people decide how to respond.

## Why it exists
A producer that directly calls every interested component must know them all. Events let interested components register their own reactions. Queues can let reactions run later. Several independent reactions can make the overall flow harder to trace and test.

## Where the name comes from
It means an architecture whose *driving force* is *events*, things that happened. Wikipedia describes it as a paradigm concerning the production and detection of events.
Fowler warns that "event-driven" is used for several different patterns, so people often talk past each other.
The sources I opened do not name who coined the phrase.

## When prompting AI
Define each event by name, in the past tense, with its fields and who owns it.
Ask what happens when a subscriber fails or an event arrives twice.
