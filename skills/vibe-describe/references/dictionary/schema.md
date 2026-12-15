---
term: schema
slug: schema
aliases: [database schema, data schema]
fields: [backend-database, vibe-coding]
topics: [databases, data-modeling]
level: beginner
short_definition: The formal blueprint that defines a database's tables, columns, data types, and rules.
example_prompt: "Design the PostgreSQL schema for an invoice app with tables for users, invoices, and line items, including NOT NULL and foreign key constraints."
vague_phrases:
  - how the database tables are laid out
  - the structure of my data
  - what columns each table has
ai_mistake: Without a clear schema, an AI guesses column names and types inconsistently across queries, causing runtime errors or silent data corruption.
related: [primary-key, foreign-key, migration, orm]
english_example: "Every pull request that changes the database schema must include a migration file."
sources:
  - title: "Wikipedia: Database schema"
    url: "https://en.wikipedia.org/wiki/Database_schema"
    supports: "definition of database schema as a blueprint of tables and integrity constraints"
  - title: "PostgreSQL Documentation: Schemas"
    url: "https://www.postgresql.org/docs/current/ddl-schemas.html"
    supports: "how PostgreSQL organizes tables and objects inside schemas"
  - title: "Wiktionary: schema"
    url: "https://en.wiktionary.org/wiki/schema"
    supports: "origin from the Greek word for form or plan"
status: reviewed
updated: 2026-12-15
---

## Explanation
A schema is the blueprint of a database. It lists every table, every column name, the type of data each column holds (such as text, number, or date), and the rules the data must follow.
Think of it like a printed paper form with labeled boxes: one box only accepts a date, another only accepts a number, and required boxes cannot be left blank.

## Why it exists
When many parts of an app read and write the same data, everyone must agree on its exact shape.
Without a shared blueprint, one service might store a price as `"$10"` while another expects `1000` cents, and bugs spread quietly through stored records.
A schema enforces structure at the database boundary so bad or mismatched data is rejected before it is saved.

## Where the name comes from
"Schema" comes from a Greek word meaning "form", "shape", or "plan".
Database designers adopted it to describe the formal plan of how data is organized, though the exact person who first used it for databases is not documented in the sources above.

## Example
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## When prompting AI
Include your actual schema (SQL `CREATE TABLE` statements or ORM model file) in the prompt whenever you ask for queries or API endpoints.
State which database you use (for example, PostgreSQL or SQLite) and name any rules like uniqueness, required fields, or default values.
