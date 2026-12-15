---
term: endpoint
slug: endpoint
aliases: [API endpoint]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [web-basics, apis]
level: beginner
short_definition: A specific URL and HTTP method where an API receives requests and returns responses for one operation.
example_prompt: "Add a GET /api/users/:id endpoint in src/routes/users.ts that returns 200 with public profile fields or 404 when the user does not exist."
vague_phrases:
  - a specific API address like /api/users
  - the URL my frontend sends requests to
  - the link on the server that handles one action
ai_mistake: An AI may create a new endpoint path that does not match the prefix or naming convention used by the rest of the project, leaving the frontend calling a 404 route.
related: [api, route, rest-api, api-contract]
english_example: "The /api/health endpoint returns 200 OK when the database connection is ready."
sources:
  - title: "IBM: What Is an API Endpoint?"
    url: "https://www.ibm.com/think/topics/api-endpoint"
    supports: "defines an API endpoint as the specific digital location (URL) where an API receives requests and sends responses"
  - title: "Wikipedia: Communication endpoint"
    url: "https://en.wikipedia.org/wiki/Communication_endpoint"
    supports: "general networking concept of an endpoint as one end of a communication channel"
status: reviewed
updated: 2026-12-15
---

## Explanation
An endpoint is one specific address on an API—such as `GET /api/users` or `POST /api/orders`—where a client sends a request to perform a single action. Think of a specific service window at a post office: window 1 handles parcels, and window 2 handles stamps. An API is the whole post office; each endpoint is one counter with its own job.

## Why it exists
A service usually supports dozens of different operations—creating accounts, searching items, uploading files—each needing different inputs and permissions. Giving each operation its own endpoint lets servers route requests cleanly, apply per-action security rules, and log or rate-limit each action separately.

## Where the name comes from
In networking, a communication channel connects two ends, so each end is called an "endpoint." Web APIs adopted the word for the URL where a client request arrives; the cited sources do not name a single coiner.

## When prompting AI
Give the exact HTTP method, path, path or query parameters, expected status codes, and authentication requirement for each endpoint you want added or changed.
