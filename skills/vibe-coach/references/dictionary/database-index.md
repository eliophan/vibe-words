---
term: index
slug: database-index
sense: databases
aliases: [database index, DB index]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [databases, performance]
level: beginner
short_definition: A data structure that helps a database find rows or return them in order without reading every row.
example_prompt: "Add a composite database index on orders(user_id, created_at DESC) so fetching a user's recent orders does not scan the entire table."
vague_phrases:
  - make this SQL query faster
  - the table is slow when searching by email
  - speed up database lookups
ai_mistake: Asked to "optimize slow queries", an AI may add indexes to every column, which slows down inserts and updates and wastes disk space.
related: [primary-key, foreign-key, join, migration]
english_example: "Adding an index on the email column cut login query time from 800ms to 2ms."
sources:
  - title: "Wikipedia: Database index"
    url: "https://en.wikipedia.org/wiki/Database_index"
    supports: "definition of database index as a data structure speeding up retrieval at the cost of extra writes and storage"
  - title: "PostgreSQL Documentation: Indexes Introduction"
    url: "https://www.postgresql.org/docs/current/indexes-intro.html"
    supports: "how database indexes avoid sequential table scans"
status: reviewed
updated: 2026-12-15
---

## Explanation
A database builds an index from one or more table columns or expressions. For a suitable query, it can use the index to find matching rows quickly.
Think of the index at the back of a textbook: instead of flipping through 500 pages to find "photosynthesis", you look up the word alphabetically and jump straight to page 214.

## Why it exists
Reading every row works fine for 100 rows, but becomes painfully slow when a table grows to millions of rows.
Indexes take space and add work when rows change. Add them for queries that benefit from them.

## Where the name comes from
PostgreSQL compares a database index to a book index. Both help a reader or a program find information without reading everything in order. The sources do not document the first database use of the word.

## Example
```sql
-- Speeds up: SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC;
CREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);
```

## When prompting AI
Share the slow query and your table size, then ask the AI to suggest a targeted index and explain its column order.
Remind it to check the query plan (`EXPLAIN ANALYZE`) and to avoid adding redundant indexes on low-value columns.
