---
term: ORM
slug: orm
aliases: [object-relational mapping, object-relational mapper]
fields: [backend-database, vibe-coding]
topics: [databases, backend]
level: beginner
short_definition: A way to map relational database rows to objects in application code, often using a library that generates queries.
example_prompt: "Use Prisma ORM to fetch the latest 20 orders with user emails. Verify from the query log that the code avoids one database call per order."
vague_phrases:
  - the database library that turns rows into objects
  - query the database using TypeScript instead of SQL
  - Prisma or TypeORM layer
ai_mistake: When using an ORM, an AI often loops over records and runs a separate database query inside the loop (an N+1 query) instead of eager-loading related rows in one query.
related: [schema, migration, join, transaction]
english_example: "The ORM handles most CRUD queries cleanly, but we dropped down to raw SQL for the complex analytics report."
sources:
  - title: "Wikipedia: Object-relational mapping"
    url: "https://en.wikipedia.org/wiki/Object%E2%80%93relational_mapping"
    supports: "definition of ORM as converting data between relational databases and object-oriented code"
  - title: "Martin Fowler: OrmHate"
    url: "https://martinfowler.com/bliki/OrmHate.html"
    supports: "trade-offs of using ORMs and why developers still need to understand the underlying SQL"
status: reviewed
updated: 2026-12-15
---

## Explanation
Object-relational mapping lets your code work with database rows as objects. A tool like Prisma can translate a call such as `prisma.user.findUnique({ where: { id } })` into a database query.
Think of a translator between two speakers: your app speaks objects and arrays, while the database speaks tables and SQL rows.

## Why it exists
Object-oriented code organizes data into nested objects, whereas relational databases store flat rows across separate tables linked by keys.
Writing boilerplate SQL and manually copying columns into objects for every endpoint is slow and easy to get wrong.
An ORM automates that translation and often gives you type safety, migrations, and protection against SQL injection.

## Where the name comes from
ORM stands for "Object-Relational Mapping".
"Object" refers to objects in programming languages, "relational" refers to relational databases made of tables, and "mapping" means linking each class and property to a table and column. The exact first coiner of the acronym is not documented in the sources above.

## Example
```ts
// Fetch orders and their related user emails. The load strategy determines the SQL.
const orders = await prisma.order.findMany({
  take: 20,
  orderBy: { createdAt: 'desc' },
  include: { user: { select: { email: true } } },
});
```

## When prompting AI
Name the exact ORM and version you use (such as Prisma, Drizzle, TypeORM, or Django ORM) so the AI uses the right API.
For performance-sensitive endpoints, ask the AI to inspect or explain the SQL query the ORM will generate.
