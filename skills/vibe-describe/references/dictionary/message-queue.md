---
term: message queue
slug: message-queue
aliases: [MQ]
fields: [backend-database, deploy-ops]
topics: [messaging, asynchronous-processing]
level: intermediate
short_definition: A channel that holds messages until receiving code can pick them up and process them.
example_prompt: "Put welcome email on a message queue from POST /signup. Use an email provider that supports idempotency and pass the same job ID as its key on every send attempt. Allow up to five retries within the provider's documented key retention window. If an earlier send is still unresolved when that window ends, record it for review. Test that signup finishes with the worker paused and that retrying the same job after a lost reply sends one email."
vague_phrases:
  - do it in the background
  - the request times out because the work takes too long
  - process these one by one later
ai_mistake: An AI often does slow work (emails, image resizing) inside the web request, or adds a queue without making the worker idempotent, so a retry repeats the work.
related: [pub-sub, event-driven-architecture, idempotent, microservices]
confused_with:
  - slug: pub-sub
    difference: Workers on a shared work queue compete for messages. Pub/sub routes a publication to matching subscriptions, each of which may use its own queue.
english_example: "Uploads go onto a queue and a worker generates thumbnails when it has capacity."
sources:
  - title: "Wikipedia: Message queue"
    url: "https://en.wikipedia.org/wiki/Message_queue"
    supports: "definition: software-engineering components for inter-process communication that use a queue for messaging; delivery and batching policies are configurable"
  - title: "Wikipedia: Publish–subscribe pattern"
    url: "https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern"
    supports: "pub/sub is a sibling of the message queue paradigm; publications are routed to matching subscriptions"
status: reviewed
updated: 2026-12-15
---

## Explanation
A sender leaves a message and continues. A receiver can pick it up later, like a kitchen collecting order slips when it has space to start another order. Several workers can handle different messages at once.

## Why it exists
Senders and receivers may run at different speeds or be available at different times. A queue holds work between them so that the sender can hand it off without waiting for processing to finish.

## Where the name comes from
"Message" means a unit of data sent to a receiver. "Queue" here means a place for messages to wait for pickup. The cited sources do not identify a first use of the term.

## When prompting AI
Say what happens on failure: retries, a dead-letter queue, a maximum attempts count.
Say how a repeated job is kept from repeating its effect (see idempotent), because a queue may deliver a message more than once.
