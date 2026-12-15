---
term: "pagination"
slug: pagination
fields: ["backend-database", "frontend-ui", "ai-agents", "ai-data-analysis"]
topics: ["api-design", "databases", "performance"]
level: beginner
short_definition: "Dividing a long list of results into smaller groups that callers can request one at a time."
example_prompt: "Add cursor pagination to GET /orders with a 50-item limit and a stable sort by created_at and id. Test that tied timestamps produce no duplicates."
vague_phrases:
  - "return results in chunks"
  - "give me 50 rows at a time"
  - "paginate the list"
ai_mistake: "An AI may fetch every row from the database before slicing the list in memory."
related: ["n-plus-one-query", "latency"]
confused_with:
  - slug: infinite-scroll
    difference: "Pagination splits results into pages the caller requests one at a time, while infinite scroll keeps adding items to one page as the user scrolls."
sources:
  - title: "GitHub REST API documentation, Using pagination"
    url: "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api"
    supports: "Pages are smaller groups of results, with links such as next and previous."
status: reviewed
updated: 2026-12-15
---

## Explanation
A long list can be read one page at a time, like a book. An API can return 50 rows and a token for the next group. The client can stop asking as soon as it has enough.

## Why it exists
The size of a result set can grow independently of what a user can read or a client can hold. Sending everything adds database work, network traffic, and memory use even when only the first few items are needed.

## Where the name comes from
Pagination divides results into pages, like a book divides its text. The GitHub API uses links such as next and previous to move between pages. The naming history is not documented in the source.

## When prompting AI
Give the page size and a stable sort order. Say whether the consumer needs numbered pages or a next-page cursor, and what should happen if rows change between requests.
