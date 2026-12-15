---
term: transaction
slug: transaction
aliases: [database transaction, atomic transaction]
fields: [backend-database, vibe-coding]
topics: [databases, reliability, concurrency]
level: beginner
short_definition: A group of database operations that succeeds completely or rolls back completely as one indivisible unit.
example_prompt: "Wrap the balance transfer in a single database transaction so debiting account A and crediting account B either both commit or both roll back on error."
vague_phrases:
  - make sure both database updates happen together or neither does
  - undo the first query if the second query fails
  - all-or-nothing database update
ai_mistake: Without being told to use a transaction, an AI runs related INSERT and UPDATE queries one by one, leaving half-finished, corrupted data if a query or network call fails midway.
related: [acid, isolation-level, idempotent, race-condition, atomicity]
confused_with:
  - slug: atomicity
    difference: A transaction is the database mechanism that groups operations into a unit of work, while atomicity is the all-or-nothing property that a transaction helps provide.
english_example: "Because both writes ran inside one transaction, the crash rolled everything back and no money disappeared."
sources:
  - title: "Wikipedia: Database transaction"
    url: "https://en.wikipedia.org/wiki/Database_transaction"
    supports: "definition of database transaction as a reliable unit of work for recovery and consistency"
  - title: "PostgreSQL Documentation: Transactions"
    url: "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    supports: "all-or-nothing bank transfer example with BEGIN, COMMIT, and ROLLBACK"
status: reviewed
updated: 2026-12-15
---

## Explanation
A transaction bundles several database reads and writes into one all-or-nothing package: either every step succeeds (`COMMIT`) or every change is undone (`ROLLBACK`).
This all-or-nothing rule is called **atomicity**.
Think of exchanging cash for a coffee at a counter: you do not hand over money unless you get the cup, and you do not walk away with the cup unless you pay.

## Why it exists
Real actions often require multiple database changes—for example, subtracting $50 from one account and adding $50 to another, or creating an order and reducing product stock.
Servers can crash, power can fail, or a constraint can reject the second write right after the first write finishes.
Without a transaction, the database is stuck halfway through the action with missing money or wrong inventory.

## Where the name comes from
In everyday English, a transaction is a deal or exchange. In a database, the word refers to a group of operations treated as one unit. The sources do not identify who first used it this way.

## Example
Begin a transaction. Debit account 1 and credit account 2. Check that each update affects exactly one row. Commit only after both checks succeed. Roll back if either update fails or finds no account.

## When prompting AI
Say "wrap these writes in a database transaction" and list every query that belongs inside it.
Warn the AI to keep slow external HTTP calls (like Stripe or email APIs) outside the transaction so database locks are not held open while waiting on the network.
