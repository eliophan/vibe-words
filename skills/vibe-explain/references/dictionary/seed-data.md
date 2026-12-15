---
term: seed data
slug: seed-data
aliases: [database seed data]
fields: [backend-database, testing-debugging, vibe-coding]
topics: [databases, testing]
level: beginner
short_definition: Initial sample or reference records loaded into a fresh database so the app can run or be tested right away.
example_prompt: "Write an idempotent seed data script in prisma/seed.ts that inserts 3 default roles, 2 test users, and 5 sample products without duplicating rows on reruns."
vague_phrases:
  - populate the empty database with sample rows
  - initial fake data for local development
  - default records the app needs to start
ai_mistake: When asked to write a seed script, an AI often uses plain INSERT statements that crash or create duplicate records the second time you run the script.
related: [migration, schema, idempotent]
english_example: "After running the migrations, run the seed data script so your local database has an admin account."
sources:
  - title: "Prisma Documentation: Seeding"
    url: "https://www.prisma.io/docs/orm/prisma-migrate/workflows/seeding"
    supports: "definition and workflow of database seeding for initial and test data"
status: reviewed
updated: 2026-12-15
---

## Explanation
Seed data is the starting set of rows you insert into a freshly created database, such as default user roles, country codes, or sample products for local development and automated tests.
A seed script automates loading these rows so every developer starts with a working app instead of empty screens.
Think of planting seeds in an empty garden bed so something grows before guests arrive.

## Why it exists
A brand-new database can have all the right tables and still have no records for the app to use.
Without starting records, login screens have no admin account, dropdowns have no categories, and every developer wastes time typing fake data by hand—and ends up testing against different shapes of data.
Seed data gives every local setup, preview environment, and test suite a predictable baseline.

## Where the name comes from
A seed is a starting point for growth. Seed data gives the app a starting set of records. The source does not document who first used the term for databases.

## Example
```ts
// With a unique constraint on Role.name, this upsert leaves one admin role after repeated runs.
await prisma.role.upsert({
  where: { name: 'admin' },
  update: {},
  create: { name: 'admin' },
});
```

## When prompting AI
Ask for an "idempotent seed data script" using `upsert` or `ON CONFLICT DO NOTHING` so running it multiple times never creates duplicates.
Tell the AI to separate required reference data (like roles) from fake development-only data so test users never land in production.
