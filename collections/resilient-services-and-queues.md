---
title: Resilient services and queues
slug: resilient-services-and-queues
summary: Patterns that stop one failing dependency or poison background job from taking down an entire distributed backend.
level: intermediate
terms: [timeout, circuit-breaker, bulkhead, at-least-once-delivery, idempotent, dead-letter-queue]
status: reviewed
updated: 2026-12-15
---

When services call each other over networks and queues, a single slow API or broken job can cascade across the whole system.
Start by capping how long any single call may wait (timeout), then trip calls off automatically when a dependency stays unhealthy (circuit breaker).
Separate resource pools so a troubled feature cannot starve healthy traffic (bulkhead).
In asynchronous queues, expect duplicate deliveries (at-least-once delivery), make workers safe to run twice (idempotent), and quarantine repeatedly failing jobs so healthy work keeps moving (dead letter queue).
