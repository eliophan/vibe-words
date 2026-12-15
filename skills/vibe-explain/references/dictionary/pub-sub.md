---
term: pub/sub
slug: pub-sub
aliases: [publish/subscribe, publish-subscribe, publisher subscriber]
fields: [backend-database, frontend-ui, deploy-ops]
topics: [messaging, event-systems]
level: intermediate
short_definition: A messaging style where senders publish messages and the system routes them to matching subscriptions without direct links between senders and receivers.
example_prompt: "Use pub/sub. When an order is paid, publish an order.paid event to the 'orders' topic. Let the email service and the analytics service each subscribe independently, so the order code does not call either one."
vague_phrases:
  - notify everyone who cares
  - one thing happens and many parts react
  - broadcast an event
ai_mistake: To notify other parts, an AI often adds direct calls to each one inside the sender, so adding a new listener means editing the sender again.
related: [message-queue, event-driven-architecture, coupling]
confused_with:
  - slug: message-queue
    difference: Pub/sub routes a publication to matching subscriptions. Workers on a shared work queue compete for messages, and a subscription may use its own queue.
english_example: "The browser event system is pub/sub: addEventListener subscribes and dispatchEvent publishes."
sources:
  - title: "Wikipedia: Publish–subscribe pattern"
    url: "https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern"
    supports: "definition; sibling of the message queue paradigm; supported by JMS, Kafka and MQTT"
status: reviewed
updated: 2026-12-15
---

## Explanation
Publishers send messages, and subscriptions describe which ones each receiver wants. It is like subscribing to a newspaper section and receiving issues for that section.

## Why it exists
If the code that produces an event must call every part that cares about it, the producer grows with each new listener and becomes tightly tied to all of them.
The root problem is that the sender must know the receivers. Pub/sub puts a topic between them: producers and consumers only know the topic, so you can add or remove listeners without touching the sender.

## Where the name comes from
The name is the two actions: *publish* (make a message public, as a publisher releases a book) and *subscribe* (sign up to receive it, as for a magazine).
The sources I opened do not document who first used the term, so its history is not given here.

## When prompting AI
Name the topic, the message shape, and each subscriber, and state whether delivery is guaranteed.
Ask the AI to keep the publisher free of imports from any subscriber.
