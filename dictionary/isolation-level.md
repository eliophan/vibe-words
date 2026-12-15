---
term: isolation level
slug: isolation-level
aliases: [transaction isolation, transaction isolation level]
fields: [backend-database, vibe-coding]
topics: [databases, concurrency]
level: intermediate
short_definition: A setting that controls which effects concurrent database transactions can observe and which outcomes the database allows.
example_prompt: "Run the seat-booking transaction at SERIALIZABLE isolation level in PostgreSQL, and retry on serialization failure (SQLSTATE 40001)."
vague_phrases:
  - two transactions are seeing each other's half-finished changes
  - prevent double booking when two users submit at the same time
  - make database reads consistent during a transaction
ai_mistake: An AI assumes a normal database transaction prevents all concurrency bugs, overlooking that PostgreSQL's default READ COMMITTED level still allows race conditions between a SELECT and an UPDATE.
related: [transaction, acid, optimistic-locking, pessimistic-locking, race-condition]
english_example: "Raising the isolation level from Read Committed to Serializable stopped two concurrent withdrawals from overdrafting the account."
sources:
  - title: "Wikipedia: Isolation (database systems)"
    url: "https://en.wikipedia.org/wiki/Isolation_(database_systems)"
    supports: "definition of isolation levels and trade-off between concurrency anomalies and performance"
  - title: "PostgreSQL Documentation: Transaction Isolation"
    url: "https://www.postgresql.org/docs/current/transaction-iso.html"
    supports: "standard SQL isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable) and anomalies"
status: reviewed
updated: 2026-12-15
---

## Explanation
An isolation level controls what transactions can see and which results are possible when they overlap.
SQL defines four main levels, from loosest to strictest: `READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, and `SERIALIZABLE`.
Think of a shared document. A loose rule lets you see someone's draft. A strict rule accepts edits only when the result could have come from people editing one at a time.

## Why it exists
Full isolation—making every transaction run as if it were the only one on the server—is safest, but it slows down throughput and causes more retries or waiting.
Lower levels run faster, yet they allow subtle concurrency bugs such as reading a row twice in one transaction and getting two different answers.
Databases expose isolation levels so you can choose fast defaults for ordinary reads and strict protection for critical writes like payments or bookings.

## Where the name comes from
"Isolation" is the "I" in ACID—keeping concurrent transactions separated from one another—and "level" refers to the stepped scale from weak to strict separation.
The exact first coiner of the phrase is not documented in the sources above.

## Example
```sql
BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;
SELECT balance FROM accounts WHERE id = 1;
-- A conflicting concurrent change can raise SQLSTATE 40001 here or at COMMIT.
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;
```

## When prompting AI
Name the exact isolation level you want (`READ COMMITTED`, `REPEATABLE READ`, or `SERIALIZABLE`) and your database engine.
On SQLSTATE `40001`, roll back and retry the entire transaction, including its reads.
