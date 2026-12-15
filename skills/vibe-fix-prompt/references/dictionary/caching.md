---
term: "caching"
slug: caching
aliases: ["cache"]
fields: ["backend-database", "frontend-ui", "deploy-ops", "ai-agents"]
topics: ["caches", "performance"]
level: beginner
short_definition: "Saving a copy of data or a result so a later request can reuse it."
example_prompt: "Add caching for GET /products/:id with a 60-second lifetime. Confirm a second request for the same product skips the database."
vague_phrases:
  - "save this result so we can reuse it"
  - "stop fetching the same record every time"
ai_mistake: "An AI may store all requests under one key and return one product when the caller asked for another."
related: ["cache-invalidation", "cdn"]
sources:
  - title: "MDN, HTTP caching"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"
    supports: "How an HTTP cache stores and reuses a response, and the distinction between fresh and stale responses."
  - title: "Wiktionary, cache"
    url: "https://en.wiktionary.org/wiki/cache"
    supports: "Traces the English word to a French word for a hiding place for supplies."
status: reviewed
updated: 2026-12-15
---

## Explanation
A cache saves something you expect to need again. Keeping a recipe on the kitchen counter saves a trip to the bookshelf every time you cook it. You still need to know when to replace your copy.

## Why it exists
Fetching data over a network or recalculating a result costs time on every request. When inputs and results repeat, a correctly keyed copy can avoid that repeated work.

## Where the name comes from
English borrowed cache from French, where it could mean a hiding place for supplies. In HTTP, a cache keeps copies of responses for reuse. The sources do not document when computing adopted the term.

## When prompting AI
Specify what the cache stores, how to form the key, and how long a copy may be used. Include any user or locale fields that change the result.
