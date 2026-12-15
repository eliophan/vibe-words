---
term: "GraphQL"
slug: graphql
fields: [backend-database, frontend-ui, vibe-coding]
topics: [apis, data-fetching, schemas]
level: intermediate
short_definition: "A typed API query language that lets a client ask for the exact fields it needs in a single request."
example_prompt: "Write a GraphQL query in src/queries/dashboard.graphql that fetches only the user's name and three recent order totals, and wire resolvers without N+1 database queries."
vague_phrases:
  - "an API where the client chooses exactly which fields come back"
  - "fetch nested data in one round trip instead of hitting five REST endpoints"
  - "typed schema API alternative to REST"
ai_mistake: "An AI writes naive per-field database calls inside nested resolvers, triggering dozens of N+1 SQL queries from a single GraphQL request."
related: [rest-api, schema, endpoint, json]
sources:
  - title: "Wikipedia: GraphQL"
    url: "https://en.wikipedia.org/wiki/GraphQL"
    supports: "Data query and manipulation language for declarative data fetching and unified graphs from separate sources; started by Facebook in 2012, open-sourced in 2015, moved to the GraphQL Foundation under the Linux Foundation in 2018."
  - title: "GraphQL Foundation: Learn GraphQL"
    url: "https://graphql.org/learn/"
    supports: "Strong type schema system where queries fetch the exact fields requested and mutations modify data."
updated: 2026-12-16
---

## Explanation
GraphQL is an API language backed by a strongly typed schema where the client sends a structured query naming the exact objects and fields it wants, and the server returns JSON in that same shape. Think of a custom salad order card versus a fixed menu combo: instead of ordering three set plates and throwing half away, you check off just the exact ingredients you need in one order. Clients use queries to read data and mutations to change data, while the backend stitches multiple data sources behind one unified graph.

## Why it exists
With fixed endpoints, mobile and web views either receive huge payloads full of fields they never display (over-fetching) or make chained round trips across multiple routes to gather related records (under-fetching). Adding a slightly different screen forces backend teams to keep minting new endpoint variants. Exposing a typed schema lets clients evolve their field selections safely without waiting on custom endpoints.

## Where the name comes from
Combines "Graph"—modeling linked records like users, posts, and comments as a connected graph—with "QL" for Query Language. Facebook began building GraphQL in 2012, released it as open source in 2015, and moved it to the GraphQL Foundation in 2018.

## When prompting AI
Provide the schema types involved, ask for batching (such as DataLoader) to prevent N+1 database queries inside nested resolvers, and set query depth or complexity limits so deeply nested requests cannot overload the server.
