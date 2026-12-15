---
term: ACID
slug: acid
aliases: [ACID properties, ACID compliance]
fields: [backend-database, vibe-coding]
topics: [databases, reliability, concurrency]
level: intermediate
short_definition: Four guarantees—Atomicity, Consistency, Isolation, and Durability—that keep database transactions reliable despite crashes or concurrent users.
example_prompt: "Use an ACID transaction to post both sides of a payment to the PostgreSQL ledger. Reject withdrawals that would make the balance negative, and verify that two concurrent withdrawals cannot bypass that rule."
vague_phrases:
  - guarantees the database won't corrupt or lose my data
  - strict relational database reliability rules
  - safe even if the server crashes mid-write
ai_mistake: When choosing a datastore, an AI may suggest a fast NoSQL store or cache for financial or inventory writes without mentioning that it lacks full multi-record ACID guarantees.
related: [transaction, isolation-level, eventual-consistency, cap-theorem]
english_example: "We record both sides of each refund in one ACID transaction and check the balance before committing."
sources:
  - title: "Wikipedia: ACID"
    url: "https://en.wikipedia.org/wiki/ACID"
    supports: "definition of Atomicity, Consistency, Isolation, and Durability; coined by Andreas Reuter and Theo Härder in 1983 building on Jim Gray's earlier work"
status: reviewed
updated: 2026-12-15
---

## Explanation
ACID is a checklist of four promises a reliable database makes for every transaction:
- **Atomicity**: all steps succeed together, or none do.
- **Consistency**: every rule and constraint (like foreign keys or non-negative balances) stays valid before and after.
- **Isolation**: two transactions running at the same time do not scramble each other's intermediate work.
- **Durability**: once the database says "committed", the data survives power loss or crashes.
Think of a paper ledger with entries recorded in pairs, rules for valid totals, a way to coordinate clerks, and a permanent copy of each completed entry.

## Why it exists
A real database faces two constant threats: hardware crashes mid-write and hundreds of users editing the same tables at once.
Without all four guarantees working together, a system might keep half a write, let two users spend the same dollar simultaneously, or lose a confirmed order when a server reboots.
ACID gives developers a clear standard for when they can trust a database with critical state.

## Where the name comes from
Computer scientists Andreas Reuter and Theo Härder coined the acronym ACID in 1983.
They built on earlier work by Jim Gray, who had named atomicity, consistency, and durability when describing transactions, and added isolation to complete the four-letter acronym.

## When prompting AI
Ask the AI to identify the datastore's transaction guarantees and show how the code enforces the business rules for the operation.
Specify which property matters most to your bug—for example, stronger isolation for concurrent writes, or atomicity for multi-table updates.
