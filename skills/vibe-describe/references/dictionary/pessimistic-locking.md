---
term: pessimistic locking
slug: pessimistic-locking
aliases: [pessimistic concurrency control]
fields: [backend-database, vibe-coding]
topics: [databases, concurrency]
level: intermediate
short_definition: A strategy that takes a lock before doing work that could conflict with another transaction.
example_prompt: "Use pessimistic locking (SELECT ... FOR UPDATE) inside a PostgreSQL transaction when reserving the last concert ticket so concurrent requests wait their turn."
vague_phrases:
  - lock the row while I update the balance
  - block other requests from touching this record until I finish
  - make concurrent updates wait in line on the same row
ai_mistake: When adding pessimistic locking, an AI may lock rows in inconsistent orders across endpoints, which causes deadlocks under load, or forget to wrap SELECT FOR UPDATE inside a transaction.
related: [transaction, isolation-level, deadlock, race-condition]
confused_with:
  - slug: optimistic-locking
    difference: Pessimistic locking takes a lock before doing work that could conflict, while optimistic locking checks for conflicts when saving.
english_example: "Because hundreds of buyers hit the same flash-sale item at once, we switched to pessimistic locking with SELECT FOR UPDATE."
sources:
  - title: "Martin Fowler: Pessimistic Offline Lock"
    url: "https://martinfowler.com/eaaCatalog/pessimisticOfflineLock.html"
    supports: "definition of pessimistic locking as allowing only one transaction at a time to access data to prevent conflicts"
  - title: "PostgreSQL Documentation: Explicit Locking"
    url: "https://www.postgresql.org/docs/current/explicit-locking.html"
    supports: "row-level locks such as SELECT ... FOR UPDATE inside database transactions"
status: reviewed
updated: 2026-12-15
---

## Explanation
Pessimistic locking reserves access before a conflict can happen. In PostgreSQL, `SELECT ... FOR UPDATE` locks selected rows against competing updates and row locks. Ordinary reads can still run.
Think of locking a bathroom door when you walk in: nobody else can enter until you unlock it and walk out.

## Why it exists
When many requests fight over the exact same hot row—like the last item in a flash sale or a shared wallet balance—optimistic locking causes constant conflict errors and wasted retries.
Competing updates wait for the lock, may fail if configured to avoid waiting, or can fail under stricter isolation.
The trade-off is lower concurrency and the risk of deadlocks if two transactions lock multiple rows in opposite orders.

## Where the name comes from
"Pessimistic" means expecting trouble—assuming another writer will collide with you unless you block them first—paired with "locking" for reserving exclusive access to data.
The exact first coiner of the phrase is not documented in the sources above.

## Example
```sql
BEGIN;
-- Locks row id = 99 until COMMIT or ROLLBACK
SELECT stock FROM inventory WHERE id = 99 FOR UPDATE;
UPDATE inventory SET stock = stock - 1 WHERE id = 99 AND stock > 0;
-- Zero rows updated means no item was reserved.
COMMIT;
```

## When prompting AI
Ask for "pessimistic locking with `SELECT ... FOR UPDATE`" inside a short transaction, and state whether waiting requests should block, fail immediately (`NOWAIT`), or skip locked rows (`SKIP LOCKED` for job queues).
If locking multiple rows (like two bank accounts), tell the AI to always lock them in a fixed order (such as ascending ID) to prevent deadlocks.
