---
term: migration
slug: migration
sense: databases
aliases: [database migration, schema migration]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [databases, deployment]
level: beginner
short_definition: A recorded change that moves a database schema or its stored data from one version to the next.
example_prompt: "Write a PostgreSQL migration that adds a nullable phone column to users. Set a 2-second lock timeout for the schema change and backfill from user_profiles.phone in batches of 1,000. Leave missing values null."
vague_phrases:
  - update the live database tables safely
  - script to add a new column in production
  - keep everyone's database structure in sync
ai_mistake: When asked to "add a column to the table", an AI often edits the model file without creating a migration, or writes a destructive change that locks or wipes production data.
related: [schema, orm, seed-data, database-index]
english_example: "Run the pending migrations before starting the new version of the API server."
sources:
  - title: "Wikipedia: Schema migration"
    url: "https://en.wikipedia.org/wiki/Schema_migration"
    supports: "Schema changes applied in sequence, with reversal where supported."
  - title: "Ruby on Rails Guides: Active Record Migrations"
    url: "https://guides.rubyonrails.org/active_record_migrations.html"
    supports: "how migration files evolve a schema over time"
  - title: "Prisma Documentation: Prisma Migrate overview"
    url: "https://www.prisma.io/docs/orm/prisma-migrate/understanding-prisma-migrate/overview"
    supports: "migration history and automated schema updates"
status: reviewed
updated: 2026-12-15
---

## Explanation
A migration moves a database forward one step, such as adding a column, creating an index, or transforming existing data.
A migration tool tracks which scripts have already run on each database so every teammate, staging server, and production server reaches the exact same structure.
Think of it like numbered recipe steps: if you already finished steps 1 through 4, you only run step 5 next.

## Why it exists
Changing a production database by hand with one-off SQL commands does not scale: teammates forget to run the change locally, staging drifts from production, and nobody remembers how to undo a mistake.
Because live databases hold real user data, you cannot drop and rebuild them on every deploy.
Migrations turn structural changes into repeatable, reviewable code that moves existing data forward safely.

## Where the name comes from
"Migration" is the everyday word for moving from one place or state to another.
In databases, it describes moving a schema (and sometimes its data) from one version to the next. The exact person who coined the term for schema scripts is not documented in the sources above.

## Example
```sql
-- 20261215_01_add_phone_to_users.sql
ALTER TABLE users ADD COLUMN phone TEXT;
```

## When prompting AI
Ask for a migration file rather than manual SQL edits, and name your migration tool (such as Prisma, Drizzle, Alembic, or Rails).
If the table is already in production, tell the AI to make the migration backward-compatible and avoid long table locks.
