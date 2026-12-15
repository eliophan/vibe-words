---
title: Scaling databases across machines
slug: scaling-databases-across-machines
summary: What changes when one database server is no longer enough and data has to live across multiple machines.
level: intermediate
terms: [replication, failover, sharding, eventual-consistency, cap-theorem]
status: reviewed
updated: 2026-12-15
---

Start with replication. Extra live copies can serve reads and help recover from server failure. Next, learn how failover moves work to a standby. When one machine can no longer handle the data or write load, sharding splits rows across machines. Finish with eventual consistency, which explains how copies can catch up, and the CAP theorem, which explains what a system can promise during a network split.
