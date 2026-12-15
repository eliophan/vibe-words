---
term: "Unix timestamp"
slug: unix-timestamp
aliases: ["Unix time", "epoch time"]
fields: [backend-database, frontend-ui, ai-data-analysis, vibe-coding]
topics: [time, data-formats]
level: beginner
short_definition: "An integer count of non-leap seconds elapsed since midnight UTC on January 1, 1970."
example_prompt: "Convert expiresAt in src/auth/jwt.ts from a seconds-based Unix timestamp to milliseconds before comparing against Date.now()."
vague_phrases:
  - "seconds since 1970 stored as a big number"
  - "numeric epoch date value like 1765857600"
  - "timezone-free integer time in JWT exp or logs"
ai_mistake: "An AI mixes up 10-digit seconds and 13-digit milliseconds (Date.now()), placing expiration dates back in 1970 or centuries in the future."
related: [jwt, ttl, audit-log]
confused_with:
  - slug: iso-8601
    difference: "A Unix timestamp stores time as a single count of seconds (or subseconds) since 1970-01-01 UTC; ISO 8601 writes dates and times as human-readable calendar strings like `2026-12-16T04:00:00Z`."
sources:
  - title: "Wikipedia: Unix time"
    url: "https://en.wikipedia.org/wiki/Unix_time"
    supports: "Measures time as non-leap seconds elapsed since 00:00:00 UTC on 1 January 1970 (the Unix epoch), encoded as a signed integer (or stored in subseconds in modern systems); originated on Unix."
updated: 2026-12-16
---

## Explanation
A Unix timestamp records a moment in time as a single signed integer: the number of non-leap seconds since `00:00:00 UTC` on Thursday, January 1, 1970. Think of a stopwatch started at midnight UTC on January 1, 1970, and never paused or shifted for time zones or daylight saving time: two servers in Tokyo and New York read the exact same integer at the same instant. Modern languages such as JavaScript (`Date.now()`) often use milliseconds since that same epoch rather than seconds.

## Why it exists
Calendar strings depend on month/day order, localized month names, daylight saving jumps, and time zones, making sorting and duration math error-prone. Storing a plain integer anchored to one UTC starting point makes comparing two instants or adding 3,600 seconds trivial across systems.

## Where the name comes from
Named after the Unix operating system, where system clocks adopted `1970-01-01T00:00:00Z` as time zero—known as the Unix epoch.

## When prompting AI
State explicitly whether values are in seconds (10 digits, used in JWT `exp`/`iat` claims and Stripe APIs) or milliseconds (13 digits, used in JavaScript `Date.now()`), and ask for a clear variable suffix like `ExpiresAtSec` or `createdAtMs`.
