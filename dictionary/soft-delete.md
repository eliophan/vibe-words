---
term: soft delete
slug: soft-delete
aliases: [logical delete]
fields: [backend-database, vibe-coding]
topics: [databases, data-modeling]
level: beginner
short_definition: Marking a database record as removed with a flag or timestamp instead of erasing the row from the table.
example_prompt: "Add soft delete to the PostgreSQL projects table using deleted_at. Hide deleted projects from normal reads, keep them visible in the admin archive, and enforce unique project names per owner among active projects."
vague_phrases:
  - hide deleted rows instead of actually removing them
  - let users undo a delete later
  - keep deleted records in the database for audit
  - "archive it instead of deleting"
  - "let users restore it"
ai_mistake: When adding soft delete, an AI often adds a deleted_at column to the delete endpoint but forgets to filter it out in other queries or adjust unique constraints on columns like email.
related: [schema, foreign-key, database-index]
english_example: "Because we use soft delete, support can restore an accidentally removed project in one click."
sources:
  - title: "Brandur Leach: Soft Deletion Probably Isn't Worth It"
    url: "https://brandur.org/soft-deletion"
    supports: "definition of soft deletion using a deleted_at timestamp and its trade-offs with queries and constraints"
status: reviewed
updated: 2026-12-15
---

## Explanation
Soft delete means marking a row as deleted—usually by setting a `deleted_at` timestamp or `is_deleted = true`—instead of running a SQL `DELETE` that erases it.
Your app then hides marked rows from normal views while keeping the data in the table.
Think of moving a file to the computer's Trash bin instead of shredding it: it looks gone, yet you can still inspect or restore it later.

## Why it exists
In real apps, users click "Delete" by mistake, billing or legal rules require keeping historical records, and foreign keys break if a referenced parent row vanishes.
Hard-deleting a row removes that evidence forever.
Keeping the row supports history and restoration, but each view and uniqueness rule needs to account for deleted rows.

## Where the name comes from
Soft describes marking the row as deleted while keeping its data. The source does not document who first used the phrase.

## Example
```sql
-- Mark as deleted instead of running DELETE FROM projects WHERE id = $1
UPDATE projects SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL;

-- Normal reads must filter out soft-deleted rows
SELECT * FROM projects WHERE owner_id = $1 AND deleted_at IS NULL;
```

## When prompting AI
Say "soft delete" and specify the column name (`deleted_at` timestamp is usually better than a boolean because it records when it happened).
List the reads that should hide deleted rows and which identifiers may be reused. In PostgreSQL, use a partial unique index with `WHERE deleted_at IS NULL` when uniqueness applies only to active rows.
