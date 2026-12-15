---
term: replication
slug: replication
aliases: [database replication, data replication]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [databases, distributed-systems, reliability]
level: intermediate
short_definition: Keeping copies of the same data on multiple systems so another copy can serve requests or help recover from a failure.
example_prompt: "Configure PostgreSQL replication for our app. Explain whether commits should wait for the standby to write changes to its operating system, flush them to durable storage, or apply them so queries can see them. Send writes and read-after-write queries to the primary. Send analytics reads that can use stale data to the replica."
vague_phrases:
  - keep backup copies of the database running live
  - send read queries to a second copy of the database
  - copy data automatically across multiple servers
ai_mistake: When adding read replicas, an AI often routes every SELECT to a replica, causing read-after-write bugs where a user saves a profile and immediately sees older data before the replica applies the change.
related: [failover, eventual-consistency, cap-theorem]
confused_with:
  - slug: sharding
    difference: "Replication keeps copies of the same data on multiple systems, while sharding splits data into different subsets across systems."
english_example: "With streaming replication enabled, the standby database receives changes continuously from the primary."
sources:
  - title: "Wikipedia: Replication (computing)"
    url: "https://en.wikipedia.org/wiki/Replication_(computing)"
    supports: "definition of replication as maintaining copies of data across redundant components for availability and fault tolerance"
  - title: "PostgreSQL Documentation: High Availability, Load Balancing, and Replication"
    url: "https://www.postgresql.org/docs/current/high-availability.html"
    supports: "replication setups including primary-standby and read scaling"
  - title: "PostgreSQL Documentation: Synchronous Replication"
    url: "https://www.postgresql.org/docs/current/warm-standby.html#SYNCHRONOUS-REPLICATION"
    supports: "Commit latency and the difference between writing to the standby operating system, flushing to durable storage, and replaying changes so queries can see them."
status: reviewed
updated: 2026-12-15
---

## Explanation
Replication shares changes among copies of the same data. In a primary-standby setup, a primary sends changes to replicas. A standby can take over after a failure, and some replicas also serve reads.
Think of keeping live copies of an office ledger in two buildings: if one building loses power, the other still has the records, and clerks in both buildings can look up entries.

## Why it exists
When one server holds the only live copy, a server failure can interrupt all access.
Extra copies give the system other places to read from or recover service.
Changes take time to reach and become visible on each copy. If writes wait for replicas to confirm changes, that wait can add latency.

## Where the name comes from
To replicate means to make a copy. In computing, replication keeps copies of data or services in sync. The cited sources do not establish when database engineers adopted the term.

## When prompting AI
Name the replication setup and what a replica must confirm before a write succeeds.
Specify which queries can read stale data and which need to see recent writes.
