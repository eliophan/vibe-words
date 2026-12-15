---
title: Safe database writes
slug: safe-database-writes
summary: How databases keep money, inventory, and bookings accurate when many users write at the exact same time.
level: intermediate
terms: [transaction, acid, isolation-level, pessimistic-locking, optimistic-locking, deadlock]
status: reviewed
updated: 2026-12-15
---

Concurrency bugs in databases are expensive because bad state stays saved on disk. This set builds the mental model step by step.
Begin with all-or-nothing units of work (transaction) and the four reliability guarantees behind them (ACID).
Next, see which results the database allows when transactions run at the same time.
Then compare the two main ways to stop conflicting writes: locking upfront (pessimistic locking) versus checking a version number at save time (optimistic locking).
End with deadlocks. Two transactions can each hold a lock the other needs, so neither can continue until one releases its lock.
