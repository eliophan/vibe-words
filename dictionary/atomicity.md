---
term: "atomicity"
slug: atomicity
aliases: ["transaction atomicity"]
fields: ["backend-database"]
topics: ["databases", "reliability"]
level: intermediate
short_definition: "The property that a group of changes takes effect as a whole or leaves none of its changes applied."
example_prompt: "Preserve atomicity in applyStoreCredit.ts. The balance update and ledger insert must both commit or both roll back. Test a failed ledger insert."
vague_phrases:
  - "make these writes succeed or fail together"
  - "don't leave only half the update saved"
ai_mistake: "An AI may save the balance before writing the ledger and leave the records inconsistent if the second write fails."
related: ["transaction", "acid"]
confused_with:
  - slug: transaction
    difference: Atomicity is the all-or-nothing property of an operation, while a transaction is the database mechanism that groups operations to provide it.
  - slug: atomic-commit
    difference: Atomicity is the database guarantee that a transaction's changes apply all together or not at all; an atomic commit is a habit of keeping each Git commit to one logical change.
sources:
  - title: "PostgreSQL, Transactions"
    url: "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    supports: "Explains a transaction's all-or-nothing behavior and what rollback does."
updated: 2026-12-15
---

## Explanation
Atomicity makes a group of changes count as one outcome. It is like a booking that confirms both legs of a required round trip together. In a database transaction, a failure can undo work that happened earlier in the group.

## Why it exists
Programs commonly make changes in more than one step, and any step can fail. If an earlier change stays applied after a later one fails, the stored state can contradict the rules of the application.

## Where the name comes from
Atomic describes a unit that is treated as indivisible. The PostgreSQL documentation calls an all-or-nothing transaction atomic.

## When prompting AI
Name the exact changes that must commit together and the boundary that provides the guarantee. Ask for a test where a later step fails and the earlier change is absent.
