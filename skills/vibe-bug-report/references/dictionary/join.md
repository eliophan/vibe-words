---
term: join
slug: join
sense: databases
aliases: [SQL join, table join]
fields: [backend-database, ai-data-analysis, vibe-coding]
topics: [databases, queries]
level: beginner
short_definition: A query operation that combines rows from two data sources into one result.
example_prompt: "Write a PostgreSQL query using a LEFT JOIN from users to orders so every user appears even if they have zero orders."
vague_phrases:
  - combine data from two tables in one query
  - get the user name alongside each order
  - merge two tables together
ai_mistake: When asked to "combine two tables", an AI defaults to an INNER JOIN, which silently drops rows that have no match in the second table.
related: [primary-key, foreign-key, database-index, orm]
english_example: "Switching from an inner join to a left join fixed the report so customers with no orders still appeared."
sources:
  - title: "Wikipedia: Join (SQL)"
    url: "https://en.wikipedia.org/wiki/Join_(SQL)"
    supports: "definition of SQL join and variants such as INNER, LEFT OUTER, RIGHT OUTER, and FULL OUTER"
  - title: "PostgreSQL Documentation: Joins Between Tables"
    url: "https://www.postgresql.org/docs/current/tutorial-join.html"
    supports: "how SQL joins match rows across tables"
status: reviewed
updated: 2026-12-15
---

## Explanation
A join combines rows from two inputs. A common rule pairs rows when values match, such as `orders.user_id = users.id`. A cross join pairs every row on one side with every row on the other.
Different join types control what happens when a row has no match: an `INNER JOIN` keeps only matched pairs, while a `LEFT JOIN` keeps every row from the left table and fills missing right-side columns with `NULL`.
Think of matching a list of students with a list of exam scores by student ID to print one combined sheet.

## Why it exists
Databases store users in one table and orders in another so a user's email is saved once instead of copied onto every order.
When a screen or report needs both the order total and the user's email together, the app must reconnect those split rows.
Doing that work with a join inside the database avoids sending hundreds of separate queries over the network.

## Where the name comes from
The verb join means to connect. In SQL and relational algebra, a join connects rows from two inputs in a query result. The sources do not document the first use of the name.

## Example
```sql
SELECT u.email, COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.email;
```

## When prompting AI
Name the exact join type you want (`INNER JOIN`, `LEFT JOIN`, or `FULL OUTER JOIN`) and state whether unmatched rows should stay in the result.
If you use an ORM, ask the AI to check whether it is generating one SQL join or many small queries in a loop.
