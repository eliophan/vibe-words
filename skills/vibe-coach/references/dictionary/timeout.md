---
term: timeout
slug: timeout
aliases: []
fields: [backend-database, deploy-ops, frontend-ui, vibe-coding]
topics: [reliability, networking]
level: beginner
short_definition: A limit on how long a program waits before giving up and taking an alternate path.
example_prompt: "Use AbortSignal.timeout(10_000) in src/clients/shipping.ts to bound each fetch and its response-body read. Map a timeout to the shipping-unavailable error."
vague_phrases:
  - don't wait forever when the API hangs
  - cancel the request if it takes too long
  - set a time limit on network calls
ai_mistake: An AI frequently writes `fetch(url)` or HTTP client calls with no timeout at all, so one hung downstream server can tie up every worker thread or connection until your whole app freezes.
related: [error-handling, fallback, circuit-breaker, exponential-backoff]
english_example: "Without a 5-second timeout on the PDF service, a single hung request held the checkout screen open forever."
sources:
  - title: "Wikipedia: Timeout (computing)"
    url: "https://en.wikipedia.org/wiki/Timeout_(computing)"
    supports: "definition of timeout as aborting a wait after a fixed period to protect limited resources"
  - title: "AWS Builders' Library: Timeouts, retries, and backoff with jitter"
    url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    supports: "why bounding wait times prevents resource exhaustion and cascading failures"
status: reviewed
updated: 2026-12-15
---

## Explanation
A timeout is a strict deadline placed on waiting—for an HTTP response, a database query, or a lock.
When the deadline passes, the caller can stop waiting and use its timeout path. The remote system may still finish the work.
Think of setting a 10-minute timer when waiting for a friend at a coffee shop: if they have not arrived when the timer rings, you stop waiting and move on with your day.

## Why it exists
A dependency can stop responding because it is overloaded, stuck, or unreachable. While each caller waits, it keeps resources such as connections or memory in use.
Without a timeout, every incoming user request piles up waiting for that silent server until your own app runs out of memory, sockets, or worker threads and crashes too.

## Where the name comes from
"Timeout" combines "time" and "out"—meaning the allotted time has run out.
In computing and telecommunications, it directly describes a timer expiring while waiting for an expected event. Its exact first coiner in computing is not documented in the sources above.

## Example
```ts
const response = await fetch('https://api.example.com/rates', {
  signal: AbortSignal.timeout(5_000), // abort after 5 seconds
});
```

## When prompting AI
Always specify concrete timeout numbers in milliseconds or seconds (for example, 3s connect timeout, 10s request timeout) whenever the AI writes HTTP calls, database queries, or queue jobs.
Remind the AI to distinguish between a timeout (where the remote server may have still processed the request!) and a clear rejection, especially before retrying.
