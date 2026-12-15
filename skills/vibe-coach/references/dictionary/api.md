---
term: API
slug: api
aliases: [application programming interface]
fields: [backend-database, frontend-ui, ai-agents, vibe-coding]
topics: [integration, web-basics, architecture]
level: beginner
short_definition: A defined set of rules and operations that lets one piece of software talk to another without exposing its internals.
example_prompt: "Design a JSON API for tasks in src/routes/tasks.ts supporting list, create, update, and delete, with consistent error shapes and status codes."
vague_phrases:
  - the way the frontend talks to the backend
  - the interface for another program to call our service
  - the endpoints other apps use to get our data
ai_mistake: Without a clear API contract, an AI often invents mismatched field names or status codes between the server handler and the frontend fetch call.
related: [endpoint, rest-api, api-contract, api-key]
english_example: "The mobile app and web app both call the same billing API."
sources:
  - title: "MDN Glossary: API"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/API"
    supports: "defines Application Programming Interface as constructs and protocols allowing software components to communicate"
  - title: "Wikipedia: API"
    url: "https://en.wikipedia.org/wiki/API"
    supports: "definition of an API as a connection between computers or programs and its role in hiding implementation details"
status: reviewed
updated: 2026-12-15
---

## Explanation
An API (Application Programming Interface) is the agreed menu of requests one program can send to another and the responses it gets back. Think of a waiter at a restaurant: you order from the menu without needing to know how the ovens or suppliers work in the kitchen. Web apps use APIs to connect their frontend to their backend, and to call external services like payments or maps.

## Why it exists
If two programs had to reach directly into each other's internal files or memory, any small change in one would break the other. An API draws a stable boundary so each side can change its internals as long as the agreed requests and responses stay the same.

## Where the name comes from
"API" is an initialism for "Application Programming Interface": an interface designed for programs rather than human clicks. Wikipedia traces the concept to early subroutine libraries in the 1940s–1960s, with the phrase "application program interface" appearing in 1968.

## When prompting AI
State the protocol (such as HTTP/JSON), the exact endpoints, request and response shapes, and error codes. Ask the AI to keep frontend callers and backend handlers aligned on the same types.
