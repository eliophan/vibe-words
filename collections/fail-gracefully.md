---
title: Fail gracefully
slug: fail-gracefully
summary: How a system keeps working, or fails cleanly, when part of it breaks.
level: intermediate
terms: [fail-fast, fallback, graceful-degradation, circuit-breaker, message-queue, caching, cache-invalidation]
path: { track: backend, step: 3 }
status: reviewed
updated: 2026-12-15
---

Fail fast stops early with a clear error. A fallback and graceful degradation keep the main job working when a part fails.
A circuit breaker stops calling a service that is down, and a message queue lets slow work wait. Caching saves repeated work, and cache invalidation is the hard part that keeps it correct.
