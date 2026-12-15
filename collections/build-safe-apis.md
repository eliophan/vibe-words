---
title: Build safe APIs
slug: build-safe-apis
summary: Words that make an API behave well when calls fail, repeat, or arrive in bulk.
level: intermediate
terms: [rest-api, idempotent, timeout, exponential-backoff, rate-limiting, pagination, error-handling]
path: { track: backend, step: 2 }
status: reviewed
updated: 2026-12-15
---

Start with a REST API. Idempotent makes repeated calls harmless, and a timeout stops a call from waiting forever.
Exponential backoff decides when to retry, and rate limiting protects you from too many calls. Pagination returns large lists in pieces, and error handling decides what the caller sees when things go wrong.
