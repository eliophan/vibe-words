---
term: "cache invalidation"
slug: cache-invalidation
fields: ["backend-database", "frontend-ui", "deploy-ops", "ai-agents"]
topics: ["caches", "freshness"]
level: intermediate
short_definition: "Removing a cached copy or marking it so later requests cannot reuse it without checking whether it is current."
example_prompt: "Add cache invalidation for product details after PATCH /products/:id commits. Test that the next GET returns the new price."
vague_phrases:
  - "clear the old copy when the product changes"
  - "make updates show up in cached responses"
  - "it's some cache issue"
ai_mistake: "An AI may clear the cache before the database commit, letting a concurrent reader save the old value again."
related: ["caching", "cdn"]
sources:
  - title: "RFC 9111, HTTP Caching"
    url: "https://www.rfc-editor.org/rfc/rfc9111.html#section-4.4"
    supports: "Defines invalidation as removing a stored response or marking it as requiring validation."
  - title: "MDN, HTTP caching"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"
    supports: "How an HTTP cache stores and reuses a response, and the distinction between fresh and stale responses."
status: reviewed
updated: 2026-12-15
---

## Explanation
A value can change in the original store while an older copy stays in the cache. Invalidation stops the old copy from being served as current without a check. Think of pulling an outdated menu from the front counter after a price changes.

## Why it exists
The cache and the data it copies are separate stores. Updating one does not update the other, and a cached answer can stay wrong until it expires or gets checked. Invalidation gives the system a way to act when the change happens.

## Where the name comes from
A cache holds a reusable copy. To invalidate the copy is to withdraw permission to reuse it as-is. RFC 9111 uses the term for removing a stored response or marking it for validation. The naming history is not documented there.

## When prompting AI
Name the successful write that triggers invalidation and all cached keys affected by it. Say what the next read must return and whether brief staleness is acceptable.
