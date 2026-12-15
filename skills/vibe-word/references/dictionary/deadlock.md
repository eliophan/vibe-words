---
term: deadlock
slug: deadlock
fields: [backend-database]
topics: [concurrency]
level: advanced
short_definition: A cycle of waiting that prevents the tasks in it from making progress.
example_prompt: "Our nightly job hangs. Check transferFunds() for a deadlock: two transactions may lock the same accounts in opposite order. Make every caller lock rows in the same order."
vague_phrases:
  - the app just freezes
  - the query hangs forever
  - it gets stuck and never finishes
ai_mistake: An AI often adds a timeout and a retry, which hides the freeze but keeps the lock-order bug that causes it.
confused_with:
  - slug: race-condition
    difference: "A deadlock blocks progress through a cycle of waiting. In a race condition, the outcome depends on timing or event order."
english_example: "Postgres killed one of the transactions to break the deadlock."
ipa: { value: "/ˈdɛdˌlɑːk/", verified: false }
sources:
  - title: "Wikipedia: Deadlock (computer science)"
    url: "https://en.wikipedia.org/wiki/Deadlock_(computer_science)"
    supports: "definition; the four Coffman conditions from a 1971 article"
  - title: "Wiktionary: deadlock"
    url: "https://en.wiktionary.org/wiki/deadlock"
    supports: "everyday meaning of deadlock as a standstill"
  - title: "PostgreSQL documentation: Deadlocks"
    url: "https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-DEADLOCKS"
    supports: "a database breaks a deadlock by aborting one transaction"
status: reviewed
updated: 2026-12-15
---

## Explanation
Two cars meet on a narrow bridge. Each waits for the other to back up. Neither moves.
In software, task A holds lock 1 and waits for lock 2, while task B holds lock 2 and waits for lock 1.
Neither task can continue on its own. A database can break the cycle by aborting one transaction.

## Why it exists
Programs use locks so two tasks do not change the same data at once.
Trouble starts when a task holds one lock and asks for another.
If two tasks ask for the same locks in opposite order, each ends up holding what the other needs.
With locks, deadlock requires four things: a resource only one task can use, tasks that hold resources while waiting, resources they cannot take from each other, and a cycle of waiting.
Taking all locks in a consistent order prevents that cycle.

## Where the name comes from
In everyday English, a deadlock is a standstill, like a negotiation where neither side will move.
In computing, the word describes a standstill caused by waiting.
Edward G. Coffman Jr., Michael Elphick, and Arie Shoshani described four conditions for a resource deadlock in a 1971 paper.

## When prompting AI
Say "deadlock" and, if you can, "lock ordering".
Paste the waiting tasks or the database error so the AI can see which locks are involved.
Ask it to remove the circular wait, not to add a timeout.
