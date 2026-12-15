---
term: database
slug: database
aliases: [DB]
fields: [backend-database, vibe-coding]
topics: [data, storage]
level: beginner
short_definition: An organized system for storing, searching, and updating structured data so it survives restarts and serves many users safely.
example_prompt: "Store user profiles in the Postgres database using a new migration in db/migrations/, with a unique index on email and created_at timestamps."
vague_phrases:
  - place to save app data permanently
  - where users and orders are stored
  - long-term data storage for the backend
ai_mistake: For a quick prototype, an AI often stores records in an in-memory array or local JSON file, which loses data on restart and breaks under concurrent requests.
related: [schema, migration, transaction, storage, orm]
english_example: "We moved the session list out of memory and into the Postgres database so restarts stop logging everyone out."
sources:
  - title: "Wikipedia: Database"
    url: "https://en.wikipedia.org/wiki/Database"
    supports: "definition of a database as an organized collection of data stored and accessed electronically via a database management system"
status: reviewed
updated: 2026-12-15
---

## Explanation
A database is a dedicated system for storing and querying an application's data—such as users, orders, and messages—so it stays intact across restarts. Think of a well-indexed library catalog instead of a pile of loose sticky notes on a desk. Unlike variables in memory, a database lets many requests read and update records reliably at the same time.

## Why it exists
Plain files and in-memory variables break down as soon as an app restarts, grows large, or handles two users editing data at the same moment. A database solves persistence, fast lookup through indexes, and safe concurrent updates through transactions.

## Where the name comes from
"Database" combines "data" and "base" (a foundational store or headquarters). Wikipedia notes the term emerged in the 1960s as direct-access storage made shared, structured electronic records practical.

## When prompting AI
Name the exact database engine (such as PostgreSQL, SQLite, or MongoDB), whether you use an ORM or raw SQL, and ask for a migration file rather than manual table edits.
