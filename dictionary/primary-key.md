---
term: primary key
slug: primary-key
aliases: [PK]
fields: [backend-database, vibe-coding]
topics: [databases, data-modeling]
level: beginner
short_definition: The column or set of columns chosen to identify each row in a table, with a unique, non-null value for each row.
example_prompt: "Create the orders table with a UUID primary key named id, and make sure it cannot be null."
vague_phrases:
  - the unique id column of the table
  - the main identifier for each row
  - how the database tells rows apart
ai_mistake: When asked to create a table without specifying a primary key, an AI may pick an unstable field like email or omit uniqueness rules, making updates and joins fragile.
related: [schema, database-index, join]
confused_with:
  - slug: foreign-key
    difference: A primary key identifies a row in its own table, while a foreign key refers to an identifier in the same table or another table.
english_example: "Use an auto-generated UUID as the primary key instead of the user's email address, because emails can change."
sources:
  - title: "Wikipedia: Primary key"
    url: "https://en.wikipedia.org/wiki/Primary_key"
    supports: "definition of primary key, natural keys, and surrogate keys"
  - title: "PostgreSQL Documentation: Constraints"
    url: "https://www.postgresql.org/docs/current/ddl-constraints.html"
    supports: "primary key uniqueness and not-null enforcement in SQL"
status: reviewed
updated: 2026-12-15
---

## Explanation
A primary key is the unique ID for each row in a table. No two rows can share the same primary key, and none of its columns can be null.
Think of a passport number: two people can have the same name and birthday, yet the passport number points to one exact person.

## Why it exists
Data in real apps often looks alike: two customers can share a name, or two orders can happen at the same second.
Without a guaranteed unique identifier, updating or deleting one row risks changing the wrong record, and other tables have no reliable way to point to it.
A primary key gives each row an unambiguous identifier.

## Where the name comes from
A key is an identifier. Primary means it is the identifier chosen as the table's main key. The sources do not document who first used the term.

## Example
```sql
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price_cents INTEGER NOT NULL
);
```

## When prompting AI
Always state what kind of primary key you want: an auto-incrementing integer, a UUID, or a composite key made of two columns.
Tell the AI to prefer a generated ID (surrogate key) over user-editable fields like email or username.
