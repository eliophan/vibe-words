---
term: "SQL"
slug: sql
aliases: ["Structured Query Language"]
fields: [backend-database, ai-data-analysis, vibe-coding]
topics: [databases, queries]
level: beginner
short_definition: "The standard declarative language used to query, insert, update, and define tables inside relational databases."
example_prompt: "Write parameterized SQL in src/db/orders.ts to return the top 20 customers by total spend over the last 30 days without string interpolation."
vague_phrases:
  - "database query code with SELECT, JOIN, and WHERE"
  - "the standard language for relational tables like Postgres and SQLite"
  - "pull filtered and grouped rows directly from the database"
ai_mistake: "An AI concatenates user input into a raw query string instead of using bound parameters, opening the query to SQL injection."
related: [sql-injection, orm, schema, migration, crud]
sources:
  - title: "MDN Web Docs: SQL"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/SQL"
    supports: "Structured Query Language is a descriptive computer language for updating, retrieving, and calculating data in table-based databases."
  - title: "Wikipedia: SQL"
    url: "https://en.wikipedia.org/wiki/SQL"
    supports: "Domain-specific language for relational databases; lets one command access many records without specifying index traversal; developed at IBM in the 1970s by Donald D. Chamberlin and Raymond F. Boyce (originally SEQUEL)."
updated: 2026-12-16
---

## Explanation
SQL is the standard language for creating tables and reading, filtering, joining, and updating rows in relational databases such as PostgreSQL, MySQL, and SQLite. Think of handing an archivist a precise question—"find all unpaid invoices from October grouped by customer"—instead of telling them which filing cabinet drawer and folder tab to open step by step. You declare what rows you want (`SELECT`, `WHERE`, `JOIN`, `GROUP BY`), and the database engine chooses the fastest index plan to fetch them.

## Why it exists
Before relational queries, applications navigated stored records file by file with low-level read/write loops, tying business code tightly to how bytes sat on disk. Pulling summary numbers or joining customers to orders took fragile imperative code. A declarative set-based language lets one statement operate across many records safely and consistently across databases.

## Where the name comes from
SQL stands for Structured Query Language. IBM researchers Donald Chamberlin and Raymond Boyce created its early 1970s predecessor under the name SEQUEL (Structured English Query Language), which is why many developers still pronounce SQL as either "S-Q-L" or "sequel".

## When prompting AI
Name your database dialect (PostgreSQL, SQLite, MySQL), specify whether to write raw SQL or use an ORM/query builder, and require parameterized placeholders (`$1`, `?`) for every user-supplied value. Ask the AI to inspect `EXPLAIN` plans or add indexes when queries scan large tables.
