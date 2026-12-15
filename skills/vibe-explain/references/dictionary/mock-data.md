---
term: "mock data"
slug: mock-data
aliases: []
fields: ["frontend-ui", "testing-debugging"]
topics: ["test-data", "prototyping"]
level: beginner
short_definition: "Artificial records made to stand in for real data in a test or demo."
example_prompt: "Create 12 rows of mock data for OrdersTable.tsx, including a long customer name, a missing ship date, and all three order states."
vague_phrases:
  - "make up records for this table"
  - "fill the screen with fake rows"
ai_mistake: "An AI may use real customer records or invent only short names and complete rows."
related: ["fixture", "seed-data"]
sources:
  - title: "Mockaroo, Random Data Generator"
    url: "https://www.mockaroo.com/"
    supports: "Shows generating artificial sample records with chosen types and formats."
status: reviewed
updated: 2026-12-15
---

## Explanation
Mock data lets you work with realistic shapes and values before you have real records you can use. It is like filling gift boxes with scrap paper to check how they stack. The sample can include cases that would be hard to find in actual data.

## Why it exists
Real data can arrive late, carry private information, or lack important cases. Depending on it makes tests hard to repeat and design demos hard to share.

## Where the name comes from
Mock means an imitation, and data is the information being imitated. The cited source demonstrates the practice and does not document the phrase's history.

## When prompting AI
Give the field names and types, the number of rows, and the unusual cases to include. Say whether the same records must be generated each time.
