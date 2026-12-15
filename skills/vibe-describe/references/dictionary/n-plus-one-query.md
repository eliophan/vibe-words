---
term: "N+1 query"
slug: n-plus-one-query
aliases: ["N+1 queries", "N+1 problem"]
fields: ["backend-database", "testing-debugging"]
topics: ["databases", "performance"]
level: intermediate
short_definition: "A pattern where one database query loads a list and a separate query runs for each item in that list."
example_prompt: "Find the N+1 query in listOrders. With 50 orders, fetch all customer names with at most two SQL queries and show the query count."
vague_phrases:
  - "why does this endpoint run so many SQL calls"
  - "stop querying the customer table inside the loop"
ai_mistake: "An AI may run the per-order queries in parallel and leave the database doing the same number of round trips."
related: ["pagination", "connection-pooling"]
sources:
  - title: "EF Core documentation, Efficient Querying"
    url: "https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying"
    supports: "The name counts one query for the parent list and one query per parent when related data is loaded lazily."
status: reviewed
updated: 2026-12-15
---

## Explanation
The first query fetches the orders. The code then asks the database for each order's customer separately. It is like getting a shopping list in one trip and going back to the store for each item.

## Why it exists
A database call has overhead even when it returns one row. An ORM can hide the call behind a property access, so a loop that looks cheap in code starts a new round trip for every item.

## Where the name comes from
The name counts the queries. The one query gets the list, and N more get related data for N items.

## When prompting AI
Point to the handler and name the related data it needs. Give a realistic list size and a maximum query count, then ask the AI to confirm the count from SQL logs.
