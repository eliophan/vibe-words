---
term: sharding
slug: sharding
aliases: [database sharding]
fields: [backend-database, deploy-ops]
topics: [databases, distributed-systems, scaling]
level: advanced
short_definition: Splitting a large database's rows across multiple independent servers so each server holds and handles only a slice of the data.
example_prompt: "Use database sharding to distribute our events table across four shards using tenant_id. Show how requests find the right shard, how cross-tenant reports run, and how we can move a tenant to another shard."
vague_phrases:
  - split one huge database across multiple servers
  - divide users into separate database instances by region or id
  - scale writes past what one database machine can handle
ai_mistake: An AI often recommends sharding far too early for a medium-sized database, ignoring that joins, transactions, and migrations become much harder once data lives on separate servers.
related: [database-index, cap-theorem, eventual-consistency]
confused_with:
  - slug: replication
    difference: "Sharding splits data into different subsets across systems, while replication keeps copies of the same data on multiple systems."
english_example: "Before jumping to sharding, we fixed our missing indexes and scaled up the single PostgreSQL server."
sources:
  - title: "Wikipedia: Shard (database architecture)"
    url: "https://en.wikipedia.org/wiki/Shard_(database_architecture)"
    supports: "Horizontal database partitions and the documented use of 'shard' in Ultima Online."
  - title: "Microsoft Learn: Sharding pattern"
    url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding"
    supports: "how sharding divides a data store into horizontal partitions to improve scalability"
status: reviewed
updated: 2026-12-15
---

## Explanation
Sharding splits a single logical database horizontally into smaller pieces called shards, and stores each shard on a different database server.
A shard key—such as `user_id` or `tenant_id`—decides which server owns each row, so writes and storage are shared across many machines instead of one.
Think of splitting a giant library by last name across four buildings: A–F in building 1, G–L in building 2, and so on, so no single building runs out of shelves or desk clerks.

## Why it exists
In a single-primary database, adding read replicas leaves all writes on one primary. That server has limits on storage and write throughput.
Sharding breaks past single-machine limits by giving each slice of users its own independent primary database.
The cost is high complexity: joins across shards, multi-shard transactions, and moving data when one shard gets too hot ("hot spots") are all hard to build and operate.

## Where the name comes from
A shard is a broken piece of glass or pottery. In a database, a shard is a piece of the data. The 1997 online game *Ultima Online* also called separate copies of its world shards. The sources do not establish when that usage entered database engineering.

## When prompting AI
Before asking an AI to design sharding, ask it to evaluate simpler alternatives first (indexes, table partitioning on one server, read replicas, or larger hardware).
If you truly need sharding, name your shard key, your most common queries, and whether you ever need cross-shard joins or transactions.
