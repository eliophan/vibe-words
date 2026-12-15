---
term: optimistic locking
slug: optimistic-locking
aliases: [optimistic concurrency control, OCC]
fields: [backend-database, vibe-coding]
topics: [databases, concurrency]
level: intermediate
short_definition: A strategy that allows work to proceed and checks for conflicting changes when saving.
example_prompt: "Add optimistic locking to the documents table using an integer version column: update only WHERE id = $1 AND version = $2, increment version, and return HTTP 409 if zero rows changed."
vague_phrases:
  - stop two users from overwriting each other's edits without locking the table
  - check if the record changed before saving my update
  - use a version number to catch edit conflicts
ai_mistake: When asked to prevent lost updates, an AI often reads the current row and checks the version in JavaScript instead of in the SQL WHERE clause, leaving a race window between read and write.
related: [transaction, isolation-level, race-condition]
confused_with:
  - slug: pessimistic-locking
    difference: Optimistic locking checks for conflicts when saving, while pessimistic locking takes a lock before doing work that could conflict.
english_example: "We used optimistic locking with a version column so two admins editing the same product cannot silently overwrite each other."
sources:
  - title: "Martin Fowler: Optimistic Offline Lock"
    url: "https://martinfowler.com/eaaCatalog/optimisticOfflineLock.html"
    supports: "Detecting conflicts before commit to prevent lost updates, with validation and updates in one system transaction."
status: reviewed
updated: 2026-12-15
---

## Explanation
Optimistic locking assumes conflicts are rare, so it does not lock a row while someone is reading or editing it.
Instead, each row carries a `version` number (or timestamp). When saving, the `UPDATE` checks that the version is still the same as when you read it; if someone else saved first, the update touches zero rows and fails so you can reload or retry.
Think of a wiki page that lets two people edit at once, then warns the second person to save: "Someone edited this page while you were typing."

## Why it exists
Web requests are stateless and users may spend minutes editing a form before clicking Save.
Holding a database lock open while a human types would freeze other users and tie up database connections.
Optimistic locking prevents silent "lost updates" (where the second save wipes out the first) without holding locks across slow user think time.

## Where the name comes from
"Optimistic" means expecting the best—here, assuming nobody else will edit the same row at the exact same moment—and "locking" refers to protecting shared data from conflicting writes.
The exact first coiner of the phrase is not documented in the sources above.

## Example
```sql
-- Succeeds only if nobody incremented version since we read version = 3
UPDATE products
SET price_cents = 1999, version = version + 1
WHERE id = 42 AND version = 3;
-- If affected row count is 0, return 409 Conflict
```

## When prompting AI
Ask for "optimistic locking with an integer `version` column checked inside the `UPDATE ... WHERE` clause", not a separate `SELECT` check in application code.
On conflict, return HTTP 409 or reread the current record and recompute a background change before retrying.
