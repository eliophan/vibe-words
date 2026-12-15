---
term: "connection pooling"
slug: connection-pooling
fields: ["backend-database", "deploy-ops", "ai-data-analysis"]
topics: ["connections", "databases", "capacity"]
level: intermediate
short_definition: "Maintaining a shared set of open connections that operations can borrow, use, and return."
example_prompt: "Use connection pooling in db.js with at most 10 PostgreSQL clients per process. Verify that a failed transaction returns its client to the pool."
vague_phrases:
  - "reuse connections instead of opening one for every query"
  - "keep the number of open database connections under control"
ai_mistake: "An AI may create a new pool on every request, multiplying the number of connections when traffic rises."
related: ["n-plus-one-query", "backpressure"]
sources:
  - title: "node-postgres documentation, Pooling"
    url: "https://node-postgres.com/features/pooling"
    supports: "Explains connection setup cost and a shared pool of reusable clients that callers borrow and return."
status: reviewed
updated: 2026-12-15
---

## Explanation
A connection pool works like a shared set of tools in a workshop. Borrow one for a job and put it back for the next person. When every connection is busy, another caller may need to wait.

## Why it exists
Setting up a connection requires work such as a network handshake and authentication. Opening one per operation repeats that cost, and too many active connections can exhaust the database's capacity. A pool gives callers reusable connections and a place to enforce a limit.

## Where the name comes from
A pool is a shared supply. In this case the supply is open connections, which callers check out and return. The naming history is not documented in the source.

## When prompting AI
Name the database driver, pool lifetime, maximum size per process, and wait timeout. For transactions, require one checked-out connection throughout and release after cleanup on both success and failure.
