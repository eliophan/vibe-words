---
term: "rate limiting"
slug: rate-limiting
aliases: ["rate limit"]
fields: ["backend-database", "security", "deploy-ops", "ai-agents"]
topics: ["api-design", "traffic", "capacity"]
level: intermediate
short_definition: "Restricting how many operations a caller or group can perform in a given amount of time."
example_prompt: "Add rate limiting to POST /search at 60 requests per minute per API key. Return HTTP 429 and Retry-After when a key exceeds that limit."
vague_phrases:
  - "cap requests from each client"
  - "stop one caller from flooding the endpoint"
ai_mistake: "An AI may use one counter for every caller, so one busy client can exhaust the allowance for everyone."
related: ["backpressure", "throttle-events", "exponential-backoff", "idempotent"]
sources:
  - title: "RFC 6585, Additional HTTP Status Codes"
    url: "https://www.rfc-editor.org/rfc/rfc6585.html#section-4"
    supports: "Defines HTTP 429 as rate limiting, explains the request count per time period, and describes Retry-After."
status: reviewed
updated: 2026-12-15
---

## Explanation
A rate limit sets a rule such as 60 requests per minute for each key. The server counts requests and enforces the rule, like a venue admitting a fixed number of people each minute.

## Why it exists
Clients can send more requests than a shared service can handle fairly. Since a caller may have no view of how much capacity other callers need, the service must enforce an allowance at a boundary it controls.

## Where the name comes from
Rate means a count per unit of time, and limiting means putting a bound on it. RFC 6585 calls too many requests in a given time period rate limiting. The naming history is not documented in the source.

## When prompting AI
Give the limit, time window, and identity to count against. For clients handling 429, specify when a retry may occur and which operations are safe to retry.
