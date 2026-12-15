---
title: Retrying safely
slug: retrying-safely
summary: How to repeat a request safely and avoid overloading a server.
level: intermediate
terms: [idempotent, exponential-backoff, race-condition]
status: reviewed
updated: 2026-12-15
---

When a reply goes missing, the first question is whether repeating the request can repeat its effect.
Start with idempotency. If a retry is safe, use exponential backoff to decide when to try again.
Finish with race conditions, which explain how overlapping attempts can defeat a duplicate check.
