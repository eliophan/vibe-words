---
term: failover
slug: failover
aliases: []
fields: [deploy-ops, backend-database]
topics: [reliability, high-availability, databases]
level: intermediate
short_definition: Moving work to a standby server, component, or network path when the active one fails.
example_prompt: "Write a PostgreSQL client configuration in src/db.ts that reconnects cleanly after a primary database failover and retries read-only queries with exponential backoff."
vague_phrases:
  - automatically switch to the backup server when the main one crashes
  - promote the replica when the primary goes down
  - keep the site running if one server dies
ai_mistake: When generating database or client code, an AI often caches a single resolved IP or keeps broken connections in a pool, so the app stays stuck even after the database completes failover to a new primary.
related: [replication, exponential-backoff, graceful-degradation, timeout]
english_example: "The primary database crashed at 3 a.m., and automatic failover promoted the standby in 18 seconds."
sources:
  - title: "Wikipedia: Failover"
    url: "https://en.wikipedia.org/wiki/Failover"
    supports: "Switching to a standby after a failure, and documented use in a 1962 NASA report."
  - title: "PostgreSQL Documentation: Failover"
    url: "https://www.postgresql.org/docs/current/warm-standby-failover.html"
    supports: "promoting a standby server when the primary database server fails"
status: reviewed
updated: 2026-12-15
---

## Explanation
Failover transfers work from a failed component to a standby. It can be automated. A planned move for maintenance is often called a switchover.
Think of a hospital's backup generator: the instant grid power cuts out, the transfer switch flips to the generator automatically so operating room lights stay on.

## Why it exists
Waiting for an engineer to wake up, diagnose a dead server, and manually point traffic to a backup turns a hardware glitch into a long outage.
Automatic detection and promotion can shorten the outage.
To work safely, the system must also avoid "split-brain" where both the old and new primary think they are in charge.

## Where the name comes from
"Failover" joins "fail" and "over"—switching *over* to a backup when the active component *fails*.
According to Wikipedia, the term appeared as early as a 1962 declassified NASA report.

## When prompting AI
Ask how your app's connection pools, DNS caching, and in-flight requests will behave during a database or region failover, not just how to configure the infrastructure.
Specify your target recovery time (for example, under 30 seconds) and whether brief read-only mode is acceptable while promoting a replica.
