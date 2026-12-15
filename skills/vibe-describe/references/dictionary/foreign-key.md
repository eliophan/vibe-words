---
term: foreign key
slug: foreign-key
aliases: [FK]
fields: [backend-database, vibe-coding]
topics: [databases, data-modeling]
level: beginner
short_definition: A rule that links one or more columns to a unique key in the same table or another table.
example_prompt: "Add a user_id foreign key on the orders table referencing users(id) with ON DELETE RESTRICT so users with orders cannot be deleted by accident."
vague_phrases:
  - link this table to the users table
  - make sure the order belongs to a real user
  - connect two tables together
ai_mistake: Without being asked for a foreign key constraint, an AI often adds a plain user_id column with no database check, allowing orphan rows that point to deleted or nonexistent users.
related: [schema, join, soft-delete]
confused_with:
  - slug: primary-key
    difference: A foreign key refers to a row, while a primary key is the chosen identifier for rows in its own table.
english_example: "The foreign key constraint blocked the delete because the customer still had open invoices."
sources:
  - title: "Wikipedia: Foreign key"
    url: "https://en.wikipedia.org/wiki/Foreign_key"
    supports: "Definition, composite references, unique target keys, and self-references."
  - title: "PostgreSQL Documentation: Constraints"
    url: "https://www.postgresql.org/docs/current/ddl-constraints.html"
    supports: "foreign key constraints and referential integrity actions like ON DELETE"
status: reviewed
updated: 2026-12-15
---

## Explanation
A foreign key makes the database check that a supplied reference matches an existing row. For example, `orders.user_id` can refer to `users.id`. Use `NOT NULL` if every order must have a user.
Think of a library checkout card that writes down a member's library card number: the number belongs to the members list, not the book itself, and the desk checks that the member is real.

## Why it exists
Relational data is split across tables so you do not repeat the same user name and address on every order.
Once data is split, links can break: an app bug might save an order for user `9999` who does not exist, or delete a user while leaving their orders floating with no owner.
A foreign key makes the database validate the references you store.

## Where the name comes from
A foreign key uses a key from the row being referenced. That row often belongs to a different table. The sources do not document the term's first use.

## Example
```sql
CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  total_cents INTEGER NOT NULL
);
```

## When prompting AI
Ask for a "foreign key constraint", not just a `user_id` column, and specify what should happen when the parent row is deleted (`ON DELETE RESTRICT`, `CASCADE`, or `SET NULL`).
Also ask whether the foreign key column needs a database index for faster lookups.
